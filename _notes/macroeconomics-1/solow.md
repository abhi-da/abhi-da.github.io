---
layout: single
title: "Solow Model"
date: 2026-12-09
subject: "Macroeconomics I"
toc: true
wide: true
order: 2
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


# The Solow Model

**Exogenous Growth, Capital Accumulation and Convergence**

*Notes, Macroeconomics I*

---

**Contents**

- Mathematical Preliminaries
- 1  The Economy and Its Assumptions
- 2  Capital Accumulation and the Fundamental Equation
- 3  The Steady State
- 4  The Balanced Growth Path
- 5  Comparative Statics: Saving and Population Growth
- 6  Speed of Convergence
- 7  The Golden Rule and Dynamic Inefficiency
- 8  Worked Numerical Example
- 9  What the Model Does and Does Not Explain
- 10  Practice Questions and Solutions
- Summary

---

## Mathematical Preliminaries

### A. Growth rates and logarithms

For any positive variable $$X(t)$$ that depends on time, write $$\dot X = dX/dt$$. The **growth rate** is

$$g_X = \frac{\dot X}{X} = \frac{d \ln X}{dt}.$$

The second equality is the chain rule: $$\frac{d}{dt}\ln X = \frac{1}{X}\dot X$$. Three rules follow, and the whole note uses them repeatedly.

- Product: $$\ln(XY) = \ln X + \ln Y$$, so $$g_{XY} = g_X + g_Y$$.
- Ratio: $$g_{X/Y} = g_X - g_Y$$.
- Power: $$g_{X^a} = a\, g_X$$.

If $$g_X$$ is constant and equal to $$g$$, then $$X(t) = X(0)e^{gt}$$.

### B. Cobb-Douglas production

&#8203;$$Y = K^{\alpha}(AL)^{1-\alpha}$$ with $$0<\alpha<1$$. The exponent $$\alpha$$ is the elasticity of output with respect to capital. Under competitive factor markets it is also capital's share of income.

### C. Constant returns to scale and the intensive form

A function $$F$$ has **constant returns to scale (CRS)** if $$F(\lambda K, \lambda N) = \lambda F(K,N)$$ for every $$\lambda>0$$. Setting $$\lambda = 1/N$$ gives $$F(K,N) = N\,F(K/N, 1)$$. So output per unit of $$N$$ depends only on the ratio $$K/N$$. This is why we can describe the whole economy with one variable, capital per effective worker.

### D. Inada conditions

A production function $$f(k)$$ satisfies the Inada conditions if

$$f(0)=0,\quad f'(k)>0,\quad f''(k)<0,\quad \lim_{k\to 0} f'(k)=\infty,\quad \lim_{k\to\infty} f'(k)=0.$$

In words: output is zero without capital, more capital always helps, each extra unit helps less than the one before, the first unit of capital is extremely productive, and the millionth unit adds almost nothing. These conditions guarantee that the steady state exists, is unique and is stable (Section 3).

### E. Stability of a one-dimensional differential equation

For $$\dot x = h(x)$$ with a steady state $$h(x^*)=0$$:

- if $$h'(x^*)<0$$, the steady state is **stable** (nearby paths converge to it);
- if $$h'(x^*)>0$$, it is **unstable**.

Intuition: if $$h$$ is falling through zero at $$x^*$$, then $$x<x^*$$ means $$h>0$$ so $$x$$ rises, and $$x>x^*$$ means $$h<0$$ so $$x$$ falls.

---

## 1  The Economy and Its Assumptions

### 1.1  The economy

Time is continuous. There is one good, which can be consumed or invested. The economy is closed, and there is no government.

### 1.2  Production

$$Y(t) = F\big(K(t), A(t)L(t)\big).$$

- &#8203;$$K$$ is capital, $$L$$ is labour, $$A$$ is the level of **knowledge** (technology).
- $$AL$$ is **effective labour**. Technology is **labour-augmenting** (Harrod-neutral): it makes each worker more productive.
- &#8203;$$F$$ is neoclassical: CRS in $$K$$ and $$AL$$, positive and diminishing marginal products, and the Inada conditions.

