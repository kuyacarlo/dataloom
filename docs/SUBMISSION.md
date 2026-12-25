# DataLoom submission pack

Cognizant Open Agentic Web Challenge (Devpost challenge id 32026).
Canonical deadline: Monday, January 11, 2027, 8:00 AM Pacific Time = Tuesday, January 12, 2027, 00:00 GMT+8.
Internal target from `CONSTRAINTS.md`: submit before January 1, 2027 and recheck by January 2-3, 2027.

## Live project

- Landing page: https://dataloom.kuyacarlo.dev/
- Workbench: https://dataloom.kuyacarlo.dev/workbench.html
- Assistant: https://dataloom.kuyacarlo.dev/assistant.html
- Intel peer: https://dataloom-peer.kuyacarlo.dev/
- Public repository: https://github.com/kuyacarlo/dataloom

GitHub Actions `Deploy and verify` run `51770519780` deployed both origins with the redesigned UI and passed live `check_site.mjs --scripted-only` on both origins plus `check_partner.mjs`. Local browser checks cover the UAR and vulnerability flows, decision review sheet, tabbed peer/receipt panels, filters, consent, downloads, and assistant mount. The default router is OpenRouter; a real-key conformance run has not been executed with a provider key yet, while all scripted-only checks pass.

## One-line pitch

DataLoom is a zero-upload, browser-local DuckDB-WASM workbench for access-review and vulnerability evidence triage, with an Open Agentic Web split-execution peer for public KEV and control lookups.

## Paste-ready Devpost text description

DataLoom is an open-source (MIT), static, browser-local evidence triage workbench for lean security and compliance teams. When an ISO 27001, SOC 2, or PCI DSS v4.0.1 audit or a CISA KEV alert arrives, teams need to reconcile HRIS, IAM, and vulnerability-scanner CSV exports, check public threat and control references, record reviewer decisions, and produce defensible evidence without uploading private rows to a SaaS backend.

DataLoom runs deterministic DuckDB-WASM queries inside the browser. The user access review preset joins a bundled synthetic HRIS roster and IAM entitlements to flag terminated employees with active access, unapproved privileged access, dormant accounts with no login in over 90 days, and IT self-review conflicts. The vulnerability/SBOM preset deduplicates scanner rows and flags critical/high, duplicate, and missing-fix findings. A reviewer records RETAIN, REVOKE, REMEDIATE, or ACCEPT_RISK with a rationale, then finalizes an audit receipt exportable as Markdown, CSV, and JSON with SHA-256 hashes of input files, executed SQL, decisions, and peer snapshot metadata.

The app uses Open Agentic Web split execution across two static origins. The desk origin keeps private tables in browser memory and exposes typed local actions. A separate read-only intel peer origin serves a pinned CISA KEV snapshot and paraphrased compliance-control summaries through an OAW action bridge. A consent card shows the exact outbound JSON before any call. Only CVE IDs and control codes can cross to the peer; raw rows, emails, hostnames, and internal IPs stay in the desk tab. The page workflow, including the peer lookup, works in zero-key mode. An optional BYOK assistant defaults to OpenRouter with model `google/gemma-4-31b-it:free`; visitors can connect OpenRouter or enter their own OpenAI-compatible provider key.

Target users are solo or lean DevSecOps engineers, IT operations and security leads, GRC analysts, and fractional vCISOs or ISO 27001/SOC 2 consultants serving 20-250 person software, SaaS, fintech, healthtech, and IT services firms, with buyer/user split described below. DataLoom is not a Vanta/Drata replacement and does not certify SOC 2, ISO 27001, or Philippine NPC compliance.

## Problem and target ICP

