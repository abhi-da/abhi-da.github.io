---
layout: single
title: "Samuelson-Diamond Overlapping Generations Model"
date: 2026-12-10
subject: "Macroeconomics I"
toc: true
wide: true
order: 4
---
<style>
  /* Override theme container limits for screen view */
  body, 
  main, 
  article, 
  .container, 
  .wrapper, 
  .content, 
  .post-content {
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 auto !important;
  }
  table {
    width: 100% !important;
    display: table !important;
  }

  .back-btn {
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background-color 0.2s ease;
  }

  .back-btn:first-child {
    background-color: transparent;
    color: #555;
    border-color: #ccc;
  }
  .back-btn:first-child:hover {
    background-color: #f0f0f0;
    color: #000;
  }

  .back-btn:last-child {
    background-color: #2563eb;
    color: #ffffff;
  }
  .back-btn:last-child:hover {
    background-color: #1d4ed8;
  }

  @media print {
    @page {
      margin: 0.5in;
    }
    .no-print {
      display: none !important;
    }
  }
</style>

<div class="no-print" style="display: flex; gap: 10px; margin-bottom: 20px;">
  <button class="back-btn" onclick="history.back()">← Back</button>
  <button class="back-btn" onclick="window.print()">📄 Download as PDF</button>
</div>

---


# The Samuelson-Diamond Overlapping Generations Model

**Optimising Households with Finite Lives, and Why Dynamic Inefficiency Returns**

*Notes, Macroeconomics I. Follows Mausumi Das, Lecture Notes (DSE, 2019), with additional derivations and examples.*

---

**Contents**

- Mathematical Preliminaries
- 1  Where OLG Fits: Solow, RCK and OLG
- 2  The Economy
- 3  The Household's Problem
- 4  How Saving Responds to Wages and the Interest Rate
- 5  Aggregation and the Law of Motion of Capital
- 6  Existence of a Unique Perfect Foresight Path
- 7  Dynamics: What Can Go Wrong
- 8  The Steady State and the Golden Rule
- 9  A Closed-Form Case: Log Utility and Cobb-Douglas
- 10  Why Dynamic Inefficiency Reappears
- 11  Policy: A Role for the Government
- 12  Worked Numerical Example
- 13  Practice Questions and Solutions
- Summary

---

## Mathematical Preliminaries

### A. Normal goods, income effects and substitution effects

When the price of a good falls, two things happen.

- **Substitution effect:** the consumer shifts towards the good that became relatively cheaper.
- **Income effect:** the fall in price makes the consumer effectively richer, so consumption of every normal good rises.

For a *normal good*, a rise in income raises consumption. The net response to a price change depends on which effect is bigger.

### B. Intertemporal choice

A consumer who lives for two periods chooses consumption in the first period ($$c^1$$) and the second period ($$c^2$$). The **relative price** of second-period consumption in terms of first-period consumption is $$1/(1+\text{return})$$. A higher return makes future consumption cheaper, so it triggers both effects above.

### C. Implicit difference equations and phase lines

A difference equation $$k_{t+1} = G(k_t)$$ is **explicit** if $$k_{t+1}$$ appears only on the left. The **phase line** plots $$k_{t+1}$$ against $$k_t$$. A **steady state** is a point where the phase line crosses the 45° line ($$k_{t+1}=k_t$$). It is **stable** if the phase line has slope less than one in absolute value there.

If $$k_{t+1}$$ also appears on the right-hand side, the equation is **implicit**: for a given $$k_t$$ it may have no solution, one solution or several, and we first need to check that the model determines $$k_{t+1}$$ uniquely.

### D. Perfect foresight

Agents choose saving today knowing that its payoff depends on a future interest rate $$r_{t+1}$$. **Perfect foresight** (rational expectations without uncertainty) means they forecast it correctly: $$r^e_{t+1} = r_{t+1}$$ in every period.

### E. Pareto efficiency and the welfare theorems

An allocation is Pareto efficient if no feasible reallocation can make someone better off without hurting anyone else. The First Welfare Theorem says a competitive equilibrium is Pareto efficient under standard conditions. One of those conditions, easy to forget, is that the **value of the economy's total resources is finite** (see the Ramsey-Cass-Koopmans note, Section 9).

---

## 1  Where OLG Fits: Solow, RCK and OLG

The Solow model has a fixed saving rate. Two frameworks replace it with **optimising** households:

1. **Ramsey-Cass-Koopmans (RCK):** households live forever and plan over an **infinite** horizon.
2. **Samuelson-Diamond overlapping generations (OLG):** households live a **finite** number of periods (usually two) and plan over that finite life.