**Why labour-augmenting?** Only this form is consistent with a balanced growth path in which the capital-output ratio is constant, which is Kaldor's stylised fact. (If technology multiplied capital or total output instead, steady growth with a constant interest rate would generally not be possible. This is a result known as Uzawa's theorem.)

### 1.3  Exogenous inputs

$$\frac{\dot L}{L} = n, \qquad \frac{\dot A}{A} = g, \qquad n,g \text{ constants}.$$

So $$L(t) = L(0)e^{nt}$$ and $$A(t) = A(0)e^{gt}$$. Nothing in the model explains $$n$$ or $$g$$. This is why Solow growth is called **exogenous growth**.

### 1.4  The saving rule

A constant fraction $$s\in(0,1)$$ of output is saved, and savings equal investment:

$$I = sY.$$

This is the central behavioural assumption, and it is a **rule of thumb**, not the result of optimisation. Households do not choose $$s$$. This is the main difference from the Ramsey-Cass-Koopmans model.

### 1.5  Depreciation

Capital depreciates at a constant rate $$\delta\in(0,1)$$, so

$$\dot K = sY - \delta K.$$

### 1.6  Summary of assumptions and what each does

| Assumption | Role |
|---|---|
| CRS in $$K$$ and $$AL$$ | Lets us work in per-effective-worker terms with one state variable |
| Diminishing marginal product | Makes growth in $$k$$ slow down, so a steady state exists |
| Inada conditions | Make the steady state exist and be unique for any $$s>0$$ |
| Labour-augmenting technology | Permits balanced growth |
| Exogenous $$n$$ and $$g$$ | Fix the long-run growth rate of the economy |
| Constant saving rate | Closes the model without any optimisation |
| Closed economy, one good | Saving equals investment |

---

## 2  Capital Accumulation and the Fundamental Equation

### 2.1  Intensive variables

Define, per unit of effective labour,

$$k = \frac{K}{AL}, \qquad y = \frac{Y}{AL}, \qquad c = \frac{C}{AL}.$$

By CRS,

$$y = \frac{F(K,AL)}{AL} = F\!\left(\frac{K}{AL},1\right) \equiv f(k).$$

With Cobb-Douglas, $$f(k) = k^{\alpha}$$. Check: $$Y/(AL) = K^\alpha (AL)^{1-\alpha}/(AL) = (K/AL)^\alpha$$.

### 2.2  Derivation of the law of motion of $$k$$

Take logs of $$k = K/(AL)$$:

$$\ln k = \ln K - \ln A - \ln L.$$

Differentiate with respect to time:

$$\frac{\dot k}{k} = \frac{\dot K}{K} - g - n.$$

Multiply by $$k$$ and use $$\dot K = sY - \delta K$$:

$$\dot k = \frac{\dot K}{AL} - (n+g)k = \frac{sY - \delta K}{AL} - (n+g)k = s f(k) - \delta k - (n+g)k.$$

This gives the **fundamental equation of the Solow model**:

$$\boxed{\;\dot k = s\,f(k) - (n+g+\delta)\,k\;}$$

### 2.3  Reading the equation

- $$s f(k)$$ is **actual investment** per effective worker.
- &#8203;$$(n+g+\delta)k$$ is **break-even investment**: the investment needed to keep $$k$$ constant. It has three parts.
  - $$\delta k$$ replaces worn-out capital.
  - &#8203;$$nk$$ equips the new workers born at rate $$n$$.
  - $$gk$$ equips existing workers with more capital as technology makes effective labour grow.
- If actual investment exceeds break-even investment, $$k$$ rises. If it falls short, $$k$$ falls.

---

## 3  The Steady State

### 3.1  Definition

A **steady state** (or balanced growth equilibrium in per-effective-worker terms) is a value $$k^*$$ with $$\dot k = 0$$:

$$s\,f(k^*) = (n+g+\delta)\,k^*.$$

### 3.2  Existence and uniqueness

Define $$h(k) = s f(k) - (n+g+\delta)k$$. Then:

- &#8203;$$h(0) = 0$$, so $$k=0$$ is a trivial steady state (it is of no interest).
- Near zero, $$f'(k)\to\infty$$, so $$h'(k) = sf'(k) - (n+g+\delta) > 0$$: $$h$$ is increasing.
- As $$k\to\infty$$, $$f'(k)\to 0$$, so $$h'(k)<0$$ eventually: $$h$$ is decreasing.
- &#8203;$$h''(k) = s f''(k) < 0$$: $$h$$ is strictly concave.

