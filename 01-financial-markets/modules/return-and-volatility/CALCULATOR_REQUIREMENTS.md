# Module 2: Calculator Requirements Documentation

**Module:** Return and Volatility  
**Course:** Financial Markets  
**Status:** Requirements Documented - Calculators To Be Built After Module Completion

---

## Executive Summary

This module requires calculators for five main categories:

1. **Stock Valuation Calculators** - Advanced dividend discount models (Multi-stage DDM, H-Model)
2. **Return Calculators** - Calculate various types of returns (arithmetic, logarithmic, cumulative, annualized)
3. **Volatility Calculators** - Measure price volatility (range, standard deviation, variance)
4. **Risk-Adjusted Metrics** - Evaluate risk-adjusted performance (Coefficient of Variation, Sharpe Ratio)
5. **Distribution Analysis Calculators** - Statistical properties of returns (Skewness, Kurtosis, Distribution Summary)

**Implementation Strategy:** Multiple comprehensive calculators with tabs (similar to Interest Calculator structure)

---

## Implementation Strategy

### Recommended Approach: Multiple Comprehensive Calculators

**Calculator 1: Stock Valuation Calculator**
- **Tab 1: Gordon Growth Model** (already built)
- **Tab 2: Multi-Stage DDM**
- **Tab 3: H-Model**

**Calculator 2: Return and Volatility Calculator**
- **Tab 1: Returns** (Arithmetic, Log, Cumulative, Annualization, Holding Period, Net Return)
- **Tab 2: Volatility** (Price Range, Standard Deviation, Variance)
- **Tab 3: Risk-Adjusted Metrics** (Coefficient of Variation, Sharpe Ratio)

**Calculator 3: Distribution Analysis Calculator**
- **Tab 1: Skewness**
- **Tab 2: Kurtosis & Excess Kurtosis**
- **Tab 3: Summary Statistics**
- **Tab 4: Normal Distribution Properties**

**Pros:**
- Logical grouping by lesson/concept
- Manageable component sizes
- Consistent UI patterns
- Easy to navigate
- Similar to existing Interest Calculator pattern

**Cons:**
- Multiple calculator components to maintain
- Some overlap in functionality (e.g., mean/std dev in multiple calculators)

**Alternative:** Single mega-calculator (not recommended due to complexity and poor UX)

---

## Detailed Calculator Requirements

### 1. Stock Valuation Calculators (Lesson 1)

#### 1.1 Multi-Stage Dividend Discount Model Calculator

**Purpose:** Calculate stock fair value using a two-stage growth model (fast growth period followed by stable growth).

**Formula:**
```
P = [D₁ × (1 - ((1+g₁)/(1+r))ⁿ)] / (r - g₁) + [D₁ × (1+g₁)ⁿ × (1+g₂)] / [(r - g₂) × (1+r)ⁿ]
```

Where:
- `D₁` = Next period's dividend
- `g₁` = Growth rate during fast growth period
- `g₂` = Growth rate during stable period (forever)
- `r` = Required return (cost of equity)
- `n` = Number of years in fast growth period

**Variables to Solve For:**
- ✅ Stock price (P) - Primary calculation
- ✅ Next dividend (D₁) - Given price and other variables
- ✅ Growth rate (g₁ or g₂) - Given price and other variables
- ✅ Required return (r) - Given price and other variables
- ✅ Number of periods (n) - Given price and other variables

**Inputs:**
- Last paid dividend (D₀) OR Next dividend (D₁)
- Fast growth rate (g₁)
- Number of years in fast growth (n)
- Stable growth rate (g₂)
- Required return (r)
- Current stock price (optional, for comparison)

**Outputs:**
- Fair value of stock
- Present value of fast growth dividends
- Terminal value at end of fast growth
- Present value of terminal value
- Over/undervaluation analysis

**Example from Lesson:**
- D₀ = $1.5, g₁ = 9% for 5 years, g₂ = 4% forever, r = 7%
- Fair value ≈ $62

**Calculator Feature:**
- Step-by-step breakdown showing PV of each stage
- Comparison with current market price
- Sensitivity analysis (what-if scenarios)

