# CampusFest 2025 — Sponsorship Growth Strategy & Command Center (Challenge B)

**Track:** Challenge B — Sponsorship Growth (Maximize pre-festival cash collected)

**Target City:** Bengaluru (Tier 1 Indian city)

**Deliverables Included:**

1. **`Growth_APM_Sponsorship_Strategy.pdf`** — 3-slide executive strategy deck (Targets & Funnel, Prioritized Bets, Experimentation & AI Loop).

2. **`growth_center.html`** — Self-contained interactive Sponsorship Growth Center (Measure, Diagnose, Decide, Execute + Embedded AI Growth Analyst & Copilot).

3. **`README.md`** — Full documentation of data audit, sourced facts vs. assumptions, funnel math, ICE-V prioritization, demo workflow, deployment steps, tools used, and known limitations.

## 1. City Selection & Strategic Context: Why Bengaluru?

For **Challenge B (maximizing pre-festival sponsorship cash)** under tight time and resource constraints, **Bengaluru** outperforms Mumbai and Delhi NCR on cash velocity:

* **Faster approval cycles:** Legacy FMCG/BFSI headquarters in Mumbai and Delhi typically operate on 60–90 day agency procurement and net-60 post-event payment terms. Bengaluru has India’s highest density of funded consumer-tech, fintech, D2C, gaming, and edtech companies where local founders and growth leads can approve ₹1L–₹5L+ sponsorships in 1–2 weeks.

* **Performance-driven youth budgets:** Bengaluru brands pay upfront cash for measurable student acquisition (QR-tracked trials, creator UGC, campus ambassador funnels) and campus hiring pipelines rather than unmeasured flex banners.

* **High-LTV student base:** Dense clusters of engineering, management, and design colleges (IISc, RVCE, PES, BMS, Christ, IIIT-B, IIM-B) justify higher cash ticket sizes per attendee.

## 2. Data Sources & Hygiene Audit (`Sponsor Dataset.xlsx`)

All baseline metrics are derived directly from `Sponsor Dataset.xlsx` (CampusFest 2025: `15 Jan – 20 Apr 2025`; two-day festival `12–13 Apr 2025`, `Asia/Kolkata`, `INR`). Following the `Read me` and `Field guide` rules:

1. **Deduplication of Import Retries:** Removed **6 duplicate source rows** sharing identical stable IDs:

   * `Sponsor interactions`: 953 rows → **950 unique `interaction_id`** (3 duplicates removed: `SI00001`, `SI00019`, `SI00110`)

   * `Brand qualification`: 434 rows → **433 unique `history_id`** (1 duplicate removed: `BQ0003`)

   * `Opportunity history`: 230 rows → **228 unique `history_id`** (2 duplicates removed: `OH00001`, `OH00015`)

2. **Latest Full-State Snapshots:** Used the latest `effective_at` row per entity for `Brand qualification` and `Opportunity history` (never summing historical rows).

3. **Distinct Populations:** Separated target brands (**180**), contacts (**270**), outreach interactions (**950**), qualified brands (**60**), opportunities (**58 across 57 brands**; `Beardo` had 2 opportunities), and confirmed partnerships (**24**).

4. **Cash vs. In-Kind Separation:** Separated `cash` (**20 confirmed deals = ₹20.00L**, avg ₹1.00L, median ₹95K, range ₹50K–₹2.00L) from `in_kind` (**4 confirmed deals = ₹2.40L**).

5. **Bank-Receipt & Causality Caveats:** Per `Read me`, `confirmed_value_inr` is a simple reported amount and **not proof of bank receipt**, and `Sponsor activations` (`L001` Beardo, `L002` Mosaic Mobility, `L003` Maple Devices) record observational association rather than causal attendee uplift.

### Key Diagnostic Findings from CampusFest 2025

* **Target vs. Actual:** Beat the revised qualification goal (**60 vs. 55**), but missed the revised confirmed-partnership goal (**24 vs. 28**).

* **Channel Concentration:** **100% of all ₹20.00L cash** came from 3 warm/inbound channels (`SC05` Creator Referrals ₹7.25L, `SC02` Warm Partner Intros ₹6.40L, `SC04` Web Inbound ₹6.35L). Meanwhile, 3 cold outbound channels (`SC01` Brand Discovery Email, `SC03` LinkedIn, `SC06` Revival) consumed **82% of all interactions (783/950)** and closed **₹0**.

* **Stuck Pipeline:** **26 open opportunities worth ₹14.40L** stalled mid-funnel (8 in `negotiating` = ₹7.20L; 6 in `proposal_sent` = ₹3.30L; 6 `contacted` = ₹2.40L; 6 `prospecting` = ₹1.50L), whereas winning deals closed in **15.9 days** from first touch (**10.2 days** from opportunity creation).

* **Workload Imbalance:** Kabir Shah (`T02`) owned **70% of brands (126/180)** and ran **72% of outreach interactions (683/950)**—almost entirely cold email—closing 0 deals, while Riya Kapoor (10), Nisha Rao (9), and Meera Iyer (5) closed all 24 partnerships.

