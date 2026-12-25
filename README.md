# DataLoom

**Local-First Security, Compliance & Vulnerability Evidence Triage Workbench**

DataLoom is a zero-upload, browser-local DuckDB-WASM compliance and vulnerability
triage desk for the Cognizant **Open Agentic Web Challenge** (Devpost 32026). It
uses Open Agentic Web split execution to enrich private access and
scanner CSVs against a pinned CISA KEV snapshot and compliance-control reference
without ever letting a private row leave your tab.

> Raw rows never leave DuckDB-WASM; optional BYOK transmits only column schemas
> and aggregate metadata, inspectable byte-for-byte before sending.

## Job and ICP

When an ISO 27001, SOC 2, or PCI DSS v4.0.1 audit — or a CISA KEV
active-exploitation alert — hits, reconcile messy HRIS, IAM, and
vulnerability-scanner CSV exports locally in the browser, cross-check them
against public threat and compliance catalogs, record independent reviewer
decisions, and export a SHA-256 audit receipt evidence pack.

**ICP:** solo/lean DevSecOps engineers, IT-Operations/Security leads, GRC
analysts, and fractional vCISOs / ISO 27001·SOC 2 consultants serving
20–250-person software, SaaS, fintech, healthtech, and IT-services firms
(globally + Metro Manila/Cebu tech hubs). Buyer = CTO, CISO, VP Eng, or
fractional vCISO/auditor; user = DevSecOps / IT-ops / GRC analyst / dept owner.

**NOT for:** micro-enterprises; Fortune 500 / large contact-center BPO floors
behind Purview DLP + VDI; small PH NGOs; non-technical generalists.

## Wedge — five features (MVP scope)

1. **Zero-upload local triage engine — DuckDB-WASM + two guided presets**
   - **Preset A — User Access Review (UAR):** join `hris_roster.csv`
     (active/terminated dates) against `iam_entitlements.csv` (AWS/GitHub/SaaS
     roles) → flag orphaned terminated accounts, unapproved privileged
     accounts, dormant >90-day logins, IT self-review conflicts. Maps to
     ISO 27001:2022 A.5.18, SOC 2, PCI DSS v4.0.1 Req 7.2.4.
   - **Preset B — Vulnerability/SBOM triage:** Trivy/scanner CSV (host,
     internal_ip, package, cve_id, severity) → dedupe findings locally →
     isolate public `cve_id` strings.
2. **Split-execution OAW Action Bridge — two live static origins**
   - Site 1 **dataloom-desk** (`desk/`): private tables stay in browser memory;
     typed site actions `load_local_table`, `run_deterministic_audit`,
     `extract_sanitized_lookup_keys`, `commit_reviewer_signoff`,
     `finalize_audit_pack` (irreversible → confirmation gate); OAW Profile 0.3
     manifest / network / `.well-known` / CORS.
   - Site 2 **dataloom-intel-peer** (`intel-peer/`, independent origin):
     read-only public actions via `bridge/action-bridge.html` backed by the CC0
     CISA KEV catalog (~1.86 MB public JSON) + a structured compliance control
     reference (ISO 27001:2022 Annex A 5.18/8.2, PCI DSS v4.0.1 7.2.4, PH NPC
     Circular 2022-01 fine tiers).
   - OAW cross-origin **consent card** displays the exact outbound payload
     before calling the peer (only CVE IDs / control codes; zero emails,
     hostnames, internal IPs, or raw rows).
3. **Egress firewall + schema-only BYOK assistant** — optional BYOK drawer
   (OpenRouter / OpenAI-compatible) with a schema-only guardrail
   (column names, types, counts, public finding IDs, preset SQL and receipt
   metadata; never raw rows) and an Outbound Payload Inspector showing exact
   bytes transmitted (0 bytes to any LLM in zero-key mode; the peer receives only
   the sanitized CVE/control payload after consent; 0 raw PII rows in BYOK mode).
4. **HITL Decision Ledger + irreversible sign-off gate** — per finding:
   RETAIN / REVOKE / REMEDIATE / ACCEPT_RISK + rationale and reviewer identity
   (flag IT self-review); OAW confirmation gate on `finalize_audit_pack`.
