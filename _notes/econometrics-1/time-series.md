---
layout: single
title: "Note 9 Time Series: Stationarity, ARMA Models and Unit Roots"
date: 2026-12-24
subject: "Econometrics I"
part: "Time series"
toc: true
wide: true
order: 9
---

Everything so far assumed that observations are independent draws, or at least that the errors are uncorrelated. Macroeconomic data are not like that. GDP this quarter is close to GDP last quarter, and a shock to inflation today is still felt next year. This note builds the basic tools for data that arrive in time order: what "stable" means for such data (stationarity), the simple models for dependence (AR, MA, ARMA), how to estimate and forecast with them, and then the most important warning of the subject: when a series wanders like a random walk (a unit root), the usual t-test and regression break down.

The LLN and CLT of Note 2 and the maximum likelihood theory of Note 8 are used throughout. The long-run variance in Section 5 connects to the GMM note (Note 5).

**Recommended books, from the gentlest.**

1. James Stock and Mark Watson, *Introduction to Econometrics*, Chapters 14 and 16. Short, intuitive, built around forecasting and applications to US macro data. Start here.
2. Walter Enders, *Applied Econometric Time Series*. Many worked examples with data; good on unit roots and cointegration, with little heavy theory.
3. Jeffrey Wooldridge, *Introductory Econometrics*, Chapters 10 to 12. Clear on what goes wrong with trending and persistent data.
4. James Hamilton, *Time Series Analysis*. The standard graduate reference; Chapters 1 to 5 and 17 to 19 match this note. Dense but complete.
5. Fumio Hayashi, *Econometrics*, Chapters 2 and 9, for the large-sample theory in the form used in this course.
6. Peter Brockwell and Richard Davis, *Introduction to Time Series and Forecasting*, for a more statistical and very readable account of ARMA models.

---

## 1. What changes when data are ordered in time

We observe one realisation $$y_1, \dots, y_T$$ of a stochastic process $$\{y_t\}$$. In cross-section data we could imagine drawing many people from a population. Here we have a single history of the economy: there is only one 1991 and one 2008. To learn anything from one history, we need two assumptions:

* **Stationarity:** the way the process behaves does not change over time, so that different parts of the history carry the same information about the same underlying mechanism.
* **Weak dependence (ergodicity):** observations far apart in time are nearly independent, so that a long history behaves like many independent short ones and averages converge (a law of large numbers holds).

Without these, there is no sense in which more data teach us more, and that is what goes wrong with unit roots in Section 6.

**Definitions.** A process is **(weakly) stationary** if its mean and variance do not depend on $$t$$ and the covariance between $$y_t$$ and $$y_{t-k}$$ depends only on the gap $$k$$:

$$
\mathbb{E}[y_t] = \mu, \qquad \gamma_k = \operatorname{Cov}(y_t, y_{t-k}) \quad \text{for all } t.
$$

&#8203;$$\gamma_k$$ is the **autocovariance** at lag $$k$$ (so $$\gamma_0$$ is the variance), and $$\rho_k = \gamma_k / \gamma_0$$ is the **autocorrelation**. **White noise** $$\varepsilon_t$$ has mean zero, variance $$\sigma^2$$ and no autocorrelation: it is the building block, the pure unpredictable "news" arriving each period. The **lag operator** $$L$$ shifts a series back one period: $$L y_t = y_{t-1}$$, $$L^k y_t = y_{t-k}$$. It lets us write dynamic models as polynomials.

---

## 2. Moving average and autoregressive models

### 2.1 The MA(1) model

$$
y_t = \mu + \varepsilon_t + \theta \varepsilon_{t-1}.
$$

Today's value is today's news plus a fraction of yesterday's news. Variance: $$\gamma_0 = (1 + \theta^2) \sigma^2$$. Covariance with the previous period: $$\gamma_1 = \mathbb{E}[(\varepsilon_t + \theta \varepsilon_{t-1})(\varepsilon_{t-1} + \theta \varepsilon_{t-2})] = \theta \sigma^2$$, because only the common term $$\varepsilon_{t-1}$$ survives. For lag two and above there is no common shock, so $$\gamma_k = 0$$. Hence

