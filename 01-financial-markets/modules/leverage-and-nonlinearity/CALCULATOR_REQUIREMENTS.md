# Module 4: Leverage and Nonlinearity – Calculator Requirements

**Module:** Leverage and Nonlinearity  
**Course:** Financial Markets  
**Lesson 1 Scope:** Derivatives, Futures, Forwards, Options (payoffs and P&L)  
**Status:** Requirements Documented – Calculators To Be Built

---

## Executive Summary

This module requires calculators for **derivatives**: settlement timing, futures pricing and margin, forwards (e.g. currency hedging), and **options** (payoffs, P&L, moneyness, and sensitivities). All calculators should allow user inputs, show real-time calculations, and include step-by-step breakdowns where helpful.

**Main Calculator Categories (Lesson 1):**

1. **Settlement & Timing** – Stock T+1 settlement date; futures delivery/settlement date  
2. **Futures** – No-arbitrage futures price; futures P&L; margin account (initial, daily settlement, variation margin)  
3. **Forwards** – Currency forward hedging (value with/without hedge, gain/loss)  
4. **Options – Payoffs** – European call/put payoff; moneyness (ITM/ATM/OTM); strike comparison  
5. **Options – P&L** – Long/short call and put P&L including premium; break-even; optional P&L diagram  
6. **Options – Premium & Time Value** – Intrinsic value; premium = intrinsic + time value  
7. **Options – Strategy Comparison** – Shares vs options + savings (cost, interest, outcome comparison)  
8. **Options – Exercise & Settlement** – Call exercise cost/proceeds; cash settlement amount  
9. **Volatility (Optional)** – Historical volatility from returns (precursor to option pricing)

---

## 1. Settlement & Timing

### 1.1 Stock Settlement Date Calculator (T+1)

**Purpose:** Given a trade date, compute the settlement date under U.S. T+1 (one business day after trade).

**Inputs:**
- Trade date (calendar date)

**Outputs:**
- Settlement date (next business day; optionally account for weekends; holiday calendar optional for later)

**Notes:** Simple date logic; weekend handling (e.g. Fri → Mon). Holiday calendar can be Phase 2.

---

### 1.2 Futures Settlement/Delivery Date Calculator

**Purpose:** Given trade date and contract delivery month/specification, show settlement or delivery date (simplified rules per contract type).

**Inputs:**
- Trade date  
- Delivery month (or contract code)  
- (Optional) Exchange rules summary

**Outputs:**
- Settlement/delivery date (or last trading day if different)

**Notes:** Can start with a single contract type (e.g. gold December) and expand.

---

## 2. Futures

### 2.1 Basic Futures Price Calculator (No-Arbitrage)

**Purpose:** Compute theoretical no-arbitrage futures price for a given underlying and time to expiration.

**Formula (cost-of-carry, simplified):**
```
F = S × e^{(r - q) × T}
```
Where: F = futures price, S = spot price, r = risk-free rate, q = dividend yield (or storage cost/convenience yield for commodities), T = time to expiration (years).

**Inputs:**
- Spot price (S)  
- Risk-free rate (r)  
- Time to expiration (years or days)  
- (Optional) Dividend yield (q) or storage cost / convenience yield

**Outputs:**
- Theoretical futures price (F)  
- Short step-by-step (e.g. S, then growth factor, then F)

**Example:** S = 100, r = 4%, T = 0.25, q = 0 → F ≈ 101.01 (illustrative).

---

### 2.2 Futures Profit/Loss Calculator

**Purpose:** Compute P&L from a futures position (long or short) between entry and exit/settlement.

**Formula:**
- Long: P&L = (Exit price − Entry price) × Contract size × Number of contracts  
- Short: P&L = (Entry price − Exit price) × Contract size × Number of contracts  

**Inputs:**
- Entry (futures) price  
- Exit/settlement price  
- Contract size (e.g. 100 oz for gold)  
- Number of contracts  
- Position: Long / Short  

