---
marp: true
theme: default
paginate: false
size: 16:9
html: true
style: |
  :root {
    --paper: #f4f6f3;
    --ink: #17211e;
    --muted: #465651;
    --surface: #ffffff;
    --rule: #c4cfca;
    --accent: #185a45;
    --accent-soft: #e6efe9;
  }
  section {
    background: var(--paper);
    color: var(--ink);
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    font-size: 1.75rem;
    line-height: 1.4;
    padding: 3.25rem 3.75rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
  }
  h1, h2, h3, p { margin: 0; }
  h1, h2, h3 { color: var(--ink); }
  .accent { color: var(--accent); }
  .mono, code, pre {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
  }
  .headline {
    font-size: 3.25rem;
    line-height: 1.12;
    letter-spacing: -0.02em;
    font-weight: 700;
    color: var(--ink);
    margin-bottom: 2rem;
  }
  .subline {
    font-size: 1.5rem;
    color: var(--muted);
    margin-top: 1.75rem;
    max-width: 70rem;
    line-height: 1.4;
  }

  /* Cover */
  section.cover { align-items: center; text-align: center; }
  .cover-mark {
    width: 6rem;
    height: 6rem;
    display: block;
    margin: 0 auto 1.5rem;
  }
  section.cover h1 {
    font-size: 5.5rem;
    letter-spacing: -0.03em;
    line-height: 1;
    font-weight: 700;
  }
  .cover-sub {
    font-size: 2rem;
    color: var(--muted);
    margin-top: 1.5rem;
    max-width: 46rem;
    line-height: 1.3;
  }
  .cover-meta {
    font-size: 1.5rem;
    color: var(--accent);
    margin-top: 2rem;
    font-weight: 600;
  }

  /* Thesis */
  section.thesis { justify-content: center; }
  .thesis-line {
    font-size: 4.25rem;
    line-height: 1.12;
    font-weight: 700;
    letter-spacing: -0.025em;
    max-width: 64rem;
  }

  /* Equation */
  .eq-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.85rem;
    width: 100%;
  }
  .eq-term {
    flex: 1;
    background: var(--surface);
    border: 0.0625rem solid var(--rule);
    border-radius: 0.75rem;
    padding: 1.5rem 0.9rem;
    text-align: center;
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.2;
  }
  .eq-result {
    background: var(--accent);
    border-color: var(--accent);
    color: #ffffff;
  }
  .eq-op {
    font-size: 2.25rem;
    font-weight: 600;
    color: var(--accent);
  }

  /* Product screens */
  section.screen {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 2.5rem;
    align-items: center;
  }
  section.screen .headline {
    font-size: 2.75rem;
    margin-bottom: 1.5rem;
  }
  .bullets {
    margin: 0;
    padding-left: 1.4rem;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    font-size: 1.625rem;
    line-height: 1.35;
  }
  .bullets li::marker { color: var(--accent); }
  .shot-frame {
    height: 34rem;
    overflow: hidden;
    border: 0.0625rem solid var(--rule);
    border-radius: 0.9rem;
    background: var(--surface);
  }
  .shot-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 0%;
    display: block;
  }
  .shot-desk img { object-position: 50% 8%; }

  /* Split execution mechanism */
  section.mechanism .headline {
    font-size: 2.9rem;
    margin-bottom: 2rem;
  }
  .flow {
    display: grid;
    grid-template-columns: 1fr 0.9fr 1fr;
    gap: 1.25rem;
    align-items: stretch;
  }
  .flow-box {
    background: var(--surface);
    border: 0.0625rem solid var(--rule);
    border-radius: 0.9rem;
    padding: 1.5rem 1.35rem;
  }
  .flow-box h3 {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 1.65rem;
    color: var(--accent);
    margin-bottom: 1rem;
    font-weight: 700;
  }
  .flow-box p {
    font-size: 1.5rem;
    line-height: 1.35;
    margin-top: 0.5rem;
  }
  .flow-mid {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.75rem;
    text-align: center;
  }
  .consent-chip {
    background: var(--accent-soft);
    border: 0.0625rem solid var(--accent);
    color: var(--accent);
    border-radius: 0.6rem;
    padding: 0.5rem 0.9rem;
    font-size: 1.5rem;
    font-weight: 600;
  }
  .payload-chip {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 1.5rem;
    line-height: 1.35;
    color: var(--ink);
  }
  .flow-arrow {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--accent);
  }

  /* Egress payload */
  section.egress .headline {
    font-size: 2.75rem;
    margin-bottom: 1.5rem;
  }
  .egress-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 2.25rem;
    align-items: start;
  }
  .payload-panel {
    background: var(--ink);
    color: var(--paper);
    border-radius: 0.9rem;
    padding: 1.1rem 1.35rem;
  }
  .panel-label {
    font-size: 1.5rem;
    color: #a9c7ba;
    margin-bottom: 0.6rem;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
  }
  .payload-panel pre,
  .payload-panel code {
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    font-size: 1.5rem;
    line-height: 1.2;
    white-space: pre;
    overflow: hidden;
    color: var(--paper);
  }
  section.egress .bullets {
    font-size: 1.5rem;
    gap: 1rem;
  }

  /* Receipt */
  section.receipt .headline {
    font-size: 2.75rem;
    margin-bottom: 1.75rem;
  }
  .receipt-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1.25rem;
  }
  .receipt-card {
    background: var(--surface);
    border: 0.0625rem solid var(--rule);
    border-radius: 0.9rem;
    padding: 1.4rem 1.35rem;
  }
  .receipt-card h3 {
    font-size: 1.5rem;
    color: var(--accent);
    margin-bottom: 0.75rem;
    font-weight: 700;
  }
  .receipt-card p {
    font-size: 1.5rem;
    line-height: 1.35;
    margin-top: 0.5rem;
  }

  /* Proof */
  section.proof .headline {
    font-size: 2.9rem;
    margin-bottom: 1.75rem;
  }
  .proof-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    font-size: 1.625rem;
    line-height: 1.35;
  }
  .proof-list li {
    display: grid;
    grid-template-columns: 8.5rem 1fr;
    gap: 1rem;
    align-items: start;
  }
  .tag {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--accent);
  }
  .limit {
    border-left: 0.2rem solid var(--accent);
    padding-left: 1rem;
  }

  /* Audience */
  section.audience .headline {
    font-size: 3rem;
    margin-bottom: 1.75rem;
  }
  section.audience .bullets {
    font-size: 1.7rem;
    gap: 1.3rem;
  }

  /* Impact */
  section.impact .headline {
    font-size: 2.9rem;
    margin-bottom: 2rem;
  }
  .stat-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
  .stat {
    background: var(--surface);
    border: 0.0625rem solid var(--rule);
    border-radius: 0.9rem;
    padding: 1.5rem 1.4rem;
  }
  .stat-num {
    font-size: 2.85rem;
    line-height: 1;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: -0.02em;
  }
  .stat p:last-child {
    font-size: 1.5rem;
    line-height: 1.35;
    margin-top: 0.85rem;
  }
  .measure {
    font-size: 1.5rem;
    color: var(--muted);
    margin-top: 1.75rem;
    line-height: 1.4;
  }

  /* Closing */
  section.closing { align-items: center; text-align: center; }
  .closing-line {
    font-size: 4rem;
    line-height: 1.12;
    font-weight: 700;
    letter-spacing: -0.025em;
  }
  .closing-cta {
    font-size: 1.75rem;
    color: var(--muted);
    margin-top: 1.5rem;
  }
  .urls {
    margin-top: 2rem;
    border-top: 0.0625rem solid var(--rule);
    padding-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }
  .urls p { font-size: 1.5rem; }
  .url-label {
    font-weight: 700;
    color: var(--accent);
    margin-right: 0.6rem;
  }
