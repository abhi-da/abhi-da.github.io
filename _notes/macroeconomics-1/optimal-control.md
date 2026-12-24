---
layout: single
title: "Optimal Control in Continuous Time: the Hamiltonian, Pontryagin and the Ramsey Phase Diagram"
date: 2026-12-24
subject: "Macroeconomics I"
part: "Dynamic optimisation"
toc: true
wide: true
order: 11
---

In the previous chapter, time moved in steps: period $$t$$, then $$t+1$$. Many macro models, including the Ramsey–Cass–Koopmans model, are written in **continuous time**, where capital $$k(t)$$ changes smoothly and the law of motion is a differential equation $$\dot k = dk/dt$$. The tool for these problems is **optimal control**. The ideas are the same as in dynamic programming: a state, a control, a law of motion, a discounted payoff, a first-order condition, and a condition at infinity. Only the calculus is different.

This chapter explains where each object comes from before using it. We first see continuous time as the limit of discrete time, then derive the Hamiltonian and the Pontryagin conditions, read the multiplier as a price, move to the current-value form used in macro, prove sufficiency, and finally build the Ramsey model and its phase diagram step by step, with a numerical example.

**Recommended books, from the gentlest.**

1. Avinash Dixit, *Optimization in Economic Theory*, the chapters on the Hamiltonian. Short and intuitive.
2. Maurice Obstfeld, "Dynamic Optimization in Continuous-Time Economic Models (A Guide for the Perplexed)", NBER Working Paper 1990 (free). Ten pages that explain the Hamiltonian by the same limit argument as Section 2 below. If you read one thing on this topic, read this.
3. David Romer, *Advanced Macroeconomics*, Chapter 2 (the Ramsey model with the phase diagram) and its Appendix on the Hamiltonian.
4. Morton Kamien and Nancy Schwartz, *Dynamic Optimization*. Calculus of variations and optimal control for economists, with many examples.
5. Daron Acemoglu, *Introduction to Modern Economic Growth*, Chapters 7 and 10: a rigorous treatment of the Ramsey model and the transversality condition.
6. Alpha Chiang, *Elements of Dynamic Optimization*: slow, step by step, a good reference for the phase diagram.

*Prerequisites: the dynamic programming chapter (this folder), eigenvalues and the classification of $$2 \times 2$$ systems (Mathematics notes, Chapter 10), and the Lagrange theorem (Chapter 14).*

---

## 1. From discrete to continuous time

Take the discrete problem $$\max \sum_{t=0}^\infty \beta^t u(c_t)$$ with $$k_{t+1} - k_t = f(k_t) - \delta k_t - c_t$$. Now let a period have length $$\Delta$$ (a small number, like one day instead of one year). Then the discount factor between two dates is $$\beta = e^{-\rho \Delta}$$, where $$\rho > 0$$ is the **discount rate** (the interest rate at which you are indifferent between a unit today and a larger one later). Flows are measured per unit of time, so in one short period consumption is $$c \Delta$$ and the change in capital is $$[f(k) - \delta k - c] \Delta$$. The problem becomes

$$
\max \sum_{t} e^{-\rho t \Delta} \, u(c_t) \, \Delta \quad \text{subject to} \quad \frac{k_{t+\Delta} - k_t}{\Delta} = f(k_t) - \delta k_t - c_t.
$$

Let $$\Delta \to 0$$. The sum becomes an integral and the difference quotient becomes a derivative:

$$
\boxed{ \; \max_{c(\cdot)} \int_0^\infty e^{-\rho t} u(c(t)) \, dt \quad \text{subject to} \quad \dot k(t) = f(k(t)) - \delta k(t) - c(t), \quad k(0) = k_0. \; } \tag{1}
$$

Everything that follows is a way of solving problems of the type (1). The **state** is $$k(t)$$ (it cannot jump: capital is built up gradually). The **control** is $$c(t)$$ (it can jump: the household can change consumption at any moment). This distinction between a state, which moves continuously, and a control or "jump variable", which adjusts instantly, is central to the phase diagram below.

**The general problem.** Choose a control path $$u(t)$$ (we use $$u$$ for the generic control, not utility) to maximise

$$
J = \int_0^T f(x(t), u(t), t) \, dt \quad \text{subject to} \quad \dot x(t) = g(x(t), u(t), t), \quad x(0) = x_0 \text{ given}. \tag{2}
$$

&#8203;$$f$$ is the flow payoff and $$g$$ describes how the state moves. The horizon $$T$$ may be finite or infinite, and the terminal state may be fixed or free.

---

## 2. Where the Hamiltonian comes from

The calculus-of-variations way to handle a constraint is to attach a multiplier. In (2) the constraint $$\dot x = g$$ holds at **every date**, so it needs a multiplier at every date: a function $$\lambda(t)$$, called the **costate variable**. Form the Lagrangian

$$
\mathcal L = \int_0^T \Big[ f(x, u, t) + \lambda(t) \big( g(x, u, t) - \dot x \big) \Big] dt.
$$

