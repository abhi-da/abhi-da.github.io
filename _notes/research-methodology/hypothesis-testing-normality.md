---
layout: single
title: "Hypothesis Testing and Normality"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 7
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 Overview of data analysis
- 3 Testing a hypothesis
- 4 Tests for normality
- 5 Error Probabilities and Power
- 6 The p-Value
- 7 Derivation of the Jarque-Bera Statistic
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Mean and variance of the sample mean

$$E(\bar x)=\mu,\qquad\operatorname{Var}(\bar x)=\frac{\sigma^2}{n}$$

&#8203;$$\bar x$$ is the sample mean, $$\mu$$ and $$\sigma^2$$ are the population mean and variance, and $$n$$ is the sample size. The standard deviation of $$\bar x$$, $$\sigma/\sqrt n$$, is called the standard error. Derived in the Sampling note, Section 8.2. Used in Sections 5 and 6.

### 1.2 The standard normal distribution

$$Z=\frac{\bar x-\mu}{\sigma/\sqrt n}\sim N(0,1)$$

&#8203;$$\Phi(z)=P(Z\le z)$$ denotes its cumulative distribution function, and $$z_\alpha$$ the value with $$P(Z>z_\alpha)=\alpha$$. The values used here are $$z_{0.05}=1.645$$, $$z_{0.025}=1.960$$ and $$z_{0.20}=0.842$$. Because the distribution is symmetric, $$\Phi(-z)=1-\Phi(z)$$. Used in Sections 5 and 6.

### 1.3 Skewness and kurtosis

$$S=\frac{m_3}{m_2^{3/2}},\qquad K=\frac{m_4}{m_2^{2}},\qquad m_j=\frac1n\sum_{i=1}^n(x_i-\bar x)^j$$

&#8203;$$m_j$$ is the $$j$$-th central moment of the sample. Skewness $$S$$ measures asymmetry and kurtosis $$K$$ measures tail weight. A normal distribution has $$S=0$$ and $$K=3$$. Used in Section 7.

### 1.4 Distribution of the sample skewness and kurtosis under normality

$$\operatorname{Var}(S)\approx\frac6n,\qquad\operatorname{Var}(K)\approx\frac{24}{n},\qquad E(S)=0,\quad E(K)\approx3$$

These are large-sample results for a normal population, and $$S$$ and $$K$$ are approximately uncorrelated. Used in Section 7.

### 1.5 The chi-square distribution

$$Z_1^2+\cdots+Z_k^2\sim\chi^2_k,\qquad P(\chi^2_2>x)=e^{-x/2}$$

The sum of $$k$$ independent squared standard normal variables has a chi-square distribution with $$k$$ degrees of freedom. For two degrees of freedom the upper tail has the closed form shown. Used in Section 7.



## 2 Overview of data analysis

Data analysis is the systematic process of examining, transforming and modelling data to find patterns and relationships, suggest conclusions and support decisions. *Quantitative* analysis uses numbers to answer "how many, how much, how often". *Qualitative* analysis works on non-numerical data (text, audio, video, images) to understand reasons, opinions and meanings.

### 2.1 Quantitative: two broad categories

- **Descriptive analysis** summarises data: central tendency (mean, median, mode), dispersion (range, variance, standard deviation), graphs (histogram, bar chart, pie chart, box plot) and frequencies (counts, percentages).
- **Inferential analysis** draws conclusions about a population from a sample.

| Method | Purpose | Example (self-help group women) |
| --- | --- | --- |
| t-test | Compare the means of 2 groups | Income of trained versus untrained women |
| ANOVA | Compare the means of 3 or more groups | Income across several villages |
| Chi-square | Test association between categories | Training received (yes/no) versus type of enterprise |
| Correlation | Study a relationship | Training hours versus income |
| Regression | Predict impact | Effect of training on income |

### 2.2 Qualitative methods

| Method | What it does | Best used for | Example |
| --- | --- | --- | --- |
| Thematic analysis | Reads data closely, codes it and groups recurring patterns into themes. The most common method | People's perceptions and experiences | Transcripts of 20 remote workers reveal themes such as blurred work-life boundaries and isolation |
| Content analysis | Systematically categorises and counts words, concepts or themes, often turning text into frequencies | Large volumes of text, trends over time | Counting "login error" or "refund" across 500 support tickets |
| Narrative analysis | Treats data as a whole story; looks at sequence, structure and emotional journey | Identity, customer journeys, life histories | How entrepreneurs tell the story of their biggest failure |
| Discourse analysis | Studies language in context and how it builds social reality and power | Hidden assumptions, power dynamics | Language in a company's internal memos |
| Grounded theory | Entirely inductive: collect, code and build a brand-new theory from the data | Processes where no theory explains what is happening | How patients mentally cope with a terminal diagnosis |

