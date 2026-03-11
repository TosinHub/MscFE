# Module 2: Return and Volatility - Seed Data Summary

## Module Information

**Module Key:** `return-and-volatility`  
**Title:** Return and Volatility  
**Description:** Comprehensive lessons on Return and Volatility  
**Course Key:** `01-financial-markets`  
**Keywords:** `['stocks', 'cryptocurrencies', 'equity', 'blockchain', 'bitcoin', 'ethereum', 'valuation', 'gordon growth model']`

## Module Introduction

**File:** `intro.md`  
**Content:** Welcome message, module overview, learning objectives, prerequisites

## Lesson 1: Introducing Stocks and Cryptocurrencies

### Study Guide
**File:** `lesson-01-study-guide.md`  
**Reading Time:** 180 minutes  
**Keywords:** Stock, Equity, Primary Market, Secondary Market, IPO, Capital Appreciation, Dividend, Gordon Growth Model, Cryptocurrency, Blockchain, Bitcoin, Ethereum

**Sections:**
1. Understanding Stocks: Ownership vs. Lending
2. Types of Stocks (Value, Growth, Income, Dividend Aristocrats)
3. How Stocks Are Bought (Primary vs. Secondary Markets)
4. Benefits of Owning Stocks (6 key benefits)
5. Benefits for Companies
6. Disadvantages of Stocks
7. How to Value Stocks (GGM, mGGM, H-Model)
8. Advanced Valuation Models
9. Calculating Stock Returns
10. Stocks vs. Bonds Comparison
11. Introduction to Cryptocurrencies
12. Cryptocurrency Benefits
13. Cryptocurrency Disadvantages
14. Bitcoin vs. Bonds
15. Key Takeaways

**Key Features:**
- Multiple worked examples for GGM calculations
- Step-by-step return calculations
- Real-world scenarios and analogies
- Visual comparisons (tables, flow explanations)
- Practical examples throughout

### Practice Questions
**File:** `lesson-01-practice-questions.md`  
**Total Questions:** 20 questions covering:
- Stock fundamentals
- Gordon Growth Model calculations
- Stock return calculations
- Primary vs. secondary markets
- Cryptocurrency concepts
- Risk and return comparisons
- Advanced valuation models

### Quiz
**File:** `quiz-questions.json`  
**Total Questions:** 12 questions  
**Types:**
- Multiple choice (9 questions)
- Calculation (3 questions)

**Difficulty Distribution:**
- Easy: 5 questions
- Medium: 5 questions
- Hard: 2 questions

**Topics Covered:**
- Stock vs. bond fundamentals
- Accounting equation
- Stock types
- Gordon Growth Model
- Market types (primary/secondary)
- Stock returns
- Bankruptcy priority
- Blockchain technology
- Cryptocurrency valuation
- Trading advantages
- Corporate finance decisions

## Database Seed Structure

When seeding, the script will create:

1. **KnowledgeModule:**
   - `module_key`: "return-and-volatility"
   - `title`: "Return and Volatility"
   - `description`: "Comprehensive lessons on Return and Volatility"
   - `course_key`: "01-financial-markets"

2. **KnowledgeModuleIntro:**
   - Content from `intro.md`
   - Title: "Module 2: Return and Volatility"

3. **KnowledgeLesson:**
   - `lesson_number`: 1
   - `title`: "Introducing Stocks and Cryptocurrencies"
   - `content`: Full study guide content
   - `reading_time_minutes`: 180
   - `keywords`: Extracted from content

4. **KnowledgeQuiz:**
   - `title`: "Module 2 Quiz: Return and Volatility"
   - `questions`: Array of 12 question objects from `quiz-questions.json`
   - `total_questions`: 12

## Content Highlights

### Mathematical Content
- Gordon Growth Model (GGM) with multiple examples
- Multistage GGM calculations
- H-Model calculations
- Stock return calculations (dividends + capital appreciation)
- Dividend yield calculations

### Practical Examples
- Real-world stock scenarios
- Company valuation examples
- Return calculation walkthroughs
- Cryptocurrency market examples
- Risk comparison scenarios

### Visual Aids
- Comparison tables (stocks vs. bonds)
- Step-by-step calculation breakdowns
- Flow explanations for market processes
- Risk spectrum visualization

## Next Steps for Seeding

To add this module to the database, run:

```bash
cd backend
source venv/bin/activate
python scripts/seed_knowledge_zone_v2.py
```

The script will automatically:
1. Detect the new `return-and-volatility` module folder
2. Create the module record
3. Process the intro file
4. Create Lesson 1 from the study guide
5. Create the module quiz from quiz-questions.json

## Notes

- All content is written in original language (not copy-paste from WQU)
- Examples are practical and realistic
- Formulas include step-by-step explanations
- Content follows cursor rules for study guide creation
- Reading time estimated at 180 minutes based on content length
