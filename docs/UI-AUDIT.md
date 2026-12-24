# DataLoom UI Audit — desk and intel peer

Date: 2026-12-25 (local machine clock; Chrome logs in UTC 2026-12-24T17:25–17:28Z).
Scope: live local pages `http://127.0.0.1:8099/` (desk) and `http://127.0.0.1:8098/` (intel peer).
Audit only: no app code was changed. Owned outputs are this file and the four PNGs in `docs/screenshots/`.

## Method and device evidence

- Browser: headless Chromium `Chrome/159.0.8154.6` at
  `/home/kaoru/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`, driven over CDP
  using Node `v22.23.4` and its built-in `WebSocket`. No Playwright install was used.
- Viewports: `1440x900` and `390x844`, `deviceScaleFactor=1`, `mobile=false`, CSS media
  queries driven by viewport width. Measured `window.innerWidth` = 1440 and 390 respectively.
- Desk state before screenshots: `/tmp/opencode/audit-dataloom.mjs` clicked **Load synthetic data**
  (status `Loaded 2 synthetic tables locally.`, ~1.9 s), clicked **Run audit**
  (status `Audit complete: 8 findings in 59.8 ms.` at 1440 / `73.8 ms` at 390; 8 finding rows),
  clicked the first **Review** button (detail form visible), chose `REVOKE`, filled a rationale
  and saved (`1 of 8 findings have a recorded decision.`). Both desk screenshots therefore show
  live product state, not an empty shell.
- Intel peer state before screenshots: data loaded (`Showing 12 of 1867 matching KEV entries from
  1867 total.`, 7 controls, catalog version `2026.12.23`).
- Full-page screenshots used `Page.captureScreenshot({captureBeyondViewport:true, clip: cssContentSize})`.
  Intermediate crops for visual review were written only to `/tmp/opencode/previews/`, not the repo.
- Extra interaction/audit scripts (repo-external): `/tmp/opencode/audit-extra.mjs`,
  `/tmp/opencode/focus-check.mjs`. Results: `/tmp/opencode/audit-results.json`,
  `/tmp/opencode/audit-extra.json`, `/tmp/opencode/focus-check.json`.
- Snapshot note: other workspace processes modified files after the 01:25 capture (for example
  `desk/site.js` mtime 01:28 and new `docs/DEPLOYMENT.md`). The screenshots/measurements above
  are tied to the captured state; re-run the flow after concurrent changes land.

## Screenshots

All paths exist. Sizes are measured from the PNG files.

| File | Viewport | PNG pixels (full page) | Bytes | What it shows |
| --- | --- | --- | --- | --- |
| `docs/screenshots/desk-1440.png` | 1440x900 | 1440 x 8518 | 1,258,669 | UAR audit, 8 findings, selected finding detail, 1 REVOKE decision, assistant section |
| `docs/screenshots/desk-390.png` | 390x844 | 390 x 16137 | 1,311,757 | Same state at 390; cards replace the table |
| `docs/screenshots/intel-peer-1440.png` | 1440x900 | 1440 x 7032 | 944,596 | KEV table, 7 controls, assistant section |
| `docs/screenshots/intel-peer-390.png` | 390x844 | **411** x 13246 | 1,129,982 | Peer at 390; PNG is 411 px wide because full-page capture includes the 21 px horizontal overflow (finding A1) |

Viewport measurements: desk `innerWidth=390`, `documentElement.scrollWidth=390` (no horizontal scroll).
Peer at 390: `innerWidth=390`, `scrollWidth=411` (horizontal scroll). Both at 1440: `scrollWidth=1440`.

## Console, page errors, and network

- Console JS errors / uncaught exceptions: **0** on both pages at both viewports, including after
  load → audit → review → save, peer enrichment, and finalize.
- Failed requests / HTTP >= 400: only `GET /favicon.ico` → **404** on the 1440 runs of both origins
  (Chrome logged `Failed to load resource: ... 404`). No other failed loads.
