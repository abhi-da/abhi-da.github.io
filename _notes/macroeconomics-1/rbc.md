---
layout: single
title: "The Real Business Cycle Model: Solution, Log-linearisation, Calibration and the HP Filter"
date: 2026-12-24
subject: "Macroeconomics I"
part: "Dynamic optimisation"
toc: true
wide: true
order: 12
---

The real business cycle (RBC) model of Kydland and Prescott (1982) and Long and Plosser (1983) asks a bold question: *how much of the ups and downs of output can be explained by a model with no money, no sticky prices and no market failures, in which the only source of fluctuations is random changes in technology?* It is the stochastic growth model of the dynamic programming chapter, with one more choice (hours of work) and with parameters tied to data. The method is as important as the answer: write down a model, **calibrate** its parameters, **solve** it approximately, **simulate** it, and **compare the moments** of the simulated economy with those of the data.

This chapter follows that recipe in order: (1) the facts to be explained and the Hodrick–Prescott filter that defines them; (2) the model and its first-order conditions; (3) the steady state and calibration, with numbers; (4) log-linearisation, explained term by term; (5) solving the linear system; (6) impulse responses and second moments; (7) what the model gets right and wrong. Every number in the chapter was computed from the code in Section 6.

**Recommended books and papers.**

1. David Romer, *Advanced Macroeconomics*, the chapter on real-business-cycle theory. The clearest verbal account of the mechanism, of calibration and of the criticisms.
2. Thomas Cooley and Edward Prescott, "Economic Growth and Business Cycles", Chapter 1 in Cooley (ed.), *Frontiers of Business Cycle Research* (1995). The standard statement of the model and the facts; short.
3. Robert King and Sergio Rebelo, "Resuscitating Real Business Cycles", *Handbook of Macroeconomics* (1999): a careful, readable tour with exercises on solution methods.
4. Harald Uhlig, "A Toolkit for Analysing Nonlinear Dynamic Stochastic Models Easily" (1999): the method of log-linearisation used below, in a few pages.
5. Lars Ljungqvist and Thomas Sargent, *Recursive Macroeconomic Theory*, the chapters on the stochastic growth model and on real business cycles.
6. James Hamilton, "Why You Should Never Use the Hodrick–Prescott Filter", *Review of Economics and Statistics* (2018), for the critique of the filter in Section 1.

*Prerequisites: the dynamic programming chapter, the eigenvalue and difference-equation material in the Mathematics notes (Chapter 10), and the Taylor expansion (Chapter 12).*

---

## 1. The facts: business cycles and the HP filter

Output grows over time because of capital accumulation and technical progress, but it does not grow smoothly. We call the movement of output around its long-run path the **business cycle**. To study it we first need a way to separate a **trend** from a **cycle**. Kydland and Prescott used the **Hodrick–Prescott (HP) filter**, which is still the common convention in macroeconomics.

**The idea.** Let $$y_t$$ be the logarithm of output for $$t = 1, \dots, T$$. We look for a trend $$\tau_t$$ that is *close to the data* but *smooth*. These two aims conflict, so we put them in one objective:

$$
\min_{\tau_1, \dots, \tau_T} \; \sum_{t=1}^T (y_t - \tau_t)^2 + \lambda \sum_{t=2}^{T-1} \big[ (\tau_{t+1} - \tau_t) - (\tau_t - \tau_{t-1}) \big]^2 .
$$

The first sum is the squared distance between data and trend: it punishes a trend that does not follow the data. The second sum is the squared **change in the growth rate** of the trend, $$\Delta \tau_{t+1} - \Delta \tau_t$$ (the second difference): it punishes a trend whose slope changes quickly. The number $$\lambda$$ decides the trade-off. If $$\lambda = 0$$, the trend equals the data and there is no cycle. If $$\lambda \to \infty$$, the second differences must be zero and the trend is a straight line. For quarterly data the convention is $$\lambda = 1600$$.

**The solution is linear.** Write $$y = (y_1, \dots, y_T)^T$$ and $$\tau$$ likewise, and let $$K$$ be the $$(T - 2) \times T$$ second-difference matrix whose $$t$$-th row has $$1, -2, 1$$ in columns $$t, t+1, t+2$$. Then the second sum is $$\lambda \lVert K \tau \rVert^2$$ and the objective is $$\lVert y - \tau \rVert^2 + \lambda \tau^T K^T K \tau$$, a quadratic function of $$\tau$$ (compare ridge regression in the Mathematics notes, Chapter 11). Setting the gradient to zero, $$-2(y - \tau) + 2 \lambda K^T K \tau = 0$$, gives

