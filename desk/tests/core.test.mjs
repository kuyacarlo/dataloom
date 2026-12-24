import assert from "node:assert/strict";
import test from "node:test";
import { buildPresetSql, normalizeFindings, publicFinding, summarizeFindings } from "../lib/presets.js";
import { extractLookupPayload, inspectEgressPayload, schemaOnlySummary } from "../lib/sanitize.js";
import { buildReceipt, canonicalJson, receiptToCsv, receiptToJson, receiptToMarkdown, sha256Hex } from "../lib/receipt.js";

test("preset SQL is deterministic and read-only looking", () => {
  const uar = buildPresetSql("uar");
  assert.match(uar, /orphaned_terminated/);
  assert.match(uar, /unapproved_privileged/);
  assert.match(uar, /dormant_90d/);
  assert.match(uar, /it_self_review/);
  assert.doesNotMatch(uar, /\b(INSERT|UPDATE|DELETE|DROP|ALTER)\b/i);
  const vuln = buildPresetSql("vuln");
  assert.match(vuln, /critical_or_high/);
  assert.match(vuln, /duplicate_finding/);
  assert.match(vuln, /missing_fix/);
  assert.doesNotMatch(vuln, /\b(INSERT|UPDATE|DELETE|DROP|ALTER)\b/i);
});

test("UAR findings normalise with stable IDs and controls", () => {
  const findings = normalizeFindings("uar", [
    {
      finding_type: "orphaned_terminated",
      severity: "high",
      detail: "Terminated employee retains an active entitlement.",
      entitlement_id: "ENT-1003",
      employee_id: "EMP-003",
      full_name: "Lena Cruz",
      email: "lena.cruz@example.test",
      department: "Sales",
      system: "AWS",
      role: "Developer",
      privilege_level: "STANDARD",
      account_status: "ACTIVE",
      approver_email: "mark.reyes@example.test",
      last_login_date: "2026-09-10",
      last_reviewed_date: "2026-08-20"
    }
  ]);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].id, "uar:orphaned_terminated:EMP-003:AWS:Developer");
  assert.equal(findings[0].control_codes.includes("PCI-DSS-7.2.4"), true);
  assert.equal(publicFinding(findings[0]).finding_id, findings[0].id);
  assert.equal("email" in publicFinding(findings[0]), false);
  assert.equal(summarizeFindings(findings).total, 1);
});

test("vuln findings keep public CVE IDs and no raw PII in summary", () => {
  const findings = normalizeFindings("vuln", [
    {
      finding_type: "critical_or_high",
      severity: "CRITICAL",
      detail: "Deduplicated scanner finding requires remediation.",
      host: "web-01",
      internal_ip: "10.20.4.11",
      package_name: "log4j-core",
      installed_version: "2.14.1",
      cve_id: "CVE-2021-44228",
      fixed_version: "2.17.1",
      occurrences: 2n,
      scan_id: "SC-002",
      scanned_at: "2026-12-21T08:00:00Z"
    }
  ]);
  assert.equal(findings[0].id, "vuln:critical_or_high:web-01:log4j-core:CVE-2021-44228");
  assert.equal(findings[0].cve_id, "CVE-2021-44228");
  assert.equal(findings[0].control_codes.includes("ISO27001-A.8.8"), true);
  const summary = summarizeFindings(findings);
  assert.deepEqual(summary.control_codes, ["ISO27001-A.8.8", "ISO27001-A.8.2", "SOC2-CC6.1"].sort());
});

test("sanitised peer payload contains only CVE IDs and control codes", () => {
  const findings = normalizeFindings("vuln", [
    {
      finding_type: "critical_or_high",
      severity: "CRITICAL",
      detail: "x",
      host: "web-01",
      internal_ip: "10.20.4.11",
      package_name: "log4j-core",
      installed_version: "2.14.1",
      cve_id: "CVE-2021-44228",
      fixed_version: "2.17.1",
      occurrences: 1,
      scan_id: "SC-001",
      scanned_at: "2026-12-20T08:00:00Z"
    }
  ]);
  const result = extractLookupPayload(findings);
  assert.deepEqual(result.payload, {
    cve_ids: ["CVE-2021-44228"],
    control_codes: ["ISO27001-A.8.2", "ISO27001-A.8.8", "SOC2-CC6.1"]
  });
  assert.equal(result.exact_json.includes("web-01"), false);
  assert.equal(result.exact_json.includes("10.20.4.11"), false);
  assert.equal(result.exact_json.includes("@"), false);
  assert.equal(result.inspection.safe, true);
  assert.equal(inspectEgressPayload({ cve_ids: ["not-a-cve"], control_codes: [] }).safe, false);
  assert.equal(inspectEgressPayload({ email: "a@b.co", cve_ids: [], control_codes: [] }).safe, false);
  assert.equal(schemaOnlySummary([{ table: "hris_roster", columns: ["employee_id"], row_count: 12 }]).raw_rows_transmitted, 0);
});

test("receipt hashes are deterministic and exports contain no raw PII", async () => {
  const findings = normalizeFindings("uar", [
    {
      finding_type: "dormant_90d",
      severity: "medium",
      detail: "Active account has no login in more than 90 days.",
      entitlement_id: "ENT-1005",
      employee_id: "EMP-004",
      full_name: "Noah Lim",
      email: "noah.lim@example.test",
      department: "Operations",
      system: "Okta",
      role: "SalesforceUser",
      privilege_level: "STANDARD",
      account_status: "ACTIVE",
      approver_email: "mark.reyes@example.test",
      last_login_date: "2026-06-01",
      last_reviewed_date: "2026-09-01"
    }
  ]);
  const decisions = {
    [findings[0].id]: { decision: "REVOKE", rationale: "Account inactive.", reviewer: "Stage 1 check" }
  };
  const args = {
    preset: "uar",
    asOf: "2026-12-25",
    executedAt: "2026-12-25T00:00:00Z",
    inputHashes: { "hris_roster.csv": "abc", "iam_entitlements.csv": "def" },
    sql: buildPresetSql("uar"),
    findings,
    decisions,
    peer: null
  };
  const a = await buildReceipt(args);
  const b = await buildReceipt(args);
  assert.equal(a.receipt_hash, b.receipt_hash);
  assert.equal(a.receipt_hash.length, 64);
  assert.equal(canonicalJson({ b: 1, a: 2 }), '{"a":2,"b":1}');
  assert.equal((await sha256Hex("abc")).length, 64);
  const json = receiptToJson(a);
  const csv = receiptToCsv(a);
  const md = receiptToMarkdown(a);
  assert.equal(json.includes("noah.lim@example.test"), false);
  assert.equal(csv.includes("noah.lim@example.test"), false);
  assert.equal(md.includes("noah.lim@example.test"), false);
  assert.match(md, /DataLoom audit receipt/);
  assert.match(csv, /REVOKE/);
});
