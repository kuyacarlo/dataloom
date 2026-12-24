> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d6012c92fffemZbDXuCNwRiMnc`
> - **Timestamp:** `2026-12-23T06:48:19.568+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from assistant message `msg_29ff0807b001dl7c2lUA48Px0V`, part 1.

---

I have enough verified evidence. All search engines were blocked (HTTP 402/429), so every fact below comes from direct fetches of `deped.gov.ph` and the World Bank API, plus the local files. Unverified counts are labelled **[U]** and were not re-checked.

---

# T4 — Locked-down PH public-sector / education records reporting

**Verified vs remaining:** verified = DepEd primary sources (4 press releases, 2 issuances) + World Bank connectivity. Remaining = LGU/barangay and CHED primary sources (PSA, CHED, EDCOM 2, DILG all returned 403/Cloudflare) and all headcounts.

## 1. Problem statement

> We are solving "re-typing the same learner or citizen record into a different form for every level that asks for it" for the one teacher, registrar or barangay secretary in a Philippine public school or LGU who has to submit the report by Friday.

## 2. RLSRU (1–5, confidence)

| | Score | Conf. | Disconfirming evidence (first) | Supporting evidence | Falsifier |
|---|---|---|---|---|---|
| **Real** | 4 | High | [F] DepEd **already** ordered the fix: DO 002 s.2024 removed admin tasks, DO 05 s.2024 capped teaching load (deped.gov.ph, 30 Apr 2024) | [F] "55% of teachers' time" on non-teaching tasks, EDCOM 2 Policy Brief cited by DepEd (22 Apr 2026); [F] 7,000+ admin support staff hired "to ease teacher workload" (6 Mar 2025) | Teachers say admin time is a *formatting* chore they have solved with a template |
| **Large** | 4 | Med | [F] The national system (LIS/EBEIS) is the collector; annual DepEd Orders prescribe it (DO 32 s.2018, 16 Jul 2018); [F] procurement for a "School and Learner Information System" (17 Sep 2021). The reporting is *upward into a portal*, not CSV analysis | [U] ~47k public schools, ~900k teachers, ~42k barangays, ~1,700 LGUs, ~2,400 HEIs — every unit files monthly | Segment doing **CSV/Excel reporting on a locked-down device** is <5% of the headcount |
| **Significant** | **3 (weakest)** | Med | [F] DepEd is building its own AI (SIGLA, ECAIR, 22 Apr 2026); hiring staff instead of buying tools; [I] public procurement (RA 12009) + COA rules make a paid pilot impossible in 8 days | [F] Errors have money attached: PHP 37.58M, 7 cases, criminal charges over **fictitious SHS voucher beneficiaries** (DepEd, 6 Jan 2026); MOOE/SEF/LDRRMF budgets exist [U] | A school or LGU pays for a tool, or names a named budget line |
| **Relevant** | 3 | Med | [F] DepEd "simplified the enrollment process" (16 Jun 2025); the national portal owns the data model — an outside tool cannot write to it | Builder has Calumpit LGU, BetterBulakan, CHED MO access → interviews are reachable; browser-local matches locked-down PCs | Interviews show the bottleneck is the *portal*, not report assembly |
| **Urgent** | 3 | Med-Low | [F] Incumbent is fixing it (DO 002/05 s.2024, SIGLA, admin hires); [F] internet use fell to **67.3%** of Filipinos in 2024 (World Bank/ITU, api.worldbank.org, updated 2026-12-16) — a third offline, but that is a fact about access, not about demand for offline analysis | Fraud cases + COA disallowances mean bad records cost money and jobs | No consequence found in 5 years for a late or wrong report |

**Verdict: WEAK-PASS.** **Weakest link: Significant** — real pain, no buyer who can pay before 2027.

## 3. Big 4 / MBB scan

No usable recent Big 4/MBB report on Philippine school or LGU reporting burden was found in this session (search engines blocked). Best credible substitutes, from DepEd's own citation: **EDCOM 2 Policy Brief** (55% non-teaching time, via deped.gov.ph 22 Apr 2026). The existing scan in `dataloom-problem-validation.md` §2 (KPMG 2025, McKinsey Nov 2025, Bain May 2025) is about AI uploads — it does **not** transfer to this target. Treat Big 4 coverage as **OPEN**.

## 4. Five Whys

Symptom: the same learner record is keyed into SF1–SF10, then into LIS, then into the division's Excel template.
1. Why? Each level asks for a different cut. 2. Why? The central system stores *records*, it does not emit the *reports* each level needs. 3. Why? Templates are defined ad hoc per office and change yearly (DepEd Orders, DILG/COA circulars). 4. Why? There is no shared definition of a "report" between levels; data is collected for compliance, not reuse. 5. Why? The incentive is upward accountability — nobody is paid to make data reusable, so the cost lands on the lowest-paid person.
**Root cause:** the data model is per-form, not per-person; aggregation is manual at every level.
**First-principles solution:** one canonical record → views derived from versioned templates stored *as data*; runs in the browser they already have; PII stays on the device; the aggregate is publishable.

## 5. ICP

