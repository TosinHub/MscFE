# Module 5: Liquidity and Regulation – Calculator Requirements

**Module:** Liquidity and Regulation  
**Course:** Financial Markets  
**Scope:** Securitization, credit risk (5 Cs, PD, LGD, EL), liens, LTV/DTI/CLTV, non-recourse/option analogy, model risk, regulation  
**Status:** Requirements Documented – Calculators To Be Built

---

## Executive Summary

This module requires calculators for **credit risk** (PD, LGD, EL, EAD, recovery rate), **mortgage and MBS metrics** (LTV, DTI, CLTV, lien payoff), **option-style payoffs** (non-recourse mortgage as short put; homeowner equity as long call), and **liquidity/regulation** concepts. All calculators should allow user inputs, show step-by-step logic where helpful, and support teaching the 5 Cs, securitization, and model risk.

**Main Calculator Categories:**

1. **Liens & collateral** – First/second lien payoff; MBS collateral risk; equity waterfall  
2. **LTV, DTI, CLTV** – Single-loan LTV; DTI; combined LTV; link to default probability  
3. **Default probability** – PD by LTV and/or DTI (NHG vs non-NHG style)  
4. **Credit risk model** – Expected Loss (EL = PD × LGD × EAD); LGD from RR; LGD with collateral  
5. **Non-recourse / option analogy** – Short put payoff (bank); long call payoff (homeowner); underwater equity/lender loss  
6. **Conditions & MBS pools** – Refinance/cash-out impact; MBS pool composition comparison  
7. **Information & moral hazard** – Stated vs verified risk; walk-away (non-recourse) loss  
8. **Regulation** – Leverage (traditional and synthetic); rating/PD sensitivity (simplified)  
9. **Next lesson (credit spread & liquidity)** – Credit spread vs PD; rating-to-PD mapping; liquidity risk metrics  

---

## 1. First and Second Liens' Seniority

### 1.1 Lien Payoff Calculator (Default Scenario)

**Purpose:** Show how sale proceeds are distributed among first-lien holder, second-lien holder, and borrower when a property is sold (e.g. after default).

**Inputs:**
- Property sale price (or foreclosure proceeds)
- First-lien outstanding balance
- Second-lien outstanding balance

**Outputs:**
- Amount paid to first-lien holder
- Amount paid to second-lien holder
- Amount remaining for borrower (if any)
- Unrecovered amount for first-lien and/or second-lien (if proceeds insufficient)

**Logic:** Pay first lien in full (or up to proceeds); then second lien from remainder; remainder to borrower. If proceeds < first lien, second lien and borrower get nothing; first lien gets partial recovery.

**Notes:** Reinforces “first lien is senior to second lien” and collateral priority.

---

### 1.2 MBS Collateral Risk Analyzer (Lien Composition)

**Purpose:** Help investors assess collateral quality of an MBS pool based on the proportion of first-lien vs second-lien loans.

**Inputs:**
- Total pool size (or total value)
- Proportion of first-lien loans (%)
- Proportion of second-lien loans (%)
- (Optional) Average LTV for each lien type; expected default rate; recovery rate on collateral

**Outputs:**
- Implied “quality” or risk tier of the pool (e.g. high % first-lien = better collateral)
- (Optional) Estimated potential loss for second-lien–backed exposure; sensitivity to property value or recovery

**Notes:** From lesson: “Almost all of the loans are first-lien is good: this collateral is better than a similar pool with a higher proportion of second-lien loans.”

---

### 1.3 Equity Waterfall Simulator (Property Value Change)

**Purpose:** Model distribution of proceeds to first lien, second lien, and borrower under different property values (appreciation/depreciation) and sale.

**Inputs:**
- Initial property value
- First-lien loan amount
- Second-lien loan amount
- Property value at sale (or depreciation/appreciation rate)
- (Optional) Transaction/sale costs

**Outputs:**
- Net proceeds after sale (after costs if provided)
- Amount to first-lien holder, second-lien holder, borrower
- Flag when second-lien holder receives nothing (underwater on first lien)

**Notes:** Emphasizes “waterfall” and that second-lien only benefits if collateral value exceeds first-lien balance.

---

## 2. LTV, DTI, and Default Rates

### 2.1 Loan-to-Value (LTV) Ratio Calculator

**Purpose:** Compute LTV for a single mortgage. LTV is a key driver of default probability.

**Formula:** `LTV = Loan amount / Property value`

