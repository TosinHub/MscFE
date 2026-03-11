# Module 7: Integrating Ethics with Financial Challenges – Calculator Requirements

**Module:** Integrating Ethics with Financial Challenges  
**Course:** Financial Markets  
**Scope:** Lesson 1 – Valuation in normal and stressed markets; Lesson 2 – Key concepts (credit risk, financing, volatility, correlation); Lesson 3 – Leverage, non-linearity, liquidity, regulation; Lesson 4 – Financial ethics  
**Status:** Requirements Documented – Calculators To Be Built

---

## Executive Summary

This module requires calculators for **bond valuation** (price/YTM, dollar duration, dollar convexity, first- and second-order price change), **stock valuation** (dividend yield, constant and constant-growth DDM), **option valuation** (theoretical call price from six inputs, historical volatility), and **ETF/portfolio** (expected return, covariance matrix). Also useful: **Gaussian event frequency** (e.g. 3-sigma) for teaching heavy tails. **Lesson 2** adds: **semi-deviation**, **price range**, **portfolio standard deviation (two-asset)**, **expected loss (credit)**, **Pearson/Spearman correlation**, **Z-score**, **parametric VaR**, and **short-selling financing / P&L**. **Lesson 3** adds: **Macaulay duration**, **leverage ratio**, **leveraged return on equity**, **mortgage affordability (40% rule)**, and **required income for rent (40× rule)**. **Lesson 4 (Financial Ethics)** is conceptual and case-based (insider trading, spoofing, plagiarism, hiding losses, fiduciary duty, reputation); it **does not introduce new calculator requirements**. None of these overlap with Module 6.

---

## 1. Bond Valuation (Lesson 1)

### 1.1 Bond Price / Yield-to-Maturity (YTM)

**Purpose:** Compute **bond price** given YTM, or **YTM** given bond price, using discounted cash flows.

**Formula:** \( P_t(r) = \sum_{i=1}^{N} \frac{CF_i}{(1+r)^{t_i - t}} \). Price and YTM determine each other.

**Inputs:**  
- **Face value (par);** **coupon rate** (annual); **coupon frequency** (e.g. annual, semi-annual); **maturity (years);** **current time** \( t \) (often 0).  
- **Either:** Yield-to-maturity \( r \) (decimal) **or** current market price (to solve for YTM).

**Outputs:**  
- **Bond price** \( P_t(r) \), or **YTM** \( r \), plus optional list of cash flows and times.

**Notes:** Day-count conventions can be neglected per lesson; use periods (e.g. semi-annual) for discounting. Example: 3% bond, 2-year maturity, 5 cash flows (semi-annual coupons + principal).

---

### 1.2 Dollar Duration of a Bond

