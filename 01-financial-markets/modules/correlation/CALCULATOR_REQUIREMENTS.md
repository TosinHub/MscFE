# Module 3: Calculator Requirements Documentation

**Module:** Correlation  
**Course:** Financial Markets  
**Status:** Requirements Documented - Calculators To Be Built After Module Completion

---

## Executive Summary

This module requires calculators for portfolio analysis, focusing on how combining multiple securities affects returns and risk through correlation. The calculators will extend individual security analysis to portfolio-level calculations.

**Main Calculator Categories:**

1. **Portfolio Return Calculator** - Calculate expected portfolio returns using weighted averages
2. **Portfolio Standard Deviation Calculator** - Compute portfolio volatility incorporating correlation
3. **Portfolio Performance Metrics Calculator** - Risk-adjusted measures (CV, Sharpe Ratio)
4. **Portfolio Weight Calculator** - Calculate portfolio weights from shares/prices or market values
5. **Advanced Portfolio Strategies Calculator** - Short selling, leverage, dollar-neutral portfolios
6. **Correlation Calculators (Lesson 2)** - Pearson, Spearman, Kendall correlation; variance reduction; diversification-benefit threshold; σ_P vs ρ visualization

**Implementation Strategy:** Single comprehensive Portfolio Calculator with multiple tabs; separate Correlation calculators (or tabs) for Pearson/Spearman/Kendall and related tools

---

## Implementation Strategy

### Recommended Approach: Single Comprehensive Portfolio Calculator

**Calculator: Portfolio Analysis Calculator**

**Tab 1: Portfolio Return**
- Basic weighted average return
- Return from shares and prices
- Multi-asset portfolio return (N assets)

**Tab 2: Portfolio Standard Deviation**
- Two-asset portfolio standard deviation
- Multi-asset portfolio standard deviation
- Impact of correlation visualization

**Tab 3: Portfolio Weights**
- Calculate weights from market values
- Calculate weights from shares and prices
- Verify weight constraints

**Tab 4: Performance Metrics**
- Coefficient of Variation
- Sharpe Ratio
- Comparison tool (multiple portfolios)

**Tab 5: Advanced Strategies**
- Short selling (negative weights)
- Leveraged portfolios
- Dollar-neutral portfolios

**Pros:**
- All portfolio calculations in one place
- Logical flow from basic to advanced
- Easy to compare different portfolio configurations
- Consistent UI/UX

**Cons:**
- Large component (manageable with tabs)
- Some overlap with individual security calculators (acceptable)

---

## Detailed Calculator Requirements

### 1. Portfolio Return Calculator

#### 1.1 Basic Portfolio Return (Two Assets)

**Purpose:** Calculate expected portfolio return using weighted average of individual asset returns.

**Formula:**
```
r_P = w_A × r_A + w_B × r_B
```

Where:
- `r_P` = Expected portfolio return
- `w_A, w_B` = Portfolio weights of assets A and B (must sum to 1)
- `r_A, r_B` = Expected returns of assets A and B

**Variables to Solve For:**
- ✅ Portfolio return (r_P) - Primary calculation
- ✅ Individual asset return (r_A or r_B) - Given portfolio return and other variables
- ✅ Portfolio weight (w_A or w_B) - Given portfolio return and other variables

**Inputs:**
- Asset A: Weight (w_A), Expected Return (r_A)
- Asset B: Weight (w_B), Expected Return (r_B)
- Validation: Weights must sum to 1 (or 100%)

**Outputs:**
- Expected portfolio return (r_P)
- Contribution of each asset to portfolio return
- Visual breakdown (pie chart or bar chart)

**Example from Lesson:**
- w_A = 0.40, r_A = 5%
- w_B = 0.60, r_B = 11%
- r_P = 0.40 × 5% + 0.60 × 11% = 8.6%

**Error Handling:**
- Warn if weights don't sum to 1 (offer normalization option)
- Validate return inputs are reasonable (e.g., -100% to 500%)
- Handle negative weights (short selling - see Advanced Strategies tab)

---

#### 1.2 Portfolio Return from Shares and Prices

**Purpose:** Calculate portfolio return when you know the number of shares and prices instead of weights.

**Formula:**
```
r_P = (q_A × p_A × r_A + q_B × p_B × r_B) / (q_A × p_A + q_B × p_B)
```

Where:
- `q_A, q_B` = Number of shares of assets A and B
- `p_A, p_B` = Share prices of assets A and B
- `r_A, r_B` = Expected returns of assets A and B

**Alternative Approach:**
1. Calculate market values: `MV_A = q_A × p_A`, `MV_B = q_B × p_B`
2. Calculate weights: `w_A = MV_A / (MV_A + MV_B)`, `w_B = MV_B / (MV_A + MV_B)`
3. Apply weighted average formula: `r_P = w_A × r_A + w_B × r_B`

**Inputs:**
- Asset A: Number of shares (q_A), Share price (p_A), Expected return (r_A)
- Asset B: Number of shares (q_B), Share price (p_B), Expected return (r_B)

**Outputs:**
- Expected portfolio return (r_P)
- Market values (MV_A, MV_B)
- Portfolio weights (w_A, w_B)
- Total portfolio value

**Example from Lesson:**
- q_A = 100, p_A = $50, r_A = 8%
- q_B = 200, p_B = $30, r_B = 12%
- MV_A = $5,000, MV_B = $6,000, Total = $11,000
- w_A = 45.45%, w_B = 54.55%
- r_P = 10.18%

**Error Handling:**
- Validate shares are positive integers
- Validate prices are positive
- Handle zero portfolio value (division by zero)

