# Google Deep Research prompts — DataLoom

Prepared 2026-12-23. Paste each prompt separately into Google Deep Research
(Gemini "Deep Research"); ask it to return a sourced markdown report. Prefer
prompt 1 first — it unblocks D1 (engine choice). Save the returned reports as
`research/01-engine.md`, `research/02-datasets.md`, `research/03-landscape.md`,
`research/04-sql-guard.md` in the build repo (`~/projects/dataloom/`).

**Problem validation is a separate, standalone prompt** (RLSRU matrix + Big 4/
MBB check + First Principles 5 Whys + ICP): `./RESEARCH-PROMPT-RLSRU.md` →
save the report as `research/05-rlsru.md`.

---

## Prompt 1 — In-browser SQL engine + offline PWA + Cloudflare Workers static assets

```text
You are a technical research assistant. Today is December 2026. Research with sources: prefer official docs, repositories, release notes and measured benchmarks. Give URLs and publication/access dates, and flag anything you could not verify.

Context: I am building "DataLoom" (working name), an open-source, static, client-only web app for a hackathon (Cognizant Open Agentic Web Challenge). Visitors load CSV datasets (bundled or their own), run SQL entirely in the browser, and view tables and charts. An optional assistant (bring-your-own LLM key) writes SQL for them. Requirements: no backend, no paid services, hosted free on Cloudflare Workers static assets. It must also have an agent-less offline mode: an installable PWA, service-worker-cached app shell, working with the network off. Target: desktop Chrome first, modern Safari/Firefox fallback. Build window: about two weeks solo.

Answer these questions:

1. In-browser SQL engines — compare sql.js (SQLite WASM), DuckDB-WASM, PGlite (Postgres WASM), AlaSQL, and any other credible 2026 option. For each: latest version and release date, licence, maintenance activity, download/WASM size (minified + gzipped if known), memory needs, browser support, whether SharedArrayBuffer / COOP-COEP headers are required, SQL feature coverage (CTEs, window functions, joins, JSON), practical performance on 10k–1M-row CSVs, and how to bundle the WASM locally (no CDN).
2. Running the engine in a static plain-HTML/ES-module site (or a light build): loading WASM via Vite/Astro/esbuild vs plain files, Web Worker execution, CSP and Trusted Types compatibility of WASM (wasm-unsafe-eval), cross-origin isolation requirements, and pitfalls to avoid.
3. Offline / PWA: best service-worker caching strategy for an app shell containing multi-MB WASM plus bundled datasets; persistence options for user-uploaded datasets (OPFS, IndexedDB, localStorage) including quotas and eviction behaviour in Chrome/Firefox/Safari; PWA installability requirements; how service workers interact with automated browser checks (Playwright / headless Chrome) and how to avoid breaking them.
4. Cloudflare Workers static assets (2026): how to deploy an assets-only project with wrangler.jsonc (exact config shape), whether `_headers` works there for setting `Access-Control-Allow-Origin: *` on selected files, per-file size limits, compression/range handling for .wasm, custom domains and workers.dev availability, and any gotcha serving WASM or service workers.
5. Bottom line: which engine + storage + offline architecture would you choose for a 2.5-week solo build, and what should I verify first? Include a comparison table, a risk list, and a fallback if the first pick fails.

Output a structured report: comparison table → detailed sections → recommendation. Cite a source for every factual claim; mark anything you could not verify as "unverified/assumption" rather than guessing.
```

---

## Prompt 2 — Candidate bundled open datasets (Philippines-first)

```text
You are a data-research assistant. Today is December 2026. Cite official sources/URLs and state access dates.

Context: DataLoom is a browser-only SQL workbench where visitors query bundled CSV datasets or their own CSVs. I need 3–5 datasets committed as small CSV snapshots in an MIT-licensed repo, each with source/attribution notes. At least two must be Philippines-focused (the Open Agentic Web community list has zero PH-focused sites — a differentiator). Datasets should be openly licensed for redistribution with attribution, small enough to bundle (roughly 100 rows to 300k rows; under ~2 MB), have clear columns, and support interesting questions.

Research and recommend:

1. PSA (Philippine Statistics Authority) 2020 Census of Population and Housing (2020 CPH) population by region (and ideally by province): where to download officially (URL/format), licence/attribution terms, exact column names, size, last update, whether the file can be redistributed in a public repo.
2. PSA inflation / CPI time series (headline, ideally by commodity group): official source (PSA OpenSTAT or similar), direct download/API URL, licence, columns, coverage (e.g. 2018–2026?), size, update cadence.
3. World Bank Philippines indicators (e.g. population SP.POP.TOTL, GDP NY.GDP.MKTP.CD, GDP per capita): API endpoint and an example URL returning CSV/JSON, licence (CC BY 4.0?), columns, coverage 1960–latest.
4. One or two additional non-PH global open datasets with clean licensing and compelling demo stories (e.g. OWID CO2/energy, global temperature, world population) — official download URLs only.
5. For each final candidate: 3 example analytic questions a user could ask in SQL, the exact download link you verified, the licence/attribution line to copy, schema, update date, and known data caveats (missing values, definition changes, revisions).

Check for: API pagination/rate limits, file encodings, whether the "open data" site needs JavaScript or login, redistribution restrictions (e.g. PSA terms), and whether a fresher release exists than the classic 2020/2021 datasets. Prefer the most recent official release you can verify.

Output: a table comparing 5–7 candidates, then per-dataset detail blocks, then a final recommended trio with licences and exact source URLs.
```

