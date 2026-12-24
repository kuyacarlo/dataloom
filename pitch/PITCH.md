# DataLoom — pitch package

Cognizant Open Agentic Web Challenge (Devpost challenge id `32026`).
Deck: `pitch/slides.md` (Marp, 12 slides, 16:9). Outline: `pitch/slides-outline.md`.
Demo recording script: `docs/DEMO-SCRIPT.md`.

## Links

- **Live desk (try it, zero key):** https://dataloom-desk.kuyacarlo.workers.dev/
- **Live intel peer:** https://dataloom-intel-peer.kuyacarlo.workers.dev/
- **Repository (MIT):** https://github.com/kuyacarlo/dataloom
- **Screenshots:** [`desk-1440.png`](../docs/screenshots/desk-1440.png), [`desk-390.png`](../docs/screenshots/desk-390.png), [`intel-peer-1440.png`](../docs/screenshots/intel-peer-1440.png), [`intel-peer-390.png`](../docs/screenshots/intel-peer-390.png)

Verified 2026-12-25: all three URLs return HTTP 200.

## One-line pitch

DataLoom is a zero-upload, browser-local DuckDB-WASM workbench for access-review and vulnerability evidence triage, with an Open Agentic Web split-execution peer that receives only public CVE IDs and control codes after an exact-bytes consent card.

**Thesis line (slide 2):** The audit needs the evidence. The rows can't leave the tab.

**Closing callback (slide 12):** Evidence crosses. Raw rows don't.

**Problem sentence:** When an ISO 27001, SOC 2, or PCI DSS v4.0.1 audit or a CISA KEV active-exploitation alert hits, lean security teams reconcile HRIS, IAM, and scanner CSV exports by hand; uploading the raw rows to a cloud tool breaks the privacy boundary, and screenshots do not make reproducible evidence.

## Audience and judge notes

- **Rubric:** Technological Implementation, Design, Potential Impact, Quality of the Idea.
- **Audience:** OAW hackathon judges who will run the repo's conformance checker and inspect whether the site works in a browser. They are technical, time-boxed, and skeptical of privacy claims that are only policy promises.
- **Pitch posture:** lead with the concrete tension and the exact-byte boundary, then show real product screens and verified numbers. State the scripted-only conformance boundary and the Otari 402 limit before judges find it. Do not bury the demo under architecture.
- **Why this angle:** the OAW-native wedge is visible in ten seconds — a sanitized payload panel, a consent card showing exact JSON, and two separate static origins. The zero-key workflow removes judge key friction.
- **Deck vs. recording:** the deck is the 2-minute narration track. The submission video (under 2 minutes, human-recorded in a browser) is a separate deliverable and is **not recorded yet**; use `docs/DEMO-SCRIPT.md` and the 30s cut brief below.

## Single strongest differentiator

**Private-by-architecture split execution with an inspectable consent gate.**

The deterministic audit runs inside browser DuckDB-WASM. Raw rows never leave the tab. Only an allowlisted 109–177 byte payload of public CVE IDs and control codes can cross to a read-only OAW peer — and only after a top-level consent card shows the peer origin and the exact JSON bytes. The generated SHA-256 receipt binds the input file hashes, executed SQL, pinned peer snapshot, and human decisions.

Why it is the strongest claim:

- It is the OAW-native story, not a generic local-SQL demo: two static origins, typed site actions, a read-only peer, and a cross-origin consent boundary.
- It is code-backed and demoable: `desk/lib/sanitize.js` allowlist, Outbound Payload Inspector, consent `<dialog>`, egress tests, and receipt privacy fields (`raw_rows_left_browser: 0`, `pii_fields_in_receipt: 0`).
- It converts a trust promise into something a judge can read on screen: 109 bytes (UAR) or 177 bytes (vulnerability), the exact `cve_ids` and `control_codes` array, and a peer snapshot hash.

Runner-up proof points (supporting, not the lead): deterministic fixed SQL presets with no LLM in the audit path; SHA-256 receipt export; zero-key judge mode; MIT self-hostable static deploy.