A strictly concave function that starts at zero, rises, and then falls must cross zero exactly once for $$k>0$$. So there is **exactly one** positive steady state $$k^*$$.

![Solow diagram: saving curve, break-even line and steady state]({{ '/assets/images/notes/solow_1_diagram.svg' | relative_url }}){: .align-center}

*Figure 1. The Solow diagram. Left: actual investment $$sf(k)$$ lies above break-even investment $$(n+g+\delta)k$$ when $$k<k^*$$, so capital deepens; it lies below when $$k>k^*$$, so capital shrinks. Right: the same story as $$\dot k$$ against $$k$$, with arrows showing the flow towards $$k^*$$. Parameters are those of the worked example in Section 8.*

### 3.3  Stability

At $$k^*$$, concavity of $$h$$ with $$h(0)=h(k^*)=0$$ implies $$h'(k^*)<0$$. By Preliminary E, $$k^*$$ is **globally stable** for every starting value $$k(0)>0$$: if $$k<k^*$$, investment exceeds break-even and $$k$$ rises; if $$k>k^*$$, the reverse.

### 3.4  The Cobb-Douglas case in closed form

With $$f(k) = k^\alpha$$:

$$s k^{*\alpha} = (n+g+\delta)k^* \;\Longrightarrow\; k^{*\,1-\alpha} = \frac{s}{n+g+\delta} \;\Longrightarrow\; \boxed{k^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}}$$

Then

$$y^* = (k^*)^\alpha = \left(\frac{s}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}}, \qquad c^* = (1-s)\,y^*.$$

### 3.5  Output per worker, not per effective worker

Actual output per worker is $$Y/L = A\,y$$. In the steady state, $$y^*$$ is constant, so

$$\frac{Y}{L}(t) = A(t)\,y^* = A(0)e^{gt}\,y^*.$$

Output per worker grows at rate $$g$$ and its **level** depends on $$s$$, $$n$$, $$\delta$$ and $$\alpha$$ through $$y^*$$.

---

## 4  The Balanced Growth Path

On the balanced growth path (BGP) $$k=k^*$$ is constant. Growth rates follow from Preliminary A.

| Variable | Growth rate |
|---|---|
| $$k = K/AL$$, $$y = Y/AL$$, $$c = C/AL$$ | $$0$$ |
| $$K/L$$ (capital per worker) | $$g$$ |
| $$Y/L$$ (output per worker) | $$g$$ |
| $$C/L$$ (consumption per worker) | $$g$$ |
| $$K$$, $$Y$$, $$C$$ (totals) | $$n+g$$ |

Derivation for $$K$$: $$k$$ constant means $$g_K - g_A - g_L = 0$$, so $$g_K = n+g$$. Output $$Y = AL\,y^*$$ grows at $$n+g$$ too.

**Key message.** In the long run, growth of income per worker is determined entirely by technological progress $$g$$, which is exogenous. The saving rate affects the **level** of the BGP, not its **growth rate**.

### Kaldor's facts

The BGP reproduces Kaldor's stylised facts:

1. Output per worker grows at a roughly constant rate.
2. Capital per worker grows at a roughly constant rate.
3. The capital-output ratio $$K/Y = k^*/y^*$$ is constant.
4. The real interest rate $$r = f'(k^*)-\delta$$ is constant.
5. Factor shares are constant: with Cobb-Douglas, the capital share is $$\alpha$$ and the labour share is $$1-\alpha$$.

Factor prices: with competitive markets, the rental rate of capital is $$R = f'(k)$$ and the wage per effective worker is $$w = f(k) - kf'(k)$$. Check for Cobb-Douglas: $$f' = \alpha k^{\alpha-1}$$ so $$kf' = \alpha k^\alpha$$ and $$w = (1-\alpha)k^\alpha$$. By Euler's theorem (CRS), payments to capital and labour exactly exhaust output.

---

## 5  Comparative Statics: Saving and Population Growth