**Outputs:**
- Total P&L (currency)  
- P&L per contract  
- Step-by-step: price change × size × contracts  

**Example:** Long 3 gold futures, 100 oz each; entry $2,370, exit $2,380 → 3 × 100 × (2,380 − 2,370) = $3,000.

---

### 2.3 Futures Margin Account Calculator

**Purpose:** Show initial margin, daily P&L, margin balance, excess/withdrawal, and variation margin calls (marking to market).

**Inputs:**
- Initial futures price  
- Contract size  
- Number of contracts  
- Initial margin (amount)  
- Maintenance margin (amount or % of initial)  
- Sequence of daily closing futures prices (or one price at a time for “next day” simulation)

**Outputs (per day):**
- Daily P&L  
- Margin balance after P&L  
- Excess over initial margin (withdrawable)  
- Shortfall below maintenance margin → “Variation margin call” and required deposit  

**Summary:**
- Total P&L over period  
- Final margin balance  
- Number of margin calls  

**Example (from lesson):** 3 gold contracts, 100 oz, initial $2,370, initial margin $300,000. Day 1 close $2,350 → loss $6,000, balance $294,000. Day 2 close $2,380 → gain $9,000, balance $303,000, excess $3,000.

---

## 3. Forwards

### 3.1 Currency Forward Hedging Calculator

**Purpose:** Compare unhedged vs hedged value of a foreign-currency receipt using a forward, and show P&L under different future spot rates.

**Inputs:**
- Notional amount (foreign currency, e.g. 40,000,000 EUR)  
- Current spot rate (e.g. 1 EUR = 1.08 USD)  
- Forward rate (e.g. 1.077 USD per 1 EUR)  
- (Optional) One or more “future spot” scenarios (e.g. 1.00, 1.10)  

**Outputs:**
- Unhedged value at current spot (e.g. 40M × 1.08 = 43.2M USD)  
- Hedged value (locked-in) using forward (e.g. 40M × 1.077 = 43.08M USD)  
- For each scenario: value if unhedged vs hedged; gain/loss from hedging  

**Example (from lesson):** PQM receives 40M EUR in 4 months; forward sell at 1.077 USD/EUR; show 43.08M locked in; if spot goes to 1.00, unhedged = 40M, hedged = 43.08M (benefit of hedge); if spot 1.10, unhedged = 44M, hedged = 43.08M (opportunity cost).

---

## 4. Options – Payoffs

### 4.1 European Call and Put Payoff Calculator

**Purpose:** Compute European call and put payoffs at expiration.

**Formulas:**
- Call payoff = max{S_T − K, 0}  
- Put payoff = max{K − S_T, 0}  

**Inputs:**
- Option type: Call / Put  
- Strike price (K)  
- Stock price at expiration (S_T)  

**Outputs:**
- Payoff value  
- Moneyness: In the money / At the money / Out of the money  
- Optional: same for both call and put for comparison  

**Example:** K = 100, S_T = 105 → Call payoff = 5, ITM; Put payoff = 0, OTM.

---

### 4.2 Strike Price Impact (Comparative Payoff) Calculator

**Purpose:** Compare payoffs for the same option type across multiple strikes (and same S_T).

**Inputs:**
- Option type: Call / Put  
- Stock price at expiration (S_T)  
- Two or more strike prices (e.g. K = 110, K = 120)  

**Outputs:**
- For each K: payoff, moneyness  
- Table or bar comparison  
- Highlights “best” strike for payoff (lowest K for call, highest K for put, for this S_T)  

**Example (from lesson):** S_T = 118; K = 110 → call payoff $8 (ITM); K = 120 → payoff $0 (OTM).

---

### 4.3 Option Intrinsic Value / Moneyness Calculator

**Purpose:** Classify option as ITM/ATM/OTM and compute intrinsic value (payoff if exercisable now).

**Inputs:**
- Option type: Call / Put  
- Current stock price (S)  
- Strike price (K)  

