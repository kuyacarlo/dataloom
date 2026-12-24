# 03 — Prior art and positioning for browser-local GRC / vulnerability evidence triage

**Researched:** 2026-12-25 (GMT+8) · **Scope:** DataLoom pre-UX/pitch landscape
**Inputs read:** `README.md`, `docs/research-prompts.md` (Prompt 3), `../hackathon-research/cognizant-oaw-2026/PLAN.md`, `AGENT-PIVOT-PROMPT.md`, local OAW directory `../hackathon-research/cognizant-oaw-2026/agentic-web/docs/agentic_websites.md`
**Evidence labels:** **FACT** = sourced/observed; **INFERENCE** = analysis; **ASSUMPTION** = needs validation; **UNVERIFIED** = fetch blocked or source not found.

> **Method note:** The web-search tool returned HTTP 402. Research used direct official URLs, GitHub API, and a Brave Search HTML endpoint for discovery. Blocked/unreadable pages: `sprinto.com` (403), `servicenow.com` (403), Okta product/help URLs (404), some vendor pricing is sales-quoted. Pricing is **directional**, never a quote. Date-sensitive: all prices/features/pages accessed **2026-12-25**.

---

## Executive summary

- **Crowded at the top, thin at the bottom.** Automated-compliance platforms (Vanta, Drata, Secureframe, Sprinto, Hyperproof, OneTrust, LogicGate, Thoropass) target integrated, always-on programs and price via sales quotes (Secureframe is the exception with a published **starting at $7,500/year**). Third-party figures cited in the project brief put Vanta ~$20k, Drata ~$24.9k, Sprinto ~$15k/yr and entry $9.5k–$14k/yr — **directionally consistent but not independently re-verified today** (Vendr pages did not expose figures). Drata's own plans show **User Access Review as an add-on** on Foundation/Advanced, included only on Enterprise — a concrete "lean team pays extra for UAR" gap.
- **Vulnerability tooling is free/OSS but CLI/server-first.** Trivy, Grype/Syft, OSV-Scanner, DefectDojo, Dependency-Track, Prowler, ScoutSuite, Steampipe/Powerpipe, CloudQuery, OpenSCAP, osquery are OSS with varied licences; none is a browser-local CSV triage workbench and **none appears as an OAW peer** in the directory. Snyk/GHAS/Dependabot/Tenable/Qualys/Rapid7 are commercial/SaaS; DefectDojo and Dependency-Track are server-side web apps, not zero-upload browser-local.
- **Manual workflow is still spreadsheets + email + scanner exports + portal certifications.** Microsoft Entra ID Access Reviews exist but require Entra ID Governance/Suite (some capabilities P2) licensing. Drata itself markets access reviews "without relying on spreadsheets, screenshots, or one-off certifications" — an admission of the substitute workflow. Vanta customer quote: access reviews went from "4 to 5 hours" to "15 to 20 minutes" (vendor-published anecdote, directional).
- **Verified demand signals:** KPMG/University of Melbourne 2025 (48,000+ people, 47 countries): **48% of employees report uploading company information into public AI tools**; UpGuard 2025 (500 security leaders + 1,000 employees): **88% of security leaders and 81% of employees report using unapproved AI tools**; IBM Cost of a Data Breach 2026: **$4.99M global average breach cost**, **56% increase in AI-driven attacks**; the widely cited **43% shadow-AI breach** figure is in secondary summaries of IBM 2026 and was **not found on IBM's landing page fetch** (mark as secondary/unverified primary).
- **OAW directory (current check):** upstream `main` at 2026-12-25 has **293 data rows** (300 lines); local checkout at commit `1dea725` (2026-12-22) has **260 rows** (267 lines). PLAN's 273-row count from 2026-12-23 could not be reproduced in either copy. **Zero substantive hits** for GRC, vulnerability, SBOM (except LicenseLedger mentioning "SBOMs"), Trivy, ISO 27001, SOC 2, UAR, access review, DuckDB, CSV, or KEV. Closest: **LicenseLedger**, **AgenticMesh**, **Webin Agentic Intel Hub** (SBOM/OSV/SPDX/CVE), and **ScopeGate Studio** (egress firewall/HITL consent/audit ledger) — none is a GRC/UAR workbench.
- **Positioning:** "auditor-ready, deterministic evidence packs for manual exports and lean teams" — not a Vanta/Drata replacement, not a certification. The defensible wedge is **zero-upload browser SQL + split-execution OAW peer with visible consent + deterministic SHA-256 receipt + zero-key demo**, aimed at lean DevSecOps / IT-security / GRC / fractional vCISO teams doing periodic UAR and KEV triage.

---

## 1. GRC / compliance automation platforms

**FACT** — official pages fetched 2026-12-25 unless noted. None of these run browser-local; all are SaaS/server platforms with integrations and audit workflows.