$$
\rho_1 = \frac{\theta}{1 + \theta^2}, \qquad \rho_k = 0 \ (k \ge 2).
$$

The MA(1) has memory of exactly one period. Since $$\theta / (1 + \theta^2) \le 1/2$$ (as $$(1 - \theta)^2 \ge 0$$), a MA(1) can never have a first autocorrelation above $$0.5$$ in absolute value. For $$\theta = 0.5$$: $$\rho_1 = 0.5/1.25 = 0.4$$.

### 2.2 The AR(1) model

$$
y_t = c + \phi y_{t-1} + \varepsilon_t, \qquad \lvert \phi \rvert < 1 .
$$

Today's value is a fraction of yesterday's plus new news. To see its properties, substitute repeatedly:

$$
y_t = c (1 + \phi + \dots + \phi^{j-1}) + \phi^j y_{t-j} + \sum_{i=0}^{j-1} \phi^i \varepsilon_{t-i}.
$$

If $$\lvert \phi \rvert < 1$$, then $$\phi^j \to 0$$ and we get the **MA($$\infty$$) representation**

$$
y_t = \mu + \sum_{i=0}^\infty \phi^i \varepsilon_{t-i}, \qquad \mu = \frac{c}{1 - \phi}.
$$

A shock $$\varepsilon_{t-i}$$ affects $$y_t$$ by $$\phi^i$$: it dies out geometrically. This is also why the process is stationary. From the representation, since the shocks are uncorrelated,

$$
\gamma_0 = \sigma^2 \sum_{i \ge 0} \phi^{2i} = \frac{\sigma^2}{1 - \phi^2}, \qquad \gamma_k = \sigma^2 \sum_{i \ge 0} \phi^{i} \phi^{i + k} = \phi^k \gamma_0, \qquad \rho_k = \phi^k .
$$

The autocorrelations decay geometrically. For $$\phi = 0.6$$ and $$\sigma^2 = 1$$, $$\gamma_0 = 1/0.64 = 1.5625$$, and $$\rho_1 = 0.6$$, $$\rho_2 = 0.36$$, $$\rho_3 = 0.216$$.

**Why $$\lvert \phi \rvert < 1$$ is needed.** If $$\phi = 1$$ the sum $$\sum \phi^i \varepsilon_{t-i}$$ never settles: shocks never die out and the variance grows with $$t$$ (Section 6). If $$\lvert \phi \rvert > 1$$ the process explodes. In both cases there is no stationary solution that depends only on the past.

### 2.3 ARMA($$p, q$$) and the roots condition

An ARMA($$p, q$$) model combines both parts:

$$
y_t = c + \phi_1 y_{t-1} + \dots + \phi_p y_{t-p} + \varepsilon_t + \theta_1 \varepsilon_{t-1} + \dots + \theta_q \varepsilon_{t-q}, \quad \text{i.e.} \quad \phi(L) y_t = c + \theta(L) \varepsilon_t,
$$

where $$\phi(L) = 1 - \phi_1 L - \dots - \phi_p L^p$$ and $$\theta(L) = 1 + \theta_1 L + \dots + \theta_q L^q$$.

* **Stationarity (causality):** all roots of $$\phi(z) = 0$$ lie *outside* the unit circle. This is the AR(1) condition $$1 - \phi z = 0 \Rightarrow z = 1/\phi$$, with $$\lvert 1/\phi \rvert > 1$$. Equivalently, the roots of $$z^p - \phi_1 z^{p-1} - \dots - \phi_p = 0$$ (the eigenvalues of the companion matrix, Mathematics Chapter 10) all lie inside the unit circle.
* **Invertibility:** all roots of $$\theta(z) = 0$$ lie outside the unit circle. Then the unobserved shocks can be written in terms of past observations, and the model has a unique representation (otherwise two different $$\theta$$ values give the same autocorrelations: for MA(1), $$\theta$$ and $$1/\theta$$).