**Inputs:**
- Loan amount
- Property value (or appraised value)

**Outputs:**
- LTV ratio (decimal and/or percentage)
- (Optional) Down payment and down payment %

**Example:** $400,000 loan on $500,000 house → LTV = 80%.

---

### 2.2 Debt-to-Income (DTI) Ratio Calculator

**Purpose:** Compute DTI (debt service to income) as an indicator of capacity to repay.

**Formula:** `DTI = Total monthly debt service / Gross monthly income`

**Inputs:**
- Total monthly debt payments (mortgage, car, credit cards, etc.)
- Gross monthly income

**Outputs:**
- DTI ratio (decimal and/or percentage)
- (Optional) Interpretation: e.g. “Often acceptable if &lt; 36–43%”

**Example:** $1,650 debt, $5,000 income → DTI = 33%.

---

### 2.3 Combined Loan-to-Value (CLTV) Calculator

**Purpose:** For a property with multiple liens, compute CLTV (all loans secured by the property relative to appraised value).

**Formula:** `CLTV = (Sum of original principal balances of all loans secured by the property) / Appraised value`

**Inputs:**
- Appraised value of the property
- Original (or current) principal balance of first lien
- Original (or current) principal balance of second lien (if any)
- (Optional) Any other liens secured by the property

**Outputs:**
- CLTV ratio (decimal and/or %)
- (Optional) Proportion of borrowers above 80% CLTV if used in pool stats

**Notes:** Lesson stresses “pay attention to the proportion of borrowers with more than 80% CLTV” in MBS pools.

---

### 2.4 Mortgage Default Probability Estimator (LTV and DTI)

**Purpose:** Estimate probability of default (PD) given LTV and/or DTI, in the spirit of “Default Rates by LTV and DTI” (e.g. NHG vs non-NHG).

**Inputs:**
- Originating LTV ratio **or** debt-service-to-income ratio
- Loan type: NHG (government-backed) vs non-NHG

**Outputs:**
- Estimated PD (decimal or %)
- (Optional) 95% confidence band if a curve is approximated from the lesson charts

**Notes:** Based on lesson graphs: PD increases with LTV and with DTI; non-NHG &gt; NHG for same LTV/DTI. Implementation can use interpolated curves or simplified piecewise/linear approximations from the Dutch mortgage study (de Haan & Mastrogiacomo) cited in the lesson.

---

## 3. Credit Risk Model: PD, LGD, EAD, EL, Recovery Rate

### 3.1 Expected Loss (EL) Calculator

**Purpose:** Compute expected loss on a loan using the standard credit risk formula.

**Formula:** `EL = PD × LGD × EAD`

Where:
- PD = probability of default (fraction)
- LGD = loss given default (fraction of EAD lost)
- EAD = exposure at default (e.g. outstanding balance at default)

**Inputs:**
- PD (decimal, e.g. 0.06 for 6%)
- LGD (decimal, e.g. 0.5 for 50%)
- EAD (currency amount, e.g. $320,000)

**Outputs:**
- Expected loss in currency
- Short step-by-step: PD × LGD × EAD = EL

**Example:** PD = 6%, LGD = 50%, EAD = $320,000 → EL = $9,600.

---

### 3.2 LGD and Recovery Rate (RR) Converter

**Purpose:** Convert between loss given default and recovery rate (complementary).

**Formulas:** `LGD = 1 − RR` and `RR = 1 − LGD`

**Inputs:** One of:
- LGD (decimal or %), or
- RR (decimal or %)

**Outputs:** The other (LGD or RR), with brief explanation.

**Example:** RR = 40% → LGD = 60%.

---

### 3.3 LGD in Dollar Terms (from EAD and RR)

**Purpose:** Compute LGD in currency when recovery rate is known.

**Formula:** `LGD (dollar) = EAD × (1 − RR)`

**Inputs:**
- EAD (exposure at default)
- RR (recovery rate, decimal)

**Outputs:** LGD in dollars (and optionally as % of EAD).

**Example:** EAD = $320,000, RR = 50% → LGD = $160,000.

---

### 3.4 LGD with Collateral (Percentage from Sale Proceeds)

**Purpose:** Compute LGD as a percentage when collateral sale proceeds are estimated.

**Formula:** `LGD (%) = 1 − (Potential sale proceeds / Outstanding debt)`

**Inputs:**
- Outstanding debt (at default)
- Potential sale proceeds (e.g. quick-sale estimate of collateral)