## 3 Testing a hypothesis

A hypothesis is a precise, testable statement predicting a relationship between two or more variables. You can never prove a claim is 100% true, but a single sample can be enough to falsify it. So the test starts by assuming nothing has changed until the sample shows otherwise.

- **Null hypothesis (H0):** the baseline: nothing changed, no effect, no difference.
- **Alternative hypothesis (H1):** the claim you are trying to find evidence for.

> **Example (food delivery tax).** H0: the platform tax has no effect on students' monthly food orders. H1: the tax decreases the number of monthly food orders.

> **Example (monsoon).** H0: below-average rainfall has no impact on onion prices. H1: below-average rainfall raises retail onion prices.

### 3.1 Direction of the test

| Test | Use when | Example |
| --- | --- | --- |
| Two-tailed (non-directional) | You expect a difference but not its direction | Does a phone on the desk change test scores? |
| Right-tailed (one-tailed) | You expect an increase or a value above the baseline | Does rainfall shortfall raise onion prices? |
| Left-tailed (one-tailed) | You expect a decrease or a value below the baseline | Does the tax reduce food orders? |

### 3.2 Errors in testing

| Decision | H0 is true | H0 is false |
| --- | --- | --- |
| Accept (do not reject) H0 | Correct decision | **Type II error** (probability β) |
| Reject H0 | **Type I error** (probability α, the level of significance) | Correct decision |

Plain meaning: a Type I error is a false alarm (you claim an effect that is not there); a Type II error is a miss (you fail to detect a real effect). **Remark.** Statistical power is $$1-\beta$$, the probability of correctly detecting a real effect. It is not $$\beta$$ itself, which is the probability of a Type II error.

### 3.3 Six steps of hypothesis testing

1. Formulate H0 and H1, deciding on a one-tailed or two-tailed test.
2. Set the significance level (α).
3. Determine the sampling distribution (usually normal or t).
4. Draw a random sample and compute the needed values.
5. Assuming H0 is true, calculate the test statistic (critical value approach) or the p-value (p-value approach).
6. Compare the test statistic with the critical value, or the p-value with α, and decide whether to reject H0.

*Quick rule:* if p ≤ α, reject H0; if p > α, fail to reject H0. Failing to reject is not proof that H0 is true.

## 4 Tests for normality

A normality test checks whether a sample looks like it came from a bell-shaped (normal) distribution.

**Why check?** Many standard tools assume a bell curve. If the data are skewed or have heavy tails: (1) probabilities are miscalculated (a lifespan model with a few instant failures underestimates early failure and warranty cost); (2) p-values become unreliable (one extreme recovery among 30 patients can make a useless drug look "significant"); (3) confidence intervals become inaccurate (skewed customer spending shifts the interval and leads to over-ordering).

### 4.1 When to test

| Situation | What to do |
| --- | --- |
| Group comparisons (t-test, ANOVA) | Test the outcome **within each group separately**, not pooled (for example incomes of tech workers in Bengaluru and in Mumbai) |
| Linear regression | Do not test the raw data. Run the model, then test the **residuals** (errors) |
| Sample under 30 | Test, but also look at plots: tests lack the evidence to reject normality and can miss severe skewness |
| Sample 30 to 100 | The ideal zone: powerful enough to catch real problems, not oversensitive |
| Sample 100 to 500 | Avoid a formal test: it flags harmless, tiny flaws |
| Sample over 500 | No need: the Central Limit Theorem makes parametric results valid |

**When you can skip it:** with non-parametric tests (they use ranks or medians); with categorical data (counts, yes/no); and when the variable is naturally non-normal (household income, website clicks), where you should simply transform or use non-parametric methods.

### 4.2 Why data become non-normal

| Cause | Explanation | Example |
| --- | --- | --- |
| Outliers | Extreme values pull the mean and variance and destroy symmetry | One billionaire among 50 Mumbai residents skews wealth to the right |
| Floor and ceiling effects | Natural limits stop symmetric spread. A floor (minimum) gives a long right tail; a ceiling (maximum) gives a long left tail | Income cannot be below 0 (floor); an easy exam where many score 95 to 100 (ceiling) |
| Mixed subgroups | Combining groups with different averages gives two humps (bimodal) | Heights of adults without separating men and women |
| Different native distribution | Exponential for waiting times and lifetimes; Poisson for counts of rare events | ER waiting time; accidents at an intersection per month |
| Collection or measurement issues | Heavy rounding or selection bias | Weights rounded to the nearest 10 kg; surveying fitness only outside a gym |