**Outputs:**
- Moneyness: ITM / ATM / OTM  
- Intrinsic value: max(S − K, 0) for call, max(K − S, 0) for put  
- Short explanation (e.g. “Call ITM because S > K”)  

**Notes:** No time value; only classification and intrinsic value.

---

## 5. Options – P&L

### 5.1 Options Payoff and P&L Calculator (Long/Short, Call/Put)

**Purpose:** Single calculator for payoff and P&L for any combination of long/short and call/put.

**Formulas:**
- Long call P&L = max{S_T − K, 0} − premium  
- Short call P&L = −max{S_T − K, 0} + premium  
- Long put P&L = max{K − S_T, 0} − premium  
- Short put P&L = −max{K − S_T, 0} + premium  

**Inputs:**
- Option type: Call / Put  
- Position: Long / Short  
- Strike (K)  
- Stock price at expiration (S_T)  
- Premium (paid for long, received for short; one field with sign or “paid”/“received”)  

**Outputs:**
- Payoff (before premium)  
- P&L (after premium)  
- Break-even S_T (K + premium for long call, K − premium for long put; analogous for short)  
- Optional: P&L diagram (payoff/P&L vs S_T for a range)  

**Example:** Long call, K = 100, premium = 5, S_T = 108 → Payoff = 8, P&L = 8 − 5 = 3; break-even = 105.

---

### 5.2 Long/Short Call and Put P&L Diagrams (4-Quadrant Visualizer)

**Purpose:** Show payoff or P&L vs stock price for long call, long put, short call, short put (e.g. 2×2 grid).

**Inputs:**
- Strike (K)  
- Premium (for P&L version)  
- Range of S_T (e.g. 80–120)  

**Outputs:**
- Four plots: Long Call, Long Put, Short Call, Short Put  
- Optional: toggle Payoff vs P&L  
- Break-even lines and strike line  

**Notes:** Reinforces zero-sum (long call vs short call mirror).

---

## 6. Options – Premium and Time Value

### 6.1 Option Premium Decomposer (Intrinsic + Time Value)

**Purpose:** Given premium and intrinsic value, compute time value; or given premium and time value, compute intrinsic; validate premium = intrinsic + time value.

**Formula:** Premium = Intrinsic Value + Time Value  

**Inputs:**
- Two of: Premium, Intrinsic Value, Time Value  
- (Optional) Option type, S, K to compute intrinsic if not provided  

**Outputs:**
- The third value (Premium, Intrinsic, or Time Value)  
- Check: Premium = Intrinsic + Time Value  
- Note: Premium and Time Value should be ≥ 0; if not, flag (e.g. arbitrage / data issue)  

**Example:** Premium = 6, Intrinsic = 2 → Time Value = 4.

---

## 7. Options – Strategy Comparison

### 7.1 Shares vs Call Option + Savings Calculator

**Purpose:** Compare “buy 100 shares” vs “buy call on 100 shares and put rest in savings” (cost, interest, and optional outcome at one S_T).

**Inputs:**
- Number of shares (e.g. 100)  
- Current stock price  
- Call premium per share (for contract covering that many shares)  
- Savings (risk-free) rate  
- (Optional) Horizon (e.g. 1 year) and S_T at horizon for payoff comparison  

**Outputs:**
- Cost of buying shares outright  
- Cost of buying options (e.g. 100 × premium per share)  
- Cash remaining for savings  
- Interest earned on savings over horizon  
- (Optional) At given S_T: share position value vs option payoff + savings; which is better  

**Example (from lesson):** 100 shares at $100 → $10,000. Call $11/share → $1,100; deposit $8,900 at 4% → $356 interest. Compare final wealth at S_T = 110, etc.

---

## 8. Options – Exercise and Settlement

### 8.1 Call Option Exercise Profit/Loss Calculator

**Purpose:** After exercising a call (e.g. MNQ June 60), compute cost to acquire shares, proceeds if sold at current market price, and P&L (option premium can be included).