For any feasible path the bracket $$g - \dot x$$ is zero, so $$\mathcal L = J$$. We now maximise $$\mathcal L$$ without the constraint. The term $$\lambda \dot x$$ is awkward, because we are going to vary $$x$$ and its derivative $$\dot x$$ together. Integrate it by parts:

$$
- \int_0^T \lambda \dot x \, dt = - \Big[ \lambda x \Big]_0^T + \int_0^T \dot \lambda \, x \, dt.
$$

Substituting and collecting terms,

$$
\mathcal L = \int_0^T \Big[ \underbrace{f + \lambda g}_{H} + \dot \lambda x \Big] dt - \lambda(T) x(T) + \lambda(0) x_0 .
$$

The expression in braces is the **Hamiltonian**:

$$
H(x, u, \lambda, t) = f(x, u, t) + \lambda \, g(x, u, t). \tag{3}
$$

**What the Hamiltonian says.** $$H$$ is the *total* value of using control $$u$$ at date $$t$$: the direct payoff $$f$$, plus the value of the change in the state, $$g$$, which is worth $$\lambda$$ per unit. The costate $$\lambda(t)$$ is the **shadow price of the state**: the value, in units of the objective, of one more unit of $$x$$ at date $$t$$. (Section 3 proves this.) A household deciding about consumption weighs the utility of eating now ($$f$$) against the value of the capital she would have built instead ($$\lambda g$$). That is the entire economic content of $$H$$.

**First-order conditions.** Now vary $$u(t)$$ and $$x(t)$$ at each date separately.

* Vary the control $$u(t)$$. Only $$H$$ depends on it, and the variation can be anything at each date, so $$H_u = 0$$ for all $$t$$.
* Vary the state $$x(t)$$ at an interior date. $$x$$ appears in $$H$$ and in $$\dot \lambda x$$, so $$H_x + \dot \lambda = 0$$.
* Vary the terminal state $$x(T)$$ if it is free. It appears only in $$-\lambda(T) x(T)$$ (and in $$H$$ and $$\dot \lambda x$$ inside the integral at the single date $$T$$, which has zero weight), which gives $$\lambda(T) = 0$$. We see why in Section 3.