### 5.1  A permanent rise in the saving rate

Suppose the economy is on its BGP and $$s$$ rises permanently from $$s_0$$ to $$s_1>s_0$$.

1. The curve $$s f(k)$$ shifts up. At the old $$k^*$$, actual investment now exceeds break-even investment, so $$\dot k>0$$.
2. &#8203;$$k$$ rises gradually towards a new, higher $$k^*_1$$.
3. On impact, consumption **falls** (since $$c = (1-s)f(k)$$ and $$k$$ has not yet moved). Later, consumption may rise or fall relative to the old level, depending on whether we started below or above the golden rule (Section 7).
4. **Growth rate of $$Y/L$$:** temporarily above $$g$$ during the transition (because $$k$$ is rising), then back to $$g$$.
5. **Level of $$Y/L$$:** permanently higher.

So the saving rate has a **level effect, not a growth effect**.

![Effect of a permanent rise in the saving rate]({{ '/assets/images/notes/solow_2_saving_rise.svg' | relative_url }}){: .align-center}

*Figure 2. A permanent rise in the saving rate. The saving curve shifts up, so the steady state moves from $$k^*_0$$ to $$k^*_1$$ and output per effective worker rises. Along the way capital deepens gradually, not at once, and the growth rate of output per worker is higher only during the transition.*

### 5.2  Elasticity of steady-state output to $$s$$

Take logs of $$y^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}}$$:

$$\frac{\partial \ln y^*}{\partial \ln s} = \frac{\alpha}{1-\alpha}.$$

With $$\alpha = 1/3$$, this is $$1/2$$: a 10% rise in $$s$$ raises steady-state output by about 5%. This is much smaller than what cross-country data suggest, which is one reason for the extension with human capital (Mankiw-Romer-Weil).

### 5.3  A rise in population growth

If $$n$$ rises, break-even investment $$(n+g+\delta)k$$ rises at every $$k$$, so $$k^*$$ and $$y^*$$ fall. Intuition: capital has to be spread over more workers (**capital dilution**). Output per worker is lower in the long run, but total output grows faster at the new rate $$n+g$$.

### 5.4  Summary

| Parameter change | Effect on $$k^*$$ | Effect on long-run growth of $$Y/L$$ |
|---|---|---|
| $$s\uparrow$$ | $$\uparrow$$ | none (level effect only) |
| $$n\uparrow$$ | $$\downarrow$$ | none |
| $$\delta\uparrow$$ | $$\downarrow$$ | none |
| $$g\uparrow$$ | $$\downarrow$$ (in $$k$$); $$Y/L$$ grows faster | $$\uparrow$$ one-for-one |

The case of $$g$$ is the only one that changes long-run growth, and $$g$$ is outside the model.

---

## 6  Speed of Convergence

### 6.1  Log-linearisation

Write the fundamental equation as $$\dot k/k = s f(k)/k - (n+g+\delta)$$. Using $$\frac{d}{dt}\ln k = \dot k/k$$, define $$\psi(\ln k) \equiv \dot k/k$$ and approximate around the steady state with a first-order Taylor expansion:

$$\frac{d\ln k}{dt} \approx \left.\frac{\partial\psi}{\partial \ln k}\right\vert _{k^*}\big(\ln k - \ln k^*\big).$$

Compute the slope. We have $$\psi = s f(k)/k - (n+g+\delta)$$, so

$$\frac{\partial\psi}{\partial\ln k} = k\,\frac{d}{dk}\!\left[\frac{sf(k)}{k}\right] = s f'(k) - \frac{s f(k)}{k}.$$

At the steady state, $$s f(k^*)/k^* = n+g+\delta$$. Define the capital share at the steady state $$\alpha_K(k^*) = k^* f'(k^*)/f(k^*)$$. Then

$$s f'(k^*) = \frac{s f(k^*)}{k^*}\alpha_K = (n+g+\delta)\alpha_K,$$

so

$$\left.\frac{\partial\psi}{\partial\ln k}\right\vert _{k^*} = (n+g+\delta)(\alpha_K - 1) \equiv -\lambda.$$

### 6.2  Result