- **Job** (from `README.md`): when an ISO 27001, SOC 2, or PCI DSS v4.0.1 audit or a CISA KEV active-exploitation alert hits, reconcile messy HRIS, IAM, and vulnerability-scanner CSV exports locally in the browser, cross-check them against public threat and compliance catalogs, record independent reviewer decisions, and export a SHA-256 audit receipt evidence pack.
- **ICP**: solo/lean DevSecOps engineers, IT-Operations/Security leads, GRC analysts, and fractional vCISOs or ISO 27001/SOC 2 consultants serving 20-250-person software, SaaS, fintech, healthtech, and IT-services firms (globally and Metro Manila/Cebu tech hubs).
- **Buyer**: CTO, CISO, VP Engineering, or fractional vCISO/auditor.
- **User**: DevSecOps, IT-ops, GRC analyst, or department owner.
- **Not for**: micro-enterprises; Fortune 500 or large contact-center BPO floors behind Purview DLP and VDI; small Philippine NGOs; non-technical generalists.
- **Positioning** (from `research/03-landscape.md`): auditor-ready, deterministic evidence packs for manual exports and lean teams. The wedge is zero-upload browser SQL, split-execution OAW peer with visible consent, deterministic SHA-256 receipt, and a zero-key demo.

## What is demonstrated

Five wedge features, described from the code in this repository.

1. **Zero-upload local triage engine (DuckDB-WASM and two guided presets)**
   - DuckDB-WASM is vendored under `desk/vendor/duckdb/` with no CDN. `desk/lib/duckdb-engine.js` loads the gzipped `duckdb-eh.wasm.gz` through `DecompressionStream` and runs in a Web Worker.
   - Bundled synthetic CSVs under `desk/data/synthetic/`: `hris_roster.csv` (12 rows), `iam_entitlements.csv` (15 rows), `trivy_scan.csv` (10 rows). There is currently no arbitrary file-upload control; the demo loads these bundled CSVs.
   - **Preset A, User Access Review**: joins `iam_entitlements` with `hris_roster` on active accounts and flags `orphaned_terminated`, `unapproved_privileged`, `dormant_90d` (more than 90 days since last login, as of `AS_OF_DATE` 2026-12-25), and `it_self_review`. Maps findings to ISO 27001:2022 A.5.18/A.8.2, SOC 2 CC6.1/CC6.3, and PCI DSS v4.0.1 7.2.4 control codes.
   - **Preset B, Vulnerability and SBOM triage**: deduplicates `trivy_scan` by host, package, and CVE; flags `critical_or_high`, `duplicate_finding`, and `missing_fix`; maps to ISO 27001:2022 A.8.8/A.8.2 and SOC 2 CC6.1.
   - Finding IDs are deterministic strings, for example `uar:orphaned_terminated:EMP-003:AWS:Developer` and `vuln:critical_or_high:api-02:moveit-transfer:CVE-2023-34362`.

