// Deterministic triage presets and finding normalisation for DataLoom.
// The SQL is code-owned and operates only on registered local tables.

export const AS_OF_DATE = "2026-12-25";

export const CONTROLS_BY_FINDING = {
  orphaned_terminated: ["ISO27001-A.5.18", "PCI-DSS-7.2.4", "SOC2-CC6.1", "SOC2-CC6.3"],
  unapproved_privileged: ["ISO27001-A.8.2", "ISO27001-A.5.18", "SOC2-CC6.1"],
  dormant_90d: ["ISO27001-A.5.18", "SOC2-CC6.1"],
  it_self_review: ["ISO27001-A.5.18", "SOC2-CC6.1"],
  critical_or_high: ["ISO27001-A.8.8", "ISO27001-A.8.2", "SOC2-CC6.1"],
  duplicate_finding: ["ISO27001-A.8.8"],
  missing_fix: ["ISO27001-A.8.8", "ISO27001-A.8.2"]
};

export const DATASETS = {
  uar: [
    {
      table: "hris_roster",
      file: "hris_roster.csv",
      label: "HRIS roster",
      description: "Employee status, manager, department and last login date."
    },
    {
      table: "iam_entitlements",
      file: "iam_entitlements.csv",
      label: "IAM entitlements",
      description: "Cloud and SaaS roles, privilege level, account status and approver."
    }
  ],
  vuln: [
    {
      table: "trivy_scan",
      file: "trivy_scan.csv",
      label: "Scanner findings",
      description: "Trivy/Grype-style rows with host, package, CVE, severity and fix version."
    }
  ]
};

export const PRESETS = {
  uar: {
    id: "uar",
    title: "User access review",
    short: "UAR",
    description:
      "Join the HRIS roster with IAM entitlements and flag orphaned terminated accounts, unapproved privileged access, dormant accounts and IT self-review conflicts.",
    controls: ["ISO27001-A.5.18", "ISO27001-A.8.2", "PCI-DSS-7.2.4", "SOC2-CC6.1", "SOC2-CC6.3"],
    finding_types: ["orphaned_terminated", "unapproved_privileged", "dormant_90d", "it_self_review"]
  },
  vuln: {
    id: "vuln",
    title: "Vulnerability and SBOM triage",
    short: "Vuln",
    description:
      "Dedupe scanner rows locally by host, package and CVE, highlight critical and high findings, and isolate public CVE IDs for KEV enrichment.",
    controls: ["ISO27001-A.8.8", "ISO27001-A.8.2", "SOC2-CC6.1"],
    finding_types: ["critical_or_high", "duplicate_finding", "missing_fix"]
  }
};

export function buildUarSql(asOf = AS_OF_DATE) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf)) throw new Error("Invalid as-of date.");
  return `WITH base AS (
  SELECT
    e.entitlement_id, e.employee_id, e.system, e.role, e.privilege_level,
    e.account_status, e.approver_email, e.last_reviewed_date,
    h.full_name, h.email, h.department, h.manager_email,
    h.employment_status, h.termination_date, h.last_login_date
  FROM iam_entitlements e
  JOIN hris_roster h ON h.employee_id = e.employee_id
  WHERE upper(e.account_status) = 'ACTIVE'
),
flagged AS (
  SELECT
    'orphaned_terminated' AS finding_type,
    'high' AS severity,
    'Terminated employee retains an active entitlement.' AS detail,
    entitlement_id, employee_id, full_name, email, department, system, role,
    privilege_level, account_status, approver_email, last_login_date, last_reviewed_date
  FROM base
  WHERE upper(employment_status) = 'TERMINATED'
  UNION ALL
  SELECT
    'unapproved_privileged',
    'high',
    'Privileged entitlement lacks an independent approver.',
    entitlement_id, employee_id, full_name, email, department, system, role,
    privilege_level, account_status, approver_email, last_login_date, last_reviewed_date
  FROM base
  WHERE upper(privilege_level) = 'PRIVILEGED'
    AND (approver_email IS NULL OR trim(approver_email) = '' OR lower(approver_email) = lower(email))
  UNION ALL
  SELECT
    'dormant_90d',
    'medium',
    'Active account has no login in more than 90 days.',
    entitlement_id, employee_id, full_name, email, department, system, role,
    privilege_level, account_status, approver_email, last_login_date, last_reviewed_date
  FROM base
  WHERE upper(employment_status) = 'ACTIVE'
    AND last_login_date IS NOT NULL
    AND date_diff('day', CAST(last_login_date AS DATE), DATE '${asOf}') > 90
  UNION ALL
  SELECT
    'it_self_review',
    'medium',
    'IT staff member is recorded as approver for their own entitlement.',
    entitlement_id, employee_id, full_name, email, department, system, role,
    privilege_level, account_status, approver_email, last_login_date, last_reviewed_date
  FROM base
  WHERE upper(department) = 'IT'
    AND approver_email IS NOT NULL
    AND lower(approver_email) = lower(email)
)
SELECT finding_type, severity, detail, entitlement_id, employee_id, full_name, email,
       department, system, role, privilege_level, account_status, approver_email,
       last_login_date, last_reviewed_date
FROM flagged
ORDER BY
  CASE severity WHEN 'critical' THEN 1 WHEN 'high' THEN 2 ELSE 3 END,
  finding_type, employee_id, system, role, entitlement_id`;
}