---

#### 1.3 Multi-Asset Portfolio Return

**Purpose:** Calculate portfolio return for portfolios with N assets (N ≥ 2).

**Formula:**
```
r_P = Σ(i=1 to N) w_i × r_i
```

Where:
- `N` = Number of assets in portfolio
- `w_i` = Weight of asset i (must sum to 1)
- `r_i` = Expected return of asset i

**Inputs:**
- Number of assets (N)
- For each asset i: Weight (w_i), Expected return (r_i)
- Validation: Sum of all weights = 1

**Outputs:**
- Expected portfolio return (r_P)
- Contribution of each asset
- Table showing all inputs and contributions

**UI Considerations:**
- Dynamic form (add/remove assets)
- Table view for easy data entry
- Visual breakdown chart

**Error Handling:**
- Validate weights sum to 1
- Limit maximum number of assets (e.g., 50) for performance
- Validate all inputs are provided

---

### 2. Portfolio Standard Deviation Calculator

#### 2.1 Two-Asset Portfolio Standard Deviation

**Purpose:** Calculate portfolio volatility (standard deviation) for a two-asset portfolio, incorporating correlation.

**Formula:**
```
σ_P = √(w_A² × σ_A² + w_B² × σ_B² + 2 × ρ_A,B × w_A × w_B × σ_A × σ_B)
```

Where:
- `σ_P` = Portfolio standard deviation (volatility)
- `w_A, w_B` = Portfolio weights (must sum to 1)
- `σ_A, σ_B` = Standard deviations of assets A and B
- `ρ_A,B` = Correlation coefficient between assets A and B (-1 ≤ ρ ≤ 1)

**Variables to Solve For:**
- ✅ Portfolio standard deviation (σ_P) - Primary calculation
- ✅ Individual asset standard deviation (σ_A or σ_B) - Given portfolio standard deviation and other variables
- ✅ Correlation (ρ_A,B) - Given portfolio standard deviation and other variables
- ✅ Portfolio weight (w_A or w_B) - Given portfolio standard deviation and other variables

**Inputs:**
- Asset A: Weight (w_A), Standard deviation (σ_A)
- Asset B: Weight (w_B), Standard deviation (σ_B)
- Correlation (ρ_A,B) between assets A and B
- Validation: Weights sum to 1, -1 ≤ ρ ≤ 1

**Outputs:**
- Portfolio standard deviation (σ_P)
- Portfolio variance (σ_P²)
- Breakdown showing contribution of each term:
  - Term 1: w_A² × σ_A²
  - Term 2: w_B² × σ_B²
  - Term 3: 2 × ρ_A,B × w_A × w_B × σ_A × σ_B
- Comparison to weighted average of standard deviations
- Diversification benefit (difference between portfolio σ and weighted average)

**Example from Lesson:**
- w_A = 0.50, σ_A = 3%
- w_B = 0.50, σ_B = 8%
- ρ_A,B = 0.70
- σ_P = 5.162%

**Visualization:**
- Show how correlation affects portfolio standard deviation
- Slider for correlation (-1 to 1) to see real-time impact
- Graph showing σ_P vs ρ

**Error Handling:**
- Validate correlation is between -1 and 1
- Validate weights sum to 1
- Validate standard deviations are positive
- Handle edge cases (ρ = 1, ρ = -1, ρ = 0)

---

#### 2.2 Portfolio Standard Deviation with Negative Correlation

**Purpose:** Demonstrate how negative correlation reduces portfolio risk.

**Special Features:**
- Highlight when portfolio σ_P < min(σ_A, σ_B) (only possible with negative correlation)
- Show hedging benefit
- Visual comparison to individual asset volatilities

**Example from Lesson:**
- w_A = 0.50, σ_A = 3%
- w_B = 0.50, σ_B = 8%
- ρ_A,B = -0.80
- σ_P = 2.94% (lower than both individual assets!)

**Key Insight Display:**
- Show that negative correlation is the only way portfolio variance can be less than each individual asset's variance (for long-only portfolios)

---

#### 2.3 Multi-Asset Portfolio Standard Deviation

**Purpose:** Calculate portfolio standard deviation for portfolios with N assets.

**Formula:**
```
σ_P = √(Σ(i=1 to N) Σ(j=1 to N) w_i × w_j × σ_i × σ_j × ρ_i,j)
```

Where:
- `N` = Number of assets
- `w_i, w_j` = Weights of assets i and j
- `σ_i, σ_j` = Standard deviations of assets i and j
- `ρ_i,j` = Correlation between assets i and j

**Inputs:**
- Number of assets (N)
- For each asset i: Weight (w_i), Standard deviation (σ_i)
- Correlation matrix (N × N matrix of ρ_i,j values)
  - Note: ρ_i,i = 1 (asset perfectly correlated with itself)
  - Note: ρ_i,j = ρ_j,i (symmetric matrix)

**Outputs:**
- Portfolio standard deviation (σ_P)
- Portfolio variance (σ_P²)
- Correlation matrix visualization
- Contribution analysis

**UI Considerations:**
- Correlation matrix input (table/grid)
- Auto-fill diagonal (1.0) and symmetric values
- Validation of correlation matrix (must be positive semi-definite)
- For large N, consider covariance matrix input instead

**Error Handling:**
- Validate correlation matrix is valid (positive semi-definite)
- Validate all correlations are between -1 and 1
- Validate weights sum to 1
- Performance warning for large N (e.g., > 20 assets)

**Note:** For the Portfolio Management course, this will be expressed using vectors and matrices. The calculator should be prepared for this extension.

---

### 3. Portfolio Weight Calculator

