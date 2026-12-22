# DataLoom

**Ask your data — in your browser, on the open agentic web.**

DataLoom is an in-browser SQL data desk built for the Cognizant **Open Agentic
Web Challenge** (Devpost 32026). Drop a CSV or pick a bundled public dataset,
ask in plain language; the agent network writes and runs SQL **locally in the
browser** and shows the table, chart, and the SQL it ran. Data never leaves the
tab.

## Status (2026-12-23)

- [x] Registration (Devpost 32026)
- [x] Repo bootstrapped from the official `agentify-website` templates + runtime
- [x] Internal schedule: **submit before EoY**, recheck by Jan 3 (see
  `CONSTRAINTS.md`)
- [x] Decisions: **Cloudflare Workers static assets**; **agent-less offline
  mode (PWA)** added; name `DataLoom`; peer-sharing on
- [ ] Data core (sql.js + CSV loader + guarded `run_sql`)
- [ ] Site actions + agent network (`data_guide` + `sql_analyst`)
- [ ] Deploy + official conformance check PASS
- [ ] Submission assets + video

## Read first

- `CONSTRAINTS.md` — canonical deadline, gates, submission requirements
- Full plan: `../hackathon-research/cognizant-oaw-2026/PLAN.md`
- Research prompts (Google Deep Research):
  `../hackathon-research/cognizant-oaw-2026/RESEARCH-PROMPTS.md`
  (engine/PWA · PH datasets · landscape · SQL guard)
- Spec: https://github.com/cognizant-ai-labs/agentic-web (clone at
  `../hackathon-research/cognizant-oaw-2026/agentic-web`)

## Design (target)

- **Modes:** SQL console (no key needed) · **offline PWA, agent-less**
  (service-worker cached shell + datasets; SQL console and uploads work with no
  network) · assistant chat (BYOK via the official runtime, online only) · CSV
  upload (local parse, nothing uploaded)
- **Agents:** `data_guide` (front) + `sql_analyst` (specialist)
- **Site actions:** `list_datasets` (read), `describe_dataset` (read),
  `run_sql` (read, guarded: single SELECT/WITH only, capped rows),
  `select_dataset` (write, reversible)
- **Peers:** read actions shared through the action bridge; `links.json`
- **Hosting:** **Cloudflare Workers static assets** (HTTPS) with CORS `*` on
  agent files; PWA `sw.js` + `manifest.webmanifest` same-origin

## Run locally

```sh
node ../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8099
```

(Requires Node 22+; the official conformance checker is at
`../hackathon-research/cognizant-oaw-2026/agentic-web/conformance/check_site.mjs`.)

## License

MIT — see `LICENSE`.
