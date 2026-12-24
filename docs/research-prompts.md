# Google Deep Research prompts — DataLoom (Google wedge)

Prepared 2026-12-25 (refreshed for the locked GRC / DevSecOps evidence-triage
wedge; supersedes the earlier CSV/SQL prompts). Paste each prompt separately
into Google Deep Research (Gemini "Deep Research"); ask it to return a sourced
markdown report. Prefer prompt 1 first — it unblocks engine + hosting
architecture. Save the returned reports in the build repo
(`~/projects/dataloom/`) as:

- `research/01-engine.md` — prompt 1
- `research/02-control-data.md` — prompt 2
- `research/03-landscape.md` — prompt 3
- `research/04-threat-model.md` — prompt 4

**Problem validation is a separate, standalone prompt** (RLSRU matrix + Big 4/
MBB check + First Principles 5 Whys + ICP): `./research-prompt-rlsru.md` →
save the report as `research/05-rlsru.md`.

Locked scope context: Local-First Security, Compliance & Vulnerability Evidence
Triage Workbench (DuckDB-WASM, UAR preset + vulnerability/SBOM triage,
split-execution OAW bridge to a CISA KEV + controls intel peer, schema-only
BYOK, HITL ledger, tamper-evident Audit Receipt, zero-key demo). Two static
Cloudflare Workers origins. Target input size 1k–500k-row operational CSVs.
MIT licence. See `../README.md` and
`../../hackathon-research/cognizant-oaw-2026/PLAN.md`.

---

## Prompt 1 — DuckDB-WASM + static Cloudflare Workers + OAW two-origin architecture

```text
You are a technical research assistant. Today is December 2026. Research with sources: prefer official docs, repositories, release notes and measured benchmarks. Give URLs and publication/access dates, and flag anything you could not verify.

Context: I am building "DataLoom" (working name), an open-source (MIT), static, client-only web app for a hackathon (Cognizant Open Agentic Web Challenge). It is a zero-upload security/compliance/vulnerability evidence triage workbench. Users drop operational CSV exports (HRIS roster, IAM entitlements, Trivy/scanner findings; 1k–500k rows) and run deterministic SQL locally in DuckDB-WASM through two guided presets. It is split across TWO independently hosted static Cloudflare Workers origins: (1) "dataloom-desk" holds private tables in browser memory and exposes typed Open Agentic Web (OAW) site actions; (2) "dataloom-intel-peer" is a read-only OAW peer serving public CISA KEV and compliance-control reference data that the desk queries through an OAW cross-origin action bridge with a consent card. No backend server, no paid services, no CDN (WASM vendored locally). Build window: about one week solo. Target desktop Chrome first.

Answer these questions:

1. DuckDB-WASM (2026): latest stable version and release date, licence, maintenance activity, WASM/worker bundle size (minified + gzipped), browser support (Chrome/Firefox/Safari), whether SharedArrayBuffer / COOP-COEP headers are required or optional, single-threaded vs multi-threaded builds, memory limits and how to configure them, and how to bundle the dist locally without a CDN. How do you load CSVs (File/ArrayBuffer/OPFS) into a DuckDB-WASM database, and what are the current recommended patterns (insertCSVFromPath vs registerFileBuffer vs reading from OPFS)? Practical performance for joins and GROUP BY on 1k–500k rows.
2. Running DuckDB-WASM in a static plain-HTML/ES-module site or light build: Web Worker execution, CSP compatibility (wasm-unsafe-eval, worker-src, worker creation from blob vs file), Trusted Types, cross-origin isolation tradeoffs, persistence options for user datasets (OPFS, IndexedDB, in-memory only) with quotas/eviction behaviour, and pitfalls to avoid.
3. Cloudflare Workers static assets (2026): exact `wrangler.jsonc` shape for an assets-only project, whether `_headers` works there for per-path `Access-Control-Allow-Origin: *` and CSP headers, per-file size limits, compression/range handling for .wasm, custom domains and workers.dev availability, and gotchas serving WASM or worker scripts.
4. OAW two-origin setup: review the OAW MVP spec and `agentify-website` skill in https://github.com/cognizant-ai-labs/agentic-web (especially docs/worldwide_agentic_web_mvp_spec.md, conformance/check_site.mjs, conformance/check_partner.mjs, skills/agentify-website/references/*). What is required for a conforming site (manifest, network/HOCON, .well-known, CORS, runtime) on each of two origins? What does the cross-origin action bridge extension (§3.2) require — bridge page, postMessage/transport, consent card, peer_policy, allowed_peers — and which checks apply to it versus the minimum profile? What is the simplest reliable way to make `check_site.mjs` pass independently of the bridge and `check_partner.mjs` pass for the peer path? Note risks of browser third-party storage / CORS / popup or iframe restrictions for cross-origin peer calls.
5. Bottom line: for a ~1-week solo build, recommend the exact engine + worker + hosting + two-origin architecture, what to verify first, the top risks, and a fallback if cross-origin peer calls prove unworkable within the OAW spec (e.g. same-origin/demo path).

Output a structured report: comparison table → detailed sections → recommendation. Cite a source for every factual claim; mark anything you could not verify as "unverified/assumption" rather than guessing.
```