---

## Prompt 3 — Prior art and positioning (in-browser / local-first SQL analysis)

```text
You are a product-research analyst. Today is December 2026. Cite sources and dates.

Context: "DataLoom" is a hackathon submission for the Cognizant Open Agentic Web Challenge: a static, open-source, browser-only SQL workbench (load a CSV or bundled public data → run SQL locally → tables/charts; optional BYOK LLM assistant that writes SQL; installable PWA with an agent-less offline mode; callable by other agentic websites). I need to understand the existing landscape before locking UX and pitch.

Research:

1. Browser/local-first data tools and how they compare: SQLime / sql.js, Datasette (and Datasette Lite), Observable notebooks, DuckDB-WASM demos, Evidence, JupyterLite, and any others you find (2020–2026). Which are real products with traction vs demos? What do users praise and complain about? Include pricing, data-privacy stance, UX patterns (SQL editor, schema browsing, charts, CSV import) and limits.
2. Conversational data analysis products: ChatGPT / Claude data analysis, Julius AI, Hex Magic, Deepnote, Rows/Equals, Databricks AI/BI — what UX keeps the SQL transparent, what trust/privacy concerns exist, why users distrust "black box" answers, and what those products do about uploading sensitive data.
3. "Chat with your CSV" open-source projects on GitHub: find popular ones (2023–2026), note stars, stack and common failure modes (text-to-SQL accuracy, schema limits, big files).
4. The Open Agentic Web community list (https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md) — confirm whether any entry is a data analysis / SQL / CSV / analytics workbench; summarise the closest adjacent entries and why none is a direct clone.
5. What would make a small, two-week, solo "in-browser SQL data desk" distinctly valuable (local-first + public data + agent-callable reads)? Suggest 3–5 concrete positioning angles and 3–5 features that would make reviewers take notice versus generic "chat with CSV".

Output: a competitor matrix, a short synthesis of gaps and opportunities, and a recommended one-line pitch plus 3 differentiators with evidence.
```

---

## Prompt 4 — Safe read-only text-to-SQL in the browser (guard design)

```text
You are a security engineer researching defensive design. Today is December 2026. Cite primary sources.

Context: DataLoom runs SQL in the visitor's browser against a local SQLite database (via sql.js / SQLite WASM) over bundled or user-uploaded CSVs. An AI agent (possibly from a third-party model provider) writes SQL that the website runs through a `website_run_sql` site action. Requirements: queries must be strictly read-only; results capped; data never leaves the browser except the chat prompt itself; no server.

Research and recommend a concrete guard design:

1. SQLite read-only enforcement available from WASM builds (sql.js / wa-sqlite / others): does the JS API expose an authorizer callback? Can I set `PRAGMA query_only = ON` or open a read-only handle? What do actual libraries support versus what SQLite docs imply? Cite API docs/source.
2. Application-level validation: parsing SQL to enforce a single statement + only SELECT/WITH; pitfalls of regex/naive checks (comments, CTE names, `;`, Unicode, `WITH ... DELETE`, `EXPLAIN`, `VACUUM`, `ATTACH`, `PRAGMA`, `load_extension`, temp tables, recursive queries). Recommend a library or robust client-side approach.
3. Resource limits: statement timeouts / interrupt (`db.interrupt()`?), row and byte limits, huge cross joins, memory limits, recursion depth — how to implement and what numbers to pick for a UI.
4. Prompt-injection and data-exfiltration risks: CSV cells and column names are untrusted text that can contain instructions ("ignore previous...", exfiltration requests); risks when a model sees sample rows; defenses (schema-only context, sampling, delimiters, tool-result framing, output filtering). Also: risks of the page's own API key leaking to other origins, localStorage/cookie concerns.
5. UX patterns that build trust: showing the executed SQL, row counts, "explain this query", error messages; how leading products present generated SQL.
6. Recommended minimal guard for a hackathon build (checklist/pseudocode) plus realistic known limitations to disclose honestly.

Output: threat-model table → concrete controls (with API names and docs links) → recommended checklist → limitations. Prioritise claims verified against current libraries/docs; mark uncertainty.
```
