---
layout: single
title: "Note 8 Extremum Estimators and Maximum Likelihood Theory"
date: 2026-12-24
subject: "Econometrics I"
part: "Maximum likelihood and extremum estimators"
toc: true
wide: true
order: 8
---

OLS, nonlinear least squares, maximum likelihood, GMM and quantile regression look like different methods. They are one method: **choose the parameter value that makes some objective function as large (or small) as possible, using the sample**. The theory of such **extremum estimators** (also called **M-estimators**) proves consistency and asymptotic normality once, for all of them. This note does it for the most important case, **maximum likelihood**, and explains at each step why the result is true.

Notes 1 and 2 already contain the probability tools used here (the law of large numbers, the central limit theorem, Slutsky's theorem, the delta method). Note 5 covers GMM. Note 7 used logit and probit and quoted the properties of maximum likelihood without proof. This note proves them.

**Recommended books, from the gentlest.**

1. Yudi Pawitan, *In All Likelihood*. A patient and enjoyable book that builds the whole idea of likelihood from examples and pictures before any asymptotics.
2. George Casella and Roger Berger, *Statistical Inference*, Chapters 7 and 10. The standard graduate text for the theory of point estimation and the asymptotics of the MLE; clear proofs for one parameter.
3. Jeffrey Wooldridge, *Econometric Analysis of Cross Section and Panel Data*, Chapters 12 and 13. The economist's treatment: M-estimation, the sandwich variance, quasi-maximum likelihood.
4. Fumio Hayashi, *Econometrics*, Chapter 7 (extremum estimators). Concise and rigorous.
5. Whitney Newey and Daniel McFadden, "Large Sample Estimation and Hypothesis Testing", *Handbook of Econometrics*, Volume 4 (1994). The definitive general treatment.
6. A. Colin Cameron and Pravin Trivedi, *Microeconometrics: Methods and Applications*, Chapter 5, for applications to count, binary and limited dependent variable models.

---

## 1. Extremum estimators: the common idea

Let $$z_i$$, $$i = 1, \dots, n$$, be an i.i.d. sample (the observation $$z_i$$ may contain an outcome $$y_i$$ and regressors $$x_i$$), and let $$\theta \in \Theta \subseteq \mathbb{R}^p$$ be a parameter. Pick a function $$q(z_i; \theta)$$ that scores how well the value $$\theta$$ fits observation $$i$$. The **sample objective** is the average, and the **extremum estimator** is its maximiser:

$$
Q_n(\theta) = \frac1n \sum_{i=1}^n q(z_i; \theta), \qquad \hat \theta = \arg\max_{\theta \in \Theta} Q_n(\theta). \tag{1}
$$

| Estimator | Score $$q(z_i; \theta)$$ |
|---|---|
| OLS | $$-(y_i - x_i' \theta)^2$$ |
| Nonlinear least squares | $$-(y_i - m(x_i; \theta))^2$$ |
| Maximum likelihood | $$\ln f(z_i; \theta)$$ |
| Least absolute deviations (median regression) | $$- \lvert y_i - x_i' \theta \rvert$$ |
| GMM | $$- \tfrac12\, \bar g(\theta)' W \bar g(\theta)$$, a function of the whole sample |

**The logic that makes the theory work.** By the law of large numbers, for each fixed $$\theta$$, $$Q_n(\theta)$$ converges to its **population** version $$Q_0(\theta) = \mathbb{E}[q(z_i; \theta)]$$. If $$Q_0$$ has a unique maximum at the true value $$\theta_0$$, then the maximiser of $$Q_n$$ should end up near the maximiser of $$Q_0$$. That is the whole idea of consistency; the rest of Section 3 states carefully what has to be assumed so that "should end up near" is a theorem. For asymptotic normality we then use a Taylor expansion of the first-order condition, as we did for OLS and GMM.

---

## 2. The likelihood

Suppose the sample is i.i.d. from a density $$f(z; \theta_0)$$ that belongs to a **parametric family** $$\{f(z; \theta) : \theta \in \Theta\}$$ and we do not know $$\theta_0$$. The **likelihood** of the sample at a candidate $$\theta$$ is the joint density evaluated at the data, $$L_n(\theta) = \prod_i f(z_i; \theta)$$, which as a function of $$\theta$$ says *how plausible each parameter value makes the data we saw*. Taking logs turns the product into a sum, which is easier to handle and fits (1):

$$
\ell_n(\theta) = \sum_{i=1}^n \ln f(z_i; \theta), \qquad \hat \theta_{ML} = \arg\max_\theta \ell_n(\theta).
$$

(Dividing by $$n$$ does not change the maximiser, so $$q = \ln f$$ in the table.) With regressors, we use the **conditional** density $$f(y_i \mid x_i; \theta)$$, and the same theory applies.

Two objects play the central role. The **score** is the gradient of the log-density of one observation and the **Hessian** is its matrix of second derivatives:

$$
s(z; \theta) = \frac{\partial \ln f(z; \theta)}{\partial \theta}, \qquad H(z; \theta) = \frac{\partial^2 \ln f(z; \theta)}{\partial \theta \, \partial \theta'}.
$$

At $$\hat \theta$$ the sample score is zero: $$\sum_i s(z_i; \hat \theta) = 0$$ (the first-order condition).

> **Example 1 (exponential duration).** Durations $$y_i$$ (say, spells of unemployment) are i.i.d. with density $$f(y; \lambda) = \lambda e^{-\lambda y}$$ for $$y \ge 0$$. Then $$\ln f = \ln \lambda - \lambda y$$, so
>
> $$
> \ell_n(\lambda) = n \ln \lambda - \lambda \sum y_i, \qquad s = \frac1\lambda - y, \qquad H = - \frac{1}{\lambda^2}.
> $$
>
> The first-order condition $$n / \lambda - \sum y_i = 0$$ gives $$\hat \lambda = 1 / \bar y$$: the estimated rate is the inverse of the average duration. The Hessian is negative at every $$\lambda$$, so $$\ell_n$$ is concave and this is the maximum.
>
> **Example 2 (normal).** For $$y_i \sim N(\mu, \sigma^2)$$: $$\ell_n = - \tfrac n2 \ln 2\pi - \tfrac n2 \ln \sigma^2 - \tfrac{1}{2 \sigma^2} \sum (y_i - \mu)^2$$. Setting the derivative in $$\mu$$ to zero gives $$\hat \mu = \bar y$$, and in $$\sigma^2$$: $$- \tfrac{n}{2 \sigma^2} + \tfrac{1}{2 \sigma^4} \sum (y_i - \mu)^2 = 0$$ gives $$\hat \sigma^2 = \tfrac1n \sum (y_i - \bar y)^2$$, dividing by $$n$$ and not by $$n - 1$$. In a regression with normal errors, $$\hat \beta_{ML}$$ is OLS and $$\hat \sigma^2_{ML} = e'e / n$$, which is biased downward. (In a simulation of 50,000 samples with $$n = 20$$, the average of $$\hat \sigma^2$$ was $$0.950$$, equal to $$(n - 1)/n$$ as theory says.) The bias disappears as $$n \to \infty$$: the MLE is consistent but not always unbiased.
>
> **Example 3 (Poisson regression).** A count $$y_i \in \{0, 1, 2, \dots\}$$ with $$\Pr(y_i = k \mid x_i) = e^{-\mu_i} \mu_i^k / k!$$ and $$\mu_i = \exp(x_i' \beta)$$. Then $$\ln f = y_i x_i' \beta - \exp(x_i' \beta) - \ln y_i!$$, score $$s_i = (y_i - \mu_i) x_i$$ and Hessian $$H_i = - \mu_i x_i x_i'$$, negative definite in sum if $$X$$ has full column rank, so the log-likelihood is globally concave.

---

## 3. Consistency

> **Theorem 1 (consistency of extremum estimators).** Suppose (a) $$\Theta$$ is compact; (b) $$q(z; \theta)$$ is continuous in $$\theta$$ and $$\mathbb{E}[\sup_{\theta} \lvert q(z; \theta) \rvert] < \infty$$; (c) **identification:** $$Q_0(\theta) = \mathbb{E}[q(z; \theta)]$$ is uniquely maximised at $$\theta_0$$. Then $$\hat \theta \to_p \theta_0$$.
>
> *Proof.* **Step 1 (uniform convergence).** Conditions (a) and (b) imply a **uniform law of large numbers**: $$\sup_{\theta \in \Theta} \lvert Q_n(\theta) - Q_0(\theta) \rvert \to_p 0$$. (This is stronger than the pointwise law of large numbers, which holds for each fixed $$\theta$$. The proof covers $$\Theta$$ with finitely many small balls, uses the pointwise law at the centres and continuity within each ball; see Newey and McFadden, Lemma 2.4.) **Step 2.** Fix any open neighbourhood $$N$$ of $$\theta_0$$. The set $$\Theta \setminus N$$ is compact and $$Q_0$$ is continuous, so $$Q_0$$ attains its maximum on it at some point $$\theta^\dagger \ne \theta_0$$; by (c), $$Q_0(\theta^\dagger) < Q_0(\theta_0)$$. Put $$\eta = Q_0(\theta_0) - Q_0(\theta^\dagger) > 0$$. **Step 3.** With probability tending to one, $$\sup_\theta \lvert Q_n - Q_0 \rvert < \eta / 2$$. On that event, for every $$\theta \notin N$$, $$Q_n(\theta) < Q_0(\theta) + \eta/2 \le Q_0(\theta_0) - \eta/2 < Q_n(\theta_0)$$. So no point outside $$N$$ can maximise $$Q_n$$: $$\hat \theta \in N$$. Since $$N$$ was arbitrary, $$\hat \theta \to_p \theta_0$$. $$\blacksquare$$

*Reading the proof.* The sample objective is a noisy copy of the population objective. If the noise is uniformly smaller than the gap between the peak $$Q_0(\theta_0)$$ and everything far from it, the peak of the noisy copy must lie near the true peak. Uniformity is needed because $$\hat \theta$$ is a *random* point; pointwise convergence says nothing about the (random) point where the maximum is attained.

### Why MLE is identified: the Kullback–Leibler argument

For MLE, $$Q_0(\theta) = \mathbb{E}_{\theta_0}[\ln f(z; \theta)]$$. We show that it is maximised at $$\theta_0$$. For any $$\theta$$, by Jensen's inequality ($$\ln$$ is concave, Mathematics Chapter 13),

$$
Q_0(\theta) - Q_0(\theta_0) = \mathbb{E}\!\left[ \ln \frac{f(z; \theta)}{f(z; \theta_0)} \right] \le \ln \mathbb{E}\!\left[ \frac{f(z; \theta)}{f(z; \theta_0)} \right] = \ln \int \frac{f(z; \theta)}{f(z; \theta_0)} f(z; \theta_0) \, dz = \ln \int f(z; \theta) \, dz = \ln 1 = 0 .
$$

Jensen's inequality is strict unless the ratio is constant, i.e. unless $$f(\cdot; \theta) = f(\cdot; \theta_0)$$. The quantity $$- [Q_0(\theta) - Q_0(\theta_0)] \ge 0$$ is the **Kullback–Leibler divergence** between the true density and the density at $$\theta$$. So **the likelihood is maximised, in the population, by the true parameter, and by nobody else if different parameters give different distributions** (identification). This is why the maximum likelihood principle is reasonable: in large samples, the data cannot favour a wrong distribution over the true one.

*When identification fails.* The condition fails if two parameters generate the same distribution, for example a regression with perfectly collinear regressors (only the sum of two coefficients is identified), a mixture model with relabelled components, or a logit with perfect separation in the sample (the MLE does not exist: Note 7).

---

## 4. Asymptotic normality

We derive the limiting distribution by the same mean-value argument as in the GMM note. Assume $$\hat \theta \to_p \theta_0$$ (Theorem 1), $$\theta_0$$ is an interior point of $$\Theta$$, and $$\ln f$$ is twice continuously differentiable.

**Step 1: expand the first-order condition.** At the maximum, the sample score is zero. By the mean value theorem there is $$\tilde \theta$$ between $$\hat \theta$$ and $$\theta_0$$ with

$$
0 = \frac1n \sum_i s(z_i; \hat \theta) = \frac1n \sum_i s(z_i; \theta_0) + \Big[ \frac1n \sum_i H(z_i; \tilde \theta) \Big] (\hat \theta - \theta_0).
$$

**Step 2: solve.** Multiply by $$\sqrt n$$ and rearrange:

$$
\sqrt n \, (\hat \theta - \theta_0) = - \Big[ \frac1n \sum_i H(z_i; \tilde \theta) \Big]^{-1} \; \frac{1}{\sqrt n} \sum_i s(z_i; \theta_0). \tag{2}
$$

**Step 3: the two pieces.** (i) *The Hessian average.* Since $$\tilde \theta \to_p \theta_0$$ (it lies between $$\hat \theta$$ and $$\theta_0$$) and by the uniform law of large numbers, $$\frac1n \sum H(z_i; \tilde \theta) \to_p \mathbb{E}[H(z; \theta_0)] \equiv - A$$, a constant matrix (assumed invertible). (ii) *The score.* The score at the true value has mean zero (shown below) and finite variance $$B = \mathbb{E}[s s']$$. By the central limit theorem, $$\frac{1}{\sqrt n} \sum s(z_i; \theta_0) \to_d N(0, B)$$.

**Step 4: combine** with Slutsky's theorem: $$\sqrt n (\hat \theta - \theta_0) \to_d A^{-1} N(0, B) = N(0, A^{-1} B A^{-1})$$. We have shown:

> **Theorem 2 (asymptotic normality).** Under the conditions above,
>
> $$
> \sqrt n \, (\hat \theta - \theta_0) \;\to_d\; N\big( 0, \; A^{-1} B A^{-1} \big), \qquad A = - \mathbb{E}[H(z; \theta_0)], \quad B = \mathbb{E}[ s(z; \theta_0) s(z; \theta_0)' ].
> $$

This form, with $$A$$ the expected (negative) Hessian and $$B$$ the variance of the score, is called the **sandwich** because $$B$$ is the filling between two slices of $$A^{-1}$$. It is the general variance formula for *every* extremum estimator, with $$s$$ the derivative of $$q$$ (compare the GMM sandwich in Note 5 and the heteroskedasticity-robust variance of OLS in Note 2, where $$A = \mathbb{E}[x x']$$ and $$B = \mathbb{E}[\varepsilon^2 x x']$$).

### The score has mean zero, and the information matrix equality

If the density is correctly specified, the sandwich collapses. Differentiate the identity $$\int f(z; \theta) \, dz = 1$$ (valid for every $$\theta$$) with respect to $$\theta$$, taking the derivative inside the integral (allowed under regularity conditions, such as the support not depending on $$\theta$$). Use $$\partial f / \partial \theta = s f$$:

$$
0 = \int \frac{\partial f}{\partial \theta} dz = \int s(z; \theta) f(z; \theta) \, dz = \mathbb{E}_\theta [ s(z; \theta) ].
$$

So **the score has mean zero at the true parameter**. Differentiate this identity once more: $$0 = \int \big[ H f + s \, \partial f' / \partial \theta \big] dz = \int H f \, dz + \int s s' f \, dz$$, that is

$$
\mathbb{E}[ s s' ] = - \mathbb{E} [ H ] \quad \Longleftrightarrow \quad B = A \equiv \mathcal I(\theta_0). \tag{3}
$$

This is the **information matrix equality**. $$\mathcal I(\theta_0)$$ is the **Fisher information** (per observation). Inserting $$A = B = \mathcal I$$ into the sandwich gives

$$
\sqrt n (\hat \theta_{ML} - \theta_0) \to_d N \big( 0, \; \mathcal I(\theta_0)^{-1} \big). \tag{4}
$$

> **Example 1 continued.** For the exponential, $$H = - 1/\lambda^2$$ is constant, so $$\mathcal I(\lambda) = 1/\lambda^2$$ and $$\sqrt n (\hat \lambda - \lambda) \to_d N(0, \lambda^2)$$. Check with the variance of the score: $$s = 1/\lambda - y$$ and $$\operatorname{Var}(y) = 1/\lambda^2$$, so $$\mathbb{E}[s^2] = 1/\lambda^2$$ ✓ (the equality (3) holds). Check with the delta method: $$\bar y$$ has variance $$1/(n \lambda^2)$$ and $$\hat \lambda = 1/\bar y$$ has derivative $$-1/\bar y^2 = - \lambda^2$$, so the variance of $$\hat \lambda$$ is $$\lambda^4 / (n \lambda^2) = \lambda^2 / n$$ ✓. **Simulation.** With $$\lambda = 2$$ and $$n = 200$$, 20,000 repeated samples gave a standard deviation of $$\hat \lambda$$ of $$0.1424$$; the formula gives $$\lambda / \sqrt n = 0.1414$$. The mean of $$\hat \lambda$$ was $$2.011$$: a small upward bias of order $$1/n$$ (the exact bias is $$\lambda / (n - 1) = 0.010$$).

**Estimating the variance.** In practice replace $$\mathcal I(\theta_0)$$ by a sample analogue: the negative average Hessian $$\hat A = - \frac1n \sum H(z_i; \hat \theta)$$, or the outer product of scores $$\hat B = \frac1n \sum s_i s_i'$$ (the "BHHH" estimator), or the expected information evaluated at $$\hat \theta$$. All are consistent if the model is correct and differ in finite samples.

---

## 5. Efficiency: the Cramér–Rao bound

Is $$\mathcal I^{-1}$$ a good variance? For one parameter and an unbiased estimator we can prove that no estimator does better.

> **Theorem 3 (Cramér–Rao).** Let $$T = T(z_1, \dots, z_n)$$ be an unbiased estimator of a scalar $$\theta$$ under regularity conditions. Then $$\operatorname{Var}(T) \ge 1 / (n \mathcal I(\theta))$$.
>
> *Proof.* Let $$S = \sum_i s(z_i; \theta)$$ be the score of the whole sample: $$\mathbb{E}[S] = 0$$ and $$\operatorname{Var}(S) = n \mathcal I$$. Unbiasedness says $$\int T(z) f_n(z; \theta) \, dz = \theta$$ for all $$\theta$$, where $$f_n$$ is the joint density. Differentiate in $$\theta$$: $$\int T \, S \, f_n \, dz = 1$$, i.e. $$\mathbb{E}[T S] = 1$$. As $$\mathbb{E}[S] = 0$$, this says $$\operatorname{Cov}(T, S) = 1$$. By the Cauchy–Schwarz inequality, $$1 = \operatorname{Cov}(T, S)^2 \le \operatorname{Var}(T) \operatorname{Var}(S) = \operatorname{Var}(T) \, n \mathcal I$$. $$\blacksquare$$

By (4) the MLE attains this bound **asymptotically**: it is **asymptotically efficient**. In the vector case the same argument shows that the difference between the variance of any unbiased estimator and $$(n \mathcal I)^{-1}$$ is positive semidefinite. When the model is correct, no consistent and asymptotically normal estimator beats the MLE (this requires a slightly stronger statement for estimators that are not unbiased: the Hájek–Le Cam convolution theorem). **The price of this efficiency is that the whole distribution must be correctly specified.** GMM and least squares need less and pay for it in precision (Note 5).

*Two useful properties.* (i) **Invariance:** if $$\hat \theta$$ is the MLE of $$\theta$$ then $$g(\hat \theta)$$ is the MLE of $$g(\theta)$$ (for $$\lambda$$ and mean duration $$1/\lambda$$: the MLE of the mean is $$\bar y$$ ✓). (ii) The variance of $$g(\hat \theta)$$ follows from the delta method (Note 2, Section 3.5): $$\widehat{\operatorname{Var}} (g(\hat \theta)) = G \, \widehat{\operatorname{Var}}(\hat \theta) \, G'$$ with $$G = \partial g / \partial \theta'$$.

---

## 6. When the model is wrong: quasi-maximum likelihood and the sandwich

Often we do not believe the density is exactly right. What does the MLE estimate then? Let $$z_i$$ come from the true density $$g(z)$$, which need not be in the family $$\{f(\cdot; \theta)\}$$. The population objective is $$\mathbb{E}_g[\ln f(z; \theta)]$$. Repeating the Kullback–Leibler argument, this is maximised at the **pseudo-true value** $$\theta^*$$ that minimises the KL divergence from $$g$$ to the family: the member of the family closest to the truth. Under the assumptions of Theorems 1 and 2, with $$\theta_0$$ replaced by $$\theta^*$$, the estimator is consistent for $$\theta^*$$ and $$\sqrt n (\hat \theta - \theta^*) \to_d N(0, A^{-1} B A^{-1})$$. But now **$$A \ne B$$ in general**, because equality (3) used the correct specification. The **robust** (or sandwich, or Huber–White) variance estimator uses both:

$$
\widehat{\operatorname{Var}}(\hat \theta) = \frac1n \hat A^{-1} \hat B \hat A^{-1}, \qquad \hat A = - \frac1n \sum_i H_i(\hat \theta), \quad \hat B = \frac1n \sum_i s_i(\hat \theta) s_i(\hat \theta)'.
$$

**When is the quasi-MLE still consistent for the parameter we care about?** Not always. But for some families it is, because the first-order condition is a moment condition that only uses part of the assumption. The Poisson regression score is $$\sum (y_i - \exp(x_i' \beta)) x_i = 0$$, which is the sample version of $$\mathbb{E}[x_i (y_i - \exp(x_i' \beta))] = 0$$. This holds at the true $$\beta_0$$ if $$\mathbb{E}[y_i \mid x_i] = \exp(x_i' \beta_0)$$, **whatever the rest of the distribution of $$y_i$$**. So the Poisson quasi-MLE is consistent for the conditional mean parameters even for overdispersed counts, as OLS is consistent for a linear conditional mean without normal errors. (The same holds for the normal MLE of the mean in a linear model and for the exponential-family likelihoods of the "linear exponential family".) But its **standard errors** from the information matrix are wrong when the variance is not equal to the mean; only the sandwich is right.

> **Monte Carlo evidence.** Counts are generated with mean $$\exp(0.5 + 0.3 x)$$ and a gamma-mixed Poisson (negative binomial) distribution, whose variance is $$\mu + \mu^2$$, much larger than the mean: strong overdispersion. The Poisson MLE is fitted in 3,000 samples of $$n = 500$$.
>
> | | Slope estimate |
> |---|---|
> | True value | $$0.300$$ |
> | Mean of the estimates | $$0.299$$ |
> | Actual standard deviation across samples | $$0.0600$$ |
> | Average **model-based** standard error ($$\hat A^{-1}/n$$) | $$0.0342$$ |
> | Average **sandwich** standard error | $$0.0582$$ |
> | Coverage of the nominal 95% interval, model-based | $$73\%$$ |
> | Coverage of the nominal 95% interval, sandwich | $$94.6\%$$ |
>
> The estimate is unbiased (consistent), as the argument predicts. The usual standard error is too small by almost half and the 95% interval covers the truth only 73% of the time; the sandwich error is close to the truth and its interval covers 94.6% of the time. **Lesson:** unless you are confident in the full distribution, report robust standard errors. For panels and clustered data, replace $$\hat B$$ by the sum over clusters of the cluster-sums of scores (Note 6).

---

## 7. Testing: Wald, likelihood ratio, and score tests

Test $$H_0 : r(\theta) = 0$$ ($$q$$ restrictions), with $$\hat \theta$$ the unrestricted and $$\tilde \theta$$ the restricted estimate. There are three natural statistics, which answer three questions.

| Test | Question | Statistic | Needs |
|---|---|---|---|
| **Wald** | Is the unrestricted estimate far from satisfying the restriction? | $$W = n \, r(\hat \theta)' \big[ R \hat{\mathcal I}^{-1} R' \big]^{-1} r(\hat \theta)$$, where $$R = \partial r / \partial \theta'$$ | only $$\hat \theta$$ |
| **Likelihood ratio (LR)** | Does imposing the restriction cost much likelihood? | $$LR = 2 [ \ell_n(\hat \theta) - \ell_n(\tilde \theta) ]$$ | both estimates |
| **Lagrange multiplier (score, LM)** | Is the score at the restricted estimate far from zero? | $$LM = \frac1n \, s_n(\tilde \theta)' \, \mathcal I(\tilde \theta)^{-1} s_n(\tilde \theta)$$, with $$s_n = \sum s_i$$ | only $$\tilde \theta$$ |

Under $$H_0$$, all three converge in distribution to $$\chi^2_q$$, and they are **asymptotically equivalent**. We show this for the simplest case $$H_0 : \theta = \theta_0$$, scalar $$\theta$$, so $$\tilde \theta = \theta_0$$. Expand $$\ell_n$$ around $$\hat \theta$$ where the score is zero: $$\ell_n(\theta_0) \approx \ell_n(\hat \theta) + \tfrac12 \ell_n''(\hat \theta) (\theta_0 - \hat \theta)^2$$, and $$\ell_n'' \approx - n \mathcal I$$, so

$$
LR = 2 [ \ell_n(\hat \theta) - \ell_n(\theta_0) ] \approx n \mathcal I \, (\hat \theta - \theta_0)^2 = W .
$$

For the score, expand $$s_n(\theta_0) \approx s_n(\hat \theta) + \ell_n''(\hat \theta)(\theta_0 - \hat \theta) \approx n \mathcal I (\hat \theta - \theta_0)$$, so $$LM = s_n^2 / (n \mathcal I) \approx n \mathcal I (\hat \theta - \theta_0)^2 = W$$. All three are the same quadratic form up to terms that vanish as $$n \to \infty$$. By (4) $$\sqrt n (\hat \theta - \theta_0) \sqrt{\mathcal I} \to_d N(0, 1)$$, so the square is $$\chi^2_1$$.

> **Example 4 (testing a duration rate).** $$n = 50$$ spells with mean duration $$\bar y = 0.7$$. Test $$H_0 : \lambda = 1$$. The MLE is $$\hat \lambda = 1 / 0.7 = 1.4286$$. The log-likelihood $$\ell_n(\lambda) = 50 \ln \lambda - 35 \lambda$$ gives $$\ell_n(\hat \lambda) = 50 \ln 1.4286 - 50 = -32.166$$ and $$\ell_n(1) = -35$$.
>
> * **Wald:** $$W = n (\hat \lambda - 1)^2 / \hat \lambda^2 = 50 \times 0.1837 / 2.0408 = 4.50$$, using the information $$\mathcal I(\hat \lambda) = 1/\hat \lambda^2$$.
> * **LR:** $$LR = 2 (-32.166 + 35) = 5.67$$.
> * **LM:** the score at $$\lambda_0 = 1$$ is $$n/\lambda_0 - n \bar y = 50 - 35 = 15$$ and $$n \mathcal I(1) = 50$$, so $$LM = 15^2 / 50 = 4.50$$.
>
> The critical value of $$\chi^2_1$$ at 5% is $$3.84$$, so all three reject the hypothesis that the mean duration is one. The numbers differ (4.50, 5.67, 4.50) because $$n = 50$$ is finite and the log-likelihood is not exactly quadratic; the LR test uses the actual shape of $$\ell_n$$ and is usually the most reliable. In large samples the three agree. The LM test is the convenient one when the restricted model is easy and the unrestricted is hard (for instance, testing for heteroskedasticity or serial correlation: Breusch–Pagan and Breusch–Godfrey tests are LM tests).

---

## 8. Computing the estimator

Apart from exceptional cases like the exponential or the normal, the first-order condition $$\sum s_i(\hat \theta) = 0$$ has no closed-form solution and is solved iteratively. Starting from a guess $$\theta^{(0)}$$, **Newton–Raphson** replaces $$\ell_n$$ with its local quadratic approximation and jumps to its maximum:

$$
\theta^{(j+1)} = \theta^{(j)} - \Big[ \sum_i H_i(\theta^{(j)}) \Big]^{-1} \sum_i s_i(\theta^{(j)}).
$$

Variants: the **method of scoring** replaces the Hessian by its expectation $$-n \mathcal I$$ (for the logit this is the same thing); **BHHH** replaces it by $$-\sum s_i s_i'$$, which avoids second derivatives. For globally concave log-likelihoods (the Poisson, logit and probit models, the normal linear model) the iteration converges to the unique maximum from any starting point, usually in under ten steps. For non-concave problems (mixtures, many nonlinear models) there can be several local maxima: try several starting values, check the Hessian at the solution is negative definite (otherwise it is a saddle point, Mathematics Chapter 12), and compare the likelihood values.

```python
import numpy as np

def poisson_qmle(X, y, tol=1e-10):
    """Poisson regression by Newton-Raphson, with model-based and robust standard errors."""
    b = np.zeros(X.shape[1])
    for _ in range(50):
        mu = np.exp(X @ b)
        score = X.T @ (y - mu)                    # sum of s_i
        hess = X.T @ (X * mu[:, None])            # minus the sum of H_i
        step = np.linalg.solve(hess, score)
        b += step
        if np.abs(step).max() < tol:
            break
    mu = np.exp(X @ b)
    A = X.T @ (X * mu[:, None])                   # n * A-hat
    B = X.T @ (X * ((y - mu) ** 2)[:, None])      # n * B-hat
    Ainv = np.linalg.inv(A)
    return b, np.sqrt(np.diag(Ainv)), np.sqrt(np.diag(Ainv @ B @ Ainv))
```

The function returns the estimate, the model-based standard errors $$\sqrt{\operatorname{diag}(A^{-1})}$$, and the sandwich standard errors; it produced the table of Section 6.

---

## Exercises

1. For an i.i.d. sample from the Poisson distribution with mean $$\mu$$, derive $$\hat \mu_{ML}$$, the score, the Hessian and $$\mathcal I(\mu)$$. Show that the information equality holds and give the asymptotic variance of $$\hat \mu$$. Compare with the variance of the sample mean.
2. For $$y_i \sim N(\mu, \sigma^2)$$ derive the information matrix for $$\theta = (\mu, \sigma^2)'$$ and show it is diagonal, $$\operatorname{diag}(1/\sigma^2, 1/(2 \sigma^4))$$. Deduce the asymptotic variance of $$\hat \sigma^2_{ML}$$ as $$2 \sigma^4 / n$$, and compare with the exact variance of $$s^2 = \frac{1}{n-1} \sum (y_i - \bar y)^2$$, which is $$2 \sigma^4 / (n - 1)$$.
3. Uniform distribution on $$[0, \theta]$$. Find the MLE of $$\theta$$. Which condition of Theorem 2 fails? Show that $$n (\theta - \hat \theta)$$ converges to an exponential distribution (not a normal one) and that the rate of convergence is $$n$$, not $$\sqrt n$$. (Hint: $$\Pr(\hat \theta \le t) = (t/\theta)^n$$.)
4. Using the delta method, find the asymptotic distribution of the MLE of the **median duration** $$\ln 2 / \lambda$$ in Example 1. Give a 95% confidence interval from the data of Example 4 ($$n = 50$$, $$\bar y = 0.7$$).
5. In the logit model with only an intercept, $$\Pr(y_i = 1) = \Lambda(\alpha)$$. Show that the MLE satisfies $$\hat p = \Lambda(\hat \alpha)$$ where $$\hat p$$ is the sample proportion, so $$\hat \alpha = \ln (\hat p / (1 - \hat p))$$, and find its asymptotic variance $$1 / (n p(1 - p))$$ by the information matrix and by the delta method. Show these agree.
6. Prove that the quasi-MLE of the Poisson regression is consistent for $$\beta_0$$ if only $$\mathbb{E}[y \mid x] = \exp(x' \beta_0)$$ holds, and compute $$A$$ and $$B$$ when $$\operatorname{Var}(y \mid x) = \varphi \, \mathbb{E}[y \mid x]$$ with a constant $$\varphi$$. Show $$A^{-1} B A^{-1} = \varphi A^{-1}$$: the usual variance matrix multiplied by the overdispersion factor $$\varphi$$.
7. Show that in the linear model with i.i.d. $$N(0, \sigma^2)$$ errors the three tests of $$H_0 : R \beta = r$$ satisfy $$W = n (RSS_R - RSS_U)/RSS_U$$, $$LR = n \ln (RSS_R / RSS_U)$$, $$LM = n (RSS_R - RSS_U) / RSS_R$$. Deduce $$W \ge LR \ge LM$$, using $$x \ge \ln(1 + x) \ge x/(1 + x)$$ with $$x = (RSS_R - RSS_U) / RSS_U$$. (This is why Wald tests over-reject and LM tests under-reject in small samples.)
8. **Economics (a binary choice).** In a labour force participation logit with a single dummy regressor (the person has a child under six: $$d_i \in \{0, 1\}$$), the MLE gives estimated participation shares $$\hat p_1$$ and $$\hat p_0$$ for the two groups. Show that the logit coefficient on the dummy is the log odds ratio $$\ln [\hat p_1 (1 - \hat p_0) / (\hat p_0 (1 - \hat p_1))]$$ and derive its asymptotic variance from the information matrix, $$\frac{1}{n_1 \hat p_1 (1 - \hat p_1)} + \frac{1}{n_0 \hat p_0 (1 - \hat p_0)}$$.
9. Show that the sandwich estimator reduces to the heteroskedasticity-robust (White) variance of OLS when $$q(z; \beta) = -(y - x' \beta)^2$$.
10. (Programming.) Replicate the Monte Carlo of Section 6 with your own code: vary the dispersion of the negative binomial and plot the coverage of the model-based interval as overdispersion rises.

*Hints.* (1) $$\hat \mu = \bar y$$; $$\ell = - n \mu + \sum y \ln \mu - \sum \ln y!$$; $$s = y/\mu - 1$$; $$H = - y/\mu^2$$, $$\mathcal I = 1/\mu$$; asymptotic variance $$\mu / n$$, equal to the variance of $$\bar y$$ (the sample mean is efficient here). (2) The cross derivative $$\partial^2 \ell / \partial \mu \, \partial \sigma^2 = - \sum (y_i - \mu) / \sigma^4$$ has expectation zero. $$\mathbb{E}[- \partial^2 \ell / \partial (\sigma^2)^2] = - \frac{n}{2 \sigma^4} + \frac{n \sigma^2}{\sigma^6} = \frac{n}{2 \sigma^4}$$. (3) $$\hat \theta = \max_i y_i$$; the support depends on $$\theta$$ so we cannot differentiate under the integral and (3) fails. (4) $$g(\lambda) = \ln 2/\lambda$$, $$g' = - \ln 2 / \lambda^2$$, variance $$(\ln 2)^2 \lambda^2 / (n \lambda^4) = (\ln 2)^2 / (n \lambda^2)$$; with $$\hat \lambda = 1.4286$$, $$\hat g = 0.4852$$, standard error $$\ln 2 / (\sqrt{50} \times 1.4286) = 0.0686$$; interval $$0.485 \pm 0.134$$, i.e. $$[0.351, 0.620]$$. (5) $$H = - \Lambda(1 - \Lambda)$$ so $$\mathcal I = p(1-p)$$; delta method: $$\hat p$$ has variance $$p(1-p)/n$$ and $$d \alpha / d p = 1/(p(1-p))$$ gives variance $$1/(n p (1-p))$$. (6) The score has mean zero under the conditional mean assumption; $$A = \mathbb{E}[\mu x x']$$ and $$B = \mathbb{E}[(y - \mu)^2 x x'] = \varphi \, \mathbb{E}[\mu x x'] = \varphi A$$. (7) Concentrate $$\sigma^2$$ out of the likelihood: $$\ell = - \tfrac n2 \ln (RSS/n) - \tfrac n2 + \text{const}$$. (8) The likelihood factorises over the two groups, and each group's MLE is its sample share. (9) With $$s_i = 2 x_i e_i$$ and $$H_i = - 2 x_i x_i'$$, $$\hat A^{-1} \hat B \hat A^{-1} / n = (X'X)^{-1} \sum e_i^2 x_i x_i' (X'X)^{-1}$$.