Samuelson (1958) built the first OLG model for a pure-exchange economy. Diamond (1965) added production with capital.

The difference between a finite and an infinite planning horizon looks innocent, but it changes the conclusions:

| Question | Solow | RCK | OLG |
|---|---|---|---|
| Saving decided by | rule of thumb $$s$$ | optimising dynasty | optimising young household |
| Unique, stable steady state? | Yes | Yes (saddle path) | **Not guaranteed** |
| Always dynamically efficient? | No | **Yes** | **No** |
| Role for government in raising efficiency | none intrinsic | none | **yes** |

Because OLG breaks the neoclassical growth conclusions even though its production side is the same, it is not usually called a "neoclassical growth model".

---

## 2  The Economy

### 2.1  Production: identical to Solow

The economy starts period $$t$$ with capital $$K_t$$ and labour force $$N_t$$. All firms use the same neoclassical technology, which aggregates to

$$Y_t = F(K_t, N_t).$$

Competitive factor markets give

$$w_t = F_N(K_t, N_t), \qquad r_t = F_K(K_t, N_t).$$

**Notation warning.** Here $$r_t$$ is the **gross rental rate** of capital, i.e. the marginal product of capital. The return that a saver actually earns on one unit of saving is $$1 + r_t - \delta$$, so the **net interest rate** is $$r_t - \delta$$. (In the RCK note $$r$$ was defined net of depreciation, so $$r_{RCK} = r_{OLG}-\delta$$.)

In intensive form, with $$k_t = K_t/N_t$$ and $$f(k) = F(k,1)$$:

$$w_t = f(k_t) - k_t f'(k_t), \qquad r_t = f'(k_t).$$

### 2.2  People: two overlapping generations

- Every person lives exactly **two periods**: youth and old age.
- Those born at the start of period $$t$$ are **generation $$t$$**. They are young in $$t$$ and old in $$t+1$$.
- In period $$t$$ the population is **two** successive generations: $$L_t = N_t + N_{t-1}$$.
- Each generation is larger than the last by a factor $$1+n$$:

$$N_{t+1} = (1+n)N_t.$$

- Because only the young work, the **labour force** in period $$t$$ is just $$N_t$$, even though total population is $$L_t$$.

![Overlapping generations timeline]({{ '/assets/images/notes/olg_0_timeline.svg' | relative_url }}){: .align-center}

*Figure 1. Overlapping generations. Each generation is young for one period and old for the next. In period $$t$$ the young supply labour and save, and the old consume the savings (with interest) they made in period $$t-1$$. Because the chain of generations has no last member and no one ever trades with the unborn, the First Welfare Theorem can fail.*

### 2.3  The life cycle

A member of generation $$t$$:

- is born with one unit of labour and **no capital** (no bequests, see below);
- works only when young, supplying labour inelastically at wage $$w_t$$;
- spends part of the wage and **saves** the rest, $$s_t$$;
- when old, does not work. Their only income is the return on saving, so they are **capital owners** in old age: workers when young, capitalists when old;
- cares only about **their own** consumption. Agents are **selfish**: they do not value their children's utility, so they **leave no bequest**.

This last assumption (no parental altruism) is the key behavioural difference from RCK and drives the results in Section 10.

---

## 3  The Household's Problem

### 3.1  Preferences

Lifetime utility of generation $$t$$:

$$U(c^1_t, c^2_{t+1}) = u(c^1_t) + \beta\, u(c^2_{t+1}), \qquad 0<\beta<1,$$

where $$c^1_t$$ is consumption when young (in period $$t$$), $$c^2_{t+1}$$ is consumption when old (in period $$t+1$$), and $$\beta = 1/(1+\rho)$$ with $$\rho$$ the pure rate of time preference. Assume $$u'>0$$, $$u''<0$$, $$\lim_{c\to 0}u'(c) = \infty$$, $$\lim_{c\to\infty}u'(c) = 0$$.

### 3.2  Budget constraints

Young:

$$c^1_t + s_t = w_t.$$

Old:

$$c^2_{t+1} = (1 + r_{t+1} - \delta)\,s_t.$$

Substitute out $$s_t$$ to get the **lifetime budget constraint**:

$$\boxed{\,c^1_t + \frac{c^2_{t+1}}{1 + r_{t+1} - \delta} = w_t\,}$$

The price of old-age consumption in terms of youth consumption is $$1/(1+r_{t+1}-\delta)$$.

### 3.3  First-order condition

Maximise $$U$$ subject to the lifetime budget constraint. The Lagrangian conditions give