> **Example (AR(2)).** $$y_t = 1.2 y_{t-1} - 0.35 y_{t-2} + \varepsilon_t$$. The lag polynomial is $$1 - 1.2 L + 0.35 L^2 = (1 - 0.7 L)(1 - 0.5 L)$$, so the inverse roots are $$0.7$$ and $$0.5$$, both inside the unit circle: stationary. The autocorrelations satisfy the **Yule–Walker equations** (multiply the model by $$y_{t-k}$$ and take expectations): $$\rho_k = \phi_1 \rho_{k-1} + \phi_2 \rho_{k-2}$$. With $$\rho_0 = 1$$ and $$\rho_{-1} = \rho_1$$: $$\rho_1 = \phi_1 + \phi_2 \rho_1$$ gives $$\rho_1 = \phi_1/(1 - \phi_2) = 1.2/1.35 = 0.889$$, and $$\rho_2 = 1.2 (0.889) - 0.35 = 0.717$$.
>
> **Example (ARMA(1,1)).** With $$\phi = 0.5$$ and $$\theta = 0.4$$: $$\rho_1 = \dfrac{(1 + \phi \theta)(\phi + \theta)}{1 + 2 \phi \theta + \theta^2} = \dfrac{1.2 \times 0.9}{1.56} = 0.692$$ and then $$\rho_k = \phi \rho_{k-1}$$ for $$k \ge 2$$, so $$\rho_2 = 0.346$$. The moving-average part sets the first correlation and the autoregressive part sets the decay afterwards.

**Reading the autocorrelation pattern.** The sample autocorrelations $$\hat \rho_k$$ help guess the order: a MA($$q$$) has $$\rho_k = 0$$ for $$k > q$$ (sharp cut-off); an AR has geometrically (or oscillating) decaying autocorrelations; an ARMA has both features. In practice the order is chosen by information criteria (AIC, BIC: minimise $$-2 \ell_n + \text{penalty} \times p$$) and checked by testing that the residuals are white noise.

### 2.4 The Wold decomposition

Why are ARMA models so useful? **Wold's theorem** says that *every* covariance-stationary process with no deterministic component can be written as an MA($$\infty$$) in its own one-step forecast errors:

$$
y_t - \mu = \sum_{i=0}^\infty \psi_i \varepsilon_{t-i}, \qquad \psi_0 = 1, \quad \sum \psi_i^2 < \infty .
$$

ARMA models approximate the infinite sequence $$\psi_i$$ with few parameters (the ratio $$\theta(L)/\phi(L)$$ expanded as a power series). The sequence $$\psi_i$$ is the **impulse response**: the effect of a one-time shock after $$i$$ periods. For the AR(1), $$\psi_i = \phi^i$$ and the **half-life** of a shock is $$\ln 0.5 / \ln \phi$$; for $$\phi = 0.8$$ it is $$3.1$$ periods (quarters, if the data are quarterly).

---

## 3. Estimation of the AR(1)

Take $$y_t = \phi y_{t-1} + \varepsilon_t$$ (mean zero for simplicity), with $$\varepsilon_t$$ i.i.d. $$(0, \sigma^2)$$. Regressing $$y_t$$ on $$y_{t-1}$$ gives the OLS estimator, which is also the (conditional) maximum likelihood estimator when the errors are normal:

$$
\hat \phi = \frac{\sum_{t=2}^T y_{t-1} y_t}{\sum_{t=2}^T y_{t-1}^2} = \phi + \frac{\sum y_{t-1} \varepsilon_t}{\sum y_{t-1}^2}.
$$

**Consistency and asymptotic normality.** Write $$\sqrt T (\hat \phi - \phi) = \dfrac{T^{-1/2} \sum y_{t-1} \varepsilon_t}{T^{-1} \sum y_{t-1}^2}$$. By the law of large numbers for stationary ergodic processes, the denominator converges to $$\gamma_0 = \sigma^2/(1 - \phi^2)$$. In the numerator, $$y_{t-1} \varepsilon_t$$ has mean zero (since $$\varepsilon_t$$ is unrelated to the past) and, importantly, $$\mathbb{E}[y_{t-1} \varepsilon_t \cdot y_{s-1} \varepsilon_s] = 0$$ for $$s \ne t$$ because the later shock is unrelated to everything earlier: the terms form a **martingale difference sequence**, for which a central limit theorem holds without further conditions on dependence. Its variance is $$\mathbb{E}[y_{t-1}^2] \sigma^2 = \gamma_0 \sigma^2$$. By Slutsky,

