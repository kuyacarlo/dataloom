import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { listControls, matchKev, normalizeCveIds, summarizeSnapshot } from "../lib/catalog.js";

const kev = JSON.parse(await readFile(new URL("../data/cisa-kev.json", import.meta.url), "utf8"));
const controls = JSON.parse(await readFile(new URL("../data/controls.json", import.meta.url), "utf8"));
const snapshot = JSON.parse(await readFile(new URL("../data/snapshot.json", import.meta.url), "utf8"));

test("normalizeCveIds keeps only valid sorted unique CVE IDs", () => {
  assert.deepEqual(normalizeCveIds(["cve-2021-44228", "CVE-2021-44228", "CVE-2023-34362", "not-a-cve"]), [
    "CVE-2021-44228",
    "CVE-2023-34362"
  ]);
  assert.deepEqual(normalizeCveIds(null), []);
});

test("matchKev finds known KEV entries and reports missing CVEs", () => {
  const result = matchKev(kev, ["CVE-2021-44228", "CVE-2023-34362", "CVE-2099-0001"]);
  assert.equal(result.queried.length, 3);
  assert.equal(result.matches.length >= 2, true);
  assert.equal(result.matches.some((entry) => entry.cve_id === "CVE-2021-44228"), true);
  assert.deepEqual(result.missing, ["CVE-2099-0001"]);
  assert.equal(result.catalog_version, kev.catalogVersion);
});

test("listControls filters by code and returns all when omitted", () => {
  const all = listControls(controls, []);
  assert.equal(all.count, controls.controls.length);
  const selected = listControls(controls, ["PCI-DSS-7.2.4", "ISO27001-A.5.18"]);
  assert.deepEqual(selected.controls.map((c) => c.code), ["ISO27001-A.5.18", "PCI-DSS-7.2.4"]);
  const unknown = listControls(controls, ["NOT-A-CODE"]);
  assert.equal(unknown.count, 0);
});

test("snapshot metadata matches bundled KEV file", () => {
  const summary = summarizeSnapshot(kev, controls, snapshot);
  assert.equal(summary.cisa_kev.count, kev.count);
  assert.equal(summary.cisa_kev.sha256, snapshot.sha256);
  assert.equal(summary.controls.count, controls.controls.length);
  assert.equal(summary.read_only, true);
});
