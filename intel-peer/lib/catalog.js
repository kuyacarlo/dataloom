// Pure reference-data queries for the DataLoom Intel Peer site and action bridge.
// Data is loaded from the bundled CISA KEV snapshot and the curated controls reference.

const CVE_PATTERN = /^CVE-\d{4}-\d{4,}$/;

export function normalizeCveId(value) {
  const cve = String(value || "").trim().toUpperCase();
  return CVE_PATTERN.test(cve) ? cve : null;
}

export function normalizeCveIds(values) {
  if (!Array.isArray(values)) return [];
  const seen = new Set();
  for (const value of values) {
    const cve = normalizeCveId(value);
    if (cve) seen.add(cve);
  }
  return [...seen].sort();
}

export function normalizeKevEntry(entry) {
  return {
    cve_id: String(entry.cveID || "").toUpperCase(),
    vendor: String(entry.vendorProject || ""),
    product: String(entry.product || ""),
    name: String(entry.vulnerabilityName || ""),
    date_added: String(entry.dateAdded || ""),
    due_date: String(entry.dueDate || ""),
    required_action: String(entry.requiredAction || ""),
    known_ransomware: String(entry.knownRansomwareCampaignUse || "Unknown"),
    notes: String(entry.notes || "").slice(0, 500)
  };
}

export function matchKev(kevDocument, requestedCveIds) {
  const wanted = new Set(normalizeCveIds(requestedCveIds));
  const entries = Array.isArray(kevDocument?.vulnerabilities) ? kevDocument.vulnerabilities : [];
  const matches = [];
  for (const entry of entries) {
    const cve = String(entry.cveID || "").toUpperCase();
    if (wanted.has(cve)) matches.push(normalizeKevEntry(entry));
  }
  const matchedIds = new Set(matches.map((entry) => entry.cve_id));
  const missing = [...wanted].filter((cve) => !matchedIds.has(cve)).sort();
  return {
    queried: [...wanted].sort(),
    matches: matches.sort((a, b) => a.cve_id.localeCompare(b.cve_id)),
    missing,
    matched_count: matches.length,
    catalog_version: kevDocument?.catalogVersion || null,
    catalog_released: kevDocument?.dateReleased || null
  };
}

export function listControls(controlsDocument, requestedCodes = []) {
  const controls = Array.isArray(controlsDocument?.controls) ? controlsDocument.controls : [];
  const codes = Array.isArray(requestedCodes)
    ? [...new Set(requestedCodes.map((code) => String(code || "").trim()).filter(Boolean))]
    : [];
  const wanted = new Set(codes);
  const selected = codes.length
    ? controls.filter((control) => wanted.has(control.code))
    : controls;
  return {
    controls: selected.map((control) => ({ ...control })),
    count: selected.length,
    requested_codes: codes.sort(),
    snapshot_version: controlsDocument?.snapshot?.version || null
  };
}

export function summarizeSnapshot(kevDocument, controlsDocument, snapshotDocument) {
  return {
    cisa_kev: {
      title: snapshotDocument?.title || kevDocument?.title || "CISA Known Exploited Vulnerabilities Catalog",
      catalog_version: snapshotDocument?.catalog_version || kevDocument?.catalogVersion || null,
      date_released: snapshotDocument?.date_released || kevDocument?.dateReleased || null,
      count: snapshotDocument?.count ?? kevDocument?.count ?? null,
      sha256: snapshotDocument?.sha256 || null,
      source_url: snapshotDocument?.source_url || null,
      license: snapshotDocument?.license || null,
      attribution: snapshotDocument?.attribution || null
    },
    controls: {
      version: controlsDocument?.snapshot?.version || null,
      count: Array.isArray(controlsDocument?.controls) ? controlsDocument.controls.length : 0,
      license: controlsDocument?.snapshot?.license || null,
      notes: controlsDocument?.snapshot?.notes || null
    },
    read_only: true,
    raw_rows_stored: false
  };
}

export async function loadPeerData(baseUrl = import.meta.url) {
  const base = new URL("../", baseUrl);
  const [kevResponse, controlsResponse, snapshotResponse] = await Promise.all([
    fetch(new URL("data/cisa-kev.json", base)),
    fetch(new URL("data/controls.json", base)),
    fetch(new URL("data/snapshot.json", base))
  ]);
  if (!kevResponse.ok || !controlsResponse.ok || !snapshotResponse.ok) {
    throw new Error("Intel peer reference data could not be loaded.");
  }
  return {
    kev: await kevResponse.json(),
    controls: await controlsResponse.json(),
    snapshot: await snapshotResponse.json()
  };
}
