> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d6012c945ffe1StOIMfa6RFNzV`
> - **Timestamp:** `2026-12-23T06:46:26.373+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from assistant message `msg_29feed884001ZrB5ATMvQDxf7Z`, part 1.

---

## T1 — PH NGO M&E reporting workbench: validation report

*Research only. No files modified. Search engines were unavailable this session (web search HTTP 402; DuckDuckGo/Bing CAPTCHA or query-ignoring); evidence was gathered via Google News RSS headlines, OpenAlex, and direct fetches. Headlines marked **[H]** were observed but their URLs were not resolved — read the article before quoting it in a deck.*

---

### 1. Problem statement (one sentence)

> **We are solving** slow, error-prone, deadline-bound grant/donor reporting from spreadsheet exports **for** the one operations/M&E officer at a small Philippine NGO (10–199 staff, no data engineer) who must turn beneficiary, attendance and expense CSVs into a funder-credible report without uploading beneficiaries' personal data.

Shorter pitch frame: *"the report pack, not the dashboard."*

---

### 2. RLSRU (1–5, scored against the narrow statement)

| | Disconfirming first | Supporting | Score | Conf |
|---|---|---|---|---|
| **Real** | No PH study found measuring NGO reporting hours. Data-collection layer is already digitised: mobile data collection (ODK, CommCare, KoboToolbox, SurveyCTO) is "foundational infrastructure for M&E" [F], and the named pain is *indicator harmonisation*, not collection (OpenAlex, `10.17605/osf.io/926h8`, 2026) | Small NGOs face "funding challenges" that force lean admin [F] (RRTM/Dove, 1 Sep 2023) [H]. Compliance admin is recognised enough that EO 117 streamlined donee accreditation [F] (PCO/DSWD headlines, 13 May 2026) [H]. Spreadsheet faults are common in practice [F] (Poon et al., Jan 2024, `10.1007/s11704-023-2384-6`) | **4** | M |
| **Large** | Segment size unverified; DTI's 1,241,476 establishments are 99.63% MSMEs and not NGOs [F]; most PH NGOs are small and donor-dependent | Recurring monthly/quarterly donor cycles ⇒ repeat use [I] | **3** | L |
| **Significant** | Free substitutes already cover 80%: Excel (owned, offline), KoboToolbox (free), Looker Studio (free), Power BI Desktop (free). Sector is in funding distress — PH development groups still "struggling" a year after USAID cuts [F] (SCMP, 14 May 2026) [H]; SEA philanthropies "not as easy as filling USAID's gap" [F] (Eco-Business, 16 Apr 2025) [H] | Compliance failure is existential to a grant-dependent NGO: wrong numbers in a donor report risk audit findings and recovery [I]. Privacy is a leading brake on AI adoption [F] (Bain, May 2025) | **2** | M |
| **Relevant** | PIDS: PH AI adoption 3–14.9% [F] (Sep 2025) ⇒ low tool literacy, so an agent UI may not land. PwC: 14% use GenAI daily [F] (Nov 2025) | RA 10173 applies to AI processing of personal data [F] (NPC Advisory 2024-04, 19 Dec 2024). Beneficiary data is often *sensitive* (health, minors, IP) [I] | **4** | L |
| **Urgent** | Nothing irreversible in slow Excel; no evidence of lost accreditation from reporting error found. Funders' own tools (ActivityInfo, TolaData, DHIS2, Salesforce NPSP) absorb part of the need [I] | Donor deadlines are immovable and missed reports delay tranches [I] | **2** | M |

**Verdict: WEAK-PASS on Real/Relevant, FAIL on Significant; **weakest link = Urgent**. **Falsifiers:** Real — 6/10 can't name a report made from spreadsheets in 30 days. Large — registry count of PH non-profits (SEC/DSWD/PCNC) yields <5,000 eligible orgs. Significant — nobody has ever paid or been forced by a rule. Urgent — no documentable case of a grant, tranche or accreditation affected.

---

### 3. Big 4 / MBB scan

**No Big 4/MBB study specific to nonprofit M&E or spreadsheet-wrangling burden was found**; the prior report's gap stands (it also cautions the "1.8 hrs/day searching" figure is unusable). Adjacent, already-cited: KPMG 2025 (48–49% upload sensitive data), McKinsey Nov 2025 (privacy 11% vs inaccuracy 30% — argues *checkability* beats privacy as a felt need), Bain May 2025 (security top barrier), Deloitte APAC 2024 (staff capability gap), BCG Jun 2025 (54% would use AI without authorisation). Sector source worth reading instead: The New Humanitarian, "**'It's like the wild west': Data security in frontline aid**", 28 Feb 2022 [H]. Implication: the felt harm is **wrong answers and audit exposure**, not "upload fear".

---

### 4. Five Whys (label as hypotheses)

