> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d6012c930ffenc5E2G3nlKKbXT`
> - **Timestamp:** `2026-12-23T06:46:32.226+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from assistant message `msg_29feedc15001JtCkftrEb7E27u`, part 1.

---

# T3 — Agent-callable public data layer (OWA-native)

**Target:** publish read-only public datasets (PH-first) as an OAW agent network whose actions are shared over the action bridge so peer agentic sites can query them. Primary user: developer / agent-builder.
**Read-only research; no files modified.** Local facts verified from `PROBLEM-STATEMENT.md`, `PLAN.md`, `CONSTRAINTS.md`, `live-snapshot-2026-12-23.md`, `agentic-web/docs/{agentic_websites.md,worldwide_agentic_web_mvp_spec.md}` on 2026-12-23. Web search tool was down (`HTTP 402`); external facts below were fetched directly on 2026-12-23.

---

## 1. Problem statement

> **We are solving** "agents and agentic websites cannot easily get verified, structured public data (starting with Philippine statistics) as a callable action, so they guess or hand-copy CSVs" **for** developers building on the open agentic web.

---

## 2. RLSRU (1–5, disconfirming evidence first)

| Criterion | Score | Confidence | Disconfirming evidence (first) | Supporting evidence | What would falsify the score |
|---|---|---|---|---|---|
| **Real** | 2 | Med-High | **[FACT]** Agents already reach public data directly: multiple OAW sites query openFDA, Open Food Facts, OpenAlex, Crossref with no key (directory, 2026-12-23). **[FACT]** World Bank API returns PH population JSON with no key (66 records; lastupdated 2026-12-16; fetched 2026-12-23). **[FACT]** MCP — supported by Claude, ChatGPT, VS Code, Cursor — is the standard for data/tools, and the OAW spec itself says "Support MCP as the baseline interface for tools and data" (`worldwide_agentic_web_mvp_spec.md` §3.1, fetched 2026-12-23). | **[FACT]** 0 of ~260 OAW directory entries mention Philippines/Filipino; 0 mention "dataset" (local count, 2026-12-23). **[FACT]** No discovery layer for datasets inside the OAW bridge; peer calls require user consent per contact (spec §3.2) and run on the caller's model/router. | 3+ agent builders describe being blocked from a PH dataset in the last 30 days and a workaround they used. |
| **Large** | 2 | Med | **[FACT]** The addressable audience is one contest cohort: 8,119 participants (live snapshot, 2026-12-23) and ~260 published sites. **[FACT]** 162/~260 entries already say "callable by peers" — supply of peer-callable actions exceeds any demonstrated demand. **[INFERENCE]** Most entrants stop shipping after judging. | **[FACT]** MCP Registry is real and active: preview 2025-09-08, API freeze v0.1 2025-10-24, 7.6k stars; live servers published 2026-12-19 (github.com/modelcontextprotocol/registry, fetched 2026-12-23) — proves category demand exists on MCP, not on OAW bridge. | Logs show >10% of listed sites calling a third-party data action. |
| **Significant** | 1 | Med-High | **[FACT]** Free, canonical, zero-key substitutes exist (World Bank API above; official PH portals; MCP servers). **[FACT]** Zero revenue model; static hosting only. **[INFERENCE]** A middleman data layer adds an LLM hop and token cost on the caller's key for something a direct fetch does cheaper. | Data is free to republish; a curated, citation-returning snapshot is a convenience, not a must-have. | Someone pays for access, SLA, or freshness. |
| **Relevant** | 4 | High | PH resident + PH open data is a genuine local edge; solo-builder feasible on Cloudflare static assets. | Strong fit with OAW spec's peer-composition idea and with "Potential Impact" rewarding community tools (live snapshot, 2026-12-23). | — |
| **Urgent** | 1 | High | **[FACT]** No 5–10-year harm: public data availability and agent access are improving, not degrading. | — | A rule/donor mandate requires machine-readable, cited PH statistics. |

**Overall: 2.0/5 → NO-GO as a standalone problem.** **Weakest link: Significant** (free substitutes, no buyer); Real is a close second (access is not the bottleneck). Verdict: **PIVOT-variant** — keep as a feature/community artifact, not as the pitch thesis.