$$\boxed{\,\frac{u'(c^1_t)}{u'(c^2_{t+1})} = \beta\,(1 + r_{t+1} - \delta)\,}$$

**Interpretation.** The left side is the marginal rate of substitution between youth and old-age consumption. The right side is the discounted market return from postponing a unit of consumption. At the optimum the two are equal.

### 3.4  Optimal consumption and saving functions

Combining the FOC with the lifetime budget constraint gives solutions that depend on the wage and the **future** return:

$$c^1_t = \psi(w_t, r_{t+1}), \qquad c^2_{t+1} = \eta(w_t, r_{t+1}), \qquad s_t = w_t - \psi(w_t,r_{t+1}) \equiv \phi(w_t, r_{t+1}).$$

The young person saves before $$r_{t+1}$$ is known, so by perfect foresight (Preliminary D) they use the true $$r_{t+1}$$.

---

## 4  How Saving Responds to Wages and the Interest Rate

Let $$s_w = \partial\phi/\partial w_t$$ and $$s_r = \partial\phi/\partial r_{t+1}$$.

### 4.1  The wage effect: $$0<s_w<1$$

Since $$s_t = w_t - c^1_t$$,

$$s_w = 1 - \frac{\partial c^1_t}{\partial w_t}.$$

Differentiate the lifetime budget constraint with respect to $$w_t$$:

$$\frac{\partial c^1_t}{\partial w_t} + \frac{1}{1+r_{t+1}-\delta}\,\frac{\partial c^2_{t+1}}{\partial w_t} = 1.$$

If both $$c^1$$ and $$c^2$$ are **normal goods**, both derivatives are positive. So $$\partial c^1_t/\partial w_t\in(0,1)$$ and therefore

$$0 < s_w < 1.$$

**Interpretation.** A higher wage raises saving, but by less than the wage rise, because the young also consume more.

### 4.2  The interest-rate effect: the sign of $$s_r$$ is ambiguous

$$s_r = -\frac{\partial c^1_t}{\partial r_{t+1}}.$$

A rise in $$r_{t+1}$$ makes future consumption cheaper in terms of current consumption. Two effects act on $$c^1_t$$:

- **Substitution effect:** shift towards the cheaper good (future consumption). So $$c^1_t$$ **falls**, and saving **rises**.
- **Income effect:** the budget set expands, so consumption of both goods rises, including $$c^1_t$$. So saving **falls**.

Therefore

$$s_r \gtrless 0 \quad\text{according as}\quad \text{substitution effect} \gtrless \text{income effect}.$$

**Examples.**

- **Log utility** ($$u=\ln c$$): the two effects exactly cancel, so $$s_r=0$$. Saving is a constant fraction of the wage (see Section 9).
- **CRRA utility** with relative risk aversion $$\theta$$ (elasticity of intertemporal substitution $$1/\theta$$): $$s_r>0$$ if $$\theta<1$$ (substitution dominates), $$s_r=0$$ if $$\theta=1$$, $$s_r<0$$ if $$\theta>1$$ (income dominates).

---

![Substitution and income effects of a higher interest rate]({{ '/assets/images/notes/olg_1_budget_effects.svg' | relative_url }}){: .align-center}

*Figure 2. Why $$s_r$$ is ambiguous. A higher return rotates the budget line outwards. The substitution effect (A to B) lowers young-age consumption and raises saving; the income effect (B to C) raises young-age consumption and lowers saving. With log utility the two cancel exactly, so $$s_r=0$$. Drawn with $$\beta=0.5$$, wage 1 and the return rising from 1.0 to 1.7.*

## 5  Aggregation and the Law of Motion of Capital

### 5.1  Who gets which income

Total output is split between wages and capital income:

$$Y_t = w_tN_t + r_tK_t.$$

- **All wage income goes to the young** (they are the workers). Each young person consumes $$c^1_t$$ and saves $$s_t$$, so $$w_tN_t = c^1_tN_t + s_tN_t$$.
- **All capital income goes to the old.** The old own the capital stock $$K_t$$ (their savings from last period). They consume the rental income **and** the remaining undepreciated capital, so $$c^2_tN_{t-1} = r_tK_t + (1-\delta)K_t$$.

### 5.2  Aggregate consumption and saving

$$C_t = c^1_tN_t + c^2_tN_{t-1} = w_tN_t + r_tK_t - \underbrace{\big[s_tN_t - (1-\delta)K_t\big]}_{S_t}.$$

Aggregate saving $$S_t$$ has two parts: **positive** saving by the young ($$s_tN_t$$) and **negative** saving (dissaving) by the old, who consume their capital ($$-(1-\delta)K_t$$).