---

## Prompt 2 — Public vulnerability and control reference data: CISA KEV + compliance controls, sources and licensing

```text
You are a data-governance and licensing research assistant. Today is December 2026. Cite official sources/URLs with access dates. Clearly separate FACT (sourced) from INFERENCE from ASSUMPTION.

Context: DataLoom's static "intel peer" site will bundle small public reference datasets into an MIT-licensed public repo and expose them through read-only Open Agentic Web actions. The desk needs to enrich locally-held findings with (a) US CISA Known Exploited Vulnerabilities (KEV) flags and due dates, and (b) a structured compliance-control reference for User Access Review and vulnerability management mappings (ISO/IEC 27001:2022 Annex A 5.18 and 8.2, SOC 2, PCI DSS v4.0.1 Requirement 7.2.4, and Philippine NPC Circular 2022-01 fine tiers). I must not misrepresent licences or redistribute copyrighted standards text.

Research and recommend:

1. CISA KEV catalog: canonical JSON download URL(s), current schema and exact field names (e.g. cveID, vendorProject, product, vulnerabilityName, dateAdded, shortDescription, requiredAction, dueDate, knownRansomwareCampaignUse, notes, cwes if present), total record count and file size in 2026, update cadence, public-domain / redistribution status and attribution requirement, whether historical snapshots/versioning are available (or how to hash/pin our snapshot), known schema changes, and limitations (coverage only of known-exploited CVEs; no severity scores/CVSS/EPSS). Also verify the current CISA binding directive(s) governing KEV remediation deadlines (the plan references "BOD 26-04" with 3-day deadlines for internet-facing/KEV items — confirm the exact instrument, dates and deadlines; say so plainly if 26-04 does not exist or differs).
2. Optional adjacent open vuln data for enrichment, each with licence and redistribution terms: NVD/CVE JSON and API access constraints, FIRST EPSS, CISA Vulnrichment (CSAF), OSV.dev, GitHub Advisory Database, Exploit-DB — only if licence-clean and small enough to bundle or link, and note whether they are needed for the MVP.
3. Compliance control references — copyright and redistribution reality for each:
   - ISO/IEC 27001:2022 Annex A control titles/structure (5.18, 8.2, etc.): what is copyrighted, what minimal facts (control numbers, short titles, mapping rationale) can be published without reproducing standard text, and what public summaries exist (e.g. ISO's own online browsing platform, national-body summaries).
   - PCI DSS v4.0.1 (PCI SSC): redistribution terms for requirement numbers/titles, public document licence, and where 7.2.4 / 8.x text lives.
   - SOC 2 Trust Services Criteria (AICPA): copyright/redistribution limits; what can be referenced.
   - AICPA/other mappings; NIST SP 800-53 / CSF 2.0, CIS Controls v8.1, NIST SP 800-171, ISO 27017/27018 — which are public domain or permissively licensed and usable as open control reference scaffolding.
   - Philippine NPC Circular 2022-01 (and NPC issuances on breach notification/administrative fines): official source URL, whether government issuances are public domain, exact fine tiers, and attribution/citation practice.
4. Recommend a minimal `data/controls.json` schema and content set (column/field names, control IDs, short descriptive titles in our own words, fine tiers, source URL + accessed date + licence note) that is legally safe to publish under MIT, plus the exact attribution/licence lines to include. Flag anything that must be paraphrased, linked rather than bundled, or omitted.
5. Recommend a snapshot/versioning scheme for `data/cisa-kev.json` and `data/controls.json` (source URL, retrieval date, SHA-256, record count) so the Audit Receipt can cite a reproducible peer snapshot.

Output: a table comparing candidate sources (source, licence, redistribution OK?, size, fields, update cadence), per-source detail blocks with exact URLs and verified schema, then a recommended minimal bundle with attribution lines and a list of items to avoid bundling.
```

