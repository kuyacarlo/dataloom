// OAW site actions for the DataLoom desk. Each action wraps the same page operations
// used by the manual UI. Results contain summaries, finding IDs, public CVE IDs and
// control codes only; raw local rows are never returned to the model.
import { App } from "./script.js";

const DECISIONS = ["RETAIN", "REVOKE", "REMEDIATE", "ACCEPT_RISK"];

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.stateAction());
    actions.register(SiteActions.loadLocalTableAction());
    actions.register(SiteActions.runAuditAction());
    actions.register(SiteActions.extractKeysAction());
    actions.register(SiteActions.commitSignoffAction());
    actions.register(SiteActions.finalizePackAction());
  }

  static stateAction() {
    return {
      name: "get_workbench_state",
      description: "Read the current DataLoom workbench state: loaded table schemas and counts, preset, audit summary, finding IDs/types/controls, decision counts and peer status. Changes nothing. Returns no raw rows or personal fields. Call it before answering about the page and again in each turn that needs the current expectedVersion.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, required: [], additionalProperties: false },
      execute: SiteActions.readState
    };
  }

  static loadLocalTableAction() {
    return {
      name: "load_local_table",
      description: "Load the bundled synthetic CSV tables for a preset into local DuckDB-WASM in the browser: 'uar' loads hris_roster and iam_entitlements; 'vuln' loads trivy_scan. Returns table names, columns and row counts only. No data is uploaded.",
      effect: "write",
      inputSchema: {
        type: "object",
        properties: {
          bundle: {
            type: "string",
            enum: ["uar", "vuln"],
            description: "Synthetic bundle to load: uar or vuln."
          }
        },
        required: ["bundle"],
        additionalProperties: false
      },
      execute: SiteActions.loadLocalTable
    };
  }

  static runAuditAction() {
    return {
      name: "run_deterministic_audit",
      description: "Run the fixed deterministic DuckDB audit query for a preset locally: 'uar' flags terminated-account, privileged-approval, dormant and self-review exceptions; 'vuln' dedupes scanner findings and flags high/critical, duplicate and missing-fix rows. Loads the synthetic bundle automatically if needed. Returns finding IDs and types, severity counts, control codes and executed SQL; never raw rows. Call get_workbench_state in the same turn for the latest version.",
      effect: "write",
      inputSchema: {
        type: "object",
        properties: {
          preset: {
            type: "string",
            enum: ["uar", "vuln"],
            description: "Deterministic audit preset: uar or vuln."
          }
        },
        required: ["preset"],
        additionalProperties: false
      },
      execute: SiteActions.runAudit
    };
  }

  static extractKeysAction() {
    return {
      name: "extract_sanitized_lookup_keys",
      description: "Build the sanitized public lookup payload for the current findings: only unique CVE IDs and compliance control codes. Returns the exact JSON payload and byte length. Use the result to know what may be sent to the intel peer; never add employee names, emails, hostnames, IPs or raw rows.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, required: [], additionalProperties: false },
      execute: SiteActions.extractKeys
    };
  }

  static commitSignoffAction() {
    return {
      name: "commit_reviewer_signoff",
      description: "Record one human reviewer decision for an existing finding_id from get_workbench_state. Decision must be RETAIN, REVOKE, REMEDIATE or ACCEPT_RISK. Requires the finding_id, decision, a short rationale and the reviewer name. Returns the updated version and decision counts; does not finalize the audit pack.",
      effect: "write",
      inputSchema: {
        type: "object",
        properties: {
          finding_id: {
            type: "string",
            minLength: 1,
            maxLength: 200,
            description: "Finding ID from website_get_workbench_state or website_run_deterministic_audit."
          },
          decision: {
            type: "string",
            enum: DECISIONS,
            description: "Reviewer decision: RETAIN, REVOKE, REMEDIATE or ACCEPT_RISK."
          },
          rationale: {
            type: "string",
            minLength: 2,
            maxLength: 500,
            description: "Short reason for the decision."
          },
          reviewer: {
            type: "string",
            minLength: 2,
            maxLength: 120,
            description: "Reviewer name or role."
          }
        },
        required: ["finding_id", "decision", "rationale", "reviewer"],
        additionalProperties: false
      },
      execute: SiteActions.commitSignoff
    };
  }

  static finalizePackAction() {
    return {
      name: "finalize_audit_pack",
      description: "Finalize the audit receipt for the current audit and decisions. The browser asks the visitor to confirm first because this is irreversible in the session. In the turn you call it, first call website_get_workbench_state and wait for its result: pass its expectedVersion as expectedVersion, and the visitor's reviewer_name. Returns the SHA-256 receipt hash and summary, not raw rows.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        properties: {
          reviewer_name: {
            type: "string",
            minLength: 2,
            maxLength: 80,
            description: "Reviewer name shown on the audit receipt."
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Latest expectedVersion from website_get_workbench_state in this turn."
          }
        },
        required: ["reviewer_name", "expectedVersion"],
        additionalProperties: false
      },
      execute: SiteActions.finalizePack
    };
  }

  static readState() {
    return App.page.publicState();
  }

  static loadLocalTable(args) {
    return App.page.loadBundle(args.bundle);
  }

  static runAudit(args) {
    return App.page.runAudit(args.preset);
  }

  static extractKeys() {
    return App.page.extractKeys();
  }

  static commitSignoff(args) {
    return App.page.recordDecision(args);
  }

  static finalizePack(args) {
    return App.page.finalizeAuditPack(args);
  }
}

export const registerActions = SiteActions.registerActions;
