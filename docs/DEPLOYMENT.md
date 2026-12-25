# DataLoom deployment

DataLoom ships as two independent static origins, each intended for its own
Cloudflare Workers static-assets Worker (no Worker script):

| Site | Folder | Local port | Worker name | Config | Production origin |
| --- | --- | --- | --- | --- | --- |
| DataLoom desk | `desk/` | 8099 | `dataloom-desk` | `desk/wrangler.jsonc` | `https://dataloom.kuyacarlo.dev/` |
| Intel peer | `intel-peer/` | 8098 | `dataloom-intel-peer` | `intel-peer/wrangler.jsonc` | `https://dataloom-peer.kuyacarlo.dev/` |

Status: wrangler configs and reproducible checks exist; both origins are deployed
to Cloudflare Workers static assets and attached to custom domains on the
`kuyacarlo.dev` zone (Cloudflare Worker Custom Domains, which create proxied
explicit DNS records that override the zone's `*.kuyacarlo.dev` wildcard).
Local scripted-only OAW checks pass on both origins and the live checks pass on
the production origins. The desk wasm is vendored gzip-compressed and
decompressed in the browser, so the site's largest file is under Cloudflare's
25 MiB per-file limit (see wasm note below).

## Local run

Use `scripts/serve_site.mjs`, not the upstream `serve_site.mjs` from the OAW
skill. The upstream copy lacks a `.wasm` MIME type mapping; `scripts/serve_site.mjs`
is the official script plus `".wasm": "application/wasm"` for any local wasm
serving. The desk currently fetches `duckdb-eh.wasm.gz` and decompresses it to a
`Blob` URL typed `application/wasm`, so the mapping is not on the current load
path; keep using the project copy for consistency with the docs and checks.

Serve each site folder as its own root:

```sh
node scripts/serve_site.mjs desk --port 8099
node scripts/serve_site.mjs intel-peer --port 8098 --open-as localhost
```

Linked sites on one machine need different host names (`127.0.0.1` and
`localhost`), per the OAW local-run guidance. On loopback the runtime copies
saved BYOK setups, keys included, into a cookie shared across ports on that host
name; use a low-limit key for local checks.

## Checks

```sh
node scripts/build-networks.mjs   # rebuild both networks + generated discovery/bridge files
node scripts/check-all.mjs        # build_network --check for both sites, then node --test
```

`scripts/check-all.mjs` requires Node 22+, needs no browser, and runs
deterministically. It resolves the OAW `build_network.mjs` from
`DATALOOM_BUILD_NETWORK` if set, otherwise from the sibling clone at
`../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/build_network.mjs`.
`--networks-only` skips the tests. `package.json` exposes the same commands as
`test`, `check`, `check:networks`, `build:networks`, and `verify` (no npm
dependencies).

CI (`.github/workflows/ci.yml`) runs on `push` and `pull_request` on
`ubuntu-latest` with Node 22. It checks out `cognizant-ai-labs/agentic-web` at a
pinned commit into `.oaw/agentic-web` and points `DATALOOM_BUILD_NETWORK` at its
`build_network.mjs`, then runs `node scripts/check-all.mjs`.

Local official checks were run on 2026-12-25 against the two loopback origins
with Chrome 159 at `/home/kaoru/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`:

```sh
node ../hackathon-research/cognizant-oaw-2026/agentic-web/conformance/check_site.mjs \
  http://127.0.0.1:8098/ --local-site --scripted-only --chrome <path-to-chrome>
node ../hackathon-research/cognizant-oaw-2026/agentic-web/conformance/check_site.mjs \
  http://127.0.0.1:8099/ --local-site --scripted-only --chrome <path-to-chrome>
node ../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/check_partner.mjs \
  http://127.0.0.1:8098/dataloom_intel_peer --origin http://127.0.0.1:8099
```

Results: intel peer `check_site.mjs` PASS; desk `check_site.mjs` PASS with P1-P6
all PASS; `check_partner.mjs` OK. `node scripts/check-all.mjs` also prints
`PASS: 4 checks passed` (9 tests). These are local HTTP checks, not live HTTPS
conformance.

`.env` is gitignored and must never be committed. The default router is now
OpenRouter (`https://openrouter.ai/api/v1`) with model
`google/gemma-4-31b-it:free`. For a local real-key conformance check, export
`CONFORMANCE_OPENROUTER_API_KEY` for the command and never commit it. The old
`OTARI_API_KEY` in `.env` was for the legacy Otari router; its earlier run
passed the key check but the model request returned HTTP 402 Insufficient
funds, and Otari is no longer the default. `docs/OTARI-LOCAL.md` remains an
optional self-hosted test reference.

## Headers

Each site has a `_headers` file at its root (the static assets directory).
Cloudflare Workers static assets reads `_headers` from the assets directory and
applies its rules to static asset responses. Following the OAW "Static hosting"
rules, each file sends `Access-Control-Allow-Origin: *` on exactly these public
paths:

- `/agent-manifest.json`
- `/<network>.network.json` (`/dataloom_desk.network.json` in `desk/`,
  `/dataloom_intel_peer.network.json` in `intel-peer/`)
- `/links.json`
- `/agent-mcp.json`
- `/.well-known/nsdeploy.json`
- `/.well-known/nsdeploy-agent.json`

and sends
`Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'`
on `/runtime/sandbox-worker.js`.

Do not add `Access-Control-Allow-Origin: *` to other endpoints. Do not send
`X-Frame-Options` or a `frame-ancestors` CSP rule for `bridge/`: other sites load
`bridge/action-bridge.html` in a hidden frame. If a site-wide CSP is added and
the site calls a partner, allow the partner origin in `connect-src` and
`frame-src`.

## DuckDB wasm size

Cloudflare Workers static assets allow at most **25 MiB per file**. Raw
DuckDB-WASM bundles are 32–38 MiB, so the desk vendors only the compressed
runtime files and a notice:

- `desk/vendor/duckdb/duckdb-eh.wasm.gz` — 7,639,912 bytes (~7.3 MiB)
- `desk/vendor/duckdb/duckdb-browser-eh.worker.js` — 772,759 bytes
- `desk/vendor/duckdb/duckdb-browser.bundle.mjs` — 435,493 bytes
- `desk/vendor/duckdb/NOTICE.md` — vendoring and license notice

`desk/lib/duckdb-engine.js` fetches the `.wasm.gz`, decompresses it with
`DecompressionStream("gzip")`, and passes a `Blob` URL with `application/wasm`
MIME type to `AsyncDuckDB.instantiate()`. The raw uncompressed wasm files are
not in the tree, so the largest desk file is the 7.3 MiB gzip wasm, under the
25 MiB limit. This works in local Chrome 159 and on the live Cloudflare origin (live desk browser flow passed after deploy; `duckdb-eh.wasm.gz` served as `application/gzip`). `intel-peer/` has no wasm and its largest file is `data/cisa-kev.json` (~1.9 MB).

## Two-origin URLs to update before deploying

Production needs two HTTPS origins. Update these points, then rebuild:

1. `intel-peer`: deploy or finalize the intel-peer Worker and record its
   `https://...` origin. Nothing inside `intel-peer/` names a peer
   (`allowed_peers` is `[]`).
2. `desk/agent-manifest.json`: change `allowed_peers` from
   `["http://127.0.0.1:8098"]` to `["https://<intel-peer-host>"]`.
3. `desk/dataloom_desk.hocon`: replace
   `http://127.0.0.1:8098/dataloom_intel_peer` with
   `https://<intel-peer-host>/dataloom_intel_peer` in the agent's `tools` list
   and in `link_labels`. If the URL path/network name changes, update the tool
   name mentioned in the instructions too.
4. Rebuild and verify (do not hand-edit generated files):

```sh
node scripts/build-networks.mjs
node scripts/check-all.mjs
```

Generated files rewritten by the build: `<site>/<network>.network.json`,
`agent-mcp.json`, `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`,
`bridge/action-bridge.html`, and `bridge/agent-manifest.json`.

Official conformance checks (`check_site.mjs` on each origin, `check_partner.mjs` for the peer path) pass locally in scripted-only mode and on the live HTTPS origins (GitHub Actions run `51770519780` and manual re-run from thinkpad). Real-key conformance is pending: the default router is OpenRouter, and a run with `CONFORMANCE_OPENROUTER_API_KEY` has not been executed yet. See `docs/OTARI-LOCAL.md` only for the optional self-hosted Otari test path.

## GitHub Actions deploy

Production deploys are automated by `.github/workflows/deploy.yml` on pushes to
`main` (and `workflow_dispatch`):

1. `checks` runs `node scripts/check-all.mjs`.
2. `deploy-peer` runs `npx wrangler@4 deploy --config intel-peer/wrangler.jsonc`.
3. `deploy-desk` runs `node scripts/configure-origins.mjs https://dataloom-peer.kuyacarlo.dev`
   then rebuilds networks and runs `npx wrangler@4 deploy --config desk/wrangler.jsonc`.
4. `verify-live` runs the official OAW checker on both live HTTPS origins and
   `check_partner.mjs` for the cross-origin peer path.

Required GitHub repository secrets (set, values not committed):

- `CLOUDFLARE_API_TOKEN` — account-owned token on the `magallanes` account
  (`04a311dd63265e896ca15a8e8124f144`), name `dataloom-github-actions-2026-12-25`,
  Workers Scripts Write + Account Settings Read, expires 2027-12-31.
- `CLOUDFLARE_ACCOUNT_ID` — `04a311dd63265e896ca15a8e8124f144`.

Local config (`desk/agent-manifest.json` allowed_peers and HOCON peer URL) stays
on the loopback peer; the deploy job rewrites those in its checkout with
`scripts/configure-origins.mjs` before building the production desk bundle.

The custom domains were attached to the Workers with `PUT
/accounts/{account_id}/workers/domains` and Cloudflare created the proxied DNS
records. They persist across `wrangler deploy` runs without being listed in
`wrangler.jsonc`; the GitHub Actions token does not need DNS or route permissions
to redeploy the static assets.

The `kuyacarlo.dev` zone has Bot Fight Mode off, plus a zone custom rule named
`DataLoom public OAW origins` (phase `http_request_firewall_custom`) with a skip
action for `bic` and `securityLevel` on only the two DataLoom hostnames. All
other subdomains keep the zone's Browser Integrity Check and security level.
Without these, automated OAW checkers and the GitHub Actions `curl`/`fetch`
probes can receive HTTP 403 (error 1010) before reaching the Worker; the live
`verify-live` job failed this way until Bot Fight Mode was disabled. Bot Fight
Mode cannot be bypassed by custom rules, so it is zone-wide off.
