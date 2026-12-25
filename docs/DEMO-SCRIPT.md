# DataLoom demo script (human-recorded, under 2 minutes)

Target runtime: 110-115 seconds. Hard maximum: 120 seconds.
Format: entrant records their own voice while driving the app in a browser. No AI voice, no background music, no third-party logos, synthetic data only.
Reference: `docs/SUBMISSION.md` has the feature description and honest verification status.

## Preflight (do this before recording)

1. From `/home/kaoru/projects/dataloom` with Node 22+:
   ```sh
   node scripts/check-all.mjs
   node scripts/serve_site.mjs desk --port 8099
   node scripts/serve_site.mjs intel-peer --port 8098 --open-as localhost
   ```
   Confirm `check-all.mjs` prints `PASS: 4 checks passed`. Leave both servers running. Do not show the terminal in the video.
2. Open `http://127.0.0.1:8099/workbench.html` in a clean browser profile (the root `/` is the landing page). The workbench page should show the "DataLoom" header, the title "Evidence triage workbench", the preset control, and after the automatic load finishes, the status line "Loaded 2 synthetic tables locally. Select Run audit to begin."
3. Use a clean browser window with no saved keys. Do not open the assistant settings panel in the video. Never show `.env`, an API key, or a terminal.
4. Test the full click path once before recording. The expected values below were verified live in local Chrome 159 on 2026-12-25 (UAR 8 findings, 109-byte payload, 5 controls; vulnerability 11 findings, 177-byte payload, 3 KEV matches, 3 missing, 3 controls), and the screenshots were recaptured from that fixed state. Reconfirm them once in your browser before recording. If the peer call fails, fix the local peer server and retake; do not fake the result.
5. Check the console/network isn't visible. Hide bookmarks bar, downloads shelf, notifications, and other tabs. Close extensions that pop up.
6. Use synthetic demo data only. All names use `example.test` emails and the scanner IPs are documentation-style `10.20.x.x` addresses.

## Main script (115 seconds)

### 0:00-0:11 - Hook and what is on screen

**Spoken line**: "This is DataLoom, a zero-upload workbench for access reviews and vulnerability evidence triage. It runs in the browser, and this demo uses only synthetic data. No API key is configured."

**Screen actions**: Start at the top of the desk page. Point to the title, the "User access review" preset control, and the "Run audit" button beside "Load synthetic data".

**Exact expected on-screen evidence**:
- Page title: "Evidence triage workbench"
- Preset control: "User access review" selected (`role="group"` with `aria-pressed="true"`), next to "Vulnerability and SBOM"
- Left rail "Loaded datasets" listing `hris_roster.csv` (12 rows, 9 cols) and `iam_entitlements.csv` (15 rows, 8 cols), the fine note "Bundled synthetic demo data only. The demo parses CSV snapshots into DuckDB-WASM locally in your browser; nothing is sent to a server.", and an "Active review rules" list.
- Status line after autoload: "Loaded 2 synthetic tables locally. Select Run audit to begin."
- The assistant section (lower on the page, do not scroll to it in the main cut) would show it is waiting for a provider key; the page works without one.

### 0:11-0:27 - Zero-key UAR audit

**Spoken line**: "I click Run audit. DataLoom loads the bundled HRIS and IAM tables into DuckDB-WASM in this tab and runs a fixed SQL query. It returns eight findings, four of them high severity, with five controls touched."

**Screen actions**: Click **Run audit**. Wait for the status to finish. Point to the summary stat strip ("Findings", "High or critical", "Controls touched", "Query time") and the findings table.

**Exact expected on-screen evidence**:
- Status: `Audit complete: 8 findings in <number> ms.`
- Summary: Findings `8`, High or critical `4`, Controls touched `5`, Query time `<number> ms`
- Audit meta: `User access review · as of 2026-12-25 · executed <timestamp> · 8 SQL rows`
- Findings table has 8 rows. The Finding column shows short labels `F-01`…`F-08`; the full finding ID is the cell's hover title and appears in the detail panel. Every Decision cell starts as `Not reviewed`.
- First selected finding is `F-01` (`uar:orphaned_terminated:EMP-003:AWS:Developer`).
- All 8 rows (short label, full finding ID, type/severity, top to bottom):
  1. `F-01` `uar:orphaned_terminated:EMP-003:AWS:Developer` (orphaned terminated, high)
  2. `F-02` `uar:unapproved_privileged:EMP-005:AWS:BillingAdmin` (unapproved privileged, high)
  3. `F-03` `uar:unapproved_privileged:EMP-005:GitHub:org-owner` (unapproved privileged, high)
  4. `F-04` `uar:unapproved_privileged:EMP-009:GitHub:org-owner` (unapproved privileged, high)
  5. `F-05` `uar:dormant_90d:EMP-004:Okta:SalesforceUser` (dormant 90d, medium)
  6. `F-06` `uar:dormant_90d:EMP-011:AWS:AdministratorAccess` (dormant 90d, medium)
  7. `F-07` `uar:it_self_review:EMP-005:GitHub:org-owner` (it self review, medium)
  8. `F-08` `uar:it_self_review:EMP-009:GitHub:org-owner` (it self review, medium)

