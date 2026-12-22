# Google Deep Research prompt — RLSRU validation (DataLoom)

**Prepared:** 2026-12-23 · **Standalone** (separate from `RESEARCH-PROMPTS.md`)
**Save the report as:** `research/05-rlsru.md`
**Framework source:** `~/Downloads/Personal notes, open table..md` (Winning
Hackathon Manual: RLSRU matrix, Big 4/MBB check, First Principles 5 Whys, ICP
rules, problem sentence).

Paste everything in the ```text block below into Google Deep Research
(Gemini → Deep Research / Extended Thinking).

```text
You are a skeptical market and problem-validation researcher. Today is December 2026. Cite sources with URLs and dates (prefer 2023–2026: official statistics, consulting research, credible surveys, peer-reviewed studies). Clearly separate FACT (sourced) from INFERENCE from ASSUMPTION, and flag anything you could not verify.

## The idea to validate

"DataLoom" (working name): an open-source, static, browser-only SQL data desk built for the Cognizant Open Agentic Web Challenge hackathon (~2-week solo build, MIT licence, hosted free on Cloudflare Workers). Four modes on one page:
1. SQL console — pick a bundled dataset or upload a CSV, run SQL entirely in the browser (SQLite WASM / sql.js), see a result table, timing, row count, charts, and the SQL; works with no AI key.
2. Offline mode (agent-less) — installable PWA; service worker caches the app shell, WASM and bundled datasets; the SQL console and CSVs work with the network off. The LLM assistant is intentionally disabled offline.
3. Assistant chat (online, bring-your-own-LLM-key) — an OAW agent network writes and runs read-only SQL through site actions and shows the SQL it ran.
4. Bring your data — drop a CSV locally (nothing is uploaded).

Bundled public datasets are also callable read-only by other agent websites via the Open Agentic Web action bridge. The Open Agentic Web community list (260 entries) currently has zero in-browser SQL/CSV/data-analysis sites and zero Philippines-focused sites.

Draft problem statement to validate or falsify (must be re-written in plain words in your final answer):
"People who need to answer questions from CSV/spreadsheet data must choose between uploading sensitive data to online AI/BI tools, paying for heavyweight BI, or doing slow manual spreadsheet work — so they need a private, no-setup way to query data in the browser."

## Your job

Validate the PROBLEM (not the build, not the hackathon fit). Do not assume it is real — actively try to falsify it and report disconfirming evidence first where it exists. Use the four steps below, in this order.

### 1. RLSRU matrix (from a Winning Hackathon Manual)

State all five criteria as a matrix and fill each with evidence, a 1–5 score, a confidence level, and what evidence would falsify your score:

- **Real** — exists in the real world and can be experienced (not just a hypothetical). Who experiences it, where, how often?
- **Large** — many people experience it; how often? Daily problems imply repeat use. Give market-size evidence.
- **Significant** — even if the economy goes down, this would still matter (e.g. food). Is this a must-have or a nice-to-have?
- **Relevant** — how relevant is this problem to the target ICP and to the builder's context (Philippines / Southeast Asia, students and small teams)?
- **Urgent** — what happens if it remains unsolved in 5–10 years? Look for serious or irreversible consequences (e.g. data leaks, leaked sensitive records, opportunity cost, compliance risk).

End section 1 with an overall RLSRU verdict: PASS / WEAK / FAIL on each criterion and the weakest link.

### 2. Check the Big 4 and MBB consulting research

The Big 4 (Deloitte, PwC, EY, KPMG) and MBB (McKinsey & Company, Boston Consulting Group, Bain & Company) spend heavily on research to find what the market needs. Search their published reports and surveys for evidence on this problem. Relevant topics to search (add others you find):
- data literacy and self-service analytics adoption / access gaps;
- spreadsheet and CSV persistence, spreadsheet errors, time spent wrangling data;
- shadow IT and ungoverned data tools; analytics budgets and tool sprawl;
- privacy/sovereignty concerns when employees paste data into cloud AI or upload CSVs to web tools (e.g. bans or policies on ChatGPT/data uploads, leak incidents);
- local-first / edge / in-browser compute trends;
- GenAI data-analysis adoption and trust problems.

For each relevant report: title, firm, year, URL, the key statistic or claim, and whether it supports or contradicts the problem being Real/Large/Significant/Urgent. If you find no usable research on a sub-topic, say so plainly.

### 3. First Principles — 5 Whys

Decompose the problem to first principles with 5 Whys (5–7 levels if needed; from the manual): "Find out what happens → Why it happens → Why #2 happens → …". Distinguish the observed symptom from the underlying cause; focus on the cause. Examples of the chain to test: Why do people still use spreadsheets for analysis? → Why don't they use BI/SQL tools? → Why can't they upload? → Why does that matter?
Then state what a first-principles solution would look like and whether "browser-local SQL + offline + optional AI" addresses the cause or only the symptom.

### 4. Ideal Customer Profile (ICP) and who it is NOT

The manual says: don't cater to everyone — pick what they are NOT as much as what they are. Evaluate at least these candidate ICPs:
(a) analysts, consultants or operations staff at SMEs / NGOs without a BI budget (Philippines / SEA first);
(b) students, researchers or journalists with messy or sensitive CSVs;
(c) developers or data engineers who want an embeddable local SQL workbench or a peer-callable dataset.
For each: pain intensity, frequency (daily/weekly/rare), current workaround (Excel, Google Sheets, Python/pandas/Jupyter, SQLite/Datasette, DuckDB, ChatGPT/Claude uploads, Power BI, Colab), willingness AND ability to pay, who actually holds the budget (buyer vs user), and reachable channels.
Recommend ONE primary ICP and write an explicit "who this is NOT for" list.
Then write the problem statement in this format, understandable by a 5-year-old: "We are solving [problem] for [whom]."

### 5. Alternatives and substitutes

What do people do today, what does it cost, and where does it fail? Compare Excel/Google Sheets, Python/pandas/Jupyter, SQLite/DB Browser, Datasette/Datasette Lite, DuckDB, Observable, ChatGPT/Claude data analysis, Julius AI, Power BI, Google Colab, online SQL playgrounds, and anything else relevant. Is "local-first / in-browser" a want or a nice-to-have? Check whether the Open Agentic Web list (https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md) already contains a direct equivalent.

### 6. Market sizing — TAM, SAM, SOM

Give sourced estimates with explicit assumptions (start from SOM as the manual suggests: who you can reach first). Include numbers for spreadsheet/data workers, SMEs or students in the Philippines / SEA, and global equivalents. Flag where data does not exist.

### 7. Validation plan with humans

The manual says: "First of all, ask." Provide:
- 3–5 screening criteria and 8–12 interview questions for the recommended ICP covering: what they already do, what they need, what they would actually pay, and who the buyer is;
- 3–5 concrete channels to recruit 5–10 interviews in the Philippines / online within one week (campuses, group chats, communities, LinkedIn/Facebook, student orgs);
- what answer would kill the idea and what answer would confirm it.

### 8. Counter-evidence and final verdict

List the strongest arguments that this problem is NOT real/large/significant/relevant/urgent. What would change your mind? Finish with a clear **GO / NO-GO / PIVOT** recommendation, naming the weakest RLSRU link and the single most valuable next validation step.

## Output format

Markdown report with sections 1–8. Use tables for the RLSRU matrix, the Big 4/MBB scan, the ICP comparison, the alternatives matrix and TAM/SAM/SOM. Every factual claim gets a source URL and date. Keep inference and assumption visible. Be direct and skeptical — never pad to make the idea look good.
```
