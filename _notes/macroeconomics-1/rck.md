---
layout: single
title: "Ramsey-Cass-Koopmans Model"
date: 2026-12-09
subject: "Macroeconomics I"
toc: true
wide: true
order: 3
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


# The Ramsey-Cass-Koopmans Model

**Optimal Saving, Dynamic Efficiency, and Why Equilibrium Can Fail to Be Pareto Optimal**

*Notes, Macroeconomics I*

---

**Contents**

- Mathematical Preliminaries
- 1  The Economy and Its Assumptions
- 2  The Household's Problem
- 3  Firms and Factor Prices
- 4  General Equilibrium: Two Differential Equations
- 5  The Phase Diagram and the Saddle Path
- 6  The Steady State and Its Stability
- 7  Comparative Statics
- 8  The Social Planner
- 9  Nash Equilibrium, Pareto Optimality and Dynamic Inefficiency
- 10  Worked Numerical Example
- 11  Practice Questions and Solutions
- Summary

---

## Mathematical Preliminaries

### A. CRRA utility and the elasticity of intertemporal substitution

The household's flow utility is

$$u(c) = \frac{c^{1-\theta}}{1-\theta}, \qquad \theta>0,\ \theta\neq 1, \qquad u(c)=\ln c \text{ if } \theta=1.$$

- &#8203;$$u'(c) = c^{-\theta}>0$$ (more is better) and $$u''(c) = -\theta c^{-\theta-1}<0$$ (diminishing marginal utility).
- The **coefficient of relative risk aversion** is $$-cu''(c)/u'(c) = \theta$$, a constant. This is why the function is called constant relative risk aversion (CRRA).
- The **elasticity of intertemporal substitution** is $$1/\theta$$. It measures how willing the household is to let consumption differ between today and tomorrow in response to the interest rate. Large $$\theta$$ means the household strongly prefers a smooth consumption path.

**Why CRRA?** It is the only form consistent with a balanced growth path in which consumption per effective worker is constant while the interest rate is constant.

### B. Discounting

Utility at date $$t$$ is weighted by $$e^{-\rho t}$$, where $$\rho>0$$ is the **rate of time preference** (impatience). A larger $$\rho$$ means the household cares less about the future.

### C. The present-value Hamiltonian (optimal control)

To maximise $$\int_0^\infty e^{-\rho t}\,v(x,c,t)\,dt$$ subject to $$\dot x = m(x,c,t)$$, with **control** $$c$$ and **state** $$x$$:

1. Form $$H = v(x,c,t)\,e^{-\rho t} + \mu\, m(x,c,t)$$, where $$\mu$$ is the **costate variable** (the shadow value of one more unit of the state).
2. Optimality in the control: $$\partial H/\partial c = 0$$.
3. Costate equation: $$\dot\mu = -\partial H/\partial x$$.
4. State equation: $$\dot x = \partial H/\partial\mu = m$$.
5. **Transversality condition (TVC):** $$\lim_{t\to\infty}\mu(t)\,x(t)=0$$. The value of the state left at infinity must be zero: a household that is optimising does not leave valuable resources unused forever.

### D. Phase diagrams and saddle paths

For a system of two differential equations, $$\dot x = P(x,y)$$, $$\dot y = Q(x,y)$$:

- the **$$\dot x=0$$ locus** is the set of points where $$x$$ is momentarily stationary, and similarly for $$\dot y = 0$$;
- the intersection is the steady state;
- the system is a **saddle** if the linearisation has one negative and one positive eigenvalue, equivalently if the determinant of the Jacobian is negative;
- the **saddle path** (stable arm) is the unique trajectory that converges to the steady state. If $$x$$ is a **state** variable (predetermined) and $$y$$ is a **jump** variable (free to adjust at any instant), the economy picks $$y$$ so as to land on the stable arm.

### E. Pareto efficiency

An allocation is **Pareto efficient** (Pareto optimal) if it is feasible and there is no other feasible allocation that makes at least one agent strictly better off without making anybody worse off.

An allocation $$B$$ **Pareto dominates** $$A$$ if everyone is at least as well off in $$B$$ and someone is strictly better off.

### F. Nash equilibrium

In a game, a **Nash equilibrium** is a profile of strategies such that each player's strategy is a best response to the others' strategies. Nobody can gain by deviating **alone**.

Nash equilibrium is a condition about **unilateral** deviations. Pareto efficiency is a condition about **collective** possibilities. They are different requirements, and the next example shows they can disagree.

