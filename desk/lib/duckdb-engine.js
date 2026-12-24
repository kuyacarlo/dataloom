// Browser-local DuckDB-WASM engine wrapper. Files are registered as text into the
// in-browser database; no query or row is sent to a server.

export class DuckDbEngine {
  constructor(db, connection, duckdb) {
    this.db = db;
    this.connection = connection;
    this.duckdb = duckdb;
    this.loadSequence = 0;
  }

  static async create() {
    const duckdb = await import("../vendor/duckdb/duckdb-browser.bundle.mjs");
    const workerUrl = new URL("../vendor/duckdb/duckdb-browser-eh.worker.js", import.meta.url).href;
    const wasmGzUrl = new URL("../vendor/duckdb/duckdb-eh.wasm.gz", import.meta.url).href;
    const worker = new Worker(workerUrl);
    const logger = new duckdb.ConsoleLogger(duckdb.LogLevel?.WARNING ?? 2);
    const db = new duckdb.AsyncDuckDB(logger, worker);
    const response = await fetch(wasmGzUrl);
    if (!response.ok) throw new Error(`Could not load DuckDB-WASM (${response.status}).`);
    const raw = new Uint8Array(await response.arrayBuffer());
    let wasmBytes;
    if (raw.length >= 2 && raw[0] === 0x1f && raw[1] === 0x8b) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("This browser cannot decompress the bundled DuckDB-WASM module.");
      }
      const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"));
      wasmBytes = await new Response(stream).arrayBuffer();
    } else {
      // A host may have already added Content-Encoding: gzip and decoded the body.
      wasmBytes = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
    }
    const wasmUrl = URL.createObjectURL(new Blob([wasmBytes], { type: "application/wasm" }));
    try {
      await db.instantiate(wasmUrl, undefined);
    } finally {
      URL.revokeObjectURL(wasmUrl);
    }
    const connection = await db.connect();
    return new DuckDbEngine(db, connection, duckdb);
  }

  async loadCsvText(tableName, fileName, text) {
    const safeTable = String(tableName).replace(/[^A-Za-z0-9_]/g, "_");
    const loadName = `${safeTable}_${++this.loadSequence}.csv`;
    await this.db.registerFileText(loadName, text);
    await this.connection.query(
      `CREATE OR REPLACE TABLE "${safeTable}" AS SELECT * FROM read_csv_auto('${loadName}', header=true)`
    );
    const result = await this.query(`SELECT count(*) AS row_count FROM "${safeTable}"`);
    const rowCount = Number(result.rows[0]?.row_count ?? 0);
    return { table: safeTable, source: fileName, row_count: rowCount };
  }

  async query(sql) {
    const started = performance.now();
    const table = await this.connection.query(sql);
    const columns = table.schema.fields.map((field) => field.name);
    const rows = table.toArray().map((row) => {
      const plain = row.toJSON();
      const normalized = {};
      for (const [key, value] of Object.entries(plain)) {
        if (typeof value === "bigint") normalized[key] = Number(value);
        else if (value instanceof Date) normalized[key] = value.toISOString().slice(0, 10);
        else if (value && typeof value === "object" && typeof value.toString === "function") {
          const text = value.toString();
          normalized[key] = text === "[object Object]" ? JSON.stringify(value) : text;
        } else normalized[key] = value ?? null;
      }
      return normalized;
    });
    return {
      columns,
      rows,
      row_count: rows.length,
      elapsed_ms: Math.round((performance.now() - started) * 100) / 100
    };
  }

  async describeTable(tableName) {
    const safeTable = String(tableName).replace(/[^A-Za-z0-9_]/g, "_");
    const result = await this.query(`SELECT * FROM "${safeTable}" LIMIT 0`);
    const count = await this.query(`SELECT count(*) AS row_count FROM "${safeTable}"`);
    return {
      table: safeTable,
      columns: result.columns,
      row_count: Number(count.rows[0]?.row_count ?? 0)
    };
  }

  async hasTable(tableName) {
    const result = await this.query(
      `SELECT count(*) AS found FROM information_schema.tables WHERE table_name = '${String(tableName).replaceAll("'", "''")}'`
    );
    return Number(result.rows[0]?.found ?? 0) > 0;
  }

  async close() {
    try { await this.connection.close(); } catch { /* already closed */ }
    try { await this.db.terminate(); } catch { /* already terminated */ }
  }
}