**Inputs:**
- Strike price  
- Shares per contract (e.g. 100)  
- Current market price of stock (or sale price)  
- (Optional) Premium paid for the option  

**Outputs:**
- Cost to acquire shares (K × shares)  
- Proceeds if sold at market (market × shares)  
- P&L from exercise-and-sell (before premium)  
- P&L after premium (if premium provided)  

**Example:** K = 60, 100 shares, market = 68 → cost 6,000, proceeds 6,800, P&L = 800; if premium = 500, net = 300.

---

### 8.2 Cash Settlement Amount Calculator

**Purpose:** Compute cash received at settlement for a cash-settled option (e.g. payoff per share × shares minus fees).

**Inputs:**
- Payoff per share (or S_T and K and option type to compute payoff)  
- Number of shares (contract size, e.g. 100)  
- (Optional) Commissions/fees  

**Outputs:**
- Gross cash settlement (payoff × shares)  
- Less fees  
- Net cash received  

**Example:** $8 per share, 100 shares, fees $20 → gross $800, net $780.

---

## 9. Volatility and Option Pricing (Precursor)

### 9.1 Historical Volatility Calculator

**Purpose:** Compute annualized historical volatility (e.g. standard deviation of log returns) from a series of prices or returns.

**Inputs:**
- Historical prices (or daily/weekly returns)  
- (Optional) Period (e.g. annualization factor: 252 days, 52 weeks)  

**Outputs:**
- Volatility (annualized, e.g. 20%)  
- Optional: time series of returns, histogram  

**Notes:** Supports “most important input” for option pricing; no Black–Scholes yet.

---

### 9.2 Option Pricing Calculator (Black–Scholes or Binomial) – Future

**Purpose:** Price European call and put using volatility and other inputs (S, K, T, r, q). To be added when option pricing is formally taught.

**Inputs:** S, K, T, r, q, volatility (σ).  
**Outputs:** Call price, put price; optional: Greeks.  
**Status:** Defer to later lesson/course when derivation is covered.

---

## Lesson 2: Leverage and Nonlinearity

### L2.1 Leveraged Return Calculator

**Purpose:** Compute leveraged return (and dollar profit/loss) when investing with cash and borrowed funds.

**Formula:**
```
leveraged return (%) = (amount invested + amount borrowed) / amount invested × raw return (%)
profit/loss = total investment × raw return (%)
```

**Inputs:**
- Cash invested (amount invested)  
- Amount borrowed  
- Raw return (%) – positive for gain, negative for loss  

**Outputs:**
- Total investment (cash + borrowed)  
- Dollar profit or loss  
- Leveraged return (%) on cash  
- Optional: leverage ratio (total / cash)  

**Example:** $5,000 cash, $95,000 borrowed, raw return 10% → total $100,000, profit $10,000, leveraged return 200%. Raw return −10% → loss $10,000, leveraged return −200%.

**Notes:** Financing cost can be added as optional input (subtract from profit or add to loss).

---

### L2.2 Straddle P&L Calculator (Long Straddle)

**Purpose:** Compute P&L, maximum loss, and break-even points for a long straddle (long call + long put, same strike and expiration).

**Formulas:**
- Call payoff = max{S_T − K, 0}; Put payoff = max{K − S_T, 0}  
- Combined payoff = call payoff + put payoff (one is always 0 at expiration)  
- Combined P&L = combined payoff − (call premium + put premium)  
- Max loss = call premium + put premium (occurs when S_T = K)  
- Upper break-even: S_T = K + (call premium + put premium)  
- Lower break-even: S_T = K − (call premium + put premium)  

**Inputs:**
- Strike (K)  
- Call premium (per share)  
- Put premium (per share)  
- Stock price at expiration (S_T) – single value or range for diagram  