### 0:27-0:44 - Finding detail and reviewer decision

**Spoken line**: "I can open a finding and see the local evidence: the terminated employee, the active AWS entitlement, and the mapped controls. I record a human decision here. I choose Revoke, add a short rationale, and save."

**Screen actions**: Click **Review** on the first row (`F-01`). The "Review finding" side sheet opens from the right. Point to the finding fields and evidence block. Select the **REVOKE** radio option, set Reviewer to `Demo reviewer`, type rationale `Synthetic terminated employee retains active AWS access.`, and click **Save decision**.

**Exact expected on-screen evidence**:
- Review finding sheet for the first row:
  - Heading: `Review finding`; key `uar:orphaned_terminated:EMP-003:AWS:Developer`; title `Orphaned terminated account`; sentence `Terminated employee retains an active entitlement.`
  - Severity: `High`
  - Local subject: `Lena Cruz (lena.cruz@example.test)`
  - Scope: `AWS / Developer`
  - Evidence: `approver mark.reyes@example.test; last login 2026-09-10; level STANDARD`
  - Controls: `ISO27001-A.5.18, PCI-DSS-7.2.4, SOC2-CC6.1, SOC2-CC6.3`
  - Department: `Sales`
  - Approver: `mark.reyes@example.test`
  - Last login: `2026-09-10`
  - Reviewer decision radios: RETAIN, REVOKE, REMEDIATE, ACCEPT_RISK
- After saving: status `Decision recorded for uar:orphaned_terminated:EMP-003:AWS:Developer: REVOKE.`
- First row Decision column changes from `Not reviewed` to `revoke` (friendly table label; the action/detail code is `REVOKE`).
- Ledger summary: `1 of 8 findings have a recorded decision. Undecided findings will be marked NOT_REVIEWED in the receipt.`

### 0:44-0:59 - Sanitized payload, consent card, and intel peer response

**Spoken line**: "DataLoom builds the smallest outbound payload: only control codes here, no names, emails, hosts, or raw rows. The consent card shows the exact bytes. I approve it, and the separate intel peer returns five control summaries."

**Screen actions**: Click the **Outbound payload inspector** tab (or the top-nav **Intel peer** link) to open the peer panel. Click **Build sanitized lookup**. Point to the payload inspector and the JSON block. Click **Send lookup to intel peer**. The consent dialog appears. Point to the peer origin and payload. Click **Send to intel peer**. Wait for the peer response in the right column.

**Exact expected on-screen evidence**:
- After Build sanitized lookup:
  - Status: `Sanitized lookup built: 0 CVE ID(s), 5 control code(s), 109 bytes.`
  - Inspector line: `109 bytes outbound. Allowed fields: cve_ids, control_codes. Raw rows: 0. PII fields: 0.`
  - JSON block:
    ```json
    {
      "cve_ids": [],
      "control_codes": [
        "ISO27001-A.5.18",
        "ISO27001-A.8.2",
        "PCI-DSS-7.2.4",
        "SOC2-CC6.1",
        "SOC2-CC6.3"
      ]
    }
    ```
- Consent dialog:
  - Heading: `Send sanitized lookup to the intel peer?`
  - Peer origin line: `Peer origin: http://127.0.0.1:8098`
  - Exact payload above, byte line `109 bytes outbound · Allowed fields: cve_ids, control_codes · Raw rows: 0 · PII fields: 0`, and buttons `Send to intel peer` and `Keep data local`