---

## Prompt 3 — Prior art and positioning for browser-local GRC / vulnerability evidence triage

```text
You are a product-research analyst. Today is December 2026. Cite sources and dates (prefer 2024–2026 product docs, pricing pages, repositories, reviews).

Context: "DataLoom" is a hackathon submission for the Cognizant Open Agentic Web Challenge: an open-source (MIT), static, browser-only workbench for local-first security, compliance and vulnerability evidence triage. It runs DuckDB-WASM in the browser over HRIS/IAM/scanner CSV exports; flags User Access Review exceptions and dedupes vulnerability/SBOM findings; uses an Open Agentic Web split-execution bridge (consent card, only public IDs leave the tab) to enrich against a public CISA KEV + controls peer; adds HITL review decisions, a schema-only optional BYOK assistant, and a tamper-evident SHA-256 Audit Receipt. Zero-key demo on synthetic data. I need the landscape before locking UX and pitch.

Research:

1. GRC / compliance automation platforms: Vanta, Drata, Sprinto, Secureframe, Hyperproof, OneTrust, LogicGate, Tugboat Logic, Thoropass, and any others (2024–2026). Pricing tiers (publicly reported), target company size, integrations (HRIS/IAM/cloud), how they handle User Access Reviews and evidence collection, and where they fail or are too expensive for lean teams. Verify current pricing (or cite where it came from) and note that vendor pricing is directional.
2. Vulnerability management and SBOM tools: Trivy, Grype/Syft, Trivy/Snyk/GitHub Advanced Security/Dependabot, DefectDojo, Dependency-Track, OpenVAS/Greenbone, Tenable/Qualys/Rapid7, Prowler, ScoutSuite, Steampipe/Powerpipe, CloudQuery, OpenSCAP, osquery. Which are free/OSS, what triage workflows they offer, and whether any run in-browser or are callable as an OAW peer.
3. Manual workflows and substitutes today: Excel/Google Sheets UAR templates, email-driven access reviews, Okta/Entra ID access certifications, ServiceNow/Workday audit modules, CISA KEV CSV + manual scanner exports, Jira tickets. What do practitioners complain about (time, error rates, audit evidence, version control)? Find credible survey/report numbers on time spent on UAR/vuln triage and on shadow-AI/unapproved tool use (e.g. IBM/Ponemon 2026, UpGuard Nov 2025, KPMG/Univ. of Melbourne 2025) — verify each number and cite it, or say it is unverifiable.
4. Local-first / browser-based data tools: DuckDB-WASM demos, Datasette Lite, SQLime, Evidence.dev, Observable, JupyterLite, Steampipe/browser dashboards, any in-browser SQL/CSV evidence tools. What is proven vs demo-only? Also check the Open Agentic Web community directory https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md — confirm current row count and whether any entry is GRC/compliance/UAR/vulnerability/SBOM/Trivy/audit related; summarise closest adjacent entries. (As of 2026-12-23 it was reported at 273 rows with 0 direct hits — verify current.)
5. Positioning: what makes a small, week-long solo build distinctly valuable (zero-upload local DuckDB + split-execution OAW peer with consent + deterministic audit receipt) versus (a) free CLI/Excel workflows and (b) $10k–$25k/yr GRC platforms? Suggest 3–5 positioning angles, 3–5 differentiators reviewers would notice, and the biggest credibility risks (frequency of audits, "why not just Excel", browser trust, claim legality).

Output: a competitor matrix, a synthesis of gaps and opportunities, and a recommended one-line pitch plus 3 differentiators with evidence and sources.
```