$$\boxed{\;\lambda = (1-\alpha_K(k^*))\,(n+g+\delta)\;}, \qquad \frac{d}{dt}\ln\frac{k}{k^*} \approx -\lambda\,\ln\frac{k}{k^*}.$$

So the gap between $$\ln k$$ and $$\ln k^*$$ closes at rate $$\lambda$$ per year:

$$\ln k(t) - \ln k^* = e^{-\lambda t}\big(\ln k(0)-\ln k^*\big).$$

**Half-life** (time to close half the gap): $$t_{1/2} = \ln 2/\lambda \approx 0.693/\lambda$$.

The same $$\lambda$$ applies to $$y$$, since $$\ln y = \alpha\ln k$$ in the Cobb-Douglas case.

![Convergence in the Solow model]({{ '/assets/images/notes/solow_4_convergence.svg' | relative_url }}){: .align-center}

*Figure 3. Convergence. Left: economies starting above and below $$k^*$$ both approach it, quickly at first and then slowly. Right: the growth rate of $$k$$ is the gap between $$sf(k)/k$$ and the break-even rate $$n+g+\delta$$. The gap is large when $$k$$ is low and shrinks to zero at $$k^*$$, which is why poorer economies grow faster when parameters are equal (conditional convergence).*

### 6.3  Interpretation

- A **larger capital share** gives a **slower** speed: diminishing returns bite less, so the economy approaches $$k^*$$ more slowly.
- Typical values: $$\alpha = 1/3$$, $$n+g+\delta = 0.08$$ gives $$\lambda = (2/3)(0.08) \approx 0.053$$, a half-life of about **13 years**. Empirical conditional convergence estimates are around 2% per year, which means a half-life of about 35 years. The simple model converges too fast, another motivation for broadening the concept of capital.

### 6.4  Absolute and conditional convergence

- **Absolute convergence:** poorer economies grow faster than richer ones, regardless of anything else. This holds in Solow **only if** all economies share the same $$s$$, $$n$$, $$\delta$$, $$g$$ and technology, so they all converge to the same $$k^*$$.
- **Conditional convergence:** each economy converges to **its own** steady state, determined by its own $$s$$ and $$n$$. An economy grows faster the farther it is *below its own* steady state.

The data support conditional convergence, not absolute convergence.

---

## 7  The Golden Rule and Dynamic Inefficiency

### 7.1  Consumption on the BGP

On a BGP, $$c^* = f(k^*) - (n+g+\delta)k^*$$, using the steady-state condition $$sf(k^*) = (n+g+\delta)k^*$$ and $$c = f(k) - sf(k)$$.

Let $$c(k) \equiv f(k)-(n+g+\delta)k$$ denote consumption per effective worker if the economy is held at capital level $$k$$. It is strictly concave with

$$c'(k) = f'(k) - (n+g+\delta), \qquad c''(k) = f''(k)<0.$$

### 7.2  The golden-rule capital stock

Maximise $$c(k)$$: $$c'(k_{gr})=0$$:

