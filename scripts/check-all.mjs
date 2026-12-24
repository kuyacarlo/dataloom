// Deterministic check for the two-site DataLoom project. No browser required.
//
// Usage:
//   node scripts/check-all.mjs [--networks-only]
//
// Runs, in order:
//   1. build_network.mjs --check for desk and intel-peer (with --manifest and --runtime)
//   2. node --test for each site's test glob (skipped with --networks-only)
//
// Exits 0 only when every step exits 0.

import { spawnSync } from "node:child_process";
import { resolveBuildNetwork, runSiteBuild, REPO_ROOT, SITES, TEST_GLOBS } from "./build-networks.mjs";

const USAGE = "Usage: node scripts/check-all.mjs [--networks-only]";

/**
 * Run one child process and report its exit status.
 *
 * :param label: Human label for the step.
 * :param args: Arguments passed to the current Node binary.
 * :return: True when the process exited 0.
 */
function runStep(label, args) {
  console.log(`== ${label} ==`);
  const result = spawnSync(process.execPath, args, { cwd: REPO_ROOT, stdio: "inherit" });
  if (result.error) {
    console.error(`FAIL: ${label}: ${result.error.message}`);
    return false;
  }
  if (result.status !== 0) {
    console.error(`FAIL: ${label}: exit ${result.status ?? "signal"}`);
    return false;
  }
  return true;
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(USAGE);
  process.exit(0);
}
const unknown = args.filter((arg) => arg !== "--networks-only");
if (unknown.length > 0) {
  console.error(`Unknown argument: ${unknown.join(" ")}`);
  console.error(USAGE);
  process.exit(2);
}
const networksOnly = args.includes("--networks-only");

const nodeMajor = Number(process.versions.node.split(".")[0]);
if (nodeMajor < 22) {
  console.error(`FAIL: Node 22+ required, running ${process.versions.node}`);
  process.exit(1);
}

let buildNetwork;
try {
  buildNetwork = resolveBuildNetwork();
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exit(1);
}

const results = [];
for (const site of SITES) {
  const result = runSiteBuild(site, { buildNetwork, check: true });
  if (result.error) {
    console.error(`FAIL: ${site.name} network: ${result.error.message}`);
    results.push({ label: `${site.name} network`, ok: false });
  } else if (result.status !== 0) {
    console.error(`FAIL: ${site.name} network: exit ${result.status ?? "signal"}`);
    results.push({ label: `${site.name} network`, ok: false });
  } else {
    results.push({ label: `${site.name} network`, ok: true });
  }
}

if (!networksOnly) {
  for (const glob of TEST_GLOBS) {
    const ok = runStep(`test: ${glob}`, ["--test", glob]);
    results.push({ label: `test: ${glob}`, ok });
  }
}

const failures = results.filter((result) => !result.ok).map((result) => result.label);
if (failures.length > 0) {
  console.error(`FAIL: ${failures.length} of ${results.length} checks failed: ${failures.join(", ")}`);
  process.exitCode = 1;
} else {
  console.log(`PASS: ${results.length} checks passed`);
}
