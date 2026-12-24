# DataLoom — Research Report 01: DuckDB-WASM + static Cloudflare Workers + OAW two-origin architecture

**Prepared:** 2026-12-25 (GMT+8) · **Target:** DataLoom (MIT, hackathon build, ~1 week solo)
**Method:** official DuckDB/DuckDB-WASM docs and repository, npm registry metadata, measured local browser/Node probes, Cloudflare Workers docs, and the local OAW starter kit at `../hackathon-research/cognizant-oaw-2026/agentic-web` (clone commit `1dea725bfd77e2a6cdeca13eea3547ad7672fabe`, 2026-12-22; spec MVP Profile 0.3, 18 Nov 2026). Every URL below was accessed **2026-12-25** unless stated otherwise.

**Labels:** `FACT` = sourced or measured here; `INFERENCE` = reasoned from sourced facts (not directly tested); `ASSUMPTION` = unverified/needs confirmation. **Checkmark:** items marked *(measured)* were reproduced locally on Chrome 158.0.8127.107 / Node v22.23.4 / Linux on 2026-12-25; they are not a substitute for a live Cloudflare deploy test.

---

## 0. Bottom line (read this first)

**Recommended architecture for the ~1-week build**

1. **Engine:** pin and vendor **`@duckdb/duckdb-wasm@1.32.0`** (MIT, DuckDB v1.4.3, single-threaded `eh` bundle) as the stable default. Its `dist/` is self-hosted, not loaded from a CDN. Keep the option to evaluate **`1.33.1-dev124.0`** (DuckDB v2.0.1, `base` bundle) only if a v2 SQL feature is required — it is currently a `next`/dev build, not a stable npm release (see §1.1). Run DuckDB inside its own same-origin Web Worker; do **not** enable cross-origin isolation (`COOP`/`COEP`) for v1 (single-threaded is enough, and COI adds COEP/CORP requirements that can break the cross-origin OAW peer iframe and third-party embeds).
2. **Cloudflare blocker to design around now:** the raw DuckDB WASM module is **32–38 MiB**, above Cloudflare Workers Static Assets' **25 MiB per-file limit** (both Free and Paid). Either (a) vendor the `.wasm` **gzip-compressed (~7.3–8.2 MiB)** and decompress it at runtime with `DecompressionStream('gzip')` into a `Blob` URL before `db.instantiate()` *(measured working in Chrome 158)*, or (b) host the raw `.wasm` on a separate Cloudflare R2/CDN origin with CORS (adds a third origin and CSP work). Do not plan to upload the raw `.wasm` as a Workers static asset. See §3.3.
3. **Hosting:** two separate assets-only Cloudflare Workers (`wrangler.jsonc` with `assets.directory`, **no `main` script**), one per origin: `dataloom-desk` and `dataloom-intel-peer`. `_headers` provides per-path `Access-Control-Allow-Origin: *` on OAW agent files and the CSP/security headers. Use `*.workers.dev` for the hackathon, or custom domains if you have a Cloudflare zone (workers.dev enforces Browser Integrity Check).
4. **OAW:** each origin independently publishes the minimum profile (manifest, resolved network JSON, `links.json`, `.well-known`, runtime) and must pass `check_site.mjs` on its **own page**. The peer needs its own minimal OAW page/assistant — not just JSON endpoints. The cross-origin action bridge (`actions.bridge` + `bridge/action-bridge.html` + `callerOrigins`) is an **extension**, validated with `skills/agentify-website/scripts/check_partner.mjs` (note: **not** `conformance/check_partner.mjs`), and must not be required for either origin's `check_site.mjs` PASS.
5. **Fallback if cross-origin peer calls fail:** keep both static origins and OAW conformance, but fetch the peer's public `data/cisa-kev.json` + `data/controls.json` with an explicit CORS fetch behind the same custom consent card, or ship a small KEV/controls snapshot locally in `desk/` for Zero-Key Judge Demo Mode. The privacy claim remains true (only public IDs/codes leave); only the OAW action-bridge extension is dropped.

**Verify first (in this order):**
1. Vendor `duckdb-eh.wasm.gz` + worker + bundled JS on a scratch Workers static-assets deploy; confirm the file uploads, is served with expected bytes/content-type, and the browser decompress→Blob→instantiate path works behind your real CSP.
2. Run `serve_site.mjs` locally and get `check_site.mjs http://127.0.0.1:8099/ --local-site` **PASS** on a minimal desk page (one network, one read action, one irreversible action, BYOK router) before adding DuckDB.
3. Get a minimal intel-peer OAW page PASS `check_site.mjs` independently, then wire the bridge and run `check_partner.mjs <peer network URL> --origin <desk origin>`.
4. Only then add the second origin cross-call and the BYOK drawer.

---

## 1. DuckDB-WASM in December 2026

### 1.1 Version, licence, release state (there is a real discrepancy)

