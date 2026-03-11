# Lesson 4: Volatility and Correlations - Seed Data Summary

**Module:** Correlation  
**Course:** Financial Markets  
**Lesson Number:** 4  
**Lesson Title:** Volatility and Correlations

---

## Content Files

### Study Guide
- **File:** `lesson-04-study-guide.md`
- **Content Type:** Study Guide
- **Description:** Study guide covering market corrections, asset allocation ETFs (fund-of-funds), correlations within and across asset classes, volatility-correlation relationship, correlation regime changes, market events ("takes a hit" examples), correlation matrices comparison (2021 vs. 2022), Principal Component Analysis (PCA), VIX Index, covariance-correlation relationship, and practical implications for investors.

### Practice Questions
- **File:** `lesson-04-practice-questions.md`
- **Content Type:** Practice Questions
- **Description:** 15 practice problems covering covariance calculations, portfolio risk under different regimes, market events (Bitcoin, Meta), correlation regime changes, PCA, VIX interpretation, correlation breakdown, and comprehensive analysis questions.

### Quiz Questions
- **File:** `quiz-questions.json`
- **Content Type:** Quiz Questions
- **Count:** 15 new questions (Lesson 4)
- **IDs:** `correlation-046` through `correlation-060`
- **Topics Covered:**
  - Covariance formula and calculation
  - Covariance scaling with volatility
  - Correlation breakdown
  - VIX Index (definition, interpretation)
  - Principal Component Analysis (PCA)
  - Diversification failure during stress
  - Fund-of-funds ETFs
  - Market events (Bitcoin, Meta)
  - Volatility-correlation relationship (not always linear)
  - Regime changes
  - Asset allocation ETF limitations
  - Sector correlations (common factors)
  - Low volatility → lower correlations

---

## Key Concepts for Database

### Main Topics
1. **Market Corrections** – Asset allocation ETFs, fund-of-funds concept, diversification during turbulence.
2. **Correlations** – High correlations within asset classes (fixed income, sectors), across asset classes, PCA.
3. **Volatility and Correlation** – VIX Index, volatility changes over time, correlations change with volatility.
4. **Correlation Regime Changes** – Correlation breakdown, regime changes, practical implications.
5. **Market Events (2022)** – Bonds (UK gilts), Bitcoin, Technology sector, Meta Platforms.
6. **Correlation Matrices** – Comparison between 2021 (low volatility) and 2022 (high volatility) periods.
7. **Covariance-Correlation Relationship** – σ_A,B = ρ_A,B × σ_A × σ_B, how covariance scales with volatility.

### Formulas
- **Covariance:** σ_A,B = ρ_A,B × σ_A × σ_B
- **Portfolio Variance:** σ_P² = w_A² σ_A² + w_B² σ_B² + 2 ρ_A,B w_A w_B σ_A σ_B
- **Key Insight:** When σ_A and σ_B increase, σ_A,B increases even if ρ_A,B stays constant

---

## Seeding Instructions

### For Study Guide
- **Lesson Number:** 4
- **Content Type:** Study Guide
- **File Path:** `lesson-04-study-guide.md`

### For Practice Questions
- **Lesson Number:** 1004 (offset by 1000)
- **Content Type:** Practice Questions
- **File Path:** `lesson-04-practice-questions.md`

### For Quiz Questions
- **File:** `quiz-questions.json`
- **Module Key:** `correlation`
- **Lesson 4 Questions:** `correlation-046` through `correlation-060`

---

## Calculator Requirements (Lesson 4)

See `CALCULATOR_REQUIREMENTS.md` for full details. Lesson 4 adds:

1. **Covariance Calculator** – Calculate covariance from correlation and volatilities; show how it scales with volatility.
2. **Portfolio Risk Under Different Regimes Calculator** – Compare portfolio risk in low vs. high volatility/correlation regimes.
3. **Correlation Regime Change Analyzer** – Analyze how portfolio risk changes when correlations shift (normal vs. crisis).
4. **Volatility-Correlation Relationship Visualizer** – 3D surface/heatmap showing portfolio risk as volatility and correlation vary.
5. **Correlation Matrix Comparison Tool** – Compare correlation matrices from different periods, identify changes.
6. **VIX-Based Risk Indicator** – Interpret VIX levels and their implications for portfolio risk and correlation.

---

## Notes

- Lesson 4 demonstrates that correlations are **not static** - they change with volatility and market conditions.
- **Correlation breakdown** during market stress reduces diversification effectiveness when it's needed most.
- Understanding **regime changes** is crucial for dynamic portfolio management and risk management.
- The **covariance-correlation relationship** shows how increased volatilities amplify portfolio risk even with constant correlation.
- **Market events** (2022 examples) demonstrate how different asset classes can experience simultaneous stress.
- **Correlation matrices** from different periods (2021 vs. 2022) illustrate how correlations change between market regimes.
- This lesson connects theoretical portfolio theory (Lessons 1-2) with real-world market behavior and ETF applications (Lesson 3).