- After clicking Send to intel peer:
  - Peer status line: `Peer answered: 0 KEV match(es), 5 control summary item(s).`
  - Workbench status: `Peer enrichment complete. Raw rows never left the browser.`
  - Peer response summary: Peer origin `http://127.0.0.1:8098`, Network `dataloom_intel_peer`, Outbound bytes `109`, Outbound payload SHA-256 `<64 hex>`, CISA KEV snapshot `2026.12.23`, Snapshot SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b`, Controls returned `5`
  - KEV list: `No CVE IDs in the payload matched the KEV snapshot.`
  - Control list shows five entries: `ISO27001-A.5.18`, `ISO27001-A.8.2`, `PCI-DSS-7.2.4`, `SOC2-CC6.1`, `SOC2-CC6.3`

### 0:59-1:29 - Vulnerability preset, KEV enrichment, and controls

**Spoken line**: "Now the vulnerability preset. Run audit deduplicates the synthetic scanner rows and returns eleven findings. The sanitized payload now carries six public CVE IDs and three control codes, 177 bytes. I approve the same consent card. The peer matches three CVEs in the CISA KEV snapshot and returns three control summaries. The other three CVEs are listed as not in KEV, which is not proof of safety."

**Screen actions**: Click the **Vulnerability and SBOM** preset button. Click **Run audit**. Wait for completion. Click **Build sanitized lookup**. Click **Send lookup to intel peer**. In the consent dialog, point to the CVE IDs and byte count, then click **Send to intel peer**. Wait for the response. Point to the three KEV match rows and the missing list.

**Exact expected on-screen evidence**:
- After Run audit:
  - Status: `Audit complete: 11 findings in <number> ms.`
  - Summary: Findings `11`, High or critical `11`, Controls touched `3`, Query time `<number> ms`
  - Audit meta: `Vulnerability and SBOM triage · as of 2026-12-25 · executed <timestamp> · 11 SQL rows`
  - Findings table has 11 rows with short labels `F-01`…`F-11` and full finding IDs in the hover title/detail. Every Decision cell starts as `Not reviewed`.
  - First selected finding: `F-01` (`vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362`).
  - All 11 rows (short label, full finding ID, top to bottom):
    1. `F-01` `vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362`
    2. `F-02` `vuln:critical_or_high:vpn-01:panos-globalprotect:CVE-2024-3400`
    3. `F-03` `vuln:critical_or_high:web-01:log4j-core:CVE-2021-44228`
    4. `F-04` `vuln:duplicate_finding:web-01:log4j-core:CVE-2021-44228`
    5. `F-05` `vuln:missing_fix:api-02:moveit-transfer:CVE-2023-34362`
    6. `F-06` `vuln:critical_or_high:api-02:openssl:CVE-2022-3602`
    7. `F-07` `vuln:critical_or_high:db-01:postgresql:CVE-2026-9999`
    8. `F-08` `vuln:critical_or_high:web-01:openssl:CVE-2022-3602`
    9. `F-09` `vuln:critical_or_high:web-02:curl:CVE-2023-38545`
    10. `F-10` `vuln:duplicate_finding:web-02:curl:CVE-2023-38545`
    11. `F-11` `vuln:missing_fix:db-01:postgresql:CVE-2026-9999`
- After Build sanitized lookup:
  - Status: `Sanitized lookup built: 6 CVE ID(s), 3 control code(s), 177 bytes.`
  - Inspector line: `177 bytes outbound. Allowed fields: cve_ids, control_codes. Raw rows: 0. PII fields: 0.`
  - JSON block:
    ```json
    {
      "cve_ids": [
        "CVE-2021-44228",
        "CVE-2022-3602",
        "CVE-2023-34362",
        "CVE-2023-38545",
        "CVE-2024-3400",
        "CVE-2026-9999"
      ],
      "control_codes": [
        "ISO27001-A.8.2",
        "ISO27001-A.8.8",
        "SOC2-CC6.1"
      ]
    }
    ```
- Consent dialog:
  - `Peer origin: http://127.0.0.1:8098` and the 177-byte payload above
