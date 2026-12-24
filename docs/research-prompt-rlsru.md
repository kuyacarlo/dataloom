# Google Deep Research prompt — RLSRU validation (DataLoom, Google wedge)

**Prepared:** 2026-12-25 (refreshed for the locked GRC / DevSecOps evidence-triage
wedge; supersedes the earlier CSV-workbench prompt)
**Standalone** (separate from `./research-prompts.md`)
**Save the report as:** `research/05-rlsru.md`
**Framework source:** `~/Downloads/Personal notes, open table..md` (Winning
Hackathon Manual: RLSRU matrix, Big 4/MBB check, First Principles 5 Whys, ICP
rules, problem sentence).

Paste everything in the ```text block below into Google Deep Research
(Gemini → Deep Research / Extended Thinking).

```text
You are a skeptical market and problem-validation researcher. Today is December 2026. Cite sources with URLs and dates (prefer 2023–2026: official statistics, consulting research, credible surveys, regulatory texts, peer-reviewed studies). Clearly separate FACT (sourced) from INFERENCE from ASSUMPTION, and flag anything you could not verify.

## The idea to validate

"DataLoom" (working name): an open-source (MIT), static, browser-local **Local-First Security, Compliance & Vulnerability Evidence Triage Workbench** for the Cognizant Open Agentic Web Challenge hackathon (~1-week solo build, hosted free on two Cloudflare Workers static origins). It runs DuckDB-WASM entirely in the visitor's browser over HRIS/IAM/vulnerability-scanner CSV exports:
1. Preset A — User Access Review (UAR): join hris_roster.csv (active/terminated dates) against iam_entitlements.csv (AWS/GitHub/SaaS roles) to flag orphaned terminated accounts, unapproved privileged accounts, dormant >90-day logins, and IT self-review conflicts. Maps to ISO 27001:2022 Annex A 5.18, SOC 2, PCI DSS v4.0.1 Req 7.2.4.
2. Preset B — Vulnerability/SBOM triage: Trivy/scanner CSV (host, internal_ip, package, cve_id, severity) deduped locally, isolating public cve_id strings.
3. Split-execution Open Agentic Web bridge to a second public static origin ("intel peer") serving the CISA KEV catalog and a structured compliance-control reference (ISO 27001:2022 Annex A 5.18/8.2, PCI DSS v4.0.1 7.2.4, PH NPC Circular 2022-01 fine tiers). A consent card shows the exact outbound payload (only CVE IDs/control codes; zero emails, hostnames, internal IPs or raw rows) before the peer call.
4. Optional BYOK assistant with a schema-only guardrail (column names, types, anonymized aggregate counts only — never raw rows) and an Outbound Payload Inspector (0 bytes sent in zero-key mode).
5. HITL Decision Ledger (RETAIN / REVOKE / REMEDIATE / ACCEPT_RISK + rationale and reviewer identity) and a tamper-evident Audit Receipt (Markdown + CSV + JSON) with SHA-256 hashes of raw inputs, executed SQL, peer snapshot version, decisions, timestamps. Zero-Key Judge Demo Mode on synthetic datasets.

Draft problem statement to validate or falsify (must be re-written in plain words in your final answer):
"Compliance, security, and platform teams at lean organizations must repeatedly reconcile sensitive access, asset, and vulnerability CSV exports against changing public regulatory and threat registries, yet cannot paste those files into public AI tools without triggering shadow-AI leakage exposure and cannot justify $10,000–$25,000/year GRC platforms."

ICP-specific draft: "We solve slow, error-prone User Access Reviews (ISO 27001 Annex A 5.18 / SOC 2 / PCI DSS v4.0.1 Req 7.2.4) and vulnerability-scan triage for the lone DevSecOps engineer, IT-compliance lead, or fractional vCISO at a 20–250-person SaaS, fintech, or IT-services firm who must reconcile raw HRIS, IdP, cloud IAM, and Trivy/scanner CSVs into an auditor-ready evidence pack without uploading employee PII, internal hostnames, or credentials to third-party servers or 30-day-logged LLM APIs."

Plain-language draft: "We let security and compliance leads cross-check sensitive staff-access and vulnerability spreadsheets locally in their browser—pulling live public threat and compliance rules over the Open Agentic Web without ever uploading a private row—and export a tamper-evident audit report in minutes."