## Spoken pitches

Word counts assume roughly 150–165 words per minute. Rehearse with a timer; query times and receipt hashes vary per run and should not be promised as fixed numbers.

### 30-second elevator (~80 words)

> This is DataLoom: access reviews and vulnerability triage in the browser — zero upload, zero API key.
>
> Load HRIS, IAM, or scanner CSVs into DuckDB-WASM, run fixed SQL, and get findings with controls mapped. The user access review returns eight findings, four high or critical.
>
> Only public CVE IDs and control codes leave the tab — a 177-byte sanitized payload, shown byte-for-byte on a consent card before the read-only peer sees it.
>
> Finalize a SHA-256 audit receipt. Raw rows never left the browser.

### 90-second pitch (~235 words)

**0:00–0:15 — Tension**

> When an audit or a CISA KEV alert hits, lean security teams reconcile HRIS, IAM, and scanner CSVs by hand. The evidence has to be reproducible — and the raw rows can't leave the tab.

**0:15–0:35 — What changes**

> DataLoom runs deterministic SQL in the browser on vendored DuckDB-WASM. Open the live desk, pick a preset, click Run audit: the user access review returns eight findings, four high or critical, five controls touched. No backend, no upload, no API key.

**0:35–1:00 — Split execution and consent**

> For public enrichment, DataLoom uses Open Agentic Web split execution across two static origins. The desk keeps private tables in memory. A consent card shows the peer origin and the exact outbound JSON before any call: only `cve_ids` and `control_codes`, 109 bytes for UAR, 177 for the vulnerability preset. Raw rows, emails, hostnames, and internal IPs stay in the tab.

**1:00–1:20 — Real proof**

> The vulnerability preset returns eleven findings and six public CVE IDs. The separate read-only intel peer matches three in its pinned CISA KEV snapshot of 1,867 records and returns three control summaries. Finalize exports Markdown, CSV, and JSON with SHA-256 hashes over the inputs, executed SQL, snapshot, and reviewer decisions.

**1:20–1:30 — Close**

> The live sites pass the official scripted-only conformance checks on both origins. It's MIT and open source. Evidence crosses. Raw rows don't.

### 2-minute version (aligned with `docs/DEMO-SCRIPT.md`)

Target 115 seconds; hard maximum 120 seconds. Beat-for-beat with the recording script. If the deck is narrated while slides advance, slides 4–8 stay up for these beats; do not narrate over the demo footage when the recording plays.

| Time | Beat | Spoken line |
|---|---|---|
| 0:00–0:11 | Hook | "This is DataLoom, a zero-upload workbench for access reviews and vulnerability evidence triage. It runs in the browser, and this demo uses only synthetic data. No API key is configured." |
| 0:11–0:27 | Zero-key UAR audit | "I click Run audit. DataLoom loads the bundled HRIS and IAM tables into DuckDB-WASM in this tab and runs a fixed SQL query. It returns eight findings, four of them high severity, with five controls touched." |
| 0:27–0:44 | Finding detail and decision | "I open a finding and see the local evidence: the terminated employee, the active AWS entitlement, and the mapped controls. I record a human decision — Revoke, with a short rationale — and save it." |
| 0:44–0:59 | Sanitized payload, consent, peer | "DataLoom builds the smallest outbound payload: only control codes, no names, emails, hosts, or raw rows. The consent card shows the exact 109 bytes. I approve it, and the separate read-only intel peer returns five control summaries." |
| 0:59–1:29 | Vulnerability preset, KEV, controls | "Now the vulnerability preset. Run audit deduplicates the synthetic scanner rows and returns eleven findings. The sanitized payload carries six public CVE IDs and three control codes: 177 bytes. I approve the same consent card. The peer matches three CVEs in the pinned CISA KEV snapshot and returns three control summaries. The other three CVEs are listed as not in KEV, which is not proof of safety." |
| 1:29–1:41 | Vulnerability decision | "I record one decision for the MOVEit finding. The synthetic scan shows no fixed version, so I choose Remediate and save." |
| 1:41–1:55 | Finalize receipt | "Finally, I finalize the audit pack. The browser asks me to confirm because it is irreversible. The receipt has a SHA-256 hash over the inputs, SQL, decisions, and peer snapshot, and I can download it as Markdown, CSV, or JSON. Raw rows stayed in this tab. Only the sanitized IDs crossed to the peer." |
| 1:55–2:00 | Close | "DataLoom: evidence crosses, raw rows don't." |

