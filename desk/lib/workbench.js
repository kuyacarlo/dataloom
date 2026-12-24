// State and operations for the DataLoom triage workbench. DOM-free so the same
// operations back both the page and the OAW site actions.
import {
  AS_OF_DATE,
  DATASETS,
  PRESETS,
  buildPresetSql,
  normalizeFindings,
  publicFinding,
  summarizeFindings
} from "./presets.js";
import { extractLookupPayload, inspectEgressPayload, schemaOnlySummary } from "./sanitize.js";
import { buildReceipt, sha256Hex } from "./receipt.js";

const DECISIONS = ["RETAIN", "REVOKE", "REMEDIATE", "ACCEPT_RISK"];
const DEFAULT_DATA_BASE = new URL("../data/synthetic/", import.meta.url).href;

function refusal(reason, field) {
  return field ? { ok: false, reason, field } : { ok: false, reason };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export class Workbench {
  constructor({ createEngine, createPeer, fetchImpl = fetch, dataBaseUrl = DEFAULT_DATA_BASE, now = () => new Date() } = {}) {
    this.createEngine = createEngine;
    this.createPeer = createPeer;
    this.fetchImpl = (url) => fetchImpl(url);
    this.dataBaseUrl = dataBaseUrl;
    this.now = now;
    this.engine = null;
    this.enginePromise = null;
    this.peerOrigin = null;
    this.state = {
      activePreset: "uar",
      version: 0,
      datasets: {},
      audit: null,
      findings: [],
      decisions: {},
      payload: null,
      peer: null,
      receipt: null,
      finalized: null,
      busy: false,
      error: null,
      lastAction: null
    };
  }

  async ensureEngine() {
    if (this.engine) return this.engine;
    if (!this.enginePromise) {
      if (typeof this.createEngine !== "function") throw new Error("No local SQL engine is configured.");
      this.enginePromise = this.createEngine().then((engine) => {
        this.engine = engine;
        return engine;
      }).catch((error) => {
        this.enginePromise = null;
        throw error;
      });
    }
    return this.enginePromise;
  }

  setPreset(preset) {
    if (!PRESETS[preset]) return refusal(`Unknown preset: ${preset}`, "preset");
    this.state.activePreset = preset;
    return { ok: true, active_preset: preset };
  }

  async loadBundle(bundle) {
    const preset = PRESETS[bundle];
    if (!preset) return refusal("bundle must be uar or vuln.", "bundle");
    this.state.busy = true;
    this.state.error = null;
    try {
      const engine = await this.ensureEngine();
      const datasets = [];
      for (const entry of DATASETS[bundle]) {
        const url = new URL(entry.file, this.dataBaseUrl);
        const response = await this.fetchImpl(url);
        if (!response.ok) throw new Error(`Could not load ${entry.file} (${response.status}).`);
        const text = await response.text();
        const hash = await sha256Hex(text);
        await engine.loadCsvText(entry.table, entry.file, text);
        const described = await engine.describeTable(entry.table);
        const meta = {
          table: entry.table,
          file: entry.file,
          label: entry.label,
          description: entry.description,
          columns: described.columns,
          row_count: described.row_count,
          sha256: hash
        };
        this.state.datasets[entry.table] = meta;
        datasets.push(meta);
      }
      this.state.activePreset = bundle;
      this.state.lastAction = `Loaded synthetic ${bundle} tables`;
      return {
        ok: true,
        bundle,
        datasets: datasets.map((meta) => ({
          table: meta.table,
          file: meta.file,
          columns: meta.columns,
          row_count: meta.row_count,
          sha256: meta.sha256
        })),
        version: this.state.version
      };
    } catch (error) {
      this.state.error = String(error.message || error);
      return refusal(this.state.error, "bundle");
    } finally {
      this.state.busy = false;
    }
  }

  async ensureBundleLoaded(bundle) {
    const engine = await this.ensureEngine();
    for (const entry of DATASETS[bundle]) {
      if (!(await engine.hasTable(entry.table))) {
        const loaded = await this.loadBundle(bundle);
        if (!loaded.ok) throw new Error(loaded.reason);
        return;
      }
    }
    for (const entry of DATASETS[bundle]) {
      if (!this.state.datasets[entry.table]) {
        const described = await engine.describeTable(entry.table);
        this.state.datasets[entry.table] = {
          table: entry.table,
          file: entry.file,
          label: entry.label,
          description: entry.description,
          columns: described.columns,
          row_count: described.row_count,
          sha256: null
        };
      }
    }
  }

  async runAudit(preset, asOf = AS_OF_DATE) {
    if (!PRESETS[preset]) return refusal("preset must be uar or vuln.", "preset");
    this.state.busy = true;
    this.state.error = null;
    try {
      await this.ensureBundleLoaded(preset);
      const engine = await this.ensureEngine();
      const sql = buildPresetSql(preset, asOf);
      const result = await engine.query(sql);
      const findings = normalizeFindings(preset, result.rows);
      const summary = summarizeFindings(findings);
      const inputHashes = {};
      for (const entry of DATASETS[preset]) {
        const meta = this.state.datasets[entry.table];
        if (meta?.sha256) inputHashes[entry.file] = meta.sha256;
      }
      this.state.activePreset = preset;
      this.state.audit = {
        preset,
        as_of: asOf,
        executed_at: this.now().toISOString(),
        sql,
        columns: result.columns,
        row_count: result.row_count,
        elapsed_ms: result.elapsed_ms,
        input_hashes: inputHashes,
        summary
      };
      this.state.findings = findings;
      this.state.decisions = {};
      this.state.payload = null;
      this.state.peer = null;
      this.state.receipt = null;
      this.state.finalized = null;
      this.state.lastAction = `Ran ${PRESETS[preset].title} audit`;
      return {
        ok: true,
        preset,
        as_of: asOf,
        finding_count: summary.total,
        finding_types: summary.by_type,
        severity_counts: summary.by_severity,
        control_codes: summary.control_codes,
        findings: findings.map(publicFinding),
        executed_sql: sql,
        elapsed_ms: result.elapsed_ms,
        version: this.state.version,
        expectedVersion: this.state.version
      };
    } catch (error) {
      this.state.error = String(error.message || error);
      return refusal(this.state.error, "preset");
    } finally {
      this.state.busy = false;
    }
  }

  extractKeys() {
    if (!this.state.audit || !this.state.findings.length) {
      return refusal("Run an audit before extracting lookup keys.", "preset");
    }
    try {
      const extracted = extractLookupPayload(this.state.findings);
      this.state.payload = extracted;
      return {
        ok: true,
        payload: clone(extracted.payload),
        exact_json: extracted.exact_json,
        exact_bytes: extracted.exact_bytes,
        inspection: extracted.inspection,
        version: this.state.version
      };
    } catch (error) {
      return refusal(String(error.message || error));
    }
  }

  async enrichViaPeer() {
    if (!this.state.audit || !this.state.findings.length) {
      return refusal("Run an audit before asking the intel peer.", "preset");
    }
    if (!this.peerOrigin) return refusal("Peer origin is not configured.", "peer");
    const extracted = this.state.payload || extractLookupPayload(this.state.findings);
    this.state.payload = extracted;
    this.state.busy = true;
    const peer = await this.createPeer({ origin: this.peerOrigin });
    try {
      const response = await peer.enrich(extracted.payload);
      if (!response?.kev?.ok || !response?.controls?.ok || !response?.snapshot) {
        return refusal("Intel peer returned an unexpected response.", "peer");
      }
      const outboundHash = await sha256Hex(JSON.stringify(extracted.payload));
      this.state.peer = {
        origin: peer.origin,
        network: peer.network,
        requested_at: this.now().toISOString(),
        outbound_byte_length: extracted.exact_bytes,
        outbound_payload_sha256: outboundHash,
        snapshot: response.snapshot,
        kev: response.kev,
        controls: response.controls
      };
      this.state.version += 1;
      this.state.receipt = null;
      this.state.finalized = null;
      this.state.lastAction = "Enriched sanitized keys through the OAW intel peer";
      return {
        ok: true,
        origin: peer.origin,
        network: peer.network,
        outbound_byte_length: extracted.exact_bytes,
        outbound_payload_sha256: outboundHash,
        kev: {
          matched_count: response.kev.matched_count,
          matched: response.kev.matches,
          missing: response.kev.missing,
          catalog_version: response.kev.catalog_version
        },
        controls: {
          count: response.controls.count,
          controls: response.controls.controls
        },
        snapshot: response.snapshot,
        version: this.state.version
      };
    } catch (error) {
      return refusal(`Intel peer call failed: ${String(error.message || error)}`, "peer");
    } finally {
      try { peer.dispose?.(); } catch { /* ignore */ }
      this.state.busy = false;
    }
  }

  recordDecision(args) {
    if (!this.state.audit) return refusal("Run an audit before recording a decision.", "finding_id");
    const finding = this.state.findings.find((item) => item.id === args.finding_id);
    if (!finding) return refusal(`Unknown finding_id: ${args.finding_id}`, "finding_id");
    const decision = String(args.decision || "").toUpperCase();
    if (!DECISIONS.includes(decision)) {
      return refusal(`decision must be one of ${DECISIONS.join(", ")}.`, "decision");
    }
    const rationale = String(args.rationale || "").trim();
    const reviewer = String(args.reviewer || "").trim();
    if (rationale.length < 2) return refusal("rationale is required.", "rationale");
    if (reviewer.length < 2) return refusal("reviewer is required.", "reviewer");
    this.state.decisions[finding.id] = {
      decision,
      rationale,
      reviewer,
      recorded_at: this.now().toISOString()
    };
    this.state.version += 1;
    this.state.receipt = null;
    this.state.finalized = null;
    this.state.lastAction = `Recorded ${decision} for ${finding.id}`;
    const decided = Object.keys(this.state.decisions).filter((id) =>
      this.state.findings.some((item) => item.id === id)
    ).length;
    return {
      ok: true,
      finding_id: finding.id,
      decision,
      rationale,
      reviewer,
      decided_count: decided,
      undecided_count: this.state.findings.length - decided,
      version: this.state.version,
      expectedVersion: this.state.version
    };
  }

  checkFinalize(args = {}) {
    if (!this.state.audit) {
      return refusal("Run an audit before finalizing an audit pack.", "reviewer_name");
    }
    const reviewer = String(args.reviewer_name || args.reviewerName || "").trim();
    if (reviewer.length < 2) return refusal("reviewer_name is required.", "reviewer_name");
    if (!Number.isInteger(args.expectedVersion)) {
      return refusal("expectedVersion must be the latest expectedVersion from the read action in this turn.", "expectedVersion");
    }
    if (args.expectedVersion !== this.state.version) {
      return refusal(
        `The page changed since version ${args.expectedVersion}; read the current version (${this.state.version}) and try again.`,
        "expectedVersion"
      );
    }
    const decidedCount = Object.keys(this.state.decisions).filter((id) =>
      this.state.findings.some((item) => item.id === id)
    ).length;
    return {
      ok: true,
      details: {
        "Reviewer": reviewer,
        "Audit": PRESETS[this.state.audit.preset].title,
        "As of": this.state.audit.as_of,
        "Findings": String(this.state.findings.length),
        "Decided": String(decidedCount),
        "Undecided": String(this.state.findings.length - decidedCount),
        "Peer snapshot": this.state.peer?.snapshot?.cisa_kev?.catalog_version || "Not requested"
      }
    };
  }

  async finalizeAuditPack(args) {
    const check = this.checkFinalize(args);
    if (!check.ok) return check;
    this.state.busy = true;
    try {
      const payload = this.state.payload || extractLookupPayload(this.state.findings);
      const receipt = await buildReceipt({
        preset: this.state.audit.preset,
        asOf: this.state.audit.as_of,
        executedAt: this.state.audit.executed_at,
        inputHashes: this.state.audit.input_hashes,
        sql: this.state.audit.sql,
        findings: this.state.findings,
        decisions: this.state.decisions,
        peer: this.state.peer
      });
      this.state.receipt = receipt;
      this.state.finalized = {
        reviewer_name: String(args.reviewer_name).trim(),
        finalized_at: this.now().toISOString()
      };
      this.state.version += 1;
      this.state.lastAction = "Finalized audit receipt";
      return {
        ok: true,
        receipt_hash: receipt.receipt_hash,
        summary: receipt.summary,
        peer: receipt.peer,
        finalized: this.state.finalized,
        version: this.state.version,
        expectedVersion: this.state.version,
        note: "Tamper-evident comparison hash only; not a third-party signature or server timestamp."
      };
    } catch (error) {
      return refusal(String(error.message || error));
    } finally {
      this.state.busy = false;
    }
  }

  publicState() {
    const decided = Object.keys(this.state.decisions).filter((id) =>
      this.state.findings.some((item) => item.id === id)
    ).length;
    return {
      ok: true,
      version: this.state.version,
      expectedVersion: this.state.version,
      active_preset: this.state.activePreset,
      presets: Object.values(PRESETS).map((preset) => ({
        id: preset.id,
        title: preset.title,
        controls: preset.controls,
        finding_types: preset.finding_types
      })),
      datasets: Object.values(this.state.datasets).map((meta) => ({
        table: meta.table,
        file: meta.file,
        label: meta.label,
        columns: meta.columns,
        row_count: meta.row_count,
        sha256: meta.sha256
      })),
      audit: this.state.audit
        ? {
            preset: this.state.audit.preset,
            as_of: this.state.audit.as_of,
            executed_at: this.state.audit.executed_at,
            finding_count: this.state.audit.summary.total,
            finding_types: this.state.audit.summary.by_type,
            severity_counts: this.state.audit.summary.by_severity,
            control_codes: this.state.audit.summary.control_codes,
            elapsed_ms: this.state.audit.elapsed_ms
          }
        : null,
      findings: this.state.findings.map(publicFinding),
      decisions: this.state.findings.map((finding) => ({
        finding_id: finding.id,
        decision: this.state.decisions[finding.id]?.decision || "NOT_REVIEWED",
        decided: Boolean(this.state.decisions[finding.id])
      })),
      decided_count: decided,
      undecided_count: this.state.findings.length - decided,
      peer: this.state.peer
        ? {
            origin: this.state.peer.origin,
            network: this.state.peer.network,
            snapshot_version: this.state.peer.snapshot?.cisa_kev?.catalog_version || null,
            snapshot_sha256: this.state.peer.snapshot?.cisa_kev?.sha256 || null,
            kev_matched_count: this.state.peer.kev?.matched_count ?? 0,
            control_count: this.state.peer.controls?.count ?? 0,
            outbound_byte_length: this.state.peer.outbound_byte_length,
            outbound_payload_sha256: this.state.peer.outbound_payload_sha256
          }
        : null,
      receipt: this.state.receipt
        ? {
            receipt_hash: this.state.receipt.receipt_hash,
            finding_count: this.state.receipt.summary.finding_count,
            decided_count: this.state.receipt.summary.decided_count,
            undecided_count: this.state.receipt.summary.undecided_count,
            finalized_at: this.state.finalized?.finalized_at || null
          }
        : null,
      links: {
        intel_peer_network: this.peerOrigin ? `${this.peerOrigin}/dataloom_intel_peer` : null,
        intel_peer_label: "DataLoom Intel Peer"
      },
      privacy: {
        ...schemaOnlySummary(Object.values(this.state.datasets)),
        zero_key_mode: true,
        last_sanitized_payload: this.state.payload ? clone(this.state.payload.payload) : null,
        last_sanitized_bytes: this.state.payload?.exact_bytes ?? 0,
        peer_outbound_byte_length: this.state.peer?.outbound_byte_length ?? 0
      }
    };
  }

  inspection() {
    if (!this.state.payload) return null;
    return { ...inspectEgressPayload(this.state.payload.payload), exact_json: this.state.payload.exact_json };
  }

  getReceipt() {
    return this.state.receipt;
  }
}