5. **SHA-256 Audit Receipt + zero-key demo** — export an Audit Receipt
   (Markdown + CSV + JSON) with SHA-256 hashes of raw input files, executed
   DuckDB SQL, peer KEV/control snapshot version, reviewer decisions and
   timestamps. **Zero-Key Judge Demo Mode** runs the whole workflow on synthetic
   datasets with no API key. The planned reusable `oaw-duckdb-split-bridge`
   package is not extracted yet.

**Out of scope / dropped:** Pyodide and Python console; sql.js (replaced by
DuckDB-WASM); browser-local LLM weights; offline-first headline (quiet static
caching only); "manifest auditor" framing; NGO templates; dataset marketplace;
multi-GB data (scope: 1k–500k-row operational CSVs); replacing Vanta/Drata.
Avoid "Zero Data Retention" / "100% private AI" / "SOC 2 / ISO 27001 / NPC
certified" claims.

## Architecture

```
dataloom/
├── desk/             ← Site 1: dataloom-desk (private triage workbench)
│   ├── lib/          ← duckdb-engine.js, presets.js, sanitize.js, receipt.js,
│   │                   peer-client.js, workbench.js
│   ├── vendor/duckdb/ ← vendored DuckDB-WASM (bundle + worker + gzip wasm)
│   ├── data/synthetic/ ← synthetic HRIS / IAM / Trivy CSVs
│   ├── agent-manifest.json  dataloom_desk.hocon  links.json  .well-known/  bridge/
│   └── tests/*.test.mjs
├── intel-peer/       ← Site 2: dataloom-intel-peer (separate origin, read-only)
│   ├── data/cisa-kev.json  data/controls.json  data/snapshot.json
│   ├── lib/catalog.js  agent-manifest.json  dataloom_intel_peer.hocon
│   ├── .well-known/  bridge/  runtime/
│   └── tests/*.test.mjs
├── scripts/          ← serve_site.mjs (wasm MIME), check-all.mjs, build-networks.mjs
├── docs/             ← submission, demo script, deployment, UI audit, screenshots
└── .github/workflows/ci.yml
```

**Data flow:** bundled synthetic CSV load → DuckDB-WASM → preset SQL → findings →
reviewer decisions → sanitized keys → consent card → peer read-only action → local
KEV/control display → SHA-256 Audit Receipt export. Nothing private leaves the
tab; the peer sees only public CVE IDs and control codes.

**Hosting:** two Cloudflare Workers static-assets deploys (desk + intel peer)
over HTTPS; `_headers` sets `Access-Control-Allow-Origin: *` on agent files and
the sandbox-worker CSP. Assets-only deploy, no Worker script.

**OAW caveat:** the cross-origin action bridge is an OAW extension (spec §3.2;
cross-site action transport is outside the minimum profile). Required portable
network publication + peer loading are implemented separately; `check_site.mjs`
must pass on both origins independently of the extension, and
`check_partner.mjs` covers the peer path.

## Status (2026-12-25)

- [x] Registration (Devpost 32026)
- [x] Repo bootstrapped from the official `agentify-website` templates + runtime
- [x] Decisions locked (2026-12-23): Google wedge, DuckDB-WASM, two static
      origins, MIT, schema-only BYOK, zero-key demo
- [x] Data core (vendored DuckDB-WASM + synthetic CSV load + Preset A UAR)
- [x] Preset B vuln/SBOM triage + six desk site actions + OAW network
- [x] Intel peer site (CISA KEV + controls) + consent card + bridge
- [x] Egress firewall + schema-only assistant + HITL ledger + Audit Receipt
- [x] Local gates: `node scripts/check-all.mjs` passes (9 tests); official
      `check_site.mjs --local-site --scripted-only` PASS on both origins;
      `check_partner.mjs` OK for the desk → peer path (local HTTP only)
