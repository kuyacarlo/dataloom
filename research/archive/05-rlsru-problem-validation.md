> **Provenance**
> - **Source:** `/home/kaoru/Downloads/dataloom-problem-validation.md`
> - **Session ID:** `n/a (local file)`
> - **Timestamp:** `2026-12-23T06:35:44+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below.

---

# DataLoom: problem validation

Date: 23 December 2026. Scope: the problem only, not the build or hackathon fit.

Labels: **[F]** fact with a source, **[I]** my inference, **[A]** assumption, **[U]** not verified.

## Bottom line

**PIVOT.** The draft problem statement is falsified as written. The separate pains are real, but the forced choice is not.

1. **[F]** Free tools already query CSVs in the browser with no upload, several with bring-your-own-key AI: [Duck-UI](https://github.com/caioricciuti/duck-ui), [PondPilot](https://github.com/pondpilot/pondpilot), [ExploreMyData](https://exploremydata.com/), [CSV GPT](https://csvgpt.com/) (all accessed Dec 2026).
2. **[I]** Desktop Excel is already local, offline and installed on many work machines. It is the real competitor.
3. **[F]** People who could worry about uploading often upload anyway. About half of employees report putting sensitive company information into public AI tools ([KPMG and University of Melbourne, 2025](https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf)).
4. **[I]** Your design has a gap between "private" and "easy". The private offline mode needs SQL. The easy assistant mode sends data to a model provider.

On point 4: **[F]** OAW agent networks run in the browser with the user's own key, and the [project README](https://github.com/cognizant-ai-labs/agentic-web) (accessed Dec 2026) says the chosen provider receives the chat and the page data the assistant reads. "Nothing is uploaded" is therefore only true with the assistant off.

---

## 1. RLSRU matrix

Scores judge the draft problem statement, not spreadsheet pain in general.

| Criterion | Evidence for | Evidence against | Score | Confidence | Verdict | What would falsify the score |
|---|---|---|---|---|---|---|
| **Real** | [F] Sensitive data goes into AI tools (KPMG 2025). [F] Spreadsheets in use often contain faults ([Poon et al., Jan 2024](https://link.springer.com/article/10.1007/s11704-023-2384-6), a literature review) | [I] The "upload, pay or suffer" choice ignores Excel and free local tools | 3/5 | Medium | **PASS** (the pain, not the dilemma) | Interviews find nobody who held back a question because of upload risk, cost or effort |
| **Large** | [F] About 450M Microsoft 365 commercial seats, an estimate ([The Register, Jul 2026](https://www.theregister.com/a/5280798)) | [I] Seats are not people with sensitive CSV questions who reject existing tools. No data on that overlap | 2/5 | Low | **WEAK** | A survey showing over 20% of target users hit this monthly |
| **Significant** | [F] Security and privacy is a leading brake on company AI use ([Bain, May 2025](https://www.bain.com/insights/survey-generative-ai-uptake-is-unprecedented-despite-roadblocks/)) | [I] A new query tool is a nice-to-have. Excel is the fallback in a downturn | 2/5 | Medium | **WEAK** | Users or employers paying, or a rule that forces local analysis |
| **Relevant** | [F] The Data Privacy Act applies to AI processing of personal data ([NPC Advisory 2024-04, 19 Dec 2024](https://privacy.gov.ph/wp-content/uploads/2024/12/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf)) | [F] AI adoption among PH firms is low, with [PIDS](https://manilastandard.net/business/314641993/only-14-9-of-philippine-companies-use-ai-tools-pids-study.html) (Sep 2025) reporting figures from 3% to 14.9%. [I] Few non-developers know SQL | 3/5 | Low | **WEAK** | 5+ of 10 local interviewees describe it unprompted, or none do |
| **Urgent** | [F] Shadow-AI breaches cost about US$670k more on average ([IBM 2025, secondary summary](https://anomity.ai/blog/shadow-ai-data-exposure-what-employees-paste/)) | [I] Nothing ties that cost to CSV analysis by small teams. [F] Privacy harm from AI was reported far less often than inaccuracy: 11% vs 30% ([McKinsey, Nov 2025](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/november%202025/the-state-of-ai-2025-agents-innovation_cmyk-v1.pdf), organisations using AI) | 1/5 | Medium | **FAIL** | NPC penalties for this behaviour, or employer bans with no approved alternative |

**Weakest link: Urgent.** In 5 to 10 years, leaks and compliance failures could be serious. **[I]** Approved enterprise AI and built-in spreadsheet assistants are likely to absorb much of the problem first.

---

## 2. Big 4 and MBB research

| Firm, report, year | Key claim | Effect on the problem |
|---|---|---|
| **KPMG** with Univ. of Melbourne, [Trust, attitudes and use of AI](https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf), 2025 | 48–49% of employees report uploading sensitive company or copyrighted material to public AI tools | Supports **Real**. Contradicts the idea that risk stops them |
| **BCG**, [AI at Work](https://www.bcg.com/press/26june2025-beyond-ai-adoption-full-potential), Jun 2025 | 54% say they would use AI tools without authorisation (10,600+ workers) | Convenience beats rules. Weakens demand for a "safe" substitute |
| **EY**, [Work Reimagined](https://www.ey.com/en_us/insights/workforce/work-reimagined-survey), 2025 | 23–58% bring their own AI to work, varying by sector | Same as above |
| **Deloitte**, [TMT Predictions review](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2025/past-tmt-predictions-hits-and-misses.html), 2025 (citing its 2024 GenAI survey) | 58% of executives highly concerned about sensitive data in models. Predicts more on-premises AI | Supports **Significant** for enterprises, which are not your user |
| **Deloitte** Asia Pacific AI governance study, [reported Dec 2024](https://technode.global/2024/12/05/deloitte-report-fewer-than-two-thirds-of-organizations-in-sea-believe-their-employees-have-the-capabilities-to-use-ai-responsibly/) | Under two-thirds of SEA organisations believe staff can use AI responsibly. Includes the Philippines | Weakly supports **Relevant** |
| **McKinsey**, [State of AI](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/november%202025/the-state-of-ai-2025-agents-innovation_cmyk-v1.pdf), Nov 2025 | Inaccuracy is the most reported AI harm (30%). Privacy 11% | Contradicts **Urgent** for privacy. Suggests checkable answers matter more |
| **Bain**, [GenAI survey](https://www.bain.com/insights/survey-generative-ai-uptake-is-unprecedented-despite-roadblocks/), May 2025 (US, n=199) | Data security is a top barrier to adoption. A [Q3 2025 follow-up](https://bain.com/insights/executive-survey-ai-moves-from-pilots-to-production/?amp=&amp=) says the concern rose | Supports **Significant** at company level |
| **PwC**, [Hopes and Fears](https://www.pwc.com/gx/en/news-room/press-releases/2025/pwc-2025-global-workforce-survey.html), Nov 2025 | Only 14% of ~50,000 workers used GenAI daily. PwC's [2026 page](https://www.pwc.com/gx/en/1/issues/workforce/hopes-and-fears.html) reports 22% | Weakens **Large** for the assistant mode |

Gaps:

- **Spreadsheet errors and wrangling time:** I found no usable recent Big 4 or MBB study.
- **The "1.8 hours a day searching for information" McKinsey figure:** do not use it. It traces to old IDC-based estimates about finding information, not analysing data ([critique](https://ainora.lt/blog/hours-wasted-searching-for-information-studies), 2026).
- **Data literacy and self-service analytics access:** nothing solid enough to cite.
- **Local-first or in-browser compute, analytics budgets, tool sprawl:** my searches did not cover these properly. Treat as open, not as absent.

Non-consulting data point: **[F]** LayerX browser telemetry from its enterprise customers (vendor data, 2025) found [40% of files uploaded to GenAI tools contain personal or card data](https://go.layerxsecurity.com/hubfs/Browser_Security_Report_2025.pdf), and that copy-paste is a bigger leak path than upload. **[I]** "Nothing is uploaded" does not stop someone pasting results elsewhere.

---

## 3. Five Whys

All steps are **[I]** unless marked. Treat them as interview hypotheses.

**Symptom:** people answer data questions by hand in spreadsheets, or hand the file to an AI.

1. **Why?** The file is already in a spreadsheet and they know how to open it.
2. **Why not BI or SQL?** Both need learning: query syntax, data types, joins, setup.
3. **Why not learn it?** For many, questions are occasional and each one is slightly different. Learning costs more than the workaround.
4. **Why hand it to AI despite the risk?** It removes the learning cost. **[F]** Many do so with sensitive data (KPMG 2025).
5. **Why does the risk not stop them?** The benefit is immediate. Harm is rare, delayed and often invisible to the person pasting.
6. **Why is it invisible?** Small teams often have no data owner, rule or approved tool.

**Root cause (hypothesis):** a non-coder cannot get a *checkable* answer quickly by a route that is also *safe by default*. Privacy is one condition on that, not the cause.

**A first-principles solution** would:

- take a plain-language question;
- send the model only column names, never rows or results;
- run the query locally;
- show the answer with a plain-words check (rows counted, rows excluded, assumptions);
- need no SQL.

| Component | Cause or symptom? |
|---|---|
| Browser-local SQL | **Symptom.** Helps people who already know SQL, and they have good tools |
| Offline PWA | **Unproven need.** Excel already works offline |
| Optional AI assistant | **Closest to the cause** (removes the learning cost), but reintroduces the privacy exposure |
| Showing the SQL | **Partial.** Checkable only by someone who reads SQL |

Schema-only AI is not new: [Duck-UI](https://github.com/caioricciuti/duck-ui) says it sends only the schema and offers an in-browser model.

---

## 4. Ideal customer profile

Ratings are **[A]** until interviews.

| | (a) Ops or M&E staff at SMEs and NGOs | (b) Students, researchers, journalists | (c) Developers and data engineers |
|---|---|---|---|
| Pain | Medium to high | Medium, spikes at deadlines | Low |
| Frequency | Weekly or monthly | Rare (per project or thesis) | Daily work, rarely this gap |
| Workaround | Excel, Sheets, AI chat | Excel, Sheets, SPSS-type tools, Python, AI chat | DuckDB, SQLite, pandas, Datasette |
| Main mismatch | Do not write SQL | Often need statistics, not SQL | Already well served |
| Willingness / ability to pay | Low to medium / limited | Very low / very low | Low for this / high |
| Buyer vs user | Owner or director buys, staff use | Same person, or adviser or lab | Self or team lead |
| Channels | Personal referrals, NGO networks, LGU contacts | Campus orgs, class group chats | GitHub, dev communities |
| Ease of reaching in one week | Medium | High | High |

**Primary ICP: (a), narrowed.** The one person in a small Philippine team (NGO, co-op, student organisation or small business) who is handed exports with other people's details, has to report from them at least monthly, and has no data team.

Why: it is the only group with both repetition and sensitive data. Students are easier to reach but hit the problem too rarely. Student-organisation officers are a useful quick proxy, but should not be more than half your interviews.

**Not for:**

- developers and data engineers who already use DuckDB, pandas or SQLite;
- teams with a BI tool or data analyst;
- regulated enterprises that need access control and audit logs;
- anyone needing live database connections, shared dashboards or multi-user editing;
- thesis groups that mainly need statistical tests;
- people whose data is public and who are happy using a cloud AI tool.

**Problem statement (hypothesis):**

> **We are solving** "getting an answer from a private list without giving the list away" **for** the one helper on a small team who has to do the counting.

**Plain rewrite of your draft:** Some people have a file with private things about other people, and a question about it. Asking a website may not be safe. Big tools are hard. Counting by hand is slow. We *think* they want to ask on their own computer, but we have not shown they care enough to switch.

---

## 5. Alternatives and substitutes

Where no link is given, the cost and limit notes are general knowledge, **[U]** not re-checked.

| Option | Cost | Local / offline | Where it fails for the ICP |
|---|---|---|---|
| Excel desktop | Licence, often already owned | Yes / yes | Manual work, formula errors |
| Google Sheets | Free tier | No / limited | Cloud copy of data |
| pandas, Jupyter | Free | Yes / yes | Needs code and setup |
| SQLite, DB Browser | Free | Yes / yes | Needs install and SQL |
| [Datasette Lite](https://github.com/simonw/datasette-lite) | Free | Runs in browser / [U] | Developer-oriented |
| DuckDB (CLI, WASM) | Free | Yes / yes | Needs SQL |
| Observable | Free and paid | Partly | Notebook and code |
| [ChatGPT](https://help.openai.com/en/articles/8555545-uploading-files-in-chatgpt) | Free is limited to 3 file uploads a day; paid plans | No / no | Upload exposure, answers need checking |
| Claude data analysis | Free and paid | No / no | Same |
| [Julius AI](https://www.getdot.ai/blog/julius-ai-alternatives) (Oct 2026) | Free; US$20–450 a month | No / no | Cost and upload |
| [Power BI](https://www.epcgroup.net/insights/power-bi-pricing-licensing-2026) | Desktop free; Pro US$14 per user a month | Desktop is local | Learning curve |
| Google Colab | Free and paid | No / no | Code, cloud |
| Online SQL playgrounds | Mostly free | Varies | Toy data, often server-side |
| [Duck-UI](https://github.com/caioricciuti/duck-ui) | Free, open source | Yes / yes | Looks technical |
| [PondPilot](https://github.com/pondpilot/pondpilot) (255 GitHub stars) | Free, open source | Yes / [U] | Looks technical |
| [ExploreMyData](https://exploremydata.com/) | Free to try; pricing [U] | Yes / keeps working if connection drops mid-session | Closest overlap, including own-key AI |
| [CSV GPT](https://csvgpt.com/), [AskCSV](https://github.com/Sahilll15/askcsv), [DuckDB Viewer](https://github.com/plutonium-guy/duckdb-viewer) | Free or open source [U] | Local query engine; offline varies | Little known adoption |

**Is local-first a want or a nice-to-have?** **[I]** A nice-to-have for most. It is a must only where a rule or contract forbids upload, and those buyers usually need more than a static page.

**Open Agentic Web list.** **[F]** I pulled the [list](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md) on 23 Dec 2026: 260 table entries. A keyword scan found no mention of SQL, SQLite, CSV, spreadsheet, DuckDB, datasets, Philippines or Filipino. It did not visit each site, so it shows no *described* equivalent. It says nothing about demand.

---

## 6. Market sizing

These count people or organisations. Revenue today is zero by design (MIT, free hosting).

**SOM first**

| Level | Estimate | Assumptions |
|---|---|---|
| SOM, first 6 months | 20–50 weekly users | [A] ~1,000 visitors from your own networks, 10% try their own file, 2–5% return weekly |
| SOM ceiling, 3 years, PH | ~1,100–17,000 organisations | [A] 1–5% of SAM |
| SAM, PH organisations | ~113,000–338,000 | 1.13M computer-using establishments, times [A] 10–30% with recurring sensitive exports |
| TAM, PH office-type workers | ~10M | 48.3M employed times [A] ~21% in manager, professional, technician and clerical groups |
| TAM, students (not primary ICP) | ~257,000–514,000 with a CSV-type question a year | 5.14M enrolled times [A] 5–10% |
| Global ceiling | ~450M | Microsoft 365 commercial seats. Far wider than the problem |
| SEA | No reliable figure found | Not estimated |

Inputs:

- **[F]** 1,241,476 PH establishments, 99.63% MSMEs ([DTI, 2024 statistics](https://www.dti.gov.ph/dti-knowledge-hub/dti-statistics)).
- **[F]** 90.8% of establishments use computers, from 2021 PSA data ([reported 2025](https://dailyguardian.com.ph/phl-lags-in-ai-adoption-despite-digital-access-pids-warns/)). **[I]** Applying it to all 1.24M probably overstates micro-businesses.
- **[F]** 48.265M employed in Nov 2025 ([PSA](https://rsso06.psa.gov.ph/sites/default/files/infographics/INFO-2026-013%20Employment%20Statistics%20in%20the%20Philippines%20November%202025.pdf)). The occupation share is my rounding of PSA's [Sep 2025 survey](https://psa.gov.ph/sites/default/files/infographics/September%202025%20Labor%20Force%20Survey_0.pdf).
- **[F]** 5,140,409 higher-education students, AY 2023–24 ([secondary compilation of CHED data](https://educationtracker.org/country-education/philippines/)).

No source measures how many people need to query sensitive CSVs. Every filter above is a guess, so treat the ranges as order-of-magnitude.

**Willingness to pay** is unverified. Power BI and Julius prices show what some people pay for analysis, not what this ICP would pay.

---

## 7. Validation plan

**Screening** (all must be true):

1. Answered a question from a spreadsheet or CSV in the last 30 days, for work or an organisation.
2. The file held personal or confidential details.
3. Does it at least monthly.
4. Is not a developer or data analyst by job.
5. Can describe the last instance.

**Interview questions** (ask about the past; do not pitch first):

1. Tell me about the last time you had to get an answer from a spreadsheet. What was the question?
2. Where did the file come from, and what was in it?
3. Walk me through what you did. Can you show me, with fake or blanked data?
4. How long did it take? What was the hardest part?
5. How did you know the answer was right? Has one been wrong?
6. Did you put any of it into an online tool or AI? What exactly?
7. Is there a rule about that? Who would care if you did?
8. Have you ever *not* done an analysis because of risk, cost or difficulty?
9. What have you tried besides your current way? Why did you stop?
10. What do you or your organisation pay for tools now? Who approves a new one?
11. When did you last lack internet while doing this?
12. (Show the prototype last.) Would you use it on this week's file, right now?

For price, ask for a commitment rather than an opinion: a second session with their real file, an introduction to the approver, or a small pilot fee.

**Channels, one week, aim for 8–10:**

1. CompSciety and other BulSU organisation treasurers and secretaries (maximum 4–5).
2. Seekers Guild member organisations outside your own campus.
3. LGU, barangay and local NGO contacts reachable through BetterBulakan.
4. Family and friends who run a shop or do admin work: ask for one referral each.
5. Facebook groups and LinkedIn posts aimed at bookkeepers, admin staff and NGO M&E officers. Specific groups are **[U]**.

**Decision thresholds** (set before interviewing; **[A]**):

| Result out of 10 | Decision |
|---|---|
| 5+ had a recent, costly instance, 3+ held back or worried because of the data, and 3+ try the prototype on a real file | **Confirms** enough to continue |
| 7+ say Excel or AI chat is fine and name no consequence | **Kills** the privacy framing |
| Pain is real but it is checking answers or cleaning files | **Pivot** to that pain |
| Nobody had no-internet trouble | Drop offline from the problem statement |
| Nobody writes or reads SQL | SQL console is a mechanism, not the value |

---

## 8. Counter-evidence and verdict

Strongest arguments against, in order:

1. **Already solved.** Several free local browser tools exist.
2. **The default is good enough.** Excel is local and offline.
3. **Behaviour contradicts concern.** People upload sensitive data anyway.
4. **Wrong user for the mechanism.** Those who need help do not write SQL; those who write SQL do not need help.
5. **Private and easy do not coexist** in the current design.
6. **Privacy is not the top felt harm.** Inaccuracy is (McKinsey 2025).
7. **Offline need is unevidenced.** I found nothing showing that this ICP analyses data without internet.
8. **Adoption of AI is still shallow** in the workforce (PwC 2025) and low among PH firms (PIDS).

**What would change my mind:** interviews meeting the confirm threshold; a documented employer, donor or client rule that bans upload with no approved alternative; or ICP users trying the existing tools and failing for a reason you can fix.

**Verdict: PIVOT.** **[I]** Reframe from "private SQL in the browser" to **"non-coders get a checkable answer from a sensitive file without the rows leaving their device."** This is still unvalidated. It implies schema-only AI, no result rows sent to the model, and a plain-words check of each answer. Narration of results would then have to be local or templated.

- **Weakest RLSRU link:** Urgent.
- **Most valuable next step:** 5 observed sessions this week where the person redoes their last real task with their current tool, then tries [ExploreMyData](https://exploremydata.com/) or [Duck-UI](https://github.com/caioricciuti/duck-ui) with a dummy copy. If they succeed there, the gap is awareness, not a missing product. If they fail, where they fail is your problem statement.

If you ship it for the hackathon anyway, describe it as a demo of a pattern (local data plus peer-callable datasets), not as a validated market need.