**Prisoner's dilemma.** Payoffs (row player, column player):

| | Cooperate | Defect |
|---|---|---|
| **Cooperate** | (3, 3) | (0, 4) |
| **Defect** | (4, 0) | (1, 1) |

- Whatever the other does, Defect gives a higher payoff ($$4>3$$ against Cooperate, $$1>0$$ against Defect). So (Defect, Defect) is the unique Nash equilibrium with payoffs $$(1,1)$$.
- But (Cooperate, Cooperate) gives $$(3,3)$$, which makes both players better off. So the Nash equilibrium is **Pareto dominated**.

The reason is an **externality**: each player's choice affects the other's payoff, and neither takes that into account. This is the template for every inefficiency in this note.

---

## 1  The Economy and Its Assumptions

### 1.1  Same technology as Solow

$$Y = F(K, AL), \qquad y = f(k),\quad k=\frac{K}{AL},$$

with CRS, Inada conditions, $$\dot L/L = n$$, $$\dot A/A = g$$ and depreciation $$\delta$$. The technology side is identical to Solow.

### 1.2  What is new: optimising households

Instead of an exogenous saving rate, there is a large number of identical, infinitely lived households ("dynasties"), each maximising lifetime utility by choosing consumption. The saving rate becomes an **endogenous** outcome.

- Households own the capital and supply one unit of labour per person, inelastically.
- Households grow at rate $$n$$: each member of the dynasty counts, with the dynasty's utility weighting its members by population.
- There are **many** households and **many** firms, and all are small, so they are **price takers**.
- Markets are competitive and complete for the one good, labour services and capital services. Households can borrow and lend at a common interest rate $$r$$.

### 1.3  Households care about per-person consumption

Let $$C$$ be total consumption and $$c_{pc} = C/L$$ consumption per person. The household's objective is

$$U = \int_0^\infty e^{-\rho t}\,u\big(c_{pc}(t)\big)\,\frac{L(t)}{L(0)}\,dt = \int_0^\infty e^{-(\rho - n)t}\,u\big(c_{pc}(t)\big)\,dt \quad (\text{normalising } L(0)=1).$$

The factor $$e^{nt}$$ says that a bigger family counts for more: the effective discount rate is $$\rho - n$$.

### 1.4  Finiteness of utility

Along a path with $$c_{pc}$$ growing at rate $$g$$ (as it will on the BGP), flow utility is proportional to $$e^{(1-\theta)gt}$$, so the integrand is proportional to $$e^{-(\rho-n-(1-\theta)g)t}$$. The integral is finite if and only if

$$\boxed{\;B \equiv \rho - n - (1-\theta)\,g \;>\; 0\;}$$

We assume this. It will turn out to be exactly the condition for **dynamic efficiency** (Section 9).

---

## 2  The Household's Problem

### 2.1  Budget constraint

Let $a = $ assets per person (the household owns capital and lends it to firms). Per-person assets evolve as

$$\dot a = (r - n)\,a + w - c_{pc}.$$

Derivation: total assets $$\mathcal A = aL$$ change by $$\dot{\mathcal A} = r\mathcal A + wL - C$$. Divide by $$L$$ and use $$\dot a = \dot{\mathcal A}/L - na$$.

Here $$r$$ is the interest rate on assets and $$w$$ is the wage per unit of labour (per person).

**No-Ponzi condition.** Households cannot borrow forever without repaying:

$$\lim_{t\to\infty} a(t)\,e^{-\int_0^t (r(s)-n)\,ds} \ge 0.$$

### 2.2  The optimisation

Choose $$c_{pc}(t)$$ to maximise $$\int_0^\infty e^{-(\rho-n)t}u(c_{pc})\,dt$$ subject to the budget constraint, given paths of $$r$$ and $$w$$ and the initial asset position $$a(0)$$. Here consumption is the control and assets are the state.

### 2.3  First-order conditions

Hamiltonian:

$$H = e^{-(\rho-n)t}\,u(c_{pc}) + \mu\big[(r-n)a + w - c_{pc}\big].$$

- Control: $$\dfrac{\partial H}{\partial c_{pc}} = 0 \Rightarrow e^{-(\rho-n)t}\,u'(c_{pc}) = \mu.$$
- Costate: $$\dot\mu = -\dfrac{\partial H}{\partial a} = -\mu(r-n).$$

**Reading the control condition:** the marginal utility of consumption today (discounted) must equal the shadow value of a unit of assets. If it were lower, the household would save more.

