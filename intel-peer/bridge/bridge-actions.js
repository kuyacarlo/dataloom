// Shared read-only OAW actions for the DataLoom intel peer.
// Other agent websites may call these through the bridge; only public reference data
// is returned. There is no page state or private table here.
import { listControls, loadPeerData, matchKev, normalizeCveIds, summarizeSnapshot } from "../lib/catalog.js";

let cachedDataPromise = null;

function peerData() {
  if (!cachedDataPromise) cachedDataPromise = loadPeerData(import.meta.url);
  return cachedDataPromise;
}

class BridgeActions {
  static registerActions(actions) {
    actions.register(BridgeActions.snapshotAction());
    actions.register(BridgeActions.matchKevAction());
    actions.register(BridgeActions.controlsAction());
  }

  static snapshotAction() {
    return {
      name: "get_peer_snapshot",
      description: "Read the public intel peer snapshot metadata: CISA KEV catalog version, date, record count, SHA-256 hash and the compliance-control reference version. Changes nothing and contains no private data.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false, required: [] },
      execute: BridgeActions.getSnapshot
    };
  }

  static matchKevAction() {
    return {
      name: "match_kev",
      description: "Check a list of public CVE IDs against the bundled CISA KEV catalog. Returns matching KEV entries (vendor, product, due date, required action) and missing CVE IDs. Send only CVE IDs, never employee data, hostnames, IPs or raw rows.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        properties: {
          cve_ids: {
            type: "array",
            items: { type: "string", minLength: 6, maxLength: 32 },
            minItems: 0,
            maxItems: 200,
            description: "Public CVE IDs such as CVE-2021-44228."
          }
        },
        required: ["cve_ids"],
        additionalProperties: false
      },
      execute: BridgeActions.matchKev
    };
  }

  static controlsAction() {
    return {
      name: "list_controls",
      description: "List the bundled compliance-control reference entries, optionally filtered by control codes such as ISO27001-A.5.18 or PCI-DSS-7.2.4. Entries are paraphrased summaries with source links. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        properties: {
          codes: {
            type: "array",
            items: { type: "string", minLength: 2, maxLength: 64 },
            minItems: 0,
            maxItems: 50,
            description: "Optional control codes to retrieve. Omit or send an empty list for all controls."
          }
        },
        required: [],
        additionalProperties: false
      },
      execute: BridgeActions.listControls
    };
  }

  static async getSnapshot() {
    const data = await peerData();
    return summarizeSnapshot(data.kev, data.controls, data.snapshot);
  }

  static async matchKev(args) {
    const cves = normalizeCveIds(args.cve_ids);
    if (!Array.isArray(args.cve_ids) || cves.length !== args.cve_ids.length) {
      return { ok: false, reason: "cve_ids must contain valid public CVE IDs only, such as CVE-2021-44228." };
    }
    const data = await peerData();
    return { ok: true, ...matchKev(data.kev, cves) };
  }

  static async listControls(args) {
    const requested = Array.isArray(args.codes) ? args.codes : [];
    const data = await peerData();
    return { ok: true, ...listControls(data.controls, requested) };
  }
}

export const registerActions = BridgeActions.registerActions;
