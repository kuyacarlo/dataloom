// Zero-key OAW action-bridge client for the DataLoom intel peer.
// Calls the peer's read-only bridge directly; no LLM key or model call is needed.
import { ActionBridgeClient } from "../runtime/action-transport.js";

export class PeerClient {
  constructor({ origin, network = "dataloom_intel_peer" }) {
    const base = new URL("/", origin);
    this.origin = base.origin;
    this.network = network;
    this.bridgeUrl = new URL("bridge/action-bridge.html", base).href;
    this.client = null;
    this.connecting = null;
    this.seq = 0;
  }

  async connect() {
    if (this.client?.port) return this.client;
    if (!this.connecting) {
      this.connecting = (async () => {
        const client = new ActionBridgeClient(this.bridgeUrl, "DataLoom Intel Peer");
        await client.connect();
        const catalog = await client.request("catalog");
        if (!Array.isArray(catalog)) {
          client.dispose();
          throw new Error("Intel peer bridge returned an invalid catalog.");
        }
        this.client = client;
        return client;
      })().catch((error) => {
        this.connecting = null;
        throw error;
      });
    }
    return this.connecting;
  }

  async execute(name, args = {}) {
    const client = await this.connect();
    const requestId = `dataloom-${Date.now()}-${++this.seq}`;
    return client.request("execute", { name, args, requestId, slyData: {} });
  }

  async enrich(payload) {
    // The bridge processes one request at a time on one frame; reuse it sequentially.
    const kev = await this.execute("match_kev", { cve_ids: payload.cve_ids || [] });
    const controls = await this.execute("list_controls", { codes: payload.control_codes || [] });
    const snapshot = await this.execute("get_peer_snapshot", {});
    return { kev, controls, snapshot };
  }

  dispose() {
    this.client?.dispose();
    this.client = null;
    this.connecting = null;
  }
}