---

<!-- _class: cover -->
<div class="cover-inner">
  <img class="cover-mark" src="../desk/favicon.svg" alt="DataLoom mark">
  <h1>DataLoom</h1>
  <p class="cover-sub">Zero-upload evidence triage for access reviews and vulnerability findings</p>
  <p class="cover-meta">Cognizant Open Agentic Web Challenge</p>
</div>

<!-- NOTE: 0:00-0:05. Name the product and category. No key, synthetic data only. -->

---

<!-- _class: thesis -->
<p class="thesis-line">The audit needs the evidence.<br><span class="accent">The rows can't leave the tab.</span></p>

<!-- NOTE: 0:05-0:12. State the tension in plain words. Pause after the second line. -->

---

<!-- _class: equation -->
<h2 class="headline">What changes</h2>
<div class="eq-row">
  <div class="eq-term">Private CSVs</div>
  <div class="eq-op">+</div>
  <div class="eq-term">Browser DuckDB-WASM</div>
  <div class="eq-op">+</div>
  <div class="eq-term">Consent-gated public peer</div>
  <div class="eq-op">=</div>
  <div class="eq-term eq-result">SHA-256 audit receipt</div>
</div>
<p class="subline">No backend. No upload. No API key needed for the full zero-key workflow.</p>

<!-- NOTE: 0:12-0:20. Compress the solution. Fixed SQL runs locally; the peer is optional and gated. -->