Exact on-screen evidence for every beat is in `docs/DEMO-SCRIPT.md`. Verified numbers: UAR 8 findings / 4 high or critical / 5 controls / 109-byte payload / 0 KEV matches / 5 controls returned; vulnerability 11 findings (5 critical, 6 high) / 6 CVE IDs / 177-byte payload / 3 KEV matches (`CVE-2021-44228`, `CVE-2023-34362`, `CVE-2024-3400`) / 3 missing (`CVE-2022-3602`, `CVE-2023-38545`, `CVE-2026-9999`).

## 30-second demo-video brief

Use the existing 30-second cut in `docs/DEMO-SCRIPT.md` ("30-second cut"). Do not generate an AI voice or use third-party music, logos, or stock footage; the entrant records their own voice driving the live browser. The full submission video rule is under 2 minutes and public on YouTube; that video is **not recorded yet**.

Prompt used for planning (do not substitute for the real browser recording):

> Create me a video, 30s max of our project, explaining problem and solution. Make it a SaaS video. Make no mistakes.

Required shots and message:

1. **0–5s — Problem + product:** Desk page at top, UAR preset selected, status "Ready. Select a preset and run an audit to begin." Message: zero upload, synthetic data, no API key.
2. **5–13s — Run the audit:** Click Run audit; show summary `Findings 8`, `High or critical 4`, `Controls touched 5`, and `F-01 uar:orphaned_terminated:EMP-003:AWS:Developer`.
3. **13–20s — Consent boundary:** Build sanitized lookup; show inspector line `109 bytes outbound. Allowed fields: cve_ids, control_codes. Raw rows: 0. PII fields: 0.`; open the consent card showing `Peer origin` and exact JSON; approve; status `Peer answered: 0 KEV match(es), 5 control summary item(s).`
4. **20–27s — Vulnerability + KEV:** Switch to Vulnerability and SBOM; Run audit; show 11 findings; send the 177-byte payload; show `Peer answered: 3 KEV match(es), 3 control summary item(s).` and the three KEV match rows.
5. **27–30s — Receipt:** Finalize audit pack; show `Receipt SHA-256: <64 hex>` and the Markdown/CSV/JSON download buttons. Message: raw rows never left the browser.

One message the video must land: **only public CVE IDs and control codes cross, after a consent card shows the exact bytes; raw rows stay in the tab.**

## Evidence table mapped to the judging criteria