---

#### 1.2 H-Model Calculator (Linearly Declining Growth)

**Purpose:** Calculate stock fair value when growth rate declines linearly from high to stable rate.

**Formula:**
```
P = [D₀ × (1 + g₂)] / (r - g₂) + [D₀ × H × (g₁ - g₂)] / (r - g₂)
```

Where:
- `D₀` = Current dividend
- `g₁` = Initial high growth rate
- `g₂` = Final stable growth rate
- `H` = Number of years for linear transition
- `r` = Required return

**Variables to Solve For:**
- ✅ Stock price (P) - Primary calculation
- ✅ Current dividend (D₀) - Given price and other variables
- ✅ Growth rates (g₁, g₂) - Given price and other variables
- ✅ Transition period (H) - Given price and other variables
- ✅ Required return (r) - Given price and other variables

**Inputs:**
- Current dividend (D₀)
- Initial growth rate (g₁)
- Final stable growth rate (g₂)
- Transition years (H)
- Required return (r)
- Current stock price (optional, for comparison)

**Outputs:**
- Fair value of stock
- Base value (stable growth component)
- Transition value (declining growth component)
- Over/undervaluation analysis

**Example from Lesson:**
- D₀ = $1.85, r = 9.5%, g₁ = 7%, g₂ = 3%, H = 10
- Fair value = $40.70

**Calculator Feature:**
- Visual representation of growth decline
- Comparison with multi-stage DDM
- Sensitivity analysis

---

### 2. Return Calculators

#### 1.1 Arithmetic Return Calculator

**Purpose:** Calculate arithmetic (percent) returns from stock price changes.

**Formulas:**
- **Basic Return (without dividend):** `r_{t₁,t₂} = (S_{t₂} - S_{t₁}) / S_{t₁} = (S_{t₂} / S_{t₁}) - 1`
- **Total Return (with dividend):** `r_{t₁,t₂} = (S_{t₂} + D_u - S_{t₁}) / S_{t₁}`
- **Dollar Total Return:** `Dollar Return = S_{t₂} + D_u - S_{t₁}`

**Variables to Solve For:**
- ✅ `r` (arithmetic return) - Primary calculation
- ✅ `S_{t₁}` (initial price) - Given `S_{t₂}` and `r`
- ✅ `S_{t₂}` (final price) - Given `S_{t₁}` and `r`
- ✅ `D_u` (dividend) - Given total return and prices

**Inputs:**
- Initial stock price (S_{t₁})
- Final stock price (S_{t₂})
- Dividend amount (D_u) - Optional
- Return (r) - Only if solving for price

**Outputs:**
- Arithmetic return (as percentage)
- Dollar total return (when dividend provided)
- Component breakdown (capital gain, dividend yield)

**Example from Lesson:**
- Buy at $125, sell at $153 → 22.40% return
- Buy at $100, dividend $7, sell at $115 → 22% total return

**Calculator Feature:** Toggle between basic return and total return (with dividend)

---

#### 1.2 Logarithmic Return Calculator

**Purpose:** Calculate logarithmic (continuously compounded) returns.

**Formulas:**
- **Basic Log Return:** `r̃_{t₁,t₂} = ln(S_{t₂} / S_{t₁})`
- **Log Return with Dividend:** `r̃_{t₁,t₂} = ln((S_{t₂} + D_u) / S_{t₁})`

**Variables to Solve For:**
- ✅ `r̃` (logarithmic return) - Primary calculation
- ✅ `S_{t₁}` (initial price) - Given `S_{t₂}` and `r̃`
- ✅ `S_{t₂}` (final price) - Given `S_{t₁}` and `r̃`
- ✅ `D_u` (dividend) - Given log return and prices

**Inputs:**
- Initial stock price (S_{t₁})
- Final stock price (S_{t₂})
- Dividend amount (D_u) - Optional

**Outputs:**
- Logarithmic return (as percentage)
- Comparison with arithmetic return

**Example from Lesson:**
- Buy at $125, sell at $153 → Arithmetic: 22.40%, Log: 20.21%