$$\boxed{\;f'(k_{gr}) = n+g+\delta\;}$$

Equivalently $$f'(k_{gr}) - \delta = n+g$$: the **net marginal product of capital equals the growth rate of the economy**, that is, $$r = n+g$$.

For Cobb-Douglas, $$s_{gr} = \alpha$$. To see this, use $$k^*$$ as a function of $$s$$ and impose $$f'(k^*) = n+g+\delta$$:

$$\alpha k^{*\alpha-1} = n+g+\delta,\quad \text{and from the steady state}\quad k^{*\alpha-1} = \frac{n+g+\delta}{s}\;\Longrightarrow\; s = \alpha.$$

So the golden-rule saving rate equals capital's share of income.

### 7.3  Three regimes

| Position | Condition | What happens to $$c^*$$ if $$s$$ rises |
|---|---|---|
| Below the golden rule | $$k^*<k_{gr}$$, $$f'(k^*)>n+g+\delta$$ | rises in the long run (but falls in the short run) |
| At the golden rule | $$k^*=k_{gr}$$ | is maximised |
| Above the golden rule | $$k^*>k_{gr}$$, $$f'(k^*)<n+g+\delta$$ | falls in the long run |

![Golden rule and dynamic inefficiency in Solow]({{ '/assets/images/notes/solow_3_golden_rule.svg' | relative_url }}){: .align-center}

*Figure 4. The golden rule. Left: consumption per effective worker on the balanced growth path is highest at $$k_{gr}$$, where $$f'(k)=n+g+\delta$$. Right: the same result against the saving rate, with the peak at $$s=\alpha$$ for Cobb-Douglas. Capital beyond $$k_{gr}$$, or saving above $$\alpha$$ (shaded), lowers consumption in every period, so it is dynamically inefficient. Compare $$s=0.2$$ with $$s=0.5$$.*

### 7.4  Dynamic inefficiency

An economy with $$k^*>k_{gr}$$ is **dynamically inefficient**. It has **over-accumulated capital**: so much of output goes to maintaining a large capital stock that people could be strictly better off with less.

**Proof that a Pareto improvement exists.** Suppose the economy is at $$k^*>k_{gr}$$ and the saving rate is cut permanently to $$s_{gr}$$.

1. On impact, $$k$$ is unchanged but investment falls, so $$c = (1-s)f(k)$$ **jumps up**.
2. Then $$k$$ falls gradually towards $$k_{gr}$$. Since $$c(k) = f(k) - (n+g+\delta)k$$ has $$c'(k)<0$$ for $$k>k_{gr}$$, falling $$k$$ means **rising $$c$$** along the transition.
3. Therefore consumption is higher at **every date** than on the original path. Nobody loses; everybody (every generation) gains.

So the original allocation was not Pareto efficient. In the Solow model this is possible because $$s$$ is an arbitrary exogenous number: nothing guarantees it is sensible. In Ramsey-Cass-Koopmans, households *choose* saving optimally and, as that note shows, the economy never ends up above the golden rule.

### 7.5  The efficiency condition in terms of the interest rate

The competitive net return to capital is $$r = f'(k)-\delta$$. Then

$$k^*>k_{gr} \iff r^* < n+g.$$

The rule for later use: **an economy is dynamically inefficient when the interest rate is persistently below the growth rate.** It is efficient when $$r>n+g$$.

---

## 8  Worked Numerical Example

Parameters: $$\alpha = 1/3$$, $$s = 0.20$$, $$n = 0.01$$, $$g = 0.02$$, $$\delta = 0.05$$. So $$n+g+\delta = 0.08$$.

**Steady state.**

$$k^* = \left(\frac{0.20}{0.08}\right)^{\frac{1}{1-1/3}} = 2.5^{1.5} \approx 3.95.$$

$$y^* = (k^*)^{1/3} = 2.5^{0.5} \approx 1.58, \qquad c^* = 0.8\times 1.58 \approx 1.26.$$

**Golden rule.** $$s_{gr} = \alpha = 1/3$$. Then $$k_{gr} = (0.333/0.08)^{1.5} = 4.17^{1.5} \approx 8.5$$ and $$c_{gr} = y_{gr}-0.08k_{gr}$$ with $$y_{gr} = 8.5^{1/3}\approx 2.04$$, so $$c_{gr}\approx 2.04 - 0.68 = 1.36$$. Since $$0.20<1/3$$ the economy is **below** the golden rule: $$c^*=1.26 < c_{gr}\approx 1.36$$, and a higher saving rate would raise long-run consumption.

**Convergence.** $$\lambda = (1-\tfrac13)(0.08)\approx 0.053$$ per year, so the half-life is $$0.693/0.053\approx 13$$ years.

**Growth.** On the BGP, output per worker grows at $$g=2\%$$ and total output at $$n+g=3\%$$.

---

## 9  What the Model Does and Does Not Explain

**Explains**

- Why capital-rich countries are richer (level differences driven by $$s$$, $$n$$).
- Why growth slows as an economy accumulates capital (diminishing returns).
- Conditional convergence.
- Kaldor's stylised facts along the BGP.

**Does not explain**

- **The source of long-run growth.** $$g$$ is a free parameter. This motivates endogenous growth models such as Romer (1990).
- **Why $$s$$ takes the value it does.** No optimising household. This motivates Ramsey-Cass-Koopmans and OLG.
- **Large cross-country income differences.** With $$\alpha=1/3$$ the model predicts too little variation for observed differences in $$s$$ and $$n$$, unless capital is broadened to include human capital.
- **Policy-relevant welfare comparisons.** Without preferences, there is no way to say whether an allocation is desirable, except through the golden rule.

---

## 10  Practice Questions and Solutions

**Q1.** Production is $$Y = K^{0.4}(AL)^{0.6}$$, $$s=0.3$$, $$\delta=0.06$$, $$n=0.02$$, $$g=0.02$$. Find $$k^*$$, $$y^*$$, $$c^*$$, and say whether the economy is above or below the golden rule.

*Solution.* $$n+g+\delta = 0.10$$. $$k^* = (0.3/0.10)^{1/0.6} = 3^{1.667}\approx 6.24$$. $$y^* = k^{*0.4} = 3^{0.667}\approx 2.08$$. $$c^* = 0.7\times2.08\approx 1.46$$. The golden-rule saving rate is $$\alpha = 0.4$$. Since $$s=0.3<0.4$$, the economy is **below** the golden rule, so it is dynamically efficient.

**Q2.** Using the previous economy, by how much does steady-state output per effective worker change if $$s$$ rises to $$0.4$$?

*Solution.* $$y^*\propto s^{\alpha/(1-\alpha)} = s^{0.4/0.6}=s^{2/3}$$. So $$y^*_{new}/y^*_{old} = (0.4/0.3)^{2/3} = 1.333^{0.667}\approx 1.211$$: output per effective worker rises by about **21%**, and the long-run growth rate of $$Y/L$$ is unchanged at $$g=2\%$$.

**Q3.** Why can an economy in the Solow model be dynamically inefficient?

*Solution.* Because the saving rate is exogenous. If $$s>\alpha$$ (with Cobb-Douglas), then $$k^*>k_{gr}$$, which means $$r^*<n+g$$. Lowering $$s$$ raises consumption at every date, a Pareto improvement. No agent in the model is choosing $$s$$, so nothing rules this out.

**Q4.** Derive the speed of convergence for Cobb-Douglas.

*Solution.* With $$f = k^\alpha$$, $$\alpha_K=\alpha$$ everywhere, and $$\dot k/k = s k^{\alpha-1} - (n+g+\delta)$$. Let $$z = k^{1-\alpha}$$; then $$\dot z = (1-\alpha)k^{-\alpha}\dot k = (1-\alpha)[s - (n+g+\delta)z]$$. This is a **linear** equation with exact solution $$z(t) - z^* = e^{-\lambda t}(z(0)-z^*)$$, $$\lambda = (1-\alpha)(n+g+\delta)$$. So the convergence speed is exact in $$z=k^{1-\alpha}$$ and approximate in $$\ln k$$.

**Q5.** An economy has $$f'(k^*)-\delta = 0.01$$ and $$n+g=0.03$$. Is it dynamically efficient? What policy helps?

*Solution.* $$r^* = 0.01 < 0.03 = n+g$$, so it is **dynamically inefficient**: $$k^*>k_{gr}$$. Lower the saving rate (or run down the capital stock) to move to the golden rule, which raises consumption at all dates.

---

## Summary

- Fundamental equation: $$\dot k = s f(k) - (n+g+\delta)k$$.
- Unique, globally stable steady state $$k^*$$ under neoclassical assumptions. Cobb-Douglas: $$k^* = \big(s/(n+g+\delta)\big)^{1/(1-\alpha)}$$.
- On the BGP, per-worker quantities grow at $$g$$, totals at $$n+g$$, and $$K/Y$$ is constant.
- &#8203;$$s$$ and $$n$$ change **levels**, not long-run **growth**.
- Convergence speed $$\lambda=(1-\alpha_K)(n+g+\delta)$$; conditional, not absolute, convergence.
- Golden rule: $$f'(k_{gr}) = n+g+\delta$$, i.e. $$r=n+g$$; Cobb-Douglas $$s_{gr}=\alpha$$.
- With an exogenous saving rate, **dynamic inefficiency** ($$k^*>k_{gr}$$, $$r<n+g$$) is possible.
- Limitation: growth and saving are unexplained, which motivates Romer (1990) and Ramsey-Cass-Koopmans.