#### 3.1 Calculate Weights from Market Values

**Purpose:** Determine portfolio weights when you know the market values of each asset.

**Formula:**
```
w_A = MV_A / (MV_A + MV_B)
w_B = MV_B / (MV_A + MV_B)
```

Where:
- `MV_A, MV_B` = Market values of assets A and B
- `w_A, w_B` = Portfolio weights

**Inputs:**
- Asset A: Market value (MV_A)
- Asset B: Market value (MV_B)

**Outputs:**
- Weight of Asset A (w_A) as percentage and decimal
- Weight of Asset B (w_B) as percentage and decimal
- Total portfolio value
- Verification: w_A + w_B = 1

**Example:**
- MV_A = $5,000
- MV_B = $6,000
- Total = $11,000
- w_A = 45.45%, w_B = 54.55%

---

#### 3.2 Calculate Weights from Shares and Prices

**Purpose:** Calculate portfolio weights when you know the number of shares and share prices.

**Formula:**
```
w_A = (q_A × p_A) / (q_A × p_A + q_B × p_B)
w_B = (q_B × p_B) / (q_A × p_A + q_B × p_B)
```

Where:
- `q_A, q_B` = Number of shares
- `p_A, p_B` = Share prices

**Inputs:**
- Asset A: Number of shares (q_A), Share price (p_A)
- Asset B: Number of shares (q_B), Share price (p_B)

**Outputs:**
- Market values (MV_A, MV_B)
- Portfolio weights (w_A, w_B)
- Total portfolio value

**Error Handling:**
- Validate shares are positive
- Validate prices are positive
- Handle zero portfolio value

---

#### 3.3 Multi-Asset Weight Calculation

**Purpose:** Calculate weights for portfolios with N assets.

**Formula:**
```
w_i = MV_i / Σ(j=1 to N) MV_j
```

**Inputs:**
- Number of assets (N)
- For each asset i: Market value (MV_i) OR Shares (q_i) and Price (p_i)

**Outputs:**
- Weight of each asset (w_i)
- Total portfolio value
- Verification: Sum of weights = 1
- Table/grid view

---

### 4. Portfolio Performance Metrics Calculator

#### 4.1 Coefficient of Variation (CV)

**Purpose:** Measure risk per unit of return for a portfolio.

**Formula:**
```
CV_P = σ_P / r_P
```

Where:
- `CV_P` = Coefficient of Variation of portfolio
- `σ_P` = Portfolio standard deviation
- `r_P` = Portfolio expected return

**Inputs:**
- Portfolio return (r_P)
- Portfolio standard deviation (σ_P)

**Outputs:**
- Coefficient of Variation (CV_P)
- Interpretation: "X volatility points per unit of return"
- Comparison guidance (lower is better)

**Example from Lesson:**
- r_P = 8%, σ_P = 5.162%
- CV_P = 5.162% / 8% = 0.645

**Comparison Feature:**
- Allow input of multiple portfolios/securities
- Compare CV values side-by-side
- Highlight which has better risk-adjusted returns

---

#### 4.2 Portfolio Sharpe Ratio

**Purpose:** Measure excess return per unit of risk (volatility).

**Formula:**
```
SR_P = (r_P - r_rf) / σ_P
```

Where:
- `SR_P` = Sharpe Ratio of portfolio
- `r_P` = Portfolio return
- `r_rf` = Risk-free rate
- `σ_P` = Portfolio volatility (standard deviation)

**Inputs:**
- Portfolio return (r_P)
- Risk-free rate (r_rf)
- Portfolio standard deviation (σ_P)

**Outputs:**
- Sharpe Ratio (SR_P)
- Excess return (r_P - r_rf)
- Interpretation guidance
- Comparison to common benchmarks

**Example from Lesson:**
- r_P = 8%, r_rf = 1%, σ_P = 5.162%
- SR_P = (8% - 1%) / 5.162% = 1.356

**Comparison Feature:**
- Compare multiple portfolios
- Compare to individual assets
- Visual ranking

**Error Handling:**
- Validate σ_P > 0 (cannot divide by zero)
- Warn if r_P < r_rf (negative Sharpe Ratio)

---

#### 4.3 Comprehensive Performance Comparison

**Purpose:** Compare multiple portfolios or securities on various metrics.

**Inputs:**
- Multiple portfolios/securities (up to 10)
- For each: Return, Standard deviation, Risk-free rate (for Sharpe)

**Outputs:**
- Comparison table showing:
  - Return
  - Standard deviation
  - Coefficient of Variation
  - Sharpe Ratio
- Ranking by each metric
- Visual charts (bar charts, scatter plots)
- Best overall performer highlight

**UI Features:**
- Side-by-side comparison
- Sortable table
- Export to CSV option

---

### 5. Advanced Portfolio Strategies Calculator

#### 5.1 Short Selling (Negative Weights)

**Purpose:** Calculate portfolio returns and standard deviations when short selling is involved.

**Key Features:**
- Allow negative weights in portfolio return and standard deviation calculations
- Validation: Weights must still sum to 1 (not 0)
- Visual indication of short vs long positions
- Risk warning about leverage

**Example from Lesson:**
- w_A = -0.2 (short 20%)
- w_B = 1.2 (long 120%)
- r_A = 5%, r_B = 11%
- r_P = -0.2 × 5% + 1.2 × 11% = 12.2%

**Standard Deviation with Short Selling:**
- Formula remains the same, but weights can be negative
- Note: w² terms are still positive (squared)
- Correlation term can be negative if one weight is negative

**Error Handling:**
- Warn about leverage risks
- Validate weights sum to 1
- Highlight when portfolio is leveraged