**Calculator Feature:** Side-by-side comparison with arithmetic return

---

#### 1.3 Cumulative Return Calculator

**Purpose:** Calculate cumulative returns over multiple periods with two methods.

**Formulas:**

**A. With Compounding (Reinvestment):**
```
r_{0,tₙ} = Π_{i=1}^{n} (1 + r_i) - 1
```
Or equivalently:
```
1 + r_{0,tₙ} = Π_{i=1}^{n} (1 + r_i)
```

**B. With Rebalancing (No Compounding):**
```
R_{0,tₙ} = Σ_{i=1}^{n} r_i
```

**Key Relationship for Log Returns:**
```
r̃_{0,tₙ} = Σ_{i=1}^{n} r̃_{t_{i-1},t_i} = ln(S_{tₙ} / S₀)
```

**Variables to Solve For:**
- ✅ Cumulative return (with compounding) - From series of returns
- ✅ Cumulative return (with rebalancing) - From series of returns
- ✅ Individual period return (r_i) - Given cumulative and other periods
- ✅ Number of periods (n) - Given cumulative return and pattern

**Inputs:**
- Series of period returns (r₁, r₂, ..., rₙ) - Array input
- Initial investment (S₀) - Optional, for context
- Method selection: Compounding vs. Rebalancing

**Outputs:**
- Cumulative return (compounding)
- Cumulative return (rebalancing)
- Side-by-side comparison
- Visual breakdown showing compounding effect

**Example Scenarios:**
- 3 periods: r₁ = 5%, r₂ = 3%, r₃ = 7%
  - Compounding: (1.05 × 1.03 × 1.07) - 1 = 15.95%
  - Rebalancing: 5% + 3% + 7% = 15%

**Calculator Feature:** 
- Toggle between compounding and rebalancing
- Visual chart showing growth over periods

---

#### 1.4 Annualization Calculator

**Purpose:** Convert returns from any time period to annualized returns.

**Formulas:**

**Simple Annualization:**
```
Annualized Return = r × (N / T)
```
Where:
- `r` = return over period T
- `N` = number of periods T in one year
- `T` = time period (months, days, etc.)

**Compounded Annualization:**
```
Annualized Return = (1 + r)^{N/T} - 1
```

**De-annualization (Reverse):**
```
Actual Return = (1 + Annualized Return)^{T/N} - 1
```

**Variables to Solve For:**
- ✅ Annualized return - From partial period return
- ✅ Actual return - From annualized return (de-annualization)
- ✅ Period length (T) - Given annualized return and actual return

**Inputs:**
- Return value
- Time period (months, days, quarters, etc.)
- Period count (e.g., 2 months, 6 days)
- Annualization method: Simple vs. Compounded

**Outputs:**
- Annualized return (as percentage)
- Actual return (if de-annualizing)
- Explanation of method used

**Example from Lesson:**
- 6-month return of 10% → Annualized: 20% (simple: 10% × 2)
- 2-month return of 4% → Annualized: 26.53% (compounded)

**Calculator Feature:**
- Bidirectional: Annualize or De-annualize
- Method selection: Simple vs. Compounded
- Time period converter (months → days, etc.)

---

#### 1.5 Holding Period Return Calculator

**Purpose:** Calculate simple holding period return without annualization.

**Formula:**
```
Holding Period Return = (Sale Price + Dividends - Purchase Price) / Purchase Price
```

**Variables to Solve For:**
- ✅ Holding period return - Primary calculation
- ✅ Sale price - Given purchase price and return
- ✅ Purchase price - Given sale price and return

**Inputs:**
- Purchase price
- Sale price
- Dividends received (optional)
- Time period (for display only, not used in calculation)

**Outputs:**
- Holding period return (as percentage)
- Dollar gain/loss
- Note: Not annualized (pure profit/loss measure)

**Example from Lesson:**
- Investment: $100,000 → Sale: $170,000 → Return: 70%
- Note: Duration not specified (could be days or years)

**Calculator Feature:** 
- Simple return calculation
- Clear distinction from annualized returns
- Time period shown for reference only

---

