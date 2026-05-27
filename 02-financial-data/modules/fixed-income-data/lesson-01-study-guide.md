---
course: 02-financial-data
module: 1
module_title: Fixed Income Data
lesson: 1
lesson_title: Financial Data Best Practices
reading_time_minutes: 60
prior_knowledge:
  - data characteristics
  - data types
  - financial time series
keywords:
  - data
  - alternative data
  - economics
  - big data
  - data quality
  - accuracy
  - timeliness
  - completeness
  - consistency
  - 5Vs
  - volume
  - variety
  - veracity
  - value
  - velocity
---

# Financial Data Best Practices

In *Financial Markets* we saw how the world of financial engineering is shaped by credit risk, financing, volatility, correlation, liquidity, regulation, leverage, non‑linearity, model failure, and crisis.  
In *Financial Data* we revisit all of these themes from the perspective of the **data** that feeds our models:

- where financial data comes from  
- how it is structured and stored  
- the identifiers that allow us to join data from different providers  
- the quality issues that can quietly destroy an otherwise good model.

This lesson focuses on **what constitutes financial data**, the main data types and sources, and the challenges of combining data across time zones and trading venues.

---

## 1. The Evolution and Importance of Data in Finance

The last few decades have transformed financial analysis:

- Historically analysts relied on *tabular* data from statements, price histories, and simple macro series.  
- Today we also work with **satellite images, climate measurements, social‑media text, credit‑card transactions, web‑scraped prices, sensor data**, and more.

The key takeaway is that **almost any digital trace can become "financial data"** if it can be tied to cash flows, risk, or market activity.  
This explosion of data volume and variety is what motivates the rest of the course.

> **Mini‑example – alternative data for equities**  
> - Satellite images of car parks at a retailer's stores → proxy for same‑store sales.  
> - Credit‑card panel data → daily revenue estimates.  
> - Web‑scraped prices → inflation and competitive‑pricing signals.

---

## 2. Types of Financial Data

Broadly there are **three** categories:

1. **Structured data**  
2. **Unstructured data**  
3. **Semi‑structured data**

### 2.1 Structured Data

Structured data is usually **rectangular**: rows are observations (dates, trades, counterparties), columns are variables (price, volume, rating).

- A 1000 × 50 matrix of daily stock prices is a classic example.  
- Rows: 1000 business days.  
- Columns: 50 stocks in an ETF.  

Two common shapes:

- **Cross‑section** – one row per security or entity at a single point in time.  
- **Time series** – one row per time stamp for a single asset (or portfolio).

Observation times may be:

- **Regular** (e.g., daily closes, hourly bars).  
- **Irregular** (e.g., trades with millisecond timestamps). In that case *time itself* becomes another variable.

#### Structured Data in Python

In Python:

- `pandas.DataFrame` is the workhorse for tabular financial data.  
- `numpy.ndarray` is useful for homogeneous arrays where performance is critical.

#### Long‑Term Storage of Structured Data

Typical storage options:

- **Time‑Series Databases (TSDB)** – InfluxDB, KDB+/q, TimescaleDB, Prometheus. Optimized for time‑stamped data and queries like "last price", "rolling window", etc.  
- **Columnar file formats** – Apache Parquet / ORC, good for large factor libraries and fast analytics.  
- **Human‑readable CSV / Excel** – easy to inspect and share but inefficient at scale.  
- **Hierarchical formats** – HDF5 for complex numerical datasets, often in research or quant libraries.

### 2.2 Unstructured Data

Unstructured data is **not naturally rectangular**:

- Social‑media posts, news articles, research PDFs  
- Images, audio, video  
- Free‑form survey responses or call‑centre transcripts

These datasets are valuable (e.g. **sentiment analysis** around earnings, product reviews for brand strength, satellite imagery for crop yields) but need additional processing to become model‑ready.

#### Unstructured Data in Python

- Python handles unstructured data via **dictionaries, lists, and custom objects**.  
- You often build nested structures such as `List[Dict[str, Any]]`.  
- Some fields may already be numeric; others require NLP or computer‑vision models to convert raw text/images into features.

