// Browser page shell for the DataLoom evidence triage workbench.
// Operations live in lib/workbench.js; this module renders state and wires controls.
import { DATASETS, PRESETS } from "./lib/presets.js";
import { receiptToCsv, receiptToJson, receiptToMarkdown } from "./lib/receipt.js";
import { Workbench } from "./lib/workbench.js";

const RULE_LABELS = {
  orphaned_terminated: "Terminated employee retains an active entitlement.",
  unapproved_privileged: "Privileged entitlement has no independent approver.",
  dormant_90d: "Active account has no login in more than 90 days.",
  it_self_review: "IT staff member approves their own entitlement.",
  critical_or_high: "Deduplicated critical or high scanner finding.",
  duplicate_finding: "Same host, package and CVE appears more than once.",
  missing_fix: "High or critical finding has no fixed version recorded."
};

function el(selector) {
  return document.querySelector(selector);
}

function setText(selector, text) {
  const node = el(selector);
  if (node) node.textContent = text;
}

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = String(text);
  if (className) node.className = className;
  return node;
}

function fillList(selector, items) {
  const list = el(selector);
  if (!list) return;
  list.replaceChildren(...items);
}

function definition(label, value) {
  const dt = make("dt", label);
  const dd = make("dd", value);
  return [dt, dd];
}

export class App {
  static page = new Workbench({
    createEngine: async () => {
      const { DuckDbEngine } = await import("./lib/duckdb-engine.js");
      return DuckDbEngine.create();
    },
    createPeer: async ({ origin }) => {
      const { PeerClient } = await import("./lib/peer-client.js");
      return new PeerClient({ origin });
    }
  });

  static peerOrigin = "http://127.0.0.1:8098";
  static selectedFindingId = null;
  static consentResolver = null;

  static async init() {
    App.page.peerOrigin = App.peerOrigin;
    try {
      const response = await fetch(new URL("./agent-manifest.json", import.meta.url));
      if (response.ok) {
        const manifest = await response.json();
        if (Array.isArray(manifest.allowed_peers) && manifest.allowed_peers.length) {
          App.peerOrigin = manifest.allowed_peers[0];
          App.page.peerOrigin = App.peerOrigin;
        }
      }
    } catch (error) {
      console.warn("Could not read agent manifest for peer origin", error);
    }
    App.bind();
    App.render();
    window.__dataloomApp = App;
  }

  static setStatus(text) {
    setText("#workbench-status", text);
  }