#### 1.6 Net Return Calculator (Including Costs)

**Purpose:** Calculate net return including commissions and fees.

**Formula:**
```
Net Return = (Money Earned - Money Invested) / Money Invested
```

Where:
- Money Earned = Sale Price + Dividends
- Money Invested = Purchase Price + Commissions + Fees

**Variables to Solve For:**
- ✅ Net return - Primary calculation
- ✅ Purchase price - Given net return and other costs
- ✅ Sale price - Given net return and costs

**Inputs:**
- Purchase price
- Commission to buy (optional)
- Sale price
- Dividends received (optional)
- Commission to sell (optional)
- Other fees (optional)

**Outputs:**
- Net return (as percentage)
- Gross return (without costs)
- Total costs breakdown
- Impact of costs on return

**Example from Lesson:**
- Buy: $100 + $2 commission = $102 invested
- Sale: $115, Dividend: $7 = $122 received
- Net Return: (122 - 102) / 102 = 19.6%

**Calculator Feature:**
- Detailed cost breakdown
- Comparison: Gross vs. Net return
- Impact visualization

---

### 3. Volatility Calculators

#### 2.1 Price Range Calculator

**Purpose:** Calculate daily price range as a volatility measure.

**Formula:**
```
Daily Price Range = Daily High Price - Daily Low Price
```

**Variables to Solve For:**
- ✅ Price range - Primary calculation
- ✅ High price - Given range and low price
- ✅ Low price - Given range and high price

**Inputs:**
- Daily high price
- Daily low price
- Price range (only if solving for high/low)

**Outputs:**
- Price range (in price units, e.g., dollars)
- Percentage range (relative to mid-price)
- Volatility indicator (high/low)

**Example from Lesson:**
- Friday: High $105, Low $99 → Range = $6
- Monday: High $106, Low $104 → Range = $2
- Conclusion: Friday was more volatile

**Calculator Feature:**
- Simple high-low difference
- Optional: Compare multiple days side-by-side
- Percentage range for relative comparison

---

#### 2.2 Standard Deviation Calculator

**Purpose:** Calculate standard deviation from a series of returns.

**Formula:**
```
σ = √[Σ(r_i - r̄)² / (n - 1)]
```

Where:
- `σ` = standard deviation
- `r_i` = individual return
- `r̄` = mean return
- `n` = number of observations

**Key Relationship:**
```
Variance = σ²
Standard Deviation = √Variance
```

**Variables to Solve For:**
- ✅ Standard deviation - From return series
- ✅ Variance - From return series (then convert to σ)
- ✅ Individual return (r_i) - Given mean, σ, and other returns

**Inputs:**
- Series of returns (array) - Required
- Mean return (optional, will calculate)
- Standard deviation (only if solving for returns)

**Outputs:**
- Standard deviation (in return units, e.g., percentage)
- Variance
- Mean return
- Number of observations

**Example Interpretation from Lesson:**
- Mean: 0.2%, Std Dev: 0.5%
- 68% of returns fall between -0.3% and 0.7%

**Calculator Feature:**
- Return series input (comma-separated or array)
- Statistical summary (mean, std dev, min, max)
- Normal distribution interpretation (if applicable)

---

#### 2.3 Variance Calculator

**Purpose:** Calculate variance from returns or from standard deviation.

**Formulas:**
```
Variance = σ² (from standard deviation)
Variance = Σ(r_i - r̄)² / (n - 1) (from returns directly)
```

**Key Points:**
- Variance = (Standard Deviation)²
- Units are in squared return units (e.g., %²)
- Do NOT confuse with standard deviation

**Variables to Solve For:**
- ✅ Variance - From return series or std dev
- ✅ Standard deviation - From variance (√variance)
- ✅ Individual return (r_i) - Given mean, variance, and other returns

**Inputs:**
- Return series (array) - OR
- Standard deviation - OR
- Both (for verification)

**Outputs:**
- Variance (in squared units)
- Standard deviation (converted)
- Mean return (if calculated from series)

**Example from Lesson:**
- 20% standard deviation → 4% variance (0.20² = 0.04)

