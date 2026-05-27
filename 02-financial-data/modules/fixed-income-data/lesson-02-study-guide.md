---
course: 02-financial-data
module: 1
module_title: Fixed Income Data
lesson: 2
lesson_title: Government Data, FRED, and the Yield Curve
reading_time_minutes: 60
prior_knowledge:
  - Financial Data Lesson 1 (data types, sources, identifiers)
  - basic macro concepts (GDP, inflation, unemployment)
  - introductory fixed income (yields, yield curve)
keywords:
  - government data
  - open data
  - FOIA
  - FRED
  - economic indicators
  - yield curve
  - CMT
  - API
  - data access
---

# Government Data, FRED, and the Yield Curve

This lesson introduces **government data** as a key input to financial analysis and shows how to access it programmatically via **FRED** in order to build a **U.S. Treasury yield curve** data set (Constant Maturity Treasuries, CMT).

---

## 3. What Is Government Data?

Government data is all information **collected, produced, or maintained by public bodies**. Examples include:

- **Economic data** – GDP, inflation, employment/unemployment, interest rates.  
- **Demographic data** – population, age distribution, migration, income brackets.  
- **Environmental data** – climate indicators, pollution, emissions, water quality.  
- **Health data** – disease incidence, hospital capacity, vaccination rates.  
- **Legal and regulatory data** – laws, court decisions, enforcement statistics.  
- **Agriculture and energy data** – crop yields, production, reserves, consumption.  
- **Education data** – enrollment, attainment, test results.  
- **Real‑estate data** – building permits, prices, foreclosures, property taxes.

This data underpins **evidence‑based policymaking**:

- economic data for monetary and fiscal policy;  
- health data for pandemic responses;  
- environmental and energy data for climate and energy security decisions.

From a *financial* perspective, government data provides the **macro backdrop** for pricing fixed income, equities, and derivatives.

---

## 3.1 Aspects of Government Data

Key characteristics:

- **Volume** – extremely large (many countries, long history, many indicators).  
- **Variety** – a mix of structured (time series, cross‑sections) and unstructured (reports, PDFs, text).  
- **Authoritative** – official values used by policymakers and regulators.  
- **Timeliness** – some series are near real‑time; others arrive with lags and revisions.  
- **Quality** – can still suffer from missing observations, revisions, or measurement error.  
- **Formats** – databases, CSV, JSON, XML, PDF reports, web dashboards.  
- **Sensitivity & access** – some data is public; other datasets contain personal or confidential information and are restricted.  
- **Metadata** – well‑documented descriptions (units, frequency, transformations, collection method).

Recent decades have seen a strong push toward **transparency and openness**, leading to the **Open Government Data** movement.

---

## 3.2 Open Government Data

Historically, many governments operated with **“reactive” transparency**:

- Citizens had the *right* to request information, but data was not published by default.

Example timeline:

- **1966 – US Freedom of Information Act (FOIA):** establishes a legal right for citizens to request access to federal records.  
- **2009 – US Open Government Directive:** moves from reactive to **proactive** transparency; agencies must publish information online by default.  
- **2010 – UK Open Data Initiative**, **2019 – EU Open Data Directive**, and similar policies in Canada, Australia, India, Japan, and others.

> **Open Government Data**  
> Information collected, produced, or paid for by public bodies and made **freely available for re‑use** for any purpose, subject to a reuse licence. This includes what the EU calls *Public Sector Information (PSI)*.

For this course, **Open Government Data** provides real‑world datasets that you’ll query and analyse directly, rather than working only with synthetic examples.

---

## 3.3 Federal Reserve Economic Data (FRED)

### 3.3.1 Overview

**FRED (Federal Reserve Economic Data)** is a large, curated collection of economic series maintained by the **Federal Reserve Bank of St. Louis**.

It aggregates data from:

- US government agencies (e.g., **Bureau of Labor Statistics**, **Bureau of Economic Analysis**).  
- International organisations (e.g., **World Bank**, **OECD**).  
- Selected private and academic sources.

