// Browser page shell for the DataLoom evidence triage workbench.
// Operations live in lib/workbench.js; this module renders state and wires controls.
import { DATASETS, PRESETS } from "./lib/presets.js";
import { receiptToCsv, receiptToJson, receiptToMarkdown } from "./lib/receipt.js";
import { Workbench } from "./lib/workbench.js";

const RULE_LABELS = {
  orphaned_terminated: "Orphaned terminated accounts",
  unapproved_privileged: "Unapproved privileged access",
  dormant_90d: "Dormant over 90 days",
  it_self_review: "IT self-review conflicts",
  critical_or_high: "Critical or high",
  duplicate_finding: "Duplicate finding",
  missing_fix: "Missing fix"
};

const FINDING_TITLES = {
  orphaned_terminated: "Orphaned terminated account",
  unapproved_privileged: "Unapproved privileged access",
  dormant_90d: "Dormant account",
  it_self_review: "IT self-review conflict",
  critical_or_high: "Critical or high finding",
  duplicate_finding: "Duplicate finding",
  missing_fix: "Missing fix"
};

const TABS = ["sql", "peer", "receipt"];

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

function capitalize(text) {
  const value = String(text || "");
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "";
}

function findingTitle(type) {
  return FINDING_TITLES[type] || String(type || "").replaceAll("_", " ");
}

function decisionLabel(code) {
  if (!code || code === "NOT_REVIEWED") return "Not reviewed";
  return capitalize(String(code).replaceAll("_", " ").toLowerCase());
}

function subjectShort(finding) {
  if (finding.preset === "uar") {
    return finding.local.full_name || finding.local.employee_id || finding.display.subject;
  }
  return `${finding.local.host} (${finding.local.internal_ip})`;
}

function scopeShort(finding) {
  if (finding.preset === "uar") return finding.display.scope;
  return `${finding.local.package_name}@${finding.local.installed_version} · ${finding.local.cve_id || "no CVE"}`;
}

function appendBreakable(node, text) {
  const parts = String(text ?? "").split(/([/@])/);
  for (const part of parts) {
    if (!part) continue;
    node.append(document.createTextNode(part));
    if (/^[/@]$/.test(part)) node.append(document.createElement("wbr"));
  }
  return node;
}

function appendScope(node, finding) {
  if (finding.preset === "uar") return appendBreakable(node, scopeShort(finding));
  appendBreakable(node, `${finding.local.package_name}@${finding.local.installed_version}`);
  node.append(document.createTextNode(" · "));
  node.append(make("span", finding.local.cve_id || "no CVE", "nowrap"));
  return node;
}

function severityBadge(severity) {
  const level = String(severity || "unknown").toLowerCase();
  const span = make("span", null, `severity severity-${level}`);
  const dot = make("span", null, "severity-dot");
  dot.setAttribute("aria-hidden", "true");
  span.append(dot, document.createTextNode(capitalize(level)));
  return span;
}

