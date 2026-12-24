# Vendored DuckDB-WASM

- Package: `@duckdb/duckdb-wasm`
- Version: `1.32.0` (DuckDB 1.4.3)
- License: MIT (https://github.com/duckdb/duckdb-wasm/blob/main/LICENSE)
- Source: npm tarball `@duckdb/duckdb-wasm@1.32.0`, vendored locally with no CDN.

Files:

- `duckdb-browser.bundle.mjs` — esbuild browser ESM bundle including the `apache-arrow` dependency.
- `duckdb-browser-eh.worker.js` — upstream worker for the exception-handling build.
- `duckdb-eh.wasm.gz` — gzip-compressed upstream `duckdb-eh.wasm`, decompressed by `desk/lib/duckdb-engine.js` with `DecompressionStream("gzip")` into a `Blob` URL before `AsyncDuckDB.instantiate()`.

The raw uncompressed wasm (32–38 MiB) was removed to keep each static file under Cloudflare Workers static assets' 25 MiB per-file limit.
