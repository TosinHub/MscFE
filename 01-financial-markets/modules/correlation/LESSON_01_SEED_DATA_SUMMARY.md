# Lesson 1: Portfolio Returns and Standard Deviations - Seed Data Summary

**Module:** Correlation  
**Course:** Financial Markets  
**Lesson Number:** 1  
**Lesson Title:** Portfolio Returns and Standard Deviations

---

## Content Files

### Study Guide
- **File:** `lesson-01-study-guide.md`
- **Content Type:** Study Guide
- **Description:** Comprehensive study guide covering portfolio return calculations, portfolio standard deviation, correlation effects, performance metrics (CV, Sharpe Ratio), and advanced portfolio strategies.

### Practice Questions
- **File:** `lesson-01-practice-questions.md`
- **Content Type:** Practice Questions
- **Description:** 18 practice problems covering:
  - Basic portfolio return calculations
  - Portfolio return from shares and prices
  - Short selling and leveraged portfolios
  - Portfolio standard deviation with various correlations
  - Negative correlation effects
  - Coefficient of Variation
  - Sharpe Ratio
  - Comprehensive portfolio analysis
  - Challenge questions (dollar-neutral, perfect correlation)

### Quiz Questions
- **File:** `quiz-questions.json`
- **Content Type:** Quiz Questions
- **Count:** 15 questions
- **Topics Covered:**
  - Portfolio return formula and calculations
  - Portfolio standard deviation formula and calculations
  - Correlation effects
  - Linearity vs non-linearity
  - Short selling and negative weights
  - Performance metrics (CV, Sharpe Ratio)
  - Portfolio weights
  - Dollar-neutral portfolios
  - Perfect correlation scenarios

---

## Key Concepts for Database

### Main Topics
1. **Portfolio Return**
   - Weighted average formula
   - Calculation from shares and prices
   - Multi-asset portfolios
   - Linearity property

2. **Portfolio Standard Deviation**
   - Two-asset formula
   - Multi-asset formula
   - Role of correlation
   - Non-linearity property

3. **Correlation**
   - Impact on portfolio risk
   - Positive vs negative correlation
   - Perfect correlation (ρ = 1.0)
   - Negative correlation hedging

4. **Portfolio Weights**
   - From market values
   - From shares and prices
   - Weight constraints (sum to 1)

5. **Performance Metrics**
   - Coefficient of Variation (CV)
   - Sharpe Ratio
   - Risk-adjusted returns

6. **Advanced Strategies**
   - Short selling (negative weights)
   - Leveraged portfolios
   - Dollar-neutral portfolios

### Formulas
- Portfolio Return: `r_P = w_A × r_A + w_B × r_B`
- Portfolio Standard Deviation: `σ_P = √(w_A² × σ_A² + w_B² × σ_B² + 2 × ρ_A,B × w_A × w_B × σ_A × σ_B)`
- Portfolio Weight: `w_A = MV_A / (MV_A + MV_B) = (q_A × p_A) / (q_A × p_A + q_B × p_B)`
- Coefficient of Variation: `CV_P = σ_P / r_P`
- Sharpe Ratio: `SR_P = (r_P - r_rf) / σ_P`

---

## Seeding Instructions

### For Study Guide
- **Lesson Number:** 1
- **Content Type:** Study Guide
- **File Path:** `lesson-01-study-guide.md`

### For Practice Questions
- **Lesson Number:** 1001 (offset by 1000 to avoid unique constraint)
- **Content Type:** Practice Questions
- **File Path:** `lesson-01-practice-questions.md`

### For Quiz Questions
- **File:** `quiz-questions.json`
- **Module Key:** `correlation`
- **Questions:** 15 questions with IDs `correlation-001` through `correlation-015`

---

## Notes

- This lesson introduces the fundamental concepts of portfolio theory
- Correlation is the key concept that enables diversification benefits
- Portfolio return is linear, but portfolio standard deviation is non-linear
- Negative correlation can reduce portfolio risk below individual asset risks
- All calculations extend to N assets, though examples focus on two assets for clarity

---

## Calculator Requirements

See `CALCULATOR_REQUIREMENTS.md` for detailed calculator documentation. Key calculators needed:
1. Portfolio Return Calculator
2. Portfolio Standard Deviation Calculator
3. Portfolio Weight Calculator
4. Performance Metrics Calculator (CV, Sharpe Ratio)
5. Advanced Strategies Calculator (short selling, leverage)