| Criterion | Claim | Evidence | Honest limit |
|---|---|---|---|
| **Technological Implementation** | Deterministic SQL runs locally in the browser on vendored DuckDB-WASM; fixed presets, no LLM in the audit path. | `desk/vendor/duckdb/` (DuckDB-WASM bundle, worker, gzipped wasm); `desk/lib/duckdb-engine.js`; `desk/lib/presets.js`; UAR 8 findings, vulnerability 11 findings; `node scripts/check-all.mjs` → `PASS: 4 checks passed`; 9 tests pass, 0 fail (2026-12-25). | Bundled demo tables are tiny (12 HRIS, 15 IAM, 10 scanner rows). Arbitrary CSV upload is not implemented. 1k–500k-row performance was not measured. |
| **Technological Implementation** | OAW split execution across two static origins: six desk actions, three read-only peer bridge actions. | `desk/agent-manifest.json`, `desk/site-actions.js`, `desk/lib/peer-client.js`; `intel-peer/agent-manifest.json`, `intel-peer/bridge/action-bridge.html`; live `check_site.mjs --scripted-only` PASS on both HTTPS origins; `check_partner.mjs` OK; GitHub Actions `Deploy and verify` run `51639219064`. | Conformance PASS is **scripted-only**. Cross-origin action bridge is an OAW extension (spec §3.2), outside the minimum profile; each origin passes `check_site.mjs` independently. Real-key hosted Otari run is blocked by `402 Insufficient funds`. |
| **Technological Implementation** | Exact-bytes consent card plus egress firewall; raw rows cannot leave in the peer payload. | `desk/lib/sanitize.js` allows only `cve_ids` and `control_codes`, validates formats, rejects emails, IPv4-like values, private-key markers, host-like labels, unexpected fields, and payloads >16,000 bytes; Outbound Payload Inspector shows exact JSON and byte count (109 / 177); consent `<dialog>` shows peer origin and payload; declining sends nothing; `raw_row_count: 0`, `pii_field_count: 0`; `schemaOnlySummary` records `raw_rows_transmitted: 0`. | Browser extensions/XSS and user-pasted data cannot be fully prevented. Small ID subsets can still reveal context; that is why the consent card shows the exact payload per call. BYOK sends schema/summary data to the chosen provider, which may retain it. |
| **Technological Implementation** | SHA-256 audit receipt binds inputs, SQL, peer snapshot, and human decisions; exports Markdown, CSV, JSON. | `desk/lib/receipt.js`; schema `dataloom-audit-receipt/v1`; hashes raw input files, executed SQL, peer origin/network/snapshot version/snapshot SHA-256, review decisions and timestamps; `receipt_hash` over canonical JSON; privacy fields `raw_rows_left_browser: 0`, `pii_fields_in_receipt: 0`; finalize is irreversible and requires confirmation. | Receipt is a self-verifying digest manifest, **not** a third-party signature or authenticated timestamp. SHA-256 alone does not prove reviewer identity, truth of inputs, or that a receipt wasn't regenerated. |
| **Design** | Workbench UI makes the workflow legible: presets, summary strip, findings table, finding detail, decision form, executed SQL, payload inspector, consent dialog, receipt export, assistant panel. | `desk/index.html`; `docs/screenshots/desk-1440.png` (1440×8384); `docs/screenshots/desk-390.png` (390×16662); recaptured 2026-12-25 with 0 console errors, 0 failed requests, no horizontal scroll, `textBelow24Count: 0` on both pages at 390 and 1440. | Vendored runtime CSS still has px rules overridden by site CSS; browser logs the runtime `#ns-key` password-form recommendation. The demo loads bundled synthetic CSVs, not user-uploaded files. |
| **Design** | Read-only intel peer shows a searchable KEV catalog and control reference with pinned metadata. | `intel-peer/index.html`; `docs/screenshots/intel-peer-1440.png`; 1,867 KEV records; catalog version `2026.12.23`; 7 rows (6 paraphrased controls + 1 legal-context entry); snapshot SHA-256 prefix `a3f9e35384b410fa…`. | Pinned static snapshot, not a live registry fetch. Control summaries are paraphrased reference material, not legal advice and not a reproduction of standards. |
| **Potential Impact** | Useful for lean teams and fractional vCISOs: zero-key full workflow, MIT, self-hostable static deploy, no API cost to try. | ICP in `README.md` (20–250-person firms; solo/lean DevSecOps, IT-ops/security leads, GRC analysts, fractional vCISOs); MIT `LICENSE`; Cloudflare Workers static assets free tier; `docs/OTARI-LOCAL.md` documents a zero-cost self-hosted Otari + Ollama test path (chat completion verified); OAW directory had zero GRC/UAR/KEV-workbench rows in the upstream 293-row scan on 2026-12-25. | No Mom-Test interviews run yet; periodic audit frequency may limit willingness to pay; the reusable `oaw-duckdb-split-bridge` module is not extracted or published. |
| **Quality of the Idea** | Combines browser-local deterministic SQL, split execution with visible consent, and a hash-bound evidence pack in one workflow — a white space in the OAW directory. | `research/03-landscape.md` synthesis and OAW directory scan; `research/04-threat-model.md` consent/egress design; demo flow verified in zero-key mode: UAR 8 findings, vulnerability 11 findings, 109/177-byte payloads, 3 KEV matches, receipt finalize/download. | Not a continuous-compliance platform or certification. Positioned alongside cloud GRC platforms, not a replacement. No adoption, revenue, or time-saved claims. |