| Vendor | Positioning / target | Public pricing evidence (2026-12-25) | Integrations & UAR/evidence | Gaps / relevance to DataLoom |
|---|---|---|---|---|
| **Vanta** | Agentic trust management; automated compliance + continuous GRC, risk, TPRM, personnel/access, audit; "Startup / Mid-market / Enterprise"; claims 400+ tool integrations | **No public dollar pricing.** Pricing page: "Request a free demo ... get personalized pricing"; plans **Essentials, Plus, Professional, Enterprise** (Pro appears in compare table). Third-party search snippet (Sprinto blog, 2026) reports AWS Marketplace listing **$14,000 Essentials / $21,500 Plus / $23,000 Professional** for teams of up to N — **UNVERIFIED** (Sprinto 403; not independently checked). Brief cites Vendr ~$20k/yr (directional) | 400+ integrations; Personnel & Access: IdP/HRIS import, access requests, **access reviews** ("automated tests, approval workflows, dashboards"), ownership tests flag accounts not tied to personnel, MFA tests, access removal, device/MDM. Customer quote on page: access reviews "4 to 5 hours, now ... 15 to 20 minutes" (vendor anecdote) | Setup/price heavy for lean 20–250 person teams; no local CSV/zero-upload flow; no OAW peer; no public receipt format. Strong benchmark for access-review + evidence UX |
| **Drata** | Agentic Trust Management Platform; Modern GRC, compliance automation, trust center, TPRM, AI governance; 8,500+ customers claimed; targets startup/growth/enterprise | **No public dollar pricing.** Plans page: **Foundation (up to 50 FTEs, 1 pre-mapped framework), Advanced, Enterprise**; all "Get Started" / demo. Brief cites Vendr ~$24.9k/yr (directional; not re-verified) | Pre-built integrations; automated evidence collection; **User Access Review is an add-on** on Foundation and Advanced, included only in Enterprise (verified compare table). UAR page: pulls access from connected apps + manually added systems, nightly sync; one review active at a time; filters former personnel, service accounts, admin privileges, missing MFA; per-account approved/rejected/out-of-scope + notes; application-level **CSV evidence** package mapped to controls; evidence library. Also has **Open API, MCP server, llms.txt** | UAR gated/paid beyond small plans; integrations-first means CSV-only/manual exports are second-class; no browser-local/consent-card split execution; evidence pack exists but server-side, not client-generated SHA-256 receipt |
| **Secureframe** | Compliance + security packages (Fundamentals, Complete, Defense/CMMC); 300+ native integrations; audit partner network | **Publishes "Starting at $7,500/year"** on pricing page (verified in HTML, 2026-12-25). Third-party search snippet says most companies pay ~$7.5k–$32.6k/yr, average ~$20k (Sprinto blog; **UNVERIFIED** primary) | 300+ native integrations; automated evidence collection; personnel onboarding/offboarding; **Advanced User Access Reviews in Complete** (not Fundamentals); custom frameworks/controls/tests; evidence library; risk; TPRM; trust center | Entry price lower than Vanta/Drata headline, but still recurring SaaS; no local-only mode; no OAW; lean teams still pay for multiple frameworks/workspaces add-ons |
| **Sprinto** | Compliance automation for growing companies; continuous compliance + audit readiness | **UNVERIFIED:** `sprinto.com/pricing/` returns HTTP 403 to automated fetch. Brief cites Vendr ~$15k/yr (directional) | Continuous compliance, integrations, evidence, audit support (from general positioning; pricing/feature page not readable today) | Competes on price vs Vanta/Drata; still SaaS/integration-led, not zero-upload CSV/OWA peer; verify current pricing/features manually |
| **Hyperproof** | AI-powered GRC platform: compliance, risk, audit management, TPRM, policy, continuous controls monitoring; 200+ frameworks; mid-market/enterprise | **No public dollar pricing.** `/pricing/` redirected to homepage with "Get a Demo" / "Request Proposal" (verified). Likely quote-based | Multi-framework control mapping, audit evidence, risk register, TPRM; strong for multi-framework GRC programs | Broader/heavier GRC than lean UAR/CVE triage; no browser-local mode; no OAW; likely too expensive/complex for 20–250-person lean teams |
| **OneTrust** | Enterprise privacy/GRC/trust platform, modular; includes policy/compliance workflow management | **Quote-based**; pricing page: "Schedule a quick call for a personalized quote based on your team size and business goals" (verified). Third-party snippet says entry ~$10k/yr, GRC programs $50k+/yr (**UNVERIFIED**; pricingnow.com) | Broad privacy/GRC modules; policy lifecycle, reviews/approvals, attestations; enterprise data-subject volume pricing | Enterprise-focused; overkill for lean UAR/CVE; no zero-upload browser workbench; no OAW |
| **LogicGate** | Enterprise GRC / risk & compliance workflow automation | **Contact Sales only**; pricing URL redirects to `logicgate.ai/platform/pricing/` (verified). No public figures | Configurable GRC workflows, risk/compliance/audit; enterprise process automation | Heavy implementation fit; misses lean "drop CSV, get evidence" job; no browser-local or OAW |
| **Tugboat Logic** | Compliance automation acquired by OneTrust (2021 per public reporting; **UNVERIFIED** today) | No standalone pricing found on fetch; likely folded into OneTrust | Was SMB/MSP-friendly compliance automation with policy/control templates; now enterprise OneTrust suite | Verify current status before citing; not a primary competitor for hackathon |
| **Thoropass** | Compliance software + bundled audit delivery (SOC 2, ISO 27001, etc.) | **Quote-based**; pricing page: pricing varies by frameworks, audit scope, company size, services; "software and audit delivery ... tailored quote" (verified) | Audit-included model; readiness + audit; integrations/evidence (not fully enumerated on fetch) | Bundling audit is attractive but not cheap or self-serve; no local CSV/OWA; different buyer (outsourced audit) |
| **Other adjacent** | Scrut, Strike Graph, A-LIGN/Assurance, AuditBoard, Workiva, etc. | Not researched in depth | Audit management/GRC suites | Further enterprise/audit-firm tooling; not the lean self-serve wedge |

**INFERENCE — where they fail lean teams:** (1) least-common-denominator integrations still miss exports or require admin setup; (2) UAR is sometimes a premium add-on (Drata); (3) cost/onboarding friction for 20–250-person firms and fractional vCISOs; (4) evidence is stored in vendor cloud, which may itself trigger shadow-AI/data-sharing review; (5) no portability/verifiability of the receipt for a manual/CSV-sourced audit. **Gap DataLoom fills:** a fast, free/zero-upload, deterministic, local CSV workbench for the moments when the data lives in exports and the auditor needs a reproducible evidence pack — not a full continuous-compliance platform.