### 2.3 Semi‑Structured Data

Semi‑structured data sits between the two:

- **Email**, **JSON**, **XML**, event logs, API responses.  
- There is a **schema** (keys like `price`, `ticker`, `asOfDate`) but fields can be missing, nested, or change gradually over time.

Characteristics:

- Flexible enough to accommodate new fields without schema migrations.  
- Still regular enough that we can flatten part of the structure into tables for analytics.  

> **Example** – A JSON quote from an exchange API may include:
> - required keys (`symbol`, `timestamp`, `bid`, `ask`)  
> - optional keys (`conditions`, `microstructureFlags`)  
> - nested objects (`venue`, `regulatoryMetadata`).

---

## 3. Data Sources

Data is itself a **commodity**. Exchanges, vendors, regulators, and third‑party firms earn revenue by selling or streaming data to buy‑side and sell‑side consumers.

Four broad provider types:

### A. Primary Sources

Where the data **originates**:

- Stock exchanges (NYSE, NASDAQ, LSE, NSE, etc.)  
- Options exchanges (CBOE, Eurex, …)  
- Commodity and futures exchanges (CME, LME, ICE)  
- FX venues (London, New York, Tokyo, Singapore)  
- Cryptocurrency exchanges (Coinbase, Binance, etc.)  
- Credit agencies and bureaus (S&P, Moody's, Fitch, TransUnion, Experian)

### B. Financial Platforms

Trading and analytics platforms that **redistribute** data, often via APIs:

- Bloomberg, Refinitiv Eikon, FactSet, ICE, and others  
- They aggregate data from multiple venues and overlay analytics, screeners, and tools.

### C. Data Vendors

Firms whose main product **is the dataset**:

- BarChart, RavenPack, Capital IQ, CRSP, Datastream, Morningstar, Exante Data, Xignite, Refinitiv, ShortTrends, dxFeed, etc.  
- Pricing models differ (per‑user license, per‑API‑call, per‑dataset).

### D. Free Sites

Public or community sources, useful for education and prototyping:

- Quandl / Nasdaq Data Link  
- Alpha Vantage  
- FRED (Federal Reserve Economic Data)  
- Yahoo Finance  
- Google Finance

The key lesson: **know the vendor's role and limitations** (e.g., EOD only vs intraday, cleaned vs raw, bid/ask vs mid quotes).

---

## 4. Data Descriptors and Identifiers

Financial data nearly always includes **identifiers**:

- tickers  
- CUSIP / ISIN / SEDOL  
- internal IDs at vendors or clearing systems.

These make it possible to **join tables** from different sources reliably.

### 4.1 Tickers

- Short codes used mainly for **equities and ETFs** (e.g., AAPL, MSFT, KOOL, WOW).  
- Helpful mnemonics but *not globally unique* and can change over time (re‑listing, mergers, ticker changes).

### 4.2 CUSIP

- North‑American standard: 9‑character alphanumeric code.  
- Encodes issuer, security type, and a check digit.  
- Used especially for **bonds and fixed‑income instruments**.

### 4.3 SEDOL

- U.K./international identifier (Stock Exchange Daily Official List).  
- Often used when a security is listed on a U.K. or European exchange; losing the listing may mean losing that SEDOL.

### 4.4 ISIN

- Global 12‑character identifier: 2 letters for country + 9 alphanumeric + 1 check digit.  
- Bonds, equities, funds, and many OTC instruments have ISINs; FX pairs rely on tickers instead.

#### Fungible vs Non‑Fungible Securities

- **Fungible** – units are interchangeable (100 shares of AAPL; ounces of gold with serial numbers ignored; 1 BTC).  
- **Non‑fungible** – real estate, unique art, certain bespoke loans; each item needs a unique identifier and sometimes additional metadata (address, deed, serial number).

For non‑fungible assets, **valuation** may require both a generic identifier *and* detailed property‑level attributes.

---

## 5. Time Zones, Trading Days, and 24/7 Trading

"Get me the closing price" is ambiguous:

- The **clock time** of "close" depends on the exchange and its time zone.  
- For cross‑market strategies (e.g., Sydney vs Lagos vs New York) we must align **timestamps** carefully.

Example: Sydney and Lagos official closes are ~9 hours apart. You can:

- Align to **Sydney's close** time (but Nigeria is mid‑session).  
- Align to **Nigeria's close** (Sydney already closed; last price is still valid).

For instruments traded 24/7 (e.g., Bitcoin, some CDS indices), "close" is a **convention** (e.g., 17:00 New York). Data vendors may define this differently.

Key practice:

- Convert all timestamps to a **single reference zone** (often UTC).  
- Store both the *raw* exchange time and the converted time.  
- Document vendor conventions (e.g., does `close` mean last trade, last quote mid, or official auction price?).

---

## 6. Complexities in Financial Data

Financial data sets come with their own quirks:

- **Corporate actions** – stock splits, reverse splits, cash and stock dividends, rights issues.  
- **Adjusted vs unadjusted prices** – "Adjusted Close" from Yahoo Finance typically accounts for splits and dividends.  
- **Rolling instruments** – on‑the‑run vs off‑the‑run bonds, futures rolls, generic CUSIPs (e.g., generic 10‑year Treasury).  
- **ETF composition changes** – additions, deletions, and re‑weightings can create survivorship bias if we only keep current constituents.

Practical best practice:

- Track both **raw** and **adjusted** series.  
- Use vendor documentation to understand how series are constructed.  
- When building long histories, watch out for survivorship bias and roll conventions.

---

## 7. Data Quality

Regardless of source or format, four core dimensions of data quality are:

1. **Accuracy** – values correctly describe the underlying reality.  
2. **Completeness** – relevant fields and history are present; missing data is understood and controlled.  
3. **Consistency** – definitions and units line up across vendors and time (e.g., coupon vs yield, local vs base currency).  
4. **Timeliness** – data is updated with appropriate latency for the task (real‑time vs EOD vs monthly).

### 7.1 Accuracy

- Use unique identifiers (CUSIP, ISIN, SEDOL, client IDs) to avoid mixing entities.  
- Cross‑check against multiple sources where possible.

### 7.2 Completeness

- A partial history (e.g., credit reports for only the last 2 years) can lead to **biased risk estimates**.  
- Regulatory rules may limit which information we are allowed to collect; missingness can be structural.

### 7.3 Consistency

- Different vendors may define fields differently (e.g., `volume` including dark pools vs lit venues only).  
- Combining data sets requires harmonizing field names, units, and conventions.

### 7.4 Timeliness

- High‑frequency trading strategies demand millisecond‑accurate timestamps and low latency.  
- Long‑horizon risk models may tolerate daily or monthly updates but must still handle delayed releases (e.g., macro data revisions).

---

## 8. Worked Example – Building a Simple Fixed‑Income Data Set

To tie these concepts back to **Fixed Income Data**, consider constructing a daily Treasury curve history:

1. **Structured data** – daily quotes for benchmark maturities (2y, 5y, 10y, 30y) from a primary or vendor source.  
2. **Identifiers** – CUSIP or ISIN for each on‑the‑run bond; generic "10‑Year" series when bonds roll.  
3. **Time zones** – all quotes timestamped in UTC, with original exchange time stored separately.  
4. **Data quality** –  
   - remove obvious outliers,  
   - fill occasional missing days (holidays) with business‑calendar logic,  
   - document when issues roll and how yields are stitched.

This relatively simple dataset already exercises:

- structured vs semi‑structured data (raw API JSON → DataFrame),  
- identifiers, roll conventions, and corporate‑action‑like events,  
- and all four dimensions of data quality.

---

## 9. Key Takeaways

- Financial data is **broader than prices** – it includes identifiers, corporate actions, alternative data, and metadata about vendors and protocols.  
- Understanding **data types (structured / unstructured / semi‑structured)** and **sources** is a prerequisite to building robust models.  
- **Good data engineering practices** (identifiers, time‑zone alignment, adjustments, and quality checks) are as important as the choice of model in any serious fixed‑income or multi‑asset workflow.
