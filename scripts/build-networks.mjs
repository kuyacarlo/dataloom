// Rebuild both DataLoom networks (and generated discovery/bridge files) with the OAW
// agentify-website build_network.mjs.
//
// Usage:
//   node scripts/build-networks.mjs
//
// build_network.mjs is resolved from:
//   1. DATALOOM_BUILD_NETWORK (path to the script)
//   2. ../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/build_network.mjs

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const SITES = [
  {
    name: "desk",
    hocon: "desk/dataloom_desk.hocon",
    manifest: "desk/agent-manifest.json",
    runtime: "desk/runtime",
  },
  {
    name: "intel-peer",
    hocon: "intel-peer/dataloom_intel_peer.hocon",
    manifest: "intel-peer/agent-manifest.json",
    runtime: "intel-peer/runtime",
  },
];

export const TEST_GLOBS = ["desk/tests/*.test.mjs", "intel-peer/tests/*.test.mjs"];

/**
 * Find the OAW build_network.mjs script, or throw with the paths that were checked.
 *
 * :param repoRoot: Repository root to resolve the sibling clone against.
 * :return: Absolute path to build_network.mjs.
 */
export function resolveBuildNetwork(repoRoot = REPO_ROOT) {
  const sibling = path.resolve(
    repoRoot,
    "../hackathon-research/cognizant-oaw-2026/agentic-web/skills/agentify-website/scripts/build_network.mjs",
  );
  const envPath = process.env.DATALOOM_BUILD_NETWORK;
  if (envPath) {
    const resolved = path.resolve(envPath);
    if (!existsSync(resolved)) {
      throw new Error(`DATALOOM_BUILD_NETWORK points at a missing file: ${resolved}`);
    }
    return resolved;
  }
  if (existsSync(sibling)) {
    return sibling;
  }
  throw new Error(
    [
      "build_network.mjs not found.",
      "Set DATALOOM_BUILD_NETWORK to the agentify-website scripts/build_network.mjs path, or clone agentic-web at:",
      `  ${sibling}`,
    ].join("\n"),
  );
}

/**
 * Run build_network.mjs for one site.
 *
 * :param site: One entry of SITES.
 * :param options: buildNetwork (absolute script path) and check (bool, pass --check).
 * :return: spawnSync result for the node process.
 */
export function runSiteBuild(site, { buildNetwork, check }) {
  const args = [site.hocon, "--manifest", site.manifest, "--runtime", site.runtime];
  if (check) {
    args.push("--check");
  }
  return spawnSync(process.execPath, [buildNetwork, ...args], {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  let buildNetwork;
  try {
    buildNetwork = resolveBuildNetwork();
  } catch (error) {
    console.error(`FAIL: ${error.message}`);
    process.exitCode = 1;
  }
  if (buildNetwork) {
    let failed = 0;
    for (const site of SITES) {
      console.log(`== build: ${site.name} network ==`);
      const result = runSiteBuild(site, { buildNetwork, check: false });
      if (result.error) {
        console.error(`FAIL: ${site.name} network: ${result.error.message}`);
        failed += 1;
      } else if (result.status !== 0) {
        console.error(`FAIL: ${site.name} network: exit ${result.status}`);
        failed += 1;
      }
    }
    if (failed > 0) {
      console.error(`FAIL: ${failed} of ${SITES.length} network builds failed`);
      process.exitCode = 1;
    } else {
      console.log(`PASS: rebuilt ${SITES.length} networks`);
    }
  }
}