Coverage includes:

- GDP and national accounts  
- inflation measures (CPI, PPI, PCE)  
- employment and unemployment statistics  
- interest rates and yield curves  
- exchange rates and monetary aggregates  
- credit, housing, and financial‑stress indicators

### 3.3.2 Key Features of FRED

- **Accessibility** – free web interface, mobile apps, and API access.  
- **Visualisation** – build charts directly in FRED and embed or export images.  
- **Download** – export series in CSV/Excel for offline analysis.  
- **Regular updates** – many series update as soon as the source agency releases data.  
- **Long history** – many key indicators go back decades.  
- **Transformations** – FRED can compute growth rates, percent changes, log transforms, and more on the fly.

In this module we use **API access** so that all analysis and visualisation happens in **Python/Jupyter**, rather than manually downloading files.

---

## 4. Yield Curve and Constant Maturity Treasuries (CMT)

In *Financial Markets* you were introduced to **yield curves** and their role in fixed income. Here we connect that theory to **actual government data**.

### 4.1 What Is the CMT Yield Curve?

- The **Constant Maturity Treasury (CMT)** curve is a set of yields for US Treasury securities at **standard maturities** (1‑month, 3‑month, 2‑year, 5‑year, 10‑year, 30‑year, etc.) as of a **given date**.  
- The US Treasury uses **closing market bid yields** (bids, not necessarily last trade prices) across outstanding issues to compute these CMT rates.  
- This provides a smooth, comparable curve even though individual bonds have different issue dates and remaining times to maturity.

Conveniently, **FRED** already publishes these CMT yields as individual time‑series. Examples include:

- `DGS2` – 2‑Year Treasury Constant Maturity Rate  
- `DGS10` – 10‑Year Treasury Constant Maturity Rate  
- `DGS30` – 30‑Year Treasury Constant Maturity Rate

We will query these series via the FRED API and stitch them into a **multi‑maturity yield‑curve data set**.

---

## 4.2 Accessing FRED via API (Jupyter Workflow)

To work with FRED programmatically we will:

1. **Obtain an API key**
   - Visit the FRED API page: <https://fred.stlouisfed.org/docs/api/api_key.html>.  
   - Create a (free) FRED account if you do not already have one.  
   - After logging in, go to **“My Account → API Keys”** and click **“Request API Key”**.  
   - FRED will generate a personal key – **keep it private**.

2. **Store the key securely**
   - In your development environment, you will typically place the key in an **environment variable** (e.g. `FRED_API_KEY`) or a local `.env` file that is **not committed to git**.  
   - The Jupyter notebook will read the key from the environment (we will not hard‑code keys in notebooks or scripts).

3. **Use the `fredapi` library in Python**
   - The Jupyter notebook for this lesson will show how to:
     - initialise a FRED client with your API key,  
     - pull one or more series (e.g., `DGS2`, `DGS10`, `DGS30`),  
     - combine them into a `pandas.DataFrame`,  
     - and visualise the resulting yield curves over time.

> **Notebook reminder**  
> All code for fetching and plotting the yield curve will live in the **Lesson 2 Jupyter notebook** for this module. This study guide explains the concepts, the data sources, and the steps needed to configure access (especially how to obtain and store your FRED API key).

---

## 5. How This Fits into Fixed Income Data

By the end of this lesson you should be able to:

- Explain what **government data** is and why it is central to macro‑finance and fixed‑income analysis.  
- Distinguish between generic government data, **Open Government Data**, and specific platforms like **FRED**.  
- Describe what a **Constant Maturity Treasury yield curve** represents and why it is useful.  
- Set up your environment (FRED account + API key) so that the accompanying notebook can:
  - query CMT series from FRED,  
  - build a multi‑maturity yield‑curve panel, and  
  - visualise how the curve evolves over time.

Subsequent lessons in this module will build on this yield‑curve data set to explore **fixed‑income modelling, duration/convexity, and curve shifts** using real government data rather than purely theoretical examples.

