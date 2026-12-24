// Tamper-evident audit receipt generation: SHA-256 hashes plus Markdown/CSV/JSON exports.

const RECEIPT_SCHEMA = "dataloom-audit-receipt/v1";

export function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(",")}}`;
}

export async function sha256Hex(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function decisionRows(findings, decisions) {
  return findings.map((finding) => {
    const entry = decisions?.[finding.id] || null;
    return {
      finding_id: finding.id,
      finding_type: finding.finding_type,
      severity: finding.severity,
      control_codes: [...(finding.control_codes || [])],
      cve_id: finding.cve_id || null,
      decision: entry?.decision || "NOT_REVIEWED",
      rationale: entry?.rationale || "",
      reviewer: entry?.reviewer || ""
    };
  });
}

export async function buildReceipt({
  preset,
  asOf,
  executedAt,
  inputHashes,
  sql,
  findings,
  decisions,
  peer,
  toolVersion = "0.1.0"
}) {
  const rows = decisionRows(findings || [], decisions || {});
  const types = {};
  for (const row of rows) {
    types[row.finding_type] = (types[row.finding_type] || 0) + 1;
  }
  const body = {
    schema: RECEIPT_SCHEMA,
    tool_version: toolVersion,
    preset,
    as_of: asOf,
    executed_at: executedAt,
    input_hashes: inputHashes || {},
    executed_sql: sql || "",
    summary: {
      finding_count: rows.length,
      finding_types: types,
      decided_count: rows.filter((row) => row.decision !== "NOT_REVIEWED").length,
      undecided_count: rows.filter((row) => row.decision === "NOT_REVIEWED").length
    },
    findings: rows,
    peer: peer
      ? {
          origin: peer.origin || null,
          network: peer.network || "dataloom_intel_peer",
          snapshot_version: peer.snapshot?.cisa_kev?.catalog_version || null,
          snapshot_sha256: peer.snapshot?.cisa_kev?.sha256 || null,
          outbound_byte_length: peer.outbound_byte_length ?? null,
          outbound_payload_sha256: peer.outbound_payload_sha256 || null
        }
      : null,
    privacy: {
      raw_rows_left_browser: 0,
      pii_fields_in_receipt: 0,
      note: "Receipt contains finding IDs, types, controls and reviewer decisions only. Raw input rows are represented by SHA-256 hashes."
    }
  };
  const receiptHash = await sha256Hex(canonicalJson(body));
  return { ...body, receipt_hash: receiptHash };
}

export function receiptToJson(receipt) {
  return `${JSON.stringify(receipt, null, 2)}\n`;
}

export function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function receiptToCsv(receipt) {
  const header = [
    "receipt_hash",
    "schema",
    "preset",
    "as_of",
    "executed_at",
    "finding_id",
    "finding_type",
    "severity",
    "cve_id",
    "control_codes",
    "decision",
    "reviewer",
    "rationale"
  ];
  const lines = [header.join(",")];
  for (const row of receipt.findings) {
    lines.push(
      [
        receipt.receipt_hash,
        receipt.schema,
        receipt.preset,
        receipt.as_of,
        receipt.executed_at,
        row.finding_id,
        row.finding_type,
        row.severity,
        row.cve_id || "",
        row.control_codes.join(";"),
        row.decision,
        row.reviewer,
        row.rationale
      ]
        .map(csvCell)
        .join(",")
    );
  }
  return `${lines.join("\n")}\n`;
}

export function receiptToMarkdown(receipt) {
  const lines = [
    `# DataLoom audit receipt`,
    "",
    `- **Receipt hash:** \`${receipt.receipt_hash}\``,
    `- **Schema:** ${receipt.schema}`,
    `- **Preset:** ${receipt.preset}`,
    `- **As of:** ${receipt.as_of}`,
    `- **Executed at:** ${receipt.executed_at}`,
    `- **Findings:** ${receipt.summary.finding_count} (${receipt.summary.decided_count} decided, ${receipt.summary.undecided_count} undecided)`,
    "",
    "## Input hashes",
    "",
    "| File | SHA-256 |",
    "| --- | --- |",
    ...Object.entries(receipt.input_hashes).map(([name, hash]) => `| ${name} | \`${hash}\` |`),
    "",
    "## Findings and decisions",
    "",
    "| Finding | Type | Severity | Decision | Reviewer | Rationale |",
    "| --- | --- | --- | --- | --- | --- |",
    ...receipt.findings.map(
      (row) =>
        `| \`${row.finding_id}\` | ${row.finding_type} | ${row.severity} | ${row.decision} | ${row.reviewer || "-"} | ${(row.rationale || "-").replaceAll("|", "\\|")} |`
    ),
    "",
    "## Executed SQL",
    "",
    "```sql",
    receipt.executed_sql,
    "```",
    "",
    "## Peer enrichment",
    "",
    receipt.peer
      ? `- Origin: ${receipt.peer.origin}\n- Snapshot: ${receipt.peer.snapshot_version || "unknown"}\n- Snapshot SHA-256: \`${receipt.peer.snapshot_sha256 || "unknown"}\`\n- Outbound bytes: ${receipt.peer.outbound_byte_length ?? "unknown"}\n- Outbound payload SHA-256: \`${receipt.peer.outbound_payload_sha256 || "unknown"}\``
      : "- Not requested",
    "",
    "## Privacy note",
    "",
    receipt.privacy.note,
    "",
    "A SHA-256 receipt is tamper-evident for comparison: changing any recorded value changes the receipt hash. It is not a signature by a trusted authority or a server timestamp.",
    ""
  ];
  return lines.join("\n");
}
