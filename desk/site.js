// Mounts the DataLoom assistant and gives the irreversible finalize action its
// page-specific confirmation dialog.
import { App } from "./script.js";

export class AssistantMount {
  static GREETING = "I can run the local UAR or vulnerability audit, record reviewer decisions from finding IDs, and finalize the SHA-256 audit receipt. Raw rows stay in this browser.";

  static DIALOGS = {
    finalize_audit_pack: {
      title: "Finalize this audit pack?",
      sentence: "This creates the audit receipt for the current findings and reviewer decisions. You can still inspect it on the page afterwards.",
      confirm: "Finalize audit receipt",
      decline: "Keep reviewing"
    }
  };

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href
      });
      AssistantMount.engine = booted.engine;
      const chatInput = document.querySelector("#ns-input");
      if (chatInput && !chatInput.getAttribute("aria-label")) {
        chatInput.setAttribute("aria-label", "Type a request to the assistant");
      }
      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      booted.engine.onActionConfirm = AssistantMount.review;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;
      const needsKey = AssistantMount.needsKey(booted.engine);
      status.textContent = needsKey
        ? "Assistant needs your AI provider key. Add it in AI model settings below."
        : "Assistant connected to this page.";
      if (!needsKey) AssistantMount.greet();
      return booted.engine;
    } catch (error) {
      status.textContent = "The assistant could not load. You can still use the page directly.";
      console.error("Assistant startup failed", error);
      return null;
    }
  }

  static needsKey(engine) {
    return !engine.mockLLM
      && !engine.publisherFundedLLM
      && (!engine.byokKey || engine.byokKey === "demo");
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) first.textContent = AssistantMount.GREETING;
  }

  static async review(items) {
    let confirmed = false;
    const pageOrigin = new URL(document.URL).origin;
    if (items.length > 1) {
      for (const item of items) {
        if (item.origin === pageOrigin && Object.hasOwn(AssistantMount.DIALOGS, item.action)) {
          throw new Error(`Nothing ran. "${AssistantMount.DIALOGS[item.action].confirm}" needs its own confirmation, so ask the assistant to do that on its own.`);
        }
      }
    }
    const own = items.length === 1 && items[0].origin === pageOrigin;
    if (own && Object.hasOwn(AssistantMount.DIALOGS, items[0].action)) {
      const content = AssistantMount.dialogContent(items[0]);
      if (content.refusal) throw new Error(content.refusal);
      confirmed = await AssistantMount.openDialog(content);
    } else {
      confirmed = await AssistantMount.defaultReview(items);
    }
    AssistantMount.keepFocusInChat();
    return confirmed;
  }

  static async consent(info) {
    const answer = AssistantMount.defaultConsent(info);
    AssistantMount.focusConsentCard();
    const decision = await answer;
    AssistantMount.keepFocusInChat();
    return decision;
  }

  static focusConsentCard() {
    const cards = document.querySelectorAll("#ns-msgs .ns-consent");
    const card = cards[cards.length - 1];
    const title = card ? card.querySelector(".ns-consent-title") : null;
    if (!title) return;
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", title.textContent);
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest("#agent-app")) return;
    title.tabIndex = -1;
    title.focus();
  }

  static dialogContent(item) {
    let details = {};
    try {
      details = AssistantMount.reviewDetails(item.action, item.arguments) || {};
    } catch (error) {
      console.error("Could not add details to the confirmation dialog", error);
    }
    return {
      ...AssistantMount.DIALOGS[item.action],
      details: details,
      refusal: details.refusal,
      exact: `${item.action} on ${item.origin} (${item.effect})\n${JSON.stringify(item.arguments, null, 2)}`
    };
  }

  static reviewDetails(action, args) {
    if (action !== "finalize_audit_pack") return {};
    const check = App.page.checkFinalize(args);
    if (!check.ok) return { refusal: check.reason };
    return check.details;
  }

  static openDialog(content) {
    return new Promise((resolve) => {
      const dialog = document.createElement("dialog");
      dialog.className = "assistant-review";
      const heading = document.createElement("h2");
      heading.textContent = content.title || "Confirm action";
      heading.setAttribute("autofocus", "");
      heading.tabIndex = -1;
      const sentence = document.createElement("p");
      sentence.textContent = content.sentence || "";
      dialog.append(heading, sentence);
      if (content.details && Object.keys(content.details).length) {
        const dl = document.createElement("dl");
        for (const [label, value] of Object.entries(content.details)) {
          const dt = document.createElement("dt");
          dt.textContent = label;
          const dd = document.createElement("dd");
          dd.textContent = String(value);
          dl.append(dt, dd);
        }
        dialog.append(dl);
      }
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Technical details";
      const pre = document.createElement("pre");
      pre.textContent = content.exact || "";
      details.append(summary, pre);
      dialog.append(details);
      const confirm = document.createElement("button");
      confirm.textContent = content.confirm || "Confirm";
      confirm.type = "button";
      const decline = document.createElement("button");
      decline.textContent = content.decline || "Cancel";
      decline.type = "button";
      decline.className = "assistant-decline";
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        try { dialog.close(); } catch { /* already closed */ }
        dialog.remove();
        resolve(value);
      };
      confirm.addEventListener("click", () => finish(true));
      decline.addEventListener("click", () => finish(false));
      dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        finish(false);
      });
      dialog.addEventListener("close", () => finish(false));
      const actions = document.createElement("div");
      actions.className = "assistant-actions";
      actions.append(confirm, decline);
      dialog.append(actions);
      document.body.append(dialog);
      dialog.showModal();
      heading.focus();
    });
  }

  static keepFocusInChat() {
    const input = document.querySelector("#ns-input");
    if (input && typeof input.focus === "function") input.focus({ preventScroll: true });
  }
}

if (typeof document !== "undefined" && document.querySelector("#assistant-status")) {
  AssistantMount.start();
}