---

## Prompt 4 — Read-only DuckDB guard + split-execution consent/egress threat model

```text
You are a security engineer researching defensive design for a browser-local app. Today is December 2026. Cite primary sources (DuckDB docs/source, OAW spec, OWASP, browser security docs) with URLs.

Context: DataLoom runs DuckDB-WASM in the visitor's browser over local HRIS/IAM/vulnerability CSVs. Private raw rows must stay in the tab. Two outbound paths exist: (1) an Open Agentic Web cross-origin action bridge to a public intel peer, where only sanitized keys (CVE IDs, control codes) may leave after an explicit consent card; (2) an optional BYOK LLM assistant that must send only schema + aggregate metadata (column names, types, counts), never raw rows or sample values. Deterministic preset SQL is authored by the app, not the model. The app also exports a SHA-256 Audit Receipt. No backend server.

Research and recommend a concrete guard and threat model:

1. DuckDB-WASM read-only and sandbox enforcement: exact settings for `access_mode=READ_ONLY` (or in-memory equivalent), disabling external access (`enable_external_access=false`), unsigned extensions (`allow_unsigned_extensions=false`), `lock_configuration`, disabling autoinstall/autoload/httpfs and network access in WASM, preventing `ATTACH`/`COPY`/`EXPORT`/`PRAGMA`/`INSTALL`/`LOAD`/`CALL`/glob reads of unintended files, and what the WASM filesystem actually exposes (OPFS, MEMFS). What is enforced by DuckDB vs must be enforced by our own SQL validation?
2. SQL guarding: enforcing a single statement and only SELECT/WITH (no DML/DDL/PRAGMA/CALL/ATTACH/COPY/INSTALL), robust client-side parsing vs regex pitfalls (comments, CTEs, quotes, Unicode, multi-statement, `WITH ... DELETE`), and restricting table/column access if feasible. Row/time/memory limits: how to interrupt long queries in DuckDB-WASM, max row caps, cross-join protection, memory limits, and sensible defaults for a triage UI.
3. Split-execution consent and egress: design a consent card that shows the exact outbound payload byte-for-byte before a peer call. What must the threat model cover for cross-origin peer calls (CORS, postMessage origin checks, iframe consent UI spoofing/clickjacking, peer compromise or malicious peer responses, untrusted peer data containing prompt-injection text like KEV descriptions, replay/confused-deputy)? How should the app compute and show the payload diff, block non-allowlisted fields, and log sent hashes into the Audit Receipt?
4. Schema-only BYOK risks: column names can themselves be sensitive (e.g. `terminated_employee_ssn`), aggregate counts can leak via differencing or k-anonymity attacks. Recommend concrete redaction/suppression rules (column-name allowlist/denylist, minimum cell counts, generalising types, hashing identifiers), prompt-injection defenses from CSV cells and column names, and how to prove "schema-only" with an Outbound Payload Inspector (what exact bytes are displayed/logged). Also cover API key handling: storage location (sessionStorage/memory vs localStorage), leakage to third-party origins, CSP, referrer policy, browser extension risks.
5. Integrity of the Audit Receipt: what SHA-256 hashing of input files + executed SQL + peer snapshot + decisions can and cannot prove; tamper-evidence limits (no secret key / no server timestamp), recommended canonicalisation (file bytes vs parsed rows, stable JSON key order), and honest wording for claims. Provide recommended "claims we can safely make" vs "claims to avoid" language for privacy/security.
6. Recommended minimal guard for a ~1-week build: checklist/pseudocode, tests to write, and realistic known limitations to disclose in the UI and docs.

Output: threat-model table (asset, actor, vector, control, residual risk) → concrete controls with API names and docs links → recommended checklist → limitations and honest claim wording. Prioritise claims verified against current library docs/source; mark uncertainty.
```