2. **Split-execution OAW Action Bridge across two static origins**
   - **Site 1, dataloom desk** (`desk/`, local port 8099): private tables stay in browser memory. Registers six typed site actions:
     - `get_workbench_state` (read)
     - `load_local_table` (write, synthetic bundle `uar` or `vuln`)
     - `run_deterministic_audit` (write, preset `uar` or `vuln`)
     - `extract_sanitized_lookup_keys` (read)
     - `commit_reviewer_signoff` (write)
     - `finalize_audit_pack` (irreversible; browser confirmation required)
   - **Site 2, dataloom intel peer** (`intel-peer/`, local port 8098): read-only public reference site with a bundled CISA KEV snapshot (catalog version `2026.12.23`, 1,867 records, 2,012,516 bytes, SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b`), six paraphrased control summaries (ISO 27001 A.5.18/A.8.2/A.8.8, SOC 2 CC6.1/CC6.3, PCI DSS 7.2.4), and one separate legal-context entry (PH NPC Circular 2022-01, `kind: "legal_context"`, `applies_to: []`). The page heading is "Compliance control reference" and states the penalty schedule is legal context, not itself a control. Its bridge shares three read-only actions: `get_peer_snapshot`, `match_kev`, and `list_controls`.
   - Cross-origin consent card (`<dialog id="consent-dialog">` on the desk page) displays the peer origin and exact JSON payload before calling the peer. Declining sends nothing.
   - Egress validation in `desk/lib/sanitize.js` allows only keys `cve_ids` and `control_codes`, validates CVE and control-code formats, and rejects email-like values, IPv4-like values, private-key markers, host-like labels, unexpected fields, and payloads over 16,000 bytes.
   - OAW manifest, network JSON, links, `.well-known`, `agent-mcp.json`, action bridge files, runtime, `_headers`, and assets-only `wrangler.jsonc` configs exist for both origins. `desk/agent-manifest.json` sets `allowed_peers` to `["http://127.0.0.1:8098"]` and `peer_policy.mode` to `"closed"`; production must update these per `docs/DEPLOYMENT.md`.
   - OAW caveat: the cross-origin action bridge is an extension under OAW spec section 3.2, outside the minimum profile. Portable network publication and peer loading pass `check_site.mjs --local-site --scripted-only` independently of the extension, and `check_partner.mjs` covers the peer path; see the honest status below.

3. **Egress firewall and optional schema-only BYOK assistant**
   - The Outbound Payload Inspector displays the exact outbound JSON and byte count (109 bytes for the UAR payload, 177 bytes for the vulnerability payload). Before any peer call it shows 0 bytes outbound.
   - In zero-key mode no LLM key is needed for the workbench, audit, decision ledger, peer lookup, or receipt. Only the optional chat assistant needs a provider key.
   - Assistant tool results from the desk return summaries, finding IDs, finding types, severity counts, control codes, public CVE IDs, table schemas/counts, decision codes with a decided flag, and receipt metadata. Reviewer names are no longer exposed through `Workbench.publicState()`; receipt exports still include reviewer names by design. Raw rows are not returned to the model.
   - `inspectEgressPayload` marks `raw_row_count: 0` and `pii_field_count: 0` for the sanitized peer payload. `schemaOnlySummary` records `raw_rows_transmitted: 0` for assistant data.
   - Default router in both `agent-manifest.json` files is OpenRouter at `https://openrouter.ai/api/v1`; both networks configure model `google/gemma-4-31b-it:free`.

4. **HITL Decision Ledger and irreversible sign-off gate**
   - Per finding: `RETAIN`, `REVOKE`, `REMEDIATE`, or `ACCEPT_RISK`, plus rationale and reviewer name. Undecided findings are marked `NOT_REVIEWED` in the receipt; the findings table shows friendly labels (`Not reviewed`, `revoke`, `remediate`, and so on) while the detail/action codes and receipt remain uppercase decision codes.
   - The UAR rule set flags IT self-review conflicts where an IT department user's own email is the approver on their entitlement.
   - Finalizing is irreversible in the session. The page uses a browser confirmation dialog; the assistant path adds a custom confirmation dialog with reviewer, audit, findings, decided/undecided counts, and peer snapshot. `finalize_audit_pack` enforces `expectedVersion` from the latest read action.

5. **SHA-256 Audit Receipt and MIT open source**
   - Receipt schema `dataloom-audit-receipt/v1`, tool version `0.1.0`. Includes preset, `as_of`, `executed_at`, SHA-256 hashes of input files, executed SQL, finding/decision table, peer origin/network/snapshot version/snapshot SHA-256/outbound bytes/outbound payload SHA-256, and a privacy note.
   - `receipt_hash` is the SHA-256 of canonical JSON of the receipt body. Exports: Markdown, CSV, and JSON, downloadable from the desk page.
   - The receipt explicitly states it is a tamper-evident comparison hash, not a third-party signature or server timestamp.
   - The repository has an MIT `LICENSE` (Copyright 2026 John Carlo Santos / `kuyacarlo`).
   - The reusable `oaw-duckdb-split-bridge` module named in `README.md` is not yet extracted or published as a separate artifact. Do not claim it as a shipped artifact.

## Two-origin OAW split-execution architecture

| Site | Folder | Local port | Local URL | Worker name | Role |
| --- | --- | --- | --- | --- | --- |
| DataLoom desk | `desk/` | 8099 | `http://127.0.0.1:8099/` | `dataloom-desk` | Private tables in browser memory, deterministic audit, decisions, receipt export, six site actions |
| DataLoom intel peer | `intel-peer/` | 8098 | `http://127.0.0.1:8098/` (or printed `http://localhost:8098/`) | `dataloom-intel-peer` | Read-only CISA KEV snapshot and control summaries, three bridge actions |

**Data flow**: bundled synthetic CSV fetch -> DuckDB-WASM load -> preset SQL -> findings -> reviewer decisions -> sanitized lookup payload (`cve_ids`, `control_codes`) -> consent card -> peer bridge call -> local display of KEV/control response -> finalize receipt -> Markdown/CSV/JSON export.

**Local serving**: use `scripts/serve_site.mjs`, not the upstream `serve_site.mjs` from the OAW skill. The upstream copy lacks a `.wasm` MIME type mapping (`".wasm": "application/wasm"`), which the project copy adds. The desk now fetches `duckdb-eh.wasm.gz` and instantiates a `Blob` URL typed `application/wasm`, so the mapping is not on the current load path, but the project copy keeps it and is the script the docs and checks use.

**Hosting**: both origins are deployed on Cloudflare Workers static assets via GitHub Actions (`deploy.yml`), with `_headers` setting `Access-Control-Allow-Origin: *` on public OAW files and CSP on `runtime/sandbox-worker.js`. Live URLs: desk `https://dataloom.kuyacarlo.dev/`, peer `https://dataloom-peer.kuyacarlo.dev/`; public repo `https://github.com/kuyacarlo/dataloom`.

## Zero-key local demo

The full page workflow runs with no API key: run a preset audit, review findings, build the sanitized lookup, approve the consent card, receive the peer response, record decisions, finalize the receipt, and download exports. The chat assistant stays unconnected until a key is added in the provider settings panel, and the page remains usable without it. Synthetic demo datasets are bundled in the repo; no real personal or company data is required.

## Privacy claim (exact wording)

From `README.md`, exact copy:

> Raw rows never leave DuckDB-WASM; optional BYOK transmits only column schemas
> and aggregate metadata, inspectable byte-for-byte before sending.

What the code supports behind that claim:

- Raw CSV rows are loaded into the browser's DuckDB-WASM connection and are not sent to a server.
- The only cross-origin payload built for the intel peer is JSON with `cve_ids` and `control_codes`. `desk/lib/sanitize.js` validates the payload and rejects email-like values, IPv4-like values, private-key markers, host-like labels, unexpected fields, invalid CVE/control formats, and payloads over 16,000 bytes.
- The Outbound Payload Inspector and consent card show the exact JSON and byte count before sending. The peer receives only that sanitized payload after the visitor clicks "Send to intel peer".
- Assistant tool schemas describe returning summaries, schemas, counts, finding IDs, finding types, public CVE IDs, and control codes. The system instructions tell the model that raw HRIS/IAM/scanner rows stay in the local browser database and forbid asking the visitor to paste raw rows or personal details.
- The receipt stores finding IDs, types, severities, control codes, CVE IDs, decisions, reviewer names, rationales, and hashes of the input files. It does not include raw input rows. `receipt.privacy` records `raw_rows_left_browser: 0` and `pii_fields_in_receipt: 0`.
- When a BYOK assistant is used, chat messages and tool results go to the chosen LLM provider, and the page warns about that. Do not describe the assistant as "zero data retention" or "100% private AI".
- Do not claim SOC 2, ISO 27001, or NPC certification. Control summaries are paraphrased reference material, not legal advice and not a reproduction of the standards.

## Open source

- License: MIT, see `LICENSE` (Copyright 2026 John Carlo Santos, `kuyacarlo`).
- Source: https://github.com/kuyacarlo/dataloom (public, pushed), live at https://dataloom.kuyacarlo.dev/ and https://dataloom-peer.kuyacarlo.dev/.

## Run locally

Requires Node 22+.

```sh
# from /home/kaoru/projects/dataloom
node scripts/serve_site.mjs desk --port 8099
node scripts/serve_site.mjs intel-peer --port 8098 --open-as localhost
```

Open `http://127.0.0.1:8099/` for the landing page, `http://127.0.0.1:8099/workbench.html` for the workbench, and `http://127.0.0.1:8099/assistant.html` for the assistant page. Open `http://localhost:8098/` (or `http://127.0.0.1:8098/`) for the intel peer. The desk calls `http://127.0.0.1:8098` from `allowed_peers`. `--open-as` changes only the printed URL and keeps the server bound to loopback; it is used to give the two local sites different host names for browser cookie isolation.

Checks:

```sh
node scripts/check-all.mjs
node --test desk/tests/*.test.mjs intel-peer/tests/*.test.mjs
```

Latest local results observed on 2026-12-25 (Chrome 159 at `/home/kaoru/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`):

- `node scripts/check-all.mjs` -> `PASS: 4 checks passed` (network checks for both sites; 5 desk tests pass; 4 intel-peer tests pass).
- `node --test desk/tests/*.test.mjs intel-peer/tests/*.test.mjs` -> 9 tests pass, 0 fail.
- Official OAW checks against the local HTTP origins, scripted-only:
  - `check_site.mjs http://127.0.0.1:8098/ --local-site --scripted-only` -> PASS.
  - `check_site.mjs http://127.0.0.1:8099/ --local-site --scripted-only` -> PASS with P1-P6 all PASS.
  - `check_partner.mjs http://127.0.0.1:8098/dataloom_intel_peer --origin http://127.0.0.1:8099` -> OK.
- Earlier real-key attempt with the legacy Otari key returned HTTP 402 Insufficient funds; Otari is no longer the default router. A fresh real-key run with an OpenRouter key has not been executed yet; do not claim a real-key PASS.

Useful local URLs and files:

- Landing: `http://127.0.0.1:8099/`
- Workbench: `http://127.0.0.1:8099/workbench.html`
- Assistant: `http://127.0.0.1:8099/assistant.html`
- Intel peer: `http://127.0.0.1:8098/`
- Screenshots: `docs/screenshots/desk-1440.png`, `docs/screenshots/desk-390.png`, `docs/screenshots/intel-peer-1440.png`, `docs/screenshots/intel-peer-390.png`
- Demo script: `docs/DEMO-SCRIPT.md`
- Pitch package: `pitch/PITCH.md`, `pitch/slides.md`, `pitch/slides.pdf`, `pitch/slides-outline.md`
- Live gallery: https://dataloom.kuyacarlo.dev/gallery (`desk/gallery.html`, `desk/gallery/`)
- Deployment notes: `docs/DEPLOYMENT.md`

## LLM provider (OpenRouter)

- OpenRouter is the default BYOK router in both sites. `desk/agent-manifest.json` and `intel-peer/agent-manifest.json` set `llm_router.base_url` and `llm_router.byok_router` to `https://openrouter.ai/api/v1`.
- Both `desk/dataloom_desk.hocon` and `intel-peer/dataloom_intel_peer.hocon` configure model `google/gemma-4-31b-it:free`. The runtime's **Connect with OpenRouter** button and the settings panel also accept other supported provider keys.
- The static site does not read `.env`; keys stay in the visitor's browser or the runtime settings UI. For a local real-key conformance check, set `CONFORMANCE_OPENROUTER_API_KEY` in the environment for the command; never commit it. `.env` is gitignored and must never be committed, pasted into docs, shown in screenshots, or shown in the video.
- Real-key conformance with OpenRouter has not been run yet. Official conformance is scripted-only PASS; do not report a real-key PASS until the `CONFORMANCE_OPENROUTER_API_KEY` run passes.
- Otari is no longer the default provider. The vendored runtime still includes optional Otari support and `docs/OTARI-LOCAL.md` remains as an optional self-hosted test reference; the Devpost optional Otari account email/problem field does not apply unless an Otari account is used.

## Implemented vs not yet verified

### Implemented in the working tree

- DuckDB-WASM engine wrapper with local CSV registration and gzip wasm loading. `desk/vendor/duckdb/` ships only `duckdb-browser.bundle.mjs`, `duckdb-browser-eh.worker.js`, `duckdb-eh.wasm.gz` (7,639,912 bytes / ~7.3 MiB), and `NOTICE.md`; raw `.wasm` files were removed.
- Bundled synthetic HRIS, IAM, and Trivy-style CSV data.
- UAR and vulnerability/SBOM SQL presets, deterministic finding normalization, control-code mapping, and summary counts.
- Desk pages: landing page at `/`, workbench at `/workbench.html` with preset buttons (`role="group"` + `aria-pressed`), load demo, run audit, summary stats, findings table (short `F-##` labels with full finding ID in the hover title and detail), finding detail with formatted dates and no duplicate Employee row, decision form, executed SQL, sanitized lookup builder, Outbound Payload Inspector, peer response panel, consent dialog, finalize button, receipt hash, Markdown/CSV/JSON download buttons; separate assistant page at `/assistant.html` with chat and egress firewall stacked vertically.
- Desk site actions (six) and intel peer bridge actions (three).
- Sanitization/egress validation and schema-only assistant summaries; `Workbench.publicState()` exposes decision codes/decided flags and receipt metadata without reviewer names.
- Receipt builder with canonical JSON SHA-256 hash and three exporters.
- Intel peer page with KEV catalog search/filter, "Compliance control reference" table (6 controls + 1 legal-context entry), snapshot summary, favicon, and its own assistant.
- OAW manifests, HOCON sources, generated network/agent-mcp/.well-known/bridge files, runtime copies, `_headers` files, `wrangler.jsonc` configs, build/check scripts, CI workflow, and four recaptured screenshots.

### Verified locally

- `node scripts/check-all.mjs` passes (`PASS: 4 checks passed`; network `--check` for both sites, 5 desk tests and 4 intel-peer tests = 9 tests total, 0 failures).
- Official OAW checks pass locally in scripted-only mode: `check_site.mjs --local-site --scripted-only` PASS on both `8098` and `8099` (desk P1-P6 all PASS), and `check_partner.mjs ...` returns OK. These are local HTTP checks, not HTTPS live checks.
- Recaptured screenshots on 2026-12-25 for the redesigned UI: `desk-1440.png` (1440x3471), `desk-390.png` (390x7942), `intel-peer-1440.png` (1440x3455), `intel-peer-390.png` (390x7478). Both pages have `scrollWidth` equal to viewport width at 390 and 1440, no horizontal scroll, no console errors, and no overflow elements. The functional scale is 16px base, 14px controls and table cells, 13px metadata.
- Desktop screenshots show the rendered desk page after a UAR audit with 8 findings, 4 high/critical, 5 controls touched, and the intel peer page with 1,867 KEV entries, catalog version `2026.12.23`, 7 table rows (6 controls + 1 legal-context entry), and SHA-256 prefix `a3f9e35384b410fa…`.
- The bundled KEV snapshot file itself contains 1,867 records and matches the snapshot metadata hash in `intel-peer/data/snapshot.json`.
- Demo values were verified live in local Chrome 159: UAR 8 findings, 4 high/critical, 5 controls, 109-byte payload, 0 KEV matches, 5 controls returned; vulnerability 11 findings (5 critical, 6 high), 177-byte payload (6 CVE IDs, 3 control codes), 3 KEV matches (`CVE-2021-44228`, `CVE-2023-34362`, `CVE-2024-3400`), 3 missing (`CVE-2022-3602`, `CVE-2023-38545`, `CVE-2026-9999`), 3 controls returned. UAR first finding detail shows formatted `Last login: 2026-09-10` and no duplicate Employee row.
- `docs/DEPLOYMENT.md`, `README.md`, this file, and `CONSTRAINTS.md` are consistent on the two-origin split, ports, and MIT license.

### Not verified or not yet done

- **Cloudflare deployment is live and verified.** GitHub Actions `Deploy and verify` run `51770519780` deployed both origins with the redesigned UI; live `check_site.mjs --scripted-only` passed on both HTTPS origins (desk P1-P6 all PASS) and `check_partner.mjs` returned OK. Live desk serves `duckdb-eh.wasm.gz` (application/gzip). Full local browser flow passed (audit, filters, review sheet, peer enrichment, decision, receipt finalize/download, assistant mount).
- **Official OAW checks pass live in scripted-only mode; real-key conformance is pending.** Live `check_site.mjs` PASS on both origins and `check_partner.mjs` OK in Actions run `51770519780` and local runs. The default router is OpenRouter; a real-key run has not been executed yet, so do not report a real-key PASS.
- **Local browser two-origin peer flow is verified in zero-key mode** for UAR and vulnerability (see above); the video still needs to be recorded by the entrant in a browser with human explanation.
- **Public HTTPS URLs and public repo exist; no public YouTube video and no Devpost form submission yet.** Desk `https://dataloom.kuyacarlo.dev/`, peer `https://dataloom-peer.kuyacarlo.dev/`, repo `https://github.com/kuyacarlo/dataloom`. The video must be recorded by the entrant in a browser with human explanation.
- **Arbitrary user CSV upload is not implemented.** Only the bundled synthetic CSVs can be loaded. The desk fine-print now accurately says "Bundled synthetic demo data only. The demo parses CSV snapshots into DuckDB-WASM locally in your browser; nothing is sent to a server." (the earlier "Uploads are parsed" line was removed).
- **The threat/control reference is a pinned snapshot, not a live registry fetch.** The peer serves the pinned CISA KEV snapshot (`2026.12.23`) and static paraphrased control summaries plus one legal-context entry; describe it as a pinned snapshot in submission materials.
- **README status checklist is current as of 2026-12-25.** It shows deployed origins, local/CI tests and scripted-only conformance PASS, with real-key conformance and video/Devpost submission still unchecked; keep it in sync if those change.
- **The reusable `oaw-duckdb-split-bridge` community module named in `README.md` is not present as a separate package or published module.**
- **Keyed live assistant behavior with OpenRouter is not verified.** Manifests, network HOCON, runtime, and key settings UI are present and default to OpenRouter. A real-key run with an OpenRouter key has not been executed; the keyed chat turn and `.assistant-review` dialog have not been exercised; screenshots show the assistant waiting for a provider key.
- **Performance at larger CSV row counts was not measured.** The bundled demo tables are small (12, 15, and 10 rows). Do not claim tested 1k-500k row performance.
- **Remaining caveats**: vendored runtime CSS still contains px rules (`desk/runtime/ui.js`, `intel-peer/runtime/ui.js`, `runtime/index.js`); site CSS scales rendered runtime text to `0.875rem` (14px) and metadata to `0.8125rem` (13px). The browser still logs the runtime `#ns-key` "password field is not contained in a form" recommendation. README says "0 bytes to any LLM in zero-key mode; the peer receives only the sanitized CVE/control payload after consent" and `intel-peer-390.png` is 390 px wide.

## Submission checklist mapped to hackathon requirements

Official requirements are in `CONSTRAINTS.md` ("Submission requirements (hard)" and "Stage-1 gate").

| Requirement | Status | Evidence or next action |
| --- | --- | --- |
| Public URL to open agentic website built with standard open web tech, OAW MVP conforming | **LIVE** | Desk `https://dataloom.kuyacarlo.dev/`, peer `https://dataloom-peer.kuyacarlo.dev/`; deployed via GitHub Actions run `51770519780`; live `check_site.mjs --scripted-only` PASS both + `check_partner.mjs` OK. |
| Conforming `.json` agent-network description | **LIVE PASS (scripted-only)** | `desk/agent-manifest.json` + `desk/dataloom_desk.network.json`; `intel-peer/agent-manifest.json` + `intel-peer/dataloom_intel_peer.network.json`; live HTTPS `check_site.mjs --scripted-only` PASS on both origins and `check_partner.mjs` OK in GitHub Actions run `51770519780`. |
| Browser runtime | **Present; live verified** | `desk/runtime/` and `intel-peer/runtime/`; `desk/site.js` boots runtime at `#agent-app`. Live `check_site.mjs --scripted-only` PASS on both HTTPS origins; live browser flow verified UAR/vuln/peer/receipt. |
| User/agent interface | **Present** | Desk workbench UI at `desk/index.html` with assistant panel; intel peer page at `intel-peer/index.html` with assistant panel; recaptured screenshots in `docs/screenshots/`. |
| Optional LLM/key config UI | **Present** | OAW runtime settings/key panel rendered in `#agent-app` (visible in screenshots); default router OpenRouter; page and peer workflow work in zero-key mode. Real-key conformance with OpenRouter is pending. |
| Agent network interacts with the website and optionally peers or callable by peers | **LIVE verified** | Desk registers six local site actions in `desk/site-actions.js`. Intel peer exposes `get_peer_snapshot`, `match_kev`, `list_controls` through `intel-peer/bridge/action-bridge.html` (`callerOrigins: ["*"]`). Desk calls peer through `desk/lib/peer-client.js` after consent. Live browser peer calls verified for UAR (109 B, 0 KEV, 5 controls) and vulnerability (177 B, 3 KEV matches, 3 missing, 3 controls). |
| Text description (features and functionality) | **Draft ready here** | Use the paste-ready description and sections in this file. Devpost form not filled. |
| Video under 2 minutes, public on YouTube, shows project in browser, entrant explaining (not AI-generated), no third-party trademarks or copyrighted music | **Pending, human required** | Script and recording notes in `docs/DEMO-SCRIPT.md`. Entrant must record live browser narration, upload as public YouTube video, and verify in incognito. Not recorded or uploaded. |
| One or more screenshots | **Present** | `docs/screenshots/desk-1440.png` (1440x3471), `desk-390.png` (390x7942), `intel-peer-1440.png` (1440x3455), `intel-peer-390.png` (390x7478). Recaptured for the redesigned UI; no horizontal scroll on either page. Pick at least one for Devpost. |
| Otari account email plus 1-2 sentence problem faced (optional) | **Not applicable** | DataLoom now defaults to OpenRouter; no Otari account is used. |
| Optional community tools/services built alongside (Potential Impact) | **Not shipped** | The codebase is MIT and includes reusable build/check scripts, but the `oaw-duckdb-split-bridge` reusable module is not yet extracted or published. Only claim what is actually public at submission time. |
| Everything open source, original work, new or significantly updated in submission period, MIT license | **Present** | MIT `LICENSE`; public repo `https://github.com/kuyacarlo/dataloom`. |
| Stage-1 automated conformance: file checks and page checks (S1-S2, M1-M5, L1, N1-N12, F1, R1, P1-P6): HTTPS only, CORS on public files, manifest/network rules, chat control findable, real model request possible with key, irreversible actions ask first, key only to router, in-browser network, no secrets in public files | **LIVE scripted-only PASS; real-key pending** | Live `check_site.mjs --scripted-only` PASS on both HTTPS origins (desk P1-P6 all PASS) and live `check_partner.mjs` OK. Real-key run with OpenRouter pending; no `.env` or API key in repo/public files. |
| Pre-submit second-person check | **Pending** | Second agent/person must check: every URL opens incognito; video is public and belongs to this project; site loads and chat/assistant works; category/bonus match; no TODO, placeholder, or test links; slide/deck not applicable; repo state matches what is described and untracked deliverables are backed up. |

## Links

- Local desk URL: `http://127.0.0.1:8099/`
- Local intel peer URL: `http://127.0.0.1:8098/` (printed as `http://localhost:8098/` with `--open-as localhost`)
- Public desk URL: `https://dataloom.kuyacarlo.dev/`
- Public peer URL: `https://dataloom-peer.kuyacarlo.dev/`
- Public repository URL: `https://github.com/kuyacarlo/dataloom`
- Demo script: `docs/DEMO-SCRIPT.md`
- Pitch package: `pitch/PITCH.md`, `pitch/slides.md`, `pitch/slides.pdf`, `pitch/slides-outline.md`
- Live gallery: https://dataloom.kuyacarlo.dev/gallery (`desk/gallery.html`, `desk/gallery/`)
- Deployment notes: `docs/DEPLOYMENT.md`
- Screenshots: `docs/screenshots/`
- OAW specification, checker, and starter kit: https://github.com/cognizant-ai-labs/agentic-web (sibling clone at `../hackathon-research/cognizant-oaw-2026/agentic-web`)