## Your job

Validate the PROBLEM (not the build, not the hackathon fit). Do not assume it is real — actively try to falsify it and report disconfirming evidence first where it exists. Use the steps below, in this order.

### 1. RLSRU matrix (from a Winning Hackathon Manual)

State all five criteria as a matrix and fill each with evidence, a 1–5 score, a confidence level, and what evidence would falsify your score:

- **Real** — exists in the real world and can be experienced (not just a hypothetical). Who experiences it, where, how often?
- **Large** — many people experience it; how often? Give market-size evidence.
- **Significant** — even if the economy goes down, this would still matter. Is this a must-have or a nice-to-have? Consider regulatory mandates (ISO 27001, SOC 2, PCI DSS v4.0.1, CISA KEV directives) and budget already spent on GRC/audit work.
- **Relevant** — how relevant is this problem to the target ICP (lean DevSecOps / GRC / fractional vCISO at 20–250-person software/SaaS/fintech/healthtech/IT-services firms) and to the builder's context (solo builder in the Philippines / Metro Manila–Cebu tech hubs, DevSecOps/data-engineering/agent-harness background)?
- **Urgent** — what happens if it remains unsolved in 5–10 years? Look for serious or irreversible consequences (breaches via known-exploited CVEs, audit failures, mis-provisioned access for terminated staff, regulatory fines, shadow-AI leakage).

End section 1 with an overall RLSRU verdict: PASS / WEAK / FAIL on each criterion and the weakest link.

### 2. Check the Big 4 and MBB consulting research

The Big 4 (Deloitte, PwC, EY, KPMG) and MBB (McKinsey & Company, Boston Consulting Group, Bain & Company) spend heavily on research to find what the market needs. Search their published reports and surveys for evidence on this problem. Relevant topics to search (add others you find):
- cybersecurity spending pressure, security team understaffing/burnout, and lean-team tooling gaps;
- third-party/vulnerability risk management, CISA KEV and active-exploitation urgency;
- identity governance / access reviews and privileged access risks (orphaned or terminated accounts);
- shadow AI and unapproved tool use / sensitive data pasted into public AI tools (leak incidents, bans, policies);
- audit and compliance evidence collection burden (SOC 2, ISO 27001, PCI DSS), GRC platform pricing and spend;
- local-first / browser-edge compute trends and privacy-preserving analytics.

For each relevant report: title, firm, year, URL, the key statistic or claim, and whether it supports or contradicts the problem being Real/Large/Significant/Urgent. If you find no usable research on a sub-topic, say so plainly. Verify any specific figures you find (e.g. shadow-AI breach statistics, GRC prices, access-review frequency) against primary or reliable sources, and mark inflated or unverifiable claims.

### 3. First Principles — 5 Whys

Decompose the problem to first principles with 5 Whys (5–7 levels if needed; from the manual): "Find out what happens → Why it happens → Why #2 happens → …". Distinguish the observed symptom from the underlying cause; focus on the cause. Examples of the chain to test: Why do lean teams do access reviews and CVE triage in spreadsheets? → Why don't they use GRC platforms or scanner APIs? → Why isn't a CSV reconciliation workflow enough? → Why does splitting private rows from public registries matter? → Why does that matter for audit and breach risk?
Then state what a first-principles solution would look like and whether "browser-local DuckDB + split-execution OAW peer + deterministic audit receipt" addresses the cause or only the symptom.

### 4. Ideal Customer Profile (ICP) and who it is NOT

The manual says: don't cater to everyone — pick what they are NOT as much as what they are. Evaluate at least these candidate ICPs:
(a) solo/lean DevSecOps engineers, IT-Operations/Security leads, or GRC analysts at 20–250-person software/SaaS/fintech/healthtech/IT-services firms;
(b) fractional vCISOs and boutique ISO 27001 / SOC 2 / Pen-test auditors/consultancies or MSPs serving many small clients;
(c) analysts or operations staff at SMEs/NGOs without a security function (the previously considered PH NGO M&E segment — evaluate honestly, including PH-specific evidence);
(d) large BPO / enterprise security teams (evaluate as an explicit NO or low-priority).
For each: pain intensity, frequency of UAR/vulnerability triage (e.g. PCI DSS v4.0.1 review cadence, ISO certification cycles, KEV alerts), current workaround (Excel, Okta/Entra certifications, Vanta/Drata/Sprinto, Trivy/Grype + tickets, Microsoft Sentinel/Purview, manual scripts, public AI paste), willingness AND ability to pay, who actually holds the budget (buyer vs user), and reachable channels.
Recommend ONE primary ICP and write an explicit "who this is NOT for" list (consider micro-enterprises, Fortune 500 / large BPO floors with Purview DLP + VDI, small PH NGOs, non-technical generalists).
Then write the problem statement in this format, understandable by a 5-year-old: "We are solving [problem] for [whom]."