**Outputs:**
- At given S_T: call payoff, put payoff, combined payoff, combined P&L  
- Maximum loss (total premiums)  
- Upper and lower break-even stock prices  
- Optional: P&L diagram (combined P&L vs S_T), showing V-shape, max loss at K, break-evens  

**Example:** K = 100, call premium = 3, put premium = 2. Max loss = 5; upper BE = 105; lower BE = 95. At S_T = 110: call payoff = 10, put payoff = 0, combined P&L = 10 − 5 = 5.

**Notes:** Can extend to short straddle (P&L = premiums − combined payoff; max profit at S_T = K).

---

### L2.3 Stocks vs Options + Leverage Comparison (Lesson 2 Extension)

**Purpose:** Compare three strategies when bullish: (1) buy stock with cash, (2) buy stock with financing (leveraged), (3) buy call option. Show return on capital for each given a raw return and (for options) outcome at expiration.

**Inputs:**
- Amount of cash available  
- Current stock price, number of shares (or total notional)  
- For leveraged: amount borrowed, raw return (%)  
- For option: strike, premium per share, S_T at expiration  

**Outputs:**
- Unleveraged: profit, return on cash  
- Leveraged: profit, leveraged return on cash  
- Option: payoff, P&L, return on premium  
- Side-by-side comparison  

**Notes:** Reinforces “three factors” (direction, timing, strike) and timing risk (option can expire worthless).

---

## Lesson 3: Home Equity as an Option

### L3.1 Home Equity Calculator (Merton-Style)

**Purpose:** Compute home equity (and lender shortfall) given home price and mortgage, using the Merton-style formula Home Equity = max{Home Price − Mortgage, 0}.

**Formula:**
```
Home Equity = max{Home Price − Mortgage, 0}
Lender receives = min{Home Price, Mortgage} (proceeds from sale or repayment)
Shortfall (if Home Price < Mortgage) = Mortgage − Home Price
```

**Inputs:**
- Home price (at sale or current market value)  
- Mortgage (amount owed)  

**Outputs:**
- Home equity (max{Price − Mortgage, 0})  
- Lender receives (home price if sold; or mortgage if repaid in full)  
- Shortfall to lender (if underwater)  
- Status: In the money (price > mortgage) / At the money / Underwater (price < mortgage)  

**Example:** Price = 90, Mortgage = 100 → Equity = 0, lender receives 90, shortfall = 10 (underwater).

**Notes:** Can add optional "Corporate Equity" mode: Equity = max{Asset_Final − Debt, 0} for Merton model (firm).

---

### L3.2 Mortgage Return on Down Payment (Leverage)

**Purpose:** Compute return on down payment when home price changes, given down payment % and price change %.

**Formula:**
```
Leverage ratio = 1 / (down payment fraction)  e.g. 20% down → 5× leverage
Return on down payment = Leverage ratio × raw return (%)
```

**Inputs:**
- Down payment (e.g. 20% or dollar amount and home price)  
- Raw return (%) – e.g. home price increase or decrease  

**Outputs:**
- Leverage ratio (e.g. 5 for 20% down)  
- Return on down payment (%)  
- Optional: dollar profit/loss on down payment  

**Example:** 20% down, 10% price increase → 5 × 10% = 50% return on down payment.

**Notes:** Reinforces Lesson 3 "Benefits" (mortgage as leverage). Carry costs can be optional input.

---

### L3.3 Lender Payoff (Mortgage as Short Put) – Optional

**Purpose:** Show lender (bond holder) payoff vs home price: payoff = −max{Mortgage − Home Price, 0} when price < mortgage, 0 when price ≥ mortgage.

**Inputs:** Mortgage (strike), home price (single value or range for diagram).  
**Outputs:** Lender payoff; optional diagram (payoff vs home price).  
**Notes:** Mirrors "Mortgage as a Short Put" figure; educational.

---

## Lesson 4: Option Strategies and Scenarios

### L4.1 Bull Call Spread P&L Calculator

**Purpose:** Compute P&L, max payoff, max P&L, and break-even for a bull call spread (long call at K1, short call at K2, K1 < K2, same expiration).