- After clicking Send to intel peer:
  - Peer status: `Peer answered: 3 KEV match(es), 3 control summary item(s).`
  - Peer response summary: Outbound bytes `177`, Outbound payload SHA-256 `<64 hex>`, CISA KEV snapshot `2026.12.23`, Snapshot SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b`, Controls returned `3`
  - KEV list shows three matches:
    - `CVE-2021-44228: Apache / Log4j2 · due 2021-12-24 · ransomware Known`
    - `CVE-2023-34362: Progress / MOVEit Transfer · due 2023-06-23 · ransomware Known`
    - `CVE-2024-3400: Palo Alto Networks / PAN-OS · due 2024-04-19 · ransomware Known`
  - Missing list: `Not in KEV snapshot: CVE-2022-3602, CVE-2023-38545, CVE-2026-9999`
  - Control list shows three entries: `ISO27001-A.8.2`, `ISO27001-A.8.8`, `SOC2-CC6.1`

### 1:29-1:41 - Record a vulnerability decision

**Spoken line**: "I record one decision for the MOVEit finding. The synthetic scan shows no fixed version, so I choose Remediate and save."

**Screen actions**: Click **Review** on the first vulnerability row (`F-01`). Confirm the Review finding sheet shows `api-02`, `moveit-transfer@2023.0.1`, `CVE-2023-34362`. Select the **REMEDIATE** radio option, set Reviewer to `Demo reviewer`, type rationale `Synthetic MOVEit Transfer finding has no fixed version.`, and click **Save decision**.

**Exact expected on-screen evidence**:
- Detail fields in order:
  - Key: `vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362`; title `Critical or high finding`; sentence `Deduplicated scanner finding requires remediation.`
  - Severity: `Critical`
  - Local subject: `api-02 (10.20.4.22) · moveit-transfer@2023.0.1`
  - Scope: `moveit-transfer@2023.0.1 · CVE-2023-34362`
  - Evidence: `fixed none; seen 1x; scan SC-005`
  - Controls: `ISO27001-A.8.8, ISO27001-A.8.2, SOC2-CC6.1`
  - Host: `api-02 (10.20.4.22)`
  - Package: `moveit-transfer@2023.0.1`
  - CVE: `CVE-2023-34362`
  - Fixed version: `none`
- Status: `Decision recorded for vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362: REMEDIATE.`
- First row Decision column changes from `Not reviewed` to `remediate` (detail/action code is `REMEDIATE`).
- Ledger summary: `1 of 11 findings have a recorded decision. Undecided findings will be marked NOT_REVIEWED in the receipt.`

### 1:41-1:55 - Finalize the receipt and close

**Spoken line**: "Finally, I finalize the audit pack. The browser asks me to confirm because it is irreversible. The receipt has a SHA-256 hash over the inputs, SQL, decisions, and peer snapshot, and I can download it as Markdown, CSV, or JSON. Raw rows stayed in this tab. Only the sanitized IDs crossed to the peer."

**Screen actions**: Click the **Decision ledger & SHA-256 export** tab (or the top-nav **Audit receipt** link). Set Reviewer name for sign-off to `Demo reviewer`. Click **Finalize audit pack**. In the browser confirmation dialog, click **OK**. Pause so the receipt hash line is readable. Point to the three download buttons. Optionally click **Download JSON** and show the downloaded filename or briefly show the file in a text editor (do not show a terminal or keys). Stop timer at or before 1:55.

**Exact expected on-screen evidence**:
- Browser confirmation text: `Finalize the audit receipt for 11 findings? You can still inspect and download it afterwards.`
- After confirming:
  - Status line: `Finalized. Receipt hash <16 lowercase hex characters>…`
  - Receipt hash line: `Receipt SHA-256: <64 lowercase hex characters>`
  - Buttons visible: `Download Markdown`, `Download CSV`, `Download JSON`
  - Workbench status: `Audit receipt finalized.`
- If showing the JSON download, filename is `dataloom-audit-vuln-2026-12-25.json`. It contains:
  - `"schema": "dataloom-audit-receipt/v1"`
  - `"preset": "vuln"`
  - `"summary": { "finding_count": 11, "decided_count": 1, "undecided_count": 10 }`
  - `"peer"` with `"snapshot_version": "2026.12.23"`, the snapshot SHA-256, `"outbound_byte_length": 177`, and `"outbound_payload_sha256"`
  - `"privacy": { "raw_rows_left_browser": 0, "pii_fields_in_receipt": 0, ... }`
  - `"receipt_hash"` matching the on-screen 64-character hash (the exact hash varies with timestamps and decisions; do not script a fixed hash)

## 30-second cut

Target: 30 seconds. Same browser flow, skip the finding detail and one decision beat.

### 0:00-0:05 - Hook

**Spoken line**: "DataLoom runs access reviews and vulnerability triage in the browser. Synthetic data only, zero API keys."
**Screen actions**: Desk page at top, UAR preset selected.
**Evidence**: Hero title, "User access review" preset selected, status "Ready. Select a preset and run an audit to begin."

### 0:05-0:13 - UAR audit

**Spoken line**: "Run audit loads the synthetic HRIS and IAM tables into DuckDB-WASM and returns eight findings, four high severity, five controls."
**Screen actions**: Click **Run audit**. Point to summary stats and findings table.
**Evidence**: Status `Audit complete: 8 findings in <number> ms.`; Findings `8`; High or critical `4`; Controls touched `5`; first row `F-01` (`uar:orphaned_terminated:EMP-003:AWS:Developer`).

### 0:13-0:20 - Sanitized lookup and consent

**Spoken line**: "The sanitized lookup carries only control codes, 109 bytes. The consent card shows the exact payload before anything leaves the tab."
**Screen actions**: Open the **Outbound payload inspector** tab. Click **Build sanitized lookup**. Point to inspector line and JSON. Click **Send lookup to intel peer**; point to consent card; click **Send to intel peer**.
**Evidence**: `109 bytes outbound. Allowed fields: cve_ids, control_codes. Raw rows: 0. PII fields: 0.`; consent dialog with `Peer origin: http://127.0.0.1:8098` and the JSON; after sending, status `Peer answered: 0 KEV match(es), 5 control summary item(s).`