$$
\hat \tau = (I + \lambda K^T K)^{-1} y, \qquad \text{cycle} = y - \hat \tau.
$$

The matrix $$I + \lambda K^T K$$ is positive definite, so it is invertible and the minimiser is unique. The cycle is a linear **high-pass filter** of the data: it removes slow movements (periods longer than about eight years for $$\lambda = 1600$$) and keeps fast ones.

**Stylised facts** from the HP-filtered cycle of US post-war quarterly data are, in rough terms: consumption is smoother than output; investment is several times as volatile as output; hours worked vary about as much as output; consumption, investment and hours are all strongly positively correlated with output (**comovement**); output is persistent (the first-order autocorrelation of the cycle is high); and labour productivity (output per hour) has a correlation with hours that is close to zero. A model is judged by whether it can reproduce this list of moments.

**Caveat (Hamilton 2018).** The HP filter can create cycles that are not in the data: for a random walk it produces spurious serial correlation, its end-of-sample values depend on future data, and its choice of $$\lambda$$ is arbitrary. Hamilton suggests regressing $$y_{t+h}$$ (with $$h = 8$$ quarters) on the four most recent values $$y_t, y_{t-1}, y_{t-2}, y_{t-3}$$ and using the residual as the cycle. Both approaches are used in practice; the HP filter remains the convention in the RBC literature, so we use it to compare the model with the literature.

---

## 2. The model

**Preferences.** A representative household has expected lifetime utility

$$
\mathbb{E}_0 \sum_{t=0}^\infty \beta^t \Big[ \ln c_t + \theta \ln (1 - n_t) \Big],
$$

where $$c_t$$ is consumption and $$n_t \in (0, 1)$$ is the fraction of time spent working (the rest, $$1 - n_t$$, is leisure). The parameter $$\theta > 0$$ measures how much the household values leisure. The log form is chosen for two reasons: it is consistent with balanced growth (hours do not trend when productivity grows, because income and substitution effects cancel), and it gives simple formulas.

**Technology.** Output is produced with capital and labour by a Cobb–Douglas function and a random **productivity** (total factor productivity, TFP) level $$z_t$$:

$$
y_t = z_t \, k_t^\alpha \, n_t^{1 - \alpha}.
$$

&#8203;$$\alpha$$ is the share of capital in income. The productivity level is an exogenous process whose logarithm follows an AR(1):

$$
\ln z_{t+1} = \rho \ln z_t + \varepsilon_{t+1}, \qquad \varepsilon_{t+1} \sim \text{i.i.d.} (0, \sigma_\varepsilon^2), \quad 0 \le \rho < 1.
$$

This process is the *only* source of uncertainty. The persistence $$\rho$$ matters a lot: a shock lasts for many quarters, so it is worth investing and working more in response to it.

**Resources and capital.** Output is either consumed or invested, and capital depreciates at rate $$\delta$$:

$$
c_t + i_t = y_t, \qquad k_{t+1} = (1 - \delta) k_t + i_t.
$$

**Equilibrium and the planner.** By the first welfare theorem the competitive equilibrium of this economy (households own capital and rent it to firms; firms hire labour; all markets clear) solves the planner's problem, so we can solve the planner's problem and read the prices from marginal products. The planner's Bellman equation, with state $$(k, z)$$, is