## 3. Sourced Facts vs. Strategy Assumptions

| Dimension | Sourced Fact (`Sponsor Dataset.xlsx`) | Strategy Assumption (Growth Model) | 
| ----- | ----- | ----- | 
| **Baseline Cash** | ₹20.00L reported across 20 cash deals (₹1.00L avg) | Unmanaged pre-fest bank collection estimated at \~80% (\~₹16L) due to missing receipt tracking | 
| **Close Cycle** | 15.9 days from first touch; 10.2 days post-opportunity | 12-week sprint leaves a 10-day buffer pre-fest to verify bank settlement | 
| **Deal Ceiling** | `Beardo` closed ₹2.00L (`L001`); `Mosaic Mobility` ₹1.50L (`L002`) | Bundled Creator/Campus Growth Packs lift blended cash avg from ₹1.00L → ₹1.35L | 
| **Channel Budgets** | Not present in source dataset | Allocated ₹40K active growth budget (₹5K `SC02`, ₹15K `SC05`, ₹15K `SC04`, ₹5K `SC03/06`; ₹0 `SC01`) | 
| **Scale Win Rates** | `SC02` 75% cash win (6/8), `SC05` 42% (8/19), `SC04` 35% (6/17) | Modeled *below* historical rates to allow for diminishing returns (`SC02` 40%, `SC05` 30%, `SC04` 25%) | 

## 4. Detailed Funnel Calculations (Base vs. Stretch)

$$
\text{Pre-Fest Cash} = \text{Prospects} \times \text{Conv. Rate} \times \text{Proposal Rate} \times \text{Cash Close Rate} \times \text{Avg. Cash Deal} \times \text{Pre-Fest Collection \%}
$$

### Base Case — ₹23.12L Collected Pre-Fest (24 Cash Deals)

| Channel | Prospects | Conv. | Proposals | Cash Deals | Avg Deal | Signed Cash | Collection % | Pre-Fest Cash | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| Warm Partner & Alumni Intros (`SC02`) | 20 | 16 (80%) | 12 (75%) | 9 (75%) | ₹1.20L | ₹10.80L | 90% | **₹9.72L** | 
| Creator Network Referrals (`SC05`) | 30 | 21 (70%) | 14 (67%) | 7 (50%) | ₹1.00L | ₹7.00L | 90% | **₹6.30L** | 
| Web Inbound / Partner Form (`SC04`) | 25 | 18 (72%) | 12 (67%) | 6 (50%) | ₹1.00L | ₹6.00L | 90% | **₹5.40L** | 
| Targeted LinkedIn / Revival (`SC03`/`06`) | 30 | 12 (40%) | 6 (50%) | 2 (33%) | ₹1.00L | ₹2.00L | 85% | **₹1.70L** | 
| **Total / Blended** | **105** | **67 (63.8%)** | **44 (65.7%)** | **24 (54.5%)** | **₹1.08L** | **₹25.80L** | **89.6%** | **₹23.12L** | 

### Stretch Target — ₹48.30L Collected Pre-Fest (39 Cash Deals)

| Channel | Prospects | Conv. | Proposals | Cash Deals | Avg Deal | Signed Cash | Collection % | Pre-Fest Cash | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| Warm Partner & Alumni Intros (`SC02`) | 35 | 28 (80%) | 21 (75%) | 14 (67%) | ₹1.50L | ₹21.00L | 95% | **₹19.95L** | 
| Creator Network Referrals (`SC05`) | 40 | 30 (75%) | 20 (67%) | 12 (60%) | ₹1.30L | ₹15.60L | 90% | **₹14.04L** | 
| Web Inbound / Partner Form (`SC04`) | 40 | 30 (75%) | 20 (67%) | 10 (50%) | ₹1.25L | ₹12.50L | 90% | **₹11.25L** | 
| Targeted LinkedIn / Revival (`SC03`/`06`) | 45 | 18 (40%) | 9 (50%) | 3 (33%) | ₹1.20L | ₹3.60L | 85% | **₹3.06L** | 
| **Total / Blended** | **160** | **106 (66.3%)** | **70 (66.0%)** | **39 (55.7%)** | **₹1.35L** | **₹52.70L** | **91.7%** | **₹48.30L** | 

* **Capacity Check:** 160 prospects across 4 reps over 12 weeks = **3.3 prospects/rep/week**—lower volume than 2025 (180 brands) while yielding 2.4× reported cash by reallocating Kabir (`T02`) off dead cold email (`SC01`).

## 5. Prioritization Framework (ICE-V)

$$
\text{ICE-V Score} = 0.35(\text{Cash Impact}) + 0.25(\text{Speed-to-Cash}) + 0.20(\text{Confidence}) + 0.20(\text{Ease})
$$