### 5.3  Capital in the next period

Goods-market clearing is $$C_t+I_t=Y_t$$ with $$I_t = K_{t+1}-(1-\delta)K_t$$. Together with the expression above this gives

$$K_{t+1} = s_tN_t.$$

**Interpretation.** Next period's capital stock is exactly what the current young saved. The old consume all of the current capital stock and leave nothing, so the whole of the next capital stock comes from the young. (Compare Solow, where the capital stock carries over.)

### 5.4  The dynamic equation

Divide by $$N_{t+1} = (1+n)N_t$$:

$$k_{t+1} = \frac{s_t}{1+n} = \frac{\phi(w_t, r_{t+1})}{1+n}.$$

Substitute $$w_t = f(k_t)-k_tf'(k_t)$$ and $$r_{t+1} = f'(k_{t+1})$$:

$$\boxed{\,k_{t+1} = \frac{\phi\big(w(k_t),\, r(k_{t+1})\big)}{1+n} \equiv \Phi(k_t, k_{t+1})\,}$$

This is the **basic dynamic equation of the OLG model**. Given $$k_0$$, it should trace out the path of the capital-labour ratio.

---

## 6  Existence of a Unique Perfect Foresight Path

### 6.1  The problem

The equation above is **implicit**: $$k_{t+1}$$ appears on both sides. The reason is perfect foresight, because saving depends on $$r_{t+1}=f'(k_{t+1})$$, which depends on $$k_{t+1}$$ itself. (With *static* expectations, $$r^e_{t+1}=r_t$$, the equation would be explicit and well-defined.)

For each $$k_t$$ we need exactly one $$k_{t+1}$$. If not, the future path of the economy is **indeterminate**.

### 6.2  A sufficient condition

Fix $$k_t=\bar k$$. A unique solution exists if the curve $$\Phi(\bar k, k_{t+1})$$, plotted against $$k_{t+1}$$, crosses the 45° line exactly once. This is guaranteed if the curve is flat or **downward sloping** in $$k_{t+1}$$:

$$\frac{\partial\Phi(\bar k, k_{t+1})}{\partial k_{t+1}} = \frac{1}{1+n}\,\frac{\partial\phi}{\partial r_{t+1}}\,\frac{dr_{t+1}}{dk_{t+1}} = \frac{s_r\, f''(k_{t+1})}{1+n}\;\le 0 .$$

Because $$f''<0$$, this holds whenever $$s_r\ge 0$$. The case $$s_r=0$$ (for example log utility) makes the curve exactly flat.

**Assumption.** We assume $$s_r \ge 0$$: the substitution effect is at least as strong as the income effect. (In the slides the condition is stated for the borderline case $$s_r=0$$.) Then a unique perfect-foresight path exists for every $$k_0>0$$.

---

## 7  Dynamics: What Can Go Wrong

### 7.1  The slope of the phase line

Totally differentiate $$(1+n)k_{t+1} = \phi(w(k_t), r(k_{t+1}))$$:

$$(1+n)\,dk_{t+1} = s_w\,\frac{dw_t}{dk_t}\,dk_t + s_r\,\frac{dr_{t+1}}{dk_{t+1}}\,dk_{t+1}.$$

Using $$dw/dk = -kf''(k)>0$$ and $$dr/dk = f''(k)<0$$:

$$\frac{dk_{t+1}}{dk_t} = \frac{s_w\,\big[-k_tf''(k_t)\big]}{(1+n) - s_r\, f''(k_{t+1})}.$$

With $$s_r\ge 0$$ the numerator and the denominator are both positive, so the phase line **slopes upwards**.

### 7.2  But the curvature is unrestricted

An upward-sloping phase line can still bend either way. Its curvature involves third derivatives of $$u$$ and $$f$$, whose signs are not pinned down by the neoclassical assumptions. The result:

- there may be **no** positive steady state;
- there may be **several**;
- a steady state may be **unstable**.

**Contrast with Solow.** In Solow, concavity of $$sf(k)$$ guaranteed a unique, globally stable steady state. Here, even though $$f$$ has diminishing returns and satisfies the Inada conditions, none of those guarantees survive. The reason is that saving is now a complicated function of $$w$$ and $$r$$, which both depend on $$k$$ in opposite directions: more capital raises the wage (raising saving) and lowers the return (which can lower or raise saving).

---

![Possible phase lines of the OLG model]({{ '/assets/images/notes/olg_3_dynamics_cases.svg' | relative_url }}){: .align-center}