**Why the current problem statement fails:** the pain is not data *access*; it is **trust and schema friction** (stale numbers, unclear licence, unsourced figures). The spec's own guidance points data at MCP, not at a peer network.

---

## 3. Big 4 / MBB scan

- **Not available this session:** web search returned HTTP 402; no fresh Big 4/MBB report on agent-callable public data demand was retrievable. I found **no usable consulting research that validates T3** — label as an evidence gap, not as support.
- Closest cited evidence (from `~/Downloads/dataloom-problem-validation.md`, 2026-12-23; not re-fetched): **KPMG/Univ. of Melbourne 2025** (48–49% of employees upload sensitive material to public AI); **BCG Jun 2025** (54% would use AI without authorisation); **Bain May 2025** (data security is a top adoption barrier); **McKinsey State of AI Nov 2025** (inaccuracy reported as an AI harm 30% vs privacy 11%).
- **Implication:** the one finding that helps T3 is McKinsey's (inaccuracy beats privacy) → it favours a *deterministic, cited, verified number* service over a generic "data commons".

---

## 4. First Principles — 5 Whys

- **Symptom:** an agent answers a PH statistic from memory, stale, or wrong; or a builder spends hours wiring a CSV.
- **Why?** Data is published as files and human pages, not as typed, callable functions with provenance.
- **Why?** Agencies optimise portals for human readers, not machine contracts.
- **Why?** No maintained contract/identity for "dataset-as-action" in the browser agentic web; no incentive to keep one.
- **Why?** Demand hasn't materialised: agents default to model memory or generic search, and builders who actually care about numbers already call official APIs.
- **Root cause:** access to raw data is *not* scarce; **verification** is. A first-principles solution returns a small, typed answer with source, date, licence and hash (deterministic code computes the number; the model only picks the lookup) — not a CSV viewer or a general dataset registry.

---

## 5. ICP

- **Is:** a developer who shipped an agent / MCP client / OAW site in the last 90 days, on a browser-only or no-backend stack, who needed PH or SEA public statistics at runtime and cares that numbers are cited; self-serve, wires JSON actions, reads schemas.
- **Is NOT:** enterprise data engineers (warehouse/BI), analysts using Power BI/Databricks, one-off students pulling a Kaggle CSV, ML researchers needing bulk data, real-time feeds, no-code users, data custodians/agencies.
- **Buyer vs user:** user = the builder; **buyer = the builder's self-serve time (no budget)**, or the contest judge/community. **Ability to pay: low; willingness to pay: low** (free canonical APIs exist). **[ASSUMPTION]** — validate via interviews.
- **Channels (reachable in 1 week):** (1) Data Engineering Pilipinas (~38k, per `PROBLEM-STATEMENT.md`); (2) PythonPH / DEVCON Philippines meetups + Discord; (3) Eskwelabs alumni networks; (4) direct outreach to the 162 peer-callable OAW builders via their published `network.json`/repos; (5) LinkedIn "AI engineer / agent" Manila–Cebu–Singapore.
- **Screening (5–10 interviews, ≤1 week):** shipped an agent/LLM tool in last 90 days; used a public dataset at runtime; not a student one-off; can describe the last concrete instance unprompted.

---

## 6. Alternatives & substitutes

| Alternative | Cost | Local? | Strength | Where it fails |
|---|---|---|---|---|
| Official REST APIs (World Bank, openFDA, OpenAlex) | Free | No | Canonical, no key, verified live | Need per-source schema/aggregation code; no PH-local granularity |
| MCP Registry + servers | Free | Yes | Standard clients; discovery built in | No PH dataset curated into OAW action form |
| PH portals (data.gov.ph, openstat.psa.gov.ph) | Free | No | Official source | **FACT:** data.gov.ph returned only its title to fetch; openstat.psa.gov.ph returned **403** to a non-browser client (2026-12-23) — bot-unfriendly |
| CSV on GitHub / Kaggle / HF | Free | Yes | Simplest | Stale, no citation/hash, no action contract |
| Existing OAW oracles (Mzigo Price Oracle, CMS Rate Oracle, LotGate, Pricing Beacon, Cek Izin Pindar, Recalled?, Counterparty Check, Readout) | Free | OAW only | Proven pattern; action bridge + MCP | Domain-specific, not PH |
| Registries (Agent Atlas, Rayo, Pinned, Fresh Catch) | Free | Yes | Discovery exists | No dataset lookup for PH |
| Generic LLM / web search | Token cost | No | Zero setup | Unsourced, hallucinated numbers |