| Rank | Strategy | ICE-V | +Cash | Resource Split | Decision | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| **1** | Warm & Alumni Intro Engine (`SC02`) | **4.80** | +₹8.50L | 2 reps · ₹5K · Wk 1–8 | **Double Down** | 
| **2** | Bundled Creator Growth Packs (`SC05`) | **4.35** | +₹7.74L | 1.5 reps · ₹15K · Wk 1–9 | **Double Down** | 
| **3** | Inbound Engine + Bank-Receipt Gate (`SC04`) | **4.25** | +₹7.58L | 1 rep + Finance · ₹15K · Wk 1–10 | **Double Down** | 
| **4** | Time-Boxed LinkedIn / Revival (`SC03`/`06`) | **2.85** | +₹1.36L | 0.5 rep (15% cap) · ₹5K · Wk 3–8 | **Cap & Time-Box** | 
| **5** | Cold Brand Discovery Email (`SC01`) | **1.40** | ₹0 | 0 reps · ₹0 | **Reject / Kill** | 

*(Bets #1–#4 sum to **+₹25.18L**, bridging Base ₹23.12L → Stretch ₹48.30L.)*

## 6. Complete End-to-End Demo Workflow (Testing the Product & AI Copilot)

Use this 2-minute walkthrough to verify live state persistence, real-time analytics updates, follow-up reasoning, execution actions, and uncertainty handling:

1. **Baseline Audit (Measure Tab):** Observe **₹20.00L** Reported Cash Confirmed (20 deals), **₹0.00L** Verified Bank-Cleared Cash (amber warning), and **24 / 28** Confirmed Partnerships.

2. **Diagnose Bottlenecks (Copilot Question #1):** Ask *"Where are the biggest bottlenecks?"* → Copilot cites **26 open deals (₹14.40L)** led by 8 negotiating deals (₹7.20L) vs. the 10.2-day historical close median, and proposes an Action Card to create 48-hour follow-up tasks.

3. **Execute via Confirmation Card:** Click **Confirm & Execute** on the Copilot's action card (or click **⚡ Execute: Stop SC01** and confirm). Switch to **Execute** → verify `SC01` is now **Stopped** (₹0 budget), warm channels are **Scaled**, and the new High-priority task appears immediately.

4. **Live Data Mutation & Follow-Up Question:** In **Execute**, move `Evergreen Collective` (₹1.35L) from `negotiating` to `partner_confirmed`, check **Bank Cleared** on 2 confirmed cash deals (e.g., `Beardo` ₹2.00L + `Mosaic Mobility` ₹1.50L), and ask the Copilot: *"How are we tracking against our targets?"* → Copilot immediately reports **25 / 28 deals**, **₹21.35L reported cash**, and **₹3.50L verified bank-cleared cash**.

5. **Uncertainty & Missing-Data Test:** Ask the Copilot *"How much cash is actually in the bank?"* or *"What data is missing?"* → Copilot explicitly reports the exact verified vs. unverified gap, notes that source `confirmed_value_inr` is not proof of bank receipt, and clarifies that activation links (`Beardo`, `Mosaic`) do not prove causal attendee uplift.

6. **Persistence Check:** Refresh the browser page—all pipeline edits, bank-cleared flags, campaign status changes, and tasks persist via `localStorage` (and can be reset anytime via the top-right **Reset** button).

## 7. Setup & Free Deployment Instructions

`growth_center.html` is a zero-build, single-file web application.

* **Run Locally:** Double-click `growth_center.html` or open it in any modern browser (Chrome, Edge, Safari, Firefox).

* **Deploy a Public Link (30 seconds, Free):**

  * **Vercel:** Place `growth_center.html` in a folder, rename to `index.html`, and run `npx vercel` (or drag-and-drop into Vercel / Netlify Drop at `app.netlify.com/drop`).

  * **GitHub Pages:** Push `index.html` to a GitHub repo and enable **Settings → Pages → Deploy from branch**.

## 8. Tools Used, Verification & Known Limitations

### Tools & Libraries Used

* **Data Audit & ETL:** Python 3 (`pandas`, `openpyxl`) — deduplicated `Sponsor Dataset.xlsx`, computed latest-state snapshots, channel win rates, and sales cycles.

* **Strategy Deck (`Growth_APM_Sponsorship_Strategy.pdf`):** `python-pptx` (`deck_kit`) + LibreOffice headless PDF export; visually inspected every slide for zero overflow/collision.

* **Growth Center (`growth_center.html`):** HTML5, Tailwind CSS (`3.4.17`), Chart.js (`4.4.1`), Lucide Icons (`0.460.0`), Vanilla ES6 JavaScript. Zero backend required.

### Known Limitations & Next-Stage Upgrades

1. **Persistence Scope:** Uses browser `localStorage` for instant zero-config persistence; for multi-user team collaboration, connect the JSON state layer to **Supabase** (Postgres + Auth).

2. **Embedded AI Engine:** Uses a deterministic, live-state analytical query & action engine so it runs reliably with zero API key setup or hallucinated numbers. For open-ended freeform phrasing beyond sponsorship/campaign intents, wire the `analyzeQuery()` fallback to **Google AI Studio (Gemini 2.5 Flash)** passing `JSON.stringify(computeMetrics())` as system context.

3. **Source Data Gaps:** `Sponsor Dataset.xlsx` does not include actual historical marketing spend or bank transfer timestamps; campaign budgets are modeled strategy allocations and bank receipts start at ₹0 until verified in the Execution tab.