$$
\sqrt T (\hat \phi - \phi) \to_d N\Big( 0, \frac{\gamma_0 \sigma^2}{\gamma_0^2} \Big) = N \big( 0, \; 1 - \phi^2 \big).
$$

So the standard error is $$\sqrt{(1 - \hat \phi^2)/T}$$: the higher the persistence, the smaller the variance of the estimate, at least while $$\lvert \phi \rvert < 1$$. At $$\phi = 1$$ the variance formula gives zero, which is a hint that the usual asymptotics fail there (the true rate is faster than $$\sqrt T$$ and the limit is not normal; Section 6).

**Finite-sample bias.** OLS is biased downward in short samples: for the AR(1) with a constant, $$\mathbb{E}[\hat \phi] \approx \phi - (1 + 3 \phi)/T$$ and without a constant, $$\phi - 2 \phi / T$$ (Kendall's formula). The bias is small in large samples but not in the sample sizes common in macro (quarterly data over 30 years: $$T = 120$$).

> **Simulation check.** For $$\phi = 0.8$$ and $$T = 100$$, over 20,000 simulated samples (no constant fitted): the mean of $$\hat \phi$$ was $$0.784$$ (theory: $$0.8 - 2 \times 0.8/100 = 0.784$$), and its standard deviation was $$0.064$$ against the asymptotic formula $$\sqrt{(1 - 0.64)/100} = 0.060$$.

### Forecasting

The best linear forecast of $$y_{T+h}$$ given the past is its conditional expectation. For the AR(1), $$\mathbb{E}[y_{T+h} \mid y_T] = \phi^h y_T$$: the forecast decays geometrically towards the mean. The forecast error is $$\sum_{i=0}^{h-1} \phi^i \varepsilon_{T+h-i}$$, with variance

$$
\sigma^2 \frac{1 - \phi^{2h}}{1 - \phi^2},
$$

which rises from $$\sigma^2$$ (one step) to $$\gamma_0$$ (the unconditional variance) as $$h \to \infty$$: far ahead, the past is useless and we can only say "the series is somewhere around its mean". For $$\phi = 0.8$$, $$y_T = 2$$ and $$\sigma^2 = 1$$, the three-step forecast is $$2 \times 0.512 = 1.024$$ with error variance $$(1 - 0.262)/0.36 = 2.05$$.

---

## 4. The long-run variance, and why standard errors need care

If $$y_t$$ is stationary with autocovariances $$\gamma_k$$, the variance of the sample mean is not $$\gamma_0 / T$$ as in the i.i.d. case, because covariance terms enter:

$$
\operatorname{Var}(\bar y) = \frac1T \sum_{k = -(T-1)}^{T-1} \Big( 1 - \frac{\lvert k \rvert}{T} \Big) \gamma_k \;\to\; \frac1T \underbrace{\sum_{k = -\infty}^\infty \gamma_k}_{\text{long-run variance } \Omega} .
$$

For the AR(1), $$\Omega = \sigma^2/(1 - \phi)^2$$. With $$\phi = 0.5$$ this is $$4 \sigma^2$$, while $$\gamma_0 = 1.33 \sigma^2$$: using the naive variance understates the standard error of the mean by a factor of about 1.7. This $$\Omega$$ is the quantity that replaces $$\sigma^2$$ in the central limit theorem for dependent data, and in regression it replaces $$\mathbb{E}[\varepsilon^2 x x']$$ in the sandwich of Note 8 whenever the scores $$x_t \varepsilon_t$$ are correlated over time. It is estimated by the **Newey–West (HAC)** estimator, $$\hat \Omega = \hat \gamma_0 + 2 \sum_{k=1}^{m} (1 - \frac{k}{m+1}) \hat \gamma_k$$, which down-weights higher lags (the weights keep $$\hat \Omega$$ non-negative) and lets $$m$$ grow slowly with $$T$$ (the same estimator is used with GMM in Note 5).

---

## 5. Trends: deterministic or stochastic?

Many economic series (GDP, prices, consumption) grow over time. There are two very different ways to model that, and the difference matters for everything that follows.

| | **Trend-stationary** | **Difference-stationary (unit root)** |
|---|---|---|
| Model | $$y_t = a + b t + u_t$$, with $$u_t$$ stationary | $$y_t = b + y_{t-1} + \varepsilon_t$$ (random walk with drift) |
| Effect of a shock | temporary: the series returns to the trend line | permanent: the level is shifted for ever |
| Forecast variance for far horizons | bounded | grows without bound |
| Remedy to get stationarity | remove the trend by regression | take first differences |

For macroeconomics this is not a technical point. If GDP is trend-stationary, a recession is a temporary dip, and the economy comes back to the old path. If it has a unit root, a recession leaves a permanent loss of output.

---

## 6. Unit roots

### 6.1 The random walk

&#8203;$$y_t = y_{t-1} + \varepsilon_t$$ with $$y_0 = 0$$. Then $$y_t = \sum_{i=1}^t \varepsilon_i$$, so

$$
\mathbb{E}[y_t] = 0, \qquad \operatorname{Var}(y_t) = t \sigma^2, \qquad \operatorname{Corr}(y_t, y_{t-k}) = \sqrt{(t - k)/t}.
$$

The variance grows linearly with time (not stationary), and the correlation between observations far apart stays near one when $$t$$ is large. The process never returns to a fixed mean; there is no stationary distribution to learn about, and the law of large numbers of Section 1 fails: the sample mean does not converge. First differences $$\Delta y_t = \varepsilon_t$$ are stationary. We say $$y_t$$ is **integrated of order one**, $$I(1)$$.

### 6.2 The Dickey–Fuller test

We want to test $$H_0 : \phi = 1$$ in $$y_t = \phi y_{t-1} + \varepsilon_t$$. Subtracting $$y_{t-1}$$ gives the regression form

$$
\Delta y_t = \rho \, y_{t-1} + \varepsilon_t, \qquad \rho = \phi - 1, \qquad H_0 : \rho = 0 \ \text{against} \ H_1 : \rho < 0 .
$$

(If a constant or trend is included, $$\Delta y_t = \alpha + \delta t + \rho y_{t-1} + \varepsilon_t$$.) The natural statistic is the usual t-ratio $$\hat \rho / \operatorname{se}(\hat \rho)$$. **But under $$H_0$$ it does not follow a $$t$$ or normal distribution, even in large samples.** The reason: under $$H_0$$ the regressor $$y_{t-1}$$ is a random walk, and the sums in the numerator and denominator are not averages of stationary terms; with $$W(r)$$ a standard Brownian motion (the limit of the rescaled random walk, $$y_{\lfloor rT \rfloor}/(\sigma \sqrt T) \to_d W(r)$$),

$$
T \hat \rho \to_d \frac{\int_0^1 W \, dW}{\int_0^1 W^2 \, dr}, \qquad t_{DF} \to_d \frac{\int_0^1 W \, dW}{\sqrt{\int_0^1 W^2 \, dr}} .
$$

Two features stand out. The estimator converges at rate $$T$$ (it is **super-consistent**, much faster than $$\sqrt T$$), and the limit is skewed to the left, so its critical values are more negative than normal ones. They are found by simulation (Dickey–Fuller tables).

> **Simulation.** I generated 20,000 random walks of length $$T = 100$$ and computed the Dickey–Fuller t-statistic.
>
> | Regression | 5% critical value (left tail) |
> |---|---|
> | no constant | $$-1.96$$ |
> | with constant | $$-2.90$$ |
> | with constant and trend (asymptotic, from tables) | about $$-3.41$$ |
> | standard normal, for comparison | $$-1.645$$ |
>
> Using the normal critical value $$-1.645$$ in the regression with a constant would reject a true unit root in **45.6%** of samples, nine times the nominal 5%. The usual test is badly wrong; the Dickey–Fuller critical values must be used. (The asymptotic 5% value with a constant is $$-2.86$$; $$-2.90$$ is the value for $$T = 100$$.)

**The augmented Dickey–Fuller (ADF) test.** If the errors are autocorrelated, add lagged differences to soak up the dependence: $$\Delta y_t = \alpha + \rho y_{t-1} + \sum_{j=1}^{p} \gamma_j \Delta y_{t-j} + \varepsilon_t$$, and test $$\rho = 0$$ with the same critical values. Choose $$p$$ by an information criterion so that the residuals are white noise. **Interpreting the result:** failing to reject means we cannot rule out a unit root. Because the test has low power against roots close to one (a series with $$\phi = 0.98$$ in 100 observations looks almost like a random walk), "not rejected" is weak evidence that a unit root is really present. Always plot the series, and consider also the KPSS test, which takes stationarity as the null.

### 6.3 Spurious regression

The worst consequence of ignoring unit roots is that regressions between unrelated series look significant. Let $$a_t$$ and $$b_t$$ be two **independent** random walks and regress $$a_t$$ on a constant and $$b_t$$. The true slope is zero.

> **Simulation.** 5,000 pairs of independent random walks of length $$T = 100$$: the usual t-test of "slope = 0" at the 5% level rejected in **77%** of the pairs, and the average $$R^2$$ was $$0.24$$.

The t-statistic does not converge to a normal; it diverges, growing like $$\sqrt T$$, so with more data the false finding becomes more certain, not less. This is the **spurious regression** of Granger and Newbold (1974) and the theory is in Phillips (1986). A tell-tale sign is a high $$R^2$$ together with severely autocorrelated residuals (a Durbin–Watson statistic near zero). Remedies: (i) regress differences $$\Delta a_t$$ on $$\Delta b_t$$ (valid, but loses information about long-run links), or (ii) test whether the series are cointegrated.

### 6.4 Cointegration and error correction

Two $$I(1)$$ series $$a_t$$ and $$b_t$$ are **cointegrated** if some linear combination $$a_t - \beta b_t$$ is stationary: the two wander, but together, never drifting apart (consumption and income, prices at home and abroad adjusted for the exchange rate, interest rates of different maturities). Then regressing $$a_t$$ on $$b_t$$ is not spurious: the OLS estimator of $$\beta$$ is **super-consistent** (rate $$T$$).

**Engle–Granger two-step procedure.** (1) Regress $$a_t = \alpha + \beta b_t + u_t$$ by OLS and keep the residuals $$\hat u_t$$. (2) Test them for a unit root with a Dickey–Fuller regression, using the Engle–Granger critical values (more negative than the DF ones, because the residuals come from a regression that has already chosen $$\beta$$ to make them look stationary). Rejection means cointegration.

If the series are cointegrated, they obey an **error-correction model**:

$$
\Delta a_t = \gamma_a + \lambda_a (a_{t-1} - \beta b_{t-1}) + \text{lagged differences} + \varepsilon_{at}, \qquad \lambda_a < 0 .
$$

The term in brackets is last period's deviation from the long-run relationship, and $$\lambda_a$$ is the speed with which $$a_t$$ moves back to it. The model combines short-run dynamics, in differences, with the long-run equilibrium, in levels. For more than two series, with several possible cointegrating relationships, Johansen's maximum likelihood method generalises the idea (Hamilton Chapter 20).

---

## Exercises

1. For the AR(1) $$y_t = 0.6 y_{t-1} + \varepsilon_t$$ with $$\sigma^2 = 1$$: compute $$\gamma_0, \gamma_1, \gamma_2$$, write the first four terms of the MA($$\infty$$) representation, and the half-life of a shock.
2. Show that for MA(1), $$\theta$$ and $$1/\theta$$ give the same $$\rho_1$$ and the same $$\gamma_0$$ up to a change in $$\sigma^2$$. Which one is invertible?
3. Show that $$y_t = \varepsilon_t + \varepsilon_{t-1} + \varepsilon_{t-2}$$ (i.e. an MA(2) with unit coefficients) has $$\rho_1 = 2/3$$, $$\rho_2 = 1/3$$, $$\rho_k = 0$$ afterwards.
4. For $$y_t = 1.2 y_{t-1} - 0.35 y_{t-2} + \varepsilon_t$$, verify the roots and find $$\rho_3$$ by the Yule–Walker recursion.
5. Derive the long-run variance of the MA(1): $$\Omega = \sigma^2 (1 + \theta)^2$$. What happens when $$\theta = -1$$? (This is the case of over-differencing: if $$y_t$$ is stationary and we difference it, the long-run variance of $$\Delta y_t$$ is zero.)
6. Prove that for the random walk $$\operatorname{Corr}(y_t, y_{t-k}) = \sqrt{(t - k)/t}$$. For $$t = 100$$ and $$k = 1$$, what is the correlation?
7. Show that the OLS estimator in $$y_t = \phi y_{t-1} + \varepsilon_t$$ is the conditional MLE under normal errors. What is the exact (unconditional) likelihood, and why is the first observation special? (Hint: $$y_1 \sim N(0, \sigma^2/(1 - \phi^2))$$.)
8. A researcher regresses the log of US real GDP on the log of Indian real GDP, both trending upwards, and finds $$R^2 = 0.98$$, with a t-statistic of 40 on the slope and a Durbin–Watson statistic of 0.05. Explain why the regression is probably spurious and what she should do before interpreting the slope.
9. Let $$a_t$$ and $$b_t$$ be random walks driven by the same shock: $$b_t = b_{t-1} + \eta_t$$ and $$a_t = 2 b_t + e_t$$ with $$e_t$$ white noise. Show that $$a_t$$ and $$b_t$$ are $$I(1)$$ and cointegrated with cointegrating vector $$(1, -2)$$, and write the error-correction equation for $$\Delta a_t$$.
10. (Programming.) Reproduce the simulations of Sections 3, 6.2 and 6.3. Then repeat the Dickey–Fuller experiment with data generated from $$\phi = 0.95$$, $$T = 100$$, and report the fraction of samples in which the unit root null is rejected at the 5% level (this is the power of the test against a root near one).

*Hints.* (1) $$\gamma_0 = 1/(1 - 0.36) = 1.5625$$, $$\gamma_1 = 0.9375$$, $$\gamma_2 = 0.5625$$; $$y_t = \varepsilon_t + 0.6 \varepsilon_{t-1} + 0.36 \varepsilon_{t-2} + 0.216 \varepsilon_{t-3} + \dots$$; half-life $$\ln 0.5/\ln 0.6 = 1.36$$ periods. (2) $$\rho_1 = \theta/(1 + \theta^2)$$ is unchanged when $$\theta \to 1/\theta$$; the invertible one has $$\lvert \theta \rvert < 1$$. (3) $$\gamma_0 = 3 \sigma^2$$, $$\gamma_1 = 2 \sigma^2$$, $$\gamma_2 = \sigma^2$$. (4) $$\rho_3 = 1.2 (0.717) - 0.35 (0.889) = 0.549$$. (5) $$\Omega = \gamma_0 + 2 \gamma_1 = (1 + \theta^2 + 2 \theta) \sigma^2$$. (6) $$\operatorname{Cov}(y_t, y_{t-k}) = (t - k) \sigma^2$$; correlation $$= (t-k) / \sqrt{t (t-k)}$$; for $$t = 100$$, $$k = 1$$: $$\sqrt{0.99} = 0.995$$. (7) The density of $$y_1$$ is the marginal normal distribution above and the later terms factor as $$f(y_t \mid y_{t-1})$$. (8) Both series are $$I(1)$$ with no causal link between them; the high $$R^2$$ and low Durbin–Watson statistic are the signs described in Section 6.3; she should run unit root tests, then either difference the series or test for cointegration. (9) $$\Delta b_t = \eta_t$$ is stationary, so $$b_t \sim I(1)$$; $$a_t - 2 b_t = e_t$$ is stationary; $$\Delta a_t = 2 \eta_t + \Delta e_t = - e_{t-1} + 2 \eta_t + e_t$$, so $$\Delta a_t = - (a_{t-1} - 2 b_{t-1}) + 2 \eta_t + e_t$$, with $$\lambda_a = -1$$. (10) In 10,000 samples the rejection rate with a constant was about 12%, which is the low-power problem of unit root tests.