| Item | FACT (2026-12-25) | Source |
| --- | --- | --- |
| npm package | `@duckdb/duckdb-wasm` | https://www.npmjs.com/package/@duckdb/duckdb-wasm |
| Licence | **MIT** (package.json + repo LICENSE) | npm metadata; https://github.com/duckdb/duckdb-wasm |
| Last published **stable** npm version | **1.32.0**, published **2025-12-16**; reports `SELECT version()` = **v1.4.3** *(measured)* | https://registry.npmjs.org/@duckdb/duckdb-wasm; local Node/Chrome probe |
| npm `dist-tags` | `latest` → **`1.33.1-dev57.0`** (2026-06-22; DuckDB v1.5.4 per issue #2318); `next` → **`1.33.1-dev136.0`** (2026-12-14) | npm registry metadata; https://github.com/duckdb/duckdb-wasm/issues/2318 |
| GitHub releases | Latest release tag **v1.33.0** (2025-12-16) with body “There are no real differences from 1.32.0, but NPM publishing setup had been off”; **v1.33.0 was never published to npm** (open issue #2318, 2026-11-22) | https://github.com/duckdb/duckdb-wasm/releases/tag/v1.33.0 ; https://github.com/duckdb/duckdb-wasm/issues/2318 |
| DuckDB 2.0.1 in WASM | DuckDB v2.0.1 released 2026-11-20; the only npm build with it is **`1.33.1-dev124.0`** on `next` (DuckDB 2.0.x stable WASM publish request is open issue #2334, 2026-11-27) | https://github.com/duckdb/duckdb-wasm/issues/2334 ; issue #2318 |
| DuckDB docs page | Says “The latest stable version of the DuckDB WebAssembly client is **2.0.1**”; documents new `base`/`threads` bundles, `mvp` removed (2.0 docs branch) | https://duckdb.org/docs/2.0/clients/wasm/overview.html ; https://duckdb.org/docs/2.0/clients/wasm/instantiation.html |
| Maintenance | Active: repo pushed 2026-12-14, commits in Dec 2026; GitHub stars 2,187; not archived | GitHub API repo metadata (accessed 2026-12-25) |
| Dependency | `apache-arrow` `^17.0.0`; docs warn to pin **same major** (currently ^17) because a newer major can make Arrow inserts fail silently | https://registry.npmjs.org/@duckdb/duckdb-wasm ; https://duckdb.org/docs/2.0/clients/wasm/data_ingestion.html |

> **FACT / discrepancy:** the docs claim stable 2.0.1, while npm has no 2.0.x version and its `latest` tag is a `1.33.1-dev` build. The docs' `base`/`threads` layout matches `main`-branch/unreleased code (commits 2026-10-21 renamed platforms, dropped `mvp`) and the `1.33.1-dev` line; it does not match the last stable npm tarball (1.32.0), which still contains `mvp`/`eh`/`coi`.
> **INFERENCE:** pin an exact tarball + integrity hash in `vendor/duckdb/` and record it in the Audit Receipt. Do not use `npm install @duckdb/duckdb-wasm` without a version pin (it would fetch the dev build currently behind `latest`). Default recommendation: **1.32.0** (stable, predictable layout). If you need DuckDB 2.0.1 SQL, use **`1.33.1-dev124.0`** deliberately and note it is a dev build.

### 1.2 Bundle sizes (raw measured from npm tarballs)

`FACT (measured)` sizes of files inside published tarballs; gzip is `gzip -9` measured locally, so edge/brotli sizes will differ:

| Package | File | Raw bytes | Raw MiB | gzip -9 bytes | gzip MiB |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.32.0 (stable, DuckDB 1.4.3) | `dist/duckdb-mvp.wasm` (legacy) | 39,362,651 | 37.54 | 8,694,109 | 8.29 |
| 1.32.0 | **`dist/duckdb-eh.wasm`** (single-thread) | **34,242,586** | **32.66** | **7,639,912** | **7.29** |
| 1.32.0 | `dist/duckdb-coi.wasm` (threads) | 33,968,067 | 32.39 | 7,705,474 | 7.35 |
| 1.32.0 | `dist/duckdb-browser-eh.worker.js` | 772,759 | 0.74 | 188,100 | 0.18 |
| 1.32.0 | `dist/duckdb-browser.mjs` (main JS lib) | 31,977 | 0.03 | 8,318 | 0.008 |
| 1.32.0 | `dist/duckdb-browser-coi.pthread.worker.js` | 667,988 | 0.64 | 155,374 | 0.15 |
| 1.33.1-dev124.0 (DuckDB 2.0.1) | `dist/duckdb-base.wasm` (single-thread) | 33,733,138 | 32.17 | 8,560,554 | 8.16 |
| 1.33.1-dev124.0 | `dist/duckdb-threads.wasm` | 33,748,365 | 32.19 | 8,602,178 | 8.20 |
| 1.33.1-dev124.0 | `dist/duckdb-browser-base.worker.js` | 796,760 | 0.76 | 195,082 | 0.19 |
| 1.33.1-dev124.0 | `dist/duckdb-browser.mjs` | 32,907 | 0.03 | 8,584 | 0.008 |

- **Whole npm package is large** (unpacked: 144.2 MB for 1.32.0; 87.2 MB for 1.33.1-dev136.0) because it includes Node builds, source maps and three WASM variants. **Vendor only the files you serve** (WASM, worker, bundled main lib; skip maps and Node artifacts). *(measured)*
- An esbuild `--minify` bundle of `duckdb-browser.mjs` + `apache-arrow` + a small probe app was **218,906 B raw / 51,331 B gzip**; treat as an indicative size for the JS side, not a pure-library benchmark. *(measured)*
- On jsDelivr (not our hosting), `duckdb-mvp.wasm` was served with `content-encoding: br`, `content-length: 5,837,705` — brotli is materially smaller than gzip, but Cloudflare static-assets behaviour is not the same; do not assume brotli on Cloudflare without measurement. *(measured HTTP HEAD from cdn.jsdelivr.net, 2026-12-25)*

### 1.3 Browser support, threads, COOP/COEP, memory

| Topic | FACT | Source |
| --- | --- | --- |
| Supported browsers | Repo README: “tested with Chrome, Firefox, Safari and Node.js”. Docs (2.0): base bundle requires WebAssembly exception handling, “Every modern browser supports it”, `selectBundle` throws if missing. We tested **Chrome 158 only**. Firefox/Safari versions were **not** verified locally. | https://github.com/duckdb/duckdb-wasm ; https://duckdb.org/docs/2.0/clients/wasm/instantiation.html |
| Bundle selection (1.32.0) | `selectBundle` chooses `coi` only when `wasmExceptions && wasmSIMD && wasmThreads && crossOriginIsolated && bundles.coi`; else `eh` if exceptions supported; else `mvp`. `getJsDelivrBundles()` returns only `mvp`/`eh` in 1.32.0. *(verified in 1.32.0 source)* | `packages/duckdb-wasm/src/platform.ts` / `duckdb-browser.mjs` |
| Bundle selection (2.0 docs/dev) | `base` is the baseline (replaces `eh`); `threads` (replaces `coi`) requires Wasm SIMD + threads + **cross-origin isolation**; `getJsDelivrBundles()` returns only `base`, add `threads` explicitly. | https://duckdb.org/docs/2.0/clients/wasm/instantiation.html |
| SharedArrayBuffer / headers | **Only needed for multithreaded `coi`/`threads` bundle.** Top-level document must send `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`. **Optional for single-threaded** (`eh`/`base`); without them DuckDB falls back to single-threaded. | https://duckdb.org/docs/2.0/clients/wasm/instantiation.html ; https://duckdb.org/docs/2.0/clients/wasm/troubleshoot.html |
| Multi-threading status | Docs: single thread by default; multithreading “available but still experimental”; `maximumThreads` only works with COI + threads bundle. Threads bundle needs the third `pthread.worker.js` artifact. | https://duckdb.org/docs/2.0/clients/wasm/overview.html ; `.../instantiation.html` |
| Memory limit | WASM caps at **4 GB**; browsers may impose stricter limits. In our Chrome 158 probe, `current_setting('memory_limit')` reported **3.1 GiB** by default; `SET memory_limit='256MB'` reported `244.1 MiB` before lockdown. | https://duckdb.org/docs/2.0/clients/wasm/overview.html ; https://duckdb.org/docs/2.0/clients/wasm/troubleshoot.html ; *(measured)* |
| Spill (2.0 dev/docs) | 2.0 docs: spilling to a temp directory is **enabled by default**, `js_buffer://tmp` (buffers outside Wasm heap), configurable `spill: false`, `temporaryDirectory: 'opfs://...'`. **1.32.0 config does not expose these fields** (present in main/2.0 `config.ts`, absent from 1.32.0 `config.d.ts`). | https://duckdb.org/docs/2.0/clients/wasm/instantiation.html ; https://github.com/duckdb/duckdb-wasm/blob/main/packages/duckdb-wasm/src/bindings/config.ts |

> **INFERENCE:** Do **not** turn on COOP/COEP for DataLoom v1. Cross-origin isolation makes cross-origin frames/resources require COEP/CORP opt-in and can break the OAW cross-origin peer iframe (and any non-CORS third-party embed); single-threaded DuckDB handled 500k-row joins in <200 ms in our probe (§1.5). Stay non-isolated and avoid `SharedArrayBuffer`.

### 1.4 Loading CSVs — current recommended patterns

`FACT` from official docs and verified locally in Chrome:

- **Two-step model:** register bytes as a file in DuckDB-WASM's virtual filesystem (`registerFileText`, `registerFileBuffer`, `registerFileHandle`, `registerFileURL`), then load into a table with `insertCSVFromPath()` (or `insertJSONFromPath`, `insertArrowTable`, `insertArrowFromIPCStream`). A registered file is visible to all connections opened on that `db`.
- **Browser File → ArrayBuffer → registerFileBuffer → insertCSVFromPath** is the simplest reliable path for dropped files; `registerFileHandle` with `DuckDBDataProtocol.BROWSER_FILEREADER` + `directIO` exists for direct file handles. *(measured using `registerFileBuffer` + `insertCSVFromPath` with `{schema:'main', name:'hris', detect:true, header:true}`)*
- **Read via SQL** (`read_csv_auto('x.csv')`) works while external file access is enabled, but **after `SET enable_external_access = false` it fails**: `Permission Error: Cannot access file "x.csv" - file system operations are disabled by configuration` *(measured)*. Therefore **ingest CSVs into tables first, then lock the database down** (see report 04).
- **`insertCSVFromPath` options** let you disable detection and specify delimiter/header/columns (useful for deterministic HRIS/IAM/Trivy schemas); without them DuckDB detects dialect/types.
- **Parquet/JSON/httpfs:** Parquet/JSON can be registered or read via WASM-flavored extensions; remote `httpfs`/`registerFileURL` is subject to browser CORS and HTTPS upgrade, has known Firefox/S3 range issues, and is not needed for DataLoom (avoid remote reads; they also create an egress path). *(https://duckdb.org/docs/2.0/clients/wasm/data_ingestion.html ; `.../extensions.html` ; `.../troubleshoot.html`)*
- **Pin `apache-arrow` to ^17** when using Arrow APIs; a newer major can fail inserts silently. *(https://duckdb.org/docs/2.0/clients/wasm/data_ingestion.html)*

### 1.5 Practical performance on 1k–500k rows (local benchmark)

`FACT (measured)` synthetic HRIS CSV on Chrome 158 headless, 1.32.0 `duckdb-eh.wasm`, localhost, single worker, no COI, excluding network download; one run each, machine-dependent — directional only:

| Rows | CSV size | Init to ready | CSV parse+load (`insertCSVFromPath`) | `count(*)` | join + `GROUP BY` (terminated×role) | `GROUP BY` dept×role | filter+aggregate |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100,000 | 6.4 MB | 1,127 ms | 597 ms | 46 ms | 114 ms | 26 ms | 11 ms |
| 500,000 | 33.0 MB | (same session) | 878 ms | 2 ms | 140 ms | 90 ms | 22 ms |

- These timings include JS string/CSV generation? No — generation/`TextEncoder` happened before `t0`; timings cover registration+parse+insert and SQL only. The first (100k) run was cold-ish; 500k ran after it. Real use adds file picker + local file read + WASM download/decompress (one-time ~7–9 MB gzip transfer on first load).
- **INFERENCE:** 1k–500k-row operational CSVs are comfortably in scope for single-threaded WASM. Multi-GB workloads are not (4 GB WASM cap, browser memory, and the approved scope excludes them). Keep result sets bounded and avoid accidental cross joins; see report 04 for cancellation/memory controls.

---

## 2. Running DuckDB-WASM in a static plain-HTML/ES-module site

### 2.1 Web Worker execution and local bundling (no CDN)

**Recommended layout in `desk/vendor/duckdb/`:**

```text
vendor/duckdb/
  duckdb-browser.mjs          # main library (or an esbuild bundle including apache-arrow)
  duckdb-browser-eh.worker.js # same-origin worker script (1.32.0) / -base.worker.js (2.0)
  duckdb-eh.wasm.gz           # gzipped WASM (workaround for 25 MiB limit), or raw if hosting elsewhere
  LICENSE                     # MIT notice
```

- **Do not use jsDelivr at runtime.** The CDN example wraps the CDN worker in a Blob because “Worker scripts must be same-origin”; self-hosting removes that wrapper and the third-party origin. *(https://duckdb.org/docs/2.0/clients/wasm/overview.html; `.../instantiation.html`)*
- `duckdb-browser.mjs` imports bare `apache-arrow`; a plain browser cannot resolve that without an import map or bundling. Our working local approach: install `apache-arrow@^17` in a build workspace and bundle the entry with **esbuild** (`--bundle --format=esm`, optionally `--minify`) into one static JS file, then copy the worker and compressed WASM into `desk/vendor/duckdb/`; the site loads only static files. *(measured)*
- **Worker creation:** use a same-origin file worker (`new Worker('./vendor/duckdb/duckdb-browser-eh.worker.js')`); only use a Blob wrapper if a future worker must be cross-origin. Blob workers need `worker-src blob:` in CSP; file workers only `worker-src 'self'`.
- **Gzip + Blob instantiate workaround (tested):** fetch `duckdb-eh.wasm.gz` → `DecompressionStream('gzip')` → `ArrayBuffer` → `new Blob([buf], {type:'application/wasm'})` → `URL.createObjectURL(blob)` → `await db.instantiate(blobUrl, null)` with the same-origin file worker. In Chrome 158 this ran `SELECT version()` successfully with a meta CSP of `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; connect-src 'self' blob:`. *(measured; live Cloudflare serving unverified)*

### 2.2 CSP, Trusted Types, cross-origin isolation

| Concern | Recommendation / FACT |
| --- | --- |
| CSP for WASM | Include `'wasm-unsafe-eval'` in `script-src` (and `'self'`); allow the vendored JS + worker (`script-src 'self' 'wasm-unsafe-eval'`, `worker-src 'self'`). Our gzip/Blob test passed without `'wasm-unsafe-eval'` in Chrome in the tested configuration, but the directive is the documented way to permit WebAssembly under strict CSP; include it and verify. |
| CSP for OAW runtime/peer | If the page calls partners, allow each partner origin in `connect-src` and `frame-src`; allow the LLM router in `connect-src`; if using the gzip/Blob WASM fetch, add `blob:` where required and test. The official runtime works with Trusted Types (`require-trusted-types-for 'script'; trusted-types agentify-website`); page code parsing/writing HTML must use `trustedHtml` from `runtime/trusted-types.js`. *(agentify-website `references/bundle_and_hosting.md`)* |
| Worker CSP | `_headers` can set CSP on individual asset paths such as `/runtime/sandbox-worker.js` (official guidance: `default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'`). For the DuckDB worker, restrict `connect-src 'self'` if you do not load remote extensions; remember JSON extension autoload needs a fetch (or preload/vendor it — report 04). |
| Trusted Types | OAW reference runtime supports it; our own `site.js`/UI must avoid `innerHTML` with untrusted strings; use `textContent` or `trustedHtml`. |
| COOP/COEP | Avoid enabling on the desk/peer pages (see §1.3). Only needed for `coi`/`threads`. |

### 2.3 Persistence options and pitfalls

| Option | Behaviour / risk | Recommendation |
| --- | --- | --- |
| **In-memory (`:memory:` default)** | Database lives for the page/worker lifetime; lost on reload/close. No disk residue. Default path is `:memory:`. | **Use for DataLoom v1.** Privacy story is cleanest. |
| **OPFS** | Open with `path: 'opfs://duckdb.db'` and `accessMode: READ_WRITE`; call `CHECKPOINT` to flush; synchronous access handles only work inside a Web Worker; one handle per file; `opfs.fileHandling` manual (register with `registerOPFSFileName`) or `auto` (only when DB itself is `opfs://`); no moving files in/out; 2.0-dev adds `opfs.disabled`. Raw files/DB persist per origin on disk. | **Do not persist raw CSVs by default.** If added later, label it, provide a clear/wipe action, and use `navigator.storage.persist()` only if needed. OPFS is not a security boundary and survives tab close. |
| **IndexedDB** | Not used by DuckDB-WASM itself; app-level only. Same origin-scoped storage/eviction semantics; XSS/extension readable. | Not needed; avoid storing raw rows. |
| Quotas/eviction | Browser storage is origin-scoped, best-effort; can be evicted under storage pressure unless persistent; users can clear site data. Exact quotas vary by browser/disk. *(MDN Storage quotas and eviction criteria)* | Do not depend on persistence for evidence; the Audit Receipt is an exported file, not browser storage. |

**Pitfalls to avoid**
- Calling SQL `read_csv_auto`/`glob` after locking down external access (it will fail by design; ingest first, lock later — report 04).
- Importing `duckdb-browser.mjs` twice (two module copies) or creating two page objects; same issue as OAW `site_actions.md` warns for page scripts — keep one `App.page`.
- Assuming `duckdb-eh.wasm` is under 25 MiB on Cloudflare (it is not).
- Logging SQL/result data to console in production; DuckDB’s `ConsoleLogger` logs query text; use a no-op logger or filter.
- Loading extensions from `extensions.duckdb.org` inadvertently via autoload (JSON functions do this; report 04 §1).
- Serving `.wasm` with the wrong MIME type (`application/wasm` required for streaming compile), and for the gzip workaround serving compressed bytes as an opaque file (e.g., `.wasm.gz` or renamed `.bin`) so no layer transparently decompresses them.
- `file://` won’t work; use HTTP(S) (ES modules, workers, fetch).

---

## 3. Cloudflare Workers static assets (2026)

### 3.1 Exact assets-only `wrangler.jsonc`

Cloudflare docs: “At a minimum, the `name`, `main` and `compatibility_date` keys are required to deploy a Worker. **The `main` key is optional for assets-only Workers.**” *(https://developers.cloudflare.com/workers/wrangler/configuration/, accessed 2026-12-25)*

Minimal assets-only shape (one Worker per origin; run `wrangler deploy` from each site folder):

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "dataloom-desk",
  "compatibility_date": "2026-12-25",
  "assets": {
    "directory": "."
  }
}
```

- `name` must be lowercase alphanumerics/dashes, ≤63 chars if using `workers.dev`; `main` omitted; `directory` points at the site root (e.g. `./desk` from a repo-level config, or `.` inside `desk/`).
- Static asset matching is served without invoking Worker code; with no Worker script, a missing path returns `404` unless `not_found_handling` is set. *(https://developers.cloudflare.com/workers/static-assets/)*
- Deploy creates `<name>.<account-subdomain>.workers.dev`; two different Worker names give two different **origins** (needed for the two-origin split). *(https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)*
- `workers.dev` is treated as a Free website, production is recommended on a custom domain, and **Browser Integrity Check** is enforced on `workers.dev` (some default tool UAs can receive error 1010). The OAW checker handles some 403s with a second client, but a custom domain avoids surprise. Custom Domain requires an active Cloudflare zone; hostname appears in Certificate Transparency logs. *(workers-dev + custom-domains docs)*
- **ASSERTION / UNVERIFIED:** exact `compatibility_date` requirement for an assets-only config was not tested with Wrangler here; including it matches the documented minimum and is safe.

### 3.2 `_headers` — yes, it works for static assets (including CORS and CSP)

`FACT`: `_headers` is a plain-text file at the static asset root (not itself served); rules are `[url pattern]` + indented `Name: value` lines; incoming matches inherit all rules; matching runs in UTF-8 byte order of pattern; up to **100 rules**, **2,000 characters per line**; `! Header-Name` detaches a default/earlier header; custom headers in `_headers` do **not** apply to Worker-generated responses (we have no Worker script, so fine). *(https://developers.cloudflare.com/workers/static-assets/headers/)*

Example for desk (adjust paths to match `desk/`):

```text
/agent-manifest.json
  Access-Control-Allow-Origin: *
/dataloom_desk.network.json
  Access-Control-Allow-Origin: *
/links.json
  Access-Control-Allow-Origin: *
/agent-mcp.json
  Access-Control-Allow-Origin: *
/.well-known/*.json
  Access-Control-Allow-Origin: *
/runtime/sandbox-worker.js
  Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'
/vendor/duckdb/*
  Cache-Control: public, max-age=31536000, immutable
```

- Peer `_headers`: same CORS on peer's manifest/network/links/agent-mcp/.well-known. **Do not** send `X-Frame-Options` or a restrictive `frame-ancestors` on `/bridge/*`; callers load `bridge/action-bridge.html` in a hidden iframe. If you add a site-wide CSP in `_headers` (`/*`), make sure it allows the desk origin in `frame-ancestors` for the bridge path (or scope CSP not to override bridge). *(agentify-website `references/bundle_and_hosting.md`; `check_partner.mjs` explicitly FAILs a bridge with `X-Frame-Options` or a `frame-ancestors` that excludes the caller)*
- Detach gotcha from docs: `/*` sorts before `/a/*`; a narrower rule that sorts earlier cannot detach a header from a broader rule that sorts later. Test with `curl -I`.
- CORS values in `Access-Control-Allow-Origin` must be `*`, `null`, or an exact origin (no wildcard subdomains). *(Cloudflare headers docs)*

### 3.3 Limits, the 25 MiB WASM blocker, compression, range

| Limit | Workers Free | Workers Paid | Source |
| --- | ---: | ---: | --- |
| Requests to static assets | Free and unlimited | Free and unlimited | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |
| Worker script requests | 100,000/day | no limit | https://developers.cloudflare.com/workers/platform/limits/ |
| Files per Worker version (static assets) | **20,000** | 100,000 | platform/limits/#static-assets |
| **Individual static asset file size** | **25 MiB** | **25 MiB** | platform/limits/#static-assets |
| Cloudflare **Pages** per-file max | 25 MiB (all plans) | — | https://developers.cloudflare.com/pages/platform/limits/ |
| Range requests | **No partial content**: a `Range` request returns `200 OK` with the full file and no `Content-Range`/`Accept-Ranges`; `run_worker_first` + `env.ASSETS.fetch()` needed for 206 | — | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |
| Version skew | HTML and assets from different deployments can be served during rollout; requests for files missing in the selected version 404 | — | static-assets docs / versioning |

**Blocker (FACT):** every DuckDB-WASM engine build measured here is **32.2–37.5 MiB raw**, over Cloudflare's **25 MiB** per-file limit (Free and Paid; Pages too). Uploading the raw `.wasm` as a static asset will fail or be rejected — **verify on a scratch Worker before building around assumptions**, but plan for it now.

**Options:**

1. **Pre-gzip + browser decompress (recommended; tested locally):**
   - Commit `duckdb-eh.wasm.gz` (**7.64 MB** for 1.32.0; **8.56 MB** for 2.0.1 dev `base`; both well under 25 MiB) and the small worker JS/JS lib. Total served assets ≈ 9 MB compressed.
   - Browser fetches `.wasm.gz`, decompresses with `DecompressionStream('gzip')`, creates a `Blob` with `type:'application/wasm'`, and calls `db.instantiate(blobUrl, null)`. Verified in Chrome 158 with the same-origin file worker. *(measured)*
   - **Unverified on Cloudflare:** whether Cloudflare auto-adds `Content-Encoding` for `.wasm.gz`; serve it under an extension/content-type that won’t be transparently compressed (e.g., `duckdb-eh.wasm.bin` with `Content-Type: application/octet-stream` via `_headers`) and use `curl -I` on the deployed URL to confirm raw bytes arrive. Alternatively store as `.gz` and test.
   - Add `Cache-Control: public, max-age=31536000, immutable` on `/vendor/duckdb/*` so returning visitors don’t re-download.
2. **R2 / separate asset origin:** host the raw `.wasm` + worker on an R2 public bucket/custom domain with CORS, and wrap the cross-origin worker via Blob `importScripts` (the CDN pattern) or fetch the module cross-origin from the same-origin worker. Adds a third origin, CORS/CSP work, and conflicts with “two origins only / no CDN” simplicity.
3. **Worker script proxy (not assets-only):** a tiny Worker with an Assets binding or R2 binding can serve bytes from R2 / assemble chunks. Leaves the assets-only design, adds Worker script billing/limits (100k/day free), and complicates “no backend” wording. Not recommended within one week.
4. **Custom minimal DuckDB build** (<25 MiB) — not realistic in a week.

**Compression (general):** Cloudflare docs for Workers static assets do **not** document automatic content-encoding behaviour for `.wasm`; treat as unverified. Our jsDelivr HEAD showed brotli 5.84 MB for `duckdb-mvp.wasm`, so edge compression is plausible but must be measured on the actual Cloudflare deployment. **Range handling:** static assets do not support byte ranges (200 full file), which matters for DuckDB reading remote Parquet over HTTP (`registerFileURL`/httpfs) but **not** for DataLoom’s local CSV ingest; keep remote reads off.

**Other WASM/worker gotchas**
- Serve `.wasm` as `application/wasm` if using raw files, and worker JS as JavaScript (`text/javascript`); browsers run module scripts only with a JS content type (`check_partner.mjs` explicitly checks this for bridge scripts).
- Cloudflare has no static-asset Range support; don’t rely on `duckdb-wasm` HTTP range reads against Workers-static files.
- `workers.dev` BIC may block/403 generic automated fetches (OAW checker handles some 403 retries; Devpost/judges use `check_site.mjs` Node fetch with Origin/UA headers).
- `_headers` is static-assets-only; if you later add `main`/Worker script, headers in `_headers` won’t apply to Worker-generated responses (docs).
- `npm install @duckdb/duckdb-wasm` now pulls a `dev` build via `latest`; vendor from a pinned tarball instead.

---

## 4. OAW two-origin setup

All OAW facts here come from the local clone (commit `1dea725bfd77e2a6cdeca13eea3547ad7672fabe`) and public repo: spec `docs/worldwide_agentic_web_mvp_spec.md` (MVP Profile 0.3, 18 Nov 2026), `conformance/README.md`, `conformance/how_it_works.md`, `conformance/criteria.mjs`, `skills/agentify-website/scripts/check_partner.mjs`, `skills/agentify-website/references/{bundle_and_hosting,linking,site_actions,network_design}.md`, runtime `engine.js`, `runner.js`, `action-transport.js`, `ui.js`. Public URLs are in §7.

### 4.1 What is required for a conforming site (minimum profile, per origin)

The profile is browser-executed, data-only, no central registry, no required server runtime. Each **site origin** publishing a network must serve:

| Resource | Requirement | Check(s) |
| --- | --- | --- |
| HTTPS | Production HTTPS; loopback HTTP only during local dev | S2 |
| `agent-manifest.json` | Public JSON object at site base; `networks[]` with `name`, `front_man`, `hocon`; top-site router metadata; `peer_policy`/`allowed_peers`; optional brand/theme/linking/actions/deployment. CORS readable from any origin (`Access-Control-Allow-Origin: *`) | S1, M1–M5 |
| Network definition (`hocon` value, usually `<network>.network.json`) | Resolved **data-only** JSON/HOCON: no `${}` substitutions, no local paths; unique agent names; `front_man` is an agent with instructions; every listed tool resolves; at least one grounded capability; private-context rules name fields | N1–N12 |
| `links.json` | Optional peer-network link map; public GET; CORS recommended (`WARN` if missing) | L1 |
| `.well-known/*.json`, `agent-mcp.json` | Optional discovery metadata; reference runtime does not read them; still serve CORS `*` if published (skill does) | R1 notes |
| Page + runtime | The site's page must actually load/run the published network in the browser on a model router, offer grounded capability, ask before irreversible actions, keep the key only to the router, and (if used) ask before partner contact | P1–P6 |
| No secrets | No API keys in manifest/links/network | F1 |
| Actions module + bridge | For site actions: `actions.version` = 1, `actions.module`, `actions.bridge` (`./bridge/action-bridge.html`), `actions.agentTools`; build writes `bridge/` + `agent-mcp.json` + `.well-known/` | N10, P3, P4; bridge checked by `check_partner` |

- **Both origins must pass `check_site.mjs` independently.** `check_site.mjs` runs a **file check and a page check** in headless Chrome; judges run the same script in batch. The page check uses the site's real page, answers its model requests with a script, and makes one real model request with a key only if provided (`CONFORMANCE_*_API_KEY`); without a key it skips the real request and can still PASS, with a note. *(README excerpt local)*
- **The peer origin therefore needs a real OAW page**, not just JSON data. A minimal intel-peer page using the official runtime/template with a simple assistant is enough; it needs a manifest network, router/BYOK field, actions/grounded capability, and must run its network in-browser for `check_site.mjs` on the peer URL. `check_partner.mjs` only checks public files/bridge; it does **not** replace `check_site.mjs` on the peer. *(INFERENCE from how `check_site` selects/pages; verified in docs/code)*
- Check details worth designing against: P1 requires the page to send a model request with a published agent's instructions to a router off the visitor's machine and use the check's answer; P3 requires an agent to call a grounded capability and get anything but a refusal; P4 requires irreversible actions to ask first and nothing runs after No; **P5 (`page.partner`) only warns**; P6 requires the fake key only to the model router. P2’s real request fails if a provider rejects/CORS fails; with no key it is skipped with INFO. *(conformance/README.md checks table)*
- The checker can find chat/key controls heuristically; add `data-agent-check="key|key-save|input|send|start"` to your own controls if the reference layout/search misses them. `check_site.mjs` may call site actions with made-up values, including irreversible ones (it answers No); expect it. *(conformance/how_it_works.md)*

### 4.2 Cross-origin action bridge extension (spec §3.2 / §7)

`FACT`: Cross-origin invocation of site-registered actions is an **extension**, **not required for MVP conformance**. The minimum profile requires only that a runtime can fetch/instantiate a peer's declarative network after consent; cross-site action transport is outside Stage 1. `check_site.mjs` must pass independently of the bridge. *(spec §3.2 “MVP boundary”; §7 “Cross-site browser actions”; conformance criteria)*

How the reference runtime implements it (so DataLoom can use it or mirror it):

1. **Consent:** before fetching a partner's manifest/network, the caller shows a consent card naming the partner label, host, and **first 140 chars** of the forwarded request text (plus a token estimate). The runtime resolves the partner network **in the caller's browser**, on the caller's active router/key; the partner never receives the caller's LLM key. `requiresThirdPartyApproval` compares by origin; same-origin peers get no card. A remembered `"always"` is per peer origin until page reload; default runtime `requestConsent` **returns “allow” when no `onConsent` UI hook is attached (headless)** — the site `site.js` must attach `AssistantMount.consent` (the template does). *(runtime/runner.js, engine.js, ui.js; linking.md)*
2. **Peer files:** approved → fetch peer `agent-manifest.json`, network file, `links.json`; if manifest has `actions`, the caller loads `actions.bridge` page (`bridge/action-bridge.html`) in a **hidden iframe** (`sandbox="allow-scripts allow-same-origin"`) and connects over a `MessageChannel` handshake. The frame's ready post uses `"*"` but carries no data; the connect message is validated for `event.source === peer`, `event.origin === origin`, protocol string, single port; bridge checks `event.source`, `event.origin !== 'null'`, protocol, connect port. *(runtime/action-transport.js)*
3. **Bridge actions:** the bridge page (`serveActionBridge`) fetches its own folder's `agent-manifest.json` (written into `bridge/agent-manifest.json`), loads its `actions.module` (e.g. `bridge/bridge-actions.js`), and exposes only actions with `availability: "bridge"` (or non-`local-only`) whose `callerOrigins` includes the calling page origin (or `"*"`). It enumerates via `catalog`; `execute` validates `requestId` (unique, ≤200 chars), rejects concurrent requests, validates arguments against `inputSchema`, enforces `read` vs write (writes/irreversible/top-level require a top-level window + opener), runs `execute(args, {requestId, callerOrigin, slyData})`, and validates `outputSchema` if present. Each remote read runs in a new hidden frame; writes open the peer's own window where the visitor types details. `sly_data` is picked by declared reads/writes and filtered by caller allow rules; a partner never gets the calling page's actions or chat history. *(action-transport.js; linking.md; site_actions.md)*
4. **`check_partner.mjs`** (actual path `skills/agentify-website/scripts/check_partner.mjs`) checks from a browser-like caller perspective (sends `Origin: https://caller.example` or `--origin <desk>`): HTTPS (loopback exception), manifest 200 + JSON + CORS, exact network name, network file 200 + CORS + parse/validate, links.json warnings, and if `actions` exists: `actions.version === 1`, `actions.bridge` non-empty and **same-origin**, bridge page 200 and **no `X-Frame-Options`**, `frame-ancestors` (if any) allows caller, at least one module script served with JS content-type, bridge's own manifest 200 with `networks[0].name` and `actions.version === 1` if present, bridge module script 200 + JS type. It prints what to add to the caller (`allowed_peers` exact origin, partner network URL in `tools`, `link_labels`). It **cannot** run the bridge JS in Node, so it cannot list shared actions or test `callerOrigins` semantics — test those in a browser. *(check_partner.mjs source)*

**Consent / payload caveats relevant to DataLoom’s “exact outbound payload” claim**
- The default runtime consent card shows **label, host, first 140 chars of the request text, token estimate** — not the full byte payload, and not necessarily the structured action arguments. It also offers **Always allow** (skips card for that host until reload). The spec allows a remembered approval scoped to origin for the session, but says default must identify origin + purpose before each contact; relaxing requires explicit user choice. *(spec §3.2 consent, §5 explicit destinations; ui.js; linking.md)*
- The **request text is model-generated** and the runtime does **not** filter PII out of it; the partner's instructions read the whole request. For DataLoom, never rely on prompt instructions to keep emails/hostnames out. Build the peer payload deterministically from a typed local action and show it in your own consent card before any peer contact (report 04 §3). *(linking.md: “the runtime does not filter it, so the visitor checks it on the card”; runner.js `argsToText`)*
- When a peer network runs, its model calls go to the **caller's router with the caller's key** (or publisher-funded router); the caller's key never goes to the peer. So the peer path involves two egress destinations: the LLM router and the peer origin; the consent/inspector must disclose both. *(linking.md; spec §3.2/§4)*
- **Alternative deterministic bridge call (INFERENCE/design option):** because the extension protocol is iframe + `MessageChannel` against the peer's `bridge/action-bridge.html`, DataLoom can call a single peer **read** action directly from a desk site action/UI (same protocol or the runtime's bridge client), after its own exact-payload consent card, avoiding an extra peer LLM turn and model-authored payloads. The peer bridge still enforces `callerOrigins` + schema + `effect:"read"`; `check_partner.mjs` still validates the peer side. Keep the standard partner-network path out of `check_site`-critical flows if you use this (P5 is only a warning, but conformance must pass independently). Verify in the reference runtime/browser; direct reuse of `ActionBridgeClient` is not a documented public API.

### 4.3 `peer_policy`, `allowed_peers`, `callerOrigins`, and build checks

- **Desk manifest:** `peer_policy: { mode: "closed", deny_origins: [] }` and `allowed_peers: ["<exact peer origin>"]`. The reference runtime refuses any origin not in `allowed_peers` (exact http(s) origin matching; wildcard host entries WARN). `peer_policy.mode: "open"` is accepted by `check_site` but weakens safety; keep closed. *(conformance README “Peer policy”; runtime `_assertAllowedPeer`)*
- **Desk network HOCON:** to call a partner network, list its **full network URL** (folder + network name, no trailing slash/extension) in the calling agent’s `tools`, add a top-level `link_labels` entry keyed by that URL (this is the label on the consent card), and include `{partner_rules}`. Do **not** use `link_slots` for a known partner (makes the chat ask for a URL). `linking.imports` stays empty. `build_network.mjs --check` fails on missing/misplaced bridge, disallowed partner URL, missing `allowed_peers`, duplicate tool names, missing `link_labels`; warns on link slots/open peer policy/old partner rules. *(linking.md “Call a partner site” / “Check it”)*
- **Peer bridge manifest/actions:** bridge action definitions use `name`, `description`, `inputSchema` (note OAW runtime schema whitelist: `type`, `properties`, `required`, `additionalProperties` only `false`, `items`, `enum`, `minimum`, `maximum`, `minLength`, `maxLength`, `minItems`, `maxItems`, `format` date/email, `title`, `description`, `default`, `x-*`; no `pattern`!), `effect: "read"`, `availability: "bridge"`, `callerOrigins: ["<exact desk origin>"]` (exact origin, port included; avoid `"*"` for DataLoom), `execute`. Names must be unique, start with a letter, `[A-Za-z0-9_-]{1,80}`; result JSON ≤64 KB; return `{ok:false, reason, field}` for refusals rather than throwing (throws become `outcome unknown`). *(site_actions.md; action-transport.js)*
- **`callerOrigins` nuance:** the bridge checks against **the page the visitor is on** (the caller origin), not the upstream agent; when a partner calls its own partner, the second partner checks the first caller's origin. So list the actual desk origin (e.g. `https://dataloom-desk.<sub>.workers.dev`). If the origin changes on deploy, update peer `callerOrigins` and desk `allowed_peers` together. *(linking.md; action-transport.js)*

### 4.4 Simplest reliable path to both checkers passing

**Desk (`dataloom-desk`) checklist**
1. Start from the official template (`agentify-website`) so `runtime/`, `site.js`, `site-actions.js`, `assistant.css`, `bridge/` are consistent; keep `runtime/` unmodified.
2. `agent-manifest.json`: real ASCII-safe network name (e.g. `dataloom_desk`), `front_man`, `hocon: "./dataloom_desk.network.json"`, description, `sample_queries` matching HOCON; `llm_router` router/BYOK config; `allowed_peers: ["https://dataloom-intel-peer.<sub>.workers.dev"]`; `peer_policy.mode: "closed"`; `actions.version: 1`, `module: "./site-actions.js"`, `bridge: "./bridge/action-bridge.html"`, `agentTools: [...]` (the same names agents list as `website_*`); `deployment.mode: "static"`; `linking`/`agent_mcp`.
3. HOCON: one front agent with concise instructions (~<5,000 chars; build warns; tests enforce call budget), `tools` listing each `website_<action>` it may call (and peer network URL only if using the partner-network path); `link_labels` for peer URL; `{partner_rules}` if partner path; `metadata.sample_queries` 4–6; no `demo_mode`, no invented facts. Build with `scripts/build_network.mjs <out>/dataloom_desk.hocon --manifest <out>/agent-manifest.json --check`.
4. Site actions: shared `App.page` functions; actions `get_state`/read, `load_local_table`/write, `run_deterministic_audit`/read or write, `extract_sanitized_lookup_keys`/read, `commit_reviewer_signoff`/write, `finalize_audit_pack`/**irreversible** (exact-name DIALOGS in `site.js`, read-only pre-check, `expectedVersion`). `finalize_audit_pack` must ask first and do nothing on decline; tests cover it.
5. Page: visible chat input/send (reference layout `#ns-input`/`#ns-send` or `data-agent-check` marks), visible key settings (visitor can enter a key for `check_site` even though Zero-Key demo mode works without one); keep page usable if boot fails; no third-party scripts; no secrets in HTML/JS.
6. `_headers` CORS/CSP; `serve_site.mjs` local; run `check_site.mjs http://127.0.0.1:8099/ --local-site` until PASS (file + page). Deploy and run `check_site.mjs https://dataloom-desk.<sub>.workers.dev/`.
7. If using partner path: `allowed_peers`, `link_labels`, `tools` URL, `{partner_rules}`, page CSP `connect-src`/`frame-src` peer + router; run `check_partner.mjs https://dataloom-intel-peer.<sub>.workers.dev/dataloom_intel_peer --origin https://dataloom-desk.<sub>.workers.dev`.

**Intel peer (`dataloom-intel-peer`) checklist**
1. Its own minimal OAW page (official runtime + assistant mount + key settings) and manifest/network; must pass `check_site.mjs https://dataloom-intel-peer.<sub>.workers.dev/` on its own (P1–P6 page check). The page should expose the public KEV/controls lookup as a grounded read capability; keep it read-only.
2. Static public data `data/cisa-kev.json`, `data/controls.json`; same-origin fetch from `bridge/bridge-actions.js` (no page DOM access in bridge frame). Provide snapshot metadata (source URL, retrieval date, SHA-256, record count) for the desk to record.
3. Bridge read actions (`availability:"bridge"`, `effect:"read"`, `callerOrigins:[desk origin]`, strict schemas; e.g. `lookup_kev({"cve_ids":[...]}),` `lookup_controls({"codes":[...]})`; cap array lengths; return only public fields; no PII). Add names to peer manifest `actions.agentTools` if peer agents should call them too; the bridge module exports `registerActions(actions)`.
4. `_headers`: CORS `*` on manifest/network/links/agent-mcp/.well-known; **no** `X-Frame-Options`/blocking `frame-ancestors` on `/bridge/*`; module scripts served as JS; bridge page/module paths match manifest.
5. Run `check_site.mjs` on peer URL and `check_partner.mjs <peer network URL> --origin <desk origin>`. Note: `check_partner.mjs` does not execute the bridge; test a real read call in Chrome and check the Network panel/console for `callerOrigins`/framing/CSP failures.

**Risks / browser restrictions for cross-origin peer calls**
- **Framing:** peer bridge must be frameable by desk (`frame-ancestors` must include desk or be absent; no `X-Frame-Options`). If desk sets a strict CSP, allow peer in `frame-src`; if peer sets site-wide CSP, special-case bridge path via `_headers` ordering. `COOP`/`COEP` on desk would require peer CORP/COEP opt-in — avoid COI.
- **Third-party storage:** the peer bridge runs in a third-party iframe context; its cookies/localStorage may be partitioned or blocked (Safari ITP, Chrome storage partitioning). Design static bridge actions to need **no cookies or storage** (same-origin fetch of its own static JSON works; test). Do not rely on peer login/state in the hidden frame; writes open the peer's own top-level window.
- **Popups:** hidden-iframe load can be blocked by framing policy (runtime then falls back to a user-opened popup, 120 s window); write actions always require a user-click popup (`window.open`) and may be popup-blocked. Reads via hidden iframe avoid popup blockers; test both.
- **CORS:** OAW agent files must send `Access-Control-Allow-Origin: *` (or exact caller); bridge `postMessage` itself is not CORS-gated, but loading the peer manifest/network is. `Access-Control-Allow-Origin` from Cloudflare `_headers` must also be present on redirects; avoid redirects on agent files.
- **Origin drift:** `allowed_peers` and `callerOrigins` are exact origin strings; changing Workers names/subdomains or moving to a custom domain breaks contact until updated on both sides (and redeployed).
- **Consent UX:** default card truncates request text at 140 chars and offers Always allow; a malicious/compromised peer chooses its own label in its manifest (card shows label + host; make host prominent). Replace/augment with DataLoom's exact-payload card; do not let peer content render HTML in the desk page.

---

## 5. Recommendation, verification order, risks, fallback

### 5.1 Exact architecture (v1)

```text
desk/ (Site 1: dataloom-desk, Cloudflare Workers static assets, assets-only)
  index.html, styles.css, app.js/site.js (App.page), site-actions.js
  agent-manifest.json, dataloom_desk.hocon → dataloom_desk.network.json,
  links.json, agent-mcp.json, .well-known/, bridge/, runtime/ (official copy)
  vendor/duckdb/{duckdb-browser.mjs (bundled with apache-arrow ^17),
                 duckdb-browser-eh.worker.js, duckdb-eh.wasm.gz, LICENSE}
  lib/{duckdb-engine.js, presets-uar.js, presets-cve.js, payload-inspector.js, receipt.js}
  data/synthetic/{hris_roster.csv, iam_entitlements.csv, trivy_scan.csv}
  _headers, wrangler.jsonc (name dataloom-desk, assets.directory=".")
  tests/*.test.mjs

intel-peer/ (Site 2: dataloom-intel-peer, Cloudflare Workers static assets, assets-only)
  index.html (minimal OAW page + assistant), site.js/site-actions.js or bridge-only actions
  agent-manifest.json, dataloom_intel_peer.hocon → .network.json,
  links.json, agent-mcp.json, .well-known/, bridge/, runtime/
  data/{cisa-kev.json, controls.json}
  _headers, wrangler.jsonc (name dataloom-intel-peer, assets.directory=".")
```

- **Engine flow:** file drop → `File.arrayBuffer()` → `db.registerFileBuffer('hris.csv', bytes)` → `conn.insertCSVFromPath('hris.csv', {schema:'main', name:'hris', detect:true, header:true})` (and JSON/controls into tables) → record SHA-256 of raw file bytes → lockdown (`enable_external_access=false`, etc., report 04) → deterministic preset SQL → Arrow results → UI/ledger.
- **DuckDB worker:** same-origin file worker; single-threaded `eh` (1.32.0) or `base` (2.0 dev); no COOP/COEP; fetch gzip WASM, decompress to Blob URL, `db.instantiate(blobUrl, null)`.
- **OAW egress:** desk `allowed_peers` = exact peer origin; peer bridge read actions with exact desk `callerOrigins`; DataLoom's own exact-payload consent card before any peer call; record payload hash + peer snapshot hash in Audit Receipt. Optional standard partner-network path for OAW interoperability; keep it non-critical to conformance.
- **Zero-Key Judge Demo Mode:** synthetic CSVs + deterministic presets + local KEV/controls snapshot or peer fetch all work without an LLM key; page still exposes key settings so `check_site` can drive a model request.

### 5.2 What to verify first (risks in order)

1. **Cloudflare 25 MiB limit / gzip workaround on a real deploy** — highest infrastructure risk. Test upload, content-type/body bytes, CSP, first-load latency (~7–9 MB gzip), and worker still same-origin. If Cloudflare rejects/serves `.gz` unexpectedly, fall back to R2-hosted raw WASM or a Worker proxy before building the UI.
2. **`check_site.mjs` on both origins** — peer page P1–P6 is easy to underestimate; budget time for the peer's minimal OAW page and runtime; use template + `data-agent-check` marks.
3. **Bridge framing/CSP/origin strings** — test `check_partner.mjs --origin`, real bridge read in Chrome, hidden iframe under desk CSP, `callerOrigins` exact match; note checker cannot execute bridge.
4. **Consent exactness** — default OAW card ≠ byte-for-byte payload; build the custom card + deterministic payload path early.
5. **DuckDB version drift** — pin exact tarball/hash; docs 2.0.1 vs npm dev discrepancy could change during the hackathon window.
6. **Memory/CPU** — test 500k rows on the target machine; keep result caps/streaming; worker crash handling.

### 5.3 Top risks & mitigations

| Risk | Mitigation |
| --- | --- |
| Raw WASM > Cloudflare 25 MiB | gzip+Blob (tested) or R2/cross-origin hosting; verify live |
| npm `latest` is a dev build; docs say 2.0.1 stable | pin 1.32.0 tarball for stability (or deliberately dev124) and record version/hash |
| COI/threads breaks peer iframe/LLM CORS | stay single-threaded, no COOP/COEP |
| Peer page fails `check_site` P1–P2 | use official runtime/template; visible key field/router; verify locally early |
| Cross-origin bridge framing/CSP/popups | `_headers` scoping, no XFO on bridge, allow desk in frame-ancestors, test hidden iframe + popup fallback |
| Default consent card leaks/truncates/Always-allow | custom exact-payload card, deny by default, no Always allow for sensitive path |
| Extension autoload makes network requests (JSON) | preload/avoid JSON extension or vendor; lock external access before queries (report 04) |
| Workers.dev BIC blocks checker/judges | test live Node fetch; prefer custom domain if available |

### 5.4 Fallback if cross-origin peer calls are unworkable

1. **CORS fetch fallback (most reliable):** keep both origins static + OAW-conforming; desk fetches `https://dataloom-intel-peer.../data/cisa-kev.json` / `controls.json` with `fetch` after DataLoom's own consent card (peer `_headers` CORS `*` on `/data/*`). Only public IDs leave; no iframe/postMessage/partner-runtime failure modes. Document that this is not the OAW cross-origin action-bridge extension.
2. **Local snapshot fallback:** bundle a small KEV/controls snapshot in `desk/data/public/` for Zero-Key Demo Mode; peer still deployed/conforming for the OAW story.
3. **Drop partner-network tool from the desk agent** if P5/consent-card behaviour risks check_site; keep local desk actions + peer page passing independently; the cross-origin path can be a clearly labelled optional extension demo. Remember `check_site` must pass **independently** of the extension anyway.

---

## 6. Unverified / assumptions / contradictions

- **UNVERIFIED (live):** Cloudflare static asset upload of the gzip-compressed WASM, Cloudflare MIME/content-encoding behaviour for `.wasm.gz`/`.bin`, and actual Workers deployment latency/CORS headers. The gzip→Blob→`db.instantiate` path is verified locally in Chrome 158 only.
- **UNVERIFIED (browsers):** Firefox/Safari compatibility. Official docs/README claim Chrome/Firefox/Safari/Node and Wasm EH support in modern browsers; only Chrome 158 was exercised here. Safari OPFS/SharedArrayBuffer behaviour not tested.
- **UNVERIFIED:** exact CSP behaviour for `DecompressionStream` + `blob:` fetch across browsers; our local meta-CSP test passed with `connect-src 'self' blob:`. Include `'wasm-unsafe-eval'` and test on target Chrome.
- **CONTRADICTION FLAGGED:** DuckDB docs say latest stable WASM is **2.0.1**; npm has no 2.x and `latest` is `1.33.1-dev57.0`; GitHub v1.33.0 was never published; open issues #2318/#2334 confirm (as of 2026-12-25). Do not rely on `npm install @duckdb/duckdb-wasm` resolving a stable build.
- **CONTRADICTION FLAGGED:** prompt/README references `conformance/check_partner.mjs`; the file in the local starter kit is `skills/agentify-website/scripts/check_partner.mjs` (there is no `conformance/check_partner.mjs`).
- **ASSUMPTION:** peer `check_site.mjs` requires its own page/assistant passing P1–P6 (it follows from the checker running page checks on the given site URL and the docs; not run against a peer build here).
- **ASSUMPTION:** Cloudflare `_headers` will apply the stated CORS/CSP to static assets without Worker-script interference; docs confirm this for assets-only, but not tested against DataLoom's exact file layout.
- **ASSUMPTION:** benchmark numbers are single-run on one Linux host; they are directionally valid, not a formal benchmark. No 1k-row benchmark was run (trivial); 100k/500k cover the range.

---

## 7. Sources (all accessed 2026-12-25)

**DuckDB / DuckDB-WASM**
- DuckDB Wasm Client overview: https://duckdb.org/docs/2.0/clients/wasm/overview.html
- Instantiate (bundles, config, threads, OPFS): https://duckdb.org/docs/2.0/clients/wasm/instantiation.html
- Import Data: https://duckdb.org/docs/2.0/clients/wasm/data_ingestion.html
- Run Queries: https://duckdb.org/docs/2.0/clients/wasm/query.html
- Load Extensions: https://duckdb.org/docs/2.0/clients/wasm/extensions.html
- Deploy / security considerations: https://duckdb.org/docs/2.0/clients/wasm/deploying_duckdb_wasm.html
- Troubleshoot: https://duckdb.org/docs/2.0/clients/wasm/troubleshoot.html
- Configuration overview/settings: https://duckdb.org/docs/2.0/configuration/overview.html
- npm package: https://www.npmjs.com/package/@duckdb/duckdb-wasm ; registry metadata https://registry.npmjs.org/@duckdb/duckdb-wasm ; tarballs 1.32.0 and 1.33.1-dev124.0
- Repository: https://github.com/duckdb/duckdb-wasm ; releases https://github.com/duckdb/duckdb-wasm/releases/tag/v1.32.0 and `/v1.33.0`
- Source: https://github.com/duckdb/duckdb-wasm/blob/main/packages/duckdb-wasm/src/bindings/config.ts ; `.../src/parallel/async_connection.ts` ; `.../src/parallel/async_bindings.ts` ; `.../src/targets/duckdb-browser-base.worker.ts` ; `.../src/targets/duckdb-browser-threads.worker.ts`
- Release-state issues: https://github.com/duckdb/duckdb-wasm/issues/2334 (2026-11-27, open); https://github.com/duckdb/duckdb-wasm/issues/2318 (2026-11-22, open); https://github.com/duckdb/duckdb-wasm/issues/2154

**Cloudflare Workers static assets**
- Static Assets: https://developers.cloudflare.com/workers/static-assets/
- Headers/`_headers`: https://developers.cloudflare.com/workers/static-assets/headers/
- Billing and limitations: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Platform limits (Static Assets): https://developers.cloudflare.com/workers/platform/limits/#static-assets
- Wrangler configuration (assets, `main` optional): https://developers.cloudflare.com/workers/wrangler/configuration/
- workers.dev: https://developers.cloudflare.com/workers/configuration/routing/workers-dev/
- Custom Domains: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- Static assets bindings/routing: https://developers.cloudflare.com/workers/static-assets/binding/ ; https://developers.cloudflare.com/workers/static-assets/routing/worker-script/
- Pages limits (25 MiB): https://developers.cloudflare.com/pages/platform/limits/

**OAW (local clone commit `1dea725bfd77e2a6cdeca13eea3547ad7672fabe`; public repo URLs)**
- Spec (MVP Profile 0.3, 18 Nov 2026): https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
- Conformance README (S/M/L/N/F/R/P checks): https://github.com/cognizant-ai-labs/agentic-web/blob/main/conformance/README.md
- How the check works: https://github.com/cognizant-ai-labs/agentic-web/blob/main/conformance/how_it_works.md
- Criteria codes: https://github.com/cognizant-ai-labs/agentic-web/blob/main/conformance/criteria.mjs
- Partner checker: https://github.com/cognizant-ai-labs/agentic-web/blob/main/skills/agentify-website/scripts/check_partner.mjs
- Skills/references: `.../skills/agentify-website/references/linking.md`, `bundle_and_hosting.md`, `site_actions.md`, `network_design.md`
- Runtime: `.../skills/agentify-website/runtime/engine.js`, `runner.js`, `action-transport.js`, `ui.js`, `actions.js`
- Local paths: `/home/kaoru/projects/hackathon-research/cognizant-oaw-2026/agentic-web/...`
- Browser security references used in this report: MDN postMessage https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage ; MDN CSP https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP ; MDN Storage quotas https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria ; OWASP HTML5 Security Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