## TAM-SAM-SOM note

No TAM/SAM/SOM slide is included. This is a hackathon rubric scored on implementation, design, impact, and idea quality; the repo contains no sourced market-size numbers, and inventing them would violate the evidence rule. The audience slide instead states the concrete ICP and trigger from `README.md`, plus one verified survey statistic (KPMG / University of Melbourne 2025: 48% of employees report uploading company information into public AI tools; 48,000+ people across 47 countries). If an investor-facing version is needed later, build market sizing from sourced data and keep SOM first.

## Honest limits and "don't say" guardrails

- **Don't claim certified or compliant.** DataLoom does not certify SOC 2, ISO 27001, PCI DSS v4.0.1, or Philippine NPC compliance. Control summaries are paraphrased reference material, not legal advice.
- **Don't claim a real-key Otari PASS.** The hosted key test passed, but a real model request returned HTTP 402 Insufficient funds. Official conformance is scripted-only PASS. A zero-cost self-hosted Otari + Ollama local test path is documented and a chat completion succeeded (`OK`, about 63 seconds for the first local request); the hosted keyed chat turn and `.assistant-review` dialog were not exercised.
- **Don't claim video or submission done.** No public YouTube video and no Devpost form submission yet; the entrant must record the human-voiced browser video and fill the form.
- **Don't claim arbitrary CSV upload.** Only bundled synthetic CSVs load: `hris_roster.csv` 12 rows, `iam_entitlements.csv` 15 rows, `trivy_scan.csv` 10 rows. Say "bundled synthetic demo data."
- **Don't claim a live registry fetch.** The peer serves a pinned CISA KEV snapshot (`2026.12.23`, 1,867 records, SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b`) and static control summaries.
- **Don't claim tested scale.** 1k–500k rows is scope intent, not a measured benchmark. DuckDB-WASM is single-threaded with a ~4 GB WASM cap.
- **Don't claim the reusable module shipped.** `oaw-duckdb-split-bridge` is named as planned, not extracted or published.
- **Don't say "Zero Data Retention" or "100% private AI."** In BYOK mode, schema and aggregate summary data go to the chosen provider; provider retention is possible (commonly around 30 days unless a zero-retention agreement exists). In zero-key mode, 0 bytes go to any LLM.
- **Don't say "0 bytes outbound" without qualification.** After consent, the peer receives 109 bytes (UAR) or 177 bytes (vulnerability). What is 0: raw rows, PII fields, and LLM bytes in zero-key mode.
- **Don't say "tamper-proof," "immutable," or "non-repudiation."** Call it a self-verifying SHA-256 digest manifest. It is not signed and has no server timestamp.
- **Don't say the cross-origin bridge is part of the OAW minimum profile.** It is an extension under spec §3.2. Each origin independently passes `check_site.mjs --scripted-only`; `check_partner.mjs` covers the peer path.
- **Don't cite secondary/unverified stats.** IBM 2026's 43%/92% shadow-AI figures were secondary only; don't use them. Pricing figures for GRC platforms are directional or quote-based; don't present them as quotes or name competitors in the deck.
- **Don't claim it replaces cloud GRC suites or provides continuous monitoring.** It owns the periodic CSV-export audit moment.
- **Don't claim winner/placement, customer adoption, revenue, or measured time saved.**

## Judge Q&A

