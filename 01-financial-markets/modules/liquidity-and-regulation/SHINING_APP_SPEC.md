# Shining App: Probability of Default, Credit Risk, and Credit Spread – Build Specification

**Module:** 5 – Liquidity and Regulation  
**Lesson:** 3 – Liquidity and the Credit Market  
**Purpose:** Interactive web app for exploring credit spread, probability of default (PD), and recovery rate (RR). Learners manipulate inputs and observe whether the impact of changes is **linear or nonlinear**, as required by the lesson.

**Note:** “Shining app” here means a **polished, interactive web application** (not necessarily R Shiny). Per project rules, implementation should use **TypeScript** and the existing frontend stack (e.g. React/Next.js). The app should work **offline** where possible (local calculations only).

---

## 1. Primary App: “Probability of Default, Credit Risk, Credit Spread”

### 1.1 Title and Purpose

- **Title:** “Probability of Default, Credit Risk, Credit Spread”
- **Purpose:** Let users input **Interest rate (%)** and **Risk-Free Rate (%)**, see the derived **Credit Spread**, and visualise **Probability of Default (%)** as a function of **Recovery Rate** to understand **nonlinear sensitivity** (especially as RR → 100%).

### 1.2 Formulas Implemented

- **Credit spread:**  
  **CS = Interest rate (bond yield) − Risk-free rate**  
  (all in same units, e.g. % per period.)

- **Probability of default (as function of recovery rate):**  
  **PD = CS / (1 − RR)**  
  where CS and RR are in **decimal** form (e.g. 5% → 0.05, 75% → 0.75).  
  Output PD can be shown as a **decimal** or **percentage** (e.g. 0.16 or 16%).

- **Optional reverse:** Given target PD and RR, **CS = PD × (1 − RR)**.

### 1.3 Inputs (UI)

| Input              | Label (example)     | Type   | Default | Units |
|--------------------|---------------------|--------|---------|--------|
| Bond/loan yield    | Interest rate (%)   | Number | 5       | %     |
| Risk-free rate     | Risk-Free Rate (%)  | Number | 2       | %     |

- Allow decimal values (e.g. 5.25). Validate: 0 ≤ RFR ≤ Interest rate (so CS ≥ 0) and 0 ≤ Interest rate ≤ 100 (or reasonable cap).

### 1.4 Derived Output (Display)

- **Credit spread:** Display prominently, e.g. “Credit Spread = 3%” (from 5% − 2%).

### 1.5 Graph (Core Feature)

- **X-axis:** **Recovery Rate** from **0%** to **100%** (e.g. steps 1% or 5%).
- **Y-axis:** **Probability of Default (%)** (e.g. 0 to a sensible max; see below).
- **Plot:** One curve: **PD(RR) = CS / (1 − RR)** for the current CS.
- **Behaviour:** As RR → 100%, PD → +∞. So:
  - Cap the **Y-axis** (e.g. 0–30% or 0–50%) and/or allow “zoom” or a note when PD &gt; 100%.
  - Optionally grey out or annotate the region where PD &gt; 100% (“model breakdown”).
- **Accessibility:** Title and axis labels; consider tooltip on hover (RR, PD).

**Educational note:** The lesson states that the impact of changes is **nonlinear**. The graph should make it obvious that **small increases in RR near 100%** cause **very large increases in PD** (e.g. RR 90% → PD 30%; RR 99% → PD 300% for CS = 3%).

### 1.6 “IMPORTANT REMARK” Section (Optional but Recommended)

- Short text explaining:
  - **Assumptions:** e.g. “RF = 2%, Bond rate = 5% → CS = 3%.”
  - **Formula:** “PD = CS / (1 − RR).”
  - **Example 1:** RR = 90% → PD = 3% / 10% = 0.30 (30%).
  - **Example 2 (sensitivity):** RR = 99% → PD = 3% / 1% = 3 (300%) to show nonsensical result and sensitivity.
- Values in this section can be **driven by current inputs** (dynamic) or fixed examples.

### 1.7 Lesson Prompt (Optional)

- Text: “Manipulate the inputs and see whether the impact of changes is linear or nonlinear. What did you find? Discuss with your classmates in the forum.”