---

#### 5.2 Leveraged Portfolios

**Purpose:** Analyze portfolios that use leverage (borrowing to invest more).

**Key Features:**
- Show how leverage magnifies both gains and losses
- Calculate portfolio return with leverage
- Risk warning display
- Scenario analysis (what if leveraged asset performs poorly?)

**Example from Lesson:**
- Leveraged portfolio: w_A = -0.2, w_B = 1.2
- If r_B = 11%: r_P = 12.2% (magnified gain)
- If r_B = -5%: r_P = -7% (magnified loss)

**Outputs:**
- Portfolio return
- Leverage ratio
- Risk warning
- Scenario analysis table

---

#### 5.3 Dollar-Neutral Portfolios

**Purpose:** Calculate returns and standard deviations for dollar-neutral portfolios (weights sum to zero).

**Key Features:**
- Allow weights that sum to zero
- Calculate portfolio return (can be positive even with zero net investment)
- Calculate portfolio standard deviation
- Explain the concept

**Example from Lesson:**
- w_A = -0.5, w_B = 0.5
- Net investment: $0
- Still has return and risk

**Note:** Mentioned for completeness but "not something to consider for this course."

---

### 6. Additional Features

#### 6.1 Correlation Impact Visualization

**Purpose:** Show how correlation affects portfolio standard deviation.

**Features:**
- Interactive slider for correlation (-1 to 1)
- Real-time calculation of portfolio standard deviation
- Graph showing σ_P vs ρ
- Highlight special cases:
  - ρ = 1 (perfect positive correlation, no diversification)
  - ρ = 0 (independent assets)
  - ρ = -1 (perfect negative correlation, maximum diversification)

**Example Visualization:**
- X-axis: Correlation (ρ)
- Y-axis: Portfolio Standard Deviation (σ_P)
- Show curve for different weight combinations
- Annotate key points

---

#### 6.2 Mark-to-Market vs Mark-to-Model

**Purpose:** Educational tool explaining valuation methods.

**Features:**
- Explanation of mark-to-market (using exchange prices)
- Explanation of mark-to-model (using financial models)
- When to use each method
- Importance for consistent price series

**Note:** This is primarily educational, not a calculator function, but should be included in the calculator's help/documentation.

---

#### 6.3 Global Market Time Considerations

**Purpose:** Educational note about time synchronization.

**Features:**
- Explanation of why consistent time reference is needed
- Common reference: London close / GMT
- Note in calculator: "All prices should be from the same time point"

**Note:** This is a best practice note, not a calculation feature.

---

## Technical Requirements

### Input Validation

1. **Weights:**
   - Must sum to 1 (or 100%) for standard portfolios
   - Can sum to 0 for dollar-neutral portfolios
   - Can be negative for short selling
   - Individual weights can exceed 1 for leveraged portfolios

2. **Returns:**
   - Reasonable range: -100% to 500% (with warnings for extreme values)
   - Can be negative (losses)

3. **Standard Deviations:**
   - Must be positive (≥ 0)
   - Reasonable range: 0% to 100% (with warnings)

4. **Correlation:**
   - Must be between -1 and 1
   - For correlation matrix: Must be positive semi-definite

5. **Prices and Shares:**
   - Must be positive
   - Shares should be integers (with decimal support for fractional shares)

### Output Formatting

- Percentages: Display as both decimal (0.08) and percentage (8%)
- Rounding: 4 decimal places for intermediate calculations, 2-3 for final results
- Scientific notation: Use for very small/large numbers
- Units: Clearly label all outputs

### Error Messages

- User-friendly error messages (no technical jargon)
- Suggestions for fixing errors
- Warnings for unusual but valid inputs (e.g., extreme leverage)

### Performance

- Efficient calculation for up to 50 assets
- Real-time updates for interactive features (sliders, inputs)
- Responsive UI (no lag for standard calculations)

---

## Integration with Existing Calculators

### Relationship to Return Calculator (Module 2)
- Portfolio return uses individual asset returns (calculated in Module 2)
- Can link to return calculator for individual asset return calculations

### Relationship to Volatility Calculator (Module 2)
- Portfolio standard deviation uses individual asset standard deviations (calculated in Module 2)
- Can link to volatility calculator for individual asset volatility calculations

### Relationship to Risk Calculator (Module 2)
- Portfolio Sharpe Ratio extends individual asset Sharpe Ratio
- Portfolio CV extends individual asset CV
- Can compare portfolio metrics to individual asset metrics

---

## Lesson 2: Correlation – Additional Calculator Requirements

Lesson 2 introduces **Pearson**, **Spearman**, and **Kendall** correlation, **variance reduction** vs ρ = 1, and **diversification-benefit** conditions. The following calculators support these concepts.

### 7. Pearson Correlation Calculator

**Purpose:** Compute the Pearson correlation coefficient between two assets (or two return series) from covariance and standard deviations.

**Formula:**
```
ρ_A,B = σ_A,B / (σ_A × σ_B)
```

**Inputs:**
- Covariance between A and B (**σ_A,B**)
- Standard deviation of A (**σ_A**)
- Standard deviation of B (**σ_B**)

**Outputs:**
- Pearson correlation **ρ_A,B** (−1 ≤ ρ ≤ 1)
- Short interpretation (e.g. strong positive, weak negative, no linear association)

**Example:**
- σ_A,B = 0.0012, σ_A = 4%, σ_B = 6% → ρ_A,B = 0.5

**Error Handling:**
- Reject σ_A = 0 or σ_B = 0 (division by zero).
- Warn if inputs imply |ρ| > 1 (e.g. invalid covariance).

