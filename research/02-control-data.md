# 02 — Public vulnerability and control reference data: CISA KEV + compliance controls, sources and licensing

**Researched:** 2026-12-25 (GMT+8) · **Scope:** DataLoom intel-peer static bundle and MIT repo
**Inputs read:** `README.md`, `docs/research-prompts.md` (Prompt 2), `../hackathon-research/cognizant-oaw-2026/PLAN.md`, `AGENT-PIVOT-PROMPT.md`
**Evidence labels:** **FACT** = directly observed/sourced below; **INFERENCE** = analysis from facts; **ASSUMPTION** = not verified, needs confirmation; **UNVERIFIED** = fetch blocked or source not found.

> **Method note:** The web-search tool returned HTTP 402 (unavailable). Research used direct `curl`/webfetch against official URLs, GitHub API, and a Brave Search HTML endpoint for discovery. Several sites block automated fetches: `iso.org` (403 Cloudflare), `docs-prv.pcisecuritystandards.org` PDF (403), `privacy.gov.ph` direct (403 — official PDF fetched through `r.jina.ai`), `sprinto.com` (403), `servicenow.com` (403), `okta.com` help (404). Anything that could not be verified directly is flagged below. **This is research, not legal advice.**

---

## Bottom line recommendation

1. **Bundle `data/cisa-kev.json` byte-for-byte from CISA** (CC0 1.0, ~2.01 MB JSON / ~1.23 MB CSV as of 2026-12-23). Keep its upstream schema intact and add a **sidecar `cisa-kev.meta.json`** with source URL, retrieval time, HTTP `Last-Modified`/`ETag`, SHA-256, `catalogVersion`, `dateReleased`, count, schema hash, and licence/attribution. **FACT:** current KEV JSON is 2,012,516 bytes, SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b`, 1,867 records (catalogVersion `2026.12.23`).
2. **Build a small, hand-curated `data/controls.json`** containing only: framework/control identifiers, short titles or our own-words labels, our own mapping rationale, preset/finding tags, source URLs, accessed dates, licence notes, and the NPC 2022-01 penalty schedule. **Do not bundle or quote ISO 27001, PCI DSS v4.0.1, SOC 2 TSC, or CIS Controls text.** Link to the official documents and reproduce only short identifiers/factual figures and our own paraphrases.
3. **Do not bundle NVD, EPSS, Vulnrichment, OSV, GitHub Advisory, Exploit-DB, CIS Controls, or ISO 27017/27018** for the MVP. KEV alone answers "is this CVE known-exploited, when was it added, what is its KEV due date, and does BOD 26-04 flag forensic triage?" Keep the bundle small (~2 MB KEV + a few KB controls). Optional lookups can use public CORS-enabled APIs (OSV, NVD, EPSS verified CORS on 2026-12-25) without bundling.
4. **Correct the plan's BOD 26-04 shorthand.** BOD 26-04 (issued **June 10, 2026**) does exist and supersedes/revokes BOD 19-02 and BOD 22-01. Its **3-day remediation timeline applies only to specific combinations** of asset exposure, KEV status, adversary automatability, and technical impact — not to "all internet-facing/KEV items". Four of the sixteen Table 1 branches are "3 days & forensic triage"; four more are "3 days"; other branches are 14 days, 60 days, or "fix on system upgrade" (details in §1.6).
5. **Snapshot and cite:** KEV snapshot id = `kev-<catalogVersion>-<first12(sha256)>` (e.g., `kev-2026.12.23-a3f9e35384b4`); controls snapshot id = `controls-<YYYY-MM-DD>-<first12(sha256)>`. Both go in the Audit Receipt.

---

## Comparison table — candidate data sources

| Source | Licence / redistribution | Redistribution OK under MIT repo? | Size at access | Key fields | Update cadence | MVP verdict |
|---|---|---|---|---|---|---|
| **CISA KEV** (JSON) | **CC0 1.0** (verified licence page). No CISA/DHS logo or endorsement; third-party links have their own terms | **YES** | 2,012,516 bytes (~1.92 MiB); CSV 1,229,542 bytes (~1.17 MiB) | `catalogVersion`, `dateReleased`, `count`, `vulnerabilities[]`: `cveID`, `vendorProject`, `product`, `vulnerabilityName`, `dateAdded`, `shortDescription`, `requiredAction`, `dueDate`, `knownRansomwareCampaignUse`, `forensicTriage`, `notes`, `cwes` | Updated as new KEVs are added; current snapshot 2026-12-23; date-like `catalogVersion` | **BUNDLE (primary)** |
| **CISA Vulnrichment** (GitHub) | **CC0 1.0** (verified GitHub repo) | Yes, but huge | Whole repo is per-CVE JSON across all years; not a small single file | CVE JSON 5.x ADP container: SSVC `Exploitation`, `Automatable`, `Technical Impact`, KEV block, CWE/CVSS | Continuous | **Link/lookup only; not MVP bundle** |
| **FIRST EPSS** | Free/open, no registration; FAQ says **attribution requested**; **no SPDX LICENSE file in `empiricalsec/epss_scores`** (GitHub API `license: null`) | Ambiguous without explicit licence text; attribution is clear | Daily CSV all CVEs (size not measured; large) | `cve`, `epss` (0–1, next 30 days), `percentile` | Daily (model v5 started 2026-06-15) | **Skip bundle; optional remote lookup/attribution** |
| **NVD / CVE (API 2.0)** | NIST works generally **not subject to US copyright** (17 U.S.C. §105) per NIST licence page; NVD terms page rendered client-side and could not be read | Likely yes as US Gov work, but verify NVD terms manually | Single-CVE API response ~87 KB; full feeds are large | CVE JSON 2.0: metrics, weaknesses, configurations, references | Continuous | **Skip bundle; optional API lookup** |
| **OSV.dev** | Code **Apache-2.0**; **data source licences vary** (mostly CC-BY-4.0, some CC-BY-NC-ND 4.0/Chainguard, MIT, CC0, etc.) | Aggregated data not uniformly licence-clean | Full DB/ecosystem zips large | OSV schema: `id`, `aliases`, `summary`, `affected[].package/ranges`, `references`, `severity` | Continuous | **Skip bundle; per-source licence check required** |
| **GitHub Advisory Database** | **CC-BY-4.0** (verified repo) | Yes with attribution | Large repo (122k+ commits) | OSV format advisories; GHSA IDs | Continuous | **Skip bundle; optional targeted lookup** |
| **Exploit-DB** | Site footer: **© OffSec, all rights reserved**; terms page linked. Repository licence not verified | **No / unclear** | Large | Exploit entries, PoC links | Continuous | **Skip; avoid bundling** |
| **NPC Circular 2022-01 (PH)** | PH government work: RA 8293 §176.1 — **no copyright** in government works; prior approval needed for profit exploitation, but **no prior approval for statutes, rules and regulations** | **YES with citation** (short paraphrased fine tiers) | ~5-page PDF | Grave / Major / Other fine tiers; cap | Issued 2022-08-08; still cited | **Include penalty reference** |
| **ISO/IEC 27001:2022 Annex A** | ISO proprietary/copyrighted standard (ISO site 403; not directly verified) | **No text**; numbers + short titles + own mapping only (see legal caution) | N/A | A.5.18 Access rights, A.8.2 Privileged access rights, A.8.8 Management of technical vulnerabilities | Standard edition 2022 | **Reference only; no text** |
| **PCI DSS v4.0.1** | PCI SSC copyright; terms allow **personal, non-commercial review/study only**; no publish/distribute/copy/derivatives | **No text**; own paraphrase + requirement number/link only | PDF accessed via Document Library link (403 to automated fetch) | Req 7.2.4 periodic account/access review; Req 8 authentication; Req 11 vuln scans | v4.0.1 featured document | **Reference only; no text** |
| **SOC 2 TSC (AICPA)** | AICPA copyright; TSC publication sold as e-book **$100–$125**; all rights reserved | **No text**; refer to categories in own words + link | N/A | Security, Availability, Processing Integrity, Confidentiality, Privacy; criteria IDs | Proposed 2027 TSC exposure draft dated 2026-11-16 | **Reference only; no text** |
| **NIST SP 800-53 / CSF 2.0 / SP 800-171** | US Gov works generally not copyrighted in US; NIST asks attribution + notice; foreign rights reserved | **YES** with NIST attribution/notice | Large documents | Control catalogues, CSF 2.0 functions incl. Govern | Rev 5 / CSF 2.0 | **Good open scaffolding; include a few refs** |
| **CIS Controls v8.1** | Free to use for own cybersecurity; FAQ says **vendors/consultants need CIS SecureSuite membership to use Controls in tools/services**; GitHub OSCAL repo `NOASSERTION`, no LICENSE found | **Risky for MIT bundle** | Large PDF/XLSX | 18 controls / safeguards | v8.1 current | **Do not bundle; link only** |
| **ISO 27017 / 27018** | ISO proprietary/copyrighted (ISO site 403) | **No text** | N/A | Cloud security/privacy controls | Editions 2015/2019 | **Skip for MVP** |

---

## 1. CISA KEV catalog (primary bundle)

### 1.1 Canonical URLs and observed files

**FACT** — accessed 2026-12-25:

| Asset | URL | Observed |
|---|---|---|
| Landing page | `https://www.cisa.gov/known-exploited-vulnerabilities-catalog` | Shows "Showing 1 to 20 of 1867 results"; JSON/CSV/Schema/License links |
| JSON | `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json` | HTTP 200; `Last-Modified: Wed, 23 Dec 2026 17:48:04 GMT`; `ETag: "1eb564-66350b15a7588"`; **2,012,516 bytes**; SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b` |
| CSV | `https://www.cisa.gov/sites/default/files/csv/known_exploited_vulnerabilities.csv` | HTTP 200; `Last-Modified: Wed, 23 Dec 2026 17:48:20 GMT`; **1,229,542 bytes**; SHA-256 `281918204dbb1744c4a4d64240a64880f6555de2649aa2e78e882ac88aec7431` |
| JSON Schema | `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities_schema.json` | HTTP 200; `Last-Modified: Wed, 16 Sep 2026 17:41:50 GMT`; page labels it "updated 09-02-2026"; SHA-256 `0d5865c98694c5bfba2c78a26caf814f406b3fce8bfb81bef79e99c7f288b0e7` |
| Licence | `https://www.cisa.gov/sites/default/files/licenses/kev/license.txt` | CC0 1.0 Universal + CISA/DHS notice |