$$
V(k, z) = \max_{c, n, k'} \Big\{ \ln c + \theta \ln (1 - n) + \beta \, \mathbb{E}\big[ V(k', z') \mid z \big] \Big\} \quad \text{s.t.} \quad c + k' = z k^\alpha n^{1 - \alpha} + (1 - \delta) k.
$$

### First-order conditions

Substitute $$c = z k^\alpha n^{1 - \alpha} + (1 - \delta) k - k'$$ and maximise over $$n$$ and $$k'$$. Use the envelope condition (dynamic programming chapter) for $$V_k$$.

* **Labour–leisure condition (intratemporal).** Derivative with respect to $$n$$: $$\dfrac{1}{c} (1 - \alpha) \dfrac{y}{n} - \dfrac{\theta}{1 - n} = 0$$, that is

$$
\frac{\theta \, c}{1 - n} = (1 - \alpha) \frac{y}{n} = w. \tag{1}
$$

The right side is the marginal product of labour, the wage $$w$$. The left side is the marginal rate of substitution between leisure and consumption. *At the optimum the household is indifferent between earning one more unit of wage by working and spending the time on leisure.* A higher productivity $$z$$ raises $$w$$, so for a given $$c$$ it raises hours: the **intertemporal substitution** effect that creates the large hours response to technology shocks.

* **Euler equation (intertemporal).** Derivative with respect to $$k'$$: $$- 1/c + \beta \mathbb{E}[V_k(k', z')] = 0$$, and by the envelope theorem $$V_k(k, z) = \dfrac{1}{c} \Big( \alpha \dfrac{y}{k} + 1 - \delta \Big)$$. So

$$
\frac{1}{c_t} = \beta \, \mathbb{E}_t \left[ \frac{1}{c_{t+1}} \Big( \alpha \frac{y_{t+1}}{k_{t+1}} + 1 - \delta \Big) \right]. \tag{2}
$$

*Interpretation.* Giving up a unit of consumption today ($$1 / c_t$$) buys a unit of capital that yields $$\alpha y' / k'$$ extra output tomorrow plus $$1 - \delta$$ units of undepreciated capital, valued at tomorrow's marginal utility $$1/c_{t+1}$$ and discounted by $$\beta$$.

* **Resource constraint.** $$c_t + k_{t+1} = z_t k_t^\alpha n_t^{1 - \alpha} + (1 - \delta) k_t$$. (3)

Equations (1) to (3), together with the technology process and the production function, are the whole model. There is no closed-form solution (unlike the log, full-depreciation model of the dynamic programming chapter, which is the special case $$\delta = 1$$, $$n$$ fixed). We solve it approximately.

---

## 3. Steady state and calibration

**Calibration** means choosing parameter values from facts outside the business cycle, such as the long-run averages of national accounts, so that the model is not tuned to fit the moments it is later judged on. The period is a **quarter**.

| Parameter | Value | Where it comes from |
|---|---|---|
| $$\alpha$$ | $$1/3$$ | Capital's share of national income |
| $$\beta$$ | $$0.99$$ | Real interest rate of about 1% per quarter ($$1/\beta - 1 = 0.0101$$) |
| $$\delta$$ | $$0.025$$ | 10% annual depreciation of capital |
| $$\bar n$$ | $$1/3$$ | One third of discretionary time is spent working |
| $$\rho$$ | $$0.95$$ | Persistence of the Solow residual |
| $$\sigma_\varepsilon$$ | $$0.007$$ | Standard deviation of Solow residual innovations |

The last two come from estimating an AR(1) for measured TFP (the **Solow residual**, $$\ln z_t = \ln y_t - \alpha \ln k_t - (1 - \alpha) \ln n_t$$). The preference parameter $$\theta$$ is chosen so that the model's steady state has $$\bar n = 1/3$$.

**The steady state** (set $$z = 1$$ and drop time subscripts). We solve step by step.

1. *Euler equation* (2) with constant variables: $$1 = \beta (\alpha \bar y / \bar k + 1 - \delta)$$, so $$\bar y / \bar k = (1/\beta - 1 + \delta)/\alpha = (0.010101 + 0.025) \times 3 = 0.1053$$. The capital–output ratio is $$\bar k / \bar y = 9.50$$ quarters (2.4 years).
2. *Investment and consumption shares.* In steady state $$\bar i = \delta \bar k$$, so $$\bar i / \bar y = \delta \bar k / \bar y = 0.025 \times 9.50 = 0.237$$ and $$\bar c / \bar y = 0.763$$.
3. *Level of capital per unit of labour.* From $$\bar y = \bar k^\alpha \bar n^{1 - \alpha}$$, $$\bar y / \bar k = (\bar n / \bar k)^{1 - \alpha}$$, so $$\bar k / \bar n = 0.1053^{-1/(1 - \alpha)} = 0.1053^{-1.5} = 29.26$$. With $$\bar n = 1/3$$: $$\bar k = 9.755$$, $$\bar y = 1.027$$, $$\bar c = 0.783$$, $$\bar i = 0.244$$.
4. *Preference parameter.* From (1): $$\theta = (1 - \alpha) (\bar y / \bar n) (1 - \bar n) / \bar c = \tfrac23 \times 3.082 \times \tfrac23 / 0.783 = 1.748$$. The wage is $$\bar w = (1 - \alpha) \bar y / \bar n = 2.054$$.

---

## 4. Log-linearisation, explained term by term

The model is nonlinear, but if the shocks are small the economy stays close to its steady state, and in a small neighbourhood a smooth function is well approximated by a linear function (Taylor's theorem, Mathematics notes, Chapter 12). We now make the approximation in a way that has an economic meaning.

**The idea.** For each variable $$x_t$$ with steady state $$\bar x$$, define the **log deviation**

$$
\hat x_t = \ln x_t - \ln \bar x \approx \frac{x_t - \bar x}{\bar x} .
$$

So $$\hat x_t = 0.01$$ means "1% above the steady state". The last approximation uses $$\ln(1 + u) \approx u$$ for small $$u$$. Write $$x_t = \bar x e^{\hat x_t} \approx \bar x (1 + \hat x_t)$$. The three rules we use, all consequences of $$e^u \approx 1 + u$$ and the fact that products of two small numbers are negligible:

* **Products and powers.** $$x_t^a y_t^b \approx \bar x^a \bar y^b (1 + a \hat x_t + b \hat y_t)$$, so in logs an exponent becomes a coefficient.
* **Sums.** $$x_t + y_t \approx \bar x (1 + \hat x_t) + \bar y (1 + \hat y_t)$$, so $$\widehat{(x + y)} = (\bar x \hat x + \bar y \hat y)/(\bar x + \bar y)$$: **weights equal to steady-state shares**.
* **Steady state cancels.** Whenever the steady state satisfies the equation, the constant terms cancel and only deviations remain.

Now apply them, one equation at a time.

**Production.** $$y = z k^\alpha n^{1 - \alpha}$$ is a product, so

$$
\hat y_t = \hat z_t + \alpha \hat k_t + (1 - \alpha) \hat n_t. \tag{4}
$$

A 1% rise in capital raises output by $$\alpha = 1/3$$ per cent, and so on.

**Labour–leisure condition.** Take logs of (1): $$\ln \theta + \ln c - \ln (1 - n) = \ln (1 - \alpha) + \ln y - \ln n$$. Differentiate: $$\hat c + \dfrac{\bar n}{1 - \bar n} \hat n = \hat y - \hat n$$, because $$d \ln (1 - n) = - dn/(1 - n) = - \bar n \hat n / (1 - \bar n)$$. Collect the terms in $$\hat n$$:

$$
\hat c_t = \hat y_t - \frac{1}{1 - \bar n} \, \hat n_t \qquad \Longleftrightarrow \qquad \hat n_t = (1 - \bar n)(\hat y_t - \hat c_t). \tag{5}
$$

With $$\bar n = 1/3$$ the elasticity $$1/(1 - \bar n) = 1.5$$. Intuition: when output rises relative to consumption, the household works more.

**Resource constraint.** $$c + k' = y + (1 - \delta) k$$. Linearise each term around the steady state: $$\bar c (1 + \hat c) + \bar k (1 + \hat k') = \bar y (1 + \hat y) + (1 - \delta) \bar k (1 + \hat k)$$. The constants cancel because the steady state satisfies $$\bar c + \bar k = \bar y + (1 - \delta) \bar k$$. What is left is

$$
\bar c \, \hat c_t + \bar k \, \hat k_{t+1} = \bar y \, \hat y_t + (1 - \delta) \bar k \, \hat k_t. \tag{6}
$$

**Euler equation.** Rewrite (2) as $$1 = \beta \mathbb{E}_t \big[ (c_t / c_{t+1}) R_{t+1} \big]$$ with $$R_{t+1} = \alpha y_{t+1} / k_{t+1} + 1 - \delta$$, the gross return on capital. In the steady state $$\bar R = 1/\beta$$. Take logs of the term inside the expectation: $$\ln \beta + \ln c_t - \ln c_{t+1} + \ln R_{t+1}$$, which equals $$0$$ in the steady state. Linearising,

$$
\hat c_t = \mathbb{E}_t \hat c_{t+1} - \mathbb{E}_t \hat R_{t+1}, \qquad \hat R_{t+1} = \frac{\alpha \bar y / \bar k}{\bar R} \big( \hat y_{t+1} - \hat k_{t+1} \big) = \phi \, (\hat y_{t+1} - \hat k_{t+1}),
$$

where $$\phi = \beta \alpha \bar y / \bar k = 1 - \beta (1 - \delta)$$ (by the steady-state Euler equation). The number is $$\phi = 1 - 0.99 \times 0.975 = 0.03475$$: only a small part of the gross return responds to output and capital, because most of the return is the undepreciated capital $$1 - \delta$$. So

$$
\hat c_t = \mathbb{E}_t \hat c_{t+1} - \phi \, \mathbb{E}_t \big[ \hat y_{t+1} - \hat k_{t+1} \big]. \tag{7}
$$

**Technology.** $$\hat z_{t+1} = \rho \hat z_t + \varepsilon_{t+1}$$. (8)

Equations (4) to (8) are the **linearised model**: five linear equations in $$\hat y, \hat c, \hat n, \hat k, \hat z$$. The only expectations are $$\mathbb{E}_t$$ of next period's variables.

---

## 5. Solving the linear model: undetermined coefficients

The state variables are $$(\hat k_t, \hat z_t)$$: $$\hat k_t$$ was decided last period, and $$\hat z_t$$ is today's shock. Every other variable is a **decision**, a function of the state. Because the system is linear, the decision rules are linear; we guess the form and find the coefficients that satisfy all equations:

$$
\hat c_t = c_k \hat k_t + c_z \hat z_t, \qquad \hat k_{t+1} = a \hat k_t + b \hat z_t. \tag{9}
$$

**Step 1: eliminate $$\hat n$$ and $$\hat y$$.** From (5), $$\hat n = (1 - \bar n)(\hat y - \hat c)$$. Put this in (4): $$\hat y = \hat z + \alpha \hat k + \nu (\hat y - \hat c)$$ with $$\nu = (1 - \alpha)(1 - \bar n) = 0.444$$. Solve for $$\hat y$$:

$$
\hat y_t = \frac{\hat z_t + \alpha \hat k_t - \nu \hat c_t}{1 - \nu} = y_k \hat k_t + y_z \hat z_t, \qquad y_k = \frac{\alpha - \nu c_k}{1 - \nu}, \quad y_z = \frac{1 - \nu c_z}{1 - \nu}.
$$

**Step 2: the resource constraint (6)** gives $$a$$ and $$b$$ directly. Substitute (9) and match the coefficients of $$\hat k_t$$ and $$\hat z_t$$:

$$
a = \frac{\bar y y_k + (1 - \delta) \bar k - \bar c c_k}{\bar k}, \qquad b = \frac{\bar y y_z - \bar c c_z}{\bar k}.
$$

**Step 3: the Euler equation (7).** Use $$\mathbb{E}_t \hat z_{t+1} = \rho \hat z_t$$ and $$\hat k_{t+1} = a \hat k_t + b \hat z_t$$:

$$
c_k \hat k_t + c_z \hat z_t = c_k (a \hat k_t + b \hat z_t) + c_z \rho \hat z_t - \phi \big[ (y_k - 1)(a \hat k_t + b \hat z_t) + y_z \rho \hat z_t \big].
$$

Match the coefficients of $$\hat k_t$$ and of $$\hat z_t$$:

$$
c_k (1 - a) = - \phi (y_k - 1) a, \qquad c_z = c_k b + c_z \rho - \phi \big[ (y_k - 1) b + y_z \rho \big].
$$

**Step 4: solve.** The four equations in the four unknowns $$(c_k, c_z, a, b)$$ are nonlinear because of products like $$c_k a$$; there are two solutions, one with $$\lvert a \rvert < 1$$ (stable) and one with $$\lvert a \rvert > 1$$ (explosive capital: a path that violates the transversality condition). **We choose the stable solution**, exactly as we chose the saddle path in the Ramsey phase diagram. Numerically:

$$
c_k = 0.541, \quad c_z = 0.414, \quad a = 0.949, \quad b = 0.121, \qquad y_k = 0.167, \quad y_z = 1.469 .
$$

Then $$\hat n_t = (1 - \bar n)(\hat y_t - \hat c_t) = -0.249 \hat k_t + 0.703 \hat z_t$$, and investment (from $$\bar i \hat i = \bar y \hat y - \bar c \hat c$$) is $$\hat i_t = -1.032 \hat k_t + 4.858 \hat z_t$$.

**Reading the numbers.**

* $$a = 0.949$$: the capital stock is very persistent. Only 5% of the gap closes each quarter (compare the discrete log model of the previous chapter, where the persistence was $$\alpha$$; here depreciation is only 2.5% a quarter, so capital lasts).
* $$y_z = 1.469$$: a 1% productivity shock raises output by 1.47% on impact: 1% directly plus $$(1 - \alpha) \times 0.70 = 0.47\%$$ from extra hours.
* $$c_z = 0.414$$: consumption rises by less than half as much as output. The household **smooths** consumption: since the shock is temporary, it saves most of the windfall.
* $$\hat i$$ responds with coefficient $$4.86$$: investment absorbs the bulk of the windfall, so it is much more volatile than output. This reproduces the second stylised fact.
* $$n_z = 0.703$$: hours rise because the wage is temporarily high, and the household substitutes work from the future into the present.

---

## 6. Impulse responses, simulation and moments

The **impulse response function (IRF)** traces the path of every variable after a single one-time shock $$\varepsilon_0 = 1\%$$, with no further shocks. Start from $$\hat k_0 = 0$$, $$\hat z_0 = 0.01$$, then iterate $$\hat z_{t+1} = \rho \hat z_t$$ and $$\hat k_{t+1} = a \hat k_t + b \hat z_t$$ and compute the decision rules.

![Impulse responses to a 1% technology shock in the calibrated RBC model]({{ '/assets/images/notes/rbc-irf.png' | relative_url }}){: .align-center}

The figure shows the responses of output, consumption, investment, hours, capital and the shock over 40 quarters to a one per cent productivity shock. Output, investment and hours jump on impact and then decay. Consumption rises less and keeps rising for about three years, because capital keeps building. The capital stock peaks after about 19 quarters. Hours fall slightly below the steady state after about 22 quarters, because capital is high and the wage no longer rewards the extra effort. This hump-shaped response of capital creates **propagation**: the shock dies out at rate $$\rho = 0.95$$ but its effect on output lasts longer than the shock itself because of the accumulated capital.

**Simulation and HP-filtered moments.** To compare the model with data, draw $$\varepsilon_t \sim N(0, 0.007^2)$$, build the series for $$z$$, $$k$$ and the decision rules, apply the HP filter ($$\lambda = 1600$$), and compute standard deviations and correlations. From a simulation of 20,000 quarters:

| Moment (HP-filtered) | Model |
|---|---|
| Standard deviation of output | 1.32% |
| Consumption: standard deviation relative to output | 0.33 |
| Investment: standard deviation relative to output | 3.30 |
| Hours: standard deviation relative to output | 0.48 |
| Correlation with output: consumption | 0.90 |
| Correlation with output: investment | 0.99 |
| Correlation with output: hours | 0.98 |
| First-order autocorrelation of output | 0.71 |
| Correlation of hours with productivity | 0.93 |

**The code that produces all numbers of this chapter** (about 40 lines; it needs `numpy` and `scipy`):

```python
import numpy as np
from scipy.optimize import fsolve
from scipy import sparse
from scipy.sparse.linalg import spsolve

al, be, de, nb, rho, sig = 1/3, 0.99, 0.025, 1/3, 0.95, 0.007
yk_ = (1/be - 1 + de) / al                       # steady state y/k
kb = yk_ ** (-1/(1-al)) * nb                     # steady state k  (k/n = (y/k)^(-1/(1-alpha)))
yb = kb ** al * nb ** (1-al); ib = de * kb; cb = yb - ib
nu = (1-al) * (1-nb); phi = 1 - be*(1-de)

def eqs(v):                                      # undetermined coefficients, Section 5
    ck, cz, a, b = v
    yk = (al - nu*ck) / (1-nu); yz = (1 - nu*cz) / (1-nu)
    return [a - (yb*yk + (1-de)*kb - cb*ck) / kb,
            b - (yb*yz - cb*cz) / kb,
            ck*(1-a) + phi*(yk-1)*a,
            cz - (ck*b + cz*rho - phi*((yk-1)*b + yz*rho))]

ck, cz, a, b = fsolve(eqs, [0.5, 0.5, 0.9, 0.1]) # starting point near the stable root
yk = (al - nu*ck) / (1-nu); yz = (1 - nu*cz) / (1-nu)
print(ck, cz, a, b)                              # 0.541 0.414 0.949 0.121

def hp(x, lam=1600):                             # HP filter, Section 1
    n = len(x); D = sparse.diags([1, -2, 1], [0, 1, 2], shape=(n-2, n))
    return x - spsolve((sparse.eye(n) + lam * (D.T @ D)).tocsc(), x)

rng = np.random.default_rng(1); T = 21000
z = np.zeros(T); k = np.zeros(T)
for t in range(1, T):
    z[t] = rho*z[t-1] + rng.normal(0, sig)
    k[t] = a*k[t-1] + b*z[t-1]
y = yk*k + yz*z; c = ck*k + cz*z
print(hp(y[1000:]).std())                        # about 0.013
```

(The starting values matter because `fsolve` finds one root at a time; a start with $$a$$ near $$0.9$$ finds the stable root, and other starts may find the explosive one with $$a > 1$$. Always check $$\lvert a \rvert < 1$$.) In practice economists use Dynare (MATLAB) or the QuantEcon and `gensys` routines (QZ decomposition), which solve the general linear rational expectations model by the Blanchard–Kahn method: the number of eigenvalues outside the unit circle must equal the number of jump variables.

---

## 7. How well does the model do?

**Successes.** With only one shock and no frictions the model produces (a) comovement of consumption, investment and hours with output; (b) consumption smoother than output and investment far more volatile; (c) persistent output; (d) output volatility of the right order of magnitude (about 1.3% here). Kydland and Prescott's message was that a large part of the cycle may be an *efficient response* to productivity changes rather than a market failure, so stabilisation policy is not obviously needed. This was a revolutionary claim in 1982.

**Failures and responses.**

* **Hours are too smooth and too correlated with productivity.** In the model, hours have a relative standard deviation of 0.48 (data: close to 1), and the correlation of hours with productivity is 0.93 (data: near zero). The reason: with a technology shock the labour demand curve shifts, and the wage and hours move together along a fairly steep labour supply curve. *Responses:* indivisible labour (Hansen 1985, Rogerson 1988) makes aggregate labour supply very elastic; adding other shocks (government spending, preference or labour-supply shocks) shifts the labour supply curve and breaks the correlation.
* **Where do technology shocks come from?** The Solow residual measures TFP only if capital utilisation and labour effort are observed; in recessions firms keep workers and machines idle, so measured TFP falls even if technology does not. Variable capacity utilisation and labour hoarding are therefore a source of bias.
* **Identification.** Galí (1999) estimated the effect of technology shocks identified from long-run restrictions on a vector autoregression and found that hours **fall** after a positive technology shock, contrary to the RBC response above (in the figure, hours rise). The finding started the shift towards models with sticky prices.
* **Propagation is weak.** Most of the persistence of output in the model comes from the persistence of the shock itself, not from the economy's own dynamics. Adjustment costs, habits, search frictions and other features add propagation.
* **Money and prices play no role.** Real effects of monetary policy cannot appear. The New Keynesian model keeps the structure of this chapter (the same Euler equation, the same labour–leisure margin) and adds sticky prices and a monetary authority. In that sense the RBC model is the *core* of modern macro models, not a rival.
* **Methodology.** Calibration needs a way to choose the parameters and judge the match. Modern work uses **estimation** by maximum likelihood or Bayesian methods (Smets and Wouters 2007), which is the topic of later chapters.

---

## Exercises

1. Derive the HP-filter solution $$\hat \tau = (I + \lambda K^T K)^{-1} y$$ for $$T = 5$$: write $$K$$ explicitly as a $$3 \times 5$$ matrix and check that $$K \mathbf{1} = 0$$ and $$K (1, 2, 3, 4, 5)^T = 0$$ (a straight-line trend has no penalty). Why does it follow that a linear time series has zero cycle for every $$\lambda$$?
2. Using the log-linearisation rules, linearise (a) $$y = k^\alpha n^{1 - \alpha}$$, (b) the capital accumulation equation $$k' = (1 - \delta) k + i$$, giving $$\hat k' = (1 - \delta) \hat k + \delta \hat i$$, and (c) the Euler equation with CRRA utility $$u = c^{1 - \sigma}/(1 - \sigma)$$, which gives $$\sigma (\mathbb{E} \hat c' - \hat c) = \mathbb{E} \hat R'$$.
3. Verify the steady-state numbers of Section 3 by hand: $$\bar y / \bar k$$, $$\bar k / \bar y$$, $$\bar i / \bar y$$ and $$\theta$$.
4. Show that the planner's solution is the same as the competitive equilibrium: write the household's problem with wage $$w_t$$ and rental rate $$r_t$$, the firm's profit maximisation, and show that the first-order conditions (1) and (2) are the same as the household's with $$w = (1 - \alpha) y/n$$ and $$r = \alpha y/k$$.
5. In the special case $$\delta = 1$$ and $$\bar n$$ fixed (so $$n$$ is not a choice), show that the exact solution is $$k' = \alpha \beta z k^\alpha$$ (previous chapter) and check that its log-linear form $$\hat k' = \alpha \hat k + \hat z$$ matches the general formula (9) with $$a = \alpha$$, $$b = 1$$.
6. **Calibration experiment.** Change $$\rho$$ from $$0.95$$ to $$0.5$$ in the code, keeping $$\sigma_\varepsilon$$ such that the volatility of the shock is unchanged. What happens to the impact response of consumption, to investment and to the standard deviation of output? Explain with the permanent income idea: a short-lived shock is largely saved, a persistent one is largely consumed.
7. **Elastic labour supply.** Replace the utility by $$\ln c - \theta n^{1 + 1/\eta} / (1 + 1/\eta)$$. Derive the linearised labour supply condition $$\hat n = \eta (\hat w - \hat c)$$. How does the volatility of hours depend on $$\eta$$?
8. **Government spending shock.** Add government spending $$g_t$$ financed by lump-sum taxes, so the resource constraint becomes $$c_t + i_t + g_t = y_t$$. If $$\hat g_t$$ follows an AR(1), explain why consumption falls on impact and hours rise (a "negative wealth effect").
9. Show that the HP-filtered cycle of a pure random walk $$y_t = y_{t-1} + \epsilon_t$$ is not white noise, by computing its autocorrelations numerically for a long simulated series. What does this say about the filter (Hamilton's critique)?
10. **Blanchard–Kahn counting.** For the linearised system, the endogenous variables are $$\hat k$$ (predetermined) and $$\hat c$$ (jump). Write the system $$\mathbb{E}_t [\hat k_{t+1}, \hat c_{t+1}]^T = M [\hat k_t, \hat c_t]^T + \text{shock terms}$$ and show that the existence of a unique stable solution requires that $$M$$ has exactly one eigenvalue inside and one outside the unit circle.

*Hints.* (1) $$K = \begin{pmatrix} 1 & -2 & 1 & 0 & 0 \\ 0 & 1 & -2 & 1 & 0 \\ 0 & 0 & 1 & -2 & 1 \end{pmatrix}$$. A straight line is in the null space of $$K$$, so it is a feasible trend with zero penalty and zero distance: it is the minimiser. (2)(b) Differentiate $$k' = (1 - \delta) k + i$$ and divide by $$\bar k$$, using $$\bar i = \delta \bar k$$. (3) See the numbers in the text. (5) With $$\delta = 1$$: $$\phi = 1$$, $$\bar y / \bar k = 1/(\alpha \beta)$$, $$\bar c / \bar y = 1 - \alpha \beta$$; set $$\nu = 0$$ (no labour choice), try $$c_k = \alpha$$, $$c_z = 1$$ and check the four equations. (6) With low persistence, $$c_z$$ falls and $$b$$ is smaller relative to $$y_z$$: the household saves most of a temporary windfall and consumption responds little, while investment and hours respond about the same on impact; the standard deviation of output falls because the shock's effects die out faster. (7) Maximise $$\ln c - \theta n^{1 + 1/\eta}/(1 + 1/\eta)$$ subject to the budget: $$\theta n^{1/\eta} = w / c$$, so $$\hat n = \eta (\hat w - \hat c)$$. A higher $$\eta$$ (a more elastic labour supply) increases the volatility of hours. (8) The household anticipates higher taxes, so it is poorer and works more and consumes less; investment also falls. (9) The random walk has $$\Delta y$$ white noise but the HP cycle is a filtered version of $$y$$ with positive first-order autocorrelation. (10) With one predetermined variable ($$\hat k$$) and one jump variable ($$\hat c$$), we need exactly one stable root: the stable root pins down the policy function (9), and the unstable root forces $$\hat c$$ to jump to the one value that rules out explosive paths. Two stable roots would mean indeterminacy (many solutions); no stable root, none.