**Directional pricing summary (not quotes):**
- **Verified on vendor page:** Secureframe starts at **$7,500/yr**.
- **Quote-based / no public number verified:** Vanta, Drata, Hyperproof, OneTrust, LogicGate, Thoropass, Sprinto (403).
- **Third-party/project-brief directional only:** Vanta ~$20k, Drata ~$24.9k, Sprinto ~$15k, entry $9.5k–$14k/yr; Vanta AWS Marketplace $14k/$21.5k/$23k (Sprinto snippet). Use "reported/directional", never as a live quote.

---

## 2. Vulnerability management and SBOM tools

**FACT** — licence/repo metadata via GitHub API on 2026-12-25; descriptions from repo metadata/repo pages. Stars are directional popularity at access.

| Tool / repo | Licence (GitHub API) | What it does (triage workflow) | Browser-local / OAW peer? | Fit for DataLoom |
|---|---|---|---|---|
| **Trivy** (`aquasecurity/trivy`) | **Apache-2.0**, 41.4k stars, active 2026-12-24 | Vulnerability/misconfig/secret/SBOM scanner for containers, K8s, repos, cloud; CLI/CI output JSON/table/SARIF/etc. | No (CLI/server/CI). Not in OAW directory | **Source of the scanner CSV preset**; keep CSV adapter, don't bundle scanner. Its output is raw material for local dedupe/KEV triage |
| **Grype** (`anchore/grype`) | **Apache-2.0**, 13.5k stars, active 2026-12-24 | Vulnerability scanner for container images/filesystems | No (CLI) | Alternative scanner CSV schema; same preset |
| **Syft** (`anchore/syft`) | **Apache-2.0**, 10.1k stars, active 2026-12-24 | SBOM generator (CycloneDX/SPDX) | No (CLI) | SBOM input source; not required for Preset B CSV MVP |
| **Snyk CLI / platform** (`snyk/cli`) | CLI repo **NOASSERTION** (no SPDX detected; licence file not verified), 5.7k stars; platform is commercial SaaS | SCA/container/IaC scanning, fix PRs, dashboard | No browser-local; SaaS platform | Commercial; not bundleable; scanner CSV export alternative |
| **GitHub Advanced Security / Dependabot** | Commercial/SaaS (GHAS paid add-on; Dependabot alerts free for public repos / available in GitHub) | Dependency/security alerts, code scanning, secret scanning | No (GitHub cloud) | Not local; source of export CSVs for some teams |
| **DefectDojo** (`DefectDojo/django-DefectDojo`) | **BSD-3-Clause**, 5.4k stars, active 2026-12-24 | Server-side vulnerability management/ASPM: import scanner findings, dedupe, triage, track risk acceptance/notes, reports | No — self-hosted web server (not static/browser-local); not OAW | **Closest OSS prior art for triage + dedupe + accept-risk ledger**; validates workflow, but requires server/DB and not zero-upload |
| **Dependency-Track** (`DependencyTrack/dependency-track`) | **Apache-2.0**, 4.7k stars, active 2026-12-23 | Server-side SBOM/component analysis, vulnerability matching, policies, risk triage | No — server + database; not OAW | SBOM/SCA prior art; heavier than CSV triage |
| **OpenVAS / Greenbone Community Edition** (`greenbone/openvas-scanner`) | **GPL-2.0** scanner repo, 5.0k stars, active 2026-12-23 | Network vulnerability scanner + manager (server/GVM) | No | Alternative scanner source; not an MVP dependency |
| **Tenable / Qualys / Rapid7** | Commercial/proprietary (no OSS repo) | Enterprise vulnerability management, scanning, prioritisation | No | Too heavy/expensive for lean self-serve; CSV exports can feed DataLoom |
| **Prowler** (`prowler-cloud/prowler`) | **Apache-2.0**, 15.5k stars, active 2026-12-23 | Cloud security/compliance assessment (AWS/Azure/GCP/K8s), CLI/dashboards, checks mapped to frameworks | No — CLI (and server/dashboard modes); not OAW | Adjacent compliance evidence for cloud configs, but not HRIS/IAM UAR or scanner CSV |
| **ScoutSuite** (`nccgroup/ScoutSuite`) | **GPL-2.0**, 7.9k stars, last push 2025-09-23 | Multi-cloud security auditing CLI | No | Older/less active; not MVP |
| **Steampipe** (`turbot/steampipe`) | **AGPL-3.0**, 8.0k stars, active 2026-12-23 | Zero-ETL SQL over cloud APIs via foreign tables/postgres | No — local CLI/server Postgres, **not browser WASM** | Validates SQL-for-security evidence; AGPL and server, not browser-local |
| **Powerpipe** (`turbot/powerpipe`) | **AGPL-3.0**, 528 stars, active 2026-12-24 | Dashboards-as-code for DevOps/security posture over Steampipe | No — CLI/dashboards (server), not browser-only | Same category; not local-first static |
| **CloudQuery** (`cloudquery/cloudquery`) | **MPL-2.0**, 6.6k stars, active 2026-12-24 | Cloud asset/security data pipelines to SQL/Parquet | No — CLI/sync | Data-engineering adjacent; not lean CSV triage |
| **OpenSCAP** (`OpenSCAP/openscap`) | **LGPL-2.1**, 1.9k stars, active 2026-12-10 | SCAP compliance scanning/evaluation CLI | No | Not needed |
| **osquery** (`osquery/osquery`) | **NOASSERTION** (dual Apache-2.0/GPL-2.0 per project; not verified via API), 23.9k stars, active 2026-12-24 | SQL-powered endpoint instrumentation/analytics | No — endpoint agent/daemon | Interesting SQL analogy only; not MVP |
| **OSV.dev / OSV-Scanner** (`google/osv.dev`, `google/osv-scanner`) | **Apache-2.0** code; data per-source mixed licences (mostly CC-BY-4.0) | Aggregated OSS vulnerability DB; API and scanner; used by OAW entries LicenseLedger/Webin/AgenticMesh via API | API is browser-callable (CORS verified 2026-12-25); **not** an OAW peer | Optional future enrichment; not needed for KEV MVP; mixed data licences mean no bundling |