---

### 8. Spearman Rank Correlation Calculator

**Purpose:** Compute Spearman’s rank correlation for two ordered lists (e.g. returns, ranks, or ordinal data).

**Formula:**
```
d_i = rank(X_i) − rank(Y_i),    Σd² = Σᵢ d_i²
ρ_Spearman = 1 − [6 × Σd²] / [n(n² − 1)]
```

**Inputs:**
- Two lists of **n** values each (X and Y), or two rank vectors.

**Outputs:**
- **ρ_Spearman** (−1 ≤ ρ ≤ 1)
- Ranks for X and Y (and **d_i**, **d_i²** if “show steps” is enabled)
- **Σd²** and **n**
- Brief interpretation

**Features:**
- **Tied ranks:** Use **average rank** (e.g. two tied for 2nd and 3rd → both get 2.5).
- **Step-by-step:** Optional display of ranks, **d_i**, **d_i²**, and formula application.

**Example:**
- Perfect rank alignment → **ρ_Spearman = 1**.
- **Y = X³** example: X = {0,1,…,10}, Y = {0,1,8,…,1000} → **ρ_Spearman = 1**; Pearson < 1.

**Error Handling:**
- **n ≥ 2**; warn if **n** is small.
- Validate equal lengths for X and Y.

---

### 9. Kendall’s Tau (τ) Calculator

**Purpose:** Compute Kendall’s τ for two ordered lists (e.g. analyst rankings, ordinal data).

**Formula:**
```
τ = (C − D) / (C + D)
```
**C** = number of concordant pairs, **D** = number of discordant pairs.

**Inputs:**
- Two lists of **n** items (or ranks): e.g. Analyst 1’s order, Analyst 2’s order.

**Outputs:**
- **Kendall’s τ** (−1 ≤ τ ≤ 1)
- **C** and **D** (and optionally **C + D**)
- Short interpretation (e.g. strong agreement / disagreement)
- Optional: **step-by-step** concordant/discordant counts

**Features:**
- Support for **tied ranks** (consistent with standard τ definitions).
- Option to compare with **Spearman** for the same data (educational).

**Example:**
- Two analysts rank 15 stocks → **τ ≈ 0.8476** (strong agreement).

**Error Handling:**
- **n ≥ 2**; handle **C + D = 0** (e.g. all ties) without division by zero.

---

### 10. Variance Reduction (vs ρ = 1) Calculator

**Purpose:** Quantify how much portfolio variance is reduced relative to the **ρ = 1** case when using a lower correlation **ρ_A,B**.

**Formula:**
```
Variance reduction = (1 − ρ_A,B) × (2 w_A w_B σ_A σ_B)
```

**Inputs:**
- **w_A**, **w_B** (weights; **w_A + w_B = 1**)
- **σ_A**, **σ_B** (standard deviations)
- **ρ_A,B** (actual correlation)

**Outputs:**
- **Variance reduction** (in variance units)
- **2 w_A w_B σ_A σ_B** (factor in formula)
- Optional: **σ_P** at **ρ = 1** vs at **ρ_A,B**, and **Δσ_P**

**Example:**
- **w_A = w_B = 0.5**, **σ_A = 3%**, **σ_B = 8%**, **ρ = 0** → variance reduction = **0.002** (variance units).

**Error Handling:**
- Enforce **w_A + w_B = 1**; **ρ_A,B ∈ [−1, 1]**.

---

### 11. Diversification Benefit / Correlation Threshold Calculator (Two Assets)

**Purpose:** For a two-asset portfolio, compute the **correlation threshold** below which the portfolio has a diversification benefit relative to a specified benchmark (e.g. single-asset or simple benchmark), and check whether a given **ρ_A,B** achieves it.

**Formula (simplified two-asset form, **w_B = 1 − w_A**):**
```
ρ_threshold = [(1 − w_A²) σ_A² − (1 − w_A)² σ_B²] / [2 w_A (1 − w_A) σ_A σ_B]
```
Diversification benefit when **ρ_A,B < ρ_threshold** (depending on benchmark definition).

**Inputs:**
- **w_A** (weight of A; **w_B = 1 − w_A**)
- **σ_A**, **σ_B**
- **ρ_A,B** (optional; for “do we have a benefit?” check)

**Outputs:**
- **ρ_threshold**
- **Diversification benefit?** Yes/No when **ρ_A,B** is provided
- Short explanation of the benchmark used

**Example:**
- **w_A = 0.5**, **σ_A = 6%**, **σ_B = 10%** → **ρ_threshold ≈ 0.067**.  
- If **ρ_A,B = 0.3 > 0.067** → no benefit relative to that benchmark.

**Error Handling:**
- **0 < w_A < 1**; **σ_A, σ_B > 0**.  
- If denominator = 0, report undefined and explain.

**Note:** Formulae generalize to other benchmarks (e.g. **σ²_P** of a different portfolio); document the chosen benchmark clearly.

---

### 12. Portfolio Standard Deviation vs Correlation (and Weights) Visualization

**Purpose:** Illustrate how **σ_P** varies with **ρ** and **w_A** (e.g. “Portfolio Standard Deviation Surface”).

**Features:**
- **2D plot:** **σ_P** vs **ρ** for fixed **w_A** (e.g. 0.5).
- **3D surface (optional):** **σ_P** vs **w_A** and **ρ**, for fixed **σ_A**, **σ_B**.
- Color mapping for **σ_P** (e.g. low = purple, high = yellow/green).
- Highlight **ρ = −1**, **0**, **1** and **minimum-variance** region.

**Inputs:**
- **σ_A**, **σ_B**
- **w_A** (for 2D) or **w_A** range (for 3D)
- **ρ** range (typically **−1** to **1**)

**Outputs:**
- Interactive chart(s) showing **σ_P** as a function of **ρ** and optionally **w_A**.

**Note:** Can later connect to **Efficient Frontier** visualization (Portfolio Management course).

---

## Lesson 3: Exchange-Traded Funds (ETFs) – Additional Calculator Requirements

Lesson 3 introduces **ETFs**, their **NAV calculation**, **expense ratios**, **tracking errors**, and **bid-ask spreads**. The following calculators support these concepts.

### 13. ETF Net Asset Value (NAV) Calculator

**Purpose:** Calculate the Net Asset Value (NAV) of an ETF from its assets, liabilities, and shares outstanding.

**Formula:**
```
NAV = (Assets - Liabilities) / ETF Shares Outstanding
```

**Inputs:**
- Total **Assets** (market value of all securities held)
- Total **Liabilities**
- **ETF Shares Outstanding**

**Outputs:**
- **NAV** (per share)
- **Net Assets** (Assets - Liabilities)
- Breakdown showing each component

**Variables to Solve For:**
- ✅ NAV (primary calculation)
- ✅ Assets (given NAV, liabilities, shares)
- ✅ Liabilities (given NAV, assets, shares)
- ✅ Shares Outstanding (given NAV, assets, liabilities)

**Example:**
- Assets = $100M, Liabilities = $2M, Shares = 5M
- NAV = ($100M - $2M) / 5M = $19.60

**Error Handling:**
- Validate shares > 0
- Validate assets ≥ liabilities (negative NAV possible but unusual)
- Handle very large numbers appropriately

---

### 14. ETF Expense Ratio Impact Calculator

**Purpose:** Calculate the impact of expense ratios on net returns and total fees over time.

**Formulas:**
```
Net Return = Gross Return - Expense Ratio
Annual Fees = Investment × Expense Ratio
Total Fees (N years) = Investment × Expense Ratio × N
```

**Inputs:**
- **Gross Return** (ETF return before fees)
- **Expense Ratio** (as percentage, e.g., 0.75%)
- **Investment Amount** (optional, for fee calculation)
- **Number of Years** (optional, for multi-year fee calculation)

**Outputs:**
- **Net Return** (after expense ratio)
- **Annual Fees** (if investment amount provided)
- **Total Fees over N years** (if years provided)
- **Impact on Returns** (difference between gross and net)

**Example:**
- Gross Return = 8%, Expense Ratio = 0.75%
- Net Return = 8% - 0.75% = 7.25%
- If Investment = $100,000: Annual Fees = $750

**Features:**
- Show impact for **positive**, **zero**, and **negative** gross returns
- Highlight that expense ratio **worsens losses**
- Compare multiple ETFs side-by-side

**Error Handling:**
- Validate expense ratio is reasonable (0% to 5%)
- Handle negative returns correctly

---

### 15. ETF Tracking Error Calculator

**Purpose:** Calculate tracking error (difference between ETF return and benchmark return).

**Formula:**
```
Tracking Error = ETF Return - Benchmark Return
```

**Inputs:**
- **ETF Return** (actual return of the ETF)
- **Benchmark Return** (return of the index/benchmark being tracked)

**Outputs:**
- **Tracking Error** (absolute and percentage points)
- **Interpretation:**
  - Positive = ETF outperformed benchmark
  - Negative = ETF underperformed benchmark
  - Zero = Perfect tracking

**Example:**
- ETF Return = 10.8%, Benchmark Return = 12%
- Tracking Error = 10.8% - 12% = -1.2% (underperformance)

**Features:**
- Show **annualized tracking error** if multiple periods provided
- Compare tracking errors across multiple ETFs
- Visual indicator (green/red) for positive/negative tracking error

**Error Handling:**
- Validate returns are reasonable (-100% to 500%)
- Handle cases where both returns are negative

---

### 16. Bid-Ask Spread Calculator

**Purpose:** Calculate bid-ask spread and its cost impact on trades.

**Formulas:**
```
Spread = Ask Price - Bid Price
Mid-Price = (Bid + Ask) / 2
Spread % = (Spread / Mid-Price) × 100%
Cost of Round-Trip = Spread × Number of Shares
```

**Inputs:**
- **Bid Price** (price to sell)
- **Ask Price** (price to buy)
- **Number of Shares** (optional, for cost calculation)

**Outputs:**
- **Spread** (absolute dollar amount)
- **Mid-Price**
- **Spread Percentage** (of mid-price)
- **Cost of Round-Trip Trade** (if shares provided)
- **Interpretation:** Low spread = high liquidity, High spread = low liquidity

**Example:**
- Bid = $45.50, Ask = $45.75
- Spread = $0.25, Mid-Price = $45.625, Spread % = 0.548%
- For 100 shares: Cost = $25

**Features:**
- Compare spreads across multiple ETFs
- Show impact on different trade sizes
- Educational note about liquidity

**Error Handling:**
- Validate Ask > Bid (spread should be positive)
- Validate prices are positive
- Warn if spread is unusually high (> 1% suggests low liquidity)

---

### 17. ETF Holdings Weight Calculator

**Purpose:** Calculate the weight of each holding in an ETF portfolio.

**Formula:**
```
Weight_i = (Shares_i × Price_i) / Σ(Shares_j × Price_j)
```

Or using market values:
```
Weight_i = MV_i / Total Portfolio Value
```

**Inputs:**
- For each holding:
  - **Number of Shares** (or **Market Value**)
  - **Price per Share** (if using shares)
