> **Provenance**
> - **Source:** `/home/kaoru/.local/share/opencode/opencode.db`
> - **Session ID:** `ses_d60885a3bffezwNJEkW2dUb1Ph`
> - **Timestamp:** `2026-12-23T06:40:44.965+08:00`
> - **Date:** `2026-12-23`
> - **Note:** Pre-pivot research artifact, captured before the DataLoom pivot decision. Source text preserved verbatim below. Recorded from session message seq 1943, id `msg_29fea0923001N7qifWF0e8BCVa`.

---

from chatgpt and others:
/home/kaoru/Downloads/dataloom-problem-validation.md
Problem Validation Report: DataLoom (Browser-Local SQL Data Desk)Executive Verdict: PIVOT (NO-GO on the current problem framing; narrow to a verifiable workflow wedge before building beyond a hackathon demo). Evaluating DataLoom's underlying problem as of December 2026 reveals a sharp divide between macro workplace risk and product-level necessity. FACT: Employees routinely paste sensitive company and customer records into public AI tools—48% of AI-using employees globally admitted uploading company information to a public AI tool at least once in a KPMG and University of Melbourne global study (fieldwork Nov 2024–Jan 2025, published Apr/May 2025, https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf; audited Oct 2026 at https://jazz.security/dlp-explained/dlp-basics/how-often-employees-paste-sensitive-data-into-ai-tools/). Shadow AI appeared in 43% of security incidents among 602 breached organizations studied by IBM and the Ponemon Institute (Jul 29, 2026, https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average; https://accuroai.co/blog/ibm-cost-of-a-data-breach-2026-ai-findings), while 93% of FP&A professionals still rely on spreadsheets for daily or weekly reporting (Association for Financial Professionals, 2025, via https://www.fintask.ie/research/manual-data-entry-statistics). INFERENCE: Despite that real macro backdrop, DataLoom's specific thesis—that spreadsheet users need a browser-local SQLite console with offline mode and bring-your-own-key (BYOK) AI—fails the Significant (2/5, FAIL) and Urgent (2/5, FAIL) criteria. Zero-cost local desktop tools (Excel, Power BI Desktop, DB Browser for SQLite, DuckDB CLI) and free browser-WASM SQL workbenches (Datasette Lite, shell.duckdb.org, DataGuard-Analytics) already solve zero-upload local querying at $0.Two factual corrections and structural contradictions weaken the draft problem statement before human interviews even begin. First, FACT: direct inspection of the Cognizant Open Agentic Web (OAW) community directory (https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md, checked Dec 2026) shows 47 listed websites, not 260 as assumed in the draft brief—though it is verified that zero of those 47 entries cover SQL, CSV analytics, databases, or the Philippines. Second, INFERENCE: DataLoom embeds an unresolved privacy-usability contradiction. Non-technical spreadsheet workers cannot write SQL in Offline Mode (a vendor analysis citing DataCamp's 2024 research notes that 55% of users lack confidence even in visual BI tools, https://www.blazesql.com/blog/self-service-bi-tools), whereas enabling the Online BYOK Assistant sends prompts—and potentially schemas, filter literals, or result snippets—to third-party cloud LLM APIs. That re-opens external data-processing exposure while imposing USD API-key billing friction that locks out most Philippine students and SME staff.1. RLSRU Matrix and Overall VerdictTo counter confirmation bias, each criterion below presents disconfirming evidence before supporting evidence. Scores run from 1 (nonexistent or fatal) to 5 (acute and undeniable).CriterionScore (1–5)ConfidenceVerdictDisconfirming Evidence First, Then Supporting Evidence (Sourced Facts, Inferences & Assumptions)Evidence That Would Falsify This ScoreReal4 / 5HighPASSDisconfirming: FACT: 71% of FP&A teams that already own enterprise performance management software still fall back to spreadsheets (96% use spreadsheets for planning overall; AFP, 2025, https://www.fintask.ie/research/manual-data-entry-statistics), and workers largely bypass privacy friction by pasting data into public AI anyway (48% of AI-using staff per KPMG/UoM 2025; 88% of office professionals in a PagerDuty vendor survey, Jun 11, 2026, https://www.skilder.ai/en/blog/shadow-ai-statistics-2026/). INFERENCE: Most individuals tolerate upload risk rather than experiencing acute daily distress. Supporting: FACT: Shadow AI featured in 43% of security incidents across 602 breached organizations (IBM, Jul 2026, https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average); 39.7% of AI data movements among Cyberhaven's enterprise customers involved customer-labeled sensitive data (Cyberhaven vendor telemetry, Feb 2026, https://redactic.eu/blog/shadow-ai-statistics-2026-sources-audit/); and field-audit meta-analyses report errors in 84%–94% of audited operational spreadsheets, though individual audit samples are older and small (Panko, 2024; Poon et al., Frontiers of Computer Science, 2024, https://planir.app/blog/cost-of-manual-financial-reporting/; https://keyholesoftware.com/spreadsheet-modernization/).Lower to 2/5 if 7 or more of 10 interviewed analysts say they never hesitate to upload CSVs to ChatGPT/Sheets and never hit Excel row or formula limits. Raise to 5/5 if 7 or more of 10 were actively blocked from cloud AI uploads in the past 30 days due to policy or client NDA.Large3 / 5MediumWEAKDisconfirming: FACT: In the Philippines, 90.43% (1,127,058) of business establishments are micro-enterprises (1–9 workers, assets up to ₱3M; PSA 2023 List of Establishments via DTI, Nov 2024, https://dtiwebfiles.s3.ap-southeast-1.amazonaws.com/MSME+Resources/2023+Philippine+MSME+Statistics+in+Brief_as+of+22+November+2024.pdf) that rarely run multi-table CSV/SQL analytics. Globally, 58.6% of surveyed software developers use SQL (Stack Overflow Developer Survey 2025, https://www.gloroots.com/blog/in-demand-software-developer-skills), ASSUMPTION: whereas SQL fluency among non-IT SME staff is likely under 5% (UNVERIFIED—no primary Philippine survey found). Supporting: FACT: Secondary industry estimates place Google Sheets above 900M MAU (https://sqmagazine.co.uk/google-sheets-vs-excel-statistics/, 2026); Philippine Small and Medium firms total 114,675 establishments employing 3.13M workers; ASEAN counts 70M MSMEs (UNDP, Nov 2024, https://irff.undp.org/sites/default/files/2024/Nov/building-msme-resilience-in-southeast-asia_0.pdf); and 93% of FP&A pros build spreadsheet reports daily or weekly.Lower to 2/5 if screening reveals <10% of Philippine small/medium firms handle CSVs exceeding basic Excel pivot tables. Raise to 4/5 if non-SQL operations staff reliably complete recurring work via natural-language-to-SQL without violating privacy policies.Significant2 / 5HighFAIL (Weakest Link)Disconfirming: FACT: Free, offline-capable local substitutes already exist: Microsoft Power BI Desktop is free locally, DB Browser for SQLite is free native desktop software (https://reference-global.com/download/book/9781835087763.pdf), Simon Willison's Datasette Lite runs SQLite in-browser via WebAssembly and shipped an embeddable npm Web Component on Dec 20, 2026 (https://simonwillison.net/tags/datasette-lite/), and open-source DuckDB-WASM + BYOK AI apps such as DataGuard-Analytics are already live (https://github.com/codewithevilxd/DataGuard-Analytics). INFERENCE: Business reporting is recession-proof, but a browser-only SQLite data desk is a vitamin, not a painkiller—if it disappeared tomorrow, zero workflows would stop. Supporting: FACT: Secondary vendor summaries citing industry surveys report 45% of FP&A time goes to data collection and validation (https://agentsforhire.ai/blog/7-critical-problems-with-excel-for-business-reporting-and-modern-solutions/?locale=es) and 39%–45% of data scientists' time goes to data prep and cleaning (Anaconda State of Data Science 2024, cited at https://www.analyticsolutions.com.au/docs/capital-efficient-growth.html).Raise to 4/5 if interviewed teams confirm they are barred from installing desktop software on locked-down corporate laptops and barred from cloud uploads, leaving browser-only WASM as their sole viable analytical option.Relevant3 / 5MediumWEAKDisconfirming: FACT: Philippine median fixed broadband reached 103–114.34 Mbps in mid-2026 (DICT/Ookla, Jun–Aug 2026, https://ictstatistics.dict.gov.ph/wp-content/uploads/2026/09/Internet-Speed-of-the-Philippines-ao-June-2026.pdf; https://phspeedtest.com/guides/internet-speed-philippines/), weakening the offline pitch for Metro Manila and Cebu office workers. Meanwhile, Recon Analytics found 44.2% of users who abandoned Microsoft Copilot cited mistrust of responses (https://tomorrow-solutions.com/en/blog/microsoft-copilot-adoption-2026/, 2026), and BYOK API keys require USD credit cards unavailable to many Filipino students and clerks (INFERENCE). Supporting: FACT: Household fixed broadband penetration was projected by the World Bank (Jul 2, 2025) to reach only 35.0% in 2026, up from 25.6% in 2022 (https://www.worldbank.org/en/results/2025/07/02/unlocking-the-philippines-digital-transformation-by-increasing-internet-connectivity); the Philippines posted the lowest mobile upload speed in ASEAN in 2025–2026; Republic Act 10173 carries ₱500K–₱4M criminal fines, 1–6 years imprisonment, and up to ₱5M NPC administrative fines with no SME exemption (https://privacy.gov.ph/data-privacy-act/; https://qualysec.com/data-privacy-act-philippines/); and the Philippines has 1.89M–1.97M IT-BPM workers (2025–2026) plus 5.14M college enrollees (AY 2023–24).Lower to 2/5 if PH SME/NGO interviews confirm Excel + Google Sheets already satisfies 95% of local work and RA 10173 enforcement is ignored in day-to-day workflows. Raise to 4/5 if BPO or provincial NGO field teams actively request offline PWA CSV querying on restricted or mobile-only devices.Urgent2 / 5HighFAILDisconfirming: FACT: Leaving DataLoom's specific browser-SQL gap unsolved for 5–10 years causes no irreversible harm because incumbents and open-source projects are already closing both sides: Google Workspace bundled Gemini AI into business plans at no extra cost in 2025, Microsoft 365 Copilot surpassed 30M paid seats in July 2026 (https://www.microsoft.com/en-us/copilot/blog/2026/07/30/the-next-measure-of-ai-momentum-is-work-transformed/), ChatGPT Business/Enterprise excludes model training by default (https://openai.com/enterprise-privacy/, Jan 2026), and DuckDB-WASM/Datasette Lite already deliver local-first browser SQL. FACT: Major Philippine data breaches—such as 42.09M leaked PhilHealth IDs (Apr 2024, https://philhealthleak.privacy.gov.ph/) and 266 breach incidents in 2025 (Viettel Threat Intelligence via https://www.philsecsummit.com/blogs/cyber-threat-trends-in-the-philippines-from-2025-to-2026-what-businesses-must-know/)—stemmed from ransomware, phishing, and unpatched servers, not CSV querying tools. Supporting: FACT: Shadow AI breaches averaged $5.39M globally in 2026, with 21% triggering regulatory fines (IBM, Jul 2026).Raise to 4/5 if the Philippine NPC launches targeted enforcement fines against SMEs/NGOs for employee ChatGPT CSV uploads while governed enterprise AI stays priced out of reach (>$200/yr/seat) for small SEA teams.Overall RLSRU VerdictAcross the five RLSRU tests, DataLoom earns one PASS, two WEAKs, and two FAILs: Real = PASS (4/5) because shadow AI leaks and spreadsheet errors are empirically documented; Large = WEAK (3/5) because the SQL-capable, privacy-constrained slice of the spreadsheet market is far smaller than raw Excel/MSME totals suggest; Significant = FAIL (2/5); Relevant = WEAK (3/5) because urban fiber speeds and BYOK/SQL friction offset strong Philippine legal and connectivity hooks; and Urgent = FAIL (2/5) because workspace AI and open-source WASM tools already address the gap over a 5–10 year horizon. The weakest link is Significant (2/5, FAIL): free desktop and browser-WASM substitutes already accomplish zero-upload local SQL, leaving DataLoom positioned as a nice-to-have rather than a recession-proof necessity.2. Big 4 and MBB Consulting Research ScanBetween 2024 and December 2026, the Big 4 (Deloitte, PwC, EY, KPMG) and MBB (McKinsey & Company, Boston Consulting Group, Bain & Company) published extensive global surveys documenting shadow AI leaks, AI inaccuracy mistrust, and widening workforce skills gaps. Taken together, their research corroborates the macro privacy and data-trust problem while actively contradicting two core premises of DataLoom: Deloitte forecasts that AI inference remains concentrated in cloud data centers and enterprise on-premises servers rather than consumer edge devices in 2026, and predicts that daily usage of AI embedded inside existing mainstream tools will be three times higher than standalone AI applications.Synthesis of Big 4 and MBB Published Research (2024–2026)FirmReport Title & YearURLKey Statistic or Claim (FACT)RLSRU Impact (Supports vs. Contradicts)KPMG (with Univ. of Melbourne)Trust, Attitudes and Use of Artificial Intelligence: A Global Study 2025 (Apr/May 2025; fieldwork Nov 2024–Jan 2025; n=48,340 across 47 countries, 32,352 employees)https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf (country stats audited at https://jazz.security/dlp-explained/dlp-basics/how-often-employees-paste-sensitive-data-into-ai-tools/ and https://lijdlr.com/journal/article/view/shadow-ai-workplace-use-generative-ai-employee-impact-data)48% of AI-using employees uploaded company info to a public AI tool at least once (34% sometimes or more; 46% US, 39% UK; 72% in India contravened policy). Only 46% globally are willing to trust AI (54% wary). Only 40% report workplace GenAI guidance. Separately, a 2025 KPMG figure cited in industry reporting noted 61% of EU AI Act in-scope firms lacked a basic AI inventory.Supports Real & Large (widespread sensitive uploads and low trust). Contradicts Urgent for DataLoom: demonstrates that workers upload despite policy violations; behavioral inertia favors convenient cloud chat over local SQL.BCGAI at Work 2025: Momentum Builds, but Gaps Remain (Jun 2025; n=10,635) & APAC Edition (Oct 2025)https://www.bcg.com/publications/2025/ai-at-work-momentum-builds-but-gaps-remain & https://www.bcg.com/publications/2025/ai-at-work-is-asia-pacific-leading-the-way37% of frontline employees say their employer does not supply the right tools, and 54% say they would use unauthorized AI tools anyway (63% in GCC). In APAC, adoption is heavily driven by informal individual "shadow" usage without approval or governance; only 57% of APAC respondents say organizations are transforming workflows.Supports Real & Relevant (APAC): confirms shadow AI is a tool-supply gap in Asia-Pacific. Contradicts Significant: workers bypass IT for frictionless AI assistants, not manual SQL consoles.BCGAI at Work 2026: Why Strategy Matters More Than Tools (Jun 2026; n=11,749) & Why AI in B2B Pricing Isn't Plug-and-Play (2026)https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools & https://www.bcg.com/publications/2026/why-ai-in-b2b-pricing-isnt-plug-and-playRegular AI use among frontline white-collar workers jumped 23 percentage points to 74% in 2026, yet only 36% feel properly trained (unchanged from 2025); sales and operations lag support functions. BCG notes contextual business intelligence remains "trapped in email threads, reports, spreadsheets, and tribal memory".Supports Real (spreadsheet persistence; operations teams lag). Contradicts Significant: BCG concludes "strategy matters more than tools"—standalone tool additions fail without workflow integration.Deloitte2026 TMT Predictions (Nov 18, 2025) & 2026 Tech Trends: Using AI in Cybersecurity (2026)https://www.deloitte.com/global/en/insights/industry/technology/technology-media-and-telecom-predictions/2026.html & https://www.deloitte.com/us/en/insights/topics/technology-management/tech-trends/2026/using-ai-in-cybersecurity.htmlEmbedded vs. Standalone forecast: Deloitte predicts daily use of GenAI embedded in search/existing apps will be 300% (3x) more common than standalone GenAI tools in 2026 (29% vs. 10% of developed-market adults). Edge Compute forecast: Most inference (two-thirds of AI compute) stays in data centers (>$200B chips) and enterprise on-premises servers (>$50B), not consumer edge devices in 2026. Also flags shadow AI deployments as a major enterprise cyber threat.Strongly Contradicts Significant & Relevant for a standalone local-first web app: user adoption clusters inside existing applications (Excel, Sheets, search), while local edge AI lags cloud/on-prem enterprise compute.DeloitteState of Generative AI in the Enterprise Q4 (2024/2025; n=2,800 leaders)https://www.deloitte.com/nz/en/services/consulting/perspectives/generative-ai-in-enterprise-generating-a-new-future.htmlGenAI access remained restricted to under 40% of the workforce; regulatory compliance (38%) ranked as the #1 barrier and real-world mistakes/errors (35%) posed the top adoption drag; 52% prioritized agentic AI. (A secondary vendor blog also attributes a 30%–40% manual reporting-time reduction to a 2024 Deloitte survey, though the primary Deloitte report URL could not be verified).Supports Real: access limits, compliance anxiety, and error aversion align with DataLoom displaying auditable SQL rather than black-box answers.PwCGlobal Workforce Hopes and Fears Survey 2026 (Sep 2026; n=49,364 across 48 countries) & 2025 US Responsible AI Survey (Oct 30, 2025; n=310)https://www.pwc.com/gx/en/1/issues/workforce/hopes-and-fears.html & https://www.pwc.com/us/en/tech-effect/ai-analytics/responsible-ai-survey.html64% used AI in the past 12 months, polarizing into 14% "AI front-runners" (51% daily users) versus a 56% "core workforce" (11% daily; majority never used AI). 31% of daily AI users name accuracy/quality as their top barrier, and learning-resource access fell from 59% to 51%. In Responsible AI, 58% of US leaders report ROI/efficiency gains and 51% cite stronger data protection.Supports Real (workforce access divide and accuracy concerns). Contradicts Large for SQL-first tools: the 56% core workforce struggles to adopt basic AI, making raw SQL a high wall.EYGlobal Government Data & AI Survey (Jun/Aug 2025), Workforce AI Talent Strategy Survey (Oct/Nov 2025), & C-Suite AI Trust Survey (Dec 8, 2026)https://www.ey.com/en_ro/newsroom/2025/08/ey-survey-reveals-large-gap-between-government-organizations--ai & https://www.ey.com/en_gl/newsroom/2025/11/ey-survey-reveals-companies-are-missing-out-on-up-to-40-percent-of-ai-productivity-gains-due-to-gaps-in-talent-strategy & https://www.ey.com/en_us/insights/ai/evolution-of-generative-ai-whats-next-for-organizations62% of government/public-sector leaders cite data privacy and security as constraints on adopting digital/data solutions, and 45% cite inadequate infrastructure. Even where employers supply internal tools, 23%–58% of employees across sectors continue using shadow AI. By Dec 2026, EY reported C-suites prioritize AI trust and data control over deployment speed.Supports Real & Relevant (public/NGO privacy friction and executive trust priorities). Contradicts Urgent: merely offering a safe alternative did not stop 23%–58% of staff from using shadow AI.McKinsey & CompanyState of AI Trust in 2026 (2026), The State of AI (2025; n=1,491), & State of Organizations 2026 (2026)https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-forward/state-of-ai-trust-in-2026-shifting-to-the-agentic-era & https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/2025/the-state-of-ai-how-organizations-are-rewiring-to-capture-value_final.pdfSecondary coverage of McKinsey's 2026 State of AI Trust reports 74% cite inaccuracy and 72% cite cybersecurity as highly relevant AI risks; McKinsey's primary text notes mitigation lags awareness widest for personal privacy and IP, while almost 60% of incident-hit firms rated their response satisfactory or negative. In 2025, 51% of AI-using firms reported negative consequences—most often inaccuracy—and fewer than 25% had board-approved AI policies. (Note: McKinsey's 2026 State of AI main page was access-restricted and unverifiable directly; secondary synthesis cites 80% personal productivity gains vs. 37% operating-profit impact).Supports Real (inaccuracy and privacy gaps favor inspectable SQL over opaque LLM math). Contradicts Significant: McKinsey prescribes centralized governance and enterprise risk monitoring, not ungoverned client-side browser apps.Bain & Company6th Annual Global Technology Report (Sep 23, 2025) & 7th Global Technology Report (Sep 29, 2026)https://www.bain.com/about/media-center/press-releases/20252/$2-trillion-in-new-revenue-needed-to-fund-ais-scaling-trend---bain--companys-6th-annual-global-technology-report/ & https://af.net/realtime/global-ai-market-could-reach-6-trillion-annually-by-2031-bain-company-report-finds/Sovereign AI is fragmenting global infrastructure, and most firms stay in experimentation mode on agentic AI before taking "hands off the wheel." Massive cloud CapEx ($2T annual revenue needed by 2030, $800B short) underscores cloud-centralized enterprise scaling.Neutral / Mildly Contradicts: validates sovereignty concerns at the national and enterprise cloud tier rather than individual browser-local CSV utilities.Plainly Flagged Consulting Research GapsNo usable Big 4 or MBB research was found on three critical sub-topics. First, in-browser WebAssembly and local-first desktop analytics are UNVERIFIED in consulting literature: Big 4/MBB edge-compute studies examine telecom AI-on-RAN towers, enterprise on-premises GPU racks, and national sovereign clouds, not client-side browser SQL engines. Second, primary Big 4/MBB spreadsheet-error field audits (2023–2026) do not exist in the retrieved sources; the frequently cited 84%–94% spreadsheet-error figures originate from academic meta-analyses of older field audits (Raymond Panko, University of Hawaii, 2024 update; Poon et al., Frontiers of Computer Science, 2024) and association surveys like AFP (2025). Third, Philippines-specific shadow AI or SME analytics-budget surveys from Big 4/MBB firms were not found beyond regional APAC observations from BCG.3. First Principles Analysis: The 5 WhysDecomposing user behavior to first principles shows that "uploading sensitive CSVs to cloud AI" and "struggling in slow spreadsheets" are surface symptoms, not root causes. Walking down five causal levels exposes why a browser-local SQL console treats only an intermediate symptom while colliding with two structural constraints.The 5-Whys Causal ChainObserved Symptom (What happens): Knowledge workers, operations analysts, and students either perform slow, error-prone manual spreadsheet work (93% of FP&A pros weekly or daily) or upload and paste sensitive CSVs into consumer cloud AI tools like ChatGPT (48% of AI-using employees globally).Why #1 — Why do they rely on Excel or consumer ChatGPT instead of governed BI? FACT: Traditional BI adoption stalls at roughly 25%–32% of intended users (https://www.blazesql.com/blog/self-service-bi-tools; https://www.researchgate.net/publication/389746177_Emerging_Trends_in_Self-Service_BI_Platforms_Democratizing_Data_Insights, 2025), and 37% of frontline employees report their employer does not supply the right AI tools (BCG, Jun 2025). Deploying governed BI takes weeks of semantic modeling and hits steep capacity floors, such as ~$9,000+/yr for Fabric F2 before per-seat Power BI Pro licenses just to unlock Power BI Copilot (https://infinisynapse.com/guides/power-bi-copilot-alternative, 2026).Why #2 — Why do 71% of FP&A pros still revert to spreadsheets even when their firm already pays for enterprise planning software? INFERENCE: Ad-hoc operational questions arrive as messy, unmodeled CSV exports (from POS terminals, payroll/HRIS, clinic logs, or survey forms) that sit outside rigid data warehouses. Spreadsheets let users inspect raw rows visually, patch broken dates or encodings on the fly, and email a single file immediately with zero schema setup.Why #3 — Why don't they run local SQL (SQLite/DuckDB) or Python instead of uploading files to ChatGPT? FACT: SQL syntax, data modeling, and scripting block non-technical business staff (https://insightis.ai/blog/self-service-bi-tools-comparison). In DataCamp's February 2026 YouGov survey of 500+ US/UK enterprise leaders, 88% ranked basic interpretive data literacy above deep technical skills for average employees (https://www.datacamp.com/resources/webinars/the-state-of-data-and-ai-literacy-in-2026). Even SQL-literate staff find configuring local runtimes slower than dragging a CSV into ChatGPT.Why #4 — Why do workers upload sensitive CSVs to consumer AI even knowing it violates policy (57% actively hide AI usage, per a Gigster/Reco AI vendor survey cited in https://www.skilder.ai/en/blog/shadow-ai-statistics-2026/)? FACT: Workplace incentives reward output speed over security—69% of C-suite leaders said speed matters more than security in AI adoption in a Mimecast vendor survey cited in the 2026 Shadow AI State of the Workplace Report (https://www.shadowaiguide.com/downloads/2026_Shadow_AI_State_of_the_Workplace_Report.pdf), 68% of breached firms lacked AI governance policies (IBM, Jul 2026), and 45% of workers bypass blocked AI apps (Netskope/UpGuard via https://www.skilder.ai/en/blog/shadow-ai-statistics-2026/, 2025–2026).Why #5 — What are the two underlying Root Causes? INFERENCE: Two structural causes drive this entire pattern: first (Root Cause 1 — Interface & Literacy), the vast majority of CSV workers require zero-setup visual inspection plus natural-language computation rather than a blank SQL editor; second (Root Cause 2 — Privacy & Incentive Alignment), privacy holds in practice only when the fastest, lowest-friction workflow is private by default—either via zero-egress local inference or an employer-sanctioned, zero-retention workspace embedded directly inside the spreadsheet already open on screen.First-Principles Verdict: Cause vs. SymptomINFERENCE: DataLoom's architecture ("browser-local SQLite + offline PWA + optional online BYOK AI") addresses an intermediate symptom ("avoiding server-side CSV upload"), not either root cause. A true first-principles solution would let a non-SQL user open a messy local CSV inside or adjacent to their existing spreadsheet workflow, query and clean it via visual point-and-click or natural language without transmitting raw PII rows off-device (enforced by strict schema-only prompting or local WebGPU/small-model execution), and export an auditable, reproducible formula or SQL log.DataLoom misses that bar in three concrete ways. First, its Offline Mode strips away the AI assistant, stranding non-SQL spreadsheet users at Root Cause 1 and pushing them straight back to Excel. Second, its Online BYOK Assistant undermines pure client-side privacy: under the OAW runtime, the visitor's browser calls an external cloud LLM provider (such as OpenAI, Anthropic, Gemini, or OpenRouter). FACT: While standard API keys disable default model training (OpenAI since Mar 2023), standard API endpoints still retain prompts and outputs in abuse-monitoring logs for up to 30 days unless enterprise Zero Data Retention (ZDR) is separately approved (https://humla.team/blog/openai-data-retention-policy, Jul 2026; https://anarlog.so/blog/chatgpt-data-retention-policy/, Oct 2026). If the agent passes sample rows, query outputs, or user-typed PII to the LLM, sensitive records still leave the browser, leaving Philippine RA 10173 third-party processing obligations intact. Third, FACT: choosing sql.js (row-oriented SQLite WASM) instead of columnar DuckDB-WASM sacrifices OLAP analytical speed and automatic CSV type inference while still inheriting the 2GB–4GB 32-bit WebAssembly browser memory ceiling (https://github.com/duckdb/duckdb-wasm/discussions/1241; https://tekko.id/en/blog/querying-multi-gb-parquet-files-in-the-browser-with-duckdb-wasm).4. Ideal Customer Profile and Explicit Non-ICPTargeting "anyone with a CSV" guarantees weak positioning. Comparing the three candidate ICPs exposes stark differences in repeat pain, SQL readiness, and budget authority.Candidate ICP Comparison MatrixDimension(a) SME / NGO Ops Analysts & Consultants Without BI Budget (PH / SEA)(b) Students, Academic Researchers & Investigative Journalists(c) Developers & Data Engineers (Embeddable Local SQL / Peer-Callable Data)Pain IntensityMedium-High (narrow subset); Low (broad micro-SMEs). INFERENCE: High for analysts handling regulated payroll, clinic, donor, microfinance, or client CSVs under RA 10173 / BPO NDAs without paid BI; low for micro-retail owners (90.43% of PH firms) who only need simple Excel sums.Medium (episodic). INFERENCE: Peaks around thesis deadlines, provincial field surveys, or investigative FOI data dumps on low-spec laptops; low for standard coursework on public Kaggle datasets.Low. FACT: Developers already have DuckDB CLI, SQLite, Python/pandas, shell.duckdb.org, Datasette Lite's Dec 2026 npm Web Component, and DataGuard-Analytics.Frequency of PainDaily to Weekly. FACT: 93% of FP&A professionals produce spreadsheet reports daily or weekly.Episodic / Project-based (concentrated in a few weeks per term for students or periodic stories for journalists).Ad-hoc / Weekly for quick CSV inspection; Rare for OAW peer-callable datasets (only 47 sites in the registry).Current WorkaroundExcel / Google Sheets (96% planning usage), free Power BI Desktop (Windows), personal ChatGPT/Claude uploads (48% of AI-using staff), manual copy-paste.Excel / Google Sheets, Google Colab Free with pandas, SPSS/R/Jamovi (researchers), DB Browser for SQLite, ChatGPT Free.DuckDB CLI / DuckDB-WASM, Python/Jupyter, DB Browser for SQLite, Datasette / Datasette Lite, PostgreSQL / Supabase.Willingness to Pay (WTP)Low–Medium ($0–$15/user/mo if it eliminates manual hours and passes compliance review; anchored below Power BI Pro's $14/mo).Near Zero ($0; expect free student tiers; 2.3M Filipino students rely on Free Higher Education subsidies, GMA News/CHED, Aug 27, 2025, https://www.gmanetwork.com/news/topstories/nation/957206/2-3-million-filipino-students-benefit-from-free-college-ched/story/).Zero for a base SQL console (expect MIT OSS); selective WTP only for hosted team auth/collaboration ($20–$36/editor/mo like Hex/Deepnote).Ability to Pay (ATP)Moderate at Small (10–99 staff) and Medium (100–199 staff) firms, BPO teams, and grant-funded NGOs; Near Zero at micro-enterprises.Very Low (students rarely hold international USD credit cards required for BYOK LLM API keys; INFERENCE).High personally or via team budgets, but unlikely to pay for commodity browser SQL.Buyer vs. UserSplit: User = Junior Analyst / Ops Officer / Consultant. Buyer = Finance/Ops Manager, NGO Program Director, or SME Owner.Same (students/freelancers) or Split (University IT / Newsroom Editor = slow, bureaucratic procurement).User = Adopter/Influencer for OSS; Engineering Manager for paid team plans.Reachable Channels (PH / Online)Data Engineering Pilipinas (~38,000 FB members), Power BI Pilipinas, AAP, Eskwelabs alumni (3,000+), LinkedIn PH SME/BPO ops groups, SEC non-stock/NGO networks.CHED campus orgs (GDSC PLM, Microsoft Student Community TIP Manila), UP/DLSU/Ateneo data clubs, r/phcareers / r/studentsph, journalism data fellowships.PythonPH (https://python.ph/), GitHub, Hacker News, r/duckdb, r/dataengineering, OAW GitHub Discussions.Recommended Primary ICPThe single most defensible primary ICP is a narrowed version of candidate (a): SQL-literate or upskilling junior data analysts, reporting specialists, and monitoring-and-evaluation (M&E) / operations staff at Philippine and Southeast Asian Small-to-Medium Enterprises (10–199 employees), grant-funded NGOs, and BPO/shared-services teams who routinely clean, join, and summarize sensitive CSV exports (customer, payroll, clinic, donor, or beneficiary records) on restricted or low-budget machines without a paid BI stack or enterprise AI license.This cohort beats candidates (b) and (c) on three structural grounds. Unlike developers (c), these analysts often operate on locked-down corporate or NGO laptops where installing native binaries like DB Browser or DuckDB CLI requires IT approval (INFERENCE). Unlike students (b), their reporting pain recurs weekly or daily, carries concrete legal exposure under Republic Act 10173 (₱500K–₱5M fines and officer liability) or client NDAs, and sits inside organizations with a real budget holder if a commercial compliance or team tier is ever introduced. Even within this segment, however, viability depends on restricting focus to the SQL-curious upskilling analyst tier (such as Data Engineering Pilipinas or Eskwelabs learners transitioning out of Excel) rather than general non-technical SME owners.Who This Is NOT ForMicro-enterprises (1–9 staff, sari-sari stores, solo merchants): 90.43% of Philippine business establishments have zero multi-table CSV/SQL pain and only need mobile POS or basic spreadsheets.Non-technical executives or clerks who will not write SQL and cannot provision an LLM API key: Without zero-key visual querying or managed AI billing, they will bounce immediately.Enterprises already paying for Microsoft 365 E3/E5 + Copilot, Google Workspace Business/Enterprise (bundled Gemini), or Snowflake/Fabric: They already possess governed AI inside the productivity suites staff keep open daily.Heavy data engineering or >500MB–2GB raw CSV workloads: WebAssembly browser tabs hit hard 2GB–4GB RAM ceilings and crash when ingesting multi-gigabyte raw CSVs into memory.Teams needing live multi-user collaboration or governed single-source-of-truth dashboards: A static client-side site has no central database, role-based access control (RBAC), scheduled refresh, or shared state.Students running one-off public Kaggle assignments: Zero privacy urgency, zero ability to pay, and Google Colab Free already covers zero-install Python/pandas analysis.Plain-Language Problem Statement (5-Year-Old Test)"We are solving the problem of getting fast, accurate answers from private spreadsheet files without sending secrets to the internet or buying expensive software, for junior analysts at small businesses and charities in the Philippines."5. Alternatives, Substitutes, and Competitive RealityCSV querying is fiercely crowded from both ends: free local desktop and browser-WASM tools sit at $0, while familiar cloud AI and BI suites sit at $14–$20/user/month. Comparing annualized 2026 software floors for a 3-person analyst team highlights both the steep enterprise AI-BI cost cliff and the crowded zero-cost baseline DataLoom must compete against.Comprehensive Alternatives & Substitutes Matrix (2026 Verified Pricing)Tool / Substitute2026 Cost (Sourced)Local / Offline?Privacy / Upload PostureWhere It Fails for the ICPMicrosoft Excel$9.99/mo Personal ($99.99/yr); M365 Business ~$150–$264/yr; Copilot add-on $30/user/mo enterprise ($18/mo SMB promo Jul–Sep 2026) (https://www.exploreai.directory/blog/best-ai-data-tools-2026; https://www.mrsharepoint.com/microsoft-365-copilot-adoption-statistics/, 2026)Desktop: Yes (100% local/offline). Web: No.High locally; Copilot stays inside the M365 tenant boundary.1,048,576-row limit per sheet; slow multi-file joins; 84%–94% of audited operational workbooks contain formula/logic errors; no reproducible SQL audit trail; Copilot add-on is costly for small teams.Google SheetsFree consumer; Workspace Business/Enterprise bundles Gemini AI at no extra charge since 2025 (https://sqmagazine.co.uk/google-sheets-vs-excel-statistics/, 2026)Mostly Cloud (limited offline sync).Cloud-hosted on Google servers; consumer plans lack enterprise DLP.Hard 10M-cell cap per workbook; sluggish on large CSVs; uploads sensitive PII to cloud servers by default.Power BI (Desktop / Pro / Copilot)Desktop: $0 (Free); Pro: $14/user/mo (+40% hike Apr 2025); PPU: $24/mo; Copilot requires Fabric F2+ (~$9,000+/yr) + Pro (https://infinisynapse.com/guides/power-bi-copilot-alternative; https://fastero.com/blog/ai-dashboard-generator, Dec 2026)Desktop: Yes (Windows local/offline). Service: No.Desktop is 100% local; Service is cloud.Desktop is Windows-only and heavy to install (fails locked-down, Mac, Chromebook, or low-RAM machines); steep DAX learning curve; sharing and Copilot hit an abrupt licensing cliff.ChatGPT / Claude Data AnalysisFree; Plus/Pro $20/mo ($17/mo Claude annual); ChatGPT Enterprise ~$45–$75/user/mo (150-seat min) (https://www.pikyai.com/articles/best-ai-tools-for-data-analysts-2026; https://www.alphabold.com/microsoft-365-copilot-vs-chatgpt/, 2026)No (Cloud only).High risk on consumer tiers: Free/Plus/Pro train by default unless opted out; thumbs feedback overrides opt-out; Temporary Chat kept up to 30 days (https://promptgate.com/chatgpt-plans-data-handling/, Nov 2026; https://theaicareerlab.com/blog/does-ai-train-on-your-data, Jun–Nov 2026). Business/Enterprise/API disable default training.Uploads raw CSVs to third-party servers (creates RA 10173 and NDA exposure on consumer accounts); hallucination risk; requires reliable internet.Julius AIFree (15–25 messages/credits); Plus $16–$20/mo; Pro $37–$45/mo; Business $450/mo (https://www.pikyai.com/articles/best-ai-tools-for-data-analysts-2026; https://www.exploreai.directory/blog/best-ai-data-tools-2026, 2026)No (Cloud only).Uploads full CSVs to cloud SaaS; enterprise SSO/audit logs limited to custom tier.Cloud-upload blocker for sensitive PII; rigid monthly credit caps with no mid-month top-ups on Plus; $192–$540/yr/user is steep for PH SMEs.DuckDB / DuckDB-WASM (shell.duckdb.org) & DataGuard-Analytics$0 (MIT / Open Source) (https://tekko.id/en/blog/querying-multi-gb-parquet-files-in-the-browser-with-duckdb-wasm; https://github.com/codewithevilxd/DataGuard-Analytics, 2026)Yes (100% browser-local WASM or native CLI).Zero server upload for SQL; DataGuard-Analytics supports optional Groq API or local Ollama.CLI requires terminal comfort; shell.duckdb.org lacks charts/chat UI; WASM hits 2GB–4GB browser RAM limits. Direct substitute threat: DataGuard-Analytics already matches DataLoom's pitch on faster DuckDB-WASM.Datasette / Datasette Lite$0 (Open Source) (https://simonwillison.net/tags/datasette-lite/, Dec 2026)Yes (100% browser via Pyodide/WASM).Zero server upload for local or URL CSV/SQLite exploration.Heavy initial Pyodide payload on slow mobile links; developer-facing UI; no native offline PWA agent chat (Datasette Agent is separate). Direct substitute threat: Shipped reusable datasette-lite npm Web Component on Dec 20, 2026.SQLite / DB Browser for SQLite (DB4S)$0 (Open Source) (https://reference-global.com/download/book/9781835087763.pdf, 2025/2026)Yes (100% native desktop offline).Zero upload; avoids 2GB–4GB browser WASM memory cap.Requires local installation (blocked on locked-down work laptops); dated GUI; no built-in charts or AI SQL assistant.Python / pandas / Jupyter & Google ColabLocal: $0; Colab Free (12h sessions) / Pro $9.99/mo (100 units) / Pro+ $49.99/mo (https://fastero.com/blog/google-colab-pro, Dec 2026)Local Jupyter: Yes. Colab: No (Cloud).Local: 100% private. Colab: Cloud upload to Google servers.High Python coding and environment-setup barrier for non-engineers; Colab disconnects on idle/12h and requires cloud upload.Observable (Notebooks / Framework)Framework OSS: $0; Notebook Pro: $22/editor/mo annual; Team: $40/editor + $10/viewer (https://chiri.ai/chiri-atlas/observable, Sep 2026)Static output runs client-side; Cloud app hosting discontinued Oct 15, 2025 (https://observablehq.com/documentation/data-apps/analytics).Data loaders execute on user servers at build time.Strictly JavaScript/developer-centric; no ad-hoc drag-and-drop CSV chat for non-programmers.Metabase / Looker Studio / Online SQL PlaygroundsMetabase OSS $0 / Cloud $100/mo (5 users); Looker Studio $0; SQLiteOnline free tier (UNVERIFIED paid pricing).Metabase/Looker: No (server/cloud). Some playgrounds run WASM.Looker Studio and hosted playgrounds upload data to external servers.Metabase requires server ops; Looker Studio is cloud-only and clumsy on ad-hoc local CSV joins; basic SQL playgrounds lack PWA offline caching, charts, and privacy assurances.Is "Local-First / In-Browser" a Want or a Nice-to-Have?INFERENCE: For the vast majority of CSV and spreadsheet users, "local-first / in-browser" is a nice-to-have, not a buying trigger. Revealed behavior across 2025–2026 studies shows that workers consistently prioritize speed and familiarity over privacy: 48% of AI-using staff uploaded company data to public AI, 67% of corporate-device AI users logged into personal accounts (Verizon 2026 DBIR via https://deepstrike.io/blog/shadow-it-statistics), and when offered both Microsoft Copilot and ChatGPT in an enterprise survey, 76% chose ChatGPT versus 18% for Copilot (https://www.alphabold.com/microsoft-365-copilot-vs-chatgpt/; https://tomorrow-solutions.com/en/blog/microsoft-copilot-adoption-2026/). Local-first browser execution flips into a genuine want only when three conditions hold simultaneously: (1) the user is actively prevented from uploading CSVs (via DLP block, NDA, or RA 10173 audit liability), (2) the user cannot install native desktop software (locked-down BPO/agency laptop or Chromebook), and (3) importing messy CSVs takes zero configuration.Open Agentic Web Directory AuditFACT: Direct review of https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/agentic_websites.md (December 2026) establishes two findings: first, the directory lists 47 websites rather than 260 (recent additions include Three Numbers, NandaSeal Trust Studio, Deadline Desk, BacaJelas, Citation Mirror, and FactGate); second, zero of those 47 entries relate to SQL, CSV, spreadsheets, databases, data analysis, or the Philippines. DataLoom would therefore be first-in-category inside the OAW hackathon list, even though direct non-OAW equivalents—most notably DataGuard-Analytics (DuckDB-WASM + charts + BYOK AI) and Datasette Lite (browser SQLite WASM + embeddable Web Component)—already exist publicly.6. Market Sizing: SOM, SAM, and TAMBottom-up sizing begins with SOM (who a solo builder in the Philippines can realistically reach first) and scales upward to SAM and TAM. Because DataLoom is MIT-licensed and free to host on static infrastructure, sizing tracks addressable active users and organizations alongside an illustrative monetizable revenue proxy assuming a hypothetical future team/compliance tier at $10/user/month ($120/user/year—priced below Power BI Pro's $168/year). Crucially, official Philippine business statistics show why quoting "1.24 million MSMEs" inflates SAM by an order of magnitude: micro-enterprises account for 90.43% of firms and must be stripped out.Bottom-Up Market Sizing Table (SOM → SAM → TAM)TierGeographic & Segment ScopeSourced Base Population (FACT + URL & Date)Explicit Funnel & Monetization Assumptions (ASSUMPTION / INFERENCE)Estimated Users / Orgs & Implied Annual Revenue ProxyMissing Data Flag (UNVERIFIED)SOM (Reachable First, 12 Months)Philippines reachable data/analytics communities: Practitioners and upskilling analysts in PH data groups, BPO reporting teams, and Metro Manila/Luzon SMEs & NGOs.• Data Engineering Pilipinas (DEP): ~38,000 FB members (https://dataengineering.ph/about.html, 2025/2026)• Eskwelabs learners: 3,000+ (https://www.eskwelabs.com/old-home)• PH IT-BPM workforce: 1.89M FTEs in 2025; 1.97M target in 2026 (IBPAP via https://outsource-philippines.com/philippines-outsourcing-statistics/ and https://www.peopleworksmart.com/offshoring-news/philippine-it-bpm-2026-growth-targets/)• PH GitHub developers: 1.7M+ (GitHub Octoverse 2024, https://www.hireable.ph/blog/hire-filipino-developers-skills-rates-and-where-to-look)ASSUMPTION (Organic Year-1 funnel): Organic posts/demos across DEP, PythonPH, Power BI Pilipinas, AAP, and LinkedIn PH reach ~50,000 unique PH data/ops practitioners.• 10% (5,000) try a free browser SQL desk.• 15% of triers (750) become repeat monthly active users (sensitive CSV + SQL fit).• Monetization proxy: If a future compliance/team tier priced at $120/yr converted 5%–10% of repeat users (38–75 seats), Year-1 ARR = $4,560–$9,000.Users: 750 repeat MAU (from 5,000 triers).Revenue Proxy: $4.6K–$9.0K/yr (MIT OSS core = $0).Exact member overlap across DEP, PythonPH, Power BI Pilipinas, and BPO analysts is UNVERIFIED.SAM (Serviceable Available Market — PH & SEA)Philippines + ASEAN Small and Medium enterprises (10–199 staff), active NGOs, and BPO/ops reporting analysts regularly querying sensitive CSVs without paid BI.Philippines:• Small (109,912) + Medium (4,763) firms = 114,675 establishments (3.13M jobs; PSA 2023 List of Establishments via DTI, Nov 2024, https://dtiwebfiles.s3.ap-southeast-1.amazonaws.com/MSME+Resources/2023+Philippine+MSME+Statistics+in+Brief_as+of+22+November+2024.pdf; 2024 PSA data confirms 99.63% MSME share, https://pia.gov.ph/news/dti-underscores-need-to-strengthen-msmes-for-asean-market-opportunities/)• Active SEC non-stock corps: 104,315 as of Dec 31, 2025 (https://www.icnl.org/resources/civic-freedom-monitor/philippines)• Higher-ed enrollment (secondary non-paying segment): 5,140,409 (CHED AY 2023–24, https://educationtracker.org/country-education/philippines/)ASEAN: 70M total MSMEs (97.2%–99.9% of enterprises; UNDP, Nov 2024, https://irff.undp.org/sites/default/files/2024/Nov/building-msme-resilience-in-southeast-asia_0.pdf)Philippines SAM Arithmetic (ASSUMPTION):• Exclude 100% of micro-enterprises (1,127,058).• Of 114,675 PH Small/Medium firms, assume 15% (17,201) have an analyst/ops worker querying sensitive CSVs without paid BI.• Of 104,315 SEC non-stock orgs, assume 5% (5,216) are active data-handling NGOs/foundations (remainder are HOAs, clubs, churches).• Of 1.97M IT-BPM FTEs, assume 3% (59,100) are reporting/WFM/ops analysts, of whom 20% (11,820) lack enterprise BI.• PH SAM total: 17,201 + 5,216 + 11,820 = 34,237 analysts ($4.11M/yr at $120/yr).ASEAN SAM Arithmetic (ASSUMPTION):• Apply PH's 9.20% Small+Medium share to 70M ASEAN MSMEs → ~6.44M S&M firms; assume 5%–10% (322K–644K analysts) face the no-BI + sensitive-CSV gap → $38.6M–$77.3M/yr proxy.PH SAM: ~34,200 addressable analysts (~$4.1M/yr proxy).ASEAN SAM: ~322K–644K analysts (~$39M–$77M/yr proxy).(Secondary PH student pool: applying CHED Region 11 AY 2024–25 Business 28.75% + IT 5.84% = 34.59% as an ASSUMED proxy to 5.14M national enrollees yields ~1.78M students at $0 WTP).2024 PH Small/Medium firm counts (post-2023 PSA release), ASEAN-wide Small/Medium vs. Micro breakdown, exact SQL literacy rate in SEA SMEs, national PH discipline shares, and 2025–2026 ASEAN tertiary enrollment totals are UNVERIFIED.TAM (Total Addressable Market — Global)Global self-service BI and recurring ad-hoc tabular/CSV analysts.• Global BI software market: $43.7B in 2026 (Grand View Research via https://www.alteryx.com/glossary/business-intelligence)• Self-service BI sub-market: $8.12B in 2024, 15.6% CAGR to $25.87B by 2032 (https://www.researchgate.net/publication/389746177_Emerging_Trends_in_Self-Service_BI_Platforms_Democratizing_Data_Insights, 2025)• Spreadsheet base: 900M+ Google Sheets MAU (secondary estimate); 750M–1.5B Excel users (non-official secondary estimates); 450M+ commercial M365 seats (Microsoft FY26 Q2 disclosure via https://tomorrow-solutions.com/en/blog/microsoft-copilot-adoption-2026/, Jan 2026)• Global higher-ed students: 264M (UNESCO, Jun 23, 2025, https://www.unesco.org/en/articles/record-number-higher-education-students-highlights-global-need-recognition-qualifications)Top-Down Ceiling (EXTRAPOLATION): Compounding the 2024 self-service BI base ($8.12B) at its cited 15.6% CAGR for two years ($8.12B × 1.156²) implies ~$10.85B in 2026.Bottom-Up User TAM (ASSUMPTION): Assuming 5% of ~450M commercial M365/Workspace knowledge workers (22.5M users) run recurring ad-hoc CSV/tabular analysis beyond basic formulas, priced at $120/yr = $2.70B/yr lightweight ad-hoc analytics TAM.Revenue TAM: $2.7B/yr (bottom-up lightweight analytics) to ~$10.85B/yr (extrapolated self-service BI ceiling).User TAM: ~22.5M recurring ad-hoc tabular analysts globally.Standalone Microsoft Excel MAU is not officially disclosed by Microsoft (UNVERIFIED). The share of global spreadsheet workers requiring SQL-grade private querying is UNVERIFIED.7. Human Validation Plan (One-Week Field Sprint)Do not write additional product features until 5–10 structured discovery interviews test whether this problem actually triggers switching behavior. Follow strict Mom-Test rules: anchor every question on past 30-day concrete behavior, do not pitch DataLoom until the final two minutes, and discard polite hypothetical praise.Screening Criteria (Candidate Must Pass at Least 3 of 4)Role and Organization Size: Works as a data/reporting analyst, finance/operations specialist, M&E officer, or consultant at a Philippine or Southeast Asian organization with 10–199 employees (or a BPO/NGO reporting team) lacking a paid enterprise BI stack (no Tableau, Looker, or Fabric Copilot).CSV Frequency: Cleaned, joined, or analyzed at least two CSV or spreadsheet exports in the last 14 days for recurring deliverables.Data Sensitivity: Handled files containing personally identifiable information (names, salaries, clinic, learner, customer, or beneficiary records) or confidential financials subject to RA 10173 or a client NDA.Tooling Constraint: Works on an IT-restricted laptop, travels to low-connectivity provincial sites, or recently faced friction or policy hesitation around pasting work CSVs into ChatGPT, Claude, or Google Sheets.Interview Script (10 Questions — 20–25 Minutes)Current workflow: "Walk me through the last time in the past two weeks you received a messy CSV or spreadsheet export and had to turn it into numbers for your manager or client. Which exact apps did you open, step by step?"Time and error friction: "Where did you lose the most time or worry most about shipping a wrong number during that task?"Spreadsheet failure points: "When was the last time Excel or Google Sheets froze, crashed, or forced manual copy-pasting across multiple files—and how often does that happen?"Revealed privacy behavior: "Have you ever uploaded or pasted a work spreadsheet or CSV into ChatGPT, Claude, Gemini, or an online tool? If yes, did you strip names or IDs first, and why or why not?"Policy blocks and RA 10173 enforcement: "Has your employer, NGO, or client ever blocked a web tool or issued a Data Privacy Act (RA 10173) or NDA rule against AI or cloud uploads? What happened the last time you ran into that rule?"SQL capability floor: "When did you last write a SQL query, Python script, or Power Query step yourself? If an offline browser tool gave you only a SQL editor with zero AI, how much of your task could you finish?"Connectivity constraints: "In the last 30 days, how many times did poor internet, mobile data caps, or field travel actually prevent you from completing a data analysis task?"BYOK payment friction: "Do you personally have an OpenAI, Anthropic, or Google API key attached to a credit card today, or do you only use apps with standard free tiers or regular subscriptions?"Current spend (Willingness to pay): "What data, spreadsheet, or AI tools do you or your team currently pay for each month (Excel, ChatGPT Plus, Power BI, Julius, etc.), and roughly how much?"Buyer vs. User: "If a tool saved you three hours a week and kept sensitive CSVs strictly on your laptop, whose approval and budget would be needed to pay ₱500–₱1,000/month—and what proof (such as DPO sign-off or a trial run) would they ask for?"5 Concrete Channels to Recruit 5–10 Philippine Interviews Within 7 DaysData Engineering Pilipinas (DEP) Facebook Group and Discord (https://dataengineering.ph/about.html): Nearly 38,000 Filipino data practitioners, junior analysts, and career shifters. Respect their minimal self-promotion rule by posting a transparent research request (offering a ₱200 GCash coffee voucher or anonymized results summary) for 15-minute interviews with SME/NGO analysts handling sensitive CSVs.Power BI Pilipinas and R Users Group – Philippines (https://dataengineering.ph/community.html; https://dataengineering.ph/partners.html): Reaches Filipino reporting analysts who actively wrestle with Excel row caps and Power BI Pro licensing.Analytics and AI Association of the Philippines (AAP) and Eskwelabs Alumni Networks (https://www.aap.ph/about-us; https://www.eskwelabs.com/old-home): Dense concentration of Makati/BGC/NCR SME analysts, consultants, and SQL bootcamp graduates (3,000+ Eskwelabs learners).LinkedIn Direct Outreach (Metro Manila, Bulacan/Central Luzon, Cebu, Davao): Boolean search "Operations Analyst" OR "M&E Officer" OR "Reporting Analyst" OR "Finance Analyst" filtered to Philippines and 11–200 employees or nonprofits. Send 30 concise, personalized DMs (targeting 4–7 calls within four days).PythonPH Community (https://python.ph/), r/phcareers, and Philippine NGO M&E Facebook Groups: Reaches BPO reporting staff and development-sector M&E analysts who periodically operate offline in provincial field sites.Kill Criteria vs. Confirmation CriteriaKILL THE IDEA (NO-GO) IF: 7 or more of 10 interviewees either (a) comfortably upload or paste anonymized work CSVs into ChatGPT/Sheets with zero concern about RA 10173 enforcement, or (b) complete 95% of their work smoothly in Excel or free Power BI Desktop; OR 7 or more of 10 cannot write basic SQL joins unaided and refuse or cannot set up a BYOK API key; OR zero interviewees recall a concrete incident in the past 60 days where a cloud upload restriction or offline outage blocked their analysis.CONFIRM THE PROBLEM (GO / FOCUSED PIVOT) IF: 6 or more of 10 recount a recurring weekly or monthly incident in the past 30 days where an NDA, RA 10173 DPO rule, or corporate firewall blocked cloud AI/BI uploads and forced >2 hours of manual Excel wrangling; AND 5 or more of 10 cannot install native desktop DB software on work machines (making browser-only WASM decisive); AND at least 3 of 10 confirm existing team spend on data/AI tools (₱500–₱1,000+/month) with an identifiable budget approver.8. Counter-Evidence and Final VerdictStrongest Arguments That This Problem Fails RLSRUThe Zero-Dollar Substitute Trap (Weakens Significant): A browser-only SQL console enters a market already crowded at $0. Native Power BI Desktop (Windows) and DB Browser for SQLite run 100% locally offline; Datasette Lite executes SQLite in-browser via WebAssembly and shipped a reusable npm Web Component on December 20, 2026; and DuckDB-WASM already powers open-source zero-upload browser SQL + charting + BYOK AI apps such as DataGuard-Analytics—using a columnar OLAP engine built specifically for analytical workloads rather than row-based sql.js.Embedded Workspace AI Outpaces Standalone Web Apps (Weakens Urgent and Significant): Deloitte's 2026 TMT Predictions forecasts daily usage of AI embedded inside mainstream applications to be three times higher than standalone AI tools. Google Workspace bundled Gemini into business plans in 2025, Microsoft 365 Copilot passed 30M paid seats in July 2026, and ChatGPT Business/Enterprise disables model training by default. Organizations taking data governance seriously are provisioning managed workspace licenses, not asking employees to paste personal API keys into an unmonitored static site.Revealed Preference Favors Convenience Over Privacy (Weakens Real and Urgent): Employees already resolve CSV friction by pasting sensitive files into personal AI accounts (48% of AI-using staff globally; 67% of corporate-device AI users on non-corporate accounts), and 71% of FP&A teams keep returning to spreadsheets even after adopting enterprise planning systems. Privacy is widely stated in surveys, but rarely acted on unless IT enforces hard blocks.The Privacy-Usability Architectural Contradiction (Weakens Relevant): Disabling AI offline strands non-SQL spreadsheet users, while turning on the Online BYOK Assistant routes prompts to external cloud LLM APIs that retain standard abuse-monitoring logs for up to 30 days and require USD credit-card API keys inaccessible to many Filipino SME staff and students. Simultaneously, sql.js faces the 2GB–4GB WebAssembly memory ceiling without DuckDB's columnar OLAP speed.Minimal Open Agentic Web Distribution Pull (Disconfirms Ecosystem Hook): With only 47 total entries in the Cognizant OAW registry as of December 2026 (not 260), exposing bundled public CSVs to peer agents is a clean hackathon technical showcase—not evidence of organic user demand.What Would Change This Verdict?This skeptical assessment would shift to GO only if field interviews uncover a dense, locked-down vertical—such as Philippine BPO reporting analysts, DepEd/CHED school records officers navigating RA 10173 learner-data rules, or provincial NGO M&E teams—where (a) endpoints block native binary installation, (b) cloud AI and Google Sheets uploads are actively policed or carry real compliance risk, and (c) users demonstrate repeat weekly reliance on a browser-local CSV workbench without stalling on SQL syntax or BYOK billing.Final Recommendation: PIVOTVerdict: PIVOT. Shipping DataLoom as a lean two-week submission for the Cognizant Open Agentic Web Challenge makes sense purely as a hackathon demo—where being first-in-category on the 47-site registry helps differentiation—but do not invest post-hackathon effort into the current broad problem framing. The weakest RLSRU link is Significant (2/5, FAIL) because free local desktop and browser-WASM tools (Power BI Desktop, DuckDB-WASM / DataGuard-Analytics, Datasette Lite, DB Browser) already cover local SQL at $0 while embedded workspace AI captures paying privacy-conscious teams.If you stay in this problem space post-hackathon, pivot along three sharper constraints: first, replace sql.js with DuckDB-WASM so multi-file CSV and Excel analytical joins run natively at OLAP speed without manual schema setup; second, resolve the Privacy-Usability Paradox explicitly by enforcing strict schema-only LLM prompting (sending only column names and types—never raw PII rows—to any external API, or pairing with optional local Ollama/WebGPU models) plus one-click local PII masking and audit receipts tailored to Philippine RA 10173 compliance; and third, narrow to a single locked-down workflow (such as Philippine SME/NGO/school RA 10173-safe CSV reconciliation) rather than a generic SQL console.Single Most Valuable Next Validation Step: Within the next 7 days, complete 8 structured 20-minute Mom-Test interviews recruited from Data Engineering Pilipinas (~38,000 members) and LinkedIn Philippine SME/NGO analysts (10–199 employees) focused on one falsifiable test: Were they concretely blocked from uploading a sensitive CSV to cloud AI or BI in the past 30 days, and did Excel or free Power BI Desktop fail to solve it? If fewer than 5 of 8 confirm both conditions, kill the product thesis immediately. 


DataLoom — Problem Validation Report
Research cutoff: December 23, 2026 · Geography: Philippines / Southeast Asia first, global comparison · Evaluation: problem validation, not product or hackathon validation
Executive assessment
PIVOT — conditional
The underlying problem is real. The proposed problem statement is too broad, and the evidence does not yet establish that it is urgent enough for people to adopt another standalone tool.

There is credible evidence that:
- Spreadsheet-based analysis remains deeply embedded in business workflows.
- Many SMEs operate without sophisticated analytics infrastructure.
- Sensitive data creates legitimate barriers to cloud-based processing.
- Browser-based SQL and local computation can eliminate installation and data-upload requirements.
But there is also substantial disconfirming evidence:
1. People already have free ways to analyze CSVs locally: Excel, Google Sheets, Python, DuckDB, SQLite and Datasette Lite.
2. The existence of spreadsheet dependency does not prove dissatisfaction with spreadsheets.
3. Privacy concerns do not necessarily translate into demand for another tool. Organizations may simply prohibit external uploads or use approved software.
4. The browser-local SQL category is not empty. Existing tools already implement much of the central proposition.
5. No reliable evidence currently establishes how many Philippine SMEs, students or small teams would actively seek, repeatedly use or pay for this particular workflow.
My initial hypothesis: DataLoom has a potentially useful niche as a low-friction, privacy-preserving data exploration interface, but it has not established a standalone commercial problem.

One important distinction throughout this report:
- FACT: Supported by a cited source.
- INFERENCE: A conclusion drawn from available evidence.
- ASSUMPTION: A hypothesis requiring human validation.
The market figures below are estimates of potential users or organizations, not proven customers.
1. RLSRU matrix
Scoring: 1 = very weak, 5 = very strong. Confidence describes confidence in the assessment, not the quality of the problem.
Criterion	Evidence and assessment	Score	Confidence	What would falsify the score?
Real	Spreadsheet-based data preparation is demonstrably common. Alteryx's 2025 survey found 76% of 1,400 analysts still rely on spreadsheets for data preparation. Philippine MSMEs also face documented digital capability gaps. However, neither source proves they specifically struggle to analyze CSVs.	4/5	High	Interviews show users complete their analysis comfortably in existing spreadsheets, without meaningful friction.
Large	ASEAN has approximately 70 million MSMEs. The Philippines has 1,236,908 MSMEs. Excel has an estimated 750 million users worldwide, although that estimate is older. These are potential populations, not counts of people experiencing this particular problem.	4/5	Medium	A representative survey finds that only a tiny fraction regularly need standalone CSV analysis.
Significant	Data supports operational decisions, financial reporting and organizational accountability. Privacy failures can have serious consequences. But the convenience of another SQL interface is not itself a must-have.	3/5	Medium	Users consistently classify this as a minor inconvenience and refuse to allocate time or budget to fixing it.
Relevant	Philippine SMEs have documented gaps in advanced digital adoption. The World Bank identifies digital skills deficits in the Philippine workforce. Students and small organizations are plausible beneficiaries.	4/5	Medium	Target users already have adequate tools, institutional access or established workflows that solve the problem.
Urgent	Poor data governance, unauthorized AI use and data breaches are real concerns. But there is no direct evidence that browser-local SQL is a necessary or preferred response.	2/5	Medium	Users report no material consequences from their current workflow and no intention to change it within the next year.
Evidence behind the scores
Real — strong evidence of the underlying workflow.
- Alteryx, February 18, 2025: 76% of surveyed analysts still rely on spreadsheets for data preparation. 2025 State of Data Analysts in the Age of AI.
- Acuity Training, March 19, 2025: its original survey found that 66% of office workers use Excel at least hourly, and 38% of their working time is spent using it. This is vendor-adjacent research, not a representative global labor study. Excel Statistics.
Large — the addressable population is substantial, but the relevant segment is unknown.
- ASEAN reports approximately 70 million MSMEs, representing 97.2–99.9% of establishments, and 85% of regional employment. ASEAN MSME overview.
- Philippine DTI's 2024 MSME statistics identify 1,236,908 MSMEs among 1,241,476 establishments. DTI statistics.
The critical caveat: not every MSME has analysts, produces CSV exports, or needs SQL. A sari-sari store and a 100-person NGO should not automatically be counted as equivalent prospects.

Significant — operational importance is not the same as product necessity.

The strongest argument is that decisions made from poorly prepared data can affect budgets, resource allocation, reporting and compliance.

The weakest argument is that people need a new tool to make those decisions. They may already have sufficient tools.

Relevant — the Philippine context is promising.

The World Bank's 2025 Philippines Growth and Jobs Report estimates that digital workers represented 12% of the Philippine workforce in 2023, including 9% of the formal workforce. It also identifies an important ICT skills deficit compared with peer countries.

World Bank, 2025 — Running Uphill: Growth, Jobs, and the Quest for Productivity.

ERIA's September 26, 2024 research on ASEAN MSMEs identifies inadequate ICT skills, limited business knowledge and lack of localized support as barriers to digital adoption.

ERIA — The Digital Divide Amongst MSMEs in ASEAN.

Urgent — privacy creates the strongest case, but the proposed solution is not proven necessary.

The Philippine National Privacy Commission's FY2023 annual report records 283 personal data breach notifications, including 130 attributed to human error and 115 to malicious attacks.

NPC FY2023 Annual Report.

A concrete example: the NPC's April 8, 2024 statement about the alleged DOST breach identified approximately 597 affected employees and potentially exposed personal and sensitive information.

NPC, April 8, 2024 — DOST breach statement.

These incidents demonstrate why data handling matters. They do not establish that CSV uploads to AI tools caused these incidents.
Overall RLSRU verdict
Criterion	Verdict
Real	PASS
Large	PASS, with qualification
Significant	WEAK
Relevant	PASS
Urgent	FAIL
Weakest link: Urgent.

There is a real recurring activity, but not yet a demonstrated burning problem. The difference matters: a person who spends 30 minutes cleaning a CSV every week might appreciate DataLoom without ever switching to it.
2. Big 4 and MBB consulting research
I found usable research from Deloitte, PwC, KPMG, McKinsey and BCG. I also found relevant Gartner and Alteryx research. I did not find sufficiently specific, directly usable Bain or EY research establishing demand for browser-local CSV analysis.

The distinction is important: consulting research establishes broader market conditions, not necessarily demand for DataLoom.
Research scan
Firm / report	Year and key finding	Implication
Deloitte — State of Generative AI in the Enterprise	2024. Survey of 2,770 director-to-C-suite respondents across 14 countries. Two-thirds reported increasing GenAI investment, while data, scaling and risk challenges remained barriers. Source, August 27, 2024.	Supports Real, Significant and Urgent. Contradicts the assumption that a lightweight tool alone solves organizational data governance.
PwC — Global Workforce Hopes and Fears Survey	2024. Survey of over 56,000 workers across 50 countries. 61% had used GenAI at work at least once in the previous year, but substantially fewer used it weekly or daily. Source, June 24, 2024.	Supports the existence of changing workflows, but not universal demand for AI-assisted analysis.
PwC Philippines — Workforce Hopes and Fears	2024. Among Filipino respondents, 70% had used GenAI at least once, but only 28% used it regularly. 28% had never used it. Source, July 23, 2024.	Strong local evidence that AI adoption is uneven. An assistant-first product may exclude much of its potential audience.
PwC — 2024 Cloud and AI Business Survey	2024. Among top-performing organizations, 98% reported being well-equipped in data architecture and governance, compared with substantially less mature organizations. Source, 2024.	Supports the data maturity gap, but the top-performing cohort is not representative of small Philippine organizations.
EY	I did not find a sufficiently specific 2023–2026 report demonstrating that CSV analysis friction or local-first data processing is a major unmet customer need.	No usable direct validation.
KPMG — Global Tech Report 2024	2,450+ technology executives surveyed. 35% prioritized data protection, 33% data accessibility and democratization, and 32% data governance. 78% worried about keeping up with technological change. Source, October 1, 2024.	Supports Real, Significant and Urgent at the organizational level. Does not establish demand for a CSV workbench.
McKinsey — The State of AI: How Organizations Are Rewiring to Capture Value	2025. More than three-quarters of respondents reported AI use in at least one business function. Larger companies were changing faster than smaller companies. Source, March 12, 2025.	Supports the existence of a widening capability gap. Contradicts the assumption that every organization can readily adopt advanced AI workflows.
BCG — AI at Work 2024	13,102 employees across 15 countries and regions. Approximately half of employees reported saving at least five hours weekly through GenAI. Source, June 26, 2024.	Supports productivity demand, but also indicates that existing AI tools already deliver substantial value.
BCG — AI at Work 2025	10,635 respondents. 54% said they would use AI tools even without company authorization or support. Source, June 26, 2025.	Supports the shadow-tool risk and governance problem. Does not prove local SQL is the solution.
Bain & Company	No directly applicable, sufficiently specific report verified in this research pass.	No usable direct validation.
Additional research worth considering
Gartner — Self-Service Analytics

Gartner's March 7, 2024 research, How to Launch and Govern Self-Service Analytics, identifies a tension between giving business users analytical freedom and maintaining governance.

Source.

It specifically describes how organizations use self-service analytics to reduce the burden on centralized analytics teams, while also worrying about uncontrolled analytical activity.

This is highly relevant to DataLoom's positioning.

However, it also presents a warning: self-service analytics is not simply a matter of providing SQL access. Governance, user training, data definitions and accountability matter.

Gartner — Data Literacy

Its June 4, 2024 report, Address Data Literacy Early to Secure Data and Analytics Success, identifies poor data literacy and resistance to change as major inhibitors of analytics success.

Source.

This is an important counterargument to DataLoom's SQL-first design.

If the underlying issue is that users cannot interpret data or formulate useful questions, giving them a SQL console does not solve the problem.

Alteryx — Spreadsheet dependence

The 2025 State of Data Analysts survey found:
- 76% still rely on spreadsheets for data preparation.
- 70% believe AI and analytics automation make them more effective.
Source, February 18, 2025.

This is among the strongest pieces of evidence for persistent spreadsheet use.

It is also worth remembering that Alteryx sells analytics software. Its survey should not be treated as neutral proof of an unmet market.
What the research actually tells us
Supported by the research
- Data preparation remains common.
- Spreadsheet dependency persists despite analytics automation.
- Data literacy is a recognized organizational problem.
- Privacy and governance remain important concerns.
- Smaller organizations face digital capability gaps.
Not established by the research
- How many users specifically need local SQL over CSV.
- How many refuse to use cloud AI because of privacy.
- Whether offline analysis is a meaningful purchase driver.
- Whether users prefer SQL over spreadsheets.
- Whether existing local tools are inadequate.
- Whether users would pay for a new tool.

Conclusion: The consulting research validates the surrounding environment, not the exact customer problem. Do not use these reports to claim product-market fit.
3. First Principles — 5 Whys
We need to distinguish the visible symptom from the actual cause.
The symptom
Someone receives a CSV export and needs to answer a question such as:
- Which products sold the most?
- Which expenses increased?
- Which program had the lowest completion rate?
- Which records are duplicated?
- Which locations have the most incidents?
They open Excel or Google Sheets, manipulate the data, and eventually produce an answer.

Sometimes this is easy. Sometimes it becomes a tedious exercise.
The 7 Whys
1. Why 1: Why do people spend time manually analyzing CSVs?
   
   Because they need answers from data exported by another application.
   
   Observed symptom: repetitive inspection, filtering, cleaning and aggregation.
2. Why 2: Why do they need to manipulate exports manually?
   
   Because the information they need is often not available in the original application's reports or dashboards.
   
   Possible cause: reporting capabilities do not match the user's questions.
3. Why 3: Why can't they use a more appropriate analytical system?
   
   Because setting up a database, BI environment or programming workflow can require additional skills, permissions, installation and maintenance.
   
   Possible cause: the cost of adopting a more capable tool exceeds the perceived benefit.
4. Why 4: Why do spreadsheets remain the default?
   
   Because they are familiar, widely available, flexible and easy to share.
   
   Underlying structural reason: spreadsheets have exceptionally low adoption friction.
5. Why 5: Why is the workflow still inefficient?
   
   Because spreadsheets are general-purpose tools, and users may lack repeatable data preparation, validation, querying and reporting workflows.
   
   Underlying capability gap: analytical workflow maturity.
6. Why 6: Why don't organizations establish those workflows?
   
   Because they may lack dedicated data personnel, funding, IT support, governance or sufficient recurring analytical demand.
   
   Underlying organizational constraint: limited resources and ownership.
7. Why 7: Why does this persist?
   
   Because the cost of manually answering occasional questions may remain lower than the cost of adopting, maintaining and teaching a more sophisticated system.
   
   Fundamental economic explanation: the problem is often not painful enough to justify a larger investment.

What is the actual root problem?
I would formulate the underlying problem as:

People have data, but the tools, skills and processes needed to turn that data into reliable answers are not always accessible or economical.

Privacy is a separate contributing constraint.

Not everyone has sensitive data. Not everyone needs offline access. Not everyone wants AI.

Combining all these problems into one universal pain point would be misleading.
Does DataLoom address the cause?
Component	What it addresses	What it does not address
Browser-local SQL	Querying structured data without database setup	SQL literacy
CSV upload	Getting data into an analytical environment	Poorly structured or inconsistent source data
Visualizations	Understanding query results	Whether the interpretation is correct
PWA/offline	Network dependency	Lack of analytical skills
BYOK assistant	Difficulty writing SQL	AI hallucinations, model costs and privacy concerns during remote inference
Agent action bridge	Access to callable public datasets	The underlying lack of useful, trusted datasets
My assessment: DataLoom primarily reduces tool friction, not the fundamental organizational causes.

It is still a useful intervention. Reducing friction can be valuable even if it does not solve the root cause.
What would a first-principles solution look like?
An ideal solution would:
1. Accept existing data formats without complicated preparation.
2. Help users formulate questions in language they understand.
3. Execute deterministic and reproducible analysis.
4. Make data provenance and transformations visible.
5. Keep private data local by default.
6. Explain results and uncertainty.
7. Work without mandatory infrastructure or subscriptions.
8. Provide a path to repeat the analysis next week.
Notice that SQL is an implementation choice, not the customer outcome.

A user wants to know which program is underperforming. They do not necessarily want to learn GROUP BY.

Important product implication: If DataLoom is intended for nontechnical SME and NGO workers, the assistant or guided analysis experience may matter more than the SQL editor. But if it is intended for technical users, the SQL editor becomes a much stronger proposition.
4. Ideal Customer Profile (ICP) and who it is NOT
Three candidate customer groups have different pain, distribution and purchasing characteristics.
ICP comparison
Dimension	A. SME / NGO operations staff	B. Students / researchers / journalists	C. Developers / data engineers
Typical work	Program reporting, sales, inventory, expenses, operations	Research datasets, survey responses, public records	CSV inspection, debugging, ETL, data validation
Pain intensity	Medium–high when recurring reporting is involved	Medium; high for particular research tasks	Low–medium; often already have tools
Frequency	Weekly or daily for suitable roles	Weekly or project-dependent	Weekly or daily
Current workaround	Excel, Sheets, Power BI, manual reports	Sheets, Excel, pandas, Jupyter, Colab	DuckDB, SQLite, Python, DB Browser, CLI
Willingness to pay	Medium if time savings are demonstrated	Low	Low–medium
Ability to pay	Low–medium	Low	Medium, depending on employer
Actual buyer	Owner, executive director, operations head, program director	Student, research supervisor, institution	Developer, engineering manager, organization
Reachability	LinkedIn, Facebook, NGO communities, SME associations	Universities, research groups, student organizations	GitHub, developer communities, Reddit, technical Discords
Competitive pressure	High from spreadsheets and existing reporting tools	High from free educational tools	Very high from mature open-source tools
Overall attractiveness	Best commercial discovery target	Best free-user / educational distribution target	Best technical adoption and integration target
These are qualitative hypotheses, not measured market statistics.
A. SME / NGO operations staff
This is the strongest candidate for a problem-led business.

But I would narrow it further.

Recommended segment:

Operations and monitoring-and-evaluation (M&E) staff in small Philippine NGOs and small service businesses that:
- Receive recurring CSV or Excel exports.
- Produce weekly or monthly reports.
- Do not have dedicated data engineers.
- Work with data that cannot casually be uploaded to public AI services.
- Have at least one person comfortable with basic spreadsheet formulas.
- Need to answer questions repeatedly, not just once.
Why NGOs?

Their workflows can include attendance, beneficiaries, expenses, geographic coverage, program performance and grant reporting.

These are examples of plausible recurring workflows, not evidence that all NGOs have this pain.

The buyer problem: A program director may need reporting completed faster without hiring a dedicated analyst.

The user problem: An operations officer may repeatedly clean and aggregate data.

The person using DataLoom may not be the person who approves spending.
B. Students, researchers and journalists
This is an excellent distribution segment, especially in the Philippines.

Advantages:
- Universities provide concentrated communities.
- Research projects generate CSVs and survey datasets.
- Students can share tools organically.
- Privacy and data handling are relevant to research.
Disadvantages:
- Many students have access to free software.
- Projects are temporary.
- Students have limited purchasing power.
- Institutions may already provide Microsoft 365 or Google Workspace.
A student who uses DataLoom for one research project is not necessarily a recurring customer.

I would treat this segment as a source of adoption, feedback and public credibility, not the initial revenue hypothesis.
C. Developers and data engineers
This group is the easiest to understand technically but has the strongest existing substitutes.

Developers already know:
- Python and pandas.
- Jupyter notebooks.
- SQLite.
- DuckDB.
- Datasette.
- DB Browser for SQLite.
- CLI-based data tooling.
They are more likely to appreciate:
- An embeddable data workbench.
- Peer-callable datasets.
- A reusable agent action bridge.
- SQL snippets and reproducible queries.
- A browser-local execution environment.
But they may simply build this themselves or use an existing tool.

This is a strong open-source distribution segment, not necessarily the strongest commercial ICP.
Primary ICP recommendation
Recommended ICP
Operations and M&E staff in small Philippine NGOs with recurring CSV-based reporting and no dedicated data engineering team.

Why this group?
1. Recurring reports create repeated opportunities for use.
2. The organization has a measurable operational outcome.
3. The buyer and user can potentially be reached directly.
4. Data privacy and local processing can be meaningful differentiators.
5. The workflow can be tested using real reporting tasks.
However, this recommendation has only medium-low confidence until interviews establish that these organizations actually struggle with CSV analysis.
Who DataLoom is NOT for
Explicitly exclude:
- Enterprises with established data warehouses and governed BI infrastructure.
- Teams that need real-time database synchronization.
- Users who need collaborative, multi-user editing and shared database state.
- Users processing datasets beyond practical browser memory limits.
- Users who need production-grade access controls, audit trails and regulatory certifications.
- People who only need basic sorting, filtering and arithmetic.
- People who cannot or do not want to learn SQL and require a fully guided no-code workflow.
- Users who expect an AI assistant to be included without supplying or paying for a model.
- People who need a replacement for a complete BI platform.
Plain-language problem statement
Your original statement:
People who need to answer questions from CSV/spreadsheet data must choose between uploading sensitive data to online AI/BI tools, paying for heavyweight BI, or doing slow manual spreadsheet work — so they need a private, no-setup way to query data in the browser.

This statement assumes the solution before establishing the problem. It also combines three different constraints.

Rewritten problem statement:
Small organizations have spreadsheets full of information, but their workers often spend too much time finding answers in them. They need an easier way to understand their data without sending private information somewhere they don't trust.

And in the requested format:
We are solving the problem of slow and difficult spreadsheet reporting for workers in small Philippine NGOs who need to understand their program data.

This is substantially narrower and easier to validate.
5. Alternatives and substitutes
This is where DataLoom faces its most serious challenge.

A problem can be real while the proposed product category is already adequately served.
Alternatives matrix
Prices are indicative, not a complete cost-of-ownership calculation. Free tiers, licensing and regional prices can change.
Alternative	Cost	Local processing?	Strength	Where it fails / DataLoom opportunity
Excel	Existing license or Microsoft 365	Yes, desktop	Familiar, formulas, pivot tables, Power Query	Licensing, complexity and manual workflows
Google Sheets	Free consumer option; Workspace paid	Primarily cloud-based	Sharing, collaboration, accessibility	Cloud data handling; large or complex datasets
Python / pandas	Free, open source	Yes	Flexible, powerful transformations	Requires programming knowledge and environment setup
Jupyter	Free, open source	Yes, locally or hosted	Reproducibility, notebooks, analysis	Technical overhead and notebook maintenance
SQLite / DB Browser	Free, open source	Yes	Lightweight SQL and persistent databases	Installation and less friendly CSV workflows
Datasette / Datasette Lite	Free, open source	Yes for Lite	Query and explore SQLite data	More database-oriented; less focused on guided CSV analysis
DuckDB	Free, open source	Yes	Fast analytical SQL, CSV and Parquet	SQL knowledge and setup for desktop usage
Observable	Open-source Framework; hosted offerings may cost	Yes, through DuckDB-Wasm	Data apps, SQL, charts and reproducibility	More developer-oriented, not a turnkey reporting desk
ChatGPT Data Analysis	Free or paid, depending on plan and limits	No, cloud processing	Natural-language analysis and charts	Upload/privacy concerns, usage limits, non-deterministic analysis
Claude	Free or paid, depending on plan	No, cloud processing	File-based analysis and explanations	Same broad cloud-processing and subscription considerations
Julius AI	Free tier; Plus $20/month; Pro $45/month on the pricing page observed	No, hosted service	AI-powered data analysis and visualizations	Subscription, credits and hosted-data model
Power BI Desktop	Free	Yes, desktop	Full BI modeling and visualization	Learning curve and publishing/collaboration licensing
Google Colab	Free tier; paid compute options	No, hosted runtime	Browser-based Python analysis	Notebook and runtime complexity; data may be hosted remotely
Online SQL playgrounds	Usually free	Depends on implementation	Quick SQL experimentation	Often designed for practice rather than recurring business workflows
SQLShed	Free	Yes, DuckDB-WASM	CSV/Parquet upload, local SQL and sample datasets	Already delivers much of DataLoom's central value proposition
Important competitor findings


DuckDB-Wasm

Its official documentation explicitly describes SQL running entirely inside the browser, without sending queries to a database server. It supports CSV and Parquet workflows.

Official documentation.




Datasette Lite

Packages Datasette using WebAssembly. It can load CSV, SQLite and SQL resources in the browser.

Official documentation.




Observable Framework

Provides client-side SQL powered by DuckDB, including CSV, TSV, JSON, Arrow and Parquet data.

SQL documentation.




SQLShed

Particularly damaging to the differentiation argument: it advertises local CSV and Parquet upload, built-in datasets, SQL execution and no account requirement.

Try SQLShed.



Cost comparisons and implications
Excel

Microsoft's Philippine store lists Microsoft 365 Personal at ₱489/month or ₱4,899/year, while a standalone Excel purchase is listed at ₱10,199.

Microsoft Philippines pricing.

But this is not a fair comparison against DataLoom: people may already have an institutional or employer-provided license.

Power BI

Power BI Desktop is free to download and use. Paid licensing becomes relevant for sharing and collaboration.

Microsoft Power BI FAQ.

This directly contradicts the claim that people must pay for heavyweight BI to do meaningful analysis.

Julius AI

Its observed pricing page lists a free tier, Plus at $20/month and Pro at $45/month, with usage credits and additional capabilities.

Julius AI pricing.

This is evidence that people can already purchase a dedicated AI data-analysis experience. It does not demonstrate that its customers are dissatisfied.

Google Sheets

Google Sheets already provides browser-based spreadsheets and collaboration. Google Sheets help.
Where DataLoom could differentiate
The differentiation cannot simply be:
- Browser-based.
- Free.
- Local SQL.
- CSV upload.
- AI assistant.
- Charts.
Those capabilities are individually available elsewhere.

A more defensible combination would be:
1. No-account, local-first analysis: no upload required, no account, no mandatory key.
2. Repeatable analysis: saved SQL, reproducible transformations and reusable reports.
3. Guided workflows: common NGO reporting tasks, data quality checks and templates.
4. Agent interoperability: other websites can invoke clearly scoped, public, read-only datasets.
5. Privacy transparency: an understandable network boundary, explicit disclosure of when data leaves the device.
The fifth item is especially important.

A browser-local SQL engine does not automatically make the entire application private. Third-party scripts, telemetry, analytics, remote model requests, external datasets and browser extensions can still introduce data exposure.

The BYOK assistant also does not make inference local. If user data or query context is sent to a remote LLM provider, that information leaves the browser.

My recommendation: Treat privacy as an architectural property that must be verified, not a marketing adjective.
Is local-first a want or a nice-to-have?
It depends on the customer.
Customer situation	Local-first importance
Public government datasets	Nice-to-have
Student working with synthetic research data	Nice-to-have
NGO handling identifiable beneficiary data	Potentially important
SME handling payroll or customer records	Potentially important
Developer testing sample CSVs	Usually a convenience
Organization with strict data residency requirements	Potentially critical, but local processing alone may not satisfy compliance
One important distinction: local processing can reduce data exposure, but it does not automatically establish compliance with the Philippine Data Privacy Act or organizational security requirements.
Open Agentic Web competitive check
I inspected the current Cognizant Open Agentic Web website directory.

The directory includes a variety of browser-local tools, public data services and peer-callable agents.

The following direct comparisons are relevant:
- Plainly: local document interpretation.
- Three Numbers: public read-only ledger data.
- Agent Atlas: discovery and verification.
- Other privacy-first browser applications with public action bridges.
In the inspected directory text, searches for SQL and Datasette returned no matching entries.

Important qualification: I did not independently reproduce the claimed 260-entry count or a complete classification of every entry by country and capability. The directory is actively changing. I therefore cannot certify that it contains exactly zero Philippines-focused sites or zero CSV-analysis implementations.

The absence of an exact SQL match in the inspected directory is a competitive opportunity within that ecosystem, not evidence of market demand.
Alternatives verdict
Strong substitution risk
DataLoom's basic functionality is already available.

The strongest potential differentiation is not its SQL engine. It is the integration of:
- A guided reporting workflow.
- Strictly local execution by default.
- Public, agent-callable datasets.
- Repeatable, inspectable analysis.
That is a narrower and more defensible proposition.
6. Market sizing — TAM, SAM, SOM
Market sizing needs particular discipline here.

There is no reliable public statistic for:
Number of Philippine or Southeast Asian workers who regularly analyze CSV exports, lack a suitable BI tool, have privacy concerns, and would adopt browser-local SQL.

Therefore, any precise market-size claim for that segment would be fabricated.

I'll use observable populations as ceilings and explicitly label the narrower assumptions.
6.1 Population evidence
Population	Estimate	Source / date	What it tells us
Philippine MSMEs	1,236,908 establishments	DTI / PSA, 2024	Potential organizational universe
Philippine small + medium enterprises	111,432 establishments	DTI / PSA, 2024	More plausible organizational prospects than microenterprises
ASEAN MSMEs	~70 million	ASEAN, published 2025–2026 portal	Regional organizational ceiling
Global Excel users	~750 million	OECD, 2022	Broad spreadsheet-user ceiling, dated estimate
Global advanced spreadsheet users	~78 million	IDC-sponsored Alteryx InfoBrief, January 2022	Possible analytical-user ceiling, dated and vendor-sponsored
Philippine digital workers	~12% of workforce	World Bank, 2025 report using 2023 data	Broad digital-worker population
Philippine employed population	50.19 million	PSA, December 2024	Employment baseline
Philippine higher education learners	4,622,314	CHED AY 2022–2023 figures	Potential educational distribution segment
Sources:
- DTI 2024 MSME Statistics.
- ASEAN MSME overview.
- OECD — Financing Growth and Turning Data into Business.
- IDC-sponsored InfoBrief — Data and Analytics in a Digital-First World.
- World Bank — Philippines Growth and Jobs Report, 2025.
- PSA — December 2024 Labor Force Survey.
- CHED — Philippine Higher Education Sector Development Plan.
6.2 TAM — Total Addressable Market
For a broad organizational ceiling, ASEAN's 70 million MSMEs provide a reasonable starting population.

For an individual-user ceiling, the older OECD estimate of 750 million Excel users provides context.

Neither is an actual DataLoom TAM.

A more meaningful TAM requires knowing how many people perform recurring, sufficiently complex CSV analysis.

That number is currently unknown.
6.3 SAM — Serviceable Available Market
Start with the Philippines.

The DTI figures allow us to identify:
- 1,125,476 microenterprises.
- 106,799 small enterprises.
- 4,633 medium enterprises.
I would initially exclude most microenterprises from the organizational SAM calculation. Many will not have a dedicated reporting role or recurring analytical workload.

This leaves 111,432 small and medium establishments.

However, not all of these have suitable workflows.

Assumption: 5–15% of Philippine small and medium enterprises have a recurring, accessible reporting workflow that could plausibly benefit from DataLoom.

This produces:
\[
111{,}432\times 5\%=5{,}572
\]

\[
111{,}432\times 15\%=16{,}715
\]

ILLUSTRATIVE PHILIPPINE SME SAM
5,572–16,715
Potential organizations, not validated customers.

This is a deliberately narrow assumption-based estimate. It excludes NGOs that are not counted as business establishments, as well as students, independent researchers and developers.

For the global SAM, a reliable comparable count is unavailable from the sources reviewed.
6.4 SOM — Serviceable Obtainable Market
Start from what a solo builder can actually reach.

For an initial 12-month discovery and adoption period, I would use the following planning assumptions:
Reachable channel	Potential qualified organizations/users	Assumption
University and NGO contacts	20–50 organizations	Direct introductions
LinkedIn and Facebook outreach	50–150 organizations	Targeted prospecting
Developer and open-source communities	100–300 individuals	Organic distribution
Workshops and student organizations	50–150 individuals	Demonstrations and referrals
These are channel planning targets, not independently verified population counts. There will be overlap.

A reasonable initial SOM target:
12-MONTH OBTAINABLE MARKET — HYPOTHESIS
20–50
Organizations actively testing

100–300
Individual active users


Targets assume successful outreach, onboarding and repeated use. They are not forecasts derived from historical conversion data.

6.5 What if DataLoom charges money?
Let's test the economics rather than pretending that every user is monetizable.

Assume a future paid organizational plan of ₱499/month.
Paying organizations	Monthly recurring revenue	Annual recurring revenue
10	₱4,990	₱59,880
25	₱12,475	₱149,700
50	₱24,950	₱299,400
100	₱49,900	₱598,800
250	₱124,750	₱1,497,000
ASSUMPTION: Hypothetical price, excluding taxes, operating costs, support and payment fees. Not a validated willingness-to-pay figure.

A free open-source product can have a different business model:
- Hosted team workspaces.
- Managed reporting templates.
- Paid integrations.
- Organization-specific deployments.
- Support and implementation.
- Private dataset distribution or enterprise controls.
But each introduces additional infrastructure, maintenance and support responsibilities.

My recommendation: Do not monetize the SQL console initially. Validate whether a recurring organizational reporting problem exists before designing a subscription business around it.
Market sizing verdict
Market	Estimate	Reliability
TAM	70 million ASEAN MSMEs / 750 million historical Excel-user estimate	Low as a product market; high as broad population context
SAM	5,572–16,715 Philippine SMEs	Low; assumption-based
SOM	20–50 organizations and 100–300 individual users in 12 months	Low; execution hypothesis
The most important missing statistic is not the number of spreadsheet users.

It is the number of organizations that repeatedly experience an expensive reporting bottleneck and cannot solve it adequately with existing tools.
7. Validation plan with humans
This is where the idea should be tested.

Not with a landing page asking people whether they like DataLoom.

Not with a poll asking whether privacy matters.

Not with a demo asking whether the interface looks useful.

Ask about actual past behavior.
7.1 Screening criteria
Recruit 5–10 people who satisfy most of these conditions:
Criterion	Requirement
Role	Operations, program, M&E, finance or reporting staff
Organization	Small Philippine NGO or SME
Data exposure	Regularly receives CSV or Excel exports
Frequency	Performs reporting at least weekly
Responsibility	Personally performs or supervises analysis
Try to recruit at least:
- 3 NGO operations/M&E workers.
- 3 SME operations/reporting workers.
- 1–2 program or operations managers who control budgets.
Avoid interviewing only people who already like programming or AI.
7.2 Interview questions
These should be conversational, not a feature questionnaire.

Understanding their current workflow
1. Tell me about the last time you needed to answer a question using a spreadsheet or CSV.
2. Where did the data come from, and what were you trying to find out?
3. What did you do to get the answer? Walk me through the actual steps.
4. How long did the entire process take?
5. How frequently do you repeat that process?
Understanding the actual pain
6. What part of the process is most frustrating or time-consuming?
7. Have you ever made a reporting mistake because of how the data was prepared or analyzed? What happened?
8. What happens when you need to analyze data containing private or sensitive information?
9. Have you tried using Python, Power BI, ChatGPT, Claude or another tool? Why did you continue using it or stop?
Understanding purchasing behavior
10. If you could eliminate one part of this workflow, which would it be, and what would that save you?
11. Has your organization ever paid for software, training or external assistance to solve this problem? Who approved the expenditure?
12. What would need to happen before your organization would pay for a better solution?
7.3 How to conduct the interviews
Don't introduce DataLoom until you've explored their existing workflow.

Otherwise, you risk leading them toward your proposed solution.

Use this sequence:
1. Ask about the most recent reporting task.
2. Ask them to show a sanitized example of the spreadsheet if possible.
3. Observe how they work.
4. Identify where time is lost.
5. Determine whether existing tools already solve the issue.
6. Only then show a short DataLoom prototype.
7. Ask whether they would use it on their next actual reporting task.
The strongest validation is not a compliment.

It is someone voluntarily using the tool on a real task.
7.4 Recruitment channels in the Philippines
I would prioritize these channels:
Channel	Who to contact	Recruitment approach
University research offices	Faculty researchers, research assistants, student research groups	Ask for people who regularly process survey data
Student organizations	BulSU, university research organizations, statistics and business organizations	Find organization officers who handle attendance, finances and reporting
NGO communities	Program coordinators, M&E officers, nonprofit operations staff	Contact organizations directly through their official pages
LinkedIn	Operations analysts, M&E officers, program officers, SME founders	Send personalized interview requests
Facebook groups	Filipino startup, NGO, nonprofit and small-business communities	Ask for volunteers who regularly work with CSVs
Potential starting points:
- LinkedIn.
- DevCon Philippines.
- DataCamp Community.
- Philippine Statistics Authority.
- Google Developer Groups Philippines.
The latter communities are useful for reaching technical users and researchers, but they should not substitute for interviewing the recommended organizational ICP.
7.5 One-week execution schedule
1. Day 1 — Prepare
   
   Create a short interview script and identify 30 prospective participants.
2. Day 2 — Outreach
   
   Send personalized messages to 20–30 prospects.
3. Days 3–4 — Interviews
   
   Complete 5–7 interviews. Record actual workflows and time estimates with permission.
4. Day 5 — Prototype testing
   
   Demonstrate the basic CSV-to-SQL-to-result workflow using sanitized data.
5. Days 6–7 — Follow-up
   
   Ask qualified participants to use it on their next real task. Record repeat usage and objections.

7.6 What would kill the idea?
These are proposed decision thresholds, not statistically validated universal standards.
Kill signals
1. Fewer than 3 of 10 interviewees perform recurring CSV analysis.
2. Most interviewees say Excel or Google Sheets already solves their problem adequately.
3. Privacy concerns are hypothetical rather than based on actual restrictions or past decisions.
4. Users cannot explain a meaningful time, accuracy or cost consequence.
5. No one agrees to try the prototype on a real task.
6. People consistently need collaboration, data connectors or persistent reporting that DataLoom does not provide.
What would confirm the idea?
Positive signals
1. At least 6 of 10 interviewees perform recurring spreadsheet reporting.
2. At least 4 describe a specific, repeated bottleneck.
3. At least 3 can quantify time lost or reporting errors.
4. At least 3 use DataLoom on an actual work task.
5. At least 2 return and use it again without being prompted.
6. At least one manager expresses concrete interest in funding or formally adopting it.
The most important signals are actual usage and repeat usage.

A hypothetical willingness to pay is much weaker evidence than a buyer agreeing to a pilot with a defined outcome.
7.7 The experiment I would run first
I would not build all four modes before validating the problem.

Run a simple concierge experiment:
- Take one sanitized NGO reporting CSV.
- Reproduce an existing reporting task.
- Let the participant use a local SQL workbench.
- Compare the time and output against their existing process.
- Observe whether they understand the results.
- Ask whether they want to use it again.
Measure:
Metric	What it tests
Time to first useful answer	Setup friction
Time to complete task	Productivity
Number of corrections	Data quality and usability
SQL assistance required	User skill gap
Successful repeat use	Recurring value
Willingness to introduce a colleague	Organic adoption
Buyer interest	Commercial viability
A particularly useful test is to compare three approaches:
1. Existing spreadsheet workflow.
2. DataLoom SQL-only workflow.
3. DataLoom with optional AI assistance.
That will reveal whether the value comes from local execution, SQL, or AI.
8. Counter-evidence and final verdict
8.1 Strongest arguments against DataLoom
Here is the case against the idea, without trying to rescue it.
Argument against	Why it matters	Severity
Spreadsheets already work	Excel and Sheets are familiar, available and sufficiently powerful for many tasks.	High
Free alternatives exist	DuckDB-Wasm, Datasette Lite and Power BI Desktop substantially reduce the cost argument.	High
Local SQL is not new	DataLoom's core technical proposition already exists in several projects.	High
SQL is a skill barrier	Nontechnical users may not know how to formulate queries.	High
Privacy is not universal	Most public datasets and many ordinary business exports do not require special local processing.	Medium
BYOK creates friction	Users need an API key, provider account and potentially separate billing.	Medium
Browser memory is limited	Large datasets and complex operations can exceed practical browser constraints.	Medium
Offline mode is not necessarily valuable	Users may need internet for the systems that generate and update their data anyway.	Medium
No proven willingness to pay	Free and open-source alternatives make monetization difficult.	High
Four modes dilute the value proposition	A product that tries to serve analysts, students, developers and agent networks may not serve any one group exceptionally well.	High
8.2 What would change my mind?
I would materially improve my assessment if the following evidence emerged:

Evidence of recurring pain

An NGO or SME reporting officer demonstrates that they repeatedly spend several hours preparing reports from CSV exports.

Evidence of a real privacy constraint

An organization explains that it cannot use existing cloud AI tools for identifiable records, and that this restriction materially slows its reporting process.

Evidence of substitution failure

The organization has already tried Excel, Sheets, Power BI or Python and can explain precisely why those tools are insufficient for its workflow.

Evidence of adoption

The same individual uses DataLoom repeatedly, without being reminded or incentivized.

Evidence of budget

A manager agrees to fund a pilot, deployment or support arrangement.

I would also reconsider the ICP if developers demonstrate significantly higher organic adoption and peer integration demand than NGOs.
8.3 Final decision
PIVOT
Keep the project. Narrow the problem.
Do not position DataLoom as a universal replacement for spreadsheets, BI software or AI data-analysis tools.

Position it as a privacy-conscious, low-friction reporting workbench for small organizations that repeatedly work with CSV exports.

Weakest RLSRU link: Urgent.

Biggest competitive threat: Existing free browser-local SQL tools and spreadsheets.

Biggest unresolved assumption: Whether target users experience enough recurring reporting friction to switch tools.

Most valuable next step: Conduct 5–10 interviews with Philippine NGO and SME operations/M&E staff, then get at least three to test the workflow on actual reporting tasks.

8.4 What I would preserve and what I would deprioritize
Component	Recommendation	Reason
Local SQL console	Keep	The foundation of the workbench
CSV upload	Keep	Directly supports the workflow
Result tables and charts	Keep	Makes results useful
SQL visibility	Keep	Reproducibility and trust
Offline PWA	Deprioritize	Not yet a demonstrated customer requirement
BYOK assistant	Optional	Useful enhancement, but not validated as core demand
Public agent-callable datasets	Keep as an ecosystem feature	A distinct differentiator for the Open Agentic Web
Custom reporting templates	Investigate	Potentially closer to the recurring customer problem
Enterprise collaboration	Exclude initially	Significant scope and governance burden
8.5 The strategic distinction I would make
There are actually two different opportunities hiding inside DataLoom.
Opportunity A — The reporting workbench

Help small organizations turn existing spreadsheets into reliable answers.
- Customer: NGO/SME operations staff.
- Value: Less time spent preparing reports.
- Differentiator: Guided, repeatable, local-first analysis.
- Validation: Repeated use on actual reporting tasks.
  
  Opportunity B — The agent-accessible data layer
Make structured public datasets queryable by other agentic websites.
- Customer: Developers and agent-network builders.
- Value: Reusable, machine-readable data capabilities.
- Differentiator: Public read-only actions and interoperability.
- Validation: Other agents actually invoke the published datasets.

These opportunities can share the same SQL engine, but they have different customers, distribution channels and success metrics.

Do not assume that success in one validates the other.

The agent-accessible dataset layer may actually be the more distinctive hackathon proposition, whereas the reporting workbench has a more recognizable conventional user problem.
8.6 Final problem statement
My recommended final wording is:
Small organizations struggle to turn their spreadsheet data into useful answers without spending too much time preparing reports or exposing information they need to keep private.

And the ICP-specific version:
We are solving the problem of slow and difficult spreadsheet reporting for workers in small Philippine NGOs who need to understand their program data.

Final research scorecard
Dimension	Assessment
Underlying problem exists	Strong evidence
Potential population	Large
Recurring demand	Plausible, not established for the ICP
Economic significance	Moderate
Privacy relevance	Strong for specific workflows
Urgency	Weak
Technical differentiation	Low for basic SQL/CSV functionality
Ecosystem differentiation	Promising
Commercial viability	Unvalidated
Interview readiness	High
My bottom line
I would not abandon DataLoom.

But I would stop describing its problem as:

People need a private way to query CSVs.

That describes a feature category, not a sufficiently validated customer problem.

I would instead investigate:

Why do small organizations repeatedly struggle to produce reliable reports from the data they already have?

That question could lead to DataLoom. It could also lead to a completely different product.

Being willing to discover that the original solution is wrong is the point of problem validation.
Source register — additional useful references
These are particularly useful for independently checking the competitive and market assumptions.
Reference	Why it matters
DuckDB-Wasm documentation — current documentation, accessed December 2026	Establishes browser-local analytical SQL as an existing capability.
Datasette Lite — current documentation, accessed December 2026	Establishes browser-local SQLite exploration.
Observable Framework SQL — current documentation, accessed December 2026	Establishes existing client-side SQL and data visualization workflows.
SQLShed — accessed December 2026	Direct competitor with local CSV/Parquet analysis.
Julius AI pricing — accessed December 2026	Illustrates existing commercial AI data-analysis alternatives.
Microsoft Power BI licensing — current documentation, accessed December 2026	Challenges the claim that BI necessarily requires paid entry.
Philippine Data Privacy Act, RA 10173 — 2012 legislation, official NPC resource	Establishes the relevant Philippine data-protection framework.
Cognizant Open Agentic Web repository — accessed December 23, 2026	Establishes the ecosystem and interoperability context.
Research limitation: This is a best-effort desk-research assessment, not a representative customer survey. Some market population figures are older than the requested 2023–2026 preference because newer directly comparable statistics were not verified. All assumed conversion rates, SAM filters, SOM targets and interview decision thresholds are explicitly hypotheses.

One thing I would insist on before spending the two-week build window: get three people to bring you a real, recurring reporting problem—not just three people who say the idea sounds cool. 