*Figure 3. What can go wrong. The phase line $$k_{t+1}=\Phi(k_t)$$ need not be a tidy concave curve. Illustrative shapes (not computed from the model): (a) one stable steady state, as in Solow; (b) several steady states, with a poverty trap; (c) no positive steady state. Open circles are unstable.*

## 8  The Steady State and the Golden Rule

### 8.1  Steady-state conditions

A steady state $$k^*$$ satisfies

$$k^* = \frac{s^*}{1+n}\;\Longrightarrow\; s^* = (1+n)k^*,$$

with $$s^* = \phi(w(k^*), r(k^*))$$. In the steady state $$w$$ and $$r$$ are constant, so every generation has the same life-cycle consumption profile:

$$c^{1*} = w(k^*) - s^*, \qquad c^{2*} = (1+r(k^*)-\delta)\,s^*.$$

### 8.2  Per capita consumption

Population is $$N_t + N_{t-1} = N_t\,[1 + 1/(1+n)]$$. So per capita (average) consumption is a weighted average of young and old consumption:

$$c_t = \frac{c^1_tN_t + c^2_tN_{t-1}}{N_t+N_{t-1}} = \frac{(1+n)c^1_t + c^2_t}{1+(1+n)}.$$

(Multiply numerator and denominator by $$(1+n)/N_t$$.)

### 8.3  Derivation of steady-state per capita consumption

At the steady state:

$$c^* = \frac{(1+n)\,[w - s^*] + (1 + r - \delta)\,s^*}{2+n} = \frac{(1+n)w + (r-\delta-n)\,s^*}{2+n}.$$

Substitute $$s^* = (1+n)k^*$$:

$$c^* = \frac{(1+n)\big[\,w + (r-\delta-n)k^*\big]}{2+n} = \frac{(1+n)\big[\,w + rk^* - (n+\delta)k^*\big]}{2+n}.$$

Finally, by Euler's theorem $$w + rk = f(k)$$:

$$\boxed{\,c^* = \frac{1+n}{2+n}\,\Big[f(k^*) - (n+\delta)\,k^*\Big]\,}$$

This is the same expression as in Solow, scaled by the constant $$(1+n)/(2+n)$$.

### 8.4  The golden rule

Choose $$k^*$$ to maximise $$c^*$$:

$$\boxed{\,k_g:\quad f'(k_g) = n+\delta\,}$$

Equivalently, **$$r - \delta = n$$**: the net marginal product of capital equals the population growth rate.

### 8.5  Alternative definition of the golden rule

In a steady state every generation has the same consumption profile $$(c^{1*},c^{2*})$$ and hence the same lifetime utility $$U(c^{1*},c^{2*})$$. The steady state that **maximises the utility of a representative generation** is also characterised by $$f'(k_g)=n+\delta$$. So the two definitions (maximise average consumption, maximise steady-state utility of each generation) coincide.

### 8.6  Dynamic efficiency and inefficiency

- If $$k^*<k_g$$, i.e. $$f'(k^*)>n+\delta$$ (net return above $$n$$), the steady state is **dynamically efficient**.
- If $$k^*>k_g$$, i.e. $$f'(k^*)<n+\delta$$ (net return below $$n$$), the steady state is **dynamically inefficient**: there is too much capital, and reducing it would raise consumption of every generation.

---

## 9  A Closed-Form Case: Log Utility and Cobb-Douglas

To see all the objects at work, take

$$U = \ln c^1_t + \beta\ln c^2_{t+1}, \qquad f(k) = k^\alpha\ (0<\alpha<1), \qquad \delta = 1\ \text{(full depreciation)}.$$

### 9.1  Household solution

The lifetime budget is $$c^1_t + c^2_{t+1}/r_{t+1} = w_t$$ (since $$1+r-\delta = r$$). The FOC is

$$\frac{c^2_{t+1}}{c^1_t} = \beta\, r_{t+1}.$$

Substituting into the budget constraint:

$$c^1_t = \frac{w_t}{1+\beta}, \qquad s_t = \frac{\beta}{1+\beta}\,w_t, \qquad c^2_{t+1} = \beta r_{t+1}\,\frac{w_t}{1+\beta}.$$

Saving is a **constant fraction** $$\beta/(1+\beta)$$ of the wage, independent of $$r$$: this is the $$s_r=0$$ case. It looks like Solow with a saving rate out of wage income only.

### 9.2  Law of motion

With $$w_t = (1-\alpha)k_t^\alpha$$:

$$k_{t+1} = \frac{1}{1+n}\,\frac{\beta}{1+\beta}\,(1-\alpha)\,k_t^{\alpha}.$$

The phase line is concave and passes through the origin, with infinite slope at zero (Inada). So there is a **unique** non-trivial steady state, and it is **globally stable**. This special case is well behaved only because of the functional forms.

### 9.3  Steady state

$$k^* = \left[\frac{1}{1+n}\,\frac{\beta}{1+\beta}\,(1-\alpha)\right]^{\frac{1}{1-\alpha}}.$$

### 9.4  Golden rule

&#8203;$$f'(k) = n+\delta$$ with $$\delta=1$$ gives $$\alpha k^{\alpha-1} = 1+n$$:

$$k_g = \left(\frac{\alpha}{1+n}\right)^{\frac{1}{1-\alpha}}.$$

![Phase line and per capita consumption in the log-Cobb-Douglas OLG model]({{ '/assets/images/notes/olg_2_phase_line.svg' | relative_url }}){: .align-center}

*Figure 4. The closed-form case with $$\alpha=0.2$$, $$\beta=0.5$$, $$n=0$$, $$\delta=1$$. Left: the phase line crosses the 45 degree line once, at $$k^*=0.192$$, and the staircase converges from any starting point. Right: per capita consumption peaks at the golden rule $$k_g=0.134$$; the steady state $$k^*$$ lies to the right, with lower consumption ($$0.2635$$ against $$0.2675$$), so there is too much capital.*

### 9.5  When is the steady state inefficient?

$$k^*>k_g$$ if and only if

$$\frac{1}{1+n}\,\frac{\beta}{1+\beta}\,(1-\alpha) > \frac{\alpha}{1+n} \quad\Longleftrightarrow\quad \boxed{\,\frac{\beta}{1+\beta} > \frac{\alpha}{1-\alpha}\,}$$

The left-hand side is the saving rate out of wages. The right-hand side is the ratio of capital's share to labour's share. **If households save a large enough fraction of their (labour) income, the economy ends up with too much capital**, even though everyone is optimising.

**Example.** $$\beta=\tfrac12$$, $$\alpha=\tfrac15$$: $$\beta/(1+\beta)=\tfrac13$$ and $$\alpha/(1-\alpha)=\tfrac14$$. Since $$\tfrac13>\tfrac14$$, the steady state is dynamically inefficient.

**A bound on $$\beta$$.** Because $$\beta<1$$ means $$\beta/(1+\beta)<\tfrac12$$, the condition can only hold if $$\alpha/(1-\alpha)<\tfrac12$$, that is $$\alpha<\tfrac13$$. Equivalently, inefficiency requires $$\beta>\alpha/(1-2\alpha)$$. The next figure shows this region.

![Parameter region where the OLG steady state is inefficient]({{ '/assets/images/notes/olg_4_parameter_region.svg' | relative_url }}){: .align-center}

*Figure 5. Where inefficiency arises. The shaded region is $$\beta>\alpha/(1-2\alpha)$$, equivalent to $$\beta/(1+\beta)>\alpha/(1-\alpha)$$. The two examples are the points marked: $$(0.2,\,0.5)$$ is inefficient, $$(0.3,\,0.9)$$ also. For $$\alpha\ge 1/3$$ no $$\beta<1$$ is high enough.*

---

## 10  Why Dynamic Inefficiency Reappears

### 10.1  The savings rule in OLG versus RCK

In OLG, households equate the marginal rate of substitution to the discounted return:

$$\frac{u'(c^1_t)}{u'(c^2_{t+1})} = \beta(1+r_{t+1}-\delta).$$

Since $$u'$$ is decreasing, the ratio $$u'(c^1)/u'(c^2)$$ is above, equal to or below one according as $$c^1$$ is below, equal to or above $$c^2$$. With $$\beta = 1/(1+\rho)$$, the FOC says that consumption **rises** with age, stays **constant**, or **falls** according as

$$r_{t+1} - \delta \;\gtrless\; \rho.$$

In RCK the corresponding Euler equation has the form

$$\dot c \gtrless 0 \quad\text{according as}\quad r - \delta - n \gtrless \rho.$$

*Convention note.* Here the dynasty's utility is not weighted by family size, so $$\rho$$ is the plain rate of time preference and $$n$$ appears in the return. In the RCK note the utility was weighted by $$e^{nt}$$, so that note's discount rate is this $$\rho$$ plus $$n$$, and its Euler equation reads $$\dot c/c=(r-\rho_{RCK})/\theta$$. The two are the same model written two ways.

### 10.2  The crucial difference: the "$$-n$$"

- In **RCK** the dynasty is altruistic: it counts the utility of all future members, and the family grows at rate $$n$$. So the relevant return is **adjusted for population growth**, $$r-\delta-n$$. Households stop saving once this falls below $$\rho$$. In particular, they would never keep saving when $$r-\delta<n$$ (so the economy cannot slide into the inefficient region).
- In **OLG** the household is selfish and cares only about its own two periods. The relevant return is just $$r-\delta$$, with no population adjustment. So households keep saving as long as $$r-\delta>\rho$$, **even if $$r-\delta$$ has already fallen below $$n$$**.

If $$\rho<r-\delta<n$$, the OLG household is still happy to save, but the economy as a whole is dynamically inefficient. There is a built-in tendency to **over-save** relative to RCK, and it persists in the inefficient region.

### 10.3  The deeper reason

The old consume the entire capital stock, and the next capital stock exists only because the next young choose to save. No generation can trade with those not yet born, so no market coordinates how much capital the economy should carry. Savings decisions are individually optimal given prices but can be collectively wasteful, which is the intergenerational analogue of a prisoner's dilemma. (See the RCK note for the Nash-versus-Pareto discussion.)

### 10.4  Parental altruism closes the gap

If parents care about their children's utility and leave a **bequest** at the end of life, the OLG model becomes very similar to RCK: the effective horizon becomes infinite and the relevant return is again adjusted for population growth. So **the absence of parental altruism**, not the finiteness of life as such, drives the difference.

---

## 11  Policy: A Role for the Government

Because the decentralised steady state may be dynamically inefficient even though agents form rational expectations and optimise, there is a case for government intervention. This is the opposite of the RCK conclusion, despite identical production technology.

### Supplementary: a pay-as-you-go transfer (not in the slides; added for intuition)

Suppose the government taxes each young person $$\tau$$ and pays each old person $$(1+n)\tau$$, financed by the (larger) current young cohort. Each generation then has lifetime budget

$$c^1_t + \frac{c^2_{t+1}}{1+r_{t+1}-\delta} = w_t - \tau + \frac{(1+n)\tau}{1+r_{t+1}-\delta}.$$

At given prices, lifetime wealth rises if and only if

$$\frac{1+n}{1+r-\delta} > 1 \;\Longleftrightarrow\; r-\delta < n,$$

i.e. exactly when the economy is in the dynamically inefficient region. The scheme earns a return of $$n$$ on the contribution, which beats the market return. The initial old generation gains a pure windfall. At given prices, every generation is better off, so this is a Pareto improvement. (Crowding out of private capital moves the economy towards the golden rule, which reinforces the gain.)

---

## 12  Worked Numerical Example

Parameters: $$\alpha=\tfrac15$$, $$\beta=\tfrac12$$, $$n=0$$, $$\delta=1$$.

**Steady state.**

$$k^{*\,1-\alpha} = \frac{1}{1+n}\,\frac{\beta}{1+\beta}(1-\alpha) = 1\times\frac13\times\frac45 = \frac{4}{15}.$$

So $$k^* = (4/15)^{1.25}\approx 0.192$$.

**Golden rule.** $$k_g = \alpha^{1.25} = 0.2^{1.25}\approx 0.134$$. Since $$k^*>k_g$$, the economy has **too much capital**.

**Interest rate.** $$r^* = \alpha k^{*\alpha-1} = \dfrac{\alpha(1+n)(1+\beta)}{\beta(1-\alpha)} = \dfrac{0.2\times1.5}{0.5\times0.8} = 0.75$$. The net return is $$r^*-\delta = -0.25<n=0$$: **savers earn a negative net return**, yet they keep saving: with log utility each young person saves the fixed fraction $$\beta/(1+\beta)$$ of the wage whatever the return.

**Consumption comparison.** Per capita consumption is $$\frac{1+n}{2+n}[k^\alpha - (n+\delta)k] = \tfrac12[k^{0.2}-k]$$.

| | $$k$$ | $$k^{0.2}-k$$ | per capita $$c$$ |
|---|---|---|---|
| Decentralised steady state | 0.192 | 0.527 | 0.263 |
| Golden rule | 0.134 | 0.535 | 0.267 |

Moving to the golden rule would raise consumption in every period, so the decentralised steady state is Pareto inefficient.

---

## 13  Practice Questions and Solutions

**Q1.** Derive the lifetime budget constraint and the first-order condition of a generation-$$t$$ household.

*Solution.* $$c^1_t+s_t=w_t$$ and $$c^2_{t+1}=(1+r_{t+1}-\delta)s_t$$. Eliminate $$s_t$$ to get $$c^1_t + c^2_{t+1}/(1+r_{t+1}-\delta) = w_t$$. Maximise $$u(c^1)+\beta u(c^2)$$ subject to this: $$u'(c^1)/u'(c^2) = \beta(1+r_{t+1}-\delta)$$.

**Q2.** With log utility and general $$\delta\in(0,1]$$, show that $$s_t=\frac{\beta}{1+\beta}w_t$$ and explain why $$s_r=0$$.

*Solution.* The FOC gives $$c^2 = \beta(1+r-\delta)c^1$$. Substitute in the budget: $$c^1[1+\beta]=w$$, so $$c^1=w/(1+\beta)$$ and $$s=\beta w/(1+\beta)$$, which contains no $$r$$. Under log utility the substitution and income effects of a change in $$r$$ cancel exactly.

**Q3.** Show that steady-state per capita consumption is $$c^*=\frac{1+n}{2+n}[f(k^*)-(n+\delta)k^*]$$.

*Solution.* See Section 8.3: use $$s^*=(1+n)k^*$$, $$c^{1*}=w-s^*$$, $$c^{2*}=(1+r-\delta)s^*$$, and $$w+rk=f(k)$$.

**Q4.** With $$\alpha=0.3$$, $$\beta=0.9$$, log utility and $$\delta=1$$, is the steady state dynamically efficient?

*Solution.* $$\beta/(1+\beta)=0.9/1.9=0.474$$ and $$\alpha/(1-\alpha)=0.3/0.7=0.429$$. Since $$0.474>0.429$$, $$k^*>k_g$$: the steady state is **dynamically inefficient**.

**Q5.** Why does a high saving propensity lead to over-accumulation in OLG, but the RCK model does not?

*Solution.* In RCK, saving stops when $$r-\delta-n<\rho$$, so the economy cannot reach $$r-\delta<n$$ (the population-adjusted return would then be negative, below any $$\rho>0$$). In OLG, saving stops only when $$r-\delta<\rho$$, so households keep saving even when $$r-\delta<n$$.

**Q6.** What assumption on $$s_r$$ ensures a unique perfect-foresight path? Is a unique stable steady state guaranteed?

*Solution.* $$s_r\ge0$$ (substitution effect at least as large as the income effect) makes $$\Phi$$ flat or downward sloping in $$k_{t+1}$$, so a unique $$k_{t+1}$$ exists for every $$k_t$$. It does **not** guarantee a unique or stable steady state: the curvature of the phase line is unrestricted.

**Q7.** Show that the pay-as-you-go scheme with tax $$\tau$$ raises lifetime wealth at given prices iff $$r-\delta<n$$.

*Solution.* Wealth with the scheme is $$w-\tau+(1+n)\tau/(1+r-\delta)$$. It exceeds $$w$$ iff $$(1+n)/(1+r-\delta)>1$$, i.e. $$r-\delta<n$$.

---

## Summary

- OLG has the **same production side** as Solow but **finite-lived, selfish, optimising** households. The young work and save, the old live off their capital and leave no bequest.
- Household problem: maximise $$u(c^1_t)+\beta u(c^2_{t+1})$$ subject to $$c^1_t+c^2_{t+1}/(1+r_{t+1}-\delta)=w_t$$; FOC $$u'(c^1)/u'(c^2)=\beta(1+r_{t+1}-\delta)$$.
- &#8203;$$0<s_w<1$$ always; the sign of $$s_r$$ depends on substitution versus income effects.
- Capital accumulation: $$K_{t+1}=s_tN_t$$, i.e. $$k_{t+1}=\phi(w(k_t),r(k_{t+1}))/(1+n)$$, an **implicit** difference equation. $$s_r\ge0$$ delivers a unique perfect-foresight path.
- Unlike Solow and RCK, a steady state **may not exist, may not be unique, and may not be stable**.
- Steady-state per capita consumption is $$\frac{1+n}{2+n}[f(k^*)-(n+\delta)k^*]$$, maximised at the golden rule $$f'(k_g)=n+\delta$$.
- With log utility and Cobb-Douglas ($$\delta=1$$), the steady state is unique and stable but **dynamically inefficient when $$\beta/(1+\beta)>\alpha/(1-\alpha)$$**.
- Cause: households ignore their children, so their savings return is $$r-\delta$$ and not $$r-\delta-n$$. They over-save relative to RCK. Parental altruism (bequests) restores RCK-like behaviour.
- Policy: because the market outcome can be inefficient, government transfers (such as pay-as-you-go pensions) can improve welfare.
