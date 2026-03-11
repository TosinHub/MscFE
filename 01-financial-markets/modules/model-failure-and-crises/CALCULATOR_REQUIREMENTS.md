# Module 6: Model Failure and Crises – Calculator Requirements

**Module:** Model Failure and Crises  
**Course:** Financial Markets  
**Scope:** Balance sheet, leverage, equity multiplier, recourse/non-recourse, options and default (Lesson 1); rent vs own, real estate development (later lessons)  
**Status:** Requirements Documented – Calculators To Be Built

---

## Executive Summary

This module requires calculators for **balance sheet** mechanics (fundamental equation, personal and bank), **leverage** (equity multiplier, leverage ratios), and **mortgage/options** (borrower payoff as long call, default as long put, optional FOM/DTM-style inputs). Later lessons will add **rent vs own** and **real estate development** tools. All calculators should support teaching leverage, default risk, and the link between mortgages and option payoffs.

---

## 1. Fundamental Accounting Equation

### 1.1 Balance Sheet Solver (Assets, Liabilities, Equity)

**Purpose:** Solve for the missing component of the fundamental equation: **Assets = Liabilities + Equity**.

**Inputs:** Any **two** of: Total Assets, Total Liabilities, Total Equity (third left blank or “solve for”).

**Outputs:** The **third** component; short reminder of the equation.

**Logic:**  
- Given Assets and Liabilities → Equity = Assets − Liabilities  
- Given Assets and Equity → Liabilities = Assets − Equity  
- Given Liabilities and Equity → Assets = Liabilities + Equity  

**Notes:** Core building block for personal and corporate balance sheets.

---

### 1.2 Personal Balance Sheet Calculator

**Purpose:** Compute total assets, total liabilities, and equity for a **personal** balance sheet from a list of items.

**Inputs:**  
- **Assets:** e.g. Home value, Cash, Other (optional list with labels and amounts)  
- **Liabilities:** e.g. Mortgage, Home equity loan (HEL), Other (optional list)

**Outputs:**  
- Total Assets, Total Liabilities, **Equity** (Assets − Liabilities)  
- Optional: “Under water” / “Negative equity” warning if Equity < 0  

**Example:** Home €495,000, Cash €5,000 → Assets €500,000. Mortgage €400,000, HEL €90,000 → Liabilities €490,000. Equity = €10,000.

**Notes:** Matches the lesson’s personal balance sheet problem; can be extended with more line items.

---

## 2. Bank Balance Sheet and Equity

### 2.1 Bank Equity Calculator

**Purpose:** Compute a bank’s **total assets**, **total liabilities**, and **equity** from typical balance sheet line items.

**Inputs:**  
- **Assets:** Cash, Securities, Loans, Reserves for bad loans (and optional other assets)  
- **Liabilities:** Deposits, Borrowings (and optional other liabilities)  

**Outputs:**  
- Total Assets, Total Liabilities, **Equity** (Assets − Liabilities)  

**Logic:**  
- Assets = Cash + Securities + Loans + Reserves for bad loans (+ optional)  
- Liabilities = Deposits + Borrowings (+ optional)  
- Equity = Assets − Liabilities  

**Example:** Cash £5M, Securities £60M, Loans £290M, Reserves for bad loans £10M → Assets £365M. Deposits £260M, Borrowings £74M → Liabilities £334M. Equity = £31M.

**Notes:** Reinforces classification of bank items (Lesson 1) and supports “Measuring Leverage” section.

---

## 3. Leverage: Equity Multiplier and Ratios

### 3.1 Equity Multiplier Calculator

**Purpose:** Compute the **equity multiplier** (Assets / Equity) as a measure of leverage.

**Formulas:**  
- **Equity multiplier = Assets / Equity**  
- Equivalently: **Equity multiplier = (Liabilities + Equity) / Equity**  

**Inputs (choose one set):**  
- **Option A:** Total Assets, Total Equity  
- **Option B:** Total Liabilities, Total Equity (Assets = Liabilities + Equity implied)  

**Outputs:**  
- **Equity multiplier** (e.g. 50 or “50×”)  
- Short interpretation: “X× leveraged” or “not leveraged” (if 1×)  

**Example 1:** Assets €500,000, Equity €10,000 → 50× (highly leveraged).  
**Example 2:** Assets €600,000, Equity €600,000 (no liabilities) → 1× (not leveraged).