- [x] Deploy both origins to HTTPS (Cloudflare Workers static assets) via GitHub Actions; live conformance PASS on both origins + partner OK (redesigned UI live in run `51770519780`)
- [ ] Real-key official conformance run (default router is OpenRouter; run with `CONFORMANCE_OPENROUTER_API_KEY`)
- [ ] Submission assets (video recorded by entrant, Devpost form) + submit

**Old WIP archive:** the earlier sql.js/Pyodide D1 spike is moved out of the
repo to `~/projects/dataloom-archive/wip-sqlite-2026-12-23/` (`NOTE.md` there).
Delete that folder when the project finishes (user directive 2026-12-23).

## Read first

- `CONSTRAINTS.md` — canonical deadline, gates, submission requirements
- Full plan: `../hackathon-research/cognizant-oaw-2026/PLAN.md`
- Builder brief: `../hackathon-research/cognizant-oaw-2026/AGENT-PIVOT-PROMPT.md`
- Research prompts: `docs/research-prompts.md` (4 technical prompts → save
  reports as `research/01-engine.md`, `research/02-control-data.md`,
  `research/03-landscape.md`, `research/04-threat-model.md`) and
  `docs/research-prompt-rlsru.md` (`research/05-rlsru.md`)
- OAW spec, checker, and starter kit:
  https://github.com/cognizant-ai-labs/agentic-web (clone at
  `../hackathon-research/cognizant-oaw-2026/agentic-web`)

## Live deployment

- Desk: **https://dataloom.kuyacarlo.dev/**
- Intel peer: **https://dataloom-peer.kuyacarlo.dev/**
- Repository: **https://github.com/kuyacarlo/dataloom**

Deploys run through GitHub Actions (`.github/workflows/deploy.yml`) using
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. The
workflow runs checks, deploys the peer, configures the desk for the production
peer origin and rebuilds its networks, deploys the desk, then runs the official
live `check_site.mjs` and `check_partner.mjs` checks on the deployed HTTPS
origins. See `docs/DEPLOYMENT.md`.

## Run locally

Requires Node 22+. Use `scripts/serve_site.mjs` (the upstream OAW copy lacks a
`.wasm` MIME mapping; the desk loads gzipped DuckDB-WASM in the browser).

```sh
node scripts/serve_site.mjs intel-peer --port 8098
node scripts/serve_site.mjs desk --port 8099
```

Open `http://127.0.0.1:8099/` for the landing page, `http://127.0.0.1:8099/workbench.html` for the workbench, `http://127.0.0.1:8099/assistant.html` for the assistant, and `http://127.0.0.1:8098/` for the peer. Full local checks and one-origin conformance:

```sh
node scripts/check-all.mjs
node --test "desk/tests/*.test.mjs" "intel-peer/tests/*.test.mjs"
node ../hackathon-research/cognizant-oaw-2026/agentic-web/conformance/check_site.mjs \
  http://127.0.0.1:8098/ --local-site --scripted-only --chrome <path-to-chrome>
node ../hackathon-research/cognizant-oaw-2026/agentic-web/conformance/check_site.mjs \
  http://127.0.0.1:8099/ --local-site --scripted-only --chrome <path-to-chrome>
node ../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/check_partner.mjs \
  http://127.0.0.1:8098/dataloom_intel_peer --origin http://127.0.0.1:8099
```

For the real-key conformance run, source the gitignored `.env` (`OTARI_API_KEY`)
without printing it and set `CONFORMANCE_OTARI_API_KEY`. See `docs/DEPLOYMENT.md`
for the two-origin production URL steps and `docs/SUBMISSION.md` /
`docs/DEMO-SCRIPT.md` for the submission pack.

## Pitch, slides, and gallery

- Slide deck (Marp source + rendered): `pitch/slides.md`, `pitch/slides.pdf`, `pitch/slides.html`, `pitch/rendered/`
- Pitch scripts, Q&A, judging map: `pitch/PITCH.md`
- Slide outline: `pitch/slides-outline.md`
- Live screenshot gallery: https://dataloom.kuyacarlo.dev/gallery
- Gallery source and images: `desk/gallery.html`, `desk/gallery/`

## License

MIT — see `LICENSE`.
