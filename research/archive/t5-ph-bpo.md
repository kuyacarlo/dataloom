> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d6012c92dffehAhWWSuGwTHvcJ`
> - **Timestamp:** `2026-12-23T06:46:15.250+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from assistant message `msg_29fee5e6700103C04RDtpWeUZ0`, part 1.

---

# T5 — PH BPO / shared-services reporting analysts

**Method caveat:** `websearch` returned HTTP 402 all session; Bing/DuckDuckGo blocked bots. Evidence below = direct fetches (IBPAP, AMRO), Google News RSS headlines, and the two prior local reports (their links were verified in an earlier pass). No files modified. No PH-specific published stat on *what share of BPOs block installs or uploads* was found — **OPEN**.

## 1. Problem statement
> **We are solving** the hours analysts lose each week turning locked-down, client-owned CSV/Excel exports into recurring reports **for** reporting / workforce / operations analysts in Philippine IT-BPM and shared-services firms who cannot install software and cannot upload data.

Five-year-old version: *"People who make weekly reports at big outsourcing offices can't add apps to their locked laptop, and they're told not to put the file online."*

## 2. RLSRU (scores judge the T5 statement; disconfirming first)

| Criterion | Score (conf) | Disconfirming first | Supporting | What falsifies it |
|---|---|---|---|---|
| **Real** | 3/5 (med-low) | [ASSUMPTION] Enterprise BPOs already have reporting/BI teams, so "no tool" is unproven. Zero interviews. | [FACT] 1.9M workforce, US$40B revenue (IBPAP homepage, accessed 2026-12-23). [FACT] 89% of 2024 IT-BPM employment was contact center (AMRO, 2025-12-10) → reporting lives in the minority. [FACT] 48% of employees admit uploading sensitive material to public AI (KPMG/Univ. Melbourne, 2025). | 6/10 say Excel/Power Query or an internal BI team covers it; no bottleneck recalled. |
| **Large** | 2/5 (med) | [FACT] The 1.9M is mostly voice: 89% CC (AMRO 2024) → ~209k non-contact-center, *before* any analyst filter. [ASSUMPTION] analysts = 10–20% → **~20–40k nationally**, not 1.9M. No source counts them. | Bigger and far wealthier than the NGO M&E segment; concentrated in Metro Manila/Cebu/Clark. | An IBPAP/Everest role breakdown showing >100k reporting/analytics roles. |
| **Significant** | 3/5 (med) | Workaround cost = one analyst's hours, not revenue. Employer buys platforms via procurement, not a static site. AI is shrinking routine reporting itself (AMRO, 2025-12-10: contact center = 83% of revenue). | [FACT] Client NDAs + RA 10173 make zero-egress defensible. [FACT] <2/3 of SEA orgs believe staff use AI responsibly (Deloitte SEA, reported 2024-12-05). | No manager would pilot; analysts like it but never ask IT. |
| **Relevant** | 4/5 (med-high) | The OAW assistant sends chat + page data to the provider (OAW README, accessed 2026-12) — exactly what client NDA/proxy policy blocks. Mechanism conflicts with the environment. | Solo builder in Bulacan/Manila; IBPAP/CCAP ecosystem; Cognizant itself is a shared-services vendor. | Managed browsers are allow-listed → the site never loads. |
| **Urgent** | 2/5 (med) | A slow report harms nobody irreversibly. 5–10yr risk is the *analyst's job* being automated, not the report (AMRO 2025). [FACT] Felt AI harm is inaccuracy 30% vs privacy 11% (McKinsey, Nov 2025). | One leak via a public AI is a client-escalation event inside a BPO. | A documented client escalation caused by an analyst upload in the last 12 months. |

**Verdict: WEAK → NO-GO as primary.** Weakest link **Urgent**; second **Large** (the 1.9M figure inflates the segment ~10–50×). On "is browser-only decisive?" — **only in a narrow unverified case**: browser open but uploads blocked. Tightly locked-down shops block *new domains too* (site never loads); open shops already use AI. The middle is the whole thesis and has no evidence yet.