**Outputs:** LGD as decimal and %; interpretation (e.g. “40.63% of exposure lost”).

**Example:** Debt $320,000, sale proceeds $190,000 → LGD = 1 − (190,000/320,000) ≈ 40.63%.

---

### 3.5 Expected Loss with Collateral (Using LGD %)

**Purpose:** Compute EL when LGD is derived from collateral (LGD as percentage).

**Formula:** `EL = Outstanding debt × PD × LGD (as decimal)`

**Inputs:**
- Outstanding debt (EAD)
- PD (decimal)
- LGD (decimal, e.g. from collateral-based formula above)

**Outputs:** Expected loss in currency.

**Example:** $320,000 × 6% × 40.63% ≈ $7,801.

---

### 3.6 Total LGD from Portfolio Data (Cumulative)

**Purpose:** Compute portfolio-level LGD from historical cumulative losses and exposure.

**Formula:** `Total LGD = Total cumulative losses / Total exposure`

**Inputs:**
- Total cumulative losses (over the period)
- Total exposure (e.g. sum of EAD across loans)

**Outputs:** LGD as decimal/percentage for the portfolio.

**Notes:** Lesson: “For a portfolio, its total LGD is calculated after a review of all outstanding loans using cumulative losses and exposure.”

---

## 4. Non-Recourse Mortgage and Option Analogy

### 4.1 Short Put Payoff Calculator (Bank’s Perspective)

**Purpose:** Show P&L of a short put option; used as analogy for the bank’s position in a non-recourse mortgage (loan amount ≈ strike).

**Formula (intrinsic at expiry):** `P&L = Premium received − max(0, Strike − Underlying price)`  
Or without premium: payoff = −max(0, K − S).

**Inputs:**
- Strike price (e.g. loan balance: $80,000)
- Current underlying price (e.g. house value)
- (Optional) Premium received

**Outputs:**
- P&L (currency or points)
- Interpretation: “When house value ≥ loan, bank has not lost yet; when &lt; loan, loss increases as value falls.”

**Notes:** Lesson: “The bank having a short put with an $80,000 strike” for an $80,000 loan on a $100,000 house.

---

### 4.2 Non-Recourse Mortgage P&L Simulator (Bank)

**Purpose:** Show the bank’s effective loss on a non-recourse loan when the borrower defaults and the house is sold.

**Inputs:**
- Loan amount (outstanding at default)
- Initial house value
- Current house value (at default/sale)

**Outputs:**
- Bank’s loss = max(0, Loan amount − Current house value) if borrower walks away
- Zero loss if current house value ≥ loan amount
- (Optional) Recovery amount (min(loan, house value))

**Notes:** Mirrors short put: no loss until house value &lt; loan; then loss = loan − value.

---

### 4.3 Long Call Payoff Calculator (Homeowner Equity Analogy)

**Purpose:** Illustrate homeowner’s equity as a long call: limited downside (walk away), upside from house appreciation.

**Formula (at expiry):** `Payoff = max(0, Underlying price − Strike) − Premium`  
Strike ≈ loan balance; premium ≈ down payment (conceptually).

**Inputs:**
- Strike (e.g. outstanding loan balance)
- Current/future house value
- (Optional) Premium (e.g. down payment) for P&L

**Outputs:**
- Payoff or P&L
- (Optional) Diagram: flat at zero below strike, then sloping up.

**Notes:** Lesson: “Underwater” and “borrower’s equity position” analogous to long call; upside unlimited, downside limited (walk away).

---

### 4.4 Underwater Mortgage / Lender Loss Calculator

**Purpose:** Quantify borrower equity and lender loss when the loan is underwater.

**Inputs:**
- Current outstanding loan balance
- Current market value of the house

**Outputs:**
- Borrower equity = Market value − Loan balance (can be negative)
- Lender loss if default = max(0, Loan balance − Market value)
- Status: “Under water” vs “Positive equity”

**Example:** $400,000 balance, $300,000 value → equity = −$100,000 (underwater); lender loss on default = $100,000.

---

## 5. Conditions, Refinancing, and MBS Pool Composition

### 5.1 Refinance Savings Calculator

**Purpose:** Compare current mortgage terms with new refinance terms: monthly payment, total interest, break-even point.

**Inputs:**
- Current: balance, rate, remaining term
- New: rate, term; refinance costs (closing, fees)