function cell(label, text) {
  const td = make("td", text);
  td.setAttribute("data-label", label);
  return td;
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

  static view = { tab: "sql", filter: "all", query: "" };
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
    App.setStatus("Loading synthetic data into DuckDB-WASM…");
    const loaded = await App.page.loadBundle(App.page.state.activePreset);
    if (loaded.ok) {
      App.render();
      App.setStatus(
        `Loaded ${loaded.datasets.length} synthetic table${loaded.datasets.length === 1 ? "" : "s"} locally. Select Run audit to begin.`
      );
    } else {
      App.setStatus(`Load refused: ${loaded.reason}`);
    }
  }

  static setStatus(text) {
    setText("#workbench-status", text);
  }

  static setViewTab(tab, { scroll = false } = {}) {
    if (!TABS.includes(tab)) return;
    App.view.tab = tab;
    App.renderTabs();
    if (scroll) {
      const target = el("#workbench-tabs");
      if (target) target.scrollIntoView({ block: "start" });
    }
  }

  static bind() {
    for (const tab of document.querySelectorAll("#tab-uar, #tab-vuln")) {
      tab.addEventListener("click", () => {
        App.page.setPreset(tab.dataset.preset);
        App.view.filter = "all";
        App.view.query = "";
        App.render();
        App.setStatus(`Preset selected: ${PRESETS[tab.dataset.preset].title}. Select Run audit to run it.`);
      });
    }
    for (const [selector, tab] of [["#nav-peer", "peer"], ["#nav-receipt", "receipt"]]) {
      const link = el(selector);
      if (!link) continue;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        App.setViewTab(tab, { scroll: true });
      });
    }
    for (const button of document.querySelectorAll('[role="tab"][data-view-tab]')) {
      button.addEventListener("click", () => App.setViewTab(button.dataset.viewTab));
    }
    const tabbar = el(".tabbar");
    if (tabbar) {
      tabbar.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        const current = TABS.indexOf(App.view.tab);
        let next = current;
        if (event.key === "ArrowLeft") next = (current - 1 + TABS.length) % TABS.length;
        if (event.key === "ArrowRight") next = (current + 1) % TABS.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = TABS.length - 1;
        event.preventDefault();
        const tab = TABS[next];
        App.setViewTab(tab);
        const node = el(`#tab-${tab}`);
        if (node) node.focus();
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
        App.view.filter = "all";
        App.view.query = "";
        App.render();
        App.setStatus(`Audit complete: ${result.finding_count} finding${result.finding_count === 1 ? "" : "s"} in ${result.elapsed_ms} ms.`);
      } else {
        App.setStatus(`Audit refused: ${result.reason}`);
      }
    });
    for (const button of document.querySelectorAll(".filter-btn")) {
      button.addEventListener("click", () => {
        App.view.filter = button.dataset.filter;
        App.renderFindings();
      });
    }
    const search = el("#findings-search");
    if (search) {
      search.addEventListener("input", () => {
        App.view.query = search.value;
        App.renderFindings();
      });
    }
    el("#btn-close-detail").addEventListener("click", () => {
      const dialog = el("#finding-detail");
      if (dialog?.open) dialog.close();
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
      const checked = document.querySelector('#decision-form input[name="decision"]:checked');
      const result = App.page.recordDecision({
        finding_id: App.selectedFindingId,
        decision: checked ? checked.value : "RETAIN",
        reviewer: el("#reviewer-input").value,
        rationale: el("#rationale-input").value
      });
      if (result.ok) {
        App.render();
        const message = `Decision recorded for ${result.finding_id}: ${result.decision}.`;
        setText("#detail-status", message);
        App.setStatus(message);
      } else {
        const message = `Decision refused: ${result.reason}`;
        setText("#detail-status", message);
        App.setStatus(message);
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
    const inspection = payload?.inspection || (payload ? App.page.inspection() : null);
    const bytes = payload?.exact_bytes ?? inspection?.byte_length ?? 0;
    const allowed = inspection?.allowed_fields?.join(", ") || "cve_ids, control_codes";
    const rawRows = inspection?.raw_row_count ?? 0;
    const piiFields = inspection?.pii_field_count ?? 0;
    setText("#consent-origin", `Peer origin: ${App.peerOrigin}`);
    setText("#consent-payload", payload ? payload.exact_json : "{}");
    setText(
      "#consent-meta",
      `${bytes} bytes outbound · Allowed fields: ${allowed} · Raw rows: ${rawRows} · PII fields: ${piiFields}`
    );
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
    App.renderTabs();
    App.renderPreset();
    App.renderDatasets();
    App.renderStorageMeta();
    App.renderSummary();
    App.renderFindings();
    App.renderDetail();
    App.renderSql();
    App.renderPeer();
    App.renderReceipt();
    App.renderEgress();
  }

  static renderTabs() {
    for (const button of document.querySelectorAll('[role="tab"][data-view-tab]')) {
      const selected = button.dataset.viewTab === App.view.tab;
      button.setAttribute("aria-selected", selected ? "true" : "false");
      button.tabIndex = selected ? 0 : -1;
    }
    for (const tab of TABS) {
      const panel = el(`#panel-${tab}`);
      if (panel) panel.hidden = tab !== App.view.tab;
    }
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
        const item = make("li", null, "dataset-item");
        item.append(make("strong", entry.file, "dataset-file"));
        item.append(
          make(
            "span",
            meta ? `${meta.row_count} rows, ${meta.columns.length} cols` : entry.description,
            "dataset-meta"
          )
        );
        return item;
      })
    );
  }

  static renderStorageMeta() {
    const state = App.page.state;
    const entries = DATASETS[state.activePreset] || [];
    const loaded = entries.filter((entry) => Boolean(state.datasets[entry.table])).length;
    const outbound = state.peer?.outbound_byte_length ?? 0;
    setText("#storage-meta", `${loaded} local table${loaded === 1 ? "" : "s"} loaded · ${outbound} B outbound`);
  }

  static renderSummary() {
    const state = App.page.state;
    const summary = state.audit?.summary;
    setText("#stat-total", summary ? summary.total : 0);
    const high = summary ? (summary.by_severity.high || 0) + (summary.by_severity.critical || 0) : 0;
    setText("#stat-high", high);
    setText("#stat-controls", summary ? summary.control_codes.length : 0);
    setText("#stat-time", state.audit ? `${state.audit.elapsed_ms} ms` : "0 ms");
    setText(
      "#audit-meta",
      state.audit
        ? `${PRESETS[state.audit.preset].title} · as of ${state.audit.as_of} · executed ${state.audit.executed_at} · ${state.audit.row_count} SQL rows`
        : "No audit has been run. Choose a preset and select Run audit."
    );
  }

  static matchesFilter(finding, decision, filter) {
    if (filter === "critical") return finding.severity === "critical";
    if (filter === "high") return finding.severity === "high";
    if (filter === "medium") return finding.severity === "medium";
    if (filter === "unreviewed") return decision === "NOT_REVIEWED";
    return true;
  }

  static matchesQuery(finding, shortId, query) {
    if (!query) return true;
    const haystack = [
      shortId,
      finding.id,
      finding.finding_type,
      findingTitle(finding.finding_type),
      finding.display.subject,
      subjectShort(finding),
      finding.display.scope,
      scopeShort(finding),
      finding.severity,
      finding.cve_id || ""
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  }

  static renderFilters() {
    const state = App.page.state;
    const findings = state.findings;
    const counts = {
      all: findings.length,
      critical: findings.filter((finding) => finding.severity === "critical").length,
      high: findings.filter((finding) => finding.severity === "high").length,
      medium: findings.filter((finding) => finding.severity === "medium").length,
      unreviewed: findings.filter((finding) => !state.decisions[finding.id]).length
    };
    for (const button of document.querySelectorAll(".filter-btn")) {
      const filter = button.dataset.filter;
      const active = filter === App.view.filter;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      const countNode = button.querySelector(".filter-count");
      if (countNode) countNode.textContent = `(${counts[filter] ?? 0})`;
    }
  }

  static buildFindingRow(finding, shortId, decision) {
    const tr = document.createElement("tr");
    if (finding.id === App.selectedFindingId) tr.className = "selected-row";

    const findingCell = cell("Finding", null);
    const findingWrap = make("div", null, "finding-cell");
    const idSpan = make("span", shortId, "finding-id mono");
    idSpan.title = finding.id;
    const typeSpan = appendBreakable(make("span", null, "finding-type"), findingTitle(finding.finding_type));
    findingWrap.append(idSpan, typeSpan);
    findingCell.append(findingWrap);

    const subjectCell = cell("Local subject", null);
    appendBreakable(subjectCell, subjectShort(finding));

    const scopeCell = cell("Scope", null);
    appendScope(scopeCell, finding);

    const severityCell = cell("Severity", null);
    severityCell.append(severityBadge(finding.severity));

    const decisionCell = cell("Decision", decisionLabel(decision));

    const actionCell = cell("Review action", null);
    const button = make("button", "Review", "secondary review-button");
    button.type = "button";
    button.setAttribute("aria-label", `Review ${shortId}`);
    button.addEventListener("click", () => {
      App.selectedFindingId = finding.id;
      App.renderFindings();
      App.renderDetail();
      App.openDetail();
    });
    actionCell.append(button);

    tr.append(findingCell, subjectCell, scopeCell, severityCell, decisionCell, actionCell);
    return tr;
  }

  static renderFindings() {
    const state = App.page.state;
    const findings = state.findings;
    const hasAudit = Boolean(state.audit);
    const content = el("#findings-content");
    const empty = el("#findings-empty");
    if (!hasAudit || findings.length === 0) {
      content.hidden = true;
      empty.hidden = false;
      setText(
        "#findings-empty",
        hasAudit ? "The audit returned no findings for these tables." : "Run an audit to list findings and record reviewer decisions."
      );
      App.renderFilters();
      return;
    }
    content.hidden = false;
    const query = App.view.query.trim().toLowerCase();
    const rows = [];
    findings.forEach((finding, index) => {
      const shortId = `F-${String(index + 1).padStart(2, "0")}`;
      const decision = state.decisions[finding.id]?.decision || "NOT_REVIEWED";
      if (App.matchesFilter(finding, decision, App.view.filter) && App.matchesQuery(finding, shortId, query)) {
        rows.push(App.buildFindingRow(finding, shortId, decision));
      }
    });
    const wrap = el("#findings-table-wrap");
    const body = el("#findings-body");
    if (rows.length === 0) {
      body.replaceChildren();
      wrap.hidden = true;
      empty.hidden = false;
      setText("#findings-empty", "No findings match this filter and search.");
    } else {
      wrap.hidden = false;
      empty.hidden = true;
      body.replaceChildren(...rows);
    }
    App.renderFilters();
    const search = el("#findings-search");
    if (search && document.activeElement !== search && search.value !== App.view.query) {
      search.value = App.view.query;
    }
  }

  static openDetail() {
    const dialog = el("#finding-detail");
    if (!dialog || dialog.open || !App.selectedFindingId) return;
    dialog.showModal();
  }

  static renderDetail() {
    const state = App.page.state;
    const finding = state.findings.find((item) => item.id === App.selectedFindingId) || null;
    const hasFinding = Boolean(finding);
    el("#finding-detail-empty").hidden = hasFinding;
    el("#finding-detail-content").hidden = !hasFinding;
    setText("#detail-status", "");
    if (!finding) return;
    setText("#detail-key", finding.id);
    setText("#detail-title", findingTitle(finding.finding_type));
    setText("#detail-detail", finding.detail);
    const list = el("#finding-detail-list");
    const local = finding.local;
    const details = [
      ["Severity", capitalize(finding.severity)],
      ["Local subject", finding.display.subject],
      ["Scope", scopeShort(finding)],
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
    const selected = existing?.decision || "RETAIN";
    for (const input of document.querySelectorAll('#decision-form input[name="decision"]')) {
      input.checked = input.value === selected;
    }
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
    const peerEmpty = el("#peer-empty");
    if (peerEmpty) peerEmpty.hidden = Boolean(peer);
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
    const decided = state.findings.filter((finding) => Boolean(state.decisions[finding.id])).length;
    if (!state.audit) {
      setText("#ledger-summary", "Run an audit to build the decision ledger.");
    } else if (!total) {
      setText("#ledger-summary", "The audit returned no findings for these tables.");
    } else {
      setText(
        "#ledger-summary",
        `${decided} of ${total} findings have a recorded decision. Undecided findings will be marked NOT_REVIEWED in the receipt.`
      );
    }
    const ledger = el("#ledger-list");
    if (!state.audit || total === 0) {
      ledger.replaceChildren();
    } else {
      ledger.replaceChildren(
        ...state.findings.map((finding, index) => {
          const shortId = `F-${String(index + 1).padStart(2, "0")}`;
          const entry = state.decisions[finding.id];
          const li = make("li", null, "ledger-item");
          li.append(make("span", shortId, "ledger-id mono"));
          const body = make("div", null, "ledger-body");
          body.append(appendBreakable(make("span", null, "ledger-finding"), findingTitle(finding.finding_type)));
          const meta = make("span", null, "ledger-meta");
          meta.append(document.createTextNode(`${subjectShort(finding)} · `));
          meta.append(severityBadge(finding.severity));
          body.append(meta);
          li.append(body);
          li.append(
            make(
              "span",
              entry ? `${decisionLabel(entry.decision)} (recorded)` : "Not reviewed",
              "ledger-decision"
            )
          );
          return li;
        })
      );
    }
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
    const files = Object.keys(receipt.input_hashes || {});
    const contents = [
      ["Input file digests", files.length ? files.join(", ") : "none"],
      ["Executed SQL", "recorded verbatim"],
      ["Peer snapshot", receipt.peer ? `CISA KEV ${receipt.peer.snapshot_version || "unknown"}` : "Not requested"],
      ["Decisions", `${receipt.summary.finding_count} findings (${receipt.summary.decided_count} decided, ${receipt.summary.undecided_count} NOT_REVIEWED)`],
      ["Reviewer", state.finalized?.reviewer_name || "reviewer"],
      ["Receipt hash", "SHA-256"]
    ];
    el("#receipt-contents").replaceChildren(...contents.flatMap(([label, value]) => definition(label, value)));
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
        ? datasets.map((meta) => {
            const item = make("li", null, "schema-item");
            item.append(
              make("strong", `${meta.table} — ${meta.row_count} rows · ${meta.columns.length} columns`, "schema-table")
            );
            item.append(make("span", meta.columns.join(", "), "mono schema-columns"));
            if (meta.sha256) item.append(make("span", `SHA-256 ${meta.sha256.slice(0, 16)}…`, "fine-note"));
            return item;
          })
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