**Calculator Feature:**
- Bidirectional: Variance ↔ Standard Deviation
- Input flexibility: Returns OR std dev
- Clear unit labeling (% vs. %²)

---

### 4. Risk-Adjusted Metrics Calculators

#### 3.1 Coefficient of Variation Calculator

**Purpose:** Measure volatility per unit of return.

**Formula:**
```
Coefficient of Variation = Volatility / Return
```

Where:
- Volatility = Standard deviation
- Return = Mean return

**Interpretation:**
- Lower CV = Better (less volatility per unit return)
- Higher CV = Worse (more volatility per unit return)

**Variables to Solve For:**
- ✅ Coefficient of Variation - Primary calculation
- ✅ Return - Given CV and volatility
- ✅ Volatility - Given CV and return

**Inputs:**
- Return (mean return)
- Volatility (standard deviation)
- Coefficient of Variation (only if solving for return/volatility)

**Outputs:**
- Coefficient of Variation (as ratio or percentage)
- Interpretation (preferred vs. less preferred)
- Comparison guidance

**Example from Lesson:**
- Stock A: 50% volatility per unit return
- Stock B: 25% volatility per unit return
- Stock B is preferable (lower CV)

**Calculator Feature:**
- Simple ratio calculation
- Comparison mode (two investments side-by-side)
- Interpretation guide

---

#### 3.2 Sharpe Ratio Calculator

**Purpose:** Measure return per unit of volatility (risk-adjusted return).

**Formula:**
```
Sharpe Ratio = (Return - Risk-Free Rate) / Volatility
```

Where:
- Market Premium = Return - Risk-Free Rate
- Volatility = Standard deviation

**Alternative Form:**
```
Sharpe Ratio = Market Premium / Volatility
```

**Interpretation:**
- Higher Sharpe Ratio = Better (more return per unit risk)
- Lower Sharpe Ratio = Worse (less return per unit risk)

**Variables to Solve For:**
- ✅ Sharpe Ratio - Primary calculation
- ✅ Return - Given Sharpe Ratio, risk-free rate, and volatility
- ✅ Risk-Free Rate - Given Sharpe Ratio, return, and volatility
- ✅ Volatility - Given Sharpe Ratio, return, and risk-free rate
- ✅ Market Premium - Return - Risk-Free Rate

**Inputs:**
- Stock Return (or Market Premium directly)
- Risk-Free Rate (if using return)
- Volatility (standard deviation)
- Sharpe Ratio (only if solving for other variables)

**Outputs:**
- Sharpe Ratio (as decimal and/or percentage)
- Market Premium (calculated)
- Interpretation (preferred vs. less preferred)
- Comparison guidance

**Example from Lesson:**
- Stock C: Market Premium 7%, Volatility 10% → Sharpe Ratio = 0.70
- Stock D: Market Premium 8%, Volatility 12% → Sharpe Ratio = 0.67
- Stock C is preferable (higher Sharpe Ratio)

**Calculator Feature:**
- Full Sharpe Ratio calculation
- Market Premium calculation
- Comparison mode (multiple investments)
- Risk-free rate input flexibility

---

### 5. Distribution Analysis Calculators (Lesson 4)

#### 5.1 Skewness Calculator

**Purpose:** Calculate and interpret skewness of a return distribution to assess asymmetry and risk.

**Formulas:**

**Pearson's First Skewness Coefficient:**
```
Skewness = 3 × (Mean - Median) / Standard Deviation
```

**Sample Skewness:**
```
Skewness = [1/n × Σ(x_i - x̄)³] / [1/(n-1) × Σ(x_i - x̄)²]^(3/2)
```

**Variables to Solve For:**
- ✅ Skewness - Primary calculation
- ✅ Mean - Given skewness, median, std dev
- ✅ Median - Given skewness, mean, std dev
- ✅ Standard deviation - Given skewness, mean, median

**Inputs:**
- Series of returns (array) - For sample skewness OR
- Mean, median, and standard deviation - For Pearson's coefficient