**Outputs:**
- Old vs new monthly payment
- Total interest over life (old vs new)
- Break-even period (months until savings cover costs)
- (Optional) Cash-out amount if cash-out refinance

**Notes:** Lesson: refinancing for better rate vs cash-out refinance; cash-out can be “undesirable condition” for MBS collateral.

---

### 5.2 Cash-Out Refinance Impact Analyzer

**Purpose:** Show how much principal can be withdrawn, new loan amount, and impact on payments and risk.

**Inputs:**
- Current balance; current property value
- New loan amount (e.g. higher than current balance = cash out)
- New rate and term

**Outputs:**
- Cash-out amount
- New LTV/CLTV
- New monthly payment
- (Optional) Risk indicator: “Increases LTV and may be riskier for pool”

---

### 5.3 MBS Mortgage Pool Composition Comparator

**Purpose:** Compare two MBS pools by composition (e.g. % purchase vs refinance, % primary residence vs second home/investor).

**Inputs:**
- Pool A: % purchase loans, % primary residence, % second home, % investor; (optional) % first-lien, average CLTV
- Pool B: same metrics

**Outputs:**
- Side-by-side comparison
- (Optional) Simple “preferability” or risk score based on weights (e.g. higher % investor or cash-out = riskier)
- Text: “From conditions perspective, which pool is preferable?”

**Notes:** Lesson: “Compare the percentage of purchase loans (43.3%) to another pool… and same for primary residence, secondary residence, and investor borrowers.”

---

## 6. Information Asymmetry and Moral Hazard

### 6.1 Mortgage Default Risk with Stated vs Verified Info

**Purpose:** Illustrate how default risk or suggested LTV/DTI limits change when income/assets are “stated” vs “verified” (no-doc / low-doc).

**Inputs:**
- Stated income; stated assets; (optional) verified assets
- Credit score
- Loan amount; property value
- Documentation type: Full doc / SIVA / SISA / NINA / NINJA

**Outputs:**
- Implied risk tier or “risk factor” (e.g. higher for NINJA)
- (Optional) Suggested max LTV or DTI for the doc type
- Warning when doc is low (e.g. “Liar loans” risk)

**Notes:** SIVA, SISA, NINA, NINJA definitions from lesson; reliance on credit score when capacity/capital not verified.

---

### 6.2 Non-Recourse Walk-Away Loss Calculator (Moral Hazard)

**Purpose:** Show lender loss when borrower “walks away” on a non-recourse mortgage (house value &lt; loan).

**Inputs:**
- Original loan principal (or remaining balance)
- Current property market value
- (Optional) Foreclosure/sale costs for lender

**Outputs:**
- Borrower equity (negative = underwater)
- Lender loss = max(0, Balance − Value) (+ costs if provided)
- (Optional) Recovery rate for lender

**Notes:** Lesson: borrower may walk away when prices fall; “$400,000 principal on a house now worth $300,000.”

---

## 7. Regulation and Model Risk

### 7.1 Leverage Ratio Calculator (Traditional)

**Purpose:** Compute traditional leverage (e.g. debt-to-equity, debt-to-assets) for a bank or portfolio.

**Inputs:**
- Total debt (or liabilities)
- Total equity
- (Optional) Total assets

**Outputs:**
- Debt-to-equity ratio
- (Optional) Debt-to-assets
- (Optional) Comparison to a regulatory or hypothetical cap (e.g. Dodd–Frank style)

**Notes:** Lesson: “Excessive leverage” and “limit on an investment bank’s leverage.”

---

### 7.2 Synthetic Leverage / Notional Exposure Calculator

**Purpose:** Illustrate “synthetic leverage” from derivatives: notional exposure vs capital committed.

**Inputs:**
- Notional exposure (e.g. from derivatives)
- Capital or equity committed
- (Optional) Position type (e.g. swap, option)

**Outputs:**
- Leverage multiple = Notional / Capital
- (Optional) “Synthetic leverage” label and short explanation
- (Optional) Check vs a simple regulatory-style cap

**Notes:** Lesson: “Various derivatives added another layer of (synthetic) leverage.”

---

### 7.3 Simplified Default Probability / Rating Sensitivity Tool

**Purpose:** Show how a simplified “default probability” or rating changes with key inputs (for teaching model risk and rating agency concepts).

**Inputs:**
- Key metrics: e.g. leverage, coverage ratio, volatility (simplified)
- (Optional) Assumed PD from a rating (e.g. BBB ≈ x%)