  static bind() {
    for (const tab of document.querySelectorAll("#tab-uar, #tab-vuln")) {
      tab.addEventListener("click", () => {
        App.page.setPreset(tab.dataset.preset);
        App.render();
        App.setStatus(`Preset selected: ${PRESETS[tab.dataset.preset].title}. Select Run audit to run it.`);
      });
    }
    el("#btn-load-demo").addEventListener("click", async () => {
      App.setStatus("Loading synthetic CSV tables into DuckDB-WASM…");
      const result = await App.page.loadBundle(App.page.state.activePreset);
      if (result.ok) {
        App.render();
        App.setStatus(`Loaded ${result.datasets.length} synthetic table${result.datasets.length === 1 ? "" : "s"} locally.`);
      } else {
        App.setStatus(`Load refused: ${result.reason}`);
      }
    });
    el("#btn-run-audit").addEventListener("click", async () => {
      App.setStatus("Running deterministic audit in the local DuckDB-WASM database…");
      const result = await App.page.runAudit(App.page.state.activePreset);
      if (result.ok) {
        App.selectedFindingId = result.findings[0]?.finding_id || null;
        App.render();
        App.setStatus(`Audit complete: ${result.finding_count} finding${result.finding_count === 1 ? "" : "s"} in ${result.elapsed_ms} ms.`);
      } else {
        App.setStatus(`Audit refused: ${result.reason}`);
      }
    });
    el("#btn-extract").addEventListener("click", () => {
      const result = App.page.extractKeys();
      if (result.ok) {
        App.render();
        setText("#peer-status", `Sanitized lookup built: ${result.payload.cve_ids.length} CVE ID(s), ${result.payload.control_codes.length} control code(s), ${result.exact_bytes} bytes.`);
      } else {
        setText("#peer-status", `Lookup refused: ${result.reason}`);
      }
    });
    el("#btn-enrich").addEventListener("click", async () => {
      if (!App.page.state.audit) {
        setText("#peer-status", "Run an audit before asking the intel peer.");
        return;
      }
      if (!App.page.state.payload) {
        const extracted = App.page.extractKeys();
        if (!extracted.ok) {
          setText("#peer-status", `Lookup refused: ${extracted.reason}`);
          return;
        }
        App.render();
      }
      const accepted = await App.openConsent();
      if (!accepted) {
        setText("#peer-status", "Peer lookup declined. No bytes were sent.");
        return;
      }
      App.setStatus("Calling the intel peer action bridge with the sanitized payload…");
      const result = await App.page.enrichViaPeer();
      App.render();
      if (result.ok) {
        setText("#peer-status", `Peer answered: ${result.kev.matched_count} KEV match(es), ${result.controls.count} control summary item(s).`);
        App.setStatus("Peer enrichment complete. Raw rows never left the browser.");
      } else {
        setText("#peer-status", `Peer lookup refused: ${result.reason}`);
        App.setStatus(`Peer lookup refused: ${result.reason}`);
      }
    });
    el("#decision-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!App.selectedFindingId) return;
      const result = App.page.recordDecision({
        finding_id: App.selectedFindingId,
        decision: el("#decision-select").value,
        reviewer: el("#reviewer-input").value,
        rationale: el("#rationale-input").value
      });
      if (result.ok) {
        App.render();
        App.setStatus(`Decision recorded for ${result.finding_id}: ${result.decision}.`);
      } else {
        App.setStatus(`Decision refused: ${result.reason}`);
      }
    });
    el("#btn-finalize").addEventListener("click", async () => {
      const reviewerName = el("#finalize-reviewer").value;
      const check = App.page.checkFinalize({
        reviewer_name: reviewerName,
        expectedVersion: App.page.state.version
      });
      if (!check.ok) {
        setText("#receipt-status", `Cannot finalize: ${check.reason}`);
        return;
      }
      const ok = window.confirm(
        `Finalize the audit receipt for ${App.page.state.findings.length} finding${
          App.page.state.findings.length === 1 ? "" : "s"
        }? You can still inspect and download it afterwards.`
      );
      if (!ok) {
        setText("#receipt-status", "Finalization declined. Nothing changed.");
        return;
      }
      const result = await App.page.finalizeAuditPack({
        reviewer_name: reviewerName,
        expectedVersion: App.page.state.version
      });
      App.render();
      if (result.ok) {
        setText("#receipt-status", `Finalized. Receipt hash ${result.receipt_hash.slice(0, 16)}…`);
        App.setStatus("Audit receipt finalized.");
      } else {
        setText("#receipt-status", `Finalization refused: ${result.reason}`);
      }
    });
    for (const [button, format] of [
      ["#btn-download-md", "md"],
      ["#btn-download-csv", "csv"],
      ["#btn-download-json", "json"]
    ]) {
      el(button).addEventListener("click", () => App.downloadReceipt(format));
    }
    el("#consent-allow").addEventListener("click", () => App.closeConsent(true));
    el("#consent-decline").addEventListener("click", () => App.closeConsent(false));
    el("#consent-dialog").addEventListener("cancel", (event) => {
      event.preventDefault();
      App.closeConsent(false);
    });
  }

  static openConsent() {
    const payload = App.page.state.payload;
    const dialog = el("#consent-dialog");
    setText("#consent-origin", `Peer origin: ${App.peerOrigin}`);
    setText("#consent-payload", payload ? payload.exact_json : "{}");
    dialog.showModal();
    return new Promise((resolve) => {
      App.consentResolver = resolve;
    });
  }

  static closeConsent(answer) {
    const dialog = el("#consent-dialog");
    if (dialog.open) dialog.close();
    const resolve = App.consentResolver;
    App.consentResolver = null;
    if (resolve) resolve(answer);
  }

  static downloadReceipt(format) {
    const receipt = App.page.getReceipt();
    if (!receipt) return;
    const content = format === "md"
      ? receiptToMarkdown(receipt)
      : format === "csv"
        ? receiptToCsv(receipt)
        : receiptToJson(receipt);
    const type = format === "md" ? "text/markdown" : format === "csv" ? "text/csv" : "application/json";
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `dataloom-audit-${receipt.preset}-${receipt.as_of}.${format}`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  static render() {
    App.renderPreset();
    App.renderDatasets();
    App.renderSummary();
    App.renderFindings();
    App.renderDetail();
    App.renderSql();
    App.renderPeer();
    App.renderReceipt();
    App.renderEgress();
  }

  static renderPreset() {
    const state = App.page.state;
    const preset = PRESETS[state.activePreset];
    for (const tab of document.querySelectorAll("#tab-uar, #tab-vuln")) {
      const selected = tab.dataset.preset === state.activePreset;
      tab.setAttribute("aria-pressed", selected ? "true" : "false");
    }
    setText("#preset-description", preset.description);
    fillList(
      "#preset-rules",
      preset.finding_types.map((type) => make("li", RULE_LABELS[type] || type))
    );
  }

  static renderDatasets() {
    const state = App.page.state;
    const entries = DATASETS[state.activePreset] || [];
    fillList(
      "#dataset-list",
      entries.map((entry) => {
        const meta = state.datasets[entry.table];
        const item = make("li");
        item.append(make("strong", entry.label));
        item.append(make("span", ` — ${entry.file}`));
        item.append(make("br"));
        item.append(
          make(
            "span",
            meta
              ? `Loaded: ${meta.row_count} rows · ${meta.columns.length} columns`
              : entry.description
          )
        );
        return item;
      })
    );
  }

  static renderSummary() {
    const state = App.page.state;
    const hasAudit = Boolean(state.audit);
    el("#summary-empty").hidden = hasAudit;
    el("#summary-content").hidden = !hasAudit;
    if (!hasAudit) return;
    const summary = state.audit.summary;
    setText("#stat-total", summary.total);
    const high = (summary.by_severity.high || 0) + (summary.by_severity.critical || 0);
    setText("#stat-high", high);
    setText("#stat-controls", summary.control_codes.length);
    setText("#stat-time", `${state.audit.elapsed_ms} ms`);
    setText(
      "#audit-meta",
      `${PRESETS[state.audit.preset].title} · as of ${state.audit.as_of} · executed ${state.audit.executed_at} · ${state.audit.row_count} SQL rows`
    );
  }

  static renderFindings() {
    const state = App.page.state;
    const hasFindings = state.findings.length > 0;
    el("#findings-empty").hidden = hasFindings || !state.audit;
    if (!state.audit) el("#findings-empty").hidden = false;
    el("#findings-content").hidden = !hasFindings;
    if (!state.audit) {
      setText("#findings-empty", "Run an audit to list findings and record reviewer decisions.");
      return;
    }
    if (!hasFindings) {
      setText("#findings-empty", "The audit returned no findings for these tables.");
      return;
    }
    const body = el("#findings-body");
    const cell = (label, text) => {
      const td = make("td", text);
      td.setAttribute("data-label", label);
      return td;
    };
    const decisionLabel = (code) => (code && code !== "NOT_REVIEWED" ? code.replaceAll("_", " ").toLowerCase() : "Not reviewed");
    body.replaceChildren(
      ...state.findings.map((finding, index) => {
        const tr = document.createElement("tr");
        if (finding.id === App.selectedFindingId) tr.className = "selected-row";
        const decision = state.decisions[finding.id]?.decision || "NOT_REVIEWED";
        const shortId = `F-${String(index + 1).padStart(2, "0")}`;
        const idCell = cell("Finding", shortId);
        idCell.title = finding.id;
        tr.append(
          idCell,
          cell("Type", finding.finding_type.replaceAll("_", " ")),
          cell("Local subject", finding.display.subject),
          cell("Scope", finding.display.scope),
          cell("Decision", decisionLabel(decision))
        );
        const actionCell = document.createElement("td");
        actionCell.setAttribute("data-label", "Review");
        const button = make("button", "Review", "secondary");
        button.type = "button";
        button.addEventListener("click", () => {
          App.selectedFindingId = finding.id;
          App.renderFindings();
          App.renderDetail();
        });
        actionCell.append(button);
        tr.append(actionCell);
        return tr;
      })
    );
  }

  static renderDetail() {
    const state = App.page.state;
    const finding = state.findings.find((item) => item.id === App.selectedFindingId) || null;
    const hasFinding = Boolean(finding);
    el("#finding-detail-empty").hidden = hasFinding;
    el("#finding-detail-content").hidden = !hasFinding;
    if (!finding) return;
    const list = el("#finding-detail-list");
    const local = finding.local;
    const details = [
      ["Finding ID", finding.id],
      ["Type", finding.finding_type.replaceAll("_", " ")],
      ["Severity", finding.severity],
      ["Detail", finding.detail],
      ["Local subject", finding.display.subject],
      ["Scope", finding.display.scope],
      ["Evidence", finding.display.evidence],
      ["Controls", finding.control_codes.join(", ")]
    ];
    if (finding.preset === "uar") {
      details.push(["Department", local.department]);
      details.push(["Approver", local.approver_email || "none"]);
      details.push(["Last login", local.last_login_date || "never"]);
    } else {
      details.push(["Host", `${local.host} (${local.internal_ip})`]);
      details.push(["Package", `${local.package_name}@${local.installed_version}`]);
      details.push(["CVE", local.cve_id || "none"]);
      details.push(["Fixed version", local.fixed_version || "none"]);
    }
    list.replaceChildren(...details.flatMap(([label, value]) => definition(label, value)));
    const existing = state.decisions[finding.id];
    el("#decision-select").value = existing?.decision || "RETAIN";
    el("#reviewer-input").value = existing?.reviewer || el("#reviewer-input").value || "Local reviewer";
    el("#rationale-input").value = existing?.rationale || "";
  }

  static renderSql() {
    const state = App.page.state;
    if (!state.audit) {
      setText("#sql-meta", "The preset query appears here after an audit.");
      setText("#sql-output", "");
      return;
    }
    setText(
      "#sql-meta",
      `${PRESETS[state.audit.preset].title} · ${state.audit.row_count} result rows · ${state.audit.elapsed_ms} ms · code-owned preset SQL`
    );
    setText("#sql-output", state.audit.sql);
  }

  static renderPeer() {
    const state = App.page.state;
    const payload = state.payload;
    setText(
      "#payload-bytes",
      payload
        ? `${payload.exact_bytes} bytes outbound. Allowed fields: cve_ids, control_codes. Raw rows: 0. PII fields: 0.`
        : "0 bytes outbound. Build a sanitized lookup after an audit."
    );
    setText(
      "#payload-output",
      payload
        ? payload.exact_json
        : "{\n  \"cve_ids\": [],\n  \"control_codes\": []\n}"
    );
    const peer = state.peer;
    el("#peer-results").hidden = !peer;
    if (!peer) return;
    const summary = el("#peer-summary");
    summary.replaceChildren(
      ...definition("Peer origin", peer.origin),
      ...definition("Network", peer.network),
      ...definition("Outbound bytes", String(peer.outbound_byte_length)),
      ...definition("Outbound payload SHA-256", peer.outbound_payload_sha256),
      ...definition("CISA KEV snapshot", String(peer.snapshot?.cisa_kev?.catalog_version || "unknown")),
      ...definition("Snapshot SHA-256", String(peer.snapshot?.cisa_kev?.sha256 || "unknown")),
      ...definition("Controls returned", String(peer.controls?.count ?? 0))
    );
    const kevItems = [];
    for (const match of peer.kev?.matches || []) {
      kevItems.push(
        make(
          "li",
          `${match.cve_id}: ${match.vendor} / ${match.product} · due ${match.due_date} · ransomware ${match.known_ransomware}`
        )
      );
    }
    if (peer.kev?.missing?.length) {
      kevItems.push(make("li", `Not in KEV snapshot: ${peer.kev.missing.join(", ")}`));
    }
    if (!kevItems.length) kevItems.push(make("li", "No CVE IDs in the payload matched the KEV snapshot."));
    fillList("#peer-kev-list", kevItems);
    fillList(
      "#peer-control-list",
      (peer.controls?.controls || []).map((control) =>
        make("li", `${control.code} — ${control.framework}: ${control.title}. ${control.summary} (${control.source_url})`)
      )
    );
  }

  static renderReceipt() {
    const state = App.page.state;
    const total = state.findings.length;
    const decided = Object.keys(state.decisions).filter((id) =>
      state.findings.some((finding) => finding.id === id)
    ).length;
    setText(
      "#ledger-summary",
      total
        ? `${decided} of ${total} findings have a recorded decision. Undecided findings will be marked NOT_REVIEWED in the receipt.`
        : "No decisions recorded."
    );
    const receipt = state.receipt;
    el("#receipt-actions").hidden = !receipt;
    if (!receipt) {
      const current = el("#receipt-status").textContent;
      if (!current || current.startsWith("Finalized") || current.startsWith("Finalization")) {
        setText("#receipt-status", "Finalize to generate a SHA-256 audit receipt.");
      }
      return;
    }
    setText("#receipt-hash", `Receipt SHA-256: ${receipt.receipt_hash}`);
    setText(
      "#receipt-status",
      `Finalized by ${state.finalized?.reviewer_name || "reviewer"} at ${state.finalized?.finalized_at || receipt.executed_at}. ${receipt.summary.finding_count} findings, ${receipt.summary.decided_count} decided, ${receipt.summary.undecided_count} undecided.`
    );
  }

  static renderEgress() {
    const state = App.page.state;
    const peer = state.peer;
    const payload = state.payload;
    setText(
      "#egress-summary",
      peer
        ? `Zero-key mode: ${peer.outbound_byte_length} sanitized bytes sent to ${peer.origin}. Assistant actions return schemas, counts, finding IDs and public CVE IDs only.`
        : payload
          ? `Zero-key mode: payload prepared (${payload.exact_bytes} bytes) but not sent. Assistant actions return schemas, counts and public finding IDs only.`
          : "Zero-key mode: 0 bytes outbound. Assistant actions return schemas, counts and public finding IDs only."
    );
    const datasets = Object.values(state.datasets);
    fillList(
      "#schema-list",
      datasets.length
        ? datasets.map((meta) =>
            make(
              "li",
              `${meta.table} (${meta.row_count} rows): ${meta.columns.join(", ")}${meta.sha256 ? ` · SHA-256 ${meta.sha256.slice(0, 16)}…` : ""}`
            )
          )
        : [make("li", "No tables loaded yet.")]
    );
  }
}

if (typeof window !== "undefined" && document.querySelector("#workspace")) {
  App.init().catch((error) => {
    console.error("DataLoom page failed to initialise", error);
    const status = document.querySelector("#workbench-status");
    if (status) status.textContent = "The workbench could not initialise. Reload the page to try again.";
  });
}
