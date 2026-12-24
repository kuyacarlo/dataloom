// Local OAW actions for the intel peer's own assistant. They share the same pure
// catalog queries as the action bridge.
import { listControls, loadPeerData, matchKev, normalizeCveIds, summarizeSnapshot } from "./lib/catalog.js";

let cachedDataPromise = null;

function peerData() {
  if (!cachedDataPromise) cachedDataPromise = loadPeerData(import.meta.url);
  return cachedDataPromise;
}

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.snapshotAction());
    actions.register(SiteActions.matchKevAction());
    actions.register(SiteActions.controlsAction());
  }

  static snapshotAction() {
    return {
      name: "get_peer_snapshot",
      description: "Read the public intel peer snapshot metadata: CISA KEV catalog version, date, record count, SHA-256 hash and the compliance-control reference version. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false, required: [] },
      execute: SiteActions.getSnapshot
    };
  }

  static matchKevAction() {
    return {
      name: "match_kev",
      description: "Check a list of public CVE IDs against the bundled CISA KEV catalog. Returns matching entries and missing CVE IDs. Send only public CVE IDs; never send employee data, hostnames or internal IPs.",
      effect: "read",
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
      execute: SiteActions.matchKev
    };
  }

  static controlsAction() {
    return {
      name: "list_controls",
      description: "List the bundled compliance-control reference entries, optionally filtered by codes such as ISO27001-A.5.18 or PCI-DSS-7.2.4. Changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {
          codes: {
            type: "array",
            items: { type: "string", minLength: 2, maxLength: 64 },
            minItems: 0,
            maxItems: 50,
            description: "Optional control codes. Omit for all controls."
          }
        },
        required: [],
        additionalProperties: false
      },
      execute: SiteActions.listControls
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

export const registerActions = SiteActions.registerActions;