### 2.4  The Euler equation

Take logs of the control condition: $$-(\rho-n)t + \ln u'(c_{pc}) = \ln\mu$$. Differentiate with respect to time:

$$-(\rho - n) + \frac{u''(c_{pc})}{u'(c_{pc})}\,\dot c_{pc} = \frac{\dot\mu}{\mu} = -(r-n).$$

Multiply through by $$c_{pc}$$ and use $$-c\,u''/u' = \theta$$:

$$-\theta\,\frac{\dot c_{pc}}{c_{pc}} = \rho - r \quad\Longrightarrow\quad \boxed{\;\frac{\dot c_{pc}}{c_{pc}} = \frac{r - \rho}{\theta}\;}$$

**Interpretation.**

- If $$r>\rho$$, the market rewards waiting more than the household's impatience, so the household lets consumption **grow**; if $$r<\rho$$ it lets consumption **fall**.
- The growth of consumption is proportional to the gap $$r-\rho$$, with proportionality factor $$1/\theta$$ (the elasticity of intertemporal substitution).
- Notice that $$n$$ and the *level* of wealth do not appear: the Euler equation pins down the **slope** of the consumption path, not its **level**. The level is pinned down by the budget constraint.

### 2.5  The transversality condition

$$\lim_{t\to\infty} e^{-\int_0^t (r(s)-n)\,ds}\,a(t) = 0.$$

The present value of assets held at infinity must be zero. Together with the no-Ponzi condition, this means the household's lifetime budget holds with **equality**: it consumes everything (the present value of its wage income plus initial assets) and leaves nothing unused.

---

## 3  Firms and Factor Prices

Competitive firms hire capital and effective labour to maximise profit with technology $$F(K,AL)$$:

$$r + \delta = F_K(K,AL) = f'(k) \quad\Longrightarrow\quad \boxed{\,r = f'(k) - \delta\,}$$