### 0:20-0:27 - Vulnerability preset and KEV match

**Spoken line**: "Switch to vulnerability triage. Eleven findings, 177 sanitized bytes, and the peer matches three CVEs in the CISA KEV snapshot."
**Screen actions**: Click **Vulnerability and SBOM** preset button. Click **Run audit**. Wait. Click **Send lookup to intel peer** (auto-extracts) or **Build sanitized lookup** then send; click **Send to intel peer** in the consent card.
**Evidence**: Status `Audit complete: 11 findings in <number> ms.`; Findings `11`; first row `F-01` (`vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362`); consent payload 177 bytes with six CVE IDs; after send, status `Peer answered: 3 KEV match(es), 3 control summary item(s).`; KEV matches for `CVE-2021-44228`, `CVE-2023-34362`, `CVE-2024-3400`; missing list `CVE-2022-3602, CVE-2023-38545, CVE-2026-9999`.

### 0:27-0:30 - Receipt hash

**Spoken line**: "Finalize writes the receipt, and the SHA-256 hash covers the inputs, SQL, decisions, and peer snapshot. Raw rows never left the browser."
**Screen actions**: Open the **Decision ledger & SHA-256 export** tab. Click **Finalize audit pack**, then **OK** in the browser confirm. Point at hash line and download buttons.
**Evidence**: Confirm text `Finalize the audit receipt for 11 findings? You can still inspect and download it afterwards.`; `Receipt SHA-256: <64 lowercase hex characters>`; buttons `Download Markdown`, `Download CSV`, `Download JSON`.

## Recording notes

- **Browser and viewport**: Chrome desktop, fullscreen, 100% zoom, 1440 px wide viewport (for example a 1440 x 900 responsive viewport or a 1440-wide window). Record at 1920 x 1080 or 1440 x 900. Close DevTools, bookmarks bar, extensions, and notifications. Use a clean profile so no saved keys or account avatars appear.
- **No keys on screen**: The zero-key flow needs no provider key. Do not open the assistant settings panel, `.env`, or a terminal. Check the recording for accidental key/password manager overlays before uploading.
- **Synthetic data only**: Use the bundled CSVs. Say "synthetic data" in the video. Do not load real employer or customer data.
- **Human voice only**: Record your own live narration. No AI-generated voice, no text-to-speech, no background music, no stock footage.
- **No third-party trademarks or copyrighted music**: No logos, no music, no copyrighted clips. Standard names shown in the UI (CISA KEV, ISO 27001, SOC 2, PCI DSS) are factual references in the product UI; do not imply endorsement.
- **Pacing and timing**: Rehearse once with a timer. Aim for 110-115 seconds; stop before 120. Query times and the receipt hash vary per run, so do not promise exact millisecond numbers or a fixed hash out loud. If a click misses or the peer call stalls, pause and retake rather than narrating over an error.
- **Peer beat**: Both local servers must be running and the desk page loaded from `http://127.0.0.1:8099/`. If the consent card's peer origin differs or the call is refused, verify `docs/DEPLOYMENT.md` run commands, reload the desk page, and test once more; do not record a broken peer response.
- **YouTube upload**: Upload as **Public** (not unlisted or private). Title should name DataLoom and mention the Open Agentic Web Challenge. Put the live URL and repo URL in the description only once they exist. Verify playback in an incognito window and confirm the video belongs to this project before submitting.
- **Final video length**: Confirm the uploaded file is under 2:00 and visibly recorded in a browser with the entrant explaining aloud, matching the hackathon rule in `CONSTRAINTS.md`.