---

## 7. TAM/SAM/SOM (bottom-up; SOM first)

- **SOM (6 mo):** **5–20 calling developers, 0 revenue** — **[ASSUMPTION]** ~1,000 exposures via OAW directory + PH dev posts → 3–5% wire one call. Measure by bridge request logs.
- **SAM:** ~8,119 challenge participants **[FACT, snapshot 2026-12-23]**; ~162 peer-callable sites × 1–3 builders ≈ **160–490 OAW builders [ASSUMPTION]**; plus PH/SEA LLM-app devs (unmeasured).
- **TAM:** developers using MCP clients globally — **unknown; registry count not fetched** (paginated API; 7.6k stars only).
- **Monetary value of SOM:** **$0** — no pricing path; value is visibility/grants, not revenue.

---

## 8. OAW hackathon fit

- **Spec use:** `agent-manifest.json`, `.well-known`, HOCON network, read-only site actions (`list_datasets`, `describe_dataset`, `query_series`), peer bridge with `callerOrigins:["*"]`, `links.json`, plus optional `/mcp` door (spec puts MCP as the baseline for data). Peer calls run on the **caller's** model/router and require consent (spec §3.2) — zero serving cost, but friction and context cost.
- **Demo:** "PH Data Commons" — 3 committed datasets (PSA population by region 2020; PSA CPI/inflation; World Bank PH indicators) + 3 read actions + a second-origin partner page that asks for "population of Region III, 2020" after a consent card and gets a cited, hashed answer.
- **Rubric:** *Quality of the Idea* ≈ **2.5–3/5** — 16 of ~260 entries already call themselves "oracle"; 162 are peer-callable, so "callable data" is not non-obvious; "no PH entry" is a hook, not a moat. *Potential Impact* ≈ **2/5** — the rubric asks for "a real problem for a real audience … based on what's demonstrated"; agent-builder demand is unshown and no buyer exists. By contrast the human-facing reporting workbench has **0 hits** in the directory (distinct), a specific ICP, and a complete product surface (helps *Design*). **The rubric favours the workbench as the product, with callable datasets as the shared community artifact.**
- **Minimal artifact before EoY (Dec 31):** *inside DataLoom*, not standalone — datasets + 3 read actions + bridge + `links.json` + one partner demo page; must still pass `check_site.mjs` P1–P6. A standalone data site adds its own conformance/page/chat surface (1–2 extra days) and risks the 2026-12-30 freeze. **Variations:** *data commons* → NO-GO standalone (subsumed by DataLoom); *MCP endpoint* → crowded (MCP Registry), only as a secondary door; *registry/lookup* → NO-GO (Agent Atlas, Rayo, Pinned, Fresh Catch, MCP Registry already occupy it).

---

## 9. Verdict, key question, interview questions

**Verdict: PIVOT-variant (NO-GO as standalone).** Ship the datasets as **one DataLoom feature and community artifact** (peer-callable, cited, hashed answers), and lead the pitch with the browser reporting workbench (0 directory hits). Do not claim agent-builder demand until interviews support it.

**Single most valuable validation question:** *"Tell me about the last time you needed a Philippine public statistic inside something you were building — what did you actually do, and what did it cost you?"* — **Falsifier:** no concrete instance, or they just called the World Bank API / downloaded a CSV with no friction.

**Interview questions (past behaviour, no pitching first):**
1. What was the last agent or LLM tool you shipped, and what data did it need?
2. Where did that data come from? Show me the code or page. How long did it take?
3. What did you try first, and why didn't you use it?
4. What went wrong — format, missing API, staleness, licence, no citation?
5. How did you verify a number the agent returned was correct? Has one been wrong?
6. When did you last call a tool another site published (MCP/bridge)? What made you trust it?
7. Who paid for the tokens on that call?
8. If a peer site answered with the number, source, date and SHA-256, what else would you need before trusting it?

---

**Assumptions not yet verified:** agent-builder segment size and demand; willingness to pay; PH portal accessibility by machine; post-contest retention of OAW builders. **HITL next step:** run 5–8 interviews through channels (1)–(4) before committing any distinct build beyond the DataLoom artifact.