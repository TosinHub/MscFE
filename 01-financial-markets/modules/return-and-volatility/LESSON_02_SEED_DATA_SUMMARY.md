# Lesson 2: Types of Stocks and Cryptocurrencies - Seed Data Summary

**Note:** This lesson is part of the "Return and Volatility" module (module_key: `return-and-volatility`)

## Overview
This document summarizes the seed data created for Module 2, Lesson 2 of the Financial Markets course.

## Files Created

### 1. Study Guide
**File:** `lesson-02-study-guide.md`
**Reading Time:** 150 minutes
**Keywords:** Market Capitalization, Dilution, Share Split, Large Cap, Mid Cap, Small Cap, Micro Cap, Growth Stocks, Income Stocks, Domestic vs Foreign Stocks, Private Equity, Public Equity, Bitcoin, Alternative Investments, Commodities, Art Investment, Competitive Moat

**Content Structure:**
- 11 major sections covering:
  1. Market Capitalization (formula, components, examples)
  2. Market Cap Categories (Large, Mid, Small, Micro cap)
  3. Growth Stocks vs. Income Stocks
  4. Domestic vs. Foreign Stocks
  5. Private Equity vs. Public Equity
  6. Bitcoin (market position, characteristics)
  7. Bitcoin vs. Stocks
  8. Alternative Investments
  9. Bitcoin vs. Other Cryptocurrencies
  10. Challenges in Cryptocurrency Trading
  11. Key Takeaways

**Key Features:**
- Worked examples with calculations
- Comparison tables
- Real-world examples (Apple, Microsoft, Peloton, Verizon)
- Clear explanations of complex concepts

### 2. Practice Questions
**File:** `lesson-02-practice-questions.md`

**Question Categories:**
1. Market Capitalization (3 questions)
2. Share Dilution (1 question)
3. Market Cap Categories (1 question)
4. Growth vs. Income Stocks (2 questions)
5. Domestic vs. Foreign Stocks (1 question)
6. Private vs. Public Equity (1 question)
7. Bitcoin and Cryptocurrencies (2 questions)
8. Alternative Investments (1 question)
9. Comprehensive Analysis (1 question)
10. Critical Thinking (1 question)

**Total:** 14 practice questions with detailed solutions

### 3. Quiz Questions
**File:** `quiz-questions.json` (updated with Lesson 2 questions)

**Lesson 2 Questions Added:**
- `stocks-013`: Market cap calculation and categorization
- `stocks-014`: Stock split effect on market cap
- `stocks-015`: Share dilution calculation
- `stocks-016`: Market cap category identification
- `stocks-017`: Growth vs. income stocks distinction
- `stocks-018`: Dividend yield calculation
- `stocks-019`: Foreign stock advantages
- `stocks-020`: Public vs. private equity
- `stocks-021`: Bitcoin market cap calculation
- `stocks-022`: Commodities categories
- `stocks-023`: Competitive moat concept
- `stocks-024`: Cryptocurrency valuation challenges
- `stocks-025`: Stock split calculation

**Total Lesson 2 Questions:** 13 questions
**Total Module Questions:** 25 questions (12 from Lesson 1 + 13 from Lesson 2)

## Key Concepts Covered

### Market Capitalization
- Formula: Shares Outstanding × Share Price
- Categories: Large ($10B+), Mid ($2-10B), Small ($300M-$2B), Micro (<$300M)
- Share splits and dilution effects

### Stock Classifications
- **Growth Stocks:** Reinvest earnings, no dividends, long-term capital gains
- **Income Stocks:** Regular dividends, easier valuation, more stable
- **Domestic vs. Foreign:** Geographic and currency diversification
- **Public vs. Private:** Trading, regulation, and control differences

### Cryptocurrencies
- **Bitcoin:** Dominant position (~40% of market, ~$800B market cap)
- **Characteristics:** 24/7 trading, extreme volatility, global reach
- **Valuation Challenges:** No traditional methods apply

### Alternative Investments
- Private equity
- Commodities (agricultural, metals, energy, financial)
- Art as investment

### Competitive Analysis
- Competitive moat concept
- Strong vs. weak moats
- Barriers to entry

## Database Seeding

The content is ready to be seeded into the database using:
```bash
cd backend
python scripts/seed_knowledge_zone_v2.py
```

The seeding script will:
1. Create/update the "Stocks and Cryptocurrencies" module
2. Add Lesson 2 study guide
3. Update the module quiz with all 25 questions (12 from Lesson 1 + 13 from Lesson 2)

## Next Steps

After seeding:
1. Verify content appears in Knowledge Zone
2. Test quiz functionality with Lesson 2 questions
3. Review practice questions for accuracy
4. Proceed to Lesson 3 when ready

## Notes

- All content follows the `.cursorrules` guidelines
- Examples are practical and educational
- Calculations are verified for accuracy
- Content is original (not copied from WQU materials)
- Structured for easy database integration
