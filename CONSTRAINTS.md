# CONSTRAINTS — Open Agentic Web Challenge (Cognizant)

Binding for the submission. One canonical deadline, explicitly converted.

## Canonical deadline

**Monday, January 11, 2027, 8:00 AM Pacific Time**
= **Monday, January 11, 2027, 16:00 UTC**
= **Tuesday, January 12, 2027, 00:00 GMT+8 (Manila)** ← use this in chat/logs

- Submission period: Nov 11, 2026 20:00 PT → Jan 11, 2027 08:00 PT
- Judging: Jan 11 10:00 PT → Jan 18 17:00 PT
- Winners on/around: Jan 19 08:00 PT = Jan 20 00:00 GMT+8
- Devpost challenge id: 32026
- Registration: **DONE** (2026-12-23, user).

## Internal accelerated schedule (user directive 2026-12-23)

**Submit before EoY (before Jan 1, 2027 00:00 GMT+8); recheck by Jan 3.**
The official deadline above stays the hard backstop.

| Internal gate | GMT+8 | What happens |
| --- | --- | --- |
| code freeze | **Dec 30, 00:00** | No feature work; submission assets only |
| submission complete | **Dec 30, EOD** | Devpost form filled with REAL URLs, video public, repo public |
| **SUBMIT before EoY** | **Dec 31, 2026 (before Jan 1 00:00)** | submit; buffer day |
| **RECHECK by Jan 3** | **Jan 3, 2027** (Sunday — do Sat Jan 2 to keep off-Sunday) | full verification pass: live `check_site.mjs` PASS, links/video incognito, artifact-proof review; queue fixes |
| Jan 4–9 | — | fix recheck findings / polish; keep conformance PASS |
| official freeze | Jan 11, 00:00 | blockers only |
| official success gate | Jan 11, 12:00 | skeleton/final form already in |
| official deadline | Jan 12, 00:00 | hard stop |

## Official gates (OPERATIONS.md deadline protocol, backstop)

| Gate | GMT+8 | What happens |
| --- | --- | --- |
| T-24h FREEZE | **Jan 11, 00:00** | No feature work after this; only fix blockers |
| T-12h SKELETON | **Jan 11, 12:00** | Submit a real skeleton form with real URLs (earlier if possible) |
| T-4h | **Jan 11, 20:00** | Copy/paste + upload only |
| DEADLINE | **Jan 12, 00:00** | Hard stop |

- No placeholder URLs ever in the submission form (leave blank, come back).
- Pre-submit checklist run by a second agent/person:
  - every URL opens incognito; video public + belongs to this project;
  - site loads and chat/assistant works;
  - category/bonus match; no TODO/placeholder/test links;
  - repo state is what you think it is (untracked deliverables backed up).
- Off-Sundays: **Dec 27, Jan 3, Jan 10** — no work; plan around them.
  (Jan 3 is the recheck-by date: do the recheck **Sat Jan 2** unless Karlo
  explicitly uses Jan 3 as an exception day.)

## Eligibility

- PH resident, above age of majority → eligible (not on the excluded list:
  Brazil, Quebec, Russia, Crimea, Cuba, Iran, N. Korea, OFAC-sanctioned).
- Solo is fine; teams/organizations allowed (one representative enters).

## Submission requirements (hard)

- Public URL to an open agentic website built with standard open web tech,
  conforming to the OAW MVP spec (repo pinned at submission-period start).
  Must contain: conforming `.json` agent-network description; browser `runtime`;
  user/agent interface; optional LLM/key config UI; agent network interacts
  with the website and optionally peers/callable by peers.
- Text description (features + functionality).
- Video < 2 min, public on YouTube, shows project in a browser, **entrant
  explaining (not AI-generated)**; no third-party trademarks/copyrighted music.
- One or more screenshots.
- Otari users: Otari account email + 1-2 sentence problem faced (optional).
- Optional: community tools/services built alongside (considered under
  Potential Impact).
- Everything must be open source; original work; new or significantly updated
  in submission period.

## Stage-1 gate (automated conformance — the real make/break)

Judges run the repo's own checker in batch:
`node conformance/check_site.mjs --batch ...`.
A site must PASS the file checks + page checks (S1–S2, M1–M5, L1, N1–N12,
F1, R1 informational, P1–P6). Highlights:

- HTTPS only; CORS `Access-Control-Allow-Origin: *` on manifest, network,
  links (and redirects).
- `agent-manifest.json` at the folder root: `networks[]` with `name`,
  `front_man`, `hocon`; router; `peer_policy`.
- Network file: resolved data-only JSON/HOCON (no `${}` substitutions, no
  local paths), unique agent names, front man is an agent, model instructions,
  every listed tool reachable, private-context allow rules name fields.
- Page check: a chat/start control must be findable; a real model request must
  be possible with a key; irreversible actions ask first; key only goes to the
  router; page must run the network in-browser (not server-side chat).
- No secrets/API keys in public files.

## Budget / tooling constraints

- OpenCode Go caps ($12/5h, $30/wk, $60/mo) — use free/flash for volume,
  escalate sparingly. Local Chrome + Node 22 present. No paid infra required:
  Cloudflare Workers/Pages free tier.
- Free JetBrains not relevant here (that is Cloud9-only).