- Browser log also emitted one verbose recommendation: `[DOM] Password field is not contained in
  a form` (the runtime's `#ns-key` password input is not inside a `<form>`).
- No external hosts were requested. All requests stayed on `127.0.0.1:8099` / `127.0.0.1:8098`.
- Assistant startup: no errors. Status moved from `Connecting…` to
  `Assistant needs your AI provider key. Add it in AI model settings below.`; `#agent-app` gained
  `ns-composed-app`, `.ns-chat`, `#ns-msgs` with the greeting, agent list (6 actions on desk / 3 on
  peer), and settings. No fallback error text appeared.
- Live controls exercised successfully: desk Load/audit/Review/Save decision, preset tab switch,
  Build sanitized lookup, Send lookup → consent dialog → **Keep data local** (closes, status
  `Peer lookup declined. No bytes were sent.`) and → **Send to intel peer** (desk asked peer bridge;
  `Peer answered: 0 KEV match(es), 5 control summary item(s).`; peer results/egress populated),
  Finalize (native confirm, accepted; receipt hash shown) and Download MD/CSV/JSON (files written:
  md 4644 B, csv 2226 B, json 6718 B). Peer search (`CVE-2021-44228` → 1 row; nonsense → 0 rows +
  clear empty-state message), submit search (`log4j` → 2 rows), ransomware filter (`Known` → `Showing
  40 of 366 matching KEV entries from 1867 total.`), and reset to 12 rows all worked.

## Findings (ordered by severity)

### A1 — HIGH — Intel peer has horizontal overflow at 390 px (acceptance failure)

- Evidence: at 390x844 `documentElement.scrollWidth=411` and `body.scrollWidth=411`; `.filter-row`
  is 358 px wide with 20 px padding, but its CSS grid track is `374px` (`gridTemplateColumns:
  "374px"`). The grid item minimum is the default `<input type="search">` intrinsic min-content
  width (default `size=20` at 24 px text). All five filter children are 374 px wide, from x=37 to
  x=411: the input, both labels, `#ransomware-filter`, and `#kev-search-button`. Screenshot
  `intel-peer-390.png` is 411 px wide and shows the input/button clipped off the right edge.
- Location: `intel-peer/styles.css:104-113` (`.filter-row { display:grid; grid-template-columns:1fr; }`),
  with `intel-peer/styles.css:117-125` (inputs) and `intel-peer/index.html:40-50`.
- Suggested fix: use `grid-template-columns: minmax(0, 1fr)` and let controls shrink/fill
  (`#kev-filter > * { min-width: 0; }`, `#kev-filter input, select, button { width: 100%; }`).
  Verified in-page (DevTools style only, not persisted): setting `.filter-row` to
  `grid-template-columns: minmax(0, 1fr)` reduced `scrollWidth` from 411 to **390** and child
  widths to 316 px; the additional `min-width:0`/`width:100%` rules keep it at 390.

### A2 — HIGH — Assistant runtime renders text below 1.5rem and injects px CSS (both pages)

The site-authored CSS is clean: regex `[0-9]+px` over `desk/styles.css`, `desk/assistant.css`,
`desk/index.html`, `desk/script.js`, `desk/site*.js` and the same peer files returned **0**
matches. The vendored runtime (`desk/runtime/ui.js`, injected at runtime via `style.textContent =
BASE_CSS`) and `runtime/index.js` do use px and leave many assistant labels below 24 px.

Measured rendered visible text < 24 px (`getComputedStyle(...).fontSize`) at 1440, both pages:

- Desk: **25** visible text/control elements below 24 px (all inside `#agent-app`); 0 outside
  `#agent-app`.
- Peer: **21** visible text/control elements below 24 px (all inside `#agent-app`); 0 outside
  `#agent-app`.

Representative measured selectors, sizes, and source lines:

- `.ns-title` `DataLoom Assistant` — **18px** (`runtime/ui.js:146`)
- `#ns-input` placeholder/control — **14px** (`runtime/ui.js:243`, `.ns-inputbar input{...font-size:14px}`)
- `.ns-llmbadge` `API key required` — **12px** (`runtime/ui.js:229`)
- `.ns-action-status` `6 website actions connected` — **12px** via inline style in
  `runtime/index.js:80` (`style="...font-size:12px..."`)
- `.ns-agents h3` `Agents working for you` — **12px** (`runtime/ui.js:153`)
- `.ns-anode .ns-aname` `DataLoom Assistant` — **13px** (`runtime/ui.js:163`)
- `.ns-anode .ns-arole` / `.ns-aaddr` — **11px** (`runtime/ui.js:164-165`), including shows
  `127.0.0.1:8098/dataloom_intel_peer`
- `.ns-settings` / `#ns-in-use` — **12px** (`runtime/ui.js:290,306`); `.ns-hint` — **11px**
  (`runtime/ui.js:319`); provider `small` text `Free tier` — **10px** (`runtime/ui.js:305`)
- `.assistant-review` source rule — `font: 1rem` = **16px** in `desk/assistant.css:82` and
  `intel-peer/assistant.css:82` (last-loaded rule overrides the `1.5rem` rule in `styles.css:352`;
  this dialog was not rendered because it needs a key-driven assistant action, so this is a
  source/CSS-order observation, not a screenshot claim).
- Also `.ns-w-toggle` still has a `0.8125rem` rule at `assistant.css:50`, though a later
  `#agent-app .ns-w-toggle { font-size: 1.5rem }` at line 100 wins in the current cascade.

The runtime also contains many literal px rules in `BASE_CSS` (examples above, plus `.ns-title`,
`.ns-hint`, `.ns-w-*`, `.ns-tbox`) and injected `<style>`; the CSSOM scan saw 60 px-containing rule
texts (some are browser-normalized `0px`, so judge from source: page CSS 0 px, runtime non-zero).
No gradient rules; runtime `box-shadow` rules exist but none are active in the default rendered
state (`.ns-anode.active`, `.ns-modal`, `.ns-tbox`, active inputbar states are hidden/idle).

Suggested fix: add explicit `#agent-app` overrides for the remaining runtime selectors (or change
the vendored runtime CSS px sizes to rem / 1.5rem). At minimum:
`#agent-app .ns-inputbar input { font-size:1.5rem; }`, `.ns-title`, `.ns-llmbadge`,
`.ns-action-status` (remove inline `font-size:12px` in `runtime/index.js:80`),
`.ns-agents h3`, `.ns-aname/.ns-arole/.ns-aaddr`, `.ns-settings`, `#ns-in-use`, `.ns-hint`,
`.ns-key-providers small`; and `.assistant-review { font-size:1.5rem; }`. Keep the site-CSS zero-px
rule when touching runtime rules.

### A3 — MEDIUM — Desktop findings table breaks words mid-token at 1440

- Evidence: `desk/styles.css:217-221` sets `table { width:100%; table-layout:fixed }` with no
  column widths. In the captured 1440 state the DOM-measured 6-column table is 910 px wide and
  first-row height is **205 px**. Text wraps inside words: `uar:orphan ed_termin ated-EMP-003:AWS:D
  eveloper`, `unapprove d privileged`, `NOT_REVIE WED`. This hurts scanning of the primary audit
  output. `th, td { overflow-wrap: anywhere }` at `desk/styles.css:223-229` makes the breaks
  unavoidable once columns are too narrow.
- Same pattern on the peer at desktop: `intel-peer/styles.css:148-152` `table-layout:fixed` with
  no widths; the 4-column control table allocates the same width to `Code` and `Summary`,
  producing tall rows and cramped summaries (`intel-peer-1440.png` mid crops).
- Suggested fix: keep fixed layout only if widths are intentional — add `<colgroup>`/`<col>` or
  `th:nth-child(...)` widths (Finding ~22-24%, Type ~14%, Local subject ~20%, Scope ~16%,
  Decision ~12%, Review ~12%) and allow IDs to wrap at delimiters; use `overflow-wrap:break-word`
  or `hyphens:none` rather than `anywhere` for prose. For the peer, give `Summary` the most width
  and `Code` the least. On desktop the table is in `.table-wrap { overflow-x:auto }` but the table
  itself is `width:100%`, so it never uses that scroll affordance.

### A4 — MEDIUM (deployment blocker if shipped as-is) — Loopback peer origin is baked into the live UI and manifests

- Evidence: desk `static peerOrigin = "http://127.0.0.1:8098"` (`desk/script.js:57`), manifest
  `allowed_peers: ["http://127.0.0.1:8098"]` (`desk/agent-manifest.json:28-30`), network/HOCON
  link label and tool entry (`desk/dataloom_desk.network.json:20,56`,
  `desk/dataloom_desk.hocon:25,100`). The rendered assistant agent panel visibly shows
  `127.0.0.1:8098/dataloom_intel_peer` under `DataLoom Intel Peer` (`.ns-aaddr`), and the consent
  dialog displays `Peer origin: http://127.0.0.1:8098`. Peer enrichment requests went to
  `http://127.0.0.1:8098/bridge/action-bridge.html` etc.
- Suggested fix: derive the peer origin from deployment config/URL at build/ deploy time (or a
  relative same-origin proxy path), remove the loopback fallback for production, and regenerate
  manifest/network/HOCON link labels from the deployed peer URL. Local loopback is fine for this
  local harness; it is not a public submission URL.

### A5 — MEDIUM — Egress/privacy copy overclaims data minimization

- Evidence: desk UI says the `Egress firewall and schema-only assistant` section reports
  `The assistant receives schemas, counts and public finding IDs only.` (`desk/index.html:156-157`);
  the assistant description says `The assistant never receives raw rows.` (`desk/index.html:165`).
  Code that actually feeds the assistant (`Workbench.publicState()`,
  `desk/lib/workbench.js:392-470`) includes `decisions[].reviewer` (line 431), and
  `receipt.finalized` including `reviewer_name` (line 453), plus dataset file names/hashes,
  peer origin/hashes, receipt hash and finding metadata; `run_deterministic_audit` also returns
  `executed_sql` (`workbench.js:193`). The privacy block repeats the same claim via
  `schemaOnlySummary(...).note` (`desk/lib/sanitize.js:77`). I verified with a direct call on
  `Workbench.publicState()` that a recorded reviewer name `Jane Reviewer` appears in both
  `decisions[0].reviewer` and `receipt.finalized.reviewer_name`; raw employee email was **not**
  present.
- This is not a raw-HRIS-row leak — `publicFinding()` returns IDs/type/severity/controls/CVE only
  (`desk/lib/presets.js:276-284`) — but the word “only” is false if a visitor types their real
  name into Reviewer. The assistant note itself says page data goes to the chosen LLM provider.
- Suggested fix: either strip reviewer names from `publicState()` exposed to assistant tools (keep
  a count/decided flag, or return initials/role) or update the visible copy and
  `schemaOnlySummary.note` to say “schemas, counts, finding IDs, reviewer sign-off names and
  receipt metadata” and mention executed SQL.

### A6 — MEDIUM — Assistant chat input has no programmatic label

- Evidence: both pages render `<input id="ns-input" class="ns-input" placeholder="Type a request…">`
  with `aria-label=null`, no `<label>`, and `labels=[]`. The placeholder is its only visible
  instruction and disappears on typing. Generated at `desk/runtime/ui.js:443` (and duplicated
  runtime in `intel-peer/runtime/ui.js`).
- Suggested fix: add `aria-label="Type a request to the assistant"` in the runtime markup (or set it
  in `site.js` after boot), or wrap a visible label. Add a site-level CSS override for its 14px
  font if the runtime cannot be rebuilt (see A2).

### A7 — MEDIUM/LOW — Preset control uses tab semantics without tab behavior

- Evidence: `desk/index.html:39-42` puts `role="tab"` buttons in `role="tablist"`; DOM has no
  `role="tabpanel"` elements, no `aria-controls`, no roving `tabindex` (both tabs remain tab stops).
  Pressing ArrowRight while `#tab-uar` is focused leaves focus on `#tab-uar` and
  `aria-selected` unchanged (keyboard event and real CDP key dispatch both checked). Clicking
  works and `aria-selected` updates, so the controls are not dead.
- Suggested fix: either implement the WAI-ARIA tabs pattern (arrow/Home/End key handling,
  `aria-controls`, one `role=tabpanel` per preset, roving `tabindex`) or drop the tab roles and use
  a simple pressed-button/fieldset group (e.g., `aria-pressed` toggles) with a region that updates.
  Do not claim tab semantics without keyboard behavior.

### A8 — MEDIUM/LOW — Raw epoch millisecond timestamp in finding detail

- Evidence: screenshot/detail output for the first UAR finding shows
  `Last login: 1788998400000` and `Evidence: approver mark.reyes@example.test; last login
  1788998400000; level STANDARD` (`1788998400000` is 2026-09-10T00:00:00Z). It is rendered from
  `local.last_login_date` at `desk/script.js:391`, and the same raw value is in the evidence
  string from `desk/lib/presets.js`/finding display data. Also `Local subject` and `Employee` list
  the same name/email twice in the detail list (`script.js:382,388`).
- Suggested fix: format dates in the display layer (ISO `YYYY-MM-DD` or locale) before rendering
  and before building the evidence display; remove the duplicate Employee row or make it
  Department/Manager etc.

### A9 — LOW/MEDIUM — Peer “Compliance control reference” includes an entry that is not a control

- Evidence: `intel-peer/data/controls.json:70-88` includes `PH-NPC-2022-01` titled
  `Administrative fines framework (NPC Circular No. 2022-01)` with summary ending
  `General DPA penalty schedule, not an access-review control.` Yet it is rendered in the
  `Compliance control reference` table (7 rows, including this one) and returned by
  `list_controls`; `applies_to` says `["uar","vuln"]` even though no finding maps to it.
  The table/copy says “Paraphrased summaries for mapping findings. These are not legal advice and
  do not reproduce the standards.”
- Suggested fix: remove the penalty schedule from the control mapping catalog, or move it to a
  clearly separate “legal context” note that is not presented as a control; verify the fine
  figures against the current official circular (I did not fetch external sources in this audit).

### A10 — LOW/MEDIUM — Peer enrichment loads the peer bridge and 2 MB KEV data three times per send

- Evidence: `desk/lib/peer-client.js:15-37`: `enrich()` runs three `execute()` calls in
  `Promise.all`, and `connect()` only checks `this.client?.port` without memoizing an in-flight
  promise. All three start before `this.client` is assigned, so three `ActionBridgeClient`
  pipes/iframes are created. Captured network on one **Send to intel peer** action:
  3 × `GET /bridge/action-bridge.html`, repeated runtime scripts, and 3 ×
  `GET /data/cisa-kev.json` (2,012,516 B each), `controls.json`, `snapshot.json`.
  The local server sends `Cache-Control: no-store` (`curl -sI` on `/data/cisa-kev.json`), so this
  is ~6 MB of redundant KEV transfer plus three bridge frames for one lookup.
- Suggested fix: store the in-flight connection promise (for example
  `this.connecting ??= this.#connect()`, clear on failure) and reuse one client in `enrich()`.

### A11 — LOW — Missing favicon and password-field-in-form browser warnings

- Evidence: both origins return `404` for `/favicon.ico` (logged as a network error in Chrome;
  screenshot pages have no `<link rel="icon">`). Chrome also logs
  `[DOM] Password field is not contained in a form` for the runtime `#ns-key` password input
  (`runtime/ui.js` settings markup); this can affect password manager/autofill behavior.
- Suggested fix: add a small favicon and `<link rel="icon">` to both pages; wrap the runtime
  settings controls in a `<form>` (or add `autocomplete`/form association) if password managers
  should treat `#ns-key` as an API-key credential.

### A12 — LOW — Honesty/copy nits

- `desk/index.html` meta description says `tamper-evident audit receipt`; the visible UI calls it
  a `SHA-256 audit receipt` and there is no external timestamp/signature anchor. “Tamper-evident”
  is stronger than the implemented browser-local hash; consider changing meta copy to
  `SHA-256 audit receipt` unless an external anchor is added.
- Desk displays `SOC2-CC6.1`, `SOC2-CC6.3`, `ISO27001-*`, `PCI-DSS-7.2.4` control codes but has no
  visible “not legal advice / not a certification / does not replace a vendor audit” disclaimer
  (the assistant grounding rules in `desk/dataloom_desk.hocon` say the site cannot certify SOC 2
  or ISO 27001, but a visitor reading the page cannot see that). The peer page does include a
  “not legal advice and do not reproduce the standards” line. Add the same visible disclaimer to
  the desk.
- No Vanta/Drata or other competitor trademarks, no “certified” claim, and no claim to replace a
  vendor audit were found in visible page text. The UI does not claim certification. Good.

### A13 — LOW — Mobile assistant greeting is clipped by the fixed chat height; long mobile page

- Evidence: at 390, `#ns-msgs` has `clientHeight=549` vs `scrollHeight=779`; the greeting block
  spans y=13467..14222 while `.ns-inputbar` starts at y=14004, so the first view of the greeting is
  cut mid-sentence (“…paste it into the API key field and select”) until the user scrolls the
  message pane. `details.ns-settings` is open by default (`settingsOpen=true`, runtime sets
  `disclosure.open = true` for needsByok), so the assistant block is ~2,499 px tall at 390; the
  full desk page is 16,137 px tall. At 1440 the assistant block is 1,594 px tall on a 8,518 px
  page.
- Suggested fix: allow the chat pane to size to content or make the setup message shorter, and
  consider keeping AI settings collapsed until the visitor asks to connect (or start the chat
  panel taller/shorter deliberately). For the long workbench page, consider making the rail
  collapsible on mobile so results are closer after Run audit.

## Anti-slop / accessibility checklist

| Check | Result |
| --- | --- |
| No `px` in CSS | **Page CSS passes:** 0 px matches in `desk/styles.css`, `desk/assistant.css`, `intel-peer/styles.css`, `intel-peer/assistant.css`, and page JS/HTML. **Runtime fails:** runtime `BASE_CSS` / inline styles use px (`runtime/ui.js:146,243,...`, `runtime/index.js:80`), see A2. |
| No text under 1.5rem | **FAIL in assistant runtime:** 25 visible small elements desk / 21 peer (10–18 px; `#ns-input` 14 px). **PASS outside `#agent-app`:** 0 visible text under 24 px on both pages. |
| No layout overflow / horizontal scroll at 390 | **Desk PASS** (`scrollWidth=390`); **intel peer FAIL** (`scrollWidth=411`, A1). No overflow at 1440. |
| No gradients/glows | **PASS** authored CSS/HTML: no `gradient`; runtime has box-shadow rules but none active in the default state (verified CSSOM; active-state rules only). |
| No dead controls | **PASS** for exercised controls: desk Load, Run audit, Review, Save decision, tabs, Build lookup, Send/consent decline + allow, Finalize confirm, Download MD/CSV/JSON; peer search/filter/clear/submit; site controls all responsive. Not exercised: vuln preset full audit, assistant Send/turn, assistant New chat/Developer in a keyed session (see Not verified). |
| Visible content by default | **PASS**: datasets/preset rules rendered on load; peer KEV rows/control rows rendered; initial empty states are explicit; no missing content observed in any crop or full-page screenshot. |
| Accessible labels/buttons/focus targets | **PARTIAL:** site-authored form fields have associated labels and buttons/links have visible text; runtime `#ns-input` lacks a programmatic label (placeholder only, A6). Keyboard Tab focus ring is visible (3px accent) on all tested controls (`focus-check`: 36 focus-visible stops; summaries use the browser's 1px `auto` outline). Tablist lacks tabpanel/arrow behavior (A7). Duplicate IDs: none. One `<h1>` per page; landmarks/nav labels present. Runtime advanced profile controls live in the collapsed `Advanced settings` disclosure. |
| Assistant section renders without errors | **PASS for load/mount:** `ns-composed-app`, chat/messages/greeting, 6/3 connected actions, agent list, settings panel, no console exceptions or failed requests; status accurately asks for a key. Actual keyed conversation/tool turns were not run. |

Additional measured facts:

- Contrast sampling of rendered text (walking nearest opaque background, WCAG formula, 4.5:1
  threshold for small text): 0 failures found among visible text elements; palette checks:
  desk `--muted` on paper 7.13:1, white on `--accent` 8.12:1; peer muted 6.59:1, white on accent
  7.52:1. This is a sampled check, not a full axe/AT audit.
- `lang="en"`, `<meta name="viewport">`, `<title>`, meta descriptions present; hash links resolve
  (`#workspace`, `#assistant`, `#kev`, `#controls` all exist).
- No external asset/network dependency observed. Console errors / uncaught exceptions: 0.
- Desk data honesty: `Loaded 2 synthetic tables locally` (12 and 15 rows), 8 UAR findings,
  `59.8 ms` / `73.8 ms` query times shown; payload inspector exact JSON was
  `{"cve_ids":[],"control_codes":["ISO27001-A.5.18", ...]}` = 109 bytes; after peer allow the UI
  reports `109 sanitized bytes sent to http://127.0.0.1:8098` (displayed origin is loopback,
  A4). Download receipt hash shown and downloads produced files.
- Peer data honesty: `cisa-kev.json` is 2,012,516 bytes, array length 1867, `count` 1867,
  computed SHA-256 `a3f9e35384b410faf0a31248ec922163be10495022af76ba2086c2890a20ca4b` exactly
  matches `snapshot.json` and the UI's displayed truncated hash; catalog version `2026.12.23`
  matches data. No fake metrics found. Controls count 7 matches rendered rows.
- Live pages contain no `TODO`/`FIXME`/lorem/placeholder copy and no competitor trademarks.
  Note: repo-root template files (`assistant-section.html`, root `agent-manifest.json`, root
  `site.js`, root `site-actions.js`, `dataloom.hocon`) still contain `TODO:` scaffold text, but
  they are outside both served site roots (`desk/`, `intel-peer/`) and were not visible in the
  live pages. Housekeeping only; do not ship those templates.

## Verified vs not verified

Verified:
- Both live URLs return 200; both viewports loaded and screenshotted; page title/lang/meta,
  landmarks, headings, link targets, duplicate IDs, labels, focus-visible via real Tab key,
  computed font sizes, overflow, CSS source px scan, visible-state screenshots (inspected as
  crops in `/tmp/opencode/previews/`).
- Console/exceptions/failed requests/HTTP errors over all runs; no external requests.
- Desk UAR load → audit → Review → Save decision → Build lookup → consent open/decline/allow →
  peer response → Finalize → receipt/hash → three receipt downloads. Peer search/filter/submit.
- Assistant mounts without error; status, greeting, action catalog, agents, settings render.
- Snapshot hash/count/version vs file; payload inspector output; publicState reviewer-name
  inclusion via direct `Workbench.publicState()` call.

Not verified / limitations:
- Actual keyed assistant turn, tool calls, rendered chat widgets/forms/charts, and the
  custom `.assistant-review` confirmation dialog. There is no API key in this environment; the
  assistant correctly stays in “AI provider key required” zero-key state. The 16px
  `.assistant-review` finding is from source/last-loaded CSS, not from a rendered dialog.
- Vulnerability preset full audit run (only the preset tab switch was exercised; UAR was the
  requested flow).
- Real touch/mobile-device rendering, screen reader / AT testing (no axe/pa11y installed); the
  390 audit is a headless viewport, not a physical device.
- Public/internet deployment behavior: live servers are local `127.0.0.1`; loopback origins are
  called out in A4. External accuracy/licensing of control paraphrases and CISA data was not
  checked against the internet (external services forbidden in this task); local snapshot hash
  integrity was checked.

## Loop closure

- No app code changed, no repo file changed except the owned outputs: this report and the four
  PNGs. No durable script or skill was added because the audit scripts are ephemeral evidence
  under `/tmp/opencode/`; re-run the same CDP flow if a permanent regression script is wanted.

## Post-fix verification (2026-12-25)

App fixes landed after the historical audit above; this section records the re-check without
rewriting the earlier evidence. Browser and viewports were the same Chrome 159 headless build
(`Chrome/159.0.8154.6` at `/home/kaoru/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`),
`1440x900` and `390x844`, local origins `http://127.0.0.1:8099/` (desk) and
`http://127.0.0.1:8098/` (intel peer).

### Recapture evidence

- Recapture script/logs: `/tmp/opencode/audit-dataloom.mjs`, `/tmp/opencode/audit-run2.log`,
  `/tmp/opencode/audit-results.json` (four scenarios `desk-1440`, `desk-390`, `intel-peer-1440`,
  `intel-peer-390`).
- Desk state: UAR audit returned `8 findings` (`Audit complete: 8 findings in 112.1 ms.` at 1440 /
  `140.2 ms` at 390), one decision saved (`REVOKE`, ledger `1 of 8 findings...`), assistant
  waiting for a provider key. Peer loaded `Showing 12 of 1867 matching KEV entries from 1867 total.`
  with catalog version `2026.12.23` and 7 controls-table rows.
- Recaptured screenshots (all four valid PNGs):
  - `docs/screenshots/desk-1440.png` — `1440 x 8384`, 1,308,459 bytes
  - `docs/screenshots/desk-390.png` — `390 x 16662`, 1,370,839 bytes
  - `docs/screenshots/intel-peer-1440.png` — `1440 x 6015`, 985,676 bytes
  - `docs/screenshots/intel-peer-390.png` — `390 x 14197`, 1,227,630 bytes
- DOM/scroll measurements from the recapture: `hasHorizontalScroll: false`, `overflowCount: 0`,
  `docScrollWidth == innerWidth` at 1440 and 390 on both pages (peer at 390 is now
  `scrollWidth=390`, not 411). `textBelow24Count: 0` on both pages at both viewports.
- Network/console from the recapture: `console: 0`, `exceptions: 0`, `failed: 0`,
  `badResponses: 0` on all four scenarios; desktop runs loaded `/favicon.svg` (no favicon 404).
  The verbose `[DOM] Password field is not contained in a form` recommendation still appeared.
- Local checks: `node scripts/check-all.mjs` -> `PASS: 4 checks passed` (5 desk + 4 intel-peer
  tests, 9 tests pass, 0 fail).
- Official OAW checks run locally (Chrome 159, scripted-only):
  - `check_site.mjs http://127.0.0.1:8098/ --local-site --scripted-only` -> PASS.
  - `check_site.mjs http://127.0.0.1:8099/ --local-site --scripted-only` -> PASS with P1-P6 all PASS.
  - `check_partner.mjs http://127.0.0.1:8098/dataloom_intel_peer --origin http://127.0.0.1:8099`
    -> OK.
- Real-key run on the intel peer with `OTARI_API_KEY` from the gitignored `.env`: the key test
  worked, but the real model request returned HTTP 402 Insufficient funds from `api.otari.ai`.
  This is an account-balance blocker, not a code bug; real-key conformance is not verified and
  must not be reported as PASS.
- Live vuln + peer re-check (`/tmp/opencode/test-vuln-peer2.mjs`): 11 findings (5 critical,
  6 high), 177-byte payload (6 CVE IDs, 3 control codes), 3 KEV matches
  (`CVE-2021-44228`, `CVE-2023-34362`, `CVE-2024-3400`), 3 missing
  (`CVE-2022-3602`, `CVE-2023-38545`, `CVE-2026-9999`), 3 controls returned. Live UAR peer
  re-check: 109-byte payload, 0 KEV matches, 5 control summary items.

### Finding resolution status

| Finding | Status | Evidence / note |
| --- | --- | --- |
| A1 — peer 390 horizontal overflow | **Fixed** | Recapture peer at 390: `scrollWidth=390`, `overflowCount=0`; screenshot is `390 x 14197`. Fix is grid `minmax(0, 1fr)` and shrinkable filter controls. |
| A2 — runtime text under 1.5rem / px CSS | **Fixed at render; source caveat** | Site `assistant.css` adds `#agent-app, #agent-app * { font-size: 1.5rem !important }` and `body > dialog` override; recapture `textBelow24Count: 0` on both pages at both viewports. Vendored runtime CSS source still contains px rules (`pxRuleCount: 60` in CSSOM scan), not rewritten. |
| A3 — findings table mid-token breaks | **Fixed** | Table now uses column widths, short `F-##` finding labels (full ID in hover title/detail), and `break-word`; screenshots were recaptured from the updated table. |
| A4 — loopback peer origin baked into live UI/manifests | **Local-only** | Still `http://127.0.0.1:8098` in `desk/script.js` fallback, `desk/agent-manifest.json` `allowed_peers`, and HOCON/network files. Production origin replacement steps are documented in `docs/DEPLOYMENT.md`; not fixed for a live deploy. |
| A5 — assistant publicState included reviewer names | **Fixed** | `Workbench.publicState()` decisions expose only `{finding_id, decision, decided}` and receipt exposes counts/`finalized_at`/hash; visible copy and `schemaOnlySummary.note` updated to include executed preset SQL and receipt metadata. Receipt exports still include reviewer by design. |
| A6 — chat input lacks aria-label | **Fixed** | Both `site.js` files set `aria-label="Type a request to the assistant"` on `#ns-input` after boot. |
| A7 — preset tabs lacked tab behavior | **Fixed** | Desk preset control is now `role="group"` with `aria-pressed` toggles (`desk/index.html`, `desk/script.js`); no tab/tablist roles claimed. |
| A8 — raw epoch timestamp and duplicate Employee row | **Fixed** | `formatDate()` renders `2026-09-10` in detail and Evidence; detail fields are Finding ID, Type, Severity, Detail, Local subject, Scope, Evidence, Controls, Department, Approver, Last login (UAR). No Employee row. |
| A9 — PH NPC penalty schedule presented as a control | **Fixed** | `intel-peer/data/controls.json` marks `PH-NPC-2022-01` as `kind: "legal_context"` with `applies_to: []`; peer heading is `Compliance control and legal reference` and copy states the penalty schedule is not itself a control. Controls count remains 7 rows (6 controls + 1 legal-context entry). |
| A10 — peer client created three bridge connections | **Fixed in code** | `PeerClient.connect()` memoizes the in-flight promise; `enrich()` reuses one bridge client and calls `match_kev`, `list_controls`, `get_peer_snapshot` sequentially. Live UAR and vuln peer flows pass; redundant request count was not separately re-measured in the recapture. |
| A11 — missing favicon / password-field warning | **Partially fixed** | Both pages have `<link rel="icon" href="./favicon.svg">` and `favicon.svg`; recapture loaded it with no failed requests. The runtime `#ns-key` "password field is not contained in a form" browser recommendation still appears (vendored runtime). |
| A12 — honesty/copy nits | **Fixed** | Desk meta description now says `SHA-256 audit receipt`; visible desk fine note states control summaries are paraphrased references, not legal advice, a certification, or a replacement for an audit. |
| A13 — mobile chat greeting clipped / long page | **Fixed in CSS; not separately re-measured** | Mobile chat height override added in both `assistant.css` (`height: 34rem` at the mobile breakpoint). Recapture did not re-measure `#ns-msgs` scrollHeight/greeting clipping. |

### Remaining caveats

- Vendored runtime CSS still contains px rules in source (`desk/runtime/ui.js`,
  `intel-peer/runtime/ui.js`, `runtime/index.js`); the rendered-size result relies on the site
  `!important` override, and the CSSOM scan still reports 60 px-containing rules.
- Keyed live assistant turn, tool calls, and the custom `.assistant-review` confirmation dialog
  are not verified. The real-key run reached `api.otari.ai` but returned HTTP 402 Insufficient
  funds; the key test worked, but no real model response was received.
- Cloudflare deploy and live HTTPS conformance have not been run; local checks are scripted-only
  against loopback HTTP. The compressed wasm path works locally but live Cloudflare serving is
  unverified.
- The runtime `#ns-key` password-field-in-form recommendation remains.
- Physical-device/touch rendering, screen-reader/AT testing, and a full axe audit remain
  unverified; the 390 checks are headless viewport checks.
