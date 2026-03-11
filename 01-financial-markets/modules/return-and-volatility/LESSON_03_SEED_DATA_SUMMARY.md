# Lesson 3: Measuring the Performance of Stocks and Cryptocurrencies - Seed Data Summary

## Module Information
- **Module Key**: `return-and-volatility`
- **Module Title**: Return and Volatility
- **Lesson Number**: 3
- **Lesson Title**: Measuring the Performance of Stocks and Cryptocurrencies

## Content Files Created

### 1. Study Guide
- **File**: `lesson-03-study-guide.md`
- **Content**: Comprehensive study guide covering:
  - Arithmetic returns (basic and with dividends)
  - Logarithmic returns
  - Cumulative returns (with and without compounding)
  - Annualization
  - Volatility measures (price range, standard deviation, variance)
  - Risk-adjusted metrics (Coefficient of Variation, Sharpe Ratio)
  - All formulas with examples
  - Key takeaways and practice problem references

### 2. Practice Questions
- **File**: `lesson-03-practice-questions.md`
- **Content**: 18 practice problems covering:
  - Arithmetic returns (with and without dividends)
  - Logarithmic returns
  - Cumulative returns
  - Annualization
  - Price range volatility
  - Standard deviation and variance
  - Coefficient of Variation
  - Sharpe Ratio
  - Comprehensive problems

### 3. Quiz Questions
- **File**: `quiz-questions.json` (updated)
- **New Questions Added**: 12 questions (IDs: returns-001 through returns-007, volatility-001 through volatility-005)
- **Question Types**: Calculation and multiple-choice
- **Difficulty Levels**: Easy, Medium, Hard
- **Topics Covered**:
  - Arithmetic and logarithmic returns
  - Total returns with dividends
  - Cumulative returns
  - Annualization
  - Price range
  - Standard deviation and variance
  - Coefficient of Variation
  - Sharpe Ratio
  - Properties of log returns

## Key Concepts Covered

### Returns
1. **Arithmetic Return**: `r = (S_{t₂} - S_{t₁}) / S_{t₁}`
2. **Arithmetic Total Return (with dividend)**: `r = (S_{t₂} + D_u - S_{t₁}) / S_{t₁}`
3. **Logarithmic Return**: `r̃ = ln(S_{t₂} / S_{t₁})`
4. **Cumulative Return (compounding)**: `r = Π(1 + r_i) - 1`
5. **Cumulative Return (rebalancing)**: `R = Σ r_i`
6. **Annualization**: Simple and compounded methods

### Volatility
1. **Price Range**: `High Price - Low Price`
2. **Standard Deviation**: From return series
3. **Variance**: `(Standard Deviation)²`

### Risk-Adjusted Metrics
1. **Coefficient of Variation**: `CV = Volatility / Return`
2. **Sharpe Ratio**: `(Return - Risk-Free Rate) / Volatility`

## Calculators Built

### Backend Endpoints
1. `/calculators/returns/arithmetic` - Arithmetic return calculations
2. `/calculators/returns/logarithmic` - Logarithmic return calculations
3. `/calculators/returns/cumulative` - Cumulative return calculations
4. `/calculators/returns/annualize` - Return annualization
5. `/calculators/volatility/price-range` - Price range volatility
6. `/calculators/volatility/standard-deviation` - Standard deviation from returns
7. `/calculators/volatility/variance` - Variance calculations
8. `/calculators/risk/coefficient-of-variation` - Coefficient of Variation
9. `/calculators/risk/sharpe-ratio` - Sharpe Ratio

### Unit Tests
- **File**: `backend/tests/test_return_volatility_calculator.py`
- **Test Classes**:
  - `TestArithmeticReturns` (5 tests)
  - `TestLogarithmicReturns` (5 tests)
  - `TestCumulativeReturns` (3 tests)
  - `TestAnnualization` (4 tests)
  - `TestVolatilityPriceRange` (2 tests)
  - `TestVolatilityStandardDeviation` (4 tests)
  - `TestCoefficientOfVariation` (4 tests)
  - `TestSharpeRatio` (5 tests)
- **Total Tests**: 32 tests

## Keywords
Percent Return, Log Return, Holding Period Return, Price Range, Standard Deviation, Variance, Coefficient of Variation, Sharpe Ratio, Market Premium, Risk-Free Rate, Annualization, Compounding, Rebalancing

## Reading Time
75 minutes

## Prior Knowledge Required
Yield, Stocks, Cryptocurrencies

## Next Steps
- Frontend calculator components (to be built)
- Integration with knowledge zone
- Additional practice problems as needed