## 3. Big 4 / MBB scan
No T5-specific Big 4/MBB study found (Deloitte shared-services survey URL 404'd). Re-using verified sector-level sources:

| Source (date) | Claim | Implication for T5 |
|---|---|---|
| KPMG w/ Univ. Melbourne, 2025 | 48% upload sensitive material to public AI | Constraint is porous; users route around policy → weak demand for a "compliant" substitute |
| BCG, *AI at Work*, Jun 2025 | 54% would use AI without authorisation | Same; IT cannot actually enforce the ban |
| McKinsey, *State of AI*, Nov 2025 | Inaccuracy 30% is the top harm, privacy 11% | Urgency comes from errors, not privacy |
| PwC, *Hopes and Fears*, Nov 2025 | Only 14% of ~50k workers use GenAI daily | Large population ≠ active users |
| Deloitte SEA AI governance, Dec 2024 | <2/3 of SEA orgs trust staff to use AI responsibly | Employer-side governance demand exists — a buyer signal |

Also credible non-Big4: AMRO (2025-12-10), IBPAP, PIDS (3–14.9% PH firm AI adoption, Sep 2025).

## 4. Five Whys (all [INFERENCE] until interviews)
1. **Why does the report take hours?** Exports arrive from client/legacy systems with different schemas; no analyst-writable database.
2. **Why not Python/DuckDB/Power BI Desktop?** No install rights on the managed laptop.
3. **Why no approval?** New software needs security review + client sign-off (NDA, data residency).
4. **Why not requested?** Approval cost is borne centrally; pain is borne individually; no sponsor.
5. **Root cause:** **the binding constraint is authority, not capability.** The analyst is not missing compute — they are missing a *sanctioned path*, and no one with authority has a reason to create one quickly.
**First-principles solution:** zero-provisioning, zero-egress, runs inside what IT already allows (browser + Excel), checkable output — plus an artifact a manager can approve without a security review. Nothing about that requires a new website.

## 5. ICP
**IS:** PH-employed reporting/workforce/MIS/ops analyst in an IT-BPM or shared-services firm; managed laptop (no admin); recurring weekly/monthly client report from CSV/Excel; client contract or DPA forbids upload; has an ops/reporting manager; at least Excel-formula fluent.
**IS NOT:** contact-center agents (89% of the headline number); developers/data engineers; teams with provisioned Tableau/Power BI/Alteryx or an analytics center of excellence; BPO owners/founders; anyone who can expense a tool; enterprises expecting SOC 2/ISO 27001 and an MSAs.
**Buyer vs user:** user = analyst (no budget, no card, cannot sign). Buyer = reporting/ops manager → IT security → client delivery director. **The user cannot buy; the buyer never feels the pain.**
**Willingness vs ability to pay:** individual WTP ≈ 0 (blocked payment, no expense line); org ATP is high but only through vendor onboarding. [ASSUMPTION: PH analyst salary ~PHP 25–45k/mo; a per-seat price of PHP 500–2,000/mo is plausible to a manager, unverified.]
**Distinct from NGO M&E:** different buyer (corporate IT + client vs program director), different data owner (client contract vs beneficiary), higher ATP, much lower reachability, and the OAW agent conflicts with the egress rule. **Artifact is identical — do not split the build.**
**Channels (one week):** (1) LinkedIn titles "Reports Analyst / Workforce Analyst / MIS Analyst" at Concentrix, TP, Alorica, Foundever, Accenture, Cognizant, EXL, Genpact; (2) r/BPOinPH + r/Philippines; (3) Data Engineering Pilipinas (~38k) and Power BI Pilipinas (both in prior report); (4) Facebook BPO employee groups [specific groups unverified]; (5) personal network in Bulacan/Manila BPO shifts. Buyers will not answer in a week.
**Screening:** job title matches; PH IT-BPM/shared services; cannot install on work laptop; recurring CSV/Excel report; upload/AI policy exists; not a developer; can narrate last week's instance.

## 6. Alternatives
| Option | Cost | Local? | Strength | Where it fails |
|---|---|---|---|---|
| Excel + Power Query | Sunk in M365 | Yes | Sanctioned, no install, known | Big files, multi-file joins, no reproducibility |
| Power BI Desktop | Free | Yes | Full reporting | Install blocked; Service is cloud |
| Provisioned BI / Alteryx | Enterprise licence | Mixed | Compliance, support | Queue for access, slow |
| Web AI (ChatGPT/Gemini/Copilot) | Free–$20 | No | Removes learning cost | Blocked by policy; 48% use it anyway (KPMG) |
| Internal shared macros/templates | Free | Yes | Sanctioned, cheap | Brittle, version hairball |
| Python/DuckDB on personal laptop | Free | Yes | Powerful | DLP blocks USB/email; data can't leave |
| RPA (UiPath/Power Automate) | Enterprise | Mixed | Automated | Provisioned by IT, not analyst-owned |

## 7. TAM/SAM/SOM (SOM first)
- **SOM, 12 months (assumption):** 10–40 analysts via Reddit/LinkedIn community; 0–1 inside-BPO pilot (§ 25–75 seats). Revenue likely PHP 0 unless a pilot converts (MIT/free by design).
- **SAM, PH:** ~20k–40k reporting/workforce/ops analysts (1.9M × 11% non-CC [AMRO 2024] × 10–20% analyst share [assumption]) → constrained subset with upload block + no install: ~6k–24k.
- **TAM, PH:** ~209k non-contact-center IT-BPM workers (1.9M × 11%; IBPAP + AMRO 2024).
- Global/SEA: no reliable figure; not estimated.

## 8. OAW hackathon fit
**Spec use:** `website_list_datasets` / `website_describe_dataset` / `website_run_sql` as read-only site actions; 2-agent Neuro SAN network (`data_guide` → `sql_analyst`); peer bridge sharing read actions + `links.json`; BYOK runtime; optional local Ollama; PWA offline.
**Demo:** drop a synthetic client CSV → weekly reconciliation table + chart + visible SQL → "nothing left the tab." **But** the agent half needs an LLM router (external, blocked in the target); the locked-laptop user can only use the no-key console — which needs SQL/Python they may not have. **The agentic criterion is met only in the mode the target cannot use.** That hurts Quality of the Idea if the pitch claims BPO.
**Judging:** Quality of the Idea = moderate (novel in the 260-entry directory, zero SQL/CSV hits); Potential Impact = weak for T5 (no channel, no buyer within a week, 1.9M claim fragile).
**Artifact before Dec 31:** unchanged from PLAN §1 — static site + sql.js + CSV drop + read-only guard + 3 bundled datasets + bridge + conformance PASS + 2-min video. **T5 needs no new build; it is a messaging test.**

## 9. Verdict & validation
**NO-GO as primary target. PIVOT-variant:** keep T5 only as *design-constraint evidence* (justifies the no-key console and local-only path) and as a secondary persona sentence. Do not sell 1.9M; quote 20–40k.
**Single most valuable question:** *"In the last 30 days, name one report you couldn't produce the normal way because it would have needed an install approval or an upload to a non-approved tool."* (Tests urgency and constraint together; a "no" kills the target.)
**Interview questions:** 1. Walk me through last week's recurring report — steps and minutes. 2. Can you install software or run Python on your work laptop? What happens when you try? 3. What exactly does the upload/AI rule say, and who checks? 4. What does your browser allow — is there an allow-list/proxy? Can you open an unfamiliar site? 5. When you last needed new access, who approved and how long? 6. Has a report been wrong, or did anyone get called out for pasting data? 7. If a tool ran entirely in the browser with no install, who would have to say yes? 8. What do you or your team pay for tools, and who signs?

---

**Files created/updated:** none (research only). **Evidence:** IBPAP homepage (2026-12-23); AMRO blog (2025-12-10); KPMG 2025; BCG Jun 2025; McKinsey Nov 2025; PwC Nov 2025; Deloitte Dec 2024; PIDS Sep 2025; local `PROBLEM-STATEMENT.md`, `PLAN.md` §8, `~/Downloads/dataloom-problem-validation.md`.
**Unverified assumptions:** analyst share of non-CC employment; install/upload block prevalence; buyer accessibility; price point.
**HITL next steps:** 5–8 interviews (4 front-line analysts, 2 reporting leads, 1 IT security/ops manager); confirm the period from LSEG. Confirm the single gate question in the first two calls.
**Open:** no Big-4 shared-services survey retrieved (404); no PH stat on locked-down BPO laptops. **Recommended next action:** run the single gate question with 3 BPO analysts before changing any build or pitch.