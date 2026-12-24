> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d6012c93fffe6HNAaZns9mhCS0`
> - **Timestamp:** `2026-12-23T06:50:19.165+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from assistant message `msg_29ff220aa001yelh6T7v5G4D7c`, part 1.

---

# T2 — RA 10173 privacy-safe reporting workflow (research only; no files modified)

## 1. Problem statement
**We are solving** the risk that staff at small Philippine organizations expose people's personal data when they use AI or cloud tools to turn spreadsheet exports into reports **for** the accountable person (DPO / owner / records officer) at 10–249-staff NGOs, schools, clinics, and SME/BPO teams who must show the organization stayed within RA 10173.

## 2. RLSRU (disconfirming evidence first)

| Criterion | Disconfirming first | Supporting | Score (conf.) | Falsifier |
|---|---|---|---|---|
| **Real** | Only 14.9% of PH firms use AI at all; ~3% overall, concentrated in large urban ICT/BPO (FACT, PIDS via [Manila Standard, 12 Sep 2025](https://manilastandard.net/business/314641993/only-14-9-of-philippine-companies-use-ai-tools-pids-study.html)). Only 14% of workers globally use GenAI daily (FACT, [PwC, 12 Nov 2025](https://www.pwc.com/gx/en/news-room/press-releases/2025/pwc-2025-global-workforce-survey.html)). Most PH firms' reporting is still Excel, not AI. | 48–49% of employees admit uploading sensitive company info to public AI — highest where GenAI is banned (67%) (FACT, [KPMG/Univ. of Melbourne, May 2025](https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf)). DPA applies to AI processing (FACT, [NPC Advisory 2024-04, 19 Dec 2024](https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf)). | **4/5** (Med) | Interviews: nobody restricted an analysis because of personal data in the last 30 days. |
| **Large** | 90.66% of PH establishments are micro (FACT, [DTI 2024 MSME stats](https://www.dti.gov.ph/dti-knowledge-hub/dti-statistics), accessed 23 Dec 2026) — no budget/DPO capacity. Small+medium = 111,432 firms; AI-using small orgs are a thin slice (INFERENCE). | 1.9M IT-BPM jobs, $40B exports 2025 (FACT, [Daily Tribune, 1 Jan 2026](https://tribune.net.ph/2026/01/01/it-bpm-sector-posts-strong-growth-in-2025-eyes-nearly-2m-jobs)). Every processor must designate a DPO (FACT, [DPA IRR as amended](https://privacy.gov.ph/wp-content/uploads/2023/06/IRR_RA-10173-as-amended.pdf), accessed 23 Dec 2026) — the role exists everywhere. | **3/5** (Low) | Survey showing >20% of small orgs use cloud AI on personal-data CSVs monthly. |
| **Significant** | Mandatory NPC registration applies only to ≥250 employees or sensitive data of ≥1,000 individuals; below that, a sworn declaration suffices (FACT, [NPC Circular 2022-04, 22 Jun 2022](https://privacy.gov.ph/wp-content/uploads/2023/05/Circular-2022-04-2.pdf)) — most small orgs face little paperwork. Free substitutes exist (Excel, [Duck-UI](https://github.com/caioricciuti/duck-ui) schema-only + local model; [Presidio](https://github.com/microsoft/presidio) MIT PII masking, accessed 23 Dec 2026). Compliance is met by policy/training today (INFERENCE). | Admin fines 0.25%–2% of prior-year gross income for security/principles violations up to 1,000 data subjects, cap ₱5M (FACT, [NPC Circular 2022-01, 8 Aug 2022](https://privacy.gov.ph/wp-content/uploads/2022/08/NPC-CIRCULAR-NO.-2022-01-GUIDELINES-ON-ADMINISTRATIVE-FINES-dated-08-AUGUST-2022-w-SGD.pdf)); criminal fines ₱500k–₱4M + 1–6 yrs (FACT, [RA 10173 §25](https://privacy.gov.ph/data-privacy-act/)). Privacy engineering mandated across system life cycle (FACT title/date, [NPC Advisory 2025-02, Dec 2025](https://privacy.gov.ph/wp-content/uploads/2025/12/NPC_Advisory2025-02.pdf)). | **3/5** (Med-Low) | An org signing a paid pilot for masking/receipt after its DPO review. |
| **Relevant** | Low AI/skills base and ~1-in-5 awareness of AI among firms (FACT, PIDS, 12 Sep 2025); privacy is not the top felt AI harm — inaccuracy (~30%) is (FACT, [McKinsey State of AI, Nov 2025](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/november%202025/the-state-of-ai-2025-agents-innovation_cmyk-v1.pdf); local brief cites privacy 11%). | Law and regulator are PH-specific; NPC AI advisory directly governs this (FACT, 19 Dec 2024); reported incidents rose 183→345 (2019→2025), malicious 73→149 (FACT, NPC FOI data via [SchoolBreach](https://schoolbreach.org/learn/npc-incident-data-trends-2025), accessed 23 Dec 2026); 10+ agencies filed breach notifications incl. student files (FACT, [Philstar, 12 Nov 2026](https://www.philstar.com/headlines/2026/11/12/2569565/npc-confirms-data-breach-10-government-agencies)). | **4/5** (Med) | 5/10 local interviewees raise RA 10173 unprompted. |
| **Urgent** | No public case of an SME fined for CSV-to-AI upload; leading breach causes are malicious attacks/credential misuse and human error, not AI uploads (FACT, NPC FOI data). Enterprise AI with no-training terms is absorbing the risk (INFERENCE). | NPC enforcement machinery is active (Compliance and Monitoring Division evaluating the Nov 2026 filings, FACT, Philstar). | **2/5** (Med) — **weakest link** | NPC enforcement action or donor/client contract requiring local processing with no approved tool. |

**Verdict: PIVOT-variant.** Not a standalone must-have; strong as a compliance feature of the DataLoom reporting workbench. Weakest link: Urgent.

## 3. Research scan
- **KPMG/Univ. of Melbourne (May 2025)** — 48–49% upload sensitive data; bans don't stop it. Implication: demand cannot be assumed from concern.
- **McKinsey State of AI (Nov 2025)** — 51% saw ≥1 negative AI consequence; inaccuracy #1, privacy lower. Implication: lead with checkability, privacy as supporting.
- **PwC Hopes & Fears (12 Nov 2025)** — 14% daily GenAI use. Implication: shallow AI use limits the upload-risk addressable base.
- **PIDS (Sep 2025)** — 14.9% firm adoption, 90.8% computer access. Implication: digital-ready but AI-light; education/awareness gap.
- No Big 4/MBB report found specific to PH SME CSV/AI-privacy workflows. Caveat: BCG/Bain/Deloitte/EY figures in the prior brief not re-verified.

## 4. Five Whys (all steps INFERENCE unless marked)
Symptom: staff paste or upload a personal-data CSV into cloud AI or share it raw to produce a report. 1) Why? It's the fastest route without SQL/data staff. 2) Why not a local tool? Duck-UI/Presidio need technical setup (FACT that they exist); Excel is manual. 3) Why risk the upload? Benefit immediate; harm delayed/invisible. 4) Why no safe default? Small orgs lack DPO capacity and enterprise DLP budgets; DPO is a part-time add-on role (FACT: IRR requires designation; Circular 2022-04 allows Common DPO/COP). 5) Why isn't compliance in the workflow? RA 10173 is principles-based; controls sit in policies and notices, not at the moment of analysis.
**Root cause:** the analysis workflow has no privacy boundary and the accountable person has no cheap way to verify or evidence that rows didn't leave. **First-principles solution:** make the private path the fastest path — mask at ingest locally, show only schema to the model, run locally, emit a portable evidence receipt mapped to DPA security measures/Advisory 2024-04 transparency and data minimization.

## 5. ICP
**Is:** the accountable person at a 10–249-staff PH org (NGO M&E, private school/HEI registrar, clinic admin, SME, BPO team lead) who handles monthly CSV/XLSX exports with personal/sensitive data, has no IT/data team, cannot install software, and is the designated DPO or de facto compliance person.
**Is NOT:** micro/sari-sari (90.66% of firms); orgs with BI/Purview/DLP; developers (Presidio/DuckDB); public-data users; hospitals needing enterprise vendor agreements; anyone wanting a full GRC platform.
**Buyer vs user:** user = ops/M&E/admin staff; buyer = owner/executive director/school head who is often also the DPO; in BPO, client security clauses make the buyer the compliance lead.
**WTP/ability (ASSUMPTION):** low–medium; fear is high (₱500k–₱4M criminal, 0.25–2% administrative) but budget line unproven. Plausible ₱500–₱2,000/month; DPO-as-a-service demand proves they pay for expertise, not yet for tooling.
**Channels (one week):** Data Engineering Pilipinas/PythonPH; NPC Data Privacy Competency Program alumni via LinkedIn; NGO networks (PBSP-type, Bulacan/BetterBulakan contacts); campus registrars/student-org officers; IBPAP-member compliance officers on LinkedIn.
**Screening (all true):** 10–249-staff org or campus office; handles personal-data exports at least monthly; is DPO/accountable; has used or been blocked from cloud AI for that data; non-developer; can narrate a real recent instance.

## 6. Alternatives / substitutes
| Option | Cost | Local? | Strength | Where it fails |
|---|---|---|---|---|
| Excel/Power Query | owned | Yes | Ubiquitous | Manual, no masking/evidence |
| Google Sheets | free | No | Easy | Cloud copy; no receipt |
| Duck-UI | free OSS | Yes | Schema-only AI default, WebLLM offline (FACT) | Technical; no DPA receipt |
| Presidio | free MIT | Yes (needs Python) | Strong PII detect/anonymize (FACT) | Dev-only, no reporting workflow |
| MS Purview / Google DLP | paid | Varies | Enterprise controls | Admin-heavy, priced out of SMEs |
| ChatGPT/Claude/Gemini | low | No | Best answers | Upload exposure; logs unless ZDR |
| DPO-as-a-service/consultants | medium–high | n/a | Policy/documentation | No tooling at the moment of analysis |

Gap: no non-coder, zero-install workflow combining mask-at-ingest + schema-only model + PH-law receipt + peer-callable public data. Thin, but real (INFERENCE).

## 7. TAM–SAM–SOM (bottom-up; assumptions labeled)
- **SOM (first 6 months, ASSUMPTION):** 30–100 orgs trial from networks; 5–15 paying at ₱1,000/mo → ₱60k–₱180k/yr. **3 yrs:** 200–1,000 orgs → ₱2.4M–₱12M ARR.
- **SAM (ASSUMPTION):** 111,432 small+medium establishments (DTI 2024, FACT) × ~30% with recurring sensitive reporting ≈ 33k, plus ~20–40k schools/NGOs/clinics ≈ **50–70k orgs**; at ₱1k/mo ≈ ₱600M–₱840M/yr theoretical ceiling.
- **TAM:** ~1.1M DPA-relevant PH establishments; ~1.9M IT-BPM workers (FACT, IBPAP 2025). SEA: not estimated (OPEN).
- Every filter is a guess; treat as order-of-magnitude. Prior brief's 113k–338k SAM used looser filters.

## 8. OAW fit
- **Spec use:** agent network (`data_guide` front + `sql_analyst`); site actions `profile_pii`, `mask_dataset` (reversible write), `run_sql` (read-only), `generate_receipt`; BYOK settings with Ollama/WebGPU local option; CRUSE table/card. **Peer bridge shares only bundled public datasets** — never user uploads (plan already restricts `callerOrigins` to read actions on public data).
- **Demo (90 s):** drop beneficiary CSV → "Mask personal data" → columns hashed/tokenised locally → ask "Which barangay has the most malnourished children?" → assistant sends column names/types only (visible payload panel) → answer + SQL → one-click RA 10173 processing receipt (file hash, columns masked, rows=0 egress, model provider, timestamp) → export masked CSV for partner/LGU.
- **Judging:** *Quality of the Idea* strong (privacy boundary enforced by site actions; agent can't read rows); *Potential Impact* moderate (real regulatory relevance; adoption unproven); Technological Implementation solid (masking + payload log + receipt is achievable).
- **Minimal artifact by Dec 31:** regex/column-name PII detector (PH mobile, names, SSS/PhilHealth/TIN, birthdate, address) in pure JS; schema-only describe action; printable receipt; local Ollama connector; masked export; bridge limited to public datasets. ~2–3 build days inside PLAN §4.

## 9. Verdict + validation
**GO as DataLoom feature (PIVOT-variant); NO-GO as standalone product.**
**Single most valuable question:** "In the last month, what did you actually do when a report needed a spreadsheet with people's names, IDs or contact details — did anyone (DPO, boss, client) stop it from leaving, and what evidence did they ask for?"
**Interview questions (ask past behaviour; show prototype last):** 1) Tell me about the last report you built from a file with personal data. 2) Walk me through it with dummy data — what took longest? 3) Did the file leave your computer; where to? 4) Is there a written rule or approver for tools handling personal data — when did it last come up? 5) When did you last skip or manually alter an analysis for privacy? 6) What did your last compliance step (PIA, DPO report, registration) involve and who did it? 7) Who approves tools and what do you pay today for privacy help? 8) What would an approver need to see before letting you use AI on such a file?

**Open items:** PH-specific DPO-service pricing; NPC registration/practice data for small orgs; SEA sizing; whether Buyers pay for tooling vs training.