export function buildVulnSql() {
  return `WITH normalized AS (
  SELECT
    scan_id, host, internal_ip, package_name, installed_version,
    upper(trim(cve_id)) AS cve_id,
    upper(trim(severity)) AS severity,
    fixed_version, scanner, scanned_at
  FROM trivy_scan
  WHERE cve_id IS NOT NULL AND trim(cve_id) <> ''
),
deduped AS (
  SELECT
    host, package_name, cve_id,
    arg_max(scan_id, scanned_at) AS scan_id,
    arg_max(internal_ip, scanned_at) AS internal_ip,
    arg_max(installed_version, scanned_at) AS installed_version,
    arg_max(severity, CASE upper(severity)
      WHEN 'CRITICAL' THEN 4 WHEN 'HIGH' THEN 3 WHEN 'MEDIUM' THEN 2 WHEN 'LOW' THEN 1 ELSE 0 END) AS severity,
    arg_max(fixed_version, scanned_at) AS fixed_version,
    max(scanned_at) AS scanned_at,
    count(*) AS occurrences
  FROM normalized
  GROUP BY host, package_name, cve_id
),
flagged AS (
  SELECT
    'critical_or_high' AS finding_type,
    severity,
    'Deduplicated scanner finding requires remediation.' AS detail,
    host, internal_ip, package_name, installed_version, cve_id, fixed_version,
    occurrences, scan_id, scanned_at
  FROM deduped
  WHERE severity IN ('CRITICAL', 'HIGH')
  UNION ALL
  SELECT
    'duplicate_finding',
    severity,
    'Same host, package and CVE appears more than once in the export.',
    host, internal_ip, package_name, installed_version, cve_id, fixed_version,
    occurrences, scan_id, scanned_at
  FROM deduped
  WHERE occurrences > 1
  UNION ALL
  SELECT
    'missing_fix',
    severity,
    'High or critical finding has no fixed version recorded.',
    host, internal_ip, package_name, installed_version, cve_id, fixed_version,
    occurrences, scan_id, scanned_at
  FROM deduped
  WHERE severity IN ('CRITICAL', 'HIGH')
    AND (fixed_version IS NULL OR trim(fixed_version) = '')
)
SELECT finding_type, severity, detail, host, internal_ip, package_name, installed_version,
       cve_id, fixed_version, occurrences, scan_id, scanned_at
FROM flagged
ORDER BY
  CASE severity WHEN 'CRITICAL' THEN 1 WHEN 'HIGH' THEN 2 ELSE 3 END,
  finding_type, host, package_name, cve_id, scan_id`;
}

export function buildPresetSql(preset, asOf = AS_OF_DATE) {
  if (preset === "uar") return buildUarSql(asOf);
  if (preset === "vuln") return buildVulnSql();
  throw new Error(`Unknown preset: ${preset}`);
}

function plainValue(value) {
  if (typeof value === "bigint") return Number(value);
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (value && typeof value === "object" && typeof value.toString === "function") {
    const text = value.toString();
    return text === "[object Object]" ? JSON.stringify(value) : text;
  }
  return value ?? null;
}