### 4.3 Graphical checks

| Tool | Normal data looks like | Warning sign |
| --- | --- | --- |
| Q-Q plot (actual quantiles against ideal normal quantiles) | Points hug the straight diagonal line | Right-skew: upward U-shaped curve; left-skew: inverted U; heavy tails: S-shape |
| Histogram with normal curve | Roughly symmetric bars fitting under the bell | A long tail on one side, or two humps |
| Box plot | Median centred in the box, whiskers about equal | Median near one edge, one whisker much longer, points beyond the whiskers (outliers) |

**Formal tests.** All share the same hypotheses: **H0: the data are normally distributed; H1: they are not.** A small p-value (below α) means reject normality.

| Test | Idea in plain English | Statistic and reading | Strength or limit |
| --- | --- | --- | --- |
| Shapiro-Wilk | How strongly does the sorted sample correlate with an ideal normal sample? | W between 0 and 1; near 1 means normal, much below 1 means skewed or outliers | Good for small and medium samples |
| Kolmogorov-Smirnov (with Lilliefors correction) | Compares the data's cumulative curve to the ideal normal curve | D = the single largest vertical gap; small D means a close fit | Needs large samples (not n under 30); weak at the tails; Lilliefors correction needed because the mean and standard deviation come from the sample |
| Anderson-Darling | Like K-S but gives extra weight to the tails | A² (adjusted to A\*); larger means worse fit | Sensitive to tail deviations |
| Jarque-Bera | Checks whether skewness is 0 and kurtosis is 3 | JB always positive; 0 for perfect normality; follows chi-square with 2 degrees of freedom | Based only on skewness and kurtosis |

$$
W = \frac{\left(\sum_{i=1}^{m} a_i\,(x_{(n-i+1)} - x_{(i)})\right)^{2}}{\sum_{i=1}^{n}(x_i-\bar{x})^{2}}
$$

$$
D = \sup_{x}\,\lvert F_n(x) - F_0(x)\rvert
$$

$$
A^{*} = A^{2}\left(1 + \frac{0.75}{n} + \frac{2.25}{n^{2}}\right)
$$

$$
JB = \frac{n}{6}\left(S^{2} + \frac{(K-3)^{2}}{4}\right)
$$

Here S is skewness (0 for a normal curve), K is kurtosis (3 for a normal curve), and the a\_i are weights computed by software.

### 4.4 What to do if data are not normal

1. **Switch to a non-parametric test** (works on ranks, not raw values).
2. **Transform the data**, analyse, then back-transform for reporting.
3. **Rely on the Central Limit Theorem:** with large samples (typically n above 30 or 50) t-tests and ANOVA are robust.
4. **Check for outliers and errors** (data entry mistakes, faulty equipment) using box plots or Q-Q plots.

| Transformation | Best for | Example |
| --- | --- | --- |
| Log, log(x) | Positively skewed data with a long right tail | Household income: a rise from 10,000 to 100,000 moves as far as 1,000,000 to 10,000,000 |
| Square root | Count data or mild right skew | Accidents per day: counts 4, 9, 16, 25 become evenly spaced 2, 3, 4, 5 |
| Reciprocal, 1/x | Severe skew or outliers; inverse relationships | Task time: 5 minutes becomes 0.2 tasks per minute, 120 minutes becomes about 0.008 |
| Box-Cox or Yeo-Johnson | When you do not want to guess the right transformation; software finds the best power λ | Box-Cox needs values above 0; Yeo-Johnson also handles zeros and negatives |



## 5 Error Probabilities and Power

Section 3.2 defines the two errors. This section calculates their probabilities for a test of a mean with known $$\sigma$$.

&#8203;$$\mu_0$$ is the mean under $$H_0$$, $$\mu_1>\mu_0$$ is a specific mean under $$H_1$$, $$\delta=\mu_1-\mu_0$$ is the true effect, and $$c$$ is the critical value of $$\bar x$$ above which $$H_0$$ is rejected. The test is right-tailed.

### 5.1 Derivation