### 5. Alternatives and substitutes

What do people do today, what does it cost, and where does it fail? Compare Excel/Google Sheets UAR templates, Vanta/Drata/Sprinto/Secureframe/Hyperproof, Okta/Entra ID access certifications, ServiceNow / Workday identity governance modules, Trivy/Grype/Syft + Jira, DefectDojo/Dependency-Track, Snyk/GitHub Advanced Security/Dependabot, Tenable/Qualys/Rapid7 + KEV CSV, OpenVAS/OpenSCAP/Prowler/ScoutSuite/Steampipe, DevSecOps scripts, and ChatGPT/Claude uploads. Is "local-first / in-browser with zero upload" a want or a nice-to-have? Address the barbell risk (free CLI scripts vs $10k–$25k/yr GRC platforms) and validate whether "auditor-ready deterministic evidence packs for manual exports and lean teams" is a real middle gap. Check whether the Open Agentic Web list (https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md) already contains a direct equivalent (report the current row count and hits for compliance/ISO 27001/SOC 2/access review/vulnerability/SBOM/CVE/CSV/DuckDB; as of 2026-12-23 it was 273 rows with 0 hits for those GRC terms — verify).

### 6. Market sizing — TAM, SAM, SOM

Give sourced estimates with explicit assumptions (start from SOM as the manual suggests: who you can reach first). Build bottom-up from the number of 20–250-person software/SaaS/fintech/healthtech/IT-services firms and the number of DevSecOps/GRC roles or fractional vCISOs serving them, globally and in Metro Manila/Cebu tech hubs. Also give top-down sanity checks. Do NOT cite Philippine BPO/contact-center headcount (e.g. 1.89M) or total MSME count (e.g. 1.24M) as TAM — those are not the target segment. Flag where data does not exist.

### 7. Validation plan with humans

The manual says: "First of all, ask." Provide:
- 3–5 screening criteria and 8–12 interview questions for the recommended ICP covering: what they already do, what they need, what they would actually pay, and who the buyer is (screener candidate: DevSecOps/IT-security/GRC/vCISO at a 15–250-person software/fintech/SaaS/IT-services firm; ≥1 UAR or vulnerability triage in past 6 months; ≥2 raw CSV/JSON exports; not 100% API-covered);
- 3–5 concrete channels to recruit 5–10 interviews in Metro Manila/Cebu and online within one week (ISACA/ISC2 chapters, DevSecOps/cloud meetups, vCISO/fractional consultant communities, LinkedIn, MSP/auditor networks);
- what answer would kill the idea and what answer would confirm it (candidate kill: ≤2/10 would run real/redacted data, or ≥7/10 say Excel/CLI is adequate; candidate confirm: ≥6/10 spent ≥4h on manual CSV UAR/CVE triage, ≥4 would run a real/redacted export within 7 days, ≥2 would pay ≥$49/mo or $500+/yr).

### 8. Counter-evidence and final verdict

List the strongest arguments that this problem is NOT real/large/significant/relevant/urgent: low audit frequency (e.g. UAR twice a year), abundant free substitutes, GRC vendors bundling UAR into existing subscriptions, Okta/Entra certification features, browser-trust reluctance in security teams, small team willingness-to-pay, solo-builder distribution limits, and any evidence that the ICP does not exist at scale in reachable markets. What would change your mind? Finish with a clear **GO / NO-GO / PIVOT** recommendation, naming the weakest RLSRU link and the single most valuable next validation step.

## Output format

Markdown report with sections 1–8. Use tables for the RLSRU matrix, the Big 4/MBB scan, the ICP comparison, the alternatives matrix and TAM/SAM/SOM. Every factual claim gets a source URL and date. Keep inference and assumption visible. Be direct and skeptical — never pad to make the idea look good.
```