---

<!-- _class: screen -->
<div class="screen-copy">
  <h2 class="headline">8 findings from HRIS + IAM, computed in the tab.</h2>
  <ul class="bullets">
    <li>Flags terminated accounts with live access, unapproved privileged roles, dormant logins, and IT self-review conflicts.</li>
    <li>8 findings · 4 high or critical · 5 controls touched</li>
    <li>Fixed preset SQL in DuckDB-WASM; bundled synthetic HRIS and IAM CSVs.</li>
  </ul>
</div>
<div class="shot-frame shot-desk">
  <img src="../docs/screenshots/desk-1440.png" alt="DataLoom desk workbench after the user access review shows 8 findings, 4 high or critical, and 5 controls touched">
</div>

<!-- NOTE: 0:20-0:32. Point to the summary strip and findings table. These are the verified UAR numbers on synthetic data. -->

---

<!-- _class: screen -->
<div class="screen-copy">
  <h2 class="headline">177 bytes out. 3 CISA KEV matches back.</h2>
  <ul class="bullets">
    <li>Vulnerability preset: 11 findings from 10 synthetic scanner rows, 6 public CVE IDs.</li>
    <li>Peer matches CVE-2021-44228, CVE-2023-34362, and CVE-2024-3400 in the pinned KEV snapshot.</li>
    <li>3 CVEs not in KEV are listed as missing — not proof of safety.</li>
  </ul>
</div>
<div class="shot-frame">
  <img src="../docs/screenshots/intel-peer-1440.png" alt="DataLoom intel peer shows 1,867 KEV records, catalog version 2026.12.23, and the KEV table">
</div>

<!-- NOTE: 0:32-0:46. The peer is read-only. The snapshot is pinned to 2026.12.23 with 1,867 records and a recorded SHA-256. -->

---

<!-- _class: mechanism -->
<h2 class="headline">Two origins. One consent card. Only public IDs cross.</h2>
<div class="flow">
  <div class="flow-box">
    <h3>dataloom-desk</h3>
    <p>Private HRIS, IAM, and scanner rows</p>
    <p>DuckDB-WASM · fixed SQL</p>
    <p>Reviewer decisions · receipt</p>
  </div>
  <div class="flow-mid">
    <div class="consent-chip">Consent card</div>
    <div class="flow-arrow">→ 109–177 B public IDs</div>
    <div class="payload-chip">cve_ids + control_codes</div>
    <div class="flow-arrow">← KEV matches + controls</div>
  </div>
  <div class="flow-box">
    <h3>dataloom-intel-peer</h3>
    <p>Read-only public actions</p>
    <p>1,867 KEV records · 2026.12.23</p>
    <p>6 control summaries + legal context</p>
  </div>
</div>
<p class="subline">Raw rows, emails, hostnames, and internal IPs stay in the desk tab.</p>

<!-- NOTE: 0:46-0:58. Trace one payload: desk builds it locally, consent card shows exact bytes, peer returns enrichment. -->

---

<!-- _class: egress -->
<h2 class="headline">What leaves the tab, shown byte-for-byte before consent.</h2>
<div class="egress-grid">
  <div class="payload-panel">
    <p class="panel-label">177-byte vulnerability payload</p>
    <pre>{
  "cve_ids": [
    "CVE-2021-44228",
    "CVE-2022-3602",
    "CVE-2023-34362",
    "CVE-2023-38545",
    "CVE-2024-3400",
    "CVE-2026-9999"
  ],
  "control_codes": [
    "ISO27001-A.8.2",
    "ISO27001-A.8.8",
    "SOC2-CC6.1"
  ]
}</pre>
  </div>
  <ul class="bullets">
    <li>Allowlist: only <code>cve_ids</code> and <code>control_codes</code>. Rejects emails, IPv4 addresses, hostnames, private-key markers, unexpected fields, and payloads over 16,000 bytes.</li>
    <li>Consent dialog shows the peer origin and exact JSON. Declining sends nothing.</li>
    <li>Zero-key mode sends 0 bytes to any LLM.</li>
  </ul>
</div>

<!-- NOTE: 0:58-1:12. Read the payload as public identifiers only. The consent dialog is the boundary, not a policy promise. -->

---