**Outputs:**
- Skewness value
- Interpretation:
  - Skewness > 0: Positively skewed (right tail) - More extreme positive returns
  - Skewness = 0: Symmetric - Normal distribution
  - Skewness < 0: Negatively skewed (left tail) - More extreme negative returns (higher downside risk)

**Example from Lesson:**
- Mean = 0.5%, Median = 0.3%, Std Dev = 2.0%
- Skewness = 3 × (0.5% - 0.3%) / 2.0% = 0.3 (positive skewness)

**Calculator Feature:**
- Visual indicator (direction of tail)
- Comparison: Symmetric vs. Skewed
- Risk interpretation for negative skewness
- Warning when standard deviation is inadequate for skewed distributions

---

#### 5.2 Kurtosis and Excess Kurtosis Calculator

**Purpose:** Calculate kurtosis and excess kurtosis to assess tail behavior and detect departures from normality.

**Formula for Sample Kurtosis:**
```
Kurtosis = [1/n × Σ(x_i - x̄)⁴] / [1/(n-1) × Σ(x_i - x̄)²]²
```

**Formula for Excess Kurtosis:**
```
Excess Kurtosis = Kurtosis - 3
```

**Variables to Solve For:**
- ✅ Kurtosis - Primary calculation
- ✅ Excess Kurtosis - Derived from kurtosis
- Individual observation (x_i) - Given other observations and kurtosis

**Inputs:**
- Series of returns (array) OR
- Kurtosis value (to calculate excess kurtosis)

**Outputs:**
- Kurtosis value
- Excess Kurtosis value
- Interpretation:
  - Excess Kurtosis = 0: Normal distribution (mesokurtic) - Standard risk measures appropriate
  - Excess Kurtosis > 0: Heavy tails (leptokurtic) - Higher probability of extreme outcomes
  - Excess Kurtosis < 0: Light tails (platykurtic) - Lower probability of extreme outcomes

**Example from Lesson:**
- Sample kurtosis = 5.2
- Excess Kurtosis = 5.2 - 3.0 = 2.2 (heavy tails)

**Calculator Feature:**
- Visual comparison: Normal vs. Heavy-tailed distribution
- Normality assessment: "Excess kurtosis significantly > 0" indicates non-normality
- Risk interpretation for heavy tails
- Warning when normal distribution assumptions are violated

---

#### 5.3 Distribution Summary Statistics Calculator

**Purpose:** Calculate comprehensive distribution statistics from a return series for complete analysis.

**Statistics Calculated:**
- Mean (μ)
- Median
- Mode (if applicable)
- Standard Deviation (σ)
- Variance (σ²)
- Skewness
- Kurtosis
- Excess Kurtosis
- Minimum
- Maximum
- Range

**Inputs:**
- Series of returns (array)

**Outputs:**
- All distribution statistics listed above
- Normality indicators:
  - Mean ≈ Median? (symmetry check)
  - Excess Kurtosis ≈ 0? (normality check)
- Risk assessment summary
- Visual distribution comparison

**Calculator Feature:**
- Comprehensive statistical summary
- Visual comparison with normal distribution
- Normality diagnostic
- Risk assessment summary
- Export statistics for further analysis

---

#### 5.4 Normal Distribution Properties Calculator

**Purpose:** Calculate probabilities and percentiles using normal distribution properties (68-95-99.7 rule).

**Empirical Rules (68-95-99.7 Rule):**
- **68%** of observations fall within **1 standard deviation** of the mean: [μ - σ, μ + σ]
- **95.5%** of observations fall within **2 standard deviations** of the mean: [μ - 2σ, μ + 2σ]
- **99.7%** of observations fall within **3 standard deviations** of the mean: [μ - 3σ, μ + 3σ]

**Variables to Solve For:**
- ✅ Probability within a range - Given mean, std dev, range
- ✅ Percentile value - Given mean, std dev, probability
- ✅ Mean - Given percentile and std dev
- ✅ Standard deviation - Given percentile and mean

**Inputs:**
- Mean return
- Standard deviation
- Range (for probability) OR
- Probability/Percentile (for range)

**Outputs:**
- Probability within specified range
- Percentile values
- Visual distribution with shaded areas
- Comparison with empirical data