**1. Is this actually Open Agentic Web conformant? What does "scripted-only" mean?**
Both live HTTPS origins pass `check_site.mjs --scripted-only` (local runs also pass with `--local-site --scripted-only`), and `check_partner.mjs` returns OK for the desk → peer path in GitHub Actions run `51639219064`. "Scripted-only" means the checker uses a scripted model response rather than a paid real-key request. A real-key Otari run reached `api.otari.ai`; the key test passed but the model request returned HTTP 402 Insufficient funds, so we do not claim a real-key PASS. The cross-origin action bridge is an OAW §3.2 extension outside the minimum profile; each origin passes the minimum-profile checks independently.

**2. Where is the AI? Is this just a local SQL app?**
The audit verdict is deliberately deterministic: fixed, code-authored SQL presets run in DuckDB-WASM, and no model writes SQL or owns a finding. The optional BYOK assistant is limited to schema and aggregate summaries through typed actions; it cannot execute SQL or build a peer payload. The agentic part is the OAW split execution: typed site actions, a read-only peer network, an inspectable consent boundary, and a human sign-off gate. That is a feature, not a gap — the audit path should not be model-authored.

**3. Prove raw rows can't leave the tab.**
The raw CSVs are loaded into DuckDB-WASM in the browser Worker and never sent to a server. The only cross-origin payload builder allows exactly `cve_ids` and `control_codes`; `desk/lib/sanitize.js` validates formats and rejects emails, IPv4-like values, private-key markers, host-like labels, unexpected fields, and payloads over 16,000 bytes. The Outbound Payload Inspector and consent card show the exact JSON and byte count before sending; declining sends nothing. The receipt records `raw_rows_left_browser: 0` and `pii_fields_in_receipt: 0`. Residual risks: a compromised browser extension/XSS can read the page, and a user can paste data manually — we state that rather than claiming absolute privacy.

**4. What stops a malicious or compromised peer?**
Treat the peer as untrusted. It is read-only, static, and on a separate origin; it cannot read the desk's memory. Responses are schema/type/length validated, rendered as text, and used for local deterministic display; peer snapshot version and SHA-256 are shown and recorded in the receipt. A peer outage does not block the audit or receipt — enrichment is optional. The consent card shows the exact peer origin, not a peer-chosen label. Honest limit: a compromised peer can still serve false public data; the receipt records the hash, not truth.

**5. Is a 177-byte payload really safe to send?**
It contains only public identifiers: six CVE IDs and three control codes. The 109-byte UAR payload contains only five control codes. The consent card shows the exact bytes, so the human sees every identifier before any request. Small identifier subsets can still reveal context (for example, which products you run), which is exactly why the boundary is explicit, per-call, and default-deny rather than an automatic background lookup.

**6. Is the SHA-256 receipt legally defensible or tamper-proof?**
No. It is a self-verifying digest manifest: SHA-256 over the canonical receipt body plus hashes of the raw input file bytes, executed SQL, pinned peer snapshot, decisions, and timestamps. It detects accidental or unsophisticated edits relative to the exported digest, but without a secret key or trusted server timestamp anyone can recompute a consistent receipt, and reviewer identity is self-asserted. It is not a certification, signature, or non-repudiation proof. External anchoring or a user-held signing key is future work.

**7. Why not Excel or a cloud GRC platform?**
Excel can hold the export but cannot give deterministic joins, control mapping, a consent-gated public KEV lookup, an irreversible sign-off gate, and a portable hash-bound receipt in one flow. Cloud GRC platforms are built for continuous connected programs and upload-first evidence stores; DataLoom is positioned alongside them for the periodic CSV-export moment, not as a replacement. We have no measured time-saved claim until we run the planned Mom-Test interviews.

**8. Does it scale to real exports?**
Honest answer: not measured. The demo uses bundled synthetic CSVs of 12 HRIS rows, 15 IAM rows, and 10 scanner rows. The design scope is 1k–500k rows, but DuckDB-WASM is single-threaded with a roughly 4 GB WASM ceiling, and we have not benchmarked that range. Arbitrary user CSV upload is also not implemented yet; only the bundled synthetic datasets load.

