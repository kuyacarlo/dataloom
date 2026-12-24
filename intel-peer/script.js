// Intel peer page: read-only public CISA KEV and control catalog.
import { listControls, loadPeerData, matchKev, summarizeSnapshot } from "./lib/catalog.js";

export class IntelPeerApp {
  static state = {
    data: null,
    query: "",
    ransomware: "all",
    shown: 12,
    matches: []
  };

  static async init() {
    try {
      const data = await loadPeerData(import.meta.url);
      IntelPeerApp.state.data = data;
      const snapshot = summarizeSnapshot(data.kev, data.controls, data.snapshot);
      document.querySelector("#kev-count").textContent = String(snapshot.cisa_kev.count ?? "unknown");
      document.querySelector("#kev-version").textContent = String(snapshot.cisa_kev.catalog_version || "unknown");
      document.querySelector("#control-count").textContent = String(snapshot.controls.count);
      document.querySelector("#kev-hash").textContent = snapshot.cisa_kev.sha256
        ? `${snapshot.cisa_kev.sha256.slice(0, 16)}…`
        : "unknown";
      IntelPeerApp.renderControls(data.controls);
      IntelPeerApp.renderKev();
      IntelPeerApp.bindFilter();
    } catch (error) {
      document.querySelector("#kev-status").textContent = "The reference data could not be loaded. Reload the page to try again.";
      console.error("Intel peer failed to load data", error);
    }
  }

  static bindFilter() {
    const form = document.querySelector("#kev-filter");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      IntelPeerApp.state.query = document.querySelector("#kev-query").value.trim();
      IntelPeerApp.state.ransomware = document.querySelector("#ransomware-filter").value;
      IntelPeerApp.renderKev();
    });
    document.querySelector("#kev-query").addEventListener("input", (event) => {
      IntelPeerApp.state.query = event.target.value.trim();
      IntelPeerApp.state.ransomware = document.querySelector("#ransomware-filter").value;
      IntelPeerApp.renderKev();
    });
    document.querySelector("#ransomware-filter").addEventListener("change", (event) => {
      IntelPeerApp.state.ransomware = event.target.value;
      IntelPeerApp.state.query = document.querySelector("#kev-query").value.trim();
      IntelPeerApp.renderKev();
    });
  }

  static renderKev() {
    const data = IntelPeerApp.state.data;
    if (!data) return;
    const query = IntelPeerApp.state.query.toLowerCase();
    const ransomware = IntelPeerApp.state.ransomware;
    const entries = [...data.kev.vulnerabilities].filter((entry) => {
      if (ransomware !== "all" && String(entry.knownRansomwareCampaignUse) !== ransomware) return false;
      if (!query) return true;
      const haystack = [entry.cveID, entry.vendorProject, entry.product, entry.vulnerabilityName]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
    const sorted = query || ransomware !== "all"
      ? entries.sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)))
      : entries.sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)));
    const limit = query || ransomware !== "all" ? 40 : 12;
    const shown = sorted.slice(0, limit);
    const body = document.querySelector("#kev-body");
    body.replaceChildren(...shown.map((entry) => IntelPeerApp.kevRow(entry)));
    const total = sorted.length;
    const status = document.querySelector("#kev-status");
    if (!total) {
      status.textContent = "No KEV entries match this search. Try a CVE ID, vendor or product name, or clear the filter.";
    } else if (total > shown.length) {
      status.textContent = `Showing ${shown.length} of ${total} matching KEV entries from ${data.kev.count} total. Add a search term to narrow the list.`;
    } else {
      status.textContent = `Showing ${total} matching KEV ${total === 1 ? "entry" : "entries"} from ${data.kev.count} total.`;
    }
  }

  static cell(text, label) {
    const td = document.createElement("td");
    td.textContent = text;
    td.setAttribute("data-label", label);
    return td;
  }

  static kevRow(entry) {
    const tr = document.createElement("tr");
    tr.append(
      IntelPeerApp.cell(String(entry.cveID || ""), "CVE"),
      IntelPeerApp.cell(`${entry.vendorProject || ""} / ${entry.product || ""}`, "Vendor / product"),
      IntelPeerApp.cell(String(entry.dateAdded || ""), "Added"),
      IntelPeerApp.cell(String(entry.dueDate || ""), "Due"),
      IntelPeerApp.cell(String(entry.knownRansomwareCampaignUse || "Unknown"), "Ransomware")
    );
    const ransomwareCell = tr.lastElementChild;
    if (String(entry.knownRansomwareCampaignUse) === "Known") ransomwareCell.classList.add("ransomware-known");
    return tr;
  }

  static renderControls(controlsDocument) {
    const result = listControls(controlsDocument, []);
    const body = document.querySelector("#controls-body");
    body.replaceChildren(...result.controls.map((control) => {
      const tr = document.createElement("tr");
      tr.append(
        IntelPeerApp.cell(control.code, "Code"),
        IntelPeerApp.cell(control.framework, "Framework"),
        IntelPeerApp.cell(control.title, "Title"),
        IntelPeerApp.cell(control.summary, "Summary")
      );
      return tr;
    }));
  }
}

if (typeof document !== "undefined" && document.querySelector("#kev-body")) {
  IntelPeerApp.init();
}

export { matchKev };