**Example from Lesson:**
- Mean = 0.2%, Std Dev = 0.5%
- 68% of days: Returns between -0.3% and 0.7%
- 95.5% of days: Returns between -0.8% and 1.2%

**Calculator Feature:**
- Interactive normal distribution plot
- Shaded areas for different probability ranges
- Comparison with empirical data
- Custom range input for probability calculation

---

## Backend Endpoints Required

### Stock Valuation Endpoints
```
POST /api/v1/calculators/stock/multi-stage-ddm
POST /api/v1/calculators/stock/h-model
```

### Return Calculator Endpoints
```
POST /api/v1/calculators/returns/arithmetic
POST /api/v1/calculators/returns/logarithmic
POST /api/v1/calculators/returns/cumulative
POST /api/v1/calculators/returns/annualize
POST /api/v1/calculators/returns/holding-period
POST /api/v1/calculators/returns/net-return
```

### Volatility Calculator Endpoints
```
POST /api/v1/calculators/volatility/price-range
POST /api/v1/calculators/volatility/standard-deviation
POST /api/v1/calculators/volatility/variance
```

### Risk-Adjusted Metrics Endpoints
```
POST /api/v1/calculators/risk/coefficient-of-variation
POST /api/v1/calculators/risk/sharpe-ratio
```

### Distribution Analysis Endpoints
```
POST /api/v1/calculators/distribution/skewness
POST /api/v1/calculators/distribution/kurtosis
POST /api/v1/calculators/distribution/excess-kurtosis
POST /api/v1/calculators/distribution/summary
POST /api/v1/calculators/distribution/normal-properties
```

---

## Solve-For Variables Summary

Each calculator should support solving for:
- The primary output (e.g., return, Sharpe Ratio)
- Key input variables (e.g., prices, volatility)
- This allows users to work backwards from known values

---

## Testing Requirements

### Stock Valuation Calculators
- ✅ Basic calculations (all formulas)
- ✅ Edge cases (r <= g, zero dividends, negative growth)
- ✅ Round-trip verification (solve for different variables)
- ✅ Multi-stage scenarios (various growth patterns)
- ✅ Comparison with market prices

### Return Calculators
- ✅ Basic calculations (all formulas)
- ✅ Edge cases (zero returns, negative returns)
- ✅ Round-trip verification (solve for different variables)
- ✅ Multiple periods (cumulative returns)
- ✅ Dividend scenarios (with and without)
- ✅ Annualization accuracy (simple vs. compounded)
- ✅ Comparison scenarios (multiple investments)

### Volatility Calculators
- ✅ Basic calculations (all formulas)
- ✅ Edge cases (zero volatility, constant prices)
- ✅ Round-trip verification (solve for different variables)
- ✅ Multiple periods (time series analysis)

### Risk-Adjusted Metrics
- ✅ Basic calculations (all formulas)
- ✅ Edge cases (zero return, zero volatility)
- ✅ Round-trip verification (solve for different variables)
- ✅ Comparison scenarios (multiple investments)

### Distribution Analysis Calculators
- ✅ Basic calculations (all formulas)
- ✅ Edge cases (symmetric data, normal data, extreme skewness/kurtosis)
- ✅ Round-trip verification (solve for different variables)
- ✅ Comparison with known distributions
- ✅ Normality detection accuracy
- ✅ Statistical accuracy (compare with statistical libraries)

---

## Status

✅ **Requirements Documented**  
⏳ **Implementation Pending** - To be built after module completion  
📝 **Lesson Content:** Complete and seeded  
🧪 **Unit Tests:** To be created with calculators

---

## Notes

- All formulas are documented in lesson study guides
- Practice problems are in lesson practice question files
- This document serves as the comprehensive requirements reference for implementation
- **Updated:** Added Multi-Stage DDM and H-Model calculators from Lesson 1
- **Updated:** Added Distribution Analysis calculators (Skewness, Kurtosis, Summary Statistics, Normal Properties) from Lesson 4
- **Total Calculators:** 17 calculator features across 5 categories