**IS:** (a) school head / ICT coordinator / registrar in a public secondary school with 1–3 shared PCs and a hotspot; (b) district or division planning officer consolidating 10–30 schools; (c) LGU MPDC / LDRRMO / barangay secretary filing DILG, COA or DRRM reports; (d) HEI registrar filing CHED reports.
**IS NOT:** DepEd Central ICTS (builds LIS); private schools on a commercial SIS; city LGUs with an MIS office; big private universities with ERP; NGOs (target 1).
**Buyer ≠ user:** user = teacher/secretary; buyer = school head (MOOE), superintendent, mayor/MPDC, HEI president. **WTP [A]:** individual ~0; institution real but annual and procurement-bound. **Ability:** yes (MOOE/SEF [U]); **speed:** no.
**Channels (1 week):** Calumpit LGU + BetterBulakan contacts; Bulacan district/division offices via teacher alumni network; CHED regional offices (you already scrape their issuances); DepEd school-head/ICT-coordinator Facebook groups [U names]; LGU planning leagues.
**Screening (all true):** produced a mandated report in the last 30 days · built it from an Excel/paper source · device is shared or locked down · is not IT staff · can show the last file.

## 6. Alternatives

| Option | Cost | Local | Where it fails |
|---|---|---|---|
| LIS / EBEIS | Free, mandated | No (online) | Emits no local report; no offline; no CSV export [U] |
| Excel template passed around Facebook | Free | Yes | Version chaos, manual aggregation, formula errors |
| Commercial school SIS | PHP 20k–200k+ [U] | Cloud | Private schools only, per-student pricing |
| Paper School Forms | Free | Yes | Re-encoding is the problem |
| Power BI Desktop | Free | Yes | Learning curve, no template, no LGU schema |

The incumbent is **free and mandatory** — WTP exists only for the time saved *around* it.

## 7. TAM/SAM/SOM (bottom-up; headcounts **[U]**, filters **[A]**)

- **SOM, 6 months:** 5–15 organisations via personal network; revenue ≈ PHP 0 (MIT). At PHP 5k/yr → ~PHP 75k.
- **SAM:** ~90k reporting units (47k schools + 42k barangays + 1.7k LGUs + 2.4k HEIs); [A] 20% report monthly from spreadsheets → ~18k units × PHP 10k/yr ≈ **PHP 180M/yr**.
- **TAM:** same 90k units; the 80% remainder is portal-only.
Order-of-magnitude only; no measured demand figure exists.

## 8. OAW fit

**Agents:** `records_guide` (front) + `report_builder` (specialist). **Site actions:** `list_templates`, `map_columns`, `build_report`, `check_quality`, `publish_aggregate`. **Peer bridge:** only the *aggregate* (non-PII) is shared read-only, so another agentic site can ask "enrolment by grade, School X". **BYOK/local:** column names only to the model, never rows; local Ollama option; PII masking before anything leaves.
**Demo:** drop an SF1-style export (synthetic names) → "how many learners by grade are at risk?" → agent writes SQL, masks PII locally, builds the report, publishes the aggregate → a second agent site queries it live.
**Quality of the Idea: strong** *if* framed as "the records officer's agent publishes only the aggregate"; weak if framed as "CSV reporting for government" (generic).
**Ship by Dec 31:** DataLoom as planned + one synthetic learner dataset + one template as JSON + the aggregate bridge. 1–2 days on top of the existing plan. No LIS integration.

## 9. Verdict

**PIVOT-variant.** NO-GO on "LGU/school records officers as the ICP for a sellable product"; GO on using them as the **demo scenario and interview channel**, gate at Dec 26.
**Single most valuable question:** *"Show me the last report you submitted, and the file you built it from — how many times was that data typed in?"*
**Interview questions:**
1. What report did you submit last month, and who asked for it?
2. Show me the file you built it from (fake data is fine).
3. Where did each column come from — did you type it more than once?
4. How long did it take, and what broke?
5. Who checks it, and what happens if it is wrong or late?
6. What do you use — LIS, Excel, paper? What can you not install on your PC?
7. Does your office pay for any tool? Who approves a new one?
8. (Last) Would you run this week's file through a browser tool right now?

---

**Report shape**

1. **Files:** none (research only; no file modified).
2. **Evidence:** deped.gov.ph press releases 2024-04-30, 2025-03-06, 2025-06-16, 2026-01-06, 2026-04-22; DepEd DO 32 s.2018 (2018-07-16); DepEd procurement notice (2021-09-17); World Bank API IT.NET.USER.ZS (updated 2026-12-16); `PROBLEM-STATEMENT.md` OAW directory scan (260 entries, 0 PH/SQL hits).
3. **Assumptions not verified:** all headcounts (schools, teachers, barangays, LGUs, HEIs); MOOE/SEF availability; procurement thresholds; that a school/LGU can buy anything; OAW directory still has zero PH entries.
4. **HITL next steps:** call one Calumpit LGU contact and one Bulacan district office this week; ask for the last report file; confirm whether the bottleneck is LIS encoding or report assembly.
5. **Open questions:** does the division office already accept an Excel template that could be declared as data? Is there a GIDA/low-connectivity school in Bulacan reachable? **Recommended next action:** run the 8 questions with 2 LGU + 2 school respondents before Dec 26; if the answer is "the portal is the problem", keep T4 as narrative only.