- Or: **Total Portfolio Value** (if calculating from individual weights)

**Outputs:**
- **Weight** of each holding (as percentage and decimal)
- **Market Value** of each holding
- **Total Portfolio Value**
- **Verification:** Sum of weights = 100%

**Example:**
- Stock A: 50,000 shares @ $100 = $5M (58.14%)
- Stock B: 30,000 shares @ $80 = $2.4M (27.91%)
- Stock C: 20,000 shares @ $60 = $1.2M (13.95%)
- Total = $8.6M

**Features:**
- Support multiple holdings (up to 50+ for large ETFs)
- Table/grid view for easy data entry
- Visual breakdown (pie chart or bar chart)
- Export to CSV option

**Error Handling:**
- Validate shares are positive
- Validate prices are positive
- Warn if weights don't sum to 100% (offer normalization)

---

### 18. Passive vs. Active ETF Comparison Calculator

**Purpose:** Compare costs and net returns of passive vs. active ETFs.

**Inputs:**
- **Passive ETF:**
  - Gross Return
  - Expense Ratio
  - Investment Amount (optional)
- **Active ETF:**
  - Gross Return
  - Expense Ratio
  - Investment Amount (optional)

**Outputs:**
- **Net Returns** for both ETFs
- **Fee Difference** (active - passive)
- **Return Difference** (active - passive)
- **Net Advantage** (return difference - fee difference)
- **Break-Even Analysis:** What return does active need to justify higher fees?

**Example:**
- Passive: Return = 10%, Expense = 0.10% → Net = 9.90%
- Active: Return = 10.5%, Expense = 0.60% → Net = 9.90%
- **Break-even:** Active needs 10.5% to match passive's 9.90% net return

**Features:**
- Visual comparison (side-by-side bars)
- Highlight when passive is better despite lower gross return
- Show long-term impact (compound over multiple years)

**Error Handling:**
- Validate all inputs are reasonable
- Handle negative returns correctly

---

## Lesson 4: Volatility and Correlations – Additional Calculator Requirements

Lesson 4 explores how **correlations change with volatility**, **correlation regime changes**, and the **relationship between covariance and correlation**. The following calculators support these advanced concepts.

### 19. Covariance Calculator (from Correlation and Volatilities)

**Purpose:** Calculate covariance from correlation and individual asset volatilities, and show how covariance changes when volatilities change.

**Formula:**
```
σ_A,B = ρ_A,B × σ_A × σ_B
```

**Inputs:**
- **Correlation (ρ_A,B)** between assets A and B
- **Standard deviation of A (σ_A)**
- **Standard deviation of B (σ_B)**

**Outputs:**
- **Covariance (σ_A,B)**
- **Breakdown:** Show how each component contributes
- **Comparison:** If volatilities change, show new covariance (keeping correlation constant)

**Variables to Solve For:**
- ✅ Covariance (primary calculation)
- ✅ Correlation (given covariance and volatilities)
- ✅ Individual volatility (given covariance, correlation, and other volatility)

**Example:**
- ρ = 0.6, σ_A = 15%, σ_B = 20% → σ_A,B = 0.018
- If σ_A = 30%, σ_B = 40% (same ρ) → σ_A,B = 0.072 (4x increase)

**Features:**
- **Sensitivity Analysis:** Show how covariance changes as volatilities change
- **Visual:** Graph showing covariance vs. volatility (for fixed correlation)
- **Educational:** Highlight that covariance increases even if correlation stays constant

**Error Handling:**
- Validate correlation is between -1 and 1
- Validate volatilities are positive
- Handle edge cases (correlation = 0, volatilities = 0)

---

### 20. Portfolio Risk Under Different Regimes Calculator

**Purpose:** Calculate portfolio standard deviation under different volatility and correlation regimes to demonstrate how risk changes.

**Inputs:**
- **Regime 1 (e.g., Low Volatility):**
  - σ_A, σ_B, ρ_A,B, w_A, w_B
- **Regime 2 (e.g., High Volatility):**
  - σ_A, σ_B, ρ_A,B, w_A, w_B

**Outputs:**
- **Portfolio standard deviation** for each regime
- **Covariance** for each regime
- **Comparison:** Show how risk changes between regimes
- **Breakdown:** Show contribution of increased volatilities vs. increased correlation

**Example:**
- **Regime 1:** σ_A = 10%, σ_B = 15%, ρ = 0.3 → σ_P = 8.15%
- **Regime 2:** σ_A = 16%, σ_B = 24%, ρ = 0.7 → σ_P = 18.51%

**Features:**
- **Side-by-side comparison** of regimes
- **Visual:** Bar chart or line chart showing risk in each regime
- **Educational:** Explain why risk increases (both volatilities and correlation)

**Error Handling:**
- Validate all inputs for both regimes
- Ensure weights sum to 1 for each regime

---

### 21. Correlation Regime Change Analyzer

**Purpose:** Analyze how portfolio risk changes when correlations shift between regimes (e.g., normal vs. crisis).

**Inputs:**
- **Base Scenario:**
  - Portfolio weights, individual volatilities, correlation
- **Stress Scenario:**
  - Same weights, but different correlation (and optionally different volatilities)

**Outputs:**
- **Portfolio standard deviation** in both scenarios
- **Risk increase** (absolute and percentage)
- **Covariance comparison**
- **Interpretation:** Explain the impact of correlation breakdown

**Example:**
- **Normal:** Stocks (60%), Bonds (40%), σ_stocks = 15%, σ_bonds = 5%, ρ = 0.2 → σ_P = 9.61%
- **Crisis:** Same weights, σ_stocks = 25%, σ_bonds = 10%, ρ = 0.8 → σ_P = 18.36%