function cleanPart(value) {
  return String(value ?? "unknown").trim().replace(/[^A-Za-z0-9_.-]+/g, "_").slice(0, 80);
}

function formatDate(value) {
  if (value === null || value === undefined || value === "") return "";
  const number = typeof value === "bigint" ? Number(value) : value;
  if (typeof number === "number" && Number.isFinite(number) && number > 100000000000) {
    return new Date(number).toISOString().slice(0, 10);
  }
  const text = String(number);
  return /^\d{13}$/.test(text) ? new Date(Number(text)).toISOString().slice(0, 10) : text;
}

export function normalizeFindings(preset, rows) {
  if (!Array.isArray(rows)) throw new Error("Audit rows must be an array.");
  return rows.map((rawRow, index) => {
    const row = Object.fromEntries(Object.entries(rawRow).map(([key, value]) => [key, plainValue(value)]));
    if (preset === "uar") {
      row.last_login_date = formatDate(row.last_login_date);
      row.last_reviewed_date = formatDate(row.last_reviewed_date);
      const key = ["uar", row.finding_type, row.employee_id, row.system, row.role].map(cleanPart).join(":");
      return {
        id: key,
        index,
        preset,
        finding_type: row.finding_type,
        severity: row.severity,
        detail: row.detail,
        control_codes: [...(CONTROLS_BY_FINDING[row.finding_type] || [])],
        subject_kind: "account",
        local: {
          employee_id: row.employee_id,
          full_name: row.full_name,
          email: row.email,
          department: row.department,
          system: row.system,
          role: row.role,
          privilege_level: row.privilege_level,
          account_status: row.account_status,
          approver_email: row.approver_email,
          last_login_date: row.last_login_date,
          last_reviewed_date: row.last_reviewed_date,
          entitlement_id: row.entitlement_id
        },
        display: {
          subject: `${row.full_name || row.employee_id} (${row.email || "no email"})`,
          scope: `${row.system || "unknown system"} / ${row.role || "unknown role"}`,
          evidence: `approver ${row.approver_email || "none"}; last login ${row.last_login_date || "never"}; level ${row.privilege_level || "unknown"}`
        }
      };
    }
    if (preset === "vuln") {
      const key = ["vuln", row.finding_type, row.host, row.package_name, row.cve_id].map(cleanPart).join(":");
      return {
        id: key,
        index,
        preset,
        finding_type: row.finding_type,
        severity: String(row.severity || "unknown").toLowerCase(),
        detail: row.detail,
        cve_id: row.cve_id || null,
        control_codes: [...(CONTROLS_BY_FINDING[row.finding_type] || [])],
        subject_kind: "asset",
        local: {
          host: row.host,
          internal_ip: row.internal_ip,
          package_name: row.package_name,
          installed_version: row.installed_version,
          cve_id: row.cve_id,
          fixed_version: row.fixed_version,
          occurrences: Number(row.occurrences || 1),
          scan_id: row.scan_id,
          scanned_at: row.scanned_at
        },
        display: {
          subject: `${row.host} (${row.internal_ip}) · ${row.package_name}@${row.installed_version}`,
          scope: `${row.cve_id} · ${String(row.severity || "").toUpperCase()}`,
          evidence: `fixed ${row.fixed_version || "none"}; seen ${row.occurrences || 1}x; scan ${row.scan_id}`
        }
      };
    }
    throw new Error(`Unknown preset: ${preset}`);
  });
}

export function publicFinding(finding) {
  return {
    finding_id: finding.id,
    finding_type: finding.finding_type,
    severity: finding.severity,
    control_codes: [...finding.control_codes],
    cve_id: finding.cve_id || null
  };
}

export function summarizeFindings(findings) {
  const byType = {};
  const bySeverity = {};
  const controls = new Set();
  for (const finding of findings) {
    byType[finding.finding_type] = (byType[finding.finding_type] || 0) + 1;
    bySeverity[finding.severity] = (bySeverity[finding.severity] || 0) + 1;
    for (const code of finding.control_codes || []) controls.add(code);
  }
  return {
    total: findings.length,
    by_type: byType,
    by_severity: bySeverity,
    control_codes: [...controls].sort()
  };
}
