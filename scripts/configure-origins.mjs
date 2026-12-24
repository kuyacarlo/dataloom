// Point the desk at a deployed intel peer origin before building the production bundle.
// Usage: node scripts/configure-origins.mjs https://dataloom-intel-peer.example.workers.dev
//
// This updates desk/agent-manifest.json allowed_peers and the peer URL in
// desk/dataloom_desk.hocon (link_labels and agent tools). Rebuild networks afterwards
// with `node scripts/build-networks.mjs`.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const raw = process.argv[2];
if (!raw) {
  console.error("Usage: node scripts/configure-origins.mjs <https://intel-peer-origin>");
  process.exit(2);
}
let origin;
try {
  const parsed = new URL(raw);
  if (parsed.protocol !== "https:" && parsed.hostname !== "127.0.0.1" && parsed.hostname !== "localhost") {
    throw new Error("peer origin must be https (or localhost for local tests)");
  }
  origin = parsed.origin;
} catch (error) {
  console.error(`Invalid peer origin: ${error.message}`);
  process.exit(2);
}

const manifestPath = path.join(root, "desk", "agent-manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.allowed_peers = [origin];
manifest.peer_policy = {
  ...manifest.peer_policy,
  mode: "closed",
  note: "Calls only the intel peer in allowed_peers, after the visitor agrees on the consent card."
};
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

const hoconPath = path.join(root, "desk", "dataloom_desk.hocon");
const peerNetworkUrl = `${origin}/dataloom_intel_peer`;
const hocon = await readFile(hoconPath, "utf8");
const updated = hocon.replace(/https?:\/\/[^\s"']+\/dataloom_intel_peer/g, peerNetworkUrl);
if (updated === hocon && !hocon.includes(peerNetworkUrl)) {
  console.error("Could not find the intel peer URL in desk/dataloom_desk.hocon.");
  process.exit(1);
}
await writeFile(hoconPath, updated);
console.log(`Desk configured for intel peer: ${peerNetworkUrl}`);
console.log("Next: node scripts/build-networks.mjs");