### 1.8 Technical Notes

- **Stack:** TypeScript; React/Next.js or vanilla TS for the page where this lives.
- **State:** Interest rate, Risk-free rate → derive CS; CS → compute PD(RR) for a grid of RR values for the chart.
- **Chart library:** Any lightweight charting library that supports line charts and clear axes (e.g. Recharts, Chart.js, or a simple SVG/Canvas).
- **Validation:** If RR ≥ 100% or (1 − RR) ≤ 0, show a message (“Recovery rate must be &lt; 100%”) and do not plot invalid segment.
- **Offline:** All calculations client-side; no required API calls for core functionality.

---

## 2. Optional Second View: CDS Curve Viewer

*(Inspired by the “CDS Curve Viewer” screenshot: company + date → CDS curve by tenor.)*

### 2.1 Purpose

- Plot **CDS spread (bps)** vs **tenor (years)** for a chosen **reference entity** (company/ticker) and **date**.
- Show **actual data points** and an **interpolated curve** (e.g. linear or cubic spline between tenors 1, 2, 4, 6, 7, 8, 9, 10 years).

### 2.2 Inputs

| Input       | Label (example) | Type   | Example   |
|------------|------------------|--------|-----------|
| Company    | Select Ticker    | Select | UPS       |
| Date       | Date             | Date   | 2015-01-23 |

- **Date range:** e.g. 2015-01-01 to 2021-09-10 (as in reference); validate date within range.

### 2.3 Output

- **Chart title:** e.g. “[Company Name] (TICKER) CDS Curve as of YYYY-MM-DD”.
- **Y-axis:** CDS spread (bps).
- **X-axis:** Tenor (years), e.g. 1 to 10.
- **Legend:** “Actual data points” (e.g. red circles), “Interpolated CDS curve” (e.g. blue line).

### 2.4 Data and Backend

- **Option A (static/demo):** Hardcode one or a few sample curves (e.g. UPS as of 2015-01-23) so the app works **offline** for teaching.
- **Option B (live):** Backend or third-party API that returns CDS spreads by tenor for a given entity and date. This requires data sourcing and possibly authentication; document in this spec if implemented.

**Recommendation:** Start with **Option A** for the module; add Option B later if data and API are available.

---

## 3. Additional Calculator: Intermediate PD (PD_{y−x})

*(Relevant to Lesson 3 and the same “shining” / interactive theme.)*

### 3.1 Formula

**PD_{y−x} = (y × PD_y − x × PD_x) / (y − x)**

- **x, y:** Time horizons in years (y &gt; x).
- **PD_x, PD_y:** Cumulative probabilities of default by year x and y (e.g. from CDS spreads and a common RR).

### 3.2 Inputs

- **x** (years), **PD_x** (%)
- **y** (years), **PD_y** (%)

### 3.3 Output

- **PD_{y−x}** (%) and short interpretation (“Average PD between year x and year y”).

### 3.4 Placement

- Can be a **separate calculator** in the same app (e.g. a second tab or section) or a separate page; link from Lesson 3 study guide and from *CALCULATOR_REQUIREMENTS.md* (Section 10).

---

## 4. Summary: What to Build

| Component | Priority | Description |
|-----------|----------|-------------|
| **PD / Credit Spread app** | **Required** | Inputs: Interest rate (%), Risk-free rate (%). Output: Credit spread. Graph: PD (%) vs Recovery Rate (0–100%). Optional: IMPORTANT REMARK and lesson prompt. |
| **PD_{y−x} calculator** | **Recommended** | Inputs: x, PD_x, y, PD_y. Output: PD_{y−x}. |
| **CDS Curve Viewer** | **Optional** | Company/ticker + date → CDS curve (actual + interpolated). Start with static/demo data. |

---

## 5. References

- **Lesson 3 study guide:** *lesson-03-study-guide.md* (Sections 2, 4.4, 4.5).
- **Calculator requirements:** *CALCULATOR_REQUIREMENTS.md* (Section 10: Credit spread, rating–PD; and PD_{y−x} logic).
- **Project rules:** TypeScript; no raw API errors to users; calculators simple, fast, educational; offline where possible.

---

*Document version: 1.0. Update when app design or scope changes.*