**Features:**
- **Stress testing** capability
- **What-if analysis:** "What if correlation increases to X?"
- **Visual:** Show risk increase graphically
- **Warning:** Highlight when diversification fails

**Error Handling:**
- Validate correlation changes are reasonable
- Warn if stress scenario shows extreme risk increases

---

### 22. Volatility-Correlation Relationship Visualizer

**Purpose:** Visualize how portfolio risk changes as both volatility and correlation vary.

**Inputs:**
- **Base volatilities** (σ_A, σ_B)
- **Volatility range** (e.g., 1x to 3x base volatilities)
- **Correlation range** (e.g., 0.0 to 1.0)
- **Portfolio weights** (w_A, w_B)

**Outputs:**
- **3D surface plot** or **heatmap** showing:
  - X-axis: Volatility multiplier
  - Y-axis: Correlation
  - Z-axis/Color: Portfolio standard deviation
- **Contour lines** showing risk levels
- **Interactive:** Allow users to adjust parameters and see real-time updates

**Features:**
- **Educational:** Show how risk increases with both volatility and correlation
- **Comparison:** Highlight different risk levels
- **Export:** Save visualization as image

**Note:** This is an advanced visualization tool that helps understand the joint impact of volatility and correlation on portfolio risk.

---

### 23. Correlation Matrix Comparison Tool

**Purpose:** Compare correlation matrices from different time periods (e.g., 2021 vs. 2022) and identify changes.

**Inputs:**
- **Correlation Matrix 1** (N × N matrix for Period 1)
- **Correlation Matrix 2** (N × N matrix for Period 2)
- **Asset names** (for labeling)

**Outputs:**
- **Side-by-side heatmaps** of both matrices
- **Difference matrix** (Matrix 2 - Matrix 1)
- **Statistics:**
  - Average correlation in each period
  - Maximum/minimum correlations
  - Number of correlations that increased/decreased
- **Highlighted changes:** Show which pairs had largest correlation changes

**Example:**
- **2021 Matrix:** Average correlation = 0.75
- **2022 Matrix:** Average correlation = 0.45
- **Difference:** Show which sector pairs changed most

**Features:**
- **Visual comparison** with color-coded heatmaps
- **Statistical summary** of changes
- **Export:** Save comparison as report

**Error Handling:**
- Validate matrices are same size
- Validate all correlations are between -1 and 1
- Validate matrices are symmetric

---

### 24. VIX-Based Risk Indicator

**Purpose:** Interpret VIX levels and their implications for portfolio risk and correlation.

**Inputs:**
- **VIX Level** (current or historical)

**Outputs:**
- **VIX Interpretation:**
  - Low (< 20): Low expected volatility, complacent market
  - Moderate (20-30): Normal volatility
  - High (> 30): High expected volatility, fearful market
  - Very High (> 40): Extreme fear, potential crisis
- **Expected Correlation Impact:**
  - Low VIX → Lower correlations expected
  - High VIX → Higher correlations expected
- **Portfolio Risk Warning:**
  - Alert if VIX suggests high correlation regime
  - Suggest stress testing portfolio

**Features:**
- **Educational:** Explain what VIX means
- **Historical context:** Show VIX levels during past crises
- **Actionable:** Suggest portfolio adjustments based on VIX level

**Note:** This is more of an educational/interpretive tool than a calculation tool, but it helps users understand volatility regimes.

---

## Future Enhancements (Post-Module 3)

1. **Multi-Asset Optimization:**
   - Efficient frontier calculation
   - Minimum variance portfolio
   - Maximum Sharpe Ratio portfolio

2. **Correlation Matrix Tools:**
   - Historical correlation calculation
   - Correlation matrix visualization (heatmap)
   - Correlation breakdown by asset pairs

3. **Portfolio Rebalancing:**
   - Calculate required trades to achieve target weights
   - Transaction cost analysis

4. **Risk Decomposition:**
   - Contribution of each asset to portfolio risk
   - Marginal contribution to risk
   - Risk budgeting

---

## Summary

This module requires a comprehensive Portfolio Analysis Calculator and Correlation tools that handle:

1. ✅ Portfolio return calculations (basic, from shares/prices, multi-asset)
2. ✅ Portfolio standard deviation calculations (two-asset, multi-asset, with correlation)
3. ✅ Portfolio weight calculations
4. ✅ Performance metrics (CV, Sharpe Ratio)
5. ✅ Advanced strategies (short selling, leverage, dollar-neutral)
6. ✅ Visualization and comparison tools
7. ✅ **Lesson 2:** Pearson, Spearman, Kendall correlation; variance reduction; diversification-benefit threshold; σ_P vs ρ (and weights) visualization
8. ✅ **Lesson 3:** ETF NAV, expense ratio impact, tracking error, bid-ask spread, holdings weights, passive vs. active comparison
9. ✅ **Lesson 4:** Covariance from correlation/volatilities, portfolio risk under different regimes, correlation regime change analyzer, volatility-correlation relationship visualizer, correlation matrix comparison tool, VIX-based risk indicator

**Implementation Priority:**
1. Basic portfolio return and standard deviation (two assets)
2. Performance metrics (CV, Sharpe)
3. Multi-asset support
4. Advanced strategies
5. Visualization and comparison tools

**Estimated Complexity:** Medium to High (due to correlation matrix handling and multi-asset support)

**Dependencies:** 
- Return Calculator (Module 2) - for individual asset returns
- Volatility Calculator (Module 2) - for individual asset standard deviations