**FACT — OAW directory check:** no row for Trivy, Grype, Syft, Snyk, Dependabot, DefectDojo, Dependency-Track, Prowler, Steampipe, Powerpipe, CloudQuery, OpenSCAP, or osquery. Adjacent OAW entries: **LicenseLedger** (browser-local SBOM/SPDX + OSV.dev CVE checks, signed Markdown/SPDX-2.3 exports behind confirmation dialogs, read-only bridge), **Webin Agentic Intel Hub** (mcp.json security/token auditing + live OSV CVEs), **AgenticMesh** (SPDX license audits + CVE/typosquat triage across three sites). None covers HRIS/IAM UAR or local scanner CSV + CISA KEV compliance evidence.

**INFERENCE:** Prior art in vuln/SBOM triage is mature but split between (a) CLI scanners that emit findings, (b) server platforms (DefectDojo, Dependency-Track) that dedupe/triage, and (c) cloud GRC suites. No OSS tool combines zero-upload browser SQL, HRIS/IAM UAR, KEV enrichment via a consent-gated public peer, reviewer ledger, and exportable hash receipt. That combination is the white space.

---

## 3. Manual workflows, substitutes, and demand evidence

### 3.1 What practitioners use today

| Workflow / substitute | Evidence / source (2026-12-25) | Friction |
|---|---|---|
| **Excel / Google Sheets + email-driven access reviews** | Drata's UAR page positions its product as "consistent, audit-ready evidence without relying on spreadsheets, screenshots, or one-off certifications" (drata.com/products/governance/user-access-reviews). Vanta access-review customer anecdote: "4 to 5 hours ... now 15 to 20 minutes" (vanta.com/products/personnel-access) — vendor-published, directional | Version control, stale snapshots, missing reviewer rationale/sign-off, no tamper-evidence, manual joins across HRIS/IAM exports, self-review conflicts |
| **Microsoft Entra ID Access Reviews** | Official docs: `learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview` (updated 2026-12-08). Reviews group membership, enterprise app access, Entra roles, Azure resource roles, access packages; recurring weekly/monthly/quarterly/annually; approve/deny + recommendations; **requires Entra ID Governance or Entra Suite subscription** (some capabilities may work with P2) | Only covers Microsoft-connected resources; licensing cost; not a cross-scanner/HRIS CSV neutral evidence pack; no CISA KEV enrichment |
| **Okta Access Certifications** | **UNVERIFIED today:** Okta product/help URLs fetched returned 404; feature exists in Okta Identity Governance per public product knowledge. Verify manually before citing specifics | Same IdP-scoped limitation; licensing |
| **ServiceNow / Workday audit, risk, access-certification modules** | **UNVERIFIED today:** servicenow.com returned 403; Workday not fetched. These suites have audit/access-certification capabilities (publicly known; verify current docs) | Enterprise cost/implementation; not lean self-serve; CSV exports still leak into spreadsheets |
| **CISA KEV CSV + manual scanner exports + Jira tickets** | KEV JSON/CSV verified at CISA (see `02-control-data.md`); scanner outputs from Trivy/Grype etc. are CLI/CSV/JSON; Jira workflow is common practice (no primary source fetched) | Manual VLOOKUP across CVE IDs, stale KEV snapshots, no reproducible snapshot hash, ticket comments are weak audit evidence |
| **DefectDojo / Dependency-Track self-hosted** | OSS repos verified (see §2) | Requires infrastructure/DB/admin; overkill for a one-off UAR/KEV reconciliation; not browser-local |

**INFERENCE:** The substitute stack is "exports + spreadsheets + IdP portals + tickets". DataLoom's job is not to replace continuous monitoring; it is to make the **periodic export-driven reconciliation** fast, deterministic, private, and auditable.

### 3.2 Verified survey/report claims (and what is not verified)

| Claim | Status | Evidence / exact wording | Caveats |
|---|---|---|---|
| **KPMG/University of Melbourne 2025: 48% of employees uploaded company information into public AI tools** | **FACT (primary PDF verified)** | KPMG page: study surveyed **>48,000 people across 47 countries**, data Nov 2024–mid-Jan 2025; PDF: "**48% of employees report that they have uploaded company information, such as financial, sales, or customer information, into public AI tools**"; "**48–49%** report uploading sensitive company info or copyrighted material"; 66% rely on AI output without evaluating; 56% made mistakes; 47% used AI in ways arguably inappropriate. URL: `https://kpmg.com/xx/en/our-insights/ai-and-technology/trust-attitudes-and-use-of-ai.html`; PDF `https://kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf`; DOI `10.26188/28822919` | Self-reported anonymous survey; report itself notes social-desirability bias may underreport. Use as directional evidence of shadow-AI behavior, not a GRC-specific stat |
| **UpGuard 2025: 88% of security leaders / 81% of employees use unapproved AI tools** | **FACT (primary page verified)** | `https://www.upguard.com/resources/the-state-of-shadow-ai`: survey of **500 security leaders and 1,000 employees globally**; "**81% of employees and 88% of security leaders report using unapproved AI tools**"; 40% still daily use despite 40% recalling training; 24% trust AI tools more than managers/colleagues. Report PDF link on page | Vendor-sponsored survey (UpGuard sells shadow-AI monitoring); exact publication date (Nov 2025 per brief) not shown on fetched page; treat as directional |
| **IBM/Ponemon Cost of a Data Breach 2026: shadow AI in 43% of breach incidents (up from 20%); 92% lacked AI access controls** | **PARTIAL / secondary UNVERIFIED primary** | IBM landing page `https://www.ibm.com/reports/data-breach` confirms 2026 report: **$4.99M global average breach cost (+12%)**, **56% increase in AI-driven attacks**, $6M average AI model inversion attack, $1.93M savings from extensive AI/automation. **43% / 20% / 92% are not displayed on the IBM landing page fetch**; they appear in secondary summaries (e.g., Kiteworks, AccuroAI search snippets; both fetched pages 404/blocks) | Do not present 43%/92% as directly verified from IBM primary; cite as "secondary reports of IBM 2026" or verify IBM PDF manually before using in deck |
| **Time spent on UAR/vuln triage (independent benchmark)** | **UNVERIFIED / ASSUMPTION** | No independent peer-reviewed time-spent benchmark found/verified. Only vendor anecdotes (Vanta 4–5h → 15–20 min; Drata positioning). Project brief's Mom-Test is designed to measure ≥6/10 spent ≥4h on manual CSV UAR/CVE triage | Do not invent a credible-looking "X hours/year" stat; use Mom-Test interviews to generate our own data |
| **Practical law/frequency anchor: PCI DSS 7.2.4 review at least every 6 months** | **FACT (secondary; official PDF inaccessible)** | PCI SSC terms/document library verified; 7.2.4 semi-annual review per multiple public summaries (see `02-control-data.md` §3.2) | Audit frequency is low (6 months/annually) → supports positioning as a periodic workflow / consultant tool, not daily SaaS |