**Notes:** Directly from “Measuring Leverage with the Equity Multiplier” (Section 3).

---

### 3.2 Leverage Ratios Calculator (Debt/Equity, Debt/Assets)

**Purpose:** Compute common **leverage ratios** used in balance sheet analysis.

**Formulas:**  
- **Debt-to-Equity (D/E)** = Total Debt (Liabilities) / Total Equity  
- **Debt-to-Assets (D/A)** = Total Debt / Total Assets  

**Inputs:** Total Assets, Total Liabilities (or Total Debt), Total Equity (or derive Equity = Assets − Liabilities if only two given).

**Outputs:** D/E, D/A; optional Equity multiplier (Assets/Equity).

**Notes:** Complements equity multiplier; “debt and leverage are very intertwined” (lesson conclusion).

---

## 4. Modeling Default with Options

### 4.1 Mortgage Borrower Payoff (Long Call)

**Purpose:** Show the **borrower’s** payoff (or P&L) as a function of **house value**, treating their position as a **long call** on the house.

**Inputs:**  
- Current or terminal **house value** (or range for a chart)  
- **Mortgage balance** (strike)  
- Optional: Down payment (or initial equity) for labelling  

**Outputs:**  
- **Borrower payoff** = max(0, House value − Mortgage balance) − (optional) cost/down payment  
- Optional: **Chart** of payoff vs house value (long call shape)  

**Notes:** “Mortgage as a long call” (Section 4.2); limited downside, upside from house appreciation.

---

### 4.2 Mortgage Default / Long Put Payoff

**Purpose:** Illustrate when **default** (walk away) is attractive: house value **below** mortgage balance; payoff analogous to **long put** (strike = mortgage amount) + house.

**Inputs:**  
- **House value** (or range)  
- **Mortgage balance** (strike)  

**Outputs:**  
- **Borrower payoff** (or “recovery” to lender) vs house value  
- Optional: **Default threshold** (house value < mortgage balance) and short explanation  

**Notes:** “Mortgage as long put + house” (Section 4.3); default when value falls below loan.

---

### 4.3 Combined Options Payoff (Borrower)

**Purpose:** Single tool combining **long call** and **long put + house** views: one chart showing **borrower payoff** vs **house value** (and optionally lender payoff).

**Inputs:** Mortgage balance (strike); optional down payment; house value or range.  
**Outputs:** Borrower (and optionally lender) payoff curve; label default region (house value < mortgage).  
**Notes:** Helps compare the two equivalent option representations in one place.

---

### 4.4 Default Model Comparison (FOM / DTM) – Advanced

**Purpose:** Allow comparison of **assumptions** and **outcomes** for different default models (e.g. **Frictionless Option Model (FOM)** vs **Double Trigger Model (DTM)**): role of negative equity, ability to borrow to make payments, etc.

**Inputs:** Model choice (FOM, DTM, or both); parameters (e.g. LTV, income shock, payment burden).  
**Outputs:** Implied **default probability** or **default threshold** under each model; short comparison of assumptions.  
**Notes:** “Model development and assumptions” (Section 4.4); more complex, can be deferred or simplified (e.g. binary “default if underwater” vs “default if underwater and payment shock”).

---

## 5. Recourse vs Non-Recourse

### 5.1 Recourse vs Non-Recourse Payoff (Lender / Borrower)

**Purpose:** Compare **lender** and **borrower** outcomes under **recourse** and **non-recourse** for a given **house value** and **mortgage balance**.

**Inputs:** House value (at default/sale), Mortgage balance, Optional: Borrower other assets (for recourse recovery).

**Outputs:**  
- **Non-recourse:** Lender receives min(Mortgage, House value); borrower has no further obligation.  
- **Recourse:** Lender receives House value + min(Mortgage − House value, Borrower other assets); borrower may owe shortfall.  

**Notes:** “How recourse and non-recourse allocate default risk differently” (Section 5).

---

## 6. Rent vs Own and Real Estate Development (Lesson 2)

### 6.1 Rent vs Own Financial Comparison

**Purpose:** Compare **renting** vs **owning** from a **financial perspective** (net cost over time, impact of appreciation/depreciation, opportunity cost of down payment). Lesson 2: track expenses and savings for each choice; include intangibles in the decision (stability, flexibility) even if not numerically priced.

