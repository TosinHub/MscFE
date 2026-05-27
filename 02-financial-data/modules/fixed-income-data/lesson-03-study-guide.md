---
course: 02-financial-data
module: 1
module_title: Fixed Income Data
lesson: 3
lesson_title: Government Bond Yield Curve Analysis
reading_time_minutes: 60
prior_knowledge:
  - U.S. Treasury bonds and CMT yields
  - yield curve (Lesson 2)
  - linear algebra (vectors, matrices, eigenvalues)
  - basic Python (pandas, plotting)
keywords:
  - risk-free rate
  - credit spread
  - bond price-yield curve
  - convexity
  - term structure
  - polynomial fitting
  - Nelson-Siegel
  - cubic spline
  - yield curve fitting
---

# Government Bond Yield Curve Analysis

Lesson 2 showed how to **obtain** U.S. Treasury yield data from FRED and explore it over time. This lesson focuses on **fitting and interpreting** the yield curve: risk-free rates in pricing, **volatility** of yields by maturity, the **price–yield** relationship, and **curve-fitting** methods (polynomials, **Nelson–Siegel**, **cubic splines**).

**Notebook work:** The Python implementations (FRED pulls, plots, Nelson–Siegel, splines) are meant to be stepped through in your **local Jupyter notebook**—this document is the conceptual and mathematical companion.

---

## 1. Risk-Free Interest Rates and Credit Spreads

### 1.1 Credit risk

- **Credit risk** is the risk that the issuer of a bond **defaults** or fails to pay as promised.  
- Issuers with **stronger credit ratings** can typically borrow at **lower** interest rates than weaker issuers, all else equal.

### 1.2 Why Treasuries are the “risk-free” benchmark

- **U.S. Treasury** obligations are treated in industry practice as the standard **risk-free** reference for pricing and discounting, because default risk on sovereign U.S. debt is considered negligible for modeling purposes.  
- Debates exist about whether any rate is *truly* risk-free, but for bond math and curve fitting, **Treasury yields** are the usual anchor.

### 1.3 Credit spread and excess return

- **Credit spread** (or **credit premium**): the difference between the yield on a **corporate** bond and the yield on a **government** bond of the **same maturity**.  
- Compensates investors for bearing **credit** and often **liquidity** risk.  
- **Excess return** (over Treasuries) is sometimes used interchangeably with the idea of earning extra yield for taking non-government risk.

> **Mini-example**  
> If a 5-year corporate yields **4.5%** and the 5-year Treasury yields **3.0%**, the credit spread is about **150 bps** (1.5 percentage points).

---

## 2. Volatility of U.S. Treasury Yields

Using the same **FRED** CMT series as in Lesson 2 (e.g. `DGS1MO` … `DGS30`), you can compute **time-series volatility** of each maturity’s yield (e.g. **standard deviation** of daily or weekly changes, or of levels—be consistent with the course definition).

### 2.1 Typical pattern (term structure of volatility)

- **Short-maturity** Treasury yields often exhibit **higher** standard deviation than **long-maturity** yields over long samples.  
- Intuition: short rates are **heavily influenced by monetary policy** and expectations, which move a lot; long rates embed **long-horizon expectations** and mean reversion, and can be smoother.

A plot of **standard deviation vs. maturity** therefore often **declines** as maturity increases (with possible **wiggles** at certain maturities due to liquidity or issuance patterns—e.g. 20-year vs 30-year).

### 2.2 Why it matters

- **Risk management:** hedging and VaR depend on how much each point on the curve moves.  
- **Curve fitting:** noisy short-end data may need different weighting or smoothing than the long end.

---

## 3. Treasury Bond Price–Yield Relationship

### 3.1 Non-linear and inverse

From the bond pricing formula, **price** and **yield** are linked **non-linearly**:

- When **yield rises**, **price falls**, and vice versa (**inverse** relationship).  
- The relationship is **not** a straight line: it is **convex** (the **price–yield curve** bends).

### 3.2 Graphical picture

- **Horizontal axis:** yield.  
- **Vertical axis:** price.  
- The curve slopes **downward** as yield increases; its **curvature** is **convex** toward the origin.  
- A **tangent line** at a point on the curve is the linear approximation behind **duration** (first-order sensitivity of price to yield).  
- **Convexity** captures the **second-order** effect: for the same yield move, price changes are not symmetric; convexity improves the approximation for **large** yield moves.

### 3.3 Same yield change, different price impact

- At **low yield** levels, the curve is often **steeper**: a given change in yield maps to a **larger** price change.  
- At **high yield** levels, the same yield change can map to a **smaller** price change.  
- So **interest-rate risk** (in price terms) depends on **where** you are on the curve—not only on duration.

---

## 4. Polynomial Fitting for the U.S. Treasury Yield Curve

### 4.1 Term structure

- The **yield curve** describes how **yield** relates to **time to maturity** for bonds of similar credit quality (here, Treasuries).  
- That relationship is the **term structure** of interest rates.  
- Estimating a smooth curve through **observed** points (e.g. CMT rates on a given day) is central to **pricing** and **risk** (interpolating yields at maturities you do not observe directly).

### 4.2 Polynomial regression (concept)