---

## 4. Local-first / browser-based data tools

| Tool | Licence / status (verified 2026-12-25) | What it proves | Demo-only or proven? | Relation to DataLoom |
|---|---|---|---|---|
| **DuckDB-WASM** | Official docs: latest stable **2.0.1**; npm `@duckdb/duckdb-wasm`; official web shell built on it; single-thread default, 4 GB WASM memory limit, spill-to-temp support; Apache-2.0 (repo) | Full columnar SQL engine runs entirely in browser on CSV/Parquet/Arrow with no server; real production-capable client, not just demo | **Proven / production-capable** for in-browser SQL (still single-thread memory-bound) | Core engine of DataLoom; official docs corroborate "no data leaves machine" and vendored/local hosting |
| **Datasette Lite** (`simonw/datasette-lite`) | Apache-2.0, 426 stars, pushed 2026-12-20; live at `https://lite.datasette.io/` (fetched; loads Python/Pyodide in browser) | Full Datasette + SQLite + Python in browser via Pyodide/WASM; data via URL/upload; static-hostable | Works/demo-to-practical for exploration; slower first load (Pyodide); not a triage app | Validates static-hosted browser SQL; different UX (dataset exploration, not compliance/evidence) |
| **SQLime** (`nalgeon/sqlime`) | MIT, 1,072 stars, pushed 2026-10-24; live `https://sqlime.org/` | SQLite playground in browser; simple local SQL/CSV exploration | Demo/utility, not evidence/triage | Shows lightweight browser SQL is established; not a GRC workflow |
| **Evidence.dev / Evidence Studio** (`evidence-dev/evidence`) | MIT core, 7,222 stars, pushed 2026-12-24; product is BI-as-code (Markdown+SQL), cloud Studio, agent, static builds | SQL+Markdown analytics/reporting as code; static-site deploy; OSS core | Proven BI product; **not** zero-upload browser query over user files (build-time/cloud SaaS) | Adjacent UX model for "analyst-grade report as code"; DataLoom's receipt could feel similar but local/zero-upload |
| **JupyterLite** (`jupyterlite/jupyterlite`) | BSD-3-Clause, 4,928 stars, pushed 2026-12-23; official docs/demo | Full JupyterLab/Notebook in browser with Pyodide/Xeus kernels, IndexedDB storage, static hosting | Proven/actively developed; heavier UX than a guided workbench | Proves browser-local compute at scale; DataLoom chose DuckDB-WASM over Pyodide for scope/speed |
| **Observable / Observable Notebook Kit** (`observablehq/notebook-kit`) | Notebook Kit ISC, 414 stars, pushed 2026-12-23; Observable platform is SaaS | Reactive notebooks / static notebook sites; browser data exploration and charts | Proven for notebooks/visualisation; not compliance evidence | UX reference for reactive data exploration; not a substitute |
| **Steampipe / Powerpipe** | AGPL-3.0; CLI/server Postgres/dashboards (see §2) | SQL over cloud APIs for security posture | Proven CLI/server, **not browser-local** | Contrast: proves SQL+security appeal, but requires install/server and AGPL |
| **OWASP/other browser tools** | n/a | — | No browser-local GRC/UAR/KEV evidence tool found in OAW directory or research | White space |

### 4.1 OAW community directory verification (requested check)

**FACT — files examined:**
- **Local checkout:** `/home/kaoru/projects/hackathon-research/cognizant-oaw-2026/agentic-web/docs/agentic_websites.md` — commit `1dea725` dated 2026-12-22; **267 lines total, 260 data rows** (rows from line 8; pipe-start lines 262 = header + separator + 260).
- **Upstream `main` raw fetch** on 2026-12-25 (`https://raw.githubusercontent.com/cognizant-ai-labs/agentic-web/main/docs/agentic_websites.md`): **300 lines total, 293 data rows**.
- **PLAN's 2026-12-23 count was 273 rows** — **not reproduced** in either copy (local is older/260; upstream is newer/293). Use "293 rows on upstream `main` as of 2026-12-25 (local clone stale at 260)" in any current claim.

**FACT — keyword scan (word-boundary, case-insensitive unless noted; counts rows, not occurrences):**