**Inputs:** Rent (monthly/annual); home price; down payment; mortgage rate and term; holding period; property taxes; maintenance/insurance; optional appreciation rate; opportunity cost of capital.  
**Outputs:** Estimated total cost (or net cost) of rent vs own over horizon; optional breakeven holding period or sensitivity to key inputs.  
**Notes:** Framework depends on individual circumstances; FRED and similar data can support comparison with other investments.

---

### 6.2 Real Estate Development Financing (Equity and Debt)

**Purpose:** Illustrate **equity** and **debt** as sources of finance for **real estate development** (bonds, bank loans, stock, REIT, cooperative structures).

**Inputs:** Project or asset value; debt amount (or D/A); equity amount; cost of debt (interest rate); optional ROA or net income.  
**Outputs:** Capital structure (Debt/Assets, Debt/Equity); optional cost of capital; link to ROE (see 6.3).  
**Notes:** Lesson 2: increase in assets = increase in equity and/or debt; developer’s balance sheet analogous to individual’s.

---

### 6.3 ROE as Function of Capital Structure and Interest Rate

**Purpose:** Show **Return on Equity (ROE)** as a function of **Debt/Assets** (and interest rate), e.g. for a fixed **Return on Assets (ROA)**. Supports “leverage magnifies ROE when ROA > cost of debt” and risk discussion.

**Inputs:** **Net Income** (or derive from ROA × Assets); **Assets**; **Interest Rate (%)** (on debt). Optional: Debt/Assets range (0–100%) for a chart.  
**Outputs:** **ROE (%)** for given Debt/Assets (and derived Debt, Equity); optional **chart**: ROE (%) vs Debt/Assets (%), with curve rising when ROA > interest rate.  
**Formula (simplified):** ROA = Net Income / Assets; with Debt and Equity, Net Income − Interest = income to equity; ROE = (Net Income − Interest) / Equity. For a given ROA and interest rate, ROE increases as Debt/Assets increases (until risk/default considerations).  
**Notes:** Lesson 2 interactive: “Return on Equity as a Function of Capital Structure and Interest Rates”; graph “ROE as function of Debt Financing” with Return on Assets = 10%.

---

## 7. Lesson 3: Housing Finance Alternatives and REIT/REOC

### 7.1 REIT vs REOC Comparison (Tax and Distribution)

**Purpose:** Compare REIT (pass-through, dividends, shareholders pay tax) vs REOC (corporate tax, reinvestment) for teaching or scenario comparison.

**Inputs:** Entity type (REIT or REOC); pre-tax profit; optional dividend payout % (REIT); corporate tax rate (REOC).  
**Outputs:** After-tax outcome for entity and/or shareholder; short comparison.  
**Notes:** Lesson 3, Figure 1 REITs vs REOCs.

### 7.2 REIT Risk / Pricing Factors Checklist

**Purpose:** Support fundamental analysis of a residential REIT using lesson factors.

**Inputs:** Optional: region, rent control, major employer exposure, litigation notes.  
**Outputs:** Checklist: regulation, demographics, economic conditions, employer exposure, litigation risk; optional Fuller's three benefits (incentives, transparency, alignment).  
**Notes:** Lesson 3 pricing/risk model factors.

### 7.3 Housing Finance Alternatives (Context / Demographics)

**Purpose:** Illustrate scale of need (urbanization, population growth) and context for alternatives (HMF, CSH, etc.).

**Inputs:** Optional: population growth, urbanization rate, mortgage/GDP %.  
**Outputs:** Short narrative (e.g. high urbanization + low mortgage penetration → need for alternatives); link to HMF, CSH, MLF, partnerships.  
**Notes:** Lesson 3, Bah et al.; each solution has risks and constraints.

---

## 8. Lesson 4: Stock-Picking Analyses (Fundamental, Technical, Ratios)

### 8.1 Momentum Calculator

**Purpose:** Compute **momentum** (velocity of price change) as in technical analysis.

**Formula:** **Momentum = Current price − Price x periods ago**

**Inputs:** Current price; Price x periods ago; Number of periods (e.g. 10 days, 20 days).

**Outputs:** Momentum (in price units); optional short interpretation (positive = upward momentum over the period).

**Example:** Current 2.40 NGN, 10 days ago 2.30 NGN → 10-day momentum = 0.10 NGN.

**Notes:** Lesson 4, Champion Breweries example; period choice (10, 20, etc.) is user/configurable.

---

### 8.2 MACD-Style Moving Average Crossover (Buy/Sell Signal)

**Purpose:** Illustrate **MACD**-style logic: buy when shorter MA crosses above longer MA; sell when shorter MA crosses below longer MA.

**Inputs:** Two moving average periods (e.g. 12-day and 26-day); optional: series of recent prices or two MA values (short MA, long MA).

**Outputs:** Current relationship (e.g. 12-day MA vs 26-day MA); **Buy signal** if short > long; **Sell signal** if short < long; optional one-line interpretation.

**Notes:** Lesson 4; can be simplified to “enter two MA values” for teaching crossover logic without full price history.

---

### 8.3 P/E, PEG, P/B and Book Value per Share

**Purpose:** Compute **P/E**, **PEG**, and **P/B** from inputs; reinforce **book value per share** and Roy reading corrections.

**Formulas:**  
- **Book value per share** = Shareholder's funds (equity) / Number of shares  
- **P/E** = Market price per share / Earnings per share  
- **PEG** = P/E ratio ÷ Annual EPS growth (no “4” in formula)  
- **P/B** = Market price per share / Book value per share  

**Inputs:** Market price per share; Earnings per share (or total earnings and shares); Annual EPS growth (% or decimal) for PEG; Shareholder's funds (equity) and Number of shares for P/B and book value per share.

**Outputs:** P/E, PEG (if growth given), P/B, Book value per share; short reminder that a **low** P/E may make a stock look like a good buy.

**Notes:** Lesson 4; Roy corrections: low P/E = good buy; PEG = P/E ÷ growth; P/B = price / book value per share (not P/E).

---

## Summary Table (Quick Reference)

| #   | Calculator                         | Main inputs                          | Main outputs                    |
|-----|------------------------------------|--------------------------------------|---------------------------------|
| 1.1 | Balance sheet solver               | Any 2 of A, L, E                     | Third component                 |
| 1.2 | Personal balance sheet             | Asset items, Liability items         | Total A, L, Equity              |
| 2.1 | Bank equity                        | Cash, Securities, Loans, Reserves, Deposits, Borrowings | A, L, Equity        |
| 3.1 | Equity multiplier                  | Assets & Equity (or Liab & Equity)   | Equity multiplier (×)           |
| 3.2 | Leverage ratios                    | A, L, E                              | D/E, D/A                        |
| 4.1 | Borrower payoff (long call)        | House value, Mortgage balance        | Payoff / chart                  |
| 4.2 | Default / long put payoff          | House value, Mortgage balance        | Default threshold, payoff       |
| 4.3 | Combined options payoff            | Mortgage balance, house value range  | Borrower (and optional lender) payoff |
| 4.4 | FOM/DTM comparison (advanced)     | Model type, LTV, shocks              | Default prob / threshold        |
| 5.1 | Recourse vs non-recourse           | House value, mortgage, optional other assets | Lender/borrower outcomes  |
| 6.1 | Rent vs own                        | Rent, price, mortgage, taxes, horizon, etc. | Cost comparison, breakeven       |
| 6.2 | Developer financing                 | Project value, debt, equity, interest rate  | Capital structure, link to ROE   |
| 6.3 | ROE vs Debt/Assets                  | Net income, Assets, Interest rate           | ROE by leverage; optional chart  |
| 7.1 | REIT vs REOC (tax/distribution)     | Entity type, profit, payout, tax rate       | After-tax comparison             |
| 7.2 | REIT risk/pricing factors           | Region, rent control, employers, litigation | Checklist / factors               |
| 7.3 | Housing finance alternatives (context) | Demographics, mortgage/GDP               | Narrative / need for alternatives |
| 8.1 | Momentum                             | Current price, price x periods ago, period  | Momentum; optional interpretation  |
| 8.2 | MACD-style crossover (buy/sell)      | Two MA periods or short/long MA values      | Buy/sell signal; interpretation   |
| 8.3 | P/E, PEG, P/B, book value per share  | Price, EPS, growth, equity, shares          | P/E, PEG, P/B, book value per share |

---

*Document version: 1.3. Lesson 4 added: Momentum (8.1), MACD-style crossover (8.2), P/E/PEG/P/B and book value per share (8.3).*
