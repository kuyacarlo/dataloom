// Egress firewall helpers: turn local findings into the smallest public lookup payload.

const CVE_RE = /^CVE-\d{4}-\d{4,}$/;
const CONTROL_RE = /^[A-Z0-9][A-Z0-9.-]{2,48}$/;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const IPV4_RE = /\b(?:\d{1,3}\.){3}\d{1,3}\b/;
const PRIVATE_KEY_RE = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const INTERNAL_HOST_RE = /\b(?:host|hostname|device|asset)\s*[:=]\s*\S+/i;

export function extractLookupPayload(findings) {
  const cveIds = new Set();
  const controlCodes = new Set();
  for (const finding of findings || []) {
    const cve = String(finding.cve_id || "").trim().toUpperCase();
    if (CVE_RE.test(cve)) cveIds.add(cve);
    for (const code of finding.control_codes || []) {
      const normalized = String(code || "").trim().toUpperCase();
      if (CONTROL_RE.test(normalized)) controlCodes.add(normalized);
    }
  }
  const payload = {
    cve_ids: [...cveIds].sort(),
    control_codes: [...controlCodes].sort()
  };
  const exact = JSON.stringify(payload);
  const inspection = inspectEgressPayload(payload);
  if (!inspection.safe) {
    throw new Error(`Sanitized payload failed egress checks: ${inspection.violations.join(", ")}`);
  }
  return {
    payload,
    exact_json: JSON.stringify(payload, null, 2),
    exact_bytes: new TextEncoder().encode(exact).length,
    inspection
  };
}

export function inspectEgressPayload(payload) {
  const violations = [];
  const exact = JSON.stringify(payload);
  if (EMAIL_RE.test(exact)) violations.push("email-like value");
  if (IPV4_RE.test(exact)) violations.push("IPv4-like value");
  if (PRIVATE_KEY_RE.test(exact)) violations.push("private key-like value");
  if (INTERNAL_HOST_RE.test(exact)) violations.push("host-like label");
  if (exact.length > 16000) violations.push("payload too large");
  const keys = Object.keys(payload || {});
  const allowedKeys = new Set(["cve_ids", "control_codes"]);
  for (const key of keys) {
    if (!allowedKeys.has(key)) violations.push(`unexpected field ${key}`);
  }
  for (const cve of payload?.cve_ids || []) {
    if (!CVE_RE.test(cve)) violations.push(`invalid CVE id ${cve}`);
  }
  for (const code of payload?.control_codes || []) {
    if (!CONTROL_RE.test(code)) violations.push(`invalid control code ${code}`);
  }
  return {
    safe: violations.length === 0,
    violations: [...new Set(violations)],
    byte_length: new TextEncoder().encode(exact).length,
    exact_json: JSON.stringify(payload, null, 2),
    raw_row_count: 0,
    pii_field_count: 0,
    allowed_fields: [...allowedKeys]
  };
}

export function schemaOnlySummary(datasets = []) {
  return {
    mode: "schema-only",
    raw_rows_transmitted: 0,
    tables: datasets.map((dataset) => ({
      table: dataset.table,
      columns: Array.isArray(dataset.columns) ? dataset.columns.map((column) => String(column)) : [],
      row_count: Number(dataset.row_count || 0)
    })),
    note: "The assistant sees schemas, counts, public finding IDs, executed preset SQL and receipt metadata. Raw rows stay in the local DuckDB connection."
  };
}