**Purpose:** Compute **\$-duration** \( P'_t(r) = dP_t(r)/dr \) for interest rate risk.

**Formula:** \( P'_t(r) = -\sum_{i=1}^{N} \frac{CF_i \cdot (t_i - t)}{(1+r)^{t_i - t + 1}} \).

**Inputs:** List of cash flows \( CF_i \); times \( t_i \) (e.g. years from \( t \)); current time \( t \) (often 0); yield \( r \) (decimal).

**Outputs:** **Dollar duration** \( P'_t(r) \).

**Notes:** Calculations are “basic arithmetic” suitable for spreadsheets or code; derivations not tested, use of formula is.

---

### 1.3 Dollar Convexity of a Bond

**Purpose:** Compute **\$-convexity** \( P''_t(r) = d^2 P_t(r)/dr^2 \).

**Formula:** \( P''_t(r) = \sum_{i=1}^{N} \frac{(t_i - t)(t_i - t + 1) \cdot CF_i}{(1+r)^{t_i - t + 2}} \).

**Inputs:** Same as 1.2: \( CF_i \), \( t_i \), \( t \), \( r \).

**Outputs:** **Dollar convexity** \( P''_t(r) \).

---

### 1.4 Bond Price Change (First Order – Duration Only)

**Purpose:** Approximate **absolute** change in bond price for a small change in yield using **\$-duration** only.

**Formula:** absolute gain/loss \( \approx \text{\$-duration} \times dr \).

**Inputs:** **\$-duration** \( P'_t(r) \) (or compute via 1.2); **change in yield** \( dr \) (decimal, e.g. −0.001 for −0.1%).

**Outputs:** **Approximate absolute price change** (in currency).

**Example:** \$-duration = −810, \( dr = -0.1\% \) → absolute gain ≈ 0.81.

**Notes:** Essential for quizzes; “the last two formulae must be known” (absolute and relative).

---

### 1.5 Bond Price Change (Percentage – Modified Duration)

**Purpose:** Approximate **relative (percentage)** change in bond price using **modified duration (MD)**.

**Formula:** relative/percent gain/loss \( \approx -MD \times dr \).

**Inputs:** **Modified duration** \( MD \); **change in yield** \( dr \) (decimal).

**Outputs:** **Approximate percentage price change**.

**Example:** MD = 7.55, \( dr = -0.1\% \) → relative gain ≈ 0.755%.

---

### 1.6 Bond Price Change (Second Order – Duration + Convexity)

**Purpose:** More accurate **absolute** price change using both **\$-duration** and **\$-convexity**.

**Formula:** absolute gain/loss \( \approx \text{\$-duration} \times dr + \frac{1}{2}\,\text{\$-convexity} \times (dr)^2 \).

**Inputs:** **\$-duration**; **\$-convexity**; **change in yield** \( dr \) (decimal).

**Outputs:** **Approximate absolute price change** (second-order).

**Notes:** Better for larger \( dr \); convexity captures curvature of \( P_t(r) \) vs \( r \).

---

## 2. Stock Valuation (Lesson 1)

### 2.1 Dividend Yield

**Purpose:** Compute **dividend yield** (crucial for valuing a stock per lesson).

**Formula:** Dividend yield = (Annual dividend per share) / (Current stock price per share), as decimal or %.

**Inputs:** Current annual dividend per share; current stock price per share.

**Outputs:** Dividend yield (% or decimal).

---

### 2.2 Dividend Discount Model – Constant Dividend (Zero Growth)

**Purpose:** Value a stock with **constant** perpetual dividend.

**Formula:** \( V = D / r \), where \( D \) = constant annual dividend, \( r \) = required return (decimal).

**Inputs:** Constant annual dividend per share \( D \); required rate of return \( r \).

**Outputs:** **Intrinsic value** \( V \) per share.

---

### 2.3 Dividend Discount Model – Gordon Growth (Constant Growth)

**Purpose:** Value a stock with dividends growing at a **constant rate** \( g \).

**Formula:** \( V = D_1 / (r - g) \), where \( D_1 \) = next expected dividend, \( r \) = required return, \( g \) = constant growth rate (decimal).

**Inputs:** Next expected dividend \( D_1 \); required return \( r \); constant growth rate \( g \) (\( g < r \)).

**Outputs:** **Intrinsic value** \( V \) per share.

**Notes:** Lesson models dividends as constant, constant growth, or increasing growth; these two DDM variants are the main calculator candidates.

---

## 3. Option Valuation (Lesson 1)

### 3.1 Call Option Price (Six Inputs)

**Purpose:** Compute **theoretical price** of a European call option (e.g. Black–Scholes–Merton style).

**Inputs:**  
1. Stock price  
2. Strike price  
3. Time to expiration (years)  
4. Risk-free rate (decimal)  
5. Dividend yield (decimal)  
6. **Volatility** (annualized, decimal)

**Outputs:** **Call option price**.

**Notes:** Volatility is the hardest input to observe; lesson emphasizes that underestimating it underprices options and is costly when selling/hedging.

---

### 3.2 Historical Volatility (Standard Deviation of Returns)

**Purpose:** Compute **annualized volatility** from historical prices/returns for use as an input to option pricing.

**Inputs:** Series of historical **prices** or **returns** for one asset; **period** (e.g. daily, weekly); **periods per year** for annualization (e.g. 252 trading days).

**Outputs:** **Annualized standard deviation of returns** (volatility, decimal or %).

**Notes:** Lesson suggests e.g. standard deviation of returns over last 30 days; time-series or proprietary models are alternatives.

---

## 4. ETF / Portfolio (Lesson 1)

### 4.1 Portfolio Expected Return (Weighted Average)

**Purpose:** **Portfolio return** = weighted average of constituent returns (return is linear).

**Inputs:** For each security: **weight** (decimal or %); **expected return** (decimal or %).

**Outputs:** **Portfolio expected return** (% or decimal).

**Notes:** ETF/portfolio return estimation per lesson.

---

### 4.2 Covariance Matrix (Historical Returns)

**Purpose:** Compute **covariance matrix** of returns for a set of assets; used to estimate portfolio/ETF **volatility** and diversification.

**Inputs:** **Historical return series** for two or more assets over a **common period** (same length and frequency).

**Outputs:** **Covariance matrix** (e.g. \( N \times N \) for \( N \) assets).

**Notes:** Under stress, variances and correlations can change (higher volatilities, higher correlations). Optional: allow user to perturb variances/correlations to illustrate stress.

---

## 5. Risk and Stress (Lesson 1)

### 5.1 Gaussian Event Frequency (e.g. 3-Sigma)

**Purpose:** Illustrate how often **extreme events** (e.g. outside ±3σ) occur under **Gaussian** assumptions vs real-world heavy tails.

**Inputs:** **Trading days per year** (e.g. 250); **number of standard deviations** (e.g. 3 for 3-sigma).

**Outputs:**  
- **Probability outside ±kσ** (e.g. 0.3% for 3σ);  
- **Expected events per year**;  
- **Expected years per event** (e.g. ~3 events every 4 years for 3σ with 250 days).

**Notes:** Lesson states that in practice, extreme events occur more often than Gaussian implies (heavy tails, kurtosis).

---

## 6. Volatility and Risk Metrics (Lesson 2)

### 6.1 Semi-Deviation (Target / Downside)

**Purpose:** Measure **downside volatility**—dispersion of returns **below a target return** \( B \) (sample target semi-deviation).

**Formula:** \( s_B = \sqrt{\frac{\sum_{r_i \leq B} (r_i - B)^2}{N - 1}} \), where the sum is over returns \( r_i \leq B \) and \( N \) = **total** sample size.

**Inputs:** List of **returns** \( r_i \) (e.g. decimals or %); **target return** \( B \) (threshold).

**Outputs:** **Semi-deviation** \( s_B \) (same units as returns). Optional: count of observations used (\( r_i \leq B \)).

**Example:** Fund MNO 10-year returns; \( B = 2\% \); only −2.0% and 0.0% ≤ B → \( s_B \approx 1.49\% \).

**Notes:** Use sample divisor \( N-1 \) (total number of observations). If fewer than two returns are ≤ B, result may be undefined or handled as “insufficient data.”

---

### 6.2 Price Range

**Purpose:** Volatility-related measure from **prices**: range = high − low.

**Formula:** Price range = \( \max(\text{prices}) - \min(\text{prices}) \).

**Inputs:** List of **prices** (e.g. daily high/low or period high/low).

**Outputs:** **Price range** (in price units). Optional: min and max.

**Notes:** Lesson 2 notes that using **prices** one can compute price range; using **returns** one computes variances.

---

### 6.3 Z-Score

**Purpose:** Characterize how many standard deviations a value is from the mean (risk/volatility context).

**Formula:** \( z = (x - \mu) / \sigma \).

**Inputs:** **Data point** \( x \); **mean** \( \mu \); **standard deviation** \( \sigma \).

**Outputs:** **Z-score** \( z \).

**Notes:** Used with distributional assumptions (e.g. Gaussian) for risk metrics; Lesson 2 Section 5.1.

---

### 6.4 Parametric Value-at-Risk (VaR)

**Purpose:** Report the loss level that is **not exceeded** with a given confidence (e.g. 99%) under a **parametric** (e.g. normal) assumption.

**Inputs:** **Confidence level** (e.g. 0.99); **mean return** (e.g. daily); **standard deviation of returns**; optional **horizon** (e.g. 1 day). Portfolio or position value for converting to currency VaR.

**Outputs:** **VaR** (e.g. “losses do not exceed X with 99% confidence”), in return units or currency.

**Notes:** Parametric VaR assumes a distribution (e.g. normal); percentile from inverse CDF. Historical and Monte Carlo VaR are alternatives not necessarily in scope for this calculator.

---

## 7. Correlation and Portfolio Risk (Lesson 2)

### 7.1 Pearson Correlation

**Purpose:** **Linear association** between two variables (e.g. two return series).

**Inputs:** Two series of the same length (e.g. returns for asset A and B).

**Outputs:** **Pearson correlation coefficient** \( \rho \in [-1, 1] \) (unitless).

**Notes:** Lesson 2 Section 6.3; symmetric; does not capture non-linear (e.g. convex) relationships fully.

---

### 7.2 Spearman Rank Correlation

**Purpose:** **Monotonic (rank) association** between two variables; robust to non-linearity in levels.

**Inputs:** Two series of the same length (e.g. returns or prices).

**Outputs:** **Spearman rank correlation** (ranks of X and Y, then Pearson on ranks). Bounded [−1, 1].

**Notes:** For bond price vs yield (convex), Spearman can be −1 while Pearson ≠ −1; Lesson 2 Section 6.3.

---

### 7.3 Portfolio Standard Deviation (Two-Asset)

**Purpose:** Show how **correlation** affects **portfolio volatility** (diversification); explicit two-asset formula.

**Formula:** \( \sigma_p = \sqrt{w_1^2 \sigma_1^2 + w_2^2 \sigma_2^2 + 2 w_1 w_2 \sigma_1 \sigma_2 \rho} \).

**Inputs:** **Weight** of asset 1 \( w_1 \); **weight** of asset 2 \( w_2 \) (e.g. \( w_2 = 1 - w_1 \)); **standard deviation** of asset 1 \( \sigma_1 \); **standard deviation** of asset 2 \( \sigma_2 \); **correlation** \( \rho \) between the two.

**Outputs:** **Portfolio standard deviation** \( \sigma_p \). Optional: same for a range of \( \rho \) to show diversification benefit as \( \rho \) decreases.

**Notes:** Lesson 2 Section 6.8; equally weighted example with \( \sigma_1 = 3 \), \( \sigma_2 = 8 \); at \( \rho = 1 \), \( \sigma_p \) = weighted average; at \( \rho = -1 \), \( \sigma_p \) lower.

---

## 8. Credit Risk (Lesson 2)

### 8.1 Expected Loss (EL)

**Purpose:** **Expected loss** from credit exposure: EL = PD × LGD × EAD.

**Formula:** \( EL = PD \times LGD \times EAD \). LGD is often expressed as (1 − recovery rate); EAD can be notional or exposure measure.

**Inputs:** **Probability of default** \( PD \) (decimal); **Loss given default** \( LGD \) (decimal, e.g. 0.45 for 45%); **Exposure at default** \( EAD \) (currency or notional).

**Outputs:** **Expected loss** \( EL \) (currency if EAD in currency).

**Notes:** Lesson 2 Sections 2.3 and 6.9; PD and LGD are positively correlated in practice, which can lead to understatement of EL if both are misestimated.

---

## 9. Financing and Short Selling (Lesson 2)

### 9.1 Short-Selling Financing Cost and P&L

**Purpose:** **Cost of borrowing** shares (financing fee) and **net P&L** from a short sale after financing and dividends.

**Inputs:** **Short price** (sale price); **cover price** (buy-back price); **number of shares**; **annual financing fee rate** (e.g. 20 bps = 0.002); **holding period** (e.g. days or years); **dividends paid** by borrower to lender (if any).

**Outputs:** **Gross P&L** from price difference (short − cover) × shares; **financing cost** (fee + dividends); **Net P&L** (gross P&L − financing cost). Optional: **breakeven cover price** for net P&L = 0.

**Notes:** Lesson 2 Sections 1.1, 3.1; lender earns financing fee; borrower also pays dividends to lender. Black–Scholes assumes zero financing cost; real-world pricing (e.g. hard-to-borrow) incorporates it.

---

## 10. Lesson 3: Leverage, Liquidity, and Solvency Rules

### 10.1 Macaulay Duration

**Purpose:** Compute **Macaulay duration** (weighted average time to receive cash flows) for a bond; supports “duration as a lever” and equivalence to a zero-coupon bond of same duration.

**Formula (semi-annual coupons, \( t = 0 \)):** \( \text{MacD} = \sum_{i=1}^{N} \frac{CF_i / (1+r/2)^{t_i} \cdot t_i}{P(r)} \) or equivalently \( \text{MacD} = \sum_{i=1}^{N} t_i\,w_i \) with \( w_i = \frac{CF_i}{P(r)\,(1+r/2)^{t_i}} \). Relation: \( \text{MacD} = (1+r) \times MD \) for annual coupons.

**Inputs:** Cash flows \( CF_i \); times \( t_i \) (e.g. semi-annual periods); yield \( r \) (annual decimal); bond price \( P(r) \) (or compute from cash flows).

**Outputs:** **Macaulay duration** (in periods or years). Optional: weights \( w_i \); reminder that MacD ≤ maturity, = maturity only for zero-coupon.

**Notes:** Lesson 3; larger coupon → shorter duration; longer maturity → longer duration; formulae assume parallel yield-curve shifts.

---

### 10.2 Leverage Ratio

**Purpose:** **Leverage ratio** = total investment (or assets) / equity (capital invested).

**Formula:** Leverage ratio = Total investment / Equity. E.g. $100 invested with $50 equity → 2-to-1; $100 with $5 equity → 20-to-1.

**Inputs:** **Total investment** (or notional); **equity** (capital owned, not borrowed).

**Outputs:** **Leverage ratio** (e.g. 2, 20). Optional: “X-to-1” label.

**Notes:** Lesson 3 Sections 2.1–2.3; real estate 5-to-1, futures/hedge fund 20-to-1 examples.

---

### 10.3 Leveraged Return on Equity

**Purpose:** **Return on equity** when part of the investment is **financed**; shows how leverage amplifies both gains and losses.

**Formula:** Total P&L = (Return on total investment) × Total investment. Return on equity = Total P&L / Equity. With **interest on borrowed funds**: Total P&L = (Return × Total investment) − Interest; Return on equity = (Total P&L) / Equity.

**Inputs:** **Equity** (capital); **Borrowed amount** (optional 0); **Total investment** (equity + borrowed); **Return on total investment** (decimal or %, e.g. 10% = 0.10); **Interest cost** on borrowed amount (optional, decimal or currency).

**Outputs:** **Total P&L**; **Return on equity** (% or decimal). Optional: same for a **negative** return to show loss amplification.

**Example:** $50 equity, $50 borrowed, $100 invested, 10% return, 0% interest → $10 gain → 20% return on equity. 20-to-1: $5 equity, $95 borrowed, 10% return → $10 gain → 200% return on equity; −10% → −200% (wipeout).

**Notes:** Lesson 3 Sections 2.1–2.5; risk management and volatility amplification.

---

### 10.4 Mortgage Affordability (40% Rule)

**Purpose:** Maximum **monthly mortgage payment** (or annual) allowed under a **40% of income** rule used by some lenders.

**Formula:** Max mortgage payment (e.g. monthly) = Income (monthly) × 0.40. Alternatively, given **annual** income: max annual payment = Annual income × 0.40; max monthly = (Annual income × 0.40) / 12.

**Inputs:** **Monthly income** (or **annual income**); rule **percentage** (default 40% = 0.40).

**Outputs:** **Maximum mortgage payment** (monthly and/or annual) consistent with the rule.

**Notes:** Lesson 3 Section 5.1; “no more than 40% of income toward the mortgage”; more lenient markets may use lower percentages.

---

### 10.5 Required Annual Income for Rent (40× Rule)

**Purpose:** **Minimum annual gross income** some landlords require: e.g. **annual income ≥ 40 × monthly rent**.

**Formula:** Required annual income = 40 × Monthly rent. (Or general: Required annual income = multiplier × Monthly rent, with multiplier e.g. 40.)

**Inputs:** **Monthly rent**; **multiplier** (default 40).

**Outputs:** **Required annual income** (same currency as rent).

**Notes:** Lesson 3 Section 5.1; “annual gross income that is 40 times the monthly rent”; lenient markets may use lower multipliers.

---

## Summary Table (Quick Reference)

| #   | Calculator                              | Main inputs                                       | Main outputs                    |
|-----|----------------------------------------|---------------------------------------------------|---------------------------------|
| 1.1 | Bond price / YTM                        | Face, coupon, frequency, maturity, \( t \); \( r \) or price | Bond price or YTM               |
| 1.2 | Dollar duration                        | \( CF_i \), \( t_i \), \( t \), \( r \)           | \$-duration                     |
| 1.3 | Dollar convexity                       | \( CF_i \), \( t_i \), \( t \), \( r \)           | \$-convexity                    |
| 1.4 | Bond price change (absolute, duration) | \$-duration, \( dr \)                             | Absolute price change           |
| 1.5 | Bond price change (%, modified duration)| MD, \( dr \)                                      | Percentage price change         |
| 1.6 | Bond price change (duration + convexity)| \$-duration, \$-convexity, \( dr \)               | Absolute price change (2nd order)|
| 2.1 | Dividend yield                         | Dividend per share, price per share               | Dividend yield                  |
| 2.2 | DDM constant dividend                  | \( D \), \( r \)                                  | Intrinsic value \( V \)         |
| 2.3 | DDM Gordon growth                     | \( D_1 \), \( r \), \( g \)                       | Intrinsic value \( V \)        |
| 3.1 | Call option price                      | S, K, T, r, q, σ                                  | Call price                      |
| 3.2 | Historical volatility                 | Price or return series, period, annualization     | Annualized volatility          |
| 4.1 | Portfolio expected return              | Weights, expected returns                         | Portfolio return                |
| 4.2 | Covariance matrix                     | Historical returns (common period)                | \( N \times N \) covariance     |
| 5.1 | Gaussian event frequency               | Trading days/year, k (e.g. 3)                     | P(outside ±kσ), events/year     |
| 6.1 | Semi-deviation (target)                | Returns, target return B                          | Semi-deviation \( s_B \)         |
| 6.2 | Price range                            | List of prices                                    | Max − min                        |
| 6.3 | Z-score                                | \( x \), mean, std dev                            | Z-score                          |
| 6.4 | Parametric VaR                         | Confidence, mean return, std, optional value      | VaR (return or currency)        |
| 7.1 | Pearson correlation                    | Two series (same length)                          | Correlation [−1, 1]              |
| 7.2 | Spearman rank correlation              | Two series (same length)                          | Rank correlation [−1, 1]         |
| 7.3 | Portfolio std dev (two-asset)          | \( w_1 \), \( w_2 \), \( \sigma_1 \), \( \sigma_2 \), \( \rho \) | \( \sigma_p \)                    |
| 8.1 | Expected loss (credit)                 | PD, LGD, EAD                                      | EL                               |
| 9.1 | Short-selling financing / P&L          | Short price, cover price, shares, fee rate, period, dividends | Gross P&L, financing cost, net P&L |
| 10.1 | Macaulay duration                     | \( CF_i \), \( t_i \), \( r \), \( P(r) \)                    | MacD (periods or years)            |
| 10.2 | Leverage ratio                        | Total investment, equity                                       | Leverage ratio (e.g. X-to-1)        |
| 10.3 | Leveraged return on equity            | Equity, borrowed, return on total investment, optional interest | Total P&L, return on equity %       |
| 10.4 | Mortgage affordability (40% rule)   | Income (monthly or annual), % (default 40)                     | Max mortgage payment               |
| 10.5 | Required income for rent (40× rule)  | Monthly rent, multiplier (default 40)                          | Required annual income             |

---

*Document version: 1.2. Lesson 3 added: Macaulay duration (10.1), leverage ratio (10.2), leveraged return on equity (10.3), mortgage affordability 40% (10.4), required income for rent 40× (10.5). Lesson 4 (Financial Ethics): no new calculators—ethics and case studies only.*