**Symptom:** the monthly/quarterly report pack is assembled by hand in Excel from 3–6 exports.
1. Why by hand? Exports arrive from Kobo/ODK, field staff and finance in different shapes; no one owns a pipeline.
2. Why no pipeline? No data engineer, no budget, turnover of officers ⇒ tooling must survive a handover.
3. Why not BI? Setup + licensing + learning, and a dashboard doesn't produce the *funder's template*.
4. Why is it *urgent*, not just slow? The report is a precondition for disbursement; errors = findings.
5. Why do errors persist? Reconciling the beneficiary list against attendance and expenses requires joins/dedupe that Excel users can't write — and nobody can *check* the answer.

**Root cause:** there is no **re-runnable, auditable procedure** that turns heterogeneous exports into one reconciled report — not a lack of charts. **First-principles solution:** a guided report *template* (the funder's sections) that runs the same guarded queries every period, shows its reconciliations (counted, excluded, duplicates removed), and keeps beneficiary rows on the device.

---

### 5. ICP

- **Is:** ops/M&E officer (often the only one), 10–199 staff, 2–15 donors, grants requiring monthly/quarterly narrative + number reporting; reconciles beneficiary lists (dedupe, served-count), attendance, expenses; data lives on one laptop/ODrive; DPO/ED is cautious about cloud.
- **Is NOT:** <10-staff volunteer orgs (need simplified, no recurring report); INGOs with M&E units and DHIS2/ActivityInfo; associations that only file SEC/PCNC documents once a year; orgs with a data analyst; anyone whose data is public; researchers; developers.
- **Buyer ≠ user:** user = M&E officer; buyer = Executive Director or Program Director; **influencer = the donor**, whose template defines the product.
- **Willingness/ability to pay:** low, and falling (see SCMP above). Realistic anchor: ₱0 (free tier) to ₱1,500–3,000/month per org. Money often exists inside a grant's capacity-building/management line, not the org's operating budget [I].
- **Channels (one week):** (1) PCNC-certified NGO network and its published list; (2) CODE-NGO coalition members; (3) PBSP member NGOs; (4) nationwide diocesan social action centres (NASSA/Caritas PH style networks); (5) Data Engineering Pilipinas (~38k, repo-cited), LinkedIn PH "M&E Officer," and Eskwelabs alumni; referrals from local LGU/NGO contacts (BetterBulakan, repo-cited).
- **Screening (all true):** produced a donor/grant report from spreadsheets in the last 30 days; org 10–199 staff, no data analyst; file contained beneficiary personal data; can name the deadline and approver; buyer reachable in 2 weeks; willing to screen-share 20 min with blanked data.

---

### 6. Alternatives and substitutes

| Option | Cost | Local? | Strength | Where it fails |
|---|---|---|---|---|
| Excel/Sheets + macros | already owned | yes (Excel) | universal, funder-friendly output | joins/dedupe manual every cycle; errors; one person's private formula book |
| KoboToolbox + an Excel export | free | cloud (collect), local (analyse) | field data collection de facto standard | no reporting layer |
| Looker Studio / Power BI Desktop | free / free tier | cloud / local | dashboards | not the funder's template; learning curve |
| ActivityInfo, TolaData, DevResults, DHIS2 | paid / donor-funded | cloud | purpose-built NGO M&E, indicator libraries | cost, setup, requires a data owner; cloud copy of beneficiary data |
| Salesforce NPSP / CiviCRM | low-cost / free | cloud | donor CRM | not M&E reporting |
| ChatGPT/Claude upload | free/paid | no | instant | PII exposure; unverifiable; no repeatability |
| DataLoom today | free | yes | local SQL, visible query | needs SQL; no template; answer not *checked* |

Local-first is a must only where a donor contract or DPO rule forbids upload; otherwise nice-to-have [I, carried from prior report].

---

### 7. TAM / SAM / SOM (bottom-up; every filter an assumption)

- **SOM, 6 months:** 2–5 pilot orgs, 15–40 users, **₱0 revenue** — from the founder's own network. [A]
- **SOM, 3 years:** 0.5–2% of SAM = **15–240 orgs** at ₱1,500–3,000/mo ⇒ **₱0.3M–8.6M/yr** (~$5k–150k). [A]
- **SAM (PH):** **ASSUMPTION 3,000–12,000 orgs** = (assumed 30k–60k registered non-profits, unverified) × 10–20% with 10–199 staff and recurring donor reports. No verified registry count was obtained.
- **TAM (PH):** same orgs × the M&E/ops staff who do the work (1–3 each) ≈ **6k–36k users**; the wider "office workers needing sensitive-CSV answers" TAM from the prior report (~10M) is not this ICP.
- **SEA:** not estimated; no reliable registry counts found.

---

### 8. OAW hackathon fit

- **Spec usage:** agent network `report_guide` → `sql_analyst`; site actions `list_datasets`, `describe_dataset`, `run_sql`, `select_dataset`; **peer bridge** exposes read-only actions so another agentic site can query *published, non-personal aggregates* (e.g. PSA population by region) — never beneficiary rows; BYOK router + **local Ollama** for the schema-only prompt path; CRUSE table for the report.
- **Demo:** drop three masked CSVs (beneficiaries, attendance, expenses) → "Build the Q4 donor report" → the agent calls the template's queries, **dedupes beneficiaries, reconciles counts, shows each query and its reconciliation note**, renders a funder-format table; then a second agentic page calls the peer bridge to pull the aggregate dataset. Banner: rows never left the tab; the only egress is column names.
- **Quality of the Idea:** strong for this field (0/260 entries do browser-side data work; verified in repo 2026-12-23). **Potential Impact:** moderate; one report, one deadline, one officer — credible but small. Frame as "pattern demo of local data + peer-callable aggregates", not a validated market.
- **Minimal ship-able by Dec 31:** one hard-coded "NGO quarterly report" template with 5 guarded queries, local PII masking of name/ID columns, an audit-receipt block (masked columns, row counts, timestamp), the peer bridge on one aggregate dataset. Reuse existing console; no new engine. ~1.5 days after core is up.

---

### 9. Verdict and questions

**PIVOT-variant (proceed with the build, narrow the claim).** GO for the Dec 31 OAW submission as a *guided, local, checkable NGO report template + peer-callable aggregates* demo. NO-GO on any claim of validated PH-NGO market demand. Weakest link: **Urgent** — the killer is that Excel remains "good enough" and the sector has less money, not more. The **strongest** variation to test is **beneficiary-records reconciliation** (dedupe/served-count across exports), because an overcounted beneficiary is a donor-audit and recovery risk — that is the only route to real urgency.

**Single most valuable question:** *"Show me the last donor report you filed and the files it came from — walk me through how you built it, how long it took, who checked it, and what would have happened if a number was wrong."*

**Interview questions (past tense; show nothing until the end):**
1. When did you last submit a donor/grant report, and to whom?
2. Which files did it come from? Who sent them, in what format?
3. Show me how you built it — the formulas, the tabs, the re-typed numbers.
4. How many hours, how many versions, who re-checked it?
5. How did you know the numbers were right? Has one ever been wrong — what happened?
6. Did any of that data leave your laptop (Drive, email, AI)? Is there a rule about that, and who enforces it?
7. What happens to your next tranche if the report is late or wrong?
8. What do you pay for today (tools, a bookkeeper, a consultant), and who approves a new ₱1,500/month tool?

---

## Report

**1. Files created/updated:** none (research only, per instruction). Output is this message; it can be filed as `docs/business/T1-NGO-ME-VALIDATION.md` if you want it persisted.

**2. Evidence and sources:** repo prior reports (`dataloom-problem-validation.md`, `PROBLEM-STATEMENT.md`, `PLAN.md` §8, all dated 2026-12-23); KPMG 2025, McKinsey Nov 2025, Bain May 2025, PwC Nov 2025, BCG Jun 2025, PIDS Sep 2025, NPC Advisory 2024-04, Poon et al. Jan 2024, DTI 2024 — via those reports, not re-fetched. New this session (headline/abstract level only): SCMP 14 May 2026; Eco-Business 16 Apr 2025; PCO/DSWD, EO 117 accreditation streamlining, 13 May 2026; Manila Bulletin 25 Jan 2024; The New Humanitarian 28 Feb 2022; RRTM/Dove 1 Sep 2023; OpenAlex `10.17605/osf.io/926h8` (2026); OpenAlex `10.14738/assrj.89.10030` (2021); ADB Civil Society Brief: Philippines (2023), `10.22617/brf230343` (confirmed to exist; its figures were not extracted).

**3. Assumptions not yet verified:** total PH non-profit/NGO count (30k–60k); % with 10–199 staff and recurring donor reports (10–20%); willingness to pay ₱1,500–3,000/month; that squeamishness about uploads applies to NGOs specifically; whether donor templates are standardisable at all; PCNC as a reachable channel (pcnc.org.ph failed to load this session).

**4. HITL next steps:** (a) resolve and read 4 headline items before quoting them; (b) pull one registry count (SEC non-stock / DSWD / PCNC); (c) ask 2 NGO contacts for the actual donor report template — that artifact decides whether this is a template product or a general workbench.

**5. Open questions:** Does the pain sit in donor reports (deadline-bound) or in *internal* program decisions (not urgent)? Do NGOs get their data from Kobo exports (⇒ a Kobo→report pipeline is the wedge)? Would a donor fund the tool directly?

**Recommended next action:** spend 45 minutes getting one real donor report template + its source exports from a single NGO contact; if the template is standard enough to encode once, the demo and the SOM both get sharper.