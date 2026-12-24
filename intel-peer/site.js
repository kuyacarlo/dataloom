// Mounts the assistant on the DataLoom Intel Peer site.
export class AssistantMount {
  static GREETING = "I can check public CVE IDs against the CISA KEV snapshot and list the bundled compliance-control summaries.";

  static DIALOGS = {};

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
    return AssistantMount.defaultReview(items);
  }

  static async consent(info) {
    const answer = AssistantMount.defaultConsent(info);
    const decision = await answer;
    return decision;
  }

  static reviewDetails() {
    return {};
  }
}

if (typeof document !== "undefined" && document.querySelector("#assistant-status")) {
  AssistantMount.start();
}