| Line | Justification |
| --- | --- |
| $$c=\mu_0+z_\alpha\dfrac{\sigma}{\sqrt n}\qquad(5.1)$$ | Reject when $$Z>z_\alpha$$; solve $$\dfrac{c-\mu_0}{\sigma/\sqrt n}=z_\alpha$$ for $$c$$ (Section 1.2) |
| $$P(\text{Type I error})=P(\bar x>c\mid\mu_0)=\alpha\qquad(5.2)$$ | By construction of (5.1), the upper-tail area beyond $$c$$ under $$H_0$$ is $$\alpha$$ |
| $$\beta=P(\bar x\le c\mid\mu_1)\qquad(5.3)$$ | Type II error: failing to reject when the true mean is $$\mu_1$$ |
| $$\beta=P\!\left(Z\le\dfrac{c-\mu_1}{\sigma/\sqrt n}\right)\qquad(5.4)$$ | Under $$\mu_1$$, $$\bar x$$ has mean $$\mu_1$$ and standard error $$\sigma/\sqrt n$$; standardise (Section 1.1) |
| $$\dfrac{c-\mu_1}{\sigma/\sqrt n}=z_\alpha-\dfrac{\delta\sqrt n}{\sigma}\qquad(5.5)$$ | Substitute (5.1) and $$\mu_0-\mu_1=-\delta$$ |
| $$\beta=\Phi\!\left(z_\alpha-\dfrac{\delta\sqrt n}{\sigma}\right)\qquad(5.6)$$ | Combine (5.4) and (5.5) |
| $$\text{Power}=1-\beta=\Phi\!\left(\dfrac{\delta\sqrt n}{\sigma}-z_\alpha\right)\qquad(5.7)$$ | Use $$1-\Phi(x)=\Phi(-x)$$ (Section 1.2) |

### 5.2 Numerical check

Let $$\mu_0=100$$, $$\mu_1=106$$, $$\sigma=15$$, $$n=36$$ and $$\alpha=0.05$$.

| Line | Justification |
| --- | --- |
| $$\sigma/\sqrt n=15/6=2.5$$ | Standard error |
| $$c=100+1.645(2.5)=104.11$$ | Equation (5.1) |
| $$\delta\sqrt n/\sigma=6/2.5=2.4$$ | Standardised effect |
| $$\beta=\Phi(1.645-2.4)=\Phi(-0.755)=0.225$$ | Equation (5.6) |
| Power $$=1-0.225=0.775$$ | Equation (5.7) |

Limiting cases confirm (5.7). If $$\delta=0$$, power equals $$\Phi(-z_\alpha)=\alpha$$: when there is no real effect, rejection occurs only through a Type I error. As $$n\to\infty$$ or $$\delta\to\infty$$, the argument grows without bound and power tends to 1.

> **Intuition.** Power depends on how many standard errors separate the true mean from the null mean. Larger samples shrink the standard error, larger effects widen the gap, and a smaller $$\alpha$$ pushes the critical value out, which lowers power. Reducing $$\alpha$$ and $$\beta$$ together requires a larger sample.

### 5.3 Sample size for a target power

Let the target be $$\beta$$. Setting (5.6) equal to the target gives $$z_\alpha-\delta\sqrt n/\sigma=-z_\beta$$, and solving for $$n$$:

$$n=\left(\frac{(z_\alpha+z_\beta)\,\sigma}{\delta}\right)^2\qquad(5.8)$$

For 80% power, $$z_\beta=0.842$$; with the numbers of Section 5.2, $$n=\big((1.645+0.842)15/6\big)^2=38.7$$, rounded up to 39. Check with (5.7) at $$n=39$$: $$\delta\sqrt n/\sigma=6(6.245)/15=2.498$$, so power is $$\Phi(0.853)=0.803$$.

### 5.4 Two-tailed alternative

For a two-tailed test, $$\alpha/2$$ is placed in each tail. The power becomes

$$\Phi\!\left(\frac{\delta\sqrt n}{\sigma}-z_{\alpha/2}\right)+\Phi\!\left(-\frac{\delta\sqrt n}{\sigma}-z_{\alpha/2}\right)\qquad(5.9)$$

The second term is the chance of rejecting in the wrong direction and is usually negligible. With the numbers of Section 5.2 the power is $$0.670$$, lower than the one-tailed $$0.775$$, because $$z_{0.025}=1.960$$ exceeds $$z_{0.05}=1.645$$. The results therefore change in one respect only: a two-tailed test needs a larger sample for the same power, and the direction must be chosen before the data are seen.

> **Remark.** The error $$\beta$$ is not the power. Power is $$1-\beta$$.

## 6 The p-Value

The p-value is the probability, calculated assuming $$H_0$$ is true, of obtaining a test statistic at least as extreme as the one observed. $$z_{\text{obs}}$$ is the observed statistic.