**Outputs:**
- Simplified PD or “score”
- (Optional) How output changes when one input changes (sensitivity)
- Disclaimer: “Illustrative only; not a rating model.”

**Notes:** Lesson: “Model risk”; “rating agencies’ modeling methodologies and track record”; “inputs … can be known exactly and which need to be calculated.”

---

## 8. 5 Cs and Mortgage Pool Statistics (Recap)

### 8.1 DTI Ratio Calculator (Standalone)

*Same as 2.2; listed here for “5 Cs – Capacity” and pool analysis.*

**Purpose:** Compute debt-service-to-income ratio for capacity assessment.

**Inputs:** Total monthly debt service; gross monthly income  
**Outputs:** DTI (decimal and %)

---

### 8.2 CLTV Calculator (Standalone)

*Same as 2.3; listed here for “5 Cs – Collateral” and pool statistics.*

**Purpose:** Combined loan-to-value for properties with multiple liens.

**Inputs:** Appraised value; balances of all loans secured by the property  
**Outputs:** CLTV (decimal and %)

---

### 8.3 LTV Calculator (Standalone)

*Same as 2.1; listed here for “5 Cs – Collateral” and default correlation.*

**Purpose:** Single-loan LTV.  
**Inputs:** Loan amount; property value  
**Outputs:** LTV (decimal and %)

---

## 9. Conflicts of Interest and Independent Assessment

### 9.1 Collateral Valuation / Loan-to-Collateral Check

**Purpose:** Support “independent” assessment of collateral value vs loan amount (e.g. Nushi’s watch vs 4,000 NGN loan).

**Inputs:**
- Loan amount
- Collateral value (independent estimate or range)
- (Optional) Haircut or margin for uncertainty

**Outputs:**
- Loan-to-collateral ratio (or LTV for the collateral)
- Whether collateral “covers” the loan (value &gt; loan)
- (Optional) Suggested max loan given collateral and haircut

**Notes:** Lesson: need “independent source” when borrower has conflict of interest (e.g. overstating collateral).

---

### 9.2 Independent Credit Risk / Rating Adjustment Tool (Conceptual)

**Purpose:** Allow user to input key financials and get a simple “internal” credit score or PD, or to adjust an external rating for “bias” (teaching tool).

**Inputs:**
- (Optional) Issuer financials (simplified: leverage, coverage)
- (Optional) Official credit rating (e.g. AAA, BB)
- (Optional) Historical default rate by rating

**Outputs:**
- Simplified internal PD or score
- Or “adjusted” rating / PD if user assumes rating agencies are biased
- Text: “For due diligence; not a substitute for full analysis.”

**Notes:** Lesson: rating agencies “paid by the issuer”; conflict of interest; importance of independent analysis.

---

## 10. Lesson 3: Credit Spread, PD, CDS, and Liquidity (Including “Shining App”)

*Lesson 3 covers credit spread, PD from CS/RR, CDS, ratings, and liquidity. The **Shining App** (interactive PD / Credit Spread app) is specified in **SHINING_APP_SPEC.md** in this folder.*

### 10.0 Shining App: Probability of Default, Credit Risk, Credit Spread (Required)

**Purpose:** Interactive app so learners can manipulate **Interest rate (%)** and **Risk-Free Rate (%)**, see **Credit Spread**, and view a **graph of PD (%) vs Recovery Rate** to explore **linear vs nonlinear** impact.  
**Full build specification:** See **SHINING_APP_SPEC.md** (inputs, formulas, graph, optional IMPORTANT REMARK, technical stack, optional CDS Curve Viewer and PD_{y−x} calculator).

### 10.1 Credit Spread Calculator

**Purpose:** Compute credit spread (e.g. bond yield minus risk-free rate) and link to credit risk.

**Inputs:** Bond yield; risk-free rate (same maturity)  
**Outputs:** Credit spread (bps or %); short interpretation (“spread reflects credit risk”).

---

### 10.2 Credit Rating to PD Mapping Tool

**Purpose:** Map a credit rating (AAA, AA, …, C) to a historical or theoretical probability of default.

**Inputs:** Credit rating (dropdown or text)  
**Outputs:** Typical PD range or point estimate for that rating; (optional) source note (e.g. historical default table).

---

### 10.3 Liquidity Risk Metrics Calculator

**Purpose:** Quantify liquidity risk using metrics introduced in Lesson 3 (bid-ask spread, volume, fungibility).

