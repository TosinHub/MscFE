# Lesson 4: Calculator Requirements Documentation

**Lesson:** Modeling the Performance of Stocks and Cryptocurrencies  
**Module:** Return and Volatility  
**Status:** Requirements Documented - Calculators To Be Built After Module Completion

---

## Overview

This lesson focuses on statistical distributions that underlie financial returns. While the primary focus is conceptual understanding of distributions, skewness, and kurtosis, there are several calculator features that would enhance the learning experience by allowing students to visualize and calculate distribution properties.

---

## Distribution Analysis Calculators

### 1. Skewness Calculator

**Purpose:** Calculate and interpret skewness of a return distribution.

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
- ✅ Skewness (primary calculation)
- ✅ Mean (given skewness, median, std dev)
- ✅ Median (given skewness, mean, std dev)
- ✅ Standard deviation (given skewness, mean, median)

**Inputs:**
- Series of returns (for sample skewness) OR
- Mean, median, and standard deviation (for Pearson's coefficient)

**Outputs:**
- Skewness value
- Interpretation:
  - Skewness > 0: Positively skewed (right tail)
  - Skewness = 0: Symmetric
  - Skewness < 0: Negatively skewed (left tail)

**Calculator Feature:**
- Visual indicator (direction of tail)
- Comparison: Symmetric vs. Skewed
- Risk interpretation for negative skewness

---

### 2. Kurtosis and Excess Kurtosis Calculator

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
- ✅ Kurtosis (primary calculation)
- ✅ Excess Kurtosis (derived from kurtosis)
- Individual observation (x_i) - Given other observations and kurtosis

**Inputs:**
- Series of returns (array)
- OR Kurtosis value (to calculate excess kurtosis)

**Outputs:**
- Kurtosis value
- Excess Kurtosis value
- Interpretation:
  - Excess Kurtosis = 0: Normal distribution (mesokurtic)
  - Excess Kurtosis > 0: Heavy tails (leptokurtic) - More extreme outcomes
  - Excess Kurtosis < 0: Light tails (platykurtic) - Fewer extreme outcomes

**Calculator Feature:**
- Visual comparison: Normal vs. Heavy-tailed
- Normality assessment: "Excess kurtosis significantly > 0" indicates non-normality
- Risk interpretation for heavy tails

---

### 3. Distribution Summary Statistics Calculator

**Purpose:** Calculate comprehensive distribution statistics from a return series.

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
- All distribution statistics
- Normality indicators:
  - Mean ≈ Median? (symmetry check)
  - Excess Kurtosis ≈ 0? (normality check)
- Risk assessment summary

**Calculator Feature:**
- Comprehensive statistical summary
- Visual comparison with normal distribution
- Normality diagnostic

---

### 4. Normal Distribution Properties Calculator

**Purpose:** Calculate probabilities and percentiles using normal distribution properties.

**Empirical Rules (68-95-99.7 Rule):**
- 68% within 1 standard deviation
- 95.5% within 2 standard deviations
- 99.7% within 3 standard deviations

**Variables to Solve For:**
- ✅ Probability within a range (given mean, std dev, range)
- ✅ Percentile value (given mean, std dev, probability)
- ✅ Mean (given percentile and std dev)
- ✅ Standard deviation (given percentile and mean)

**Inputs:**
- Mean return
- Standard deviation
- Range (for probability) OR
- Probability/Percentile (for range)

**Outputs:**
- Probability within specified range
- Percentile values
- Visual distribution with shaded areas

**Calculator Feature:**
- Interactive normal distribution plot
- Shaded areas for different probability ranges
- Comparison with empirical data

---

## Optional Advanced Calculators

### 5. Mixture of Normals Calculator (Advanced)

**Purpose:** Calculate properties of mixture distributions to understand non-constant volatility.

**Formula:**
For a mixture of k normal distributions:
- Weight w₁, w₂, ..., wₖ (sum = 1)
- Normal(μ₁, σ₁), Normal(μ₂, σ₂), ..., Normal(μₖ, σₖ)

**Properties:**
- Effective mean and standard deviation
- Excess kurtosis (typically ≈ 7-10 for 80-20 mixture)
- Volatility of volatility

**Inputs:**
- Number of components
- Weights for each component
- Mean and std dev for each component

**Outputs:**
- Combined distribution properties
- Excess kurtosis
- Visual comparison with normal distribution

**Calculator Feature:**
- Advanced distribution modeling
- Visual representation of mixture components
- Demonstration of "vol of vol"

---

## Implementation Strategy

### Primary Calculators (Recommended)

**Calculator 1: Distribution Statistics Calculator**
- Comprehensive tool combining all distribution metrics
- Single calculator with tabs:
  - **Tab 1:** Basic Statistics (mean, median, std dev, variance)
  - **Tab 2:** Skewness
  - **Tab 3:** Kurtosis & Excess Kurtosis
  - **Tab 4:** Normal Distribution Properties

**Alternative: Separate Focused Calculators**
- Skewness Calculator
- Kurtosis Calculator
- Distribution Summary Calculator

### Backend Endpoints Needed

```
POST /api/v1/calculators/distribution/skewness - Calculate skewness
POST /api/v1/calculators/distribution/kurtosis - Calculate kurtosis
POST /api/v1/calculators/distribution/excess-kurtosis - Calculate excess kurtosis
POST /api/v1/calculators/distribution/summary - Complete distribution statistics
POST /api/v1/calculators/distribution/normal-properties - Normal distribution calculations
```

### Testing Requirements

- Basic calculations (all formulas)
- Edge cases (symmetric data, normal data, extreme skewness/kurtosis)
- Round-trip verification (solve for different variables)
- Comparison with known distributions
- Normality detection accuracy

---

## Key Formulas Summary

### Skewness
1. **Pearson's First Coefficient:** `Skewness = 3 × (Mean - Median) / Std Dev`
2. **Sample Skewness:** `Skewness = [Σ(x_i - x̄)³/n] / [Σ(x_i - x̄)²/(n-1)]^(3/2)`

### Kurtosis
1. **Sample Kurtosis:** `Kurtosis = [Σ(x_i - x̄)⁴/n] / [Σ(x_i - x̄)²/(n-1)]²`
2. **Excess Kurtosis:** `Excess Kurtosis = Kurtosis - 3`

### Normal Distribution
1. **68-95-99.7 Rule:**
   - 68% within μ ± σ
   - 95.5% within μ ± 2σ
   - 99.7% within μ ± 3σ

---

## Educational Value

### Why These Calculators Matter

1. **Visual Understanding:** 
   - Skewness and kurtosis are abstract concepts
   - Calculators help visualize distribution properties

2. **Normality Testing:**
   - Excess kurtosis as diagnostic tool
   - Helps identify when normal distribution assumptions fail

3. **Risk Assessment:**
   - Negative skewness → Higher downside risk
   - Positive excess kurtosis → Higher tail risk
   - Standard deviation alone is insufficient

4. **Practical Application:**
   - Real-world returns are often non-normal
   - Calculators enable exploration of distribution properties
   - Prepares for advanced models (GARCH, options pricing)

---

## Integration with Lesson 3

Lesson 4 calculators complement Lesson 3 calculators:

- **Lesson 3:** Return and volatility calculations (mean, std dev, variance)
- **Lesson 4:** Distribution properties (skewness, kurtosis) that help interpret Lesson 3 results

**Workflow:**
1. Calculate returns (Lesson 3)
2. Calculate mean and std dev (Lesson 3)
3. Calculate skewness and kurtosis (Lesson 4)
4. Assess normality (Lesson 4)
5. Interpret risk appropriately (Lesson 4)

---

## Status

✅ **Requirements Documented**  
⏳ **Implementation Pending** - To be built after module completion  
📝 **Lesson Content:** Complete and seeded  
🧪 **Unit Tests:** To be created with calculators

---

## Notes

- All formulas are documented in `lesson-04-study-guide.md`
- Practice problems are in `lesson-04-practice-questions.md`
- This document serves as the detailed requirements reference for implementation
- Calculators may be less critical than Lesson 3 calculators, but provide valuable educational tools for understanding distribution properties