**Formulas:**
- Net premium = premium paid (K1) − premium received (K2)
- Payoff at T: max(S_T − K1, 0) − max(S_T − K2, 0). For S_T ≤ K1: 0; K1 < S_T < K2: S_T − K1; S_T ≥ K2: K2 − K1
- Max payoff = K2 − K1; max P&L = (K2 − K1) − net premium
- Break-even: S_T = K1 + net premium (when S_T − K1 = net premium)

**Inputs:** K1 (long call strike), K2 (short call strike), premium at K1, premium at K2, S_T (single value or range for diagram).  
**Outputs:** Net premium, payoff at S_T, P&L at S_T, max payoff, max P&L, break-even S_T; optional P&L diagram.  
**Example:** K1 = 100, K2 = 120, premiums 10 and 5 → net premium 5; max payoff 20; max P&L 15; break-even 105.

---

### L4.2 Put-Call Parity / Synthetic Stock (Conceptual)

**Purpose:** Show that long call + short put (same K, T) has the same payoff as long stock − K in cash at T (payoff S_T − K). Optional: if user enters “cost” of Portfolio A and Portfolio B, indicate arbitrage if costs differ.

**Inputs:** Strike K, stock price at expiration S_T (or range). Optional: cost of Portfolio A (call − put), cost of Portfolio B (stock − bond PV).  
**Outputs:** Payoff of (call − put) = S_T − K for all S_T; comparison to (stock − K). If costs entered and unequal, show arbitrage (sell expensive, buy cheap, pocket difference).  
**Notes:** Educational; full put-call parity formula (with discounting) can be added in a later course.

---

## Implementation Notes

- **Tech:** TypeScript; offline-capable; no heavy frameworks (per project rules).  
- **UI:** Inputs with labels, clear outputs, “step-by-step” expandable where useful.  
- **Validation:** Sensible ranges (e.g. S_T, K > 0; 0 ≤ premium; weights sum to 1 where applicable).  
- **Error messages:** User-friendly (no raw API/stack traces).  
- **Examples:** Use numbers from the study guide (e.g. gold margin, PQM forward, MNQ exercise, FGH call vs shares) as default or sample inputs.

---

## Priority Order (Suggested)

1. **European Call/Put Payoff** – Core formulas.  
2. **Options P&L (Long/Short, Call/Put)** – Payoff + premium + break-even.  
3. **Futures P&L** – Simple and frequently used.  
4. **Futures Margin Account** – Directly from lesson example.  
5. **Option Intrinsic / Moneyness** – Quick and educational.  
6. **Currency Forward Hedging** – Real-world application.  
7. **Shares vs Options + Savings** – Strategy comparison.  
8. **Stock Settlement (T+1)** – Simple utility.  
9. **Futures Price (No-Arbitrage)** – Foundation for pricing.  
10. **Premium Decomposer, Strike Comparison, Exercise P&L, Cash Settlement** – As time permits.  
11. **P&L Diagram Visualizer** – High educational value.  
12. **Historical Volatility** – When moving toward option pricing.  
13. **Leveraged Return (Lesson 2)** – Cash + borrowed, raw return → leveraged return and P&L.  
14. **Straddle P&L (Lesson 2)** – Long straddle max loss, break-evens, P&L at S_T; optional diagram.  
15. **Home Equity (Lesson 3)** – max{Price − Mortgage, 0}; lender shortfall; underwater status.  
16. **Mortgage Return on Down Payment (Lesson 3)** – Leverage ratio × raw return.  
17. **Bull Call Spread P&L (Lesson 4)** – Net premium, payoff, max P&L, break-even; optional diagram.  
18. **Put-Call Parity / Synthetic Stock (Lesson 4)** – Payoff S_T − K; optional arbitrage indicator.

---

*Last updated: Lessons 1–4 (derivatives, leverage, straddle, home equity, option strategies, arbitrage).*