<!-- _class: receipt -->
<h2 class="headline">One export binds inputs, SQL, snapshot, and decisions.</h2>
<div class="receipt-grid">
  <div class="receipt-card">
    <h3>Receipt hash</h3>
    <p>SHA-256 over canonical JSON of the receipt body.</p>
    <p class="mono">dataloom-audit-receipt/v1</p>
  </div>
  <div class="receipt-card">
    <h3>Bound evidence</h3>
    <p>Input file hashes · executed SQL · finding and decision tables.</p>
    <p>Peer origin · snapshot 2026.12.23 · SHA-256 <span class="mono">a3f9e35384b410fa…</span></p>
  </div>
  <div class="receipt-card">
    <h3>Export</h3>
    <p>Markdown · CSV · JSON</p>
    <p>Finalize is irreversible in the session and asks for confirmation first.</p>
  </div>
</div>
<p class="subline">Receipt privacy fields: <span class="mono">raw_rows_left_browser: 0</span> and <span class="mono">pii_fields_in_receipt: 0</span>. Self-verifying digest manifest — not a third-party signature or server timestamp.</p>

<!-- NOTE: 1:12-1:24. Finalizing is irreversible and asks first. The hash proves what was bound at export time, nothing more. -->

---

<!-- _class: proof -->
<h2 class="headline">Live, deployed, and checked — scripted-only.</h2>
<ul class="proof-list">
  <li><span class="tag">PASS</span><span><code>check_site.mjs --scripted-only</code> on both live HTTPS origins; <code>check_partner.mjs</code> OK (GitHub Actions run 51639219064).</span></li>
  <li><span class="tag">VERIFIED</span><span>Zero-key browser flow: UAR 8 findings, vulnerability 11 findings, peer lookup, receipt finalize and download.</span></li>
  <li><span class="tag">PASS</span><span>9 unit tests; <code>check-all.mjs</code> 4 checks passed; MIT source, static deploy.</span></li>
</ul>
<p class="subline limit">Limit: real-key conformance is pending. The default router is OpenRouter; the page passes scripted-only checks and the zero-key flow works. A real-key run with <code>CONFORMANCE_OPENROUTER_API_KEY</code> has not been executed.</p>

<!-- NOTE: 1:24-1:38. State the scripted-only boundary plainly. Do not claim a real-key PASS. -->

---

<!-- _class: audience -->
<h2 class="headline">For the export-driven audit moment.</h2>
<ul class="bullets">
  <li><strong>Who:</strong> solo or lean DevSecOps, IT-ops and security leads, GRC analysts, and fractional vCISOs serving 20–250-person firms.</li>
  <li><strong>When:</strong> an ISO 27001, SOC 2, or PCI DSS v4.0.1 audit or a CISA KEV alert hits, and the evidence is still CSV exports.</li>
  <li><strong>Why now:</strong> 48% of employees report uploading company information into public AI tools (KPMG / University of Melbourne 2025, 48,000+ people surveyed). Public KEV snapshots and OAW split execution make consent-gated lookup possible without a backend.</li>
</ul>
<p class="subline">Not a continuous-compliance platform, certification, or replacement for existing GRC suites.</p>

<!-- NOTE: 1:38-1:48. Name the user and the trigger. Keep the stat sourced and directional. -->

---

<!-- _class: impact -->
<h2 class="headline">Measured on the artifact, not estimated.</h2>
<div class="stat-row">
  <div class="stat">
    <p class="stat-num">0</p>
    <p>raw rows outbound in zero-key mode</p>
  </div>
  <div class="stat">
    <p class="stat-num">109–177 B</p>
    <p>public payload per peer lookup</p>
  </div>
  <div class="stat">
    <p class="stat-num">1,867</p>
    <p>KEV records joined locally from a pinned snapshot</p>
  </div>
</div>
<p class="measure">Measured by the Outbound Payload Inspector, egress allowlist tests, and receipt privacy fields (<span class="mono">raw_rows_left_browser: 0</span>, <span class="mono">pii_fields_in_receipt: 0</span>).</p>

<!-- NOTE: 1:48-1:55. These are counts from the demo flow, not survey estimates. Mention the measurement method. -->

---

<!-- _class: closing -->
<div class="closing-inner">
  <p class="closing-line">Evidence crosses.<br><span class="accent">Raw rows don't.</span></p>
  <p class="closing-cta">Try it in your browser — no API key needed. MIT · synthetic demo data.</p>
  <div class="urls">
    <p><span class="url-label">Desk</span><span class="mono">https://dataloom.kuyacarlo.dev/</span></p>
    <p><span class="url-label">Peer</span><span class="mono">https://dataloom-peer.kuyacarlo.dev/</span></p>
    <p><span class="url-label">Repo</span><span class="mono">https://github.com/kuyacarlo/dataloom</span></p>
  </div>
</div>

<!-- NOTE: 1:55-2:00. Call back to the thesis and stop. Let the URLs sit on screen. -->