**Inputs:** Bid price, ask price; optional: volume or other liquidity metrics.  
**Outputs:** Bid-ask spread (absolute and/or % of mid); short interpretation.  
**Notes:** Lesson 3 defines liquidity and gives examples (house, Apple stock, Nushi’s watch).

### 10.4 Intermediate PD (PD_{y−x}) Calculator

**Purpose:** Compute average probability of default between two horizons from PD_x and PD_y (e.g. from 2Y and 5Y CDS spreads and RR).

**Formula:** PD_{y−x} = (y × PD_y − x × PD_x) / (y − x).  
**Inputs:** x (years), PD_x (%); y (years), PD_y (%).  
**Outputs:** PD_{y−x} (%).  
**Notes:** See Lesson 3 worked example (2Y 80 bps, 5Y 125 bps, RR 60%) and **SHINING_APP_SPEC.md**.

---

## 11. Deferred to Later Course

- **Full MBS valuation model:** Lesson states that “we will return to these formulae when we build out our own valuation model for a hypothetical MBS in the next course: Financial Data.” So a full MBS valuation calculator is **not** in scope for this module; only building blocks (PD, LGD, EL, LTV, DTI, tranche loss allocation from Lesson 1) are documented here.

---

## Summary Table (Quick Reference)

| # | Calculator | Main inputs | Main outputs |
|---|------------|-------------|--------------|
| 1.1 | Lien payoff | Sale price, 1st/2nd lien balances | Payments to 1st, 2nd, borrower |
| 1.2 | MBS collateral risk | % first/second lien, pool size | Risk/quality indicator |
| 1.3 | Equity waterfall | Property value, 1st/2nd lien, sale value | Proceeds to each party |
| 2.1 | LTV | Loan, property value | LTV ratio |
| 2.2 | DTI | Debt service, income | DTI ratio |
| 2.3 | CLTV | All liens, appraised value | CLTV ratio |
| 2.4 | Default probability (LTV/DTI) | LTV or DTI, NHG vs non-NHG | PD estimate |
| 3.1 | Expected loss | PD, LGD, EAD | EL (currency) |
| 3.2 | LGD ↔ RR | LGD or RR | RR or LGD |
| 3.3 | LGD (dollar) | EAD, RR | LGD $ |
| 3.4 | LGD with collateral | Debt, sale proceeds | LGD % |
| 3.5 | EL with collateral | Debt, PD, LGD % | EL |
| 3.6 | Portfolio LGD | Cumulative losses, exposure | Portfolio LGD |
| 4.1 | Short put payoff | Strike, underlying, premium | P&L |
| 4.2 | Non-recourse bank P&L | Loan, house value | Bank loss |
| 4.3 | Long call payoff | Strike, underlying, premium | Payoff/P&L |
| 4.4 | Underwater / lender loss | Balance, house value | Equity, lender loss |
| 5.1 | Refinance savings | Old/new terms, costs | Savings, break-even |
| 5.2 | Cash-out refinance | Balance, value, new loan | Cash out, new LTV, payment |
| 5.3 | MBS pool comparator | Pool A/B composition | Comparison, preferability |
| 6.1 | Stated vs verified risk | Income, assets, doc type | Risk tier / max LTV |
| 6.2 | Walk-away loss | Balance, value | Lender loss |
| 7.1 | Leverage ratio | Debt, equity, assets | D/E, D/A |
| 7.2 | Synthetic leverage | Notional, capital | Leverage multiple |
| 7.3 | PD / rating sensitivity | Leverage, coverage, etc. | Simplified PD / sensitivity |
| 8.1–8.3 | DTI, CLTV, LTV | (see 2.1–2.3) | (see 2.1–2.3) |
| 9.1 | Collateral valuation check | Loan, collateral value | Loan-to-collateral, cover? |
| 9.2 | Independent credit / rating | Financials or rating | Internal PD / adjusted rating |
| 10.0 | Shining App (PD vs RR, CS) | Interest rate, RFR; RR for graph | CS; PD vs RR graph | See SHINING_APP_SPEC.md |
| 10.1–10.3 | Credit spread; rating–PD; liquidity | (Lesson 3) | (Lesson 3) |
| 10.4 | PD_{y−x} | x, PD_x, y, PD_y | PD_{y−x} % | Lesson 3, SHINING_APP_SPEC.md |

---

*Document version: 1.1. Lesson 3 and Shining App (SHINING_APP_SPEC.md) added.*