$$w = \frac{\partial F}{\partial L} = A\,\big[f(k) - kf'(k)\big]$$

By Euler's theorem (CRS), payments to capital and labour exhaust output; profit is zero.

For later use, the wage per effective worker is $$\tilde w = f(k) - kf'(k)$$.

---

## 4  General Equilibrium: Two Differential Equations

### 4.1  Per-effective-worker variables

Let $$c = C/(AL) = c_{pc}/A$$, so $$\dot c/c = \dot c_{pc}/c_{pc} - g$$.

### 4.2  Capital accumulation (from the resource constraint)

In equilibrium, assets equal capital: $$a = K/L$$. The goods market clears: $$\dot K = Y - C - \delta K$$. The same derivation as in Solow gives

$$\boxed{\;\dot k = f(k) - c - (n+g+\delta)\,k\;}\qquad\text{(K-equation)}$$

The only change from Solow is that $$sf(k)$$ has been replaced by $$f(k)-c$$, where $$c$$ is now chosen by households.

### 4.3  Consumption dynamics (from the Euler equation)

Using $$r = f'(k)-\delta$$ and $$\dot c/c = (r-\rho)/\theta - g$$:

$$\boxed{\;\dot c = c\left[\frac{f'(k) - \delta - \rho - \theta g}{\theta}\right]\;}\qquad\text{(C-equation)}$$

### 4.4  The system

&#8203;$$k$$ is a **state** variable: it is inherited from past investment and cannot jump. $$c$$ is a **jump** variable: households choose it freely at each instant. Equilibrium is any solution of the two equations that satisfies $$k(0)=k_0$$, the transversality condition, and $$c(t)>0$$.

---

## 5  The Phase Diagram and the Saddle Path

### 5.1  The $$\dot k = 0$$ locus

$$c = f(k) - (n+g+\delta)k.$$

This is the same hump-shaped curve as consumption on the Solow balanced path. It starts at the origin, rises, reaches its maximum at the **golden-rule** capital stock $$k_{gr}$$ where $$f'(k_{gr}) = n+g+\delta$$, and then falls.

- **Above** the curve, $$c$$ is too high to sustain $$k$$, so $$\dot k<0$$.
- **Below** the curve, $$\dot k>0$$.

### 5.2  The $$\dot c = 0$$ locus

&#8203;$$\dot c = 0$$ requires $$f'(k) = \delta+\rho+\theta g$$. Since $$f'$$ is strictly decreasing, this holds at a single value $$k^*$$: the locus is a **vertical line** at $$k^*$$.

$$\boxed{\;f'(k^*) = \rho + \theta g + \delta\;}\qquad\text{(modified golden rule)}$$

- For $$k<k^*$$, $$f'(k)$$ is higher than $$\rho+\theta g+\delta$$, so $$\dot c>0$$: consumption rises.
- For $$k>k^*$$, $$\dot c<0$$.

### 5.3  The arrows

The two loci divide the $$(k,c)$$ plane into four regions. Horizontal movement: $$k$$ rises ($$\dot k>0$$) below the hump and falls ($$\dot k<0$$) above it. Vertical movement: $$c$$ rises ($$\dot c>0$$) to the left of $$k^*$$ and falls ($$\dot c<0$$) to the right. Putting the two together, trajectories in every region are pushed away from the steady state, except for exactly two trajectories (one from the left, one from the right) that run into it. These form the **saddle path**.

![RCK phase diagram with saddle path]({{ '/assets/images/notes/rck_1_phase_diagram.svg' | relative_url }}){: .align-center}

*Figure 1. The phase diagram. The vertical line is $$\dot c=0$$ and the hump is $$\dot k=0$$; they cross at the steady state. Grey arrows give the direction of motion in each region. Of all the paths, only the saddle path (black) reaches the steady state. A higher starting $$c$$ exhausts capital in finite time; a lower one piles up capital and violates the transversality condition.*

### 5.4  Why only the saddle path is an equilibrium

Given the initial $$k_0$$, the household picks the initial $$c(0)$$. The possibilities:

1. **$$c(0)$$ too high** (above the saddle path): the economy runs down capital too fast. Eventually $$k$$ hits zero in finite time with $$c>0$$, which is infeasible. (Household would be consuming more than it can ever produce.) This path is ruled out by feasibility.
2. **$$c(0)$$ too low** (below the saddle path): $$k$$ keeps rising past $$k^*$$ and consumption eventually falls towards zero while capital approaches the level where all output is needed just to replace and equip it. The household over-saves forever, leaving ever-more valuable assets unused: $$\lim e^{-\int(r-n)}a>0$$, which **violates the transversality condition**. Utility could be raised by consuming more now. This path is ruled out by optimality.
3. **$$c(0)$$ on the saddle path:** the only trajectory that converges to $$(k^*,c^*)$$, satisfies feasibility and the TVC. This is the equilibrium.

**Key point.** The transversality condition is what rules out explosive over-saving. This is the source of dynamic efficiency in RCK.

---

![Transition from low capital in the RCK model]({{ '/assets/images/notes/rck_4_transition.svg' | relative_url }}){: .align-center}

*Figure 2. Transition from $$k_0$$ below $$k^*$$ along the saddle path. Capital and consumption rise towards their steady-state values, and the saving rate $$1-c/y$$ starts high and falls to $$s^*$$. In RCK the saving rate is chosen by households, not fixed as in Solow.*

## 6  The Steady State and Its Stability

### 6.1  The steady state

$$f'(k^*) = \rho+\theta g+\delta, \qquad c^* = f(k^*) - (n+g+\delta)k^*.$$

On the balanced growth path, per-effective-worker $$k$$ and $$c$$ are constant, and per-worker quantities grow at $$g$$, **exactly as in Solow**. Long-run growth is still exogenous.

### 6.2  Steady state is below the golden rule

Since $$B>0$$ is equivalent to $$\rho+\theta g > n+g$$,

$$f'(k^*) = \rho+\theta g+\delta > n+g+\delta = f'(k_{gr}).$$

&#8203;$$f'$$ is decreasing, so $$k^*<k_{gr}$$. The RCK economy **always stays below the golden-rule capital stock**: households are impatient ($$\rho>0$$), so they never accumulate enough to maximise steady-state consumption. This is the **modified** golden rule: it maximises discounted utility, not steady-state consumption.

### 6.3  Stability: the saddle property

Linearise at $$(k^*,c^*)$$. The Jacobian entries:

- &#8203;$$\dfrac{\partial\dot k}{\partial k} = f'(k^*) - (n+g+\delta) = \rho + \theta g - n - g = \rho - n - (1-\theta)g = B > 0$$,
- &#8203;$$\dfrac{\partial\dot k}{\partial c} = -1$$,
- &#8203;$$\dfrac{\partial\dot c}{\partial k} = \dfrac{c^*f''(k^*)}{\theta}<0$$,
- $$\dfrac{\partial\dot c}{\partial c} = 0$$ (the bracket vanishes at the steady state).

Jacobian $$J = \begin{pmatrix} B & -1 \\ c^*f''/\theta & 0\end{pmatrix}$$. Then $$\det J = c^* f''(k^*)/\theta <0$$. A negative determinant means the eigenvalues have **opposite signs**: one negative (stable arm), one positive. The steady state is a **saddle point**. The eigenvalues solve

$$\mu^2 - B\mu + \frac{c^*f''(k^*)}{\theta} = 0.$$

The negative root $$\mu_1<0$$ gives the **speed of convergence** along the saddle path: $$k(t)-k^* \approx e^{\mu_1 t}(k_0-k^*)$$.

### 6.4  Cobb-Douglas closed form

With $$f(k)=k^\alpha$$:

$$\alpha k^{*\alpha-1} = \rho+\theta g+\delta \;\Rightarrow\; k^* = \left(\frac{\alpha}{\rho+\theta g+\delta}\right)^{\frac{1}{1-\alpha}}.$$

The **saving rate** on the BGP is

$$s^* = \frac{(n+g+\delta)k^*}{f(k^*)} = (n+g+\delta)\,k^{*\,1-\alpha} = \frac{\alpha\,(n+g+\delta)}{\rho+\theta g+\delta}.$$

Since $$\rho+\theta g > n+g$$, $$s^*<\alpha$$: the saving rate is below capital's share, matching the golden-rule comparison. Unlike Solow, $$s^*$$ is not a free parameter: it is determined by preferences ($$\rho,\theta$$), technology ($$\alpha,\delta$$) and growth ($$n,g$$).

---

## 7  Comparative Statics

| Change | Effect on $$k^*$$ | Reason |
|---|---|---|
| $$\rho\uparrow$$ (more impatient) | $$\downarrow$$ | $$f'(k^*)=\rho+\theta g+\delta$$ rises, so $$k^*$$ falls |
| $$\theta\uparrow$$ (stronger smoothing motive, with $$g>0$$) | $$\downarrow$$ | The required return $$\rho+\theta g+\delta$$ rises: with growing incomes, households who dislike steep consumption growth want to consume more now and save less |
| $$\delta\uparrow$$ | $$\downarrow$$ | Higher required return |
| $$n\uparrow$$ | **no effect** on $$k^*$$ | $$n$$ enters the $$\dot k=0$$ locus but not the $$\dot c=0$$ locus; the steady state $$k^*$$ is independent of $$n$$ |
| $$g\uparrow$$ | $$\downarrow$$ (if $$\theta>0$$) | Same channel as $$\theta$$ |

**Contrast with Solow:** population growth does **not** affect $$k^*$$ in RCK, because households adjust saving optimally to offset capital dilution, whereas Solow's mechanical saving rate does not.

**Permanent increase in $$\rho$$:** $$k^*$$ falls. The $$\dot c=0$$ line shifts left. On impact $$c$$ **jumps up** to the new saddle path (the households consume more now because they are more impatient) and then falls gradually as capital is run down to the new lower steady state.

---

![Effect of a rise in the discount rate]({{ '/assets/images/notes/rck_2_impatience_shock.svg' | relative_url }}){: .align-center}

*Figure 3. A permanent rise in the discount rate $$\rho$$ (from 0.04 to 0.06). The $$\dot c=0$$ locus shifts left. Consumption jumps up on impact, because households value the present more, and then falls as capital is run down to the lower steady state $$k^*_1$$. A jump of $$c$$ is only possible because $$c$$ is a jump variable.*

## 8  The Social Planner

A benevolent planner who maximises the same utility function subject only to the **resource constraint** (no prices, no markets) solves

$$\max \int_0^\infty e^{-(\rho-n)t}\,u(c_{pc})\,dt \quad\text{s.t.}\quad \dot k = f(k) - c - (n+g+\delta)k.$$

The Hamiltonian first-order conditions give

$$\frac{\dot c}{c} = \frac{f'(k)-\delta-\rho-\theta g}{\theta},$$

which is **exactly** the competitive Euler equation, with $$f'(k)-\delta$$ in place of $$r$$. So:

> **The competitive equilibrium of the RCK model coincides with the planner's optimum.**

This is the **First Welfare Theorem** in action: the competitive allocation is Pareto efficient. The same dynamics are obtained whether we decentralise or plan.

The Second Welfare Theorem also holds: any Pareto-optimal path can be decentralised with the right lump-sum transfers.

---

## 9  Nash Equilibrium, Pareto Optimality and Dynamic Inefficiency

### 9.1  Why this question matters

A competitive equilibrium is a "Nash equilibrium of price takers": each household and each firm chooses the best action *given prices* and cannot gain by deviating on its own. The prisoner's dilemma (Preliminary F) warns that unilateral optimality does not guarantee collective efficiency. When does a competitive equilibrium escape that trap?

### 9.2  The First Welfare Theorem

**Statement.** If markets are complete, agents are price takers, preferences are locally non-satiated, and there are **no externalities** (every effect of one agent's action on another operates through prices), then every competitive equilibrium is Pareto efficient.

**Idea of the proof.** Suppose another feasible allocation made someone strictly better off and nobody worse off. At the equilibrium prices, the better allocation must cost at least as much for everyone and strictly more for someone. Sum over all agents: the total cost of the alternative exceeds the total value of the economy's resources, so the alternative cannot be feasible.

**The hidden step.** The last sentence compares two *sums*. If the sum is over an **infinite** number of goods or agents, and the total value of resources is itself **infinite**, then "strictly more than infinity" is meaningless and the proof breaks. The theorem therefore needs the **value of the aggregate endowment to be finite**.

### 9.3  Dynamic inefficiency: definition

An allocation is **dynamically inefficient** if it is possible to **raise consumption at some dates without lowering it at any date**, by holding less capital. Formally there exists a feasible alternative with $$c'_t\ge c_t$$ for all $$t$$ and $$c'_t>c_t$$ for some $$t$$. In a model with the Solow technology, it is equivalent to **over-accumulation of capital**:

$$k^*>k_{gr} \iff f'(k^*)<n+g+\delta \iff r^*<n+g.$$

It is a failure of the First Welfare Theorem: a Pareto-dominating allocation exists, and the economy is not at the efficient frontier.

### 9.4  RCK is always dynamically efficient

The interest rate at the steady state is

$$r^* = f'(k^*)-\delta = \rho+\theta g.$$

Compare with the growth rate $$n+g$$:

$$r^* - (n+g) = \rho + \theta g - n - g = \rho - n - (1-\theta)g = B > 0.$$

**The efficiency condition $$r^*>n+g$$ is exactly the finiteness condition $$B>0$$.** Two facts are the same fact:

- $$B>0$$ makes the household's lifetime utility finite (Section 1.4) and the transversality condition satisfiable.
- &#8203;$$B>0$$ makes the interest rate exceed the growth rate, so the present value of the economy's resources is finite: $$\int e^{-\int(r-n)}\,dt<\infty$$ as discounting beats growth. That is exactly the hidden condition for the First Welfare Theorem in 9.2.

Equivalently, $$k^*<k_{gr}$$ (Section 6.2). **The economy never over-accumulates.** Because households are impatient, they stop accumulating once the return has fallen to $$\rho+\theta g$$, which is strictly above $$n+g$$. They never push the return down to the growth rate, and the TVC rules out any path that tries.

![Dynamic efficiency in RCK versus Solow]({{ '/assets/images/notes/rck_3_efficiency.svg' | relative_url }}){: .align-center}

*Figure 4. Dynamic efficiency. Left: in RCK the net return $$f'(k)-\delta$$ at the steady state equals $$\rho+\theta g$$ and stays above $$n+g$$, so $$B>0$$ and there is no over-accumulation. Right: a Solow economy with a very high saving rate ($$s=0.5$$) has a steady state to the right of the golden rule, where the return is below $$n+g$$: dynamically inefficient.*

### 9.5  Where Nash and Pareto come apart: the overlapping generations (OLG) economy

The same logic, in a setting without a single infinitely-lived dynasty, shows that a competitive equilibrium *can* fail to be Pareto optimal. *(These notes only sketch the idea; see the OLG notes for the full model.)*

**Setting.** In Diamond's OLG model, people live two periods: they work and save when young, and consume the proceeds when old. A new cohort is born every period, growing at rate $$n$$.

- Each generation is a price-taking optimiser: given $$r$$ and $$w$$, it chooses saving to maximise lifetime utility. So the competitive equilibrium is a "Nash equilibrium" among generations.
- The aggregate capital stock is the sum of the saving of the young.

**What goes wrong.** Savings decisions depend on prices and income, not on the golden-rule condition. In equilibrium it can happen that $$r^*<n$$ (here $$g=0$$), so that

$$k^*>k_{gr}.$$

The economy is **dynamically inefficient**: each worker saves a lot, but the return on saving is so low that the extra capital hardly pays for itself.

**Why the equilibrium is Pareto inefficient.**

- **No trade across generations.** A young person cannot trade with the generations not yet born. The market that would let the old of today share in the output of the future does not exist. Markets are *incomplete* in time.
- **The welfare-theorem proof fails:** there are infinitely many dated goods and infinitely many agents, and the value of aggregate resources can be infinite when $$r<n$$ (growth in numbers outpaces discounting).
- **A Pareto improvement exists:** a **pay-as-you-go** transfer scheme. Each young person pays a tax $$\tau$$ and each old person receives $$(1+n)\tau$$ (the contributions of the more numerous young). This delivers a return of $$n$$ on the contributions, which is **greater** than $$r<n$$ in the private market. The first generation of old gets a windfall, and every later generation is better off too. Nobody is made worse off.

This is the intergenerational analogue of the prisoner's dilemma: privately optimal saving by each generation, taking prices as given, is collectively wasteful.

**Contrast.** In RCK the dynasty *internalises* the future: parents care about their descendants, so the "missing market" between generations is not missing. The dynasty is a single decision-maker over the infinite horizon, and the TVC enforces $$r>n+g$$.

### 9.6  Summary table

| | Solow | RCK | OLG (Diamond) |
|---|---|---|---|
| Who decides saving? | Exogenous $$s$$ | Optimising infinitely lived dynasty | Optimising two-period-lived generations |
| Is $$k^*$$ pinned by preferences? | No | Yes: $$f'(k^*)=\rho+\theta g+\delta$$ | Yes, through the saving function of the young |
| Dynamically inefficient? | Possible ($$s>s_{gr}$$) | **Never** ($$r^*-n-g=B>0$$) | Possible ($$r^*<n$$) |
| First Welfare Theorem | Not applicable (no optimisation) | Holds | **Fails** |
| Role of policy | None needed for efficiency except $$s$$ | None needed | Intergenerational transfers (pensions, public debt) can improve welfare |

### 9.7  Other sources of Nash $$\neq$$ Pareto in growth models

Dynamic inefficiency is one failure of the welfare theorem. Others come from outside the competitive framework:

- **Externalities.** If private firms ignore knowledge spillovers (as in Romer 1990), the decentralised economy invests too little in research and grows **too slowly**: the equilibrium is Pareto inefficient even though the economy is not over-accumulating.
- **Market power.** Monopolistic competition in intermediate goods creates a markup and distorts the allocation of resources.
- **Taxes.** Distortionary taxes on capital income drive a wedge between $$r$$ and the marginal product of capital.

In each case the cause is the same as in the prisoner's dilemma: an agent's choice affects others through a channel that is not priced.

---

## 10  Worked Numerical Example

Parameters: $$\alpha=1/3$$, $$\rho=0.04$$, $$\theta=2$$, $$g=0.02$$, $$n=0.01$$, $$\delta=0.05$$.

**Check $$B>0$$.** $$B=\rho-n-(1-\theta)g = 0.04-0.01+0.02 = 0.05>0$$. ✓

**Steady state.**

$$\rho+\theta g+\delta = 0.04+0.04+0.05 = 0.13, \qquad k^* = \left(\frac{1/3}{0.13}\right)^{1.5} \approx 2.564^{1.5}\approx 4.11.$$

$$y^*=k^{*1/3} = 2.564^{0.5}\approx 1.60, \qquad s^*=\frac{\alpha(n+g+\delta)}{\rho+\theta g+\delta} = \frac{(1/3)(0.08)}{0.13}\approx 0.205.$$

$$c^* = (1-s^*)y^* \approx 0.795\times1.60 \approx 1.27.$$

**Interest rate and growth.** $$r^*=\rho+\theta g = 0.08$$, $$n+g=0.03$$. So $$r^*>n+g$$: **dynamically efficient**. $$B=r^*-(n+g)=0.05$$ ✓.

**Golden rule for comparison.** $$k_{gr} = \big(\tfrac{1/3}{0.08}\big)^{1.5}\approx 8.5 > k^*\approx 4.1$$. The economy holds only about half the golden-rule capital stock, and $$s_{gr}=1/3 > s^*=0.205$$.

**Convergence.** With $$f''(k^*) = \alpha(\alpha-1)k^{*\alpha-2}\approx -0.0211$$, we get $$c^*f''/\theta\approx -0.0134$$ and the characteristic equation $$\mu^2 - 0.05\mu - 0.0134=0$$ gives $$\mu\approx -0.094$$ and $$+0.144$$. The stable root implies convergence at about **9.4% per year** (half-life about 7 years).

---

## 11  Practice Questions and Solutions

**Q1.** Derive the Euler equation $$\dot c_{pc}/c_{pc} = (r-\rho)/\theta$$.

*Solution.* See Section 2.4: take logs of $$e^{-(\rho-n)t}u'(c)=\mu$$, differentiate, substitute $$\dot\mu/\mu=-(r-n)$$, and use $$-cu''/u'=\theta$$.

**Q2.** Show that $$r^*>n+g$$ in the RCK steady state if and only if $$B>0$$.

*Solution.* $$r^*=\rho+\theta g$$ so $$r^*-n-g=\rho-n-(1-\theta)g=B$$.

**Q3.** What happens if $$B\le 0$$?

*Solution.* Lifetime utility along a balanced path diverges (the integral is infinite), so there is no maximum: the household could always do better by postponing consumption. No equilibrium exists. Economically, $$r\le n+g$$ would mean the economy is dynamically inefficient, which an optimising infinitely lived household would never allow.

**Q4.** In the prisoner's dilemma with payoffs $$(C,C)=(5,5)$$, $$(C,D)=(0,6)$$, $$(D,C)=(6,0)$$, $$(D,D)=(1,1)$$, find the Nash equilibrium and say whether it is Pareto efficient.

*Solution.* $$D$$ is a strictly dominant strategy ($$6>5$$ and $$1>0$$), so $$(D,D)$$ is the unique Nash equilibrium, with payoffs $$(1,1)$$. It is Pareto dominated by $$(C,C)=(5,5)$$: **not** Pareto efficient.

**Q5.** Using the RCK steady state with Cobb-Douglas, show the saving rate is below $$\alpha$$.

*Solution.* $$s^*=\alpha(n+g+\delta)/(\rho+\theta g+\delta)$$. Since $$\rho+\theta g>n+g$$ (equivalent to $$B>0$$), the denominator exceeds the numerator's bracket, so $$s^*<\alpha$$.

**Q6.** Why does a rise in $$n$$ not change $$k^*$$ in RCK but lowers it in Solow?

*Solution.* In RCK, $$k^*$$ is determined by $$f'(k^*)=\rho+\theta g+\delta$$, which has no $$n$$. Households adjust consumption and saving so that capital per effective worker is the same. In Solow $$k^*$$ solves $$sf(k)=(n+g+\delta)k$$ and $$s$$ is fixed, so a higher $$n$$ dilutes capital.

**Q7.** Explain, in a few lines, why a competitive equilibrium in OLG may not be Pareto efficient but in RCK it is.

*Solution.* In RCK the infinitely lived dynasty internalises all future generations and the TVC forces $$r>n+g$$, so the value of resources is finite and the First Welfare Theorem applies. In OLG, generations are finitely lived and cannot trade with the unborn. The equilibrium can have $$r<n$$ (over-accumulation), the aggregate value of resources is infinite, and a pay-as-you-go transfer scheme can make everyone better off.

---

## Summary

- RCK keeps Solow's technology but replaces the fixed saving rate with **optimising, infinitely lived households**.
- Euler equation: $$\dot c_{pc}/c_{pc}=(r-\rho)/\theta$$. With $$r=f'(k)-\delta$$ this gives $$\dot c = c\,[f'(k)-\delta-\rho-\theta g]/\theta$$.
- Two-equation system in $$(k,c)$$: $$k$$ is a state, $$c$$ a jump variable. The steady state is a **saddle point**; the **transversality condition** selects the saddle path.
- Steady state: $$f'(k^*)=\rho+\theta g+\delta$$ (the **modified golden rule**); $$k^*<k_{gr}$$.
- **Dynamic inefficiency** means over-accumulation of capital, $$r<n+g$$: consumption could be raised at all dates by saving less.
- RCK is **never** dynamically inefficient, since $$r^*-(n+g)=\rho-n-(1-\theta)g=B>0$$, the same condition that makes utility finite.
- The competitive equilibrium equals the planner's solution: the **First Welfare Theorem holds**.
- Nash (price-taking) equilibrium can differ from Pareto optimum when there are externalities or missing markets; the OLG economy is the leading example of dynamic inefficiency.