| Line | Justification |
| --- | --- |
| $$p=P(Z\ge z_{\text{obs}})=1-\Phi(z_{\text{obs}})\qquad(6.1)$$ | Right-tailed test |
| $$p=\Phi(z_{\text{obs}})\qquad(6.2)$$ | Left-tailed test |
| $$p=2\left[1-\Phi(\lvert z_{\text{obs}}\rvert)\right]\qquad(6.3)$$ | Two-tailed test; the standard normal is symmetric, so the two tails are equal |
| $$p\le\alpha\iff z_{\text{obs}}\ge z_\alpha\qquad(6.4)$$ | $$1-\Phi$$ is strictly decreasing, so (6.1) and the critical-value rule give the same decision |

Equation (6.4) shows that the critical-value approach and the p-value approach always agree.

**Numerical check.** With $$z_{\text{obs}}=2.53$$ (the spending example in the Classical Parametric Tests note), $$p=1-\Phi(2.53)=0.0057$$ for a right-tailed test and $$0.0114$$ for a two-tailed test. Both are below 0.05, so $$H_0$$ is rejected either way. At exactly $$z_{\text{obs}}=1.645$$, (6.1) gives $$p=0.05=\alpha$$, matching the critical value.

> **Intuition.** A small p-value means the observed sample would be rare if nothing had changed, and so is evidence against $$H_0$$.

> **Remark.** The p-value is not the probability that $$H_0$$ is true, and a large p-value does not show that there is no effect. It shows only that the sample gives insufficient evidence against $$H_0$$.

## 7 Derivation of the Jarque-Bera Statistic

The test checks whether skewness is 0 and kurtosis is 3. $$S$$ and $$K$$ are the sample skewness and kurtosis (Section 1.3).

| Line | Justification |
| --- | --- |
| $$Z_S=\dfrac{S-0}{\sqrt{6/n}}\qquad(7.1)$$ | Standardise $$S$$ under normality using its mean and variance (Section 1.4) |
| $$Z_K=\dfrac{K-3}{\sqrt{24/n}}\qquad(7.2)$$ | Standardise $$K$$ in the same way |
| $$Z_S^2=\dfrac{nS^2}{6}\qquad(7.3)$$ | Square (7.1) |
| $$Z_K^2=\dfrac{n(K-3)^2}{24}\qquad(7.4)$$ | Square (7.2) |
| $$JB=Z_S^2+Z_K^2\qquad(7.5)$$ | Both are approximately standard normal and approximately uncorrelated, so their squares add to a $$\chi^2_2$$ variable (Section 1.5) |
| $$JB=\dfrac{n}{6}S^2+\dfrac{n}{24}(K-3)^2\qquad(7.6)$$ | Substitute (7.3) and (7.4) |
| $$JB=\dfrac n6\left(S^2+\dfrac{(K-3)^2}{4}\right)\qquad(7.7)$$ | Factor $$n/6$$ out of (7.6); $$\frac{n}{24}=\frac n6\cdot\frac14$$ |

Under $$H_0$$, $$JB\sim\chi^2_2$$, so $$p=e^{-JB/2}$$ (Section 1.5).

**Numerical check.** For $$n=50$$, $$S=0.8$$ and $$K=4.5$$: $$JB=\frac{50}{6}\left(0.64+\frac{2.25}{4}\right)=8.333(1.2025)=10.02$$ and $$p=e^{-5.01}=0.0067$$, so normality is rejected. With $$S=0$$ and $$K=3$$, (7.7) gives $$JB=0$$, as expected for a perfectly normal shape.

> **Intuition.** Skewness captures asymmetry and kurtosis captures heavy tails; the statistic penalises both, each measured in units of its own sampling variability. The statistic is always non-negative and grows with $$n$$, so large samples detect even small departures.

> **Remark.** The result is asymptotic and is unreliable in small samples. A large sample may flag harmless departures, which is why Section 4.1 advises against formal tests for samples above about 100.

## Summary

A hypothesis test starts from a null hypothesis and rejects it only when the sample would be rare if the null were true. The significance level $$\alpha$$ is the probability of a Type I error; power is $$1-\beta=\Phi(\delta\sqrt n/\sigma-z_\alpha)$$, which grows with the sample size and the effect size. The p-value is a tail probability computed under the null and leads to the same decision as the critical value. Normality is checked with plots and with tests such as Jarque-Bera, $$JB=\frac n6\left(S^2+\frac{(K-3)^2}4\right)\sim\chi^2_2$$, and non-normal data are handled with transformations, non-parametric tests or large samples.