> **Theorem 1 (Pontryagin's maximum principle, the necessary conditions).** If $$(x^*(t), u^*(t))$$ solves (2), there is a costate path $$\lambda(t)$$ such that for all $$t \in [0, T]$$:
>
> $$
> \begin{aligned}
> & \text{(i) Maximisation: } & u^*(t) \text{ maximises } H(x^*(t), u, \lambda(t), t) \text{ over } u; \text{ if interior, } H_u = 0, \\
> & \text{(ii) Costate equation: } & \dot \lambda = - H_x, \\
> & \text{(iii) State equation: } & \dot x = H_\lambda = g(x, u, t), \quad x(0) = x_0, \\
> & \text{(iv) Transversality: } & \lambda(T) = 0 \text{ if } x(T) \text{ is free}.
> \end{aligned}
> $$

The theorem gives a system of differential equations in the pair $$(x, \lambda)$$ with two boundary conditions: $$x(0) = x_0$$ at the start and $$\lambda(T) = 0$$ (or another condition) at the end. This is a **two-point boundary value problem**, not an initial value problem. It is the continuous-time version of the saddle path in the previous chapter: the right initial value of the costate is the one that makes the terminal condition hold.

> **Example 1 (a cake in continuous time, finite horizon).** Choose consumption $$c(t) \ge 0$$ to maximise $$\int_0^T e^{-\rho t} \ln c(t) \, dt$$ with the cake $$W$$ obeying $$\dot W = - c$$, $$W(0) = W_0$$, and $$W(T) \ge 0$$. Hamiltonian: $$H = e^{-\rho t} \ln c - \lambda c$$. Conditions: $$H_c = e^{-\rho t} / c - \lambda = 0$$ so $$c = e^{-\rho t} / \lambda$$; and $$\dot \lambda = - H_W = 0$$, so $$\lambda$$ is a constant. Therefore $$c(t) = c(0) e^{-\rho t}$$: **consumption falls at the rate $$\rho$$.** (The household is impatient; compare the discrete result $$c_{t+1} = \beta c_t$$.) The constant is fixed by using the whole cake, $$\int_0^T c \, dt = W_0$$: $$c(0) (1 - e^{-\rho T}) / \rho = W_0$$, so $$c(0) = \rho W_0 / (1 - e^{-\rho T})$$. As $$T \to \infty$$, $$c(0) \to \rho W_0$$: eat the fraction $$\rho$$ of what is left, per unit time. (Check with the discrete answer $$c = (1 - \beta) W$$: since $$1 - e^{-\rho \Delta} \approx \rho \Delta$$, they agree when $$\Delta$$ is small.)

---

## 3. The costate is a price (and where the transversality condition comes from)

Define the **value function** $$V(x_0, T)$$ as the maximum of $$J$$ when the initial state is $$x_0$$. From the Lagrangian above, when we change $$x_0$$ by a small amount $$dx_0$$, the only term that depends on it directly (apart from the optimality conditions, which make all other first-order effects vanish) is $$\lambda(0) x_0$$. Hence

$$
\frac{\partial V}{\partial x_0} = \lambda(0). \tag{4}
$$

The same argument at any date $$t$$ (restart the problem at $$t$$ with state $$x(t)$$) gives $$\lambda(t) = \partial V / \partial x$$ at date $$t$$. **The costate is the marginal value of the state**, exactly the object $$V'(x)$$ of the Bellman chapter. In the discrete envelope formula (3) of that chapter, $$V'(x) = F_x$$; here the equivalent statement is $$\dot \lambda = - H_x$$ (the shadow price changes over time according to how useful the state is).

*This explains the terminal condition.* If the state at the end is free and has no value after $$T$$, one more unit of it at $$T$$ is worth nothing: $$\lambda(T) = 0$$. If the final state must be at least $$x_T$$ (as with the cake), then $$\lambda(T) \ge 0$$ and $$\lambda(T) (x(T) - x_T) = 0$$ (complementary slackness): the shadow price is positive only if the constraint binds. If the final state is a given number $$x_T$$, $$\lambda(T)$$ is free and the condition is $$x(T) = x_T$$.

> **Link with dynamic programming: the Hamilton–Jacobi–Bellman (HJB) equation.** Divide the horizon in short intervals of length $$dt$$. The principle of optimality says $$V(x, t) = \max_u \{ f(x, u, t) \, dt + V(x + g \, dt, t + dt) \}$$. Expand $$V(x + g\,dt, t + dt) \approx V + V_x g \, dt + V_t \, dt$$ and cancel $$V$$ on both sides, divide by $$dt$$:
>
> $$
> - V_t(x, t) = \max_u \big\{ f(x, u, t) + V_x(x, t) \, g(x, u, t) \big\}. 
> $$
>
> The expression in braces is the Hamiltonian with $$\lambda = V_x$$, so the maximum principle and the Bellman equation say the same thing. The Hamiltonian approach is easier when there are no shocks: it gives ordinary differential equations. The HJB approach is needed when there is uncertainty (see the continuous-time stochastic version of the Bellman equation in finance and macro).

---

## 4. The infinite horizon and the current-value Hamiltonian

For infinite horizon problems with discounting, the problem is

$$
\max \int_0^\infty e^{-\rho t} \, F(x, u) \, dt \quad \text{subject to} \quad \dot x = g(x, u), \; x(0) = x_0.
$$

The Hamiltonian $$H = e^{-\rho t} F + \lambda g$$ depends on time through $$e^{-\rho t}$$, which is inconvenient. The trick: define the **current-value costate** $$\mu(t) = e^{\rho t} \lambda(t)$$, the value of the state measured in units of date-$$t$$ goods instead of date-$$0$$ goods. The **current-value Hamiltonian** is

$$
\hat H(x, u, \mu) = F(x, u) + \mu \, g(x, u) = e^{\rho t} H. \tag{5}
$$

Rewrite the conditions. $$H_u = 0$$ becomes $$\hat H_u = 0$$. For the costate: $$\mu = e^{\rho t} \lambda$$, so $$\dot \mu = \rho e^{\rho t} \lambda + e^{\rho t} \dot \lambda = \rho \mu - e^{\rho t} H_x = \rho \mu - \hat H_x$$. So

$$
\hat H_u = 0, \qquad \dot \mu = \rho \mu - \hat H_x, \qquad \dot x = g(x, u). \tag{6}
$$

**Reading $$\dot \mu = \rho \mu - \hat H_x$$.** Write it as $$\rho \mu = \hat H_x + \dot \mu$$. The left side is what you would earn by selling one unit of the state and putting its value $$\mu$$ at the interest rate $$\rho$$. The right side is what you earn by keeping the unit: the direct benefit $$\hat H_x$$ (a "dividend") plus the capital gain $$\dot \mu$$. At the optimum the two are equal. This is an asset-pricing equation, and it is the same as the no-arbitrage equation in finance.

**The transversality condition at infinity.** The correct condition for the infinite horizon problem is

$$
\lim_{t \to \infty} e^{-\rho t} \, \mu(t) \, x(t) = 0 \quad \Longleftrightarrow \quad \lim_{t \to \infty} \lambda(t) x(t) = 0. \tag{7}
$$

It says the present value of the state left over at infinity is zero. This is the continuous-time version of (7) of the previous chapter: by $$\mu = u'(c)$$ in the growth model, $$e^{-\rho t} u'(c) k$$ corresponds to $$\beta^t u'(c_t) k_{t+1}$$. **Warning:** for infinite horizons, $$\lambda(\infty) = 0$$ is *not* the right condition in general (it is neither necessary nor sufficient). Use (7), the product of $$\lambda$$ and the state. Halkin (1974) gave counterexamples where the naive condition fails; see also Acemoglu, Chapter 7.

> **Theorem 2 (sufficiency, Mangasarian).** Suppose $$F$$ and $$g$$ are concave in $$(x, u)$$ and $$\mu(t) \ge 0$$ whenever $$g$$ is not linear in $$(x, u)$$. If a feasible path with costate $$\mu$$ satisfies the conditions (6) and the transversality condition (7), it is optimal.
>
> *Proof sketch.* For any feasible $$(x, u)$$, concavity gives $$F(x, u) + \mu g(x, u) \le F(x^*, u^*) + \mu g(x^*, u^*) + \hat H_x^* (x - x^*) + \hat H_u^*(u - u^*)$$, and $$\hat H_u^* = 0$$. Use $$\hat H_x^* = \rho \mu - \dot \mu$$ and $$g = \dot x$$. Integrating against $$e^{-\rho t}$$, the integrand becomes a total derivative: $$-\frac{d}{dt} [e^{-\rho t} \mu (x - x^*)]$$. Evaluating it between $$0$$ and $$T$$ (where $$x(0) = x^*(0)$$) leaves $$- e^{-\rho T} \mu(T) (x(T) - x^*(T))$$. With $$\mu \ge 0$$, $$x(T) \ge 0$$, this is at least $$- e^{-\rho T} \mu(T) x^*(T)$$, which tends to $$0$$ by (7). So $$J^* - J \ge 0$$ in the limit. $$\blacksquare$$

The structure is exactly the proof of Theorem 4 in the previous chapter, with the sum replaced by an integral.

---

## 5. The Ramsey model, step by step

A representative household (or a benevolent planner) maximises

$$
\int_0^\infty e^{-\rho t} u(c(t)) \, dt \quad \text{s.t.} \quad \dot k = f(k) - \delta k - c, \quad k(0) = k_0 > 0, \quad k(t) \ge 0.
$$

(There is no population growth or technical progress here, to keep the algebra short; they are added in Exercise 8.) Assume $$u' > 0$$, $$u'' < 0$$, $$f' > 0$$, $$f'' < 0$$ and the Inada conditions $$f'(0) = \infty$$, $$f'(\infty) = 0$$.

**Step 1: the current-value Hamiltonian.** $$\hat H = u(c) + \mu [ f(k) - \delta k - c ]$$.

**Step 2: first-order conditions.**

* Control: $$\hat H_c = u'(c) - \mu = 0$$, so $$\mu = u'(c)$$. *The shadow price of capital equals the marginal utility of consumption.* This is natural: one unit of output can be eaten (worth $$u'(c)$$) or invested (worth $$\mu$$), so at the optimum they have the same value.
* Costate: $$\dot \mu = \rho \mu - \hat H_k = \rho \mu - \mu [ f'(k) - \delta ] = \mu [ \rho + \delta - f'(k) ]$$.
* State: $$\dot k = f(k) - \delta k - c$$.

**Step 3: eliminate $$\mu$$.** Differentiate $$\mu = u'(c)$$ in time: $$\dot \mu = u''(c) \dot c$$. Divide by $$\mu = u'(c)$$:

$$
\frac{\dot \mu}{\mu} = \frac{u''(c) \dot c}{u'(c)} = - \sigma(c) \frac{\dot c}{c}, \qquad \sigma(c) = - \frac{c \, u''(c)}{u'(c)} .
$$

Here $$\sigma$$ is the coefficient of relative risk aversion, and $$1/\sigma$$ is the **elasticity of intertemporal substitution**. Substituting into the costate equation, $$\dot \mu / \mu = \rho + \delta - f'(k)$$, gives the **Keynes–Ramsey rule**:

$$
\boxed{ \; \frac{\dot c}{c} = \frac{1}{\sigma} \Big[ f'(k) - \delta - \rho \Big]. \; } \tag{8}
$$

**Reading (8).** $$f'(k) - \delta$$ is the net return on saving. $$\rho$$ is impatience. If the return exceeds impatience, the household gives up consumption now to have more later, so consumption grows; the growth rate is larger when she is more willing to substitute over time (small $$\sigma$$). This is the continuous-time version of the Euler equation (6) of the previous chapter. For CRRA utility $$u = c^{1-\sigma} / (1 - \sigma)$$, $$\sigma$$ is constant.

**Step 4: the transversality condition.** (7) reads $$\lim e^{-\rho t} u'(c) k = 0$$. It rules out paths where capital is accumulated forever and consumption is sacrificed.

So the whole model is the **two-equation system**

$$
\dot k = f(k) - \delta k - c, \qquad \dot c = \frac{c}{\sigma} \big[ f'(k) - \delta - \rho \big], \tag{9}
$$

with $$k(0) = k_0$$ given, and the TVC. Capital $$k$$ is a state variable (it starts at $$k_0$$ and moves slowly). Consumption $$c$$ is a **jump variable**: its initial value $$c(0)$$ is chosen by the household, and it has to be the one value that puts the economy on the path that satisfies the TVC.

### The steady state

Set $$\dot k = 0$$ and $$\dot c = 0$$. From $$\dot c = 0$$ (with $$c > 0$$):

$$
f'(k^*) = \rho + \delta. \tag{10}
$$

This is the **modified golden rule**: the marginal product of capital, net of depreciation, equals the discount rate. Impatience determines the capital stock; this differs from the Solow model, where the saving rate is a given constant. Then $$c^* = f(k^*) - \delta k^*$$ from $$\dot k = 0$$. Because $$\rho > 0$$ and $$f'' < 0$$, $$k^*$$ is *smaller* than the **golden rule** capital $$k_{gr}$$ (where $$f'(k_{gr}) = \delta$$ and consumption per head is maximal). Without discounting the household would accumulate up to the golden rule; with discounting she stops earlier. The Ramsey economy is therefore **dynamically efficient**, unlike an OLG economy that may overaccumulate.

### The phase diagram

Draw $$k$$ on the horizontal axis and $$c$$ on the vertical axis.

* **The $$\dot c = 0$$ locus** is the vertical line $$k = k^*$$ (equation (10) only restricts $$k$$). To the left of it, $$k < k^*$$, so $$f'(k) > \rho + \delta$$ since $$f'$$ is decreasing, and $$\dot c > 0$$: consumption rises. To the right, $$\dot c < 0$$.
* **The $$\dot k = 0$$ locus** is the curve $$c = f(k) - \delta k$$. It is hump-shaped with the maximum at $$k_{gr}$$ (where $$f' = \delta$$). Above the curve, $$c$$ is too high to maintain capital and $$\dot k < 0$$; below it $$\dot k > 0$$.

The loci cross at the steady state $$(k^*, c^*)$$, which is on the *rising* part of the hump (since $$k^* < k_{gr}$$).

<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phase diagram of the Ramsey model" style="max-width:640px;width:100%;height:auto;display:block;margin:1rem auto;font-family:inherit">
  <defs>
    <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker>
    <marker id="ahb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b3261e"/></marker>
  </defs>
  <line x1="50" y1="300" x2="500" y2="300" stroke="#333" stroke-width="1.5"/>
  <line x1="50" y1="300" x2="50" y2="20" stroke="#333" stroke-width="1.5"/>
  <text x="488" y="322" font-size="14" fill="#333">k</text>
  <text x="30" y="30" font-size="14" fill="#333">c</text>
  <path d="M50,300 C120,120 220,60 300,55 C380,52 430,100 480,200" fill="none" stroke="#1d5fa6" stroke-width="2.2"/>
  <text x="440" y="165" font-size="13" fill="#1d5fa6">k̇ = 0</text>
  <line x1="200" y1="300" x2="200" y2="30" stroke="#2e7d32" stroke-width="2.2"/>
  <text x="206" y="40" font-size="13" fill="#2e7d32">ċ = 0</text>
  <circle cx="200" cy="82" r="5" fill="#111"/>
  <text x="208" y="100" font-size="13" fill="#111">steady state (k*, c*)</text>
  <text x="196" y="318" font-size="12" fill="#333">k*</text>
  <path d="M85,235 C140,175 175,120 200,82" fill="none" stroke="#b3261e" stroke-width="2.6" marker-end="url(#ahb)"/>
  <path d="M430,26 C340,34 255,52 200,82" fill="none" stroke="#b3261e" stroke-width="2.6" marker-end="url(#ahb)"/>
  <text x="60" y="226" font-size="12" fill="#b3261e">saddle path</text>
  <path d="M90,110 L90,85" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M90,112 L62,112" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M120,262 L120,237" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M120,264 L148,264" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M470,100 L470,125" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M470,98 L442,98" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M300,200 L300,225" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
  <path d="M300,200 L328,200" stroke="#555" stroke-width="1.5" marker-end="url(#ah)"/>
</svg>

The arrows show the direction of motion in each of the four regions. Consumption rises to the left of $$k^*$$ and falls to its right. Capital rises below the hump and falls above it. So in the region above the hump and to the left, the economy moves up and to the left; below the hump and to the left, up and to the right; and so on. The arrows circle around the steady state, but not like a spiral: in every region the motion carries the economy away from the steady state, except along two special paths, one from the left (below the hump) and one from the right (above it), that lead into it. These two arms form the **saddle path**.

**Why only the saddle path is optimal.** Start with $$k_0 < k^*$$. The household chooses $$c(0)$$.

* If $$c(0)$$ is **too high** (above the saddle path), capital falls, eventually reaches zero in finite time, and consumption has to drop to zero: infeasible or catastrophic. The path violates the requirement $$k \ge 0$$.
* If $$c(0)$$ is **too low** (below the saddle path), capital grows past $$k^*$$ and keeps growing, while $$c$$ eventually falls. The household accumulates ever more capital that it never uses. This path satisfies the Euler equation but violates the TVC (7): $$e^{-\rho t} u'(c) k \not\to 0$$ because $$k$$ rises while $$c$$ falls. It is not optimal: the household could consume more.
* Only the saddle path converges to $$(k^*, c^*)$$, satisfies the TVC, and keeps $$k \ge 0$$. **So the initial consumption is determined: $$c(0)$$ is the point on the saddle path above $$k_0$$.**

### Local analysis: eigenvalues and the speed of convergence

The saddle property can be verified exactly, near the steady state, with the linear algebra of the Mathematics notes. Linearise (9). The Jacobian matrix at $$(k^*, c^*)$$ is

$$
J = \begin{pmatrix} \partial \dot k / \partial k & \partial \dot k / \partial c \\ \partial \dot c / \partial k & \partial \dot c / \partial c \end{pmatrix} = \begin{pmatrix} f'(k^*) - \delta & -1 \\ \dfrac{c^* f''(k^*)}{\sigma} & 0 \end{pmatrix} = \begin{pmatrix} \rho & -1 \\ \dfrac{c^* f''(k^*)}{\sigma} & 0 \end{pmatrix}.
$$

(The entries: $$\partial \dot k / \partial k = f' - \delta = \rho$$ by (10); $$\partial \dot k / \partial c = -1$$; $$\partial \dot c / \partial k = (c / \sigma) f''$$; and $$\partial \dot c / \partial c = [f' - \delta - \rho]/\sigma = 0$$ at the steady state.) The determinant is $$\det J = c^* f'' / \sigma < 0$$ and the trace is $$\rho$$. By the classification of $$2 \times 2$$ systems in Chapter 10 of the Mathematics notes, **$$\det J < 0$$ means one positive and one negative eigenvalue: a saddle**. The eigenvalues are

$$
\lambda_{1, 2} = \frac{\rho \pm \sqrt{\rho^2 + 4 \, c^* \lvert f''(k^*) \rvert / \sigma}}{2}, \qquad \lambda_1 > 0 > \lambda_2 .
$$

On the saddle path the economy moves according to the stable eigenvalue: $$k(t) - k^* \approx (k_0 - k^*) e^{\lambda_2 t}$$. So **$$\lvert \lambda_2 \rvert$$ is the speed of convergence**, and the half-life of the gap is $$\ln 2 / \lvert \lambda_2 \rvert$$. This is the continuous-time equivalent of the factor $$\alpha$$ in the discrete log model of the previous chapter.

> **Example 2 (numbers).** Let $$f(k) = k^{1/3}$$, $$\delta = 0.05$$, $$\rho = 0.03$$, $$\sigma = 2$$ (annual rates). Then:
>
> * $$f'(k^*) = \tfrac13 k^{*-2/3} = \rho + \delta = 0.08$$, so $$k^{*-2/3} = 0.24$$ and $$k^* = 0.24^{-3/2} = 8.505$$.
> * $$y^* = k^{*1/3} = 2.041$$ and $$c^* = y^* - \delta k^* = 2.041 - 0.425 = 1.616$$. The golden rule has $$f' = \delta = 0.05$$: $$k_{gr} = (1/(3 \cdot 0.05))^{3/2} = 17.21$$ with $$c_{gr} = 1.721 > c^*$$. The Ramsey economy stops at about half the golden rule capital stock.
> * $$f''(k^*) = \tfrac13 \cdot (- \tfrac23) k^{*-5/3} = - \tfrac29 \cdot 0.24 / 8.505 = -0.006271$$, so $$c^* f'' / \sigma = 1.616 \times (-0.006271) / 2 = -0.005065$$.
> * Eigenvalues: $$\lambda = [0.03 \pm \sqrt{0.0009 + 4 \times 0.005065}]/2 = [0.03 \pm 0.1455]/2$$, so $$\lambda_1 = 0.0877$$ and $$\lambda_2 = -0.0577$$.
>
> The economy closes about $$5.8\%$$ of its distance to the steady state every year; the half-life is $$\ln 2 / 0.0577 = 12.0$$ years. Compare with the Solow model: the same economy with a fixed saving rate would converge at a rate $$(1 - \alpha)(n + g + \delta)$$, which is of the same order. (The empirical rate of convergence in cross-country data is around $$2\%$$ per year, which is one reason why extensions of the model matter.)

---

## 6. Comparative statics and policy experiments in the phase diagram

The phase diagram is the standard way to answer "what happens when something changes?". The method has three steps: (1) find which locus shifts; (2) the state variable $$k$$ cannot jump, so the economy starts from the old $$k$$; (3) the jump variable $$c$$ jumps to the new saddle path immediately.

> **An unexpected permanent fall in the discount rate $$\rho$$ (the household becomes more patient).** The $$\dot c = 0$$ line is $$f'(k) = \rho + \delta$$; a smaller $$\rho$$ means a larger $$k^*$$, so the vertical line shifts **right**. The $$\dot k = 0$$ curve does not depend on $$\rho$$. At the instant of the change $$k$$ is still $$k_{old}$$; consumption **jumps down** onto the new saddle path (the household starts saving more), then both $$k$$ and $$c$$ rise slowly to the new, higher steady state. In the long run consumption is higher, but in the short run it is lower: the cost of patience is paid first.
>
> **An unexpected permanent increase in government spending financed by lump-sum taxes.** The $$\dot k = 0$$ curve shifts down by the amount $$G$$ (less is available for consumption), and the $$\dot c = 0$$ line does not move. The steady state capital is unchanged, $$c^*$$ falls by $$G$$, and consumption jumps down by exactly $$G$$ at once: no transitional dynamics.
>
> **An anticipated future change.** If the change is announced for date $$T$$, consumption jumps today so that the economy travels along the **old** dynamics until date $$T$$, arriving exactly on the new saddle path at $$T$$. Consumption cannot jump at $$T$$ itself (that would violate the Euler equation), so it jumps when the news arrives. This is the discipline of "rational expectations": forward-looking agents react to news immediately.

---

## 7. Common mistakes

* **Treating $$c$$ as a state.** In the phase diagram $$k$$ is predetermined, $$c$$ is free to jump. If you let both be predetermined, the model has no solution (a saddle has exactly one stable direction).
* **Using $$\lambda(\infty) = 0$$ as the terminal condition** instead of $$\lim e^{-\rho t} \mu k = 0$$.
* **Confusing the two Hamiltonians.** The present-value Hamiltonian has $$e^{-\rho t}$$ in it and the condition $$\dot \lambda = -H_x$$. The current-value Hamiltonian has none and the condition $$\dot \mu = \rho \mu - \hat H_x$$. The extra term $$\rho \mu$$ comes only from the change of variables $$\mu = e^{\rho t} \lambda$$.
* **Reading the phase diagram as if every path were optimal.** Many paths satisfy (9). Only one, for a given $$k_0$$, is optimal.

---

## Exercises

1. Solve Example 1 for the infinite horizon problem with $$u = \ln c$$: show that the consumption path is $$c(t) = \rho W_0 e^{-\rho t}$$ and verify that the TVC $$\lim e^{-\rho t} \mu W = 0$$ holds, where $$\mu = 1/c$$.
2. Derive the current-value conditions (6) from the present-value conditions: if $$\lambda = e^{-\rho t} \mu$$ then $$\dot \lambda = - H_x$$ becomes $$\dot \mu = \rho \mu - \hat H_x$$. Show every step.
3. A firm chooses investment $$I(t)$$ to maximise $$\int_0^\infty e^{-rt} [ \pi K - I - \tfrac{a}{2} I^2 ] dt$$ with $$\dot K = I - \delta K$$ (quadratic adjustment cost; $$\pi$$ is the profit per unit of capital). Write $$\hat H$$, derive $$I = (q - 1)/a$$ where $$q = \mu$$ is the shadow price of capital ("Tobin's marginal $$q$$"), and the differential equation for $$q$$. Find the steady state $$K^*$$ and interpret $$q > 1$$.
4. Ramsey model with CRRA utility and $$f(k) = k^\alpha$$: derive (9). Compute the steady state $$k^*$$, $$c^*$$ and the stable eigenvalue for $$\alpha = 0.3$$, $$\delta = 0.06$$, $$\rho = 0.02$$, $$\sigma = 1.5$$. What is the half-life of the gap?
5. In the same model, draw the phase diagram and show the transition after an unexpected permanent increase in the productivity parameter $$A$$ in $$f(k) = A k^\alpha$$: which loci shift, does $$c$$ jump up or down? (Hint: both loci shift; the answer depends on $$\sigma$$.)
6. Show that the modified golden rule capital stock satisfies $$k^* < k_{gr}$$ and that $$c^* < c_{gr}$$, where $$c_{gr}$$ is the maximum sustainable consumption. Explain why a social planner with $$\rho > 0$$ chooses not to maximise steady state consumption.
7. Prove the identity $$\mu = \partial V / \partial k$$ in the Ramsey model with the HJB equation $$\rho V(k) = \max_c \{ u(c) + V'(k) (f(k) - \delta k - c) \}$$. Derive the first-order condition and the Keynes–Ramsey rule by differentiating the HJB equation with respect to $$k$$ (the envelope theorem).
8. **Population growth and technology.** Let $$L(t) = e^{nt}$$ and output $$Y = K^\alpha (A L)^{1 - \alpha}$$ with $$A = e^{gt}$$, and let the household maximise $$\int e^{-(\rho - n) t} u(c) dt$$ in per-capita terms. Show that in efficiency units $$\tilde k = K / (AL)$$, $$\tilde c = C / (AL)$$ the system is $$\dot{\tilde k} = \tilde k^\alpha - (\delta + n + g) \tilde k - \tilde c$$ and $$\dot{\tilde c} / \tilde c = (1/\sigma)(\alpha \tilde k^{\alpha - 1} - \delta - \rho - \sigma g)$$. Find the steady state.
9. **Economics (the transversality condition matters).** In the Ramsey model with $$u = c^{1-\sigma}/(1-\sigma)$$ and $$f = k^\alpha$$, start at $$k_0 < k^*$$ with $$c(0)$$ **below** the saddle path. Show that $$k$$ rises beyond $$k^*$$ and the path converges to the point $$(\bar k, 0)$$ where $$f(\bar k) = \delta \bar k$$. Show that along it $$e^{-\rho t} u'(c) k \to \infty$$, so the TVC fails, and explain in words why the household can do better.
10. **Economics (optimal resource extraction).** A resource stock $$S$$ obeys $$\dot S = - R$$, $$S(0) = S_0$$, $$R \ge 0$$. The owner sells at a net price $$p(t)$$ that she takes as given and discounts at the interest rate $$r$$: she maximises $$\int_0^\infty e^{-rt} p(t) R(t) \, dt$$ subject to $$\int_0^\infty R \, dt \le S_0$$. Show that if she extracts at two different dates, then $$p(t) e^{-rt}$$ must be equal at those dates, so the net price grows at the rate of interest (the **Hotelling rule**). (Hint: the costate $$\lambda$$ is constant.)

*Hints.* (1) Use the Hamiltonian $$e^{-\rho t} \ln c - \lambda c$$: $$c = e^{-\rho t} / \lambda$$ and $$\dot \lambda = 0$$. With $$W(t) = W_0 - \int_0^t c$$ and the whole cake eaten as $$t \to \infty$$, $$\int_0^\infty c \, dt = c(0)/\rho = W_0$$. (2) Differentiate $$\mu = e^{\rho t} \lambda$$ and substitute $$H = e^{-\rho t} \hat H$$. (3) $$\hat H = \pi K - I - \tfrac a2 I^2 + q (I - \delta K)$$; $$\hat H_I = -1 - aI + q = 0$$; $$\dot q = r q - \pi + q \delta = (r + \delta) q - \pi$$. In the steady state $$q = \pi/(r + \delta)$$ and $$I = \delta K$$, so $$K^* = (q - 1) / (a \delta)$$; $$q > 1$$ means capital is worth more than it costs, so invest. (4) $$\dot c = (c/\sigma)(\alpha k^{\alpha - 1} - \delta - \rho)$$. $$k^* = (\alpha / (\rho + \delta))^{1/(1-\alpha)} = (0.3/0.08)^{1/0.7} = 6.62$$; $$y^* = k^{*0.3} = 1.76$$; $$c^* = 1.76 - 0.06 \times 6.62 = 1.36$$; $$f'' = \alpha(\alpha - 1) k^{\alpha - 2} = -0.21 \times 6.62^{-1.7} = -0.0084$$; $$c^* \lvert f'' \rvert / \sigma = 0.0077$$; $$\lambda_2 = [0.02 - \sqrt{0.0004 + 0.0309}]/2 = [0.02 - 0.1769]/2 = -0.0784$$; half-life about $$8.8$$ years. (5) A higher $$A$$ shifts the $$\dot c = 0$$ line to the right and the $$\dot k = 0$$ curve up. On impact $$c$$ jumps up if $$\sigma < 1$$ and down if $$\sigma > 1$$ (income effect against substitution effect). (6) $$f'(k^*) = \rho + \delta > \delta = f'(k_{gr})$$ and $$f'' < 0$$ give $$k^* < k_{gr}$$; consumption $$f(k) - \delta k$$ is increasing for $$k < k_{gr}$$. (7) First-order condition: $$u'(c) = V'(k)$$. Differentiate the HJB equation: $$\rho V' = V'' \dot k + V' (f' - \delta)$$ (the terms from $$c$$ vanish by the envelope theorem), i.e. $$\dot V' = V'(\rho + \delta - f')$$, the costate equation with $$\mu = V'$$. (8) Per-capita output $$k^\alpha$$ in efficiency units; $$\dot{\tilde k} / \tilde k = \dot K / K - n - g$$. Steady state: $$\alpha \tilde k^{\alpha - 1} = \delta + \rho + \sigma g$$. (9) For $$k > k^*$$, $$\dot c < 0$$, while $$\dot k > 0$$ as long as $$c < f(k) - \delta k$$, so $$k$$ keeps rising until $$c$$ has fallen to the $$\dot k = 0$$ curve and then both fall toward $$(\bar k, 0)$$. At $$\bar k$$, $$f'(\bar k) = \alpha \delta$$ so $$\dot c / c \to - [(1 - \alpha) \delta + \rho] / \sigma$$. With $$u'(c) = c^{-\sigma}$$, $$u'(c)$$ grows at the rate $$(1 - \alpha) \delta + \rho$$, hence $$e^{-\rho t} u'(c) k$$ grows at the rate $$(1 - \alpha) \delta > 0$$ and diverges. The household holds ever more capital that it never eats. (10) $$\hat H = e^{-rt} p R - \lambda R$$ gives $$e^{-rt} p = \lambda$$ with $$\lambda$$ constant, so $$p(t) = \lambda e^{rt}$$: the price rises at rate $$r$$.