**FACT** — observed catalog root:
- `catalogVersion`: `"2026.12.23"`
- `dateReleased`: `"2026-12-23T17:48:01.4745Z"`
- `count`: `1867`; actual `vulnerabilities.length`: `1867`
- Earliest `dateAdded`: `2021-11-03`; latest `dateAdded`: `2026-12-23`
- All 1,867 records have keys: `cveID`, `vendorProject`, `product`, `vulnerabilityName`, `dateAdded`, `shortDescription`, `requiredAction`, `dueDate`, `knownRansomwareCampaignUse`, `forensicTriage`, `notes`, `cwes` (the last four are not in the schema's `required` list).
- `forensicTriage`: `Yes` 162, `No` 1705. `knownRansomwareCampaignUse`: `Known` 366, `Unknown` 1501. Empty `cwes`: 175.
- Schema `required`: `cveID`, `vendorProject`, `product`, `vulnerabilityName`, `dateAdded`, `shortDescription`, `requiredAction`, `dueDate`.
- `cveID` pattern: `^CVE-[0-9]{4}-[0-9]{4,19}$`; `cwes[]` items pattern `^CWE-([0-9])+$`; `dateAdded`/`dueDate` format `date`; `dateReleased` format `date-time`.
- **Schema change:** `forensicTriage` is present in the current schema and all records, described as `'Yes' if this vulnerability requires forensic triage per BOD 26-04; 'No' if forensic triage is not required per BOD 26-04`. `cwes` is an array; `notes` is a string. The schema's `Last-Modified` (2026-09-16) and the landing-page "updated 09-02-2026" indicate a 2026 schema revision; exact prior field list was not verified. **FACT:** this differs from older KEV descriptions that listed only 10 fields and no `forensicTriage`.

### 1.2 Licence and redistribution

**FACT** — CISA licence file:
- "The KEV database is distributed under the Creative Commons 0 1.0 License. You may use this data in any legal manner but note that information provided at any 3rd party links included in the KEV database are bound by the policies and licenses of those 3rd party websites. Use of the information does not authorize you to use the CISA Logo or DHS Seal, nor should such use be interpreted as an endorsement by CISA or DHS."
- **INFERENCE:** Redistribution in an MIT-licensed repo is permitted. Attribution is not legally required by CC0, but include a courtesy line and keep the licence text. Do not use CISA/DHS seals/logos or imply endorsement. Keep third-party links in `notes` as data, but do not mirror those third-party pages.

Recommended attribution line:
> Vulnerability data source: CISA Known Exploited Vulnerabilities Catalog, catalogVersion 2026.12.23, released 2026-12-23, retrieved 2026-12-25 from https://www.cisa.gov/known-exploited-vulnerabilities-catalog. CISA KEV is distributed under CC0 1.0. This project is not affiliated with or endorsed by CISA or DHS.

### 1.3 Update cadence and historical snapshots/versioning

- **FACT:** CISA encourages subscribing to KEV updates; BOD 26-04 requires CISA to "Maintain the KEV Catalog … Update the catalog as quickly as possible and ensure it can publish updates at a pace that matches the rate at which CISA identifies new KEVs." Observed latest entries were added 2026-12-23, same day as `dateReleased`.
- **FACT:** The root exposes `catalogVersion` (date-shaped, e.g. `2026.12.23`) and `dateReleased`; these are the natural snapshot identifiers.
- **UNVERIFIED / INFERENCE:** CISA's KEV page exposes only the "current" JSON/CSV/schema links; no official versioned archive URL was found. Do not assume `known_exploited_vulnerabilities_<version>.json` exists. **Pin our own snapshot** by copying the raw JSON, recording retrieval time + HTTP `Last-Modified`/`ETag` + SHA-256 + `catalogVersion` + count, and validating `count == vulnerabilities.length`. Third-party mirrors/Wayback are not official; do not rely on them for the receipt.

### 1.4 Known limitations for our use

- **FACT:** KEV includes only CVEs with (1) an assigned CVE ID, (2) reliable evidence of active exploitation in the wild, and (3) a clear remediation action. It is not a severity ranking. It has **no CVSS score/severity, no EPSS, no exploitability metrics, no asset exposure data**. Do not infer severity from KEV membership.
- **FACT:** `requiredAction` currently references BOD 26-04 and forensic-triage URLs; treat it as display/reference text, not a guaranteed machine-readable deadline rule. The `dueDate` field is the per-entry KEV due date computed at addition time and can differ (observed examples: added 2026-12-23 → due 2026-12-26; added 2026-12-18 → due 2027-01-01 or 2026-12-21).
- **INFERENCE:** Because the catalog is mutable, an Audit Receipt that cites KEV must cite the pinned snapshot hash + `catalogVersion`, not "live KEV" alone. When the peer returns enrichment, include the snapshot metadata alongside results.

### 1.5 Optional KEV CSV

**FACT:** CSV columns are `cveID,vendorProject,product,vulnerabilityName,dateAdded,shortDescription,requiredAction,dueDate,knownRansomwareCampaignUse,forensicTriage,notes,cwes` (header verified). JSON is preferred for the peer because types/arrays (`cwes`) are native and it is the canonical schema-backed format; CSV is 1.17 MiB and useful for humans/Excel. Bundle JSON only unless CSV is needed for the demo.

### 1.6 CISA Binding Operational Directive — exact instrument, dates, deadlines

**FACT — BOD 26-04 exists and is current:**
- Title: **BOD 26-04: Prioritizing Security Updates Based on Risk**
- Issued: **June 10, 2026** (CISA page date).
- Companion: **BOD 26-04: Implementation Guidance for Prioritizing Security Updates Based on Risk**, page shown as **Updated: December 10, 2026**.
- Supersedes and revokes **BOD 19-02** (April 29, 2019) and **BOD 22-01** (Nov 3, 2021). KEV criteria are carried forward from BOD 22-01.
- Applies to Federal Civilian Executive Branch (FCEB) agencies; private industry is not bound but CISA strongly recommends using KEV for prioritization.
- Phase timing: Phase I immediately; Phase II within 60 days; Phase III within 180 days (remediate within Table 1 timelines).
- BOD says deadline urgency is determined by: (1) Asset Exposure (publicly exposed?), (2) KEV status, (3) Exploit Automation / "Automatable by Adversary", (4) Technical Impact (partial vs total control). CISA provides KEV status, Automatable, and Technical Impact via Vulnrichment.

**FACT — Table 1: Remediation Timelines (16 rows; read directly from CISA table image):**

| # | Publicly Exposed? | In KEV? | Automatable by Adversary? | Technical Impact | Agency timeline (calendar days) |
|---|---|---|---|---|---|
| 1 | Yes | Yes | Yes | Total control | **3 days & forensic triage** |
| 2 | Yes | Yes | Yes | Partial control | **3 days** |
| 3 | Yes | Yes | No | Total control | **3 days & forensic triage** |
| 4 | Yes | Yes | No | Partial control | 14 days |
| 5 | Yes | No | Yes | Total control | **3 days** |
| 6 | Yes | No | Yes | Partial control | 14 days |
| 7 | Yes | No | No | Total control | 14 days |
| 8 | Yes | No | No | Partial control | 60 days |
| 9 | No | Yes | Yes | Total control | **3 days & forensic triage** |
| 10 | No | Yes | Yes | Partial control | 14 days |
| 11 | No | Yes | No | Total control | 14 days |
| 12 | No | Yes | No | Partial control | 14 days |
| 13 | No | No | Yes | Total control | 60 days |
| 14 | No | No | Yes | Partial control | 60 days |
| 15 | No | No | No | Total control | Fix on system upgrade |
| 16 | No | No | No | Partial control | Fix on system upgrade |

- **FACT:** "'& forensic triage' means that the agency must complete remediation or mitigation action within the timeline (three days) and carry out a forensic triage of the asset to assess whether the system is compromised." Implementation guidance gives recommended forensic-triage step targets (2h scoping, 2–24h preserve/collect and patch, 6–24h contain, 24–48h analysis, 48–72h report) but explicitly says those step timelines are recommended best practices, not the requirement.
- **FACT:** Timeline starts when either CISA adds the vuln to KEV or the agency identifies it on an asset, whichever is first.
- **Correction to project brief:** Do **not** say "BOD 26-04 = 3-day deadlines for internet-facing/KEV items." Correct language: *"BOD 26-04 (June 10, 2026) sets risk-based remediation timelines from 3 days (with or without forensic triage, depending on exposure/automatability/technical impact) to 14 days, 60 days, or fix-on-system-upgrade; the shortest 3-day + forensic triage branch is not universal."* KEV entries carry `forensicTriage` and per-entry `dueDate`; show those rather than hardcoding "3 days".

---

## 2. Adjacent open vulnerability data

### 2.1 NVD / CVE JSON and API

- **FACT:** NVD API 2.0 endpoint `https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2021-44228` returned HTTP 200 JSON without an API key (87,139 bytes for one CVE); `Access-Control-Allow-Origin: *` observed 2026-12-25. NVD's terms-of-use page and data-feeds page are now client-rendered (2,268-byte shell) and did not expose terms text to our fetch — **UNVERIFIED** directly.
- **FACT:** NIST's copyright/ licensing page (updated 2026-11-05) says NIST employee works not covered by the Standard Reference Data Act are generally not subject to copyright in the US (17 U.S.C. §105), may be subject to foreign copyright, and grants a royalty-free right to use/modify/distribute with attribution and notice. NVD is NIST-maintained; **INFERENCE:** NVD data is US-government work, but confirm NVD's own terms manually before mirroring.
- **INFERENCE:** NVD is far larger than KEV (full feeds are not a small bundle), has API rate limits (commonly reported as 5 req/30s without key and 50 req/30s with key — **UNVERIFIED** on NVD docs today), and adds scope we do not need. **MVP: skip; not needed.** If ever added, query one CVE at a time via API or use a static link; do not bundle.

### 2.2 FIRST EPSS

- **FACT:** EPSS estimates probability (0–1) a published CVE is exploited in the wild in next 30 days, plus percentile. Scores published daily, free, no registration. Access:
  - API: `https://api.first.org/epss/` (`https://api.first.org/data/v1/epss?cve=...`; CORS `Access-Control-Allow-Origin: *` observed 2026-12-25; intended for lookup, not bulk sync).
  - Daily CSV: `https://epss.empiricalsecurity.com/epss_scores-current.csv.gz` (fields `cve`, `epss`, `percentile`).
  - Historical archive: `https://github.com/empiricalsec/epss_scores` (files back to 2021-04-14; v5 started 2026-06-15; v4 2025-03-17; v3 2023-03-07; v2 2022-02-04).
- **FACT:** EPSS FAQ says "Yes. EPSS scores are published freely via CSV download and API with no registration required. **Attribution is requested** when EPSS data is used in publications or products." The `empiricalsec/epss_scores` GitHub API reports `license: null` (no LICENSE file detected at access date). GitHub README does not state a formal SPDX licence.
- **INFERENCE:** Not licence-clean enough for an MIT repo to bundle the whole score file without written clarification; remote API lookup with an attribution line is safer for a future add-on. **MVP: not needed.** If displayed, add: "EPSS scores by FIRST / Empirical Security (https://www.first.org/epss/), accessed <date>".

### 2.3 CISA Vulnrichment

- **FACT:** `https://github.com/cisagov/vulnrichment` is **CC0-1.0** (GitHub repo licence), 906 stars at access, actively pushed 2026-12-24. It publishes CVE JSON 5.x records with an ADP container adding SSVC decision points (`Exploitation`, `Automatable`, `Technical Impact`), KEV block (`dateAdded`, reference), CWE/CVSS where available. Results are also pushed into the CVE corpus via CISA's CVE Authorized Data Publisher status; consumers need not track the repo if already consuming live CVE data.
- **FACT:** BOD 26-04 implementation guidance states CISA provides Vulnrichment data for KEV-listed CVEs (Automatable, Technical Impact), and mentions CISA no longer adds CPE strings after 2024-12-10.
- **INFERENCE:** CC0-licensed and directly relevant to explaining BOD 26-04 Automatable/Technical Impact, but the repo is per-CVE files across all years (not a small bundle). **MVP: skip bundle; optionally link to Vulnrichment/CVE record from KEV detail.** Could be a future peer action if we want SSVC enrichment; not required for current KEV flags/due dates.

### 2.4 OSV.dev

- **FACT:** `https://osv.dev/` aggregates OSV-format advisories; API `https://api.osv.dev/v1/query` (POST) and `https://api.osv.dev/v1/vulns/{id}`; CORS allows arbitrary origins for POST/OPTIONS (observed 2026-12-25). `google/osv.dev` repo is Apache-2.0; `google/osv-scanner` Apache-2.0.
- **FACT:** OSV data sources have **different licences** per `https://google.github.io/osv.dev/data/`: GitHub Advisory Database CC-BY-4.0; PyPI CC-BY-4.0; Go CC-BY-4.0; RustSec CC0-1.0; Drupal MIT; GSD CC0-1.0; OSS-Fuzz CC-BY-4.0; Ubuntu CC-BY-SA-4.0; Chainguard CC-BY-NC-ND 4.0/commercial; etc. Full database download at `gs://osv-vulnerabilities/all.zip` (large).
- **INFERENCE:** Do not bundle OSV data wholesale under MIT (mixed licences, size). For an MVP, KEV is the public threat join; OSV could be a later optional peer lookup or external link per CVE/package. If adding OSV data later, restrict to CC-BY-4.0/CC0 sources and record attribution per source.

### 2.5 GitHub Advisory Database

- **FACT:** `https://github.com/github/advisory-database` is **CC-BY-4.0**, stored as OSV-format files, sourced from GitHub advisories, NVD, npm, FriendsOfPHP, Go, PyPA, RubySec, RustSec, community. Huge (122k+ commits).
- **INFERENCE:** Licence permits redistribution with attribution, but size/format not suited to a small static peer bundle. **MVP: skip bundle.** If used, cite "GitHub Advisory Database (CC BY 4.0)" and keep attribution.

### 2.6 Exploit-DB

- **FACT:** `https://www.exploit-db.com/` footer: "© OffSec Services Limited ... 2026. All rights reserved." Terms linked at `/terms`. It links a GitLab repo (`gitlab.com/exploit-database/exploitdb`) but its repository licence was not fetched; site terms are not an open redistribution licence.
- **INFERENCE:** Avoid bundling; not needed for MVP. A link to an Exploit-DB entry from a KEV detail is possible but must be treated as third-party content; do not copy PoC/exploit text into our repo.

---

## 3. Compliance control references — copyright and redistribution reality

### 3.1 ISO/IEC 27001:2022 Annex A

- **FACT (fetch limitation):** `https://www.iso.org/standard/27001` and `https://www.iso.org/copyright.html` returned **HTTP 403** (Cloudflare bot challenge) through both direct fetch and a text proxy; ISO's exact current copyright wording could not be verified directly.
- **FACT (secondary):** ISO/IEC 27001:2022 Annex A is the 93-control catalogue across organizational, people, physical, and technological themes. Public summaries consistently identify **A.5.18 "Access rights"**, **A.8.2 "Privileged access rights"**, and **A.8.8 "Management of technical vulnerabilities"**. (Verified via public control guides, e.g. `https://truvocyber.com/` and `https://iso27001.com/` search snippets on 2026-12-25; do not rely on those as authoritative for audit wording.)
- **FACT/INFERENCE on copyright:** ISO standards are sold/licensed; the standard text, control descriptions, implementation guidance, and full clause/Annex A tables are protected. Generally, control **numbers and short titles** are factual identifiers/short phrases and low-risk to reference nominatively; however, **bulk extraction of all 93 control titles/descriptions** could raise database/compilation-right concerns. Use only the handful we map (5.18, 8.2, 8.8) plus our own-words mapping rationale, link to `https://www.iso.org/standard/27001`, and add a non-affiliation/non-endorsement disclaimer. Do **not** reproduce ISO control descriptions, purpose statements, or implementation guidance. **Not legal advice; verify with counsel if distributing more than a few references.**
- **Recommended line:** "ISO/IEC 27001:2022 is a copyrighted standard published by ISO. DataLoom references control numbers and short titles for mapping only and reproduces no standard text. DataLoom is not affiliated with or endorsed by ISO. Obtain the standard from ISO or your national standards body."

### 3.2 PCI DSS v4.0.1 (PCI SSC)

- **FACT:** PCI SSC Document Library (`https://www.pcisecuritystandards.org/document_library/`) features **PCI DSS v4.0.1** with PDF link `https://docs-prv.pcisecuritystandards.org/PCI%20DSS/Standard/PCI-DSS-v4_0_1.pdf` (PDF returned HTTP 403 to automated fetch; document page and terms fetched successfully).
- **FACT — Terms and Conditions** (`https://www.pcisecuritystandards.org/terms_and_conditions/`, last updated 2020-08-12): "You may view, download and print any materials and information owned and made available by the Council ... **solely for your own personal, non-commercial, review, study and informational purposes**. Except for the limited rights expressly granted herein ... **you may not publish, distribute, copy, assign, license, sublicense, transfer, sell, prepare derivative works of, or use for any non-personal purpose, any Content**; and all right, title and interest in and to the Services and all Content is hereby reserved." Footer: "Copyright © 2006–2026 PCI Security Standards Council, LLC. All rights reserved."
- **FACT (secondary, official PDF text unverified):** Requirement **7.2.4** is the periodic review of all user accounts and related access privileges (including third-party/vendor accounts) **at least once every six months**, with inappropriate access removed and management acknowledgment/approval of remaining access. Verified via public summaries (`withpci.com`, `pcicompliancehub.com`, search snippets 2026-12-25); exact official wording cannot be quoted because the PDF was inaccessible. Requirement 7 lives in "Restrict Access to System Components and Cardholder Data by Business Need to Know."
- **Rule for DataLoom:** Do **not** copy PCI DSS requirement text or any excerpt/derivative table; write our own paraphrase ("semi-annual user-access review, including third-party/vendor accounts, with inappropriate access addressed and management acknowledgement") and cite "PCI DSS v4.0.1, Requirement 7.2.4, PCI Security Standards Council" with link to the Document Library. Do not use PCI SSC logos or imply endorsement. Requirement numbers + our own short labels are safe reference identifiers; avoid verbatim requirement titles if unsure.

### 3.3 SOC 2 Trust Services Criteria (AICPA)

- **FACT:** AICPA SOC 2 page (`https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2`, accessed 2026-12-25) lists SOC 2 reporting guide as paid e-book **$100–$125**; AICPA site terms/footer reserve rights (all rights reserved / terms & conditions). TSC criteria are not published under an open licence.
- **FACT:** Page notes **"AICPA Exposure Drafts: Proposed 2027 SOC 2® Trust Services Criteria and Description Criteria"** dated **2026-11-16** (724.1 KB) — monitor for changes; do not hardcode "current TSC" claims.
- **Rule for DataLoom:** Refer to SOC 2 Trust Services Categories (Security, Availability, Processing Integrity, Confidentiality, Privacy) and describe our mapping in our own words; do not reproduce criteria, points of focus, or AICPA text. Any specific criterion IDs (e.g., CC-series) are illustrative references only — verify against a licensed copy and label `mappingNote: illustrative; verify against licensed TSC`. Link to AICPA page. Do not claim SOC 2 certification or AICPA affiliation.

### 3.4 NIST (public domain in US) — open scaffolding

- **FACT — NIST licence page** (`https://www.nist.gov/director/copyright-fair-use-and-licensing-statements-srd-data-and-software`, updated 2026-11-05):
  - NIST employee data/works not covered by Standard Reference Data Act are generally not subject to US copyright (17 U.S.C. §105); may be subject to foreign copyright.
  - NIST grants a non-exclusive, irrevocable, unconditional, royalty-free right to print, publish, prepare derivative works and distribute NIST data worldwide; modified works should carry a notice of changes; acknowledge NIST as source; provide the "AS IS" disclaimer.
  - Technical Series publications (e.g., NIST SPs) authored by NIST employees are not protected in the US; public granted non-exclusive, perpetual, paid-up, royalty-free worldwide right to reprint/derive with attribution.
- **FACT:** BOD 26-04 guidance links NIST SP 800-53 Rev 5, NIST SP 800-61 Rev 3, NIST SP 800-86, NIST SP 800-40 Rev 4, NIST CSF 2.0 (`https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf`).
- **INFERENCE:** NIST SP 800-53 Rev 5 and NIST CSF 2.0 are the cleanest open scaffolding for `controls.json`; include a few illustrative NIST refs (e.g., AC-2 account management, AC-6 least privilege, RA-5 vulnerability monitoring/scanning, SI-2 flaw remediation) with own-words summaries and NIST attribution/notice. Verify exact titles/IDs against the NIST publication before shipping; do not copy large NIST excerpts if a link suffices. NIST SP 800-171 is likewise a US Gov work (not fetched directly; same licence logic).

### 3.5 CIS Controls v8.1

- **FACT:** `https://www.cisecurity.org/controls/v8-1` and `https://www.cisecurity.org/controls/cis-controls-list` describe 18 controls; v8.1 includes Govern function alignment to NIST CSF 2.0. Controls 5 (Account Management), 6 (Access Control Management), and 7 (Continuous Vulnerability Management) are relevant.
- **FACT — FAQ** (`https://www.cisecurity.org/controls/cis-controls-faq`): "Yes, the CIS Controls are free to use by anyone to improve their own cybersecurity. **If you are using the CIS Controls as a vendor or consultant, or provide services in a related cybersecurity field, enroll in CIS SecureSuite Product Vendor or Consulting Membership or become an authorized Supporter to use the Controls in tools or services that benefit your customers.**" Download requires sign-in; GitHub OSCAL repo `CISecurity/CISControls_OSCAL` reports `NOASSERTION` and no LICENSE file at the path checked.
- **INFERENCE:** **Do not bundle CIS Controls text in an MIT repo** and do not use them in the product/tool without reviewing CIS membership terms; link only if needed. Use NIST instead as open scaffolding. This is a notable licensing trap.

### 3.6 ISO 27017 / ISO 27018

- **FACT (fetch limitation):** ISO site returned 403; direct text not verified. **FACT (general):** ISO 27017 (cloud security controls) and ISO 27018 (PII protection in public clouds) are ISO copyrighted standards under ISO licensing. **INFERENCE:** Same rule as ISO 27001 — reference numbers/titles only if needed, no text; skip for MVP because our presets map to 27001/PCI/SOC 2.

### 3.7 Philippine NPC Circular 2022-01 (administrative fines)

- **FACT:** Official PDF: `https://privacy.gov.ph/wp-content/uploads/2022/08/NPC-CIRCULAR-NO.-2022-01-GUIDELINES-ON-ADMINISTRATIVE-FINES-dated-08-AUGUST-2022-w-SGD.pdf` — titled "NPC Circular No. 2022-01", dated **08 August 2022**, subject "Guidelines on Administrative Fines", 5 pages; fetched in full via `r.jina.ai` (direct `privacy.gov.ph` returns 403 Cloudflare).
- **FACT — fine tiers from the circular (exact figures):**
  - **Grave Infractions:** **0.5% to 3%** of the annual gross income of the immediately preceding year when the infraction occurred. Applies to each infraction of general privacy principles (DPA §11) or data-subject rights (§16) where affected data subjects **exceed 1,000 (1,001 or more)**, or **any repetition** of the same infraction (regardless of prior classification).
  - **Major Infractions:** **0.25% to 2%** of prior-year annual gross income. Applies to §11/§16 infractions with **1–1,000** affected data subjects; failure to implement reasonable security measures under §20(a),(b),(c),(e); failure to ensure third-party security measures under §20(c)/(d); failure to notify Commission and data subjects of a breach under §20(f) (unless punishable under §30).
  - **Other Infractions:** **PHP 50,000 to PHP 200,000** for failure to register/update true identity or contact details, data processing system, or automated decision-making info (§7(a), §16, §24); **not exceeding PHP 50,000** for failure to comply with an NPC Order/Resolution/Decision (§7), in addition to the original fine.
  - **Cap:** total imposable fine for a **single act**, whether single or multiple infractions, **shall not exceed PHP 5,000,000**.
  - Section 3 factors: negligence vs intent, damage, nature/duration, prior measures, previous infractions, data categories, discovery/self-reporting, mitigation, other aggravating/mitigating circumstances.
  - Effectivity: 15 days after publication in a newspaper of general circulation; secondary sources (Global Compliance News search snippet) say published 2022-08-19 and effective 2022-08-27 — **UNVERIFIED** exact publication/effectivity date on official fetched PDF (the PDF itself does not give the publication date).
- **Licensing:** **FACT — RA 8293 (IP Code of the Philippines) §176.1** (verified at `https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html`): "No copyright shall subsist in any work of the Government of the Philippines. However, prior approval of the government agency or office wherein the work is created shall be necessary for exploitation of such work for profit... **No prior approval or conditions shall be required for the use of any purpose of statutes, rules and regulations**..." **INFERENCE:** The circular is a government issuance/regulation; reproducing the factual fine tiers with attribution is permissible without prior approval. Still don't imply NPC endorsement; keep citation and link.
- **Recommended entry in `controls.json`:** id `ph-npc-circular-2022-01`, jurisdiction `PH`, authority `National Privacy Commission`, instrument `NPC Circular No. 2022-01`, date `2022-08-08`, URL above, tiers with class/fine/conditions, cap `PHP 5,000,000 per single act`, note "administrative fines for DPA infringements; not specific to access review" (important: it is a general privacy penalty schedule, not a UAR control).

---

## 4. Recommended minimal bundle and attribution lines

### 4.1 Bundle contents

```
intel-peer/data/
├── cisa-kev.json          # raw CISA JSON, byte-identical, ~2.01 MB (CC0-1.0)
├── cisa-kev.meta.json     # snapshot metadata (source, retrievedAt, sha256, count, version, schema hash, licence)
├── controls.json          # minimal curated mapping + NPC fine tiers
└── controls.meta.json     # optional if not embedding snapshot block in controls.json
```

**Recommended control set in `controls.json` (keep it to ~10–15 entries):**
- ISO 27001:2022: A.5.18 Access rights → UAR preset (all four finding types); A.8.2 Privileged access rights → privileged-account findings; A.8.8 Management of technical vulnerabilities → CVE/KEV preset.
- PCI DSS v4.0.1: Req 7.2.4 (our own-words: semi-annual review of user accounts/access privileges incl. third-party/vendor; management acknowledgement) → UAR preset; optionally Req 8.x authentication/MFA and Req 11 vulnerability scanning as context, paraphrased only.
- SOC 2: own-words access review / logical access mapping (no AICPA text; illustrative criterion refs only) → UAR preset; vulnerability detection/remediation → CVE preset.
- NIST: illustrative open references (AC-2, AC-6, RA-5, SI-2; CSF 2.0 functions) — own-words; public-domain scaffolding.
- PH NPC 2022-01: penalty schedule only (`penaltySchedules[]`), not a control mapping.

### 4.2 Exact attribution/licence lines to include

In `controls.json` `sources[]` and a `NOTICE`/README section:

- **CISA KEV:** "Source: CISA Known Exploited Vulnerabilities Catalog, catalogVersion <version>, released <date>, retrieved <UTC date> from https://www.cisa.gov/known-exploited-vulnerabilities-catalog. Distributed under CC0 1.0 Universal (https://www.cisa.gov/sites/default/files/licenses/kev/license.txt). No CISA/DHS logo or endorsement; third-party links in notes remain under their own terms."
- **ISO/IEC 27001:2022:** "ISO/IEC 27001:2022 is a copyrighted standard published by ISO (https://www.iso.org/standard/27001). Control numbers and short titles are referenced nominatively for mapping; no ISO standard text is reproduced. DataLoom is not affiliated with or endorsed by ISO."
- **PCI DSS v4.0.1:** "PCI DSS v4.0.1 is published by the PCI Security Standards Council (https://www.pcisecuritystandards.org/document_library/). Requirement references are paraphrased in our own words; no PCI SSC text is reproduced. DataLoom is not affiliated with or endorsed by PCI SSC."
- **SOC 2:** "SOC 2® is a service of AICPA & CIMA (https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2). References are own-words mapping only; no AICPA Trust Services Criteria text is reproduced. DataLoom is not affiliated with or endorsed by AICPA."
- **NIST:** "Contains references to NIST publications. NIST-developed works are generally not subject to copyright protection in the United States (17 U.S.C. §105) and may be subject to foreign copyright; provided 'AS IS' without warranty. See https://www.nist.gov/director/copyright-fair-use-and-licensing-statements-srd-data-and-software."
- **NPC:** "Penalty tiers sourced from National Privacy Commission (Philippines), NPC Circular No. 2022-01 (8 August 2022), <URL>, accessed 2026-12-25. Government issuance; no NPC endorsement implied. Not legal advice."

### 4.3 Must paraphrase / link / omit

| Item | Treatment |
|---|---|
| ISO 27001 control descriptions/guidance, full Annex A table | **Omit**; numbers + short titles + own mapping only |
| PCI DSS requirement text, testing procedures, guidance, customised approach text | **Omit**; own paraphrase + requirement number + link |
| SOC 2 TSC criteria, points of focus, description criteria | **Omit**; categories in own words + illustrative refs + link |
| CIS Controls v8.1 safeguard descriptions | **Omit**; link only (CIS tool/vendor terms) |
| ISO 27017/27018 text | **Omit**; skip for MVP |
| NPC Circular full text | Fine to use facts/figures; paraphrase tiers; cite + link |
| NIST SP excerpts | Prefer link + own-words summary; include NIST attribution/notice if copying substantive portions |
| Third-party links inside KEV `notes` | Keep as data; third-party terms apply; don't mirror content |
| NVD/EPSS/Vulnrichment/OSV/GHSA/Exploit-DB | Do not bundle; optional remote lookup/link; EPSS/OSV need attribution/licence checks |

---

## 5. Recommended schemas and snapshot scheme (research recommendation only — no code)

### 5.1 `data/cisa-kev.json` — preferred: preserve raw upstream file

Keep `cisa-kev.json` byte-identical to CISA's JSON (the schema is already minimal and schema-validated). Validate on build:

```
root: { catalogVersion: string, dateReleased: date-time, count: integer, vulnerabilities: array }
vulnerabilities[]:
  required: cveID, vendorProject, product, vulnerabilityName, dateAdded, shortDescription, requiredAction, dueDate
  optional/observed: knownRansomwareCampaignUse ("Known"|"Unknown"), forensicTriage ("Yes"|"No"), notes (string), cwes (array<string CWE-NNNN>)
invariants: count === vulnerabilities.length; cveID unique; cveID matches ^CVE-\d{4}-\d{4,19}$; dateAdded/dueDate are YYYY-MM-DD
```

**Recommended sidecar `data/cisa-kev.meta.json`:**
```json
{
  "schemaVersion": "1.0",
  "snapshotId": "kev-2026.12.23-a3f9e35384b4",
  "sourceUrl": "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
  "catalogPageUrl": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
  "retrievedAt": "2026-12-25T00:00:00Z",
  "httpLastModified": "Wed, 23 Dec 2026 17:48:04 GMT",
  "httpEtag": "\"1eb564-66350b15a7588\"",
  "catalogVersion": "2026.12.23",
  "dateReleased": "2026-12-23T17:48:01.4745Z",
  "count": 1867,
  "bytes": 2012516,
  "sha256": "a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b",
  "schemaUrl": "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities_schema.json",
  "schemaSha256": "0d5865c98694c5bfba2c78a26caf814f406b3fce8bfb81bef79e99c7f288b0e7",
  "licence": "CC0-1.0",
  "licenceUrl": "https://www.cisa.gov/sites/default/files/licenses/kev/license.txt",
  "attribution": "Source: CISA KEV Catalog, catalogVersion 2026.12.23; retrieved 2026-12-25; CC0 1.0; not endorsed by CISA/DHS."
}
```

If a single-file contract is required, wrap without altering the nested catalog:
```json
{ "snapshot": { /* same meta fields as above */ }, "catalog": { /* raw CISA root object */ } }
```
Prefer the sidecar: raw bytes stay byte-identical to CISA's file, so SHA-256 of `cisa-kev.json` is directly reproducible from CISA; a wrapper changes the hash and requires hashing the nested canonical `catalog`.

**Peer read-action return shape (suggested):** array of
```json
{ "cveID": "CVE-2026-156442", "inKev": true, "dateAdded": "2026-12-23", "dueDate": "2026-12-26", "forensicTriage": "Yes", "knownRansomwareCampaignUse": "Unknown", "vendorProject": "Quantum", "product": "CatDV", "vulnerabilityName": "...", "cwes": ["CWE-89"], "snapshotId": "kev-2026.12.23-a3f9e35384b4" }
```
Include `inKev: false` rows for queried CVEs not found, so the desk can show "not in KEV (not proof of safety)". Keep descriptions out of the returned payload if not needed; if shown, treat as untrusted text (prompt-injection risk per Prompt 4).

### 5.2 `data/controls.json` — minimal schema

```json
{
  "schemaVersion": "1.0",
  "snapshot": {
    "id": "controls-2026-12-25-<first12(sha256 of controls.json)>",
    "generatedAt": "2026-12-25T00:00:00Z",
    "sources": [
      {
        "id": "iso-27001-2022",
        "name": "ISO/IEC 27001:2022 Annex A",
        "url": "https://www.iso.org/standard/27001",
        "accessed": "2026-12-25",
        "licence": "Proprietary ISO standard; numbers and short titles referenced nominatively only; no text reproduced.",
        "attribution": "ISO/IEC 27001:2022 © ISO. Not affiliated with or endorsed by ISO."
      }
    ]
  },
  "controls": [
    {
      "id": "iso27001-2022-a5.18",
      "framework": "ISO/IEC 27001:2022",
      "controlRef": "A.5.18",
      "title": "Access rights",
      "mappingSummary": "Own words: review user access periodically against role and employment status; remove or restrict inappropriate access.",
      "presets": ["UAR"],
      "findingTypes": ["orphaned_terminated_account", "unapproved_privileged_account", "dormant_gt_90d", "self_review_conflict"],
      "sourceId": "iso-27001-2022",
      "sourceUrl": "https://www.iso.org/standard/27001",
      "licenceNote": "Control number and short title referenced; standard text not reproduced."
    }
  ],
  "penaltySchedules": [
    {
      "id": "ph-npc-circular-2022-01",
      "jurisdiction": "PH",
      "authority": "National Privacy Commission",
      "instrument": "NPC Circular No. 2022-01",
      "issued": "2022-08-08",
      "url": "https://privacy.gov.ph/wp-content/uploads/2022/08/NPC-CIRCULAR-NO.-2022-01-GUIDELINES-ON-ADMINISTRATIVE-FINES-dated-08-AUGUST-2022-w-SGD.pdf",
      "accessed": "2026-12-25",
      "tiers": [
        {"class": "Grave", "fine": "0.5%–3% of prior-year annual gross income", "conditions": ["§11/§16 infraction with >1,000 data subjects", "any repetition"]},
        {"class": "Major", "fine": "0.25%–2% of prior-year annual gross income", "conditions": ["§11/§16 infraction with 1–1,000 data subjects", "§20 security/third-party/breach-notification failures"]},
        {"class": "Other", "fine": "PHP 50,000–200,000 (registration/update failures); ≤ PHP 50,000 (failure to comply with NPC order)", "conditions": ["as specified in Circular §2"]}
      ],
      "cap": "PHP 5,000,000 per single act",
      "licenseNote": "Government issuance; RA 8293 §176.1; attribution required for good practice; not legal advice."
    }
  ],
  "disclaimer": "Reference mapping only — not legal advice, not a certification, and not a substitute for licensed standards. Verify against the official standards and consult counsel before relying on compliance claims."
}
```

**Field rules:**
- `title`: for ISO we may reference short titles; for PCI/SOC 2 prefer `titleOwnWords` and omit verbatim titles if uncertain. Avoid `description` fields copied from standards.
- `mappingSummary`: always original prose written for DataLoom; no copy/paste from standards.
- `findingTypes`: tie directly to deterministic preset SQL outputs (`orphaned_terminated_account`, `unapproved_privileged_account`, `dormant_gt_90d`, `self_review_conflict`, `kev_listed`, `kev_due_soon`, etc.).
- `penaltySchedules` is optional for UAR/CVE UI; if included, show clearly as "PH privacy administrative fine reference", not a technical control.

### 5.3 Snapshot/versioning scheme (for Audit Receipt)

**FACT:** KEV root already has `catalogVersion` and `dateReleased`; no official immutable archive URL verified. **INFERENCE:** Adopt this reproducible scheme for both files:

1. **Fetch** raw bytes over HTTPS; record UTC retrieval timestamp, URL, HTTP status, `Last-Modified`, `ETag`.
2. **Hash** raw bytes with SHA-256; record byte size and record count (`count == len(vulnerabilities)` for KEV; `controls.length` for controls).
3. **ID** snapshot: KEV `kev-<catalogVersion>-<sha256[0:12]>`; controls `controls-<YYYY-MM-DD>-<sha256[0:12]>`.
4. **Pin** metadata sidecar (`*.meta.json`) and include its snapshot ID + SHA-256 + retrieval date + source URL + catalogue version in the Audit Receipt (Markdown/CSV/JSON). For controls, record source access dates and the licence note strings.
5. **Verify** at build/CI: re-hash files against meta; fail closed on mismatch; ensure `count` matches; ensure no standard text fields exist in `controls.json` (lint for long copied sentences/forbidden strings).
6. **Audit Receipt wording:** e.g. "Enriched against pinned CISA KEV snapshot `kev-2026.12.23-a3f9e35384b4` (catalogVersion 2026.12.23, 1,867 records, SHA-256 a3f9e353…ca4b, retrieved 2026-12-25) and controls snapshot `controls-2026-12-25-<hash>`. Live KEV/CISA may have changed since retrieval; snapshot hash proves the exact peer data used."

### 5.4 Synthetic CSV schemas (research recommendation only — no code/data files created here)

Keep synthetic data obviously fictional: `.invalid` / `example.com` emails, RFC 5737 documentation IPs (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`), fake hostnames (`web-01.demo.invalid`), synthetic names/IDs; use a mix of public historical CVEs (e.g., CVE-2021-44228) and clearly synthetic CVE IDs (`CVE-2099-90001` etc.) or a documented fictional CVE block so joins against real KEV intentionally return some hits and some misses. Target demo 1k–5k rows; scale fixtures to 100k/500k separately.

**`desk/data/synthetic/hris_roster.csv`**
| Column | Type | Example | Notes |
|---|---|---|---|
| `employee_id` | string (PK) | `E-10042` | Stable join key |
| `full_name` | string | `Alex Demo` | Synthetic only |
| `email` | string | `alex.demo@example.invalid` | Never real PII |
| `department` | string | `Platform Engineering` | |
| `title` | string | `Site Reliability Engineer` | |
| `status` | enum | `active` / `terminated` / `leave` | Drives orphan checks |
| `hire_date` | date | `2023-04-17` | ISO 8601 |
| `termination_date` | date/null | `2026-09-30` | Null if active |
| `manager_id` | string/null | `E-10001` | For self/manager review checks |
| `is_contractor` | boolean | `false` | Optional scope filter |
| `location` | string | `Manila, PH` | Optional |

**`desk/data/synthetic/iam_entitlements.csv`**
| Column | Type | Example | Notes |
|---|---|---|---|
| `account_id` | string (PK) | `AWS-9912` | Account/permission-set ID |
| `employee_id` | string/null | `E-10042` | Null → service/unowned account |
| `email` | string | `alex.demo@example.invalid` | Match HRIS email |
| `system` | string | `aws` / `github` / `okta` / `slack` | SaaS/IdP/cloud |
| `role` | string | `AdministratorAccess` | |
| `privilege_level` | enum | `admin` / `privileged` / `standard` / `read` | |
| `is_privileged` | boolean | `true` | Redundant but explicit for SQL |
| `assigned_at` | date | `2024-01-15` | |
| `last_login_at` | timestamp/null | `2026-06-02T08:12:00Z` | Null/old → dormant |
| `mfa_enabled` | boolean | `false` | Optional flag |
| `account_status` | enum | `active` / `disabled` | Active + terminated HRIS → orphan |
| `requested_by` | string/null | `E-10001` | Optional approval evidence |

**`desk/data/synthetic/trivy_scan.csv`**
| Column | Type | Example | Notes |
|---|---|---|---|
| `scan_id` | string | `SCAN-2026-12-20-01` | Batch identifier |
| `host` | string | `web-01.demo.invalid` | Synthetic hostname |
| `internal_ip` | string | `192.0.2.15` | RFC 5737 doc range only |
| `package` | string | `log4j-core` | |
| `package_version` | string | `2.14.1` | |
| `cve_id` | string | `CVE-2021-44228` | Validates KEV join; also include misses |
| `severity` | enum | `CRITICAL` / `HIGH` / `MEDIUM` / `LOW` | Scanner-reported; not KEV severity |
| `fixed_version` | string/null | `2.17.1` | |
| `target` | string | `/app/lib/log4j-core.jar` | |
| `scanner` | string | `trivy` | Provenance |
| `detected_at` | timestamp | `2026-12-20T03:15:00Z` | |

**Derived findings (deterministic rules, for schema alignment only):**
- `orphaned_terminated_account`: HRIS `status='terminated'` (or non-null `termination_date` before scan date) joined to active IAM entitlement.
- `unapproved_privileged_account`: `is_privileged=true` / `privilege_level IN ('admin','privileged')` with no approved request or terminated owner.
- `dormant_gt_90d`: active entitlement with `last_login_at < scan_date - 90 days` or null.
- `self_review_conflict`: reviewer/`requested_by`/manager equals account holder for privileged access.
- `kev_listed` / `kev_due_soon`: peer enrichment by `cve_id` against pinned KEV snapshot; show `dueDate`, `forensicTriage`, `knownRansomwareCampaignUse`.

---

## 6. Unverified items and fetch limitations

- **UNVERIFIED:** ISO official standard page and copyright page (403 Cloudflare); ISO 27001/27017/27018 exact copyright wording and Annex A titles not read from ISO directly. Secondary sources were used only for titles; verify against a licensed copy before publishing compliance mapping.
- **UNVERIFIED:** PCI DSS v4.0.1 PDF text (403 on `docs-prv.pcisecuritystandards.org`); Requirement 7.2.4 summary comes from public secondary summaries and PCI SSC page listing. Do not quote official requirement text; verify against the PDF manually if exact wording is needed.
- **UNVERIFIED:** NVD terms-of-use/data-feed page text (client-rendered shell); NVD API rate-limit numbers; NVD licence is inferred from NIST policy, not read on NVD's own page.
- **UNVERIFIED:** EPSS formal licence terms beyond FAQ "free/attribution requested"; no LICENSE file in `empiricalsec/epss_scores` (GitHub API `license: null`). Treat redistribution of full EPSS files as requiring clarification.
- **UNVERIFIED:** CISA KEV official historical snapshot endpoint (none found; scheme is our own pinning proposal). Schema change history prior to 2026 was not retrieved; current schema/records verified.
- **UNVERIFIED:** Exploit-DB GitLab repository licence; site terms are all-rights-reserved, so avoid.
- **UNVERIFIED:** NPC Circular 2022-01 exact effectivity/publication date (secondary source says effective 2022-08-27; circular itself says 15 days after newspaper publication). Circular text and fine tiers verified from official PDF via `r.jina.ai`.
- **UNVERIFIED:** Exact BOD 26-04 Table 1 wording was read from CISA's published table image; text in the HTML references the same table. The `3 days` correction is based on that image.
- **ASSUMPTION:** Legal analysis that numbers/short titles + own mapping are low-risk under copyright is a reasoned position, not legal advice; have counsel review before launch if distributing compliance content.

---

## Sources (all accessed 2026-12-25 unless noted)

- CISA KEV catalog: https://www.cisa.gov/known-exploited-vulnerabilities-catalog ; JSON https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json ; CSV https://www.cisa.gov/sites/default/files/csv/known_exploited_vulnerabilities.csv ; Schema https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities_schema.json ; Licence https://www.cisa.gov/sites/default/files/licenses/kev/license.txt
- CISA "Reducing the Significant Risk of Known Exploited Vulnerabilities": https://www.cisa.gov/known-exploited-vulnerabilities-catalog/reducing-significant-risk-known-exploited-vulnerabilities
- CISA BOD 26-04: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk ; Implementation guidance (updated 2026-12-10): https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk ; Table 1 image: https://www.cisa.gov/sites/default/files/2026-06/BOD_26-04_Table_1_Remediation_Timelines_0.png
- CISA Vulnrichment: https://github.com/cisagov/vulnrichment
- FIRST EPSS: https://www.first.org/epss/ ; data https://www.first.org/epss/data ; FAQ https://www.first.org/epss/faq ; historical repo https://github.com/empiricalsec/epss_scores
- NVD API: https://services.nvd.nist.gov/rest/json/cves/2.0 ; NIST copyright/licensing: https://www.nist.gov/director/copyright-fair-use-and-licensing-statements-srd-data-and-software (updated 2026-11-05)
- OSV: https://osv.dev/ ; data sources/licences https://google.github.io/osv.dev/data/ ; repo https://github.com/google/osv.dev
- GitHub Advisory Database: https://github.com/github/advisory-database
- Exploit-DB: https://www.exploit-db.com/
- ISO/IEC 27001:2022: https://www.iso.org/standard/27001 (403 to automated fetch); ISO copyright: https://www.iso.org/copyright.html (403)
- PCI SSC Document Library: https://www.pcisecuritystandards.org/document_library/ ; Terms: https://www.pcisecuritystandards.org/terms_and_conditions/ ; PCI DSS v4.0.1 PDF link (403): https://docs-prv.pcisecuritystandards.org/PCI%20DSS/Standard/PCI-DSS-v4_0_1.pdf
- AICPA SOC 2: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2
- CIS Controls v8.1: https://www.cisecurity.org/controls/v8-1 ; list https://www.cisecurity.org/controls/cis-controls-list ; FAQ https://www.cisecurity.org/controls/cis-controls-faq ; OSCAL repo https://github.com/CISecurity/CISControls_OSCAL
- NPC Circular 2022-01 PDF: https://privacy.gov.ph/wp-content/uploads/2022/08/NPC-CIRCULAR-NO.-2022-01-GUIDELINES-ON-ADMINISTRATIVE-FINES-dated-08-AUGUST-2022-w-SGD.pdf (via r.jina.ai); RA 8293: https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html
- Secondary/control summaries consulted: https://truvocyber.com/ ; https://iso27001.com/ ; https://withpci.com/ ; https://pcicompliancehub.com/