| Term | Local (260 rows) | Upstream (293 rows) | Notes |
|---|---|---|---|
| `GRC` | 0 | 0 | — |
| `compliance` | 4 | 5 | All non-GRC: cf-x402 (x402 endpoint compliance), EuroStudy/WayWeave/VisaDesk (visa/entry compliance), Vanguard BioStock (biosafety compliance) |
| `vulnerability` / `vulnerab*` | 0 | 0 | Vendor names/descriptions use CVE/SBOM/OSV instead |
| `CVE` (incl. "CVEs") | 3 | 3 | LicenseLedger, Webin Agentic Intel Hub, AgenticMesh |
| `SBOM` (incl. "SBOMs") | 1 | 1 | LicenseLedger |
| `OSV` | 2 | 2 | LicenseLedger, Webin Agentic Intel Hub |
| `SPDX` | 2 | 2 | LicenseLedger, AgenticMesh |
| `Trivy` | 0 | 0 | — |
| `ISO 27001` / `SOC 2` | 0 / 0 | 0 / 0 | — |
| `UAR` (word) / `access review` | 0 / 0 | 0 / 0 | Substring "uar" matches "guard" etc.; word-boundary is 0 |
| `DuckDB` / `CSV` | 0 / 0 | 0 / 0 | — |
| `SQL` | 0 | 1 | New upstream row: **QueryGuard** (SQL schema/PostgreSQL migration/PII-DSN redaction studio) — dev-tool, not governance/UAR |
| `KEV` | 0 substantive | 0 substantive | Substring matches only in GitHub username `kevin9327` (LicenseLedger author) — **not KEV** |
| `audit` (any form) | 31 | 34 | Mostly site/contract/security auditors |
| `security` | 13 | 13 | Mostly site/agent security auditors |

**Closest adjacent entries (FACT, from upstream rows):**
- **LicenseLedger** (`https://kevin9327.github.io/license-ledger/`): browser-local SPDX license conflict audit + live OSV.dev CVEs; simulates upgrades; signed Markdown/SPDX-2.3 exports behind confirmation dialogs; read-only action bridge. **Closest prior art for browser-local vulnerability/SBOM triage**, but license/dependency-focused, not UAR/KEV/GRC evidence.
- **AgenticMesh** (`https://zoupeng-ai.github.io/agentic-mesh/`): 3-site release-readiness network with `license_auditor` (SPDX) and `security_advisory` (CVE/typosquat triage).
- **Webin Agentic Intel Hub** (`https://webinstudio-plugins.github.io/webin-agentic-web-hub/`): offline `mcp.json` security/token auditing + live OSV.dev CVEs.
- **ScopeGate Studio** (`https://cocvn157.github.io/scopegate-studio/`): egress firewall, Web Worker/MessageChannel sandbox, HITL write consent gate, hash-chained ECDSA audit ledger, action-bridge capability broker — **mechanism prior art**, not GRC domain.
- **TrustDesk / RungLab Trust Peer / AgentPassport / Glassbox / Gatehouse / Pinned**: OAW site conformance/verification/directory tooling — mechanism adjacency (receipts, hashing, consent), not compliance/vulnerability domain.
- **QueryGuard** (new upstream): SQL schema/PII/DSN redaction studio — dev tool, not GRC.
- **No entry** for UAR, access review, ISO 27001, SOC 2, CISA KEV, Trivy, DuckDB, CSV workbench, or audit evidence pack. Directory space remains open.

---

## 5. Synthesis — gaps, positioning, differentiators, risks

### 5.1 Gaps and opportunities (INFERENCE from above)

1. **Price/feature barbell:** free CLI + Excel/portal workflows vs $7.5k–$25k+/yr GRC platforms; little purpose-built, free/self-serve tool for **the periodic export-driven audit moment** (especially for fractional vCISOs and 20–250-person lean teams).
2. **CSV/exports are still the lowest common denominator:** Vanta/Drata optimize connected integrations; audit requests and smaller tools still produce CSVs. No popular OSS tool joins HRIS + IAM + scanner CSVs locally, maps to controls, enriches KEV, and produces an evidence pack.
3. **Browser-local trust is proven but underused for compliance:** DuckDB-WASM demonstrates serious in-browser SQL; browser SQL demos remain generic (Datasette Lite, SQLime, JupyterLite). Nobody packages a deterministic compliance/vulnerability workflow with consent + receipt.
4. **KEV triage is high-urgency but manual:** KEV JSON is CC0 and easy to fetch, yet teams still manually match scanner exports; a static OAW peer with a pinned, hash-addressable KEV snapshot + consent card makes this reproducible without a backend.
5. **Agentic-web narratives are crowded with site auditors/consent demos but empty of GRC domain data:** OAW directory has many trust/security *for agentic sites* (ScopeGate, TrustDesk, RungLab, AgentGuard, Glassbox), not compliance *for security teams*. DataLoom brings a real domain dataset and workflow to OAW rather than another manifest checker.
6. **Receipt/provenance is differentiating:** GRC platforms hold evidence in their cloud; DataLoom can produce a portable, deterministic Markdown/CSV/JSON receipt with input SHA-256s, SQL, peer snapshot hash, decisions, timestamps — useful for auditors and as a reusable MIT primitive.

### 5.2 Positioning angles (3–5)

1. **"Auditor-ready evidence packs for manual exports — not a Vanta replacement."** Own the CSV-export moment; explicitly position alongside, not against, continuous GRC platforms. Avoid "replaces Vanta/Drata" claims.
2. **"Zero-upload compliance/vulnerability triage in your browser."** Drop HRIS/IAM/Trivy CSVs; SQL runs locally in DuckDB-WASM; zero bytes leave in zero-key mode. Exact guarantee: *"Raw rows never leave DuckDB-WASM; optional BYOK transmits only column schemas and aggregate metadata, inspectable byte-for-byte before sending."*
3. **"Split execution with a consent card, not a black box."** Only public keys (CVE IDs/control codes) leave the tab after a consent card to a read-only public intel peer; live KEV + control mapping join locally. This is the OAW-native story judges can see in a 10-second demo.
4. **"Deterministic SQL + human sign-off + tamper-evident receipt."** No LLM in the audit path; presets are authored SQL, reviewers record RETAIN/REVOKE/REMEDIATE/ACCEPT_RISK, `finalize_audit_pack` requires confirmation, receipt binds file hashes + SQL + KEV/controls snapshot hash + decisions.
5. **"Built for fractional vCISOs and lean teams in Metro Manila/Cebu and globally."** Reusable MIT `oaw-duckdb-split-bridge` and synthetic demo let consultants run a fast, private first pass for clients without buying seats or pushing client PII into a vendor cloud; zero-key mode means no API cost to try.