- **Polynomial fitting:** model the **yield** (or a transform of it) as a polynomial in a **single** explanatory variable—often **maturity** \(x\) (sometimes coded in years or months consistently).  
- A generic form:

\[
y = \beta_0 + \beta_1 x + \beta_2 x^2 + \beta_3 x^3 + \cdots + \beta_n x^n
\]

- You choose degree \(n\) and estimate \(\beta\)’s by **least squares** against observed \((x_i, y_i)\) points.

### 4.3 Caveats

- Polynomials can **oscillate** or behave badly **between** knots if degree is high or data are sparse.  
- **Extrapolation** beyond the longest observed maturity is **unreliable**.  
- For production work, practitioners often prefer **Nelson–Siegel** or **spline** methods (below).

---

## 5. Nelson–Siegel Model (Smooth Yield Curve)

- The **Nelson–Siegel** (and **Svensson** extension) model represents the forward or spot curve with a **small** set of parameters that produce **economically interpretable** shapes (level, slope, curvature).  
- A fitted **NS** curve gives a smooth function of maturity—useful for visualization and for generating yields at intermediate maturities without a high-degree polynomial.

Your course notebook typically plots something like **“Figure 4: NS Model Result”**: a smooth **yield vs. maturity** curve over a dense grid (e.g. maturities from 0.5 to 30 years).

*(Parameter estimation and code are left for your local notebook.)*

---

## 6. Cubic Spline Fitting of the Yield Curve

### 6.1 Idea

- **Cubic spline** interpolation fits **piecewise cubic** polynomials between **knots** (observed maturities), with **continuity** of the function, **first derivative**, and usually **second derivative** at interior knots.  
- It is a standard way to get a **smooth** yield curve that **passes through** (or near) market quotes.

### 6.2 Small example (four points, three cubics)

Suppose you use four maturities \(t = (2, 5, 10, 30)\) years and corresponding yields \(y = (1.56, 1.63, 1.83, 2.28)\) in percent on a given day.

- You have **three** intervals, hence **three** cubics:

\[
f(x) = a_1 x^3 + b_1 x^2 + c_1 x + d_1 \quad \text{on } [2,5]
\]

(and similarly for \([5,10]\) and \([10,30]\) with coefficients \((a_2,b_2,c_2,d_2)\), \((a_3,b_3,c_3,d_3)\)).

- **Twelve** unknowns → need **twelve** independent equations:

  1. **Interpolation:** each cubic passes through its two endpoints → **six** equations (values at \(x = 2,5,5,10,10,30\)).  
  2. **Smoothness at interior knots** (\(x = 5\) and \(x = 10\)): first derivatives match → **two** equations; second derivatives match → **two** more.  
  3. **Boundary conditions** (e.g. natural spline: second derivative zero at endpoints, or other conventions) → **two** more.

- **First-derivative continuity at \(x = 5\)** between the first and second cubic looks like:

\[
3a_1(5)^2 + 2b_1(5) + c_1 = 3a_2(5)^2 + 2b_2(5) + c_2
\]

(derivative of \(a x^3 + b x^2 + c x + d\) is \(3a x^2 + 2b x + c\)).

### 6.3 Course note (Lesson 4 cross-reference)

- In **Lesson 4** (quadratic spline application), check the course errata: in the **large matrix** formulation, the **coefficient vector** should appear on the **left-hand side** of the linear system as stated in the corrected note—not on the right-hand side as in an earlier version.

---

## 7. Worked Example — Interpreting One Day’s Curve (2020-01-10)

On **2020-01-10**, sample CMT yields (percent) might look like:

| Maturity | Approx. yield |
|----------|----------------|
| 1M | 1.52 |
| 3M | 1.54 |
| 6M | 1.55 |
| 1Y | 1.53 |
| 2Y | 1.56 |
| 3Y | 1.59 |
| 5Y | 1.63 |
| 7Y | 1.74 |
| 10Y | 1.83 |
| 20Y | 2.14 |
| 30Y | 2.28 |

- **Shape:** generally **upward-sloping** (normal curve), with a steeper rise from **10Y** to **30Y**.  
- **Fitting:** polynomial, Nelson–Siegel, or cubic spline each produces a **smooth** curve through or near these points; the choice affects **stability** between knots and **behavior** at the ends.

---

## 8. Key Takeaways

1. **Treasuries** anchor **risk-free** discounting; **credit spread** separates corporate from government yields at the same maturity.  
2. **Short-end** Treasury yields are often **more volatile** than long-end yields when measured by standard deviation over long samples.  
3. **Price vs. yield** is **inverse** and **convex**; duration is a **linear** approximation; **convexity** refines large moves.  
4. **Term structure** analysis supports pricing and risk; **polynomial**, **Nelson–Siegel**, and **cubic splines** are standard ways to **fit** a smooth yield curve to discrete quotes.  
5. **Cubic splines** tie together **interpolation** and **smoothness** via linear systems for the coefficients; match **derivative** conditions at knots carefully (quiz-style checks).  
6. **Python:** implement FRED pulls, volatility-by-maturity plots, and curve fits in your **local notebook** step by step after this reading.

---

*Lesson 3 — Government Bond Yield Curve Analysis. Aligns with WQU Financial Data module; code cells omitted here by design.*