**9. The Otari key returned 402 — is the assistant broken?**
The provider contract is wired and the key check succeeded; the hosted account returned `402 Insufficient funds` for model requests, so the failure is account balance, not code. The zero-key workflow — audits, decisions, peer lookup, receipt — needs no key at all. We documented a zero-cost local Otari + Ollama test path and verified a local chat completion (`OK`, slower first response). The hosted keyed chat turn and the assistant confirmation dialog have not been exercised, and we do not claim a real-key conformance PASS.

**10. Why is the peer a separate origin instead of an API route?**
Because OAW split execution makes the privacy boundary structural: the desk origin holds private state, the peer origin holds only public read-only catalogs and typed actions, and the browser enforces origin separation. It also means no backend to operate and each origin is independently OAW-conformant. The cross-origin action bridge is an extension under spec §3.2, with `check_partner.mjs` covering the peer path.

**11. What about prompt injection or the model leaking schema column names?**
The model never authors SQL, never constructs the peer payload, and has no SQL/egress tool. Assistant tool results return summaries, finding IDs/types, severity counts, control codes, public CVE IDs, table schemas/counts, decision codes with a decided flag, and receipt metadata; raw rows are not returned, and reviewer names are excluded from `Workbench.publicState()`. Peer/KEV free text is treated as untrusted data, not instructions. Residual risk: column names and counts can themselves be sensitive when sent to a BYOK provider, and the provider may retain them; we disclose that rather than claiming zero retention.

**12. What is missing before submission?**
The real-key hosted Otari conformance run (blocked on balance), the human-recorded public YouTube video under 2 minutes, the Devpost form submission, arbitrary CSV upload, scale benchmarking, Mom-Test interviews, and extraction of the reusable `oaw-duckdb-split-bridge` module. The live sites, MIT repo, screenshots, and scripted-only conformance are in place. The submission is not yet submitted.

**13. What is the impact story if audits are only periodic?**
The buyer is a lean team or fractional vCISO serving 20–250-person firms; the trigger is an audit burst or a CISA KEV alert, not daily monitoring. The tool is MIT, static, and usable zero-key, so the cost to try is near zero and consultants can run a private first pass without buying seats or uploading client PII. That also carries a risk: periodic use may limit willingness to pay, so the business model is not proven. We do not present one as settled.

## Delivery notes

- **Deck timing (2:00):** slides 1–3 sell the problem and solution in about 20 seconds; slides 4–5 land real product value by about 0:30; slides 6–8 prove the mechanism and receipt; slides 9–11 state verified evidence, audience, and impact; slide 12 closes on the callback.
- **Demo slot:** when the 30-second recorded cut plays, leave the relevant product slide up and do not narrate over the footage.
- **Emphasis:** pause after "The rows can't leave the tab" and after "Evidence crosses. Raw rows don't." Point to the summary strip (8 / 4 / 5), the payload inspector (109 / 177 bytes), and the consent card before mentioning the peer.
- **Tone:** factual and calm. Say "scripted-only PASS" and "real-key pending" in the same breath; the honesty is a credibility asset.
- **Try-it CTA:** open the live desk in a clean browser profile, click Run audit, and use the bundled synthetic data. No key needed. Do not open `.env`, a terminal, or the assistant settings in a recorded demo.

## Remaining gaps

- **Video:** not recorded or uploaded (human entrant must record <2 min in a browser).
- **Devpost submission:** not submitted; Otari account email and optional problem feedback are human inputs, not fabricated.
- **Real-key conformance:** pending because the hosted Otari account returns 402 Insufficient funds.
- **Product gaps:** arbitrary CSV upload, scale benchmarking, published reusable module, and Mom-Test interviews remain future work.
- **Slide rendering:** verified locally with Marp CLI v4.5.1 (`--allow-local-files`) to HTML and 12 PNGs; see `pitch/slides-outline.md`.