### 5.3 Differentiators reviewers/auditors would notice (3–5, with evidence)

1. **Real local SQL engine over messy CSVs (not a mock):** DuckDB-WASM 2.0.1 official stable; deterministic UAR/CVE queries; 1k–500k-row scope; single-thread/4 GB limitation stated honestly. Evidence: DuckDB-WASM docs; scans/demos in repo.
2. **Visible split-execution consent + payload inspector:** OAW two-origin architecture with consent card showing exact CVE IDs/control codes; zero raw PII rows in peer payload; egress firewall shows 0 bytes in zero-key mode. Evidence: OAW conformance PASS (`check_site.mjs` both origins, `check_partner.mjs`), live demo, network/manifest files. OAW directory has consent-card peers (Spare Hours, Trip Relay, etc.) but not in GRC.
3. **Deterministic tamper-evident Audit Receipt:** Markdown + CSV + JSON containing SHA-256 of input files, executed SQL, pinned KEV `catalogVersion` + SHA-256, controls snapshot, reviewer decisions, timestamps. Contrast: Drata generates CSV evidence packages inside its cloud; DataLoom's receipt is portable/reproducible client-side.
4. **HITL decision ledger with self-review conflict flag + irreversible sign-off gate:** RETAIN/REVOKE/REMEDIATE/ACCEPT_RISK + rationale + reviewer; `finalize_audit_pack` confirmation gate. Evidence: UI flow, test cases, receipt.
5. **Zero-key judge demo + reusable MIT bridge module:** whole flow works with no API key on synthetic data (solves judges' key friction); MIT `oaw-duckdb-split-bridge` is a community primitive (Potential Impact bonus), unlike closed GRC SaaS.

### 5.4 Biggest credibility risks and mitigations

| Risk | Why it matters | Mitigation |
|---|---|---|
| **Low frequency (audits every 6–12 months; KEV alerts ad hoc)** | Buyers may not pay monthly for a periodic tool; Mom-Test kill condition | Target fractional vCISOs/consultants/MSPs who serve many clients; position as auditor-ready evidence for bursts + KEV triage; don't promise daily monitoring |
| **"Why not just Excel / Trivy / DefectDojo?"** | Spreadsheets are free and familiar; OSS triage exists | Show deterministic joins/sign-off/audit receipt in <2 min; don't sell generic SQL; wedge = privacy-preserving reconciliation + evidence pack + KEV/control join; Mom-Test ≥7/10 "Excel adequate" = kill/PIVOT signal |
| **Browser trust / WASM constraints** | Security buyers distrust unknown static sites; 4 GB WASM limit; single-thread default | MIT, self-hostable, vendored DuckDB-WASM (no CDN), no telemetry/third-party scripts, SRI-friendly, payload inspector, explicit scope 1k–500k rows; state limitations honestly; no "offline-first/Big Data" claims |
| **Claim legality/credibility** | Avoid "Zero Data Retention"/"100% private AI" with BYOK (standard APIs may retain ~30 days); never "SOC 2/ISO 27001/NPC certified" or "replaces Vanta/Drata"; standards copyright | Exact claim wording from brief; controls.json only own-words mappings + links; attribution/licence lines; disclaimer "not legal advice/not certified/not affiliated"; recheck standards licensing in `02-control-data.md` |
| **Integration gap vs Vanta/Drata** | Platforms connect 300–400+ tools; DataLoom ingests exports | Frame as "works with any export, no admin access required"; offer clean CSV schema/adapters for Trivy/HRIS/IdP; don't pretend continuous monitoring |
| **Survey stats / date drift** | IBM 43%/92% secondary only; pricing quote-based; OAW directory changed 260→293 | Cite verified primary numbers (KPMG 48%, UpGuard 88%/81%, IBM $4.99M/56%); label 43%/92% secondary; say "reported/directional" for pricing; check directory row count at submission time |
| **OAW bridge extension caveat** | Cross-origin action transport is an extension outside minimum profile; judges may check independently | `check_site.mjs` PASS independently on both origins; `check_partner.mjs` for peer path; fallback same-origin/demo path documented; consent card + allowlisted payload |
| **LLM prompt injection via KEV/CSV text** | KEV `shortDescription`/`notes` are untrusted text; BYOK schema can expose column names | Model never authors SQL; schema-only payload with column-name denylist/redaction; treat peer/CSV strings as data; separate Prompt 4 threat model |

### 5.5 Recommended one-line pitch + 3 differentiators

**Pitch:**
> **"DataLoom is a zero-upload, browser-local DuckDB-WASM compliance and vulnerability triage desk that uses Open Agentic Web split execution to enrich private access and scanner CSVs against live public threat registries without ever letting a private row leave your tab."**

**Three differentiators with evidence:**
1. **Private-by-architecture, not private-by-policy:** DuckDB-WASM runs the deterministic audit locally; zero bytes leave in zero-key mode; the Outbound Payload Inspector shows exact bytes, and the optional split-execution peer receives only sanitized CVE IDs/control codes after a consent card. *(Evidence: official DuckDB-WASM docs; OAW two-origin conformance + partner checks; payload inspector screenshot/test.)*
2. **Reproducible evidence, not screenshots:** every exported Audit Receipt binds SHA-256 hashes of raw input CSVs, executed SQL, pinned CISA KEV snapshot (`catalogVersion` + SHA-256) and controls snapshot, reviewer decisions, and timestamps — deterministic and portable. *(Evidence: repo receipt fixtures; KEV JSON SHA-256/catalogVersion; controls metadata.)*
3. **Fits the lean-team workflow and the agentic web:** presets map UAR exceptions to ISO 27001:2022 A.5.18/A.8.2 and PCI DSS v4.0.1 Req 7.2.4, and CVE triage to CISA KEV/BOD 26-04, with HITL sign-off and a zero-key synthetic demo; the MIT `oaw-duckdb-split-bridge` lets other builders reuse the pattern. *(Evidence: live end-to-end demo, OAW conformance, MIT module docs.)*

---

## 6. Unverified items and limitations

- **UNVERIFIED:** Sprinto current pricing/features (`sprinto.com` 403); Vanta/Drata list prices (all quote-based; Vendr pages did not expose figures); Vanta AWS Marketplace $14k/$21.5k/$23k (Sprinto search snippet only); Drata third-party average deal figures. Only Secureframe's "$7,500/year starting" was verified on its pricing page.
- **UNVERIFIED:** Okta Access Certifications specifics (404), ServiceNow Audit Management (403), Workday audit/access modules (not fetched); treated as general substitutes only.
- **UNVERIFIED:** IBM 2026 43% shadow-AI / 20% prior / 92% access-control figures from primary IBM PDF (landing page verified other headline numbers; secondary summaries only). KPMG 48% and UpGuard 88%/81% verified from primary pages/PDF.
- **UNVERIFIED:** Independent time-spent benchmark for UAR/vuln triage — none found; only vendor claims. Mom-Test must generate our own.
- **UNVERIFIED:** Tugboat Logic's current standalone status; LogicGate/Hyperproof/OneTrust/Thoropass exact current packaging beyond page text fetched.
- **UNVERIFIED:** Exact publication date of UpGuard report (Nov 2025 per brief; page fetched 2026-12-25 without a visible date).
- **FACT limitation:** OAW directory is moving; counts differ between local clone (260 rows at `1dea725`, 2026-12-22) and upstream `main` (293 rows, 2026-12-25). Re-check before submission. Substring searches produce false positives (`guard` for `uar`, `kevin` for `kev`); only word-boundary/context-verified hits are reported above.
- **ASSUMPTION:** Positioning angles are hypotheses to validate in Jan 2027 Mom-Test interviews; not market-proof.

---

## Sources (all accessed 2026-12-25 unless noted)

**GRC platforms**
- Vanta pricing/plans: https://www.vanta.com/pricing ; Personnel & Access: https://www.vanta.com/products/personnel-access
- Drata plans: https://drata.com/plans (403 direct; page fetched via https://drata.com/pricing) ; UAR product: https://drata.com/products/governance/user-access-reviews
- Secureframe pricing: https://secureframe.com/pricing
- Sprinto pricing: https://sprinto.com/pricing/ (403)
- Hyperproof: https://hyperproof.io/pricing/ (redirects to homepage) ; https://hyperproof.io/
- OneTrust pricing: https://www.onetrust.com/pricing/
- LogicGate pricing: https://www.logicgate.com/pricing/ (redirects to https://www.logicgate.ai/platform/pricing/)
- Thoropass pricing: https://www.thoropass.com/pricing
- Vendor pricing directional context from project brief: `../hackathon-research/cognizant-oaw-2026/PLAN.md`, `AGENT-PIVOT-PROMPT.md` (Vendr figures, not independently re-verified today)

**Vulnerability/SBOM tools (GitHub API metadata 2026-12-25 + official pages)**
- Trivy https://github.com/aquasecurity/trivy ; Grype https://github.com/anchore/grype ; Syft https://github.com/anchore/syft ; Snyk CLI https://github.com/snyk/cli
- DefectDojo https://github.com/DefectDojo/django-DefectDojo ; Dependency-Track https://github.com/DependencyTrack/dependency-track ; OpenVAS https://github.com/greenbone/openvas-scanner
- Prowler https://github.com/prowler-cloud/prowler ; ScoutSuite https://github.com/nccgroup/ScoutSuite ; Steampipe https://github.com/turbot/steampipe ; Powerpipe https://github.com/turbot/powerpipe ; CloudQuery https://github.com/cloudquery/cloudquery ; OpenSCAP https://github.com/OpenSCAP/openscap ; osquery https://github.com/osquery/osquery
- OSV.dev https://osv.dev/ ; data sources/licences https://google.github.io/osv.dev/data/ ; OSV-Scanner https://github.com/google/osv-scanner ; OSV API CORS checked against https://api.osv.dev/v1/query

**Manual workflows / substitutes / demand evidence**
- Microsoft Entra access reviews: https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview (updated 2026-12-08)
- KPMG/Univ. of Melbourne 2025: https://kpmg.com/xx/en/our-insights/ai-and-technology/trust-attitudes-and-use-of-ai.html ; PDF https://kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf (48% at PDF pp. ~75; 48,000+ respondents)
- UpGuard The State of Shadow AI: https://www.upguard.com/resources/the-state-of-shadow-ai (markdown: https://www.upguard.com/resources/the-state-of-shadow-ai.md)
- IBM Cost of a Data Breach 2026: https://www.ibm.com/reports/data-breach (landing page verified; 43%/92% secondary only)
- CISA KEV/BOD data: see `02-control-data.md` sources

**Local-first tools**
- DuckDB-WASM docs: https://duckdb.org/docs/2.0/clients/wasm/overview.html (stable 2.0.1; limitations)
- Datasette Lite: https://lite.datasette.io/ ; repo https://github.com/simonw/datasette-lite
- SQLime: https://sqlime.org/ ; repo https://github.com/nalgeon/sqlime
- Evidence: https://evidence.dev/ ; repo https://github.com/evidence-dev/evidence
- JupyterLite: https://jupyterlite.readthedocs.io/en/stable/ ; repo https://github.com/jupyterlite/jupyterlite
- Observable Notebook Kit: https://github.com/observablehq/notebook-kit

**OAW directory**
- Local: `../hackathon-research/cognizant-oaw-2026/agentic-web/docs/agentic_websites.md` (commit `1dea725`, 2026-12-22, 260 rows)
- Upstream: https://raw.githubusercontent.com/cognizant-ai-labs/agentic-web/main/docs/agentic_websites.md (293 rows, fetched 2026-12-25)
- Rendered list: https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md
