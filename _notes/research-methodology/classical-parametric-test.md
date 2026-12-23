---
layout: single
title: "Classical Parametric Tests"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 9
---

Research methodology notes: tests for means, proportions, variances and correlations

**Contents**

- 1 Mathematical Preliminaries
- 2 Parametric and Non-Parametric Tests
- 3 Testing a Population Mean
- 4 Testing the Difference Between Two Means
- 5 Comparing Two Related Samples: The Paired $$t$$-Test
- 6 Testing Proportions
- 7 Testing Variances
- 8 Testing Correlation Coefficients
- Summary

## 1 Mathematical Preliminaries

Each entry gives a formula used later without derivation, its meaning, and the sections where it is used.

### 1.1 Sample mean and sample variance

$$\bar x=\frac1n\sum_{i=1}^n x_i,\qquad s^2=\frac{1}{n-1}\sum_{i=1}^n(x_i-\bar x)^2$$

&#8203;$$i$$ labels the observation and $$n$$ is the sample size. The divisor $$n-1$$ makes $$s^2$$ an unbiased estimator of the population variance $$\sigma^2$$. Used in Sections 3, 4, 5, 7 and 8.

### 1.2 Rules for expectation and variance

$$E(aX+bY)=aE(X)+bE(Y),\qquad \operatorname{Var}(aX)=a^2\operatorname{Var}(X)$$
$$\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$$

The covariance term is zero when $$X$$ and $$Y$$ are independent. Used in Sections 3, 4, 5 and 6.

### 1.3 Standard normal variable

$$Z=\frac{X-\mu}{\sigma}\sim N(0,1)$$

Used in Sections 3, 4 and 6.

### 1.4 The Central Limit Theorem

For independent observations with mean $$\mu$$ and variance $$\sigma^2$$, the distribution of $$\bar x$$ approaches $$N(\mu,\sigma^2/n)$$ as $$n$$ grows, whatever the shape of the population. Used in Sections 2 and 3.

### 1.5 Distributions built from the normal

$$\chi^2_\nu=Z_1^2+\cdots+Z_\nu^2,\qquad t_\nu=\frac{Z}{\sqrt{\chi^2_\nu/\nu}},\qquad F_{\nu_1,\nu_2}=\frac{\chi^2_{\nu_1}/\nu_1}{\chi^2_{\nu_2}/\nu_2}$$

&#8203;$$\nu$$ denotes degrees of freedom, and the variables in each ratio are independent. For a normal sample, $$(n-1)s^2/\sigma^2\sim\chi^2_{n-1}$$ (derived in the Chi-Square Test note, Section 11). Used in Sections 3, 4, 7 and 8.

### 1.6 Binomial count

$$E(O)=np,\qquad\operatorname{Var}(O)=np(1-p)$$

Used in Section 6.

### 1.7 Correlation coefficient

$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\sum(y_i-\bar y)^2}}$$

Used in Section 8.

### 1.8 Decision rules

For a two-sided test at level $$\alpha$$, reject the null hypothesis when $$\lvert\text{statistic}\rvert$$ exceeds the critical value that leaves $$\alpha/2$$ in each tail; for a one-sided test the whole $$\alpha$$ is in one tail. Equivalently, reject when the p-value is at most $$\alpha$$. The choice of one-sided or two-sided must be made before the data are examined. Used throughout.

## 2 Parametric and Non-Parametric Tests

A statistical test is a formal procedure for judging whether a pattern, difference or relationship observed in a dataset is a genuine feature of the wider population or could have arisen by chance. Tests fall into two families.

| Feature | Parametric tests | Non-parametric tests |
| --- | --- | --- |
| Assumptions | Samples come from a normal population; specific assumptions about the mean and variance must hold | No assumptions about the parameters of the parent population |
| Sample size | Large | Can be small, but more observations are needed than for a parametric test to reach the same accuracy |
| Data scale | Interval or ratio (continuous) | Nominal or ordinal, and ranked continuous data |
| Examples | $$z$$-test, $$t$$-test, $$\chi^2$$ test, $$F$$-test | Mann-Whitney, Kruskal-Wallis, Wilcoxon, Spearman |

> **Intuition.** Parametric tests use the full numerical information in the data and so are more powerful when their assumptions hold. Even when the population is not normal, the Central Limit Theorem (Section 1.4) makes the sample mean approximately normal for large samples, which is why $$z$$-tests remain usable for skewed variables such as incomes or land holdings.

## 3 Testing a Population Mean

The test depends on five conditions: whether the population is normal or non-normal, finite or infinite, whether the sample is large or small, whether the population variance is known or unknown, and whether the alternative hypothesis is one-sided or two-sided.

### 3.1 Known variance, infinite population

&#8203;$$x_i$$ are independent observations with mean $$\mu$$ and known variance $$\sigma^2$$; $$n$$ is the sample size and $$\mu_0$$ is the hypothesised mean.

| Line | Justification |
| --- | --- |
| $$E(\bar x)=\dfrac1n\displaystyle\sum E(x_i)=\mu\qquad(3.1)$$ | Linearity of expectation (Section 1.2) |
| $$\operatorname{Var}(\bar x)=\dfrac1{n^2}\displaystyle\sum\operatorname{Var}(x_i)\qquad(3.2)$$ | $$\operatorname{Var}(aX)=a^2\operatorname{Var}(X)$$ with $$a=1/n$$; covariances are zero by independence |
| $$\operatorname{Var}(\bar x)=\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}n\qquad(3.3)$$ | Each of the $$n$$ variances equals $$\sigma^2$$ |
| $$z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}\qquad(3.4)$$ | Standardise $$\bar x$$ under the null hypothesis $$\mu=\mu_0$$ using (3.1) and (3.3) (Section 1.3) |

If the population is normal, (3.4) is exactly $$N(0,1)$$; otherwise it is approximately so for large $$n$$ (Section 1.4).

> **Worked example (illustrative numbers).** A festive cashback scheme is thought to raise monthly household spending above a baseline of Rs 25,000. The population standard deviation is Rs 4,500, and 40 sampled households average Rs 26,800.
>
> | Line | Justification |
> | --- | --- |
> | $$\sigma/\sqrt n=4500/\sqrt{40}=711.5$$ | Standard error from (3.3) |
> | $$z=(26800-25000)/711.5=2.53$$ | Equation (3.4) |
>
> The one-sided p-value is about 0.006, below 0.05, so the null hypothesis is rejected: spending is statistically significantly higher than the baseline.

Another application: a researcher tests whether an organic fertiliser raises mean rice yield, using decades of regional data that fix $$\sigma$$ at 30 kg per acre and a sample of 65 farms.

### 3.2 Finite population correction

When $$n$$ units are drawn without replacement from a finite population of $$N$$ units, the draws are not independent. $$\sigma^2$$ is the population variance and $$c$$ denotes the covariance between any two distinct draws.

| Line | Justification |
| --- | --- |
| $$\operatorname{Var}\left(\sum_{i=1}^N x_i\right)=0\qquad(3.5)$$ | Summing all $$N$$ units always gives the fixed population total |
| $$N\sigma^2+N(N-1)c=0\qquad(3.6)$$ | Expand (3.5): $$N$$ variances plus $$N(N-1)$$ covariances |
| $$c=-\dfrac{\sigma^2}{N-1}\qquad(3.7)$$ | Solve (3.6) |
| $$\operatorname{Var}\left(\sum_{i=1}^n x_i\right)=n\sigma^2+n(n-1)c\qquad(3.8)$$ | Variance of a sum of $$n$$ draws (Section 1.2) |
| $$\operatorname{Var}\left(\sum_{i=1}^n x_i\right)=n\sigma^2\left[1-\dfrac{n-1}{N-1}\right]\qquad(3.9)$$ | Substitute (3.7) into (3.8) |
| $$\operatorname{Var}\left(\sum_{i=1}^n x_i\right)=n\sigma^2\,\dfrac{N-n}{N-1}\qquad(3.10)$$ | $$1-\frac{n-1}{N-1}=\frac{N-1-n+1}{N-1}=\frac{N-n}{N-1}$$ |
| $$\operatorname{Var}(\bar x)=\dfrac{\sigma^2}{n}\cdot\dfrac{N-n}{N-1}\qquad(3.11)$$ | Divide (3.10) by $$n^2$$ |
| $$z=\dfrac{\bar x-\mu_0}{\dfrac{\sigma}{\sqrt n}\sqrt{\dfrac{N-n}{N-1}}}\qquad(3.12)$$ | Standardise using (3.11) |

The factor $$\sqrt{(N-n)/(N-1)}$$ is the finite population correction (FPC).

**Check with limiting cases.** If $$n=1$$, the FPC is 1 and (3.11) gives $$\sigma^2$$, as it should. If $$n=N$$, the FPC is 0 and the variance is zero, since the whole population has been observed. If $$N\to\infty$$, the FPC tends to 1 and (3.12) reduces to (3.4).

> **Worked example (illustrative numbers).** A fixed fleet of $$N=400$$ buses has known $$\sigma=0.15$$ kWh/km, and $$n=80$$ are sampled. The ordinary standard error is $$0.15/\sqrt{80}=0.0168$$. The FPC is $$\sqrt{320/399}=0.896$$, so the standard error is $$0.0150$$. Ignoring the correction would understate $$z$$ by about 10%.

> **Intuition.** Sampling a large share of a small population reveals most of what there is to know, so the sample mean is less variable than it would be with replacement.

### 3.3 Unknown variance, small sample

When $$\sigma$$ is unknown it is replaced by $$s$$ (Section 1.1). The population is assumed normal and the sample is small.

| Line | Justification |
| --- | --- |
| $$\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}=Z\sim N(0,1)\qquad(3.13)$$ | Equation (3.4) |
| $$\dfrac{(n-1)s^2}{\sigma^2}\sim\chi^2_{n-1}\qquad(3.14)$$ | Normal sample (Section 1.5) |
| $$t=\dfrac{\bar x-\mu_0}{s/\sqrt n}=\dfrac{Z}{\sqrt{s^2/\sigma^2}}\qquad(3.15)$$ | Divide numerator and denominator of (3.13) by $$\sigma/\sqrt n$$ and replace $$\sigma$$ by $$s$$ |
| $$t=\dfrac{Z}{\sqrt{\chi^2_{n-1}/(n-1)}}\sim t_{n-1}\qquad(3.16)$$ | By (3.14), $$s^2/\sigma^2=\chi^2_{n-1}/(n-1)$$; the ratio in (3.16) is the definition of $$t_{n-1}$$ (Section 1.5) |

The degrees of freedom are $$n-1$$. For a finite population the denominator of (3.15) is multiplied by the FPC from (3.12).

> **Intuition.** Estimating $$\sigma$$ adds extra uncertainty, so the $$t$$ distribution has heavier tails than the normal. As $$n$$ grows, $$s$$ approaches $$\sigma$$ and $$t_{n-1}$$ approaches $$N(0,1)$$.

> **Worked example (illustrative numbers).** Starting salaries of 14 engineers in a new technology hub are compared with a benchmark of Rs 7,00,000. The sample mean is Rs 7,60,000 and the sample standard deviation is Rs 1,20,000.
>
> | Line | Justification |
> | --- | --- |
> | $$s/\sqrt n=120000/\sqrt{14}=32071$$ | Denominator of (3.15) |
> | $$t=60000/32071=1.87$$ | Equation (3.15), $$df=13$$ |
>
> The one-sided 5% critical value is 1.771 and the one-sided p-value is 0.042, so salaries are statistically significantly above the benchmark. For a two-sided test the critical value is 2.160 and the result would not be statistically significant, which shows why the direction of the test must be chosen before looking at the data.

Other applications: whether a drought raised the mean weekly default amount in self-help groups (10 days sampled), and whether a single-window portal reduced mean export processing time across a fixed set of $$N=30$$ special economic zones ($$n=8$$, using the FPC).

### 3.4 Non-normal population, large sample

By the Central Limit Theorem (Section 1.4), (3.4) holds approximately for any population shape when $$n$$ is large. When $$\sigma$$ is unknown, $$s$$ replaces it and the large sample makes $$s$$ close to $$\sigma$$, so the $$z$$ statistic is still used:

$$z=\frac{\bar x-\mu_0}{s/\sqrt n}\qquad\text{or, for a finite population,}\qquad z=\frac{\bar x-\mu_0}{\dfrac{s}{\sqrt n}\sqrt{\dfrac{N-n}{N-1}}}.$$

Applications: daily earnings of delivery riders compared with a minimum wage benchmark ($$n=250$$, right-skewed); land holdings of small farmers ($$n=150$$); monthly mobile data use against a baseline of 25 GB ($$n=500$$, infinite population); annual turnover of registered manufacturing firms when a register shows $$N=800$$ firms and $$n=120$$ are sampled (finite population).

### 3.5 Summary of the five situations

| No. | Situation | Test |
| --- | --- | --- |
| 1 | Normal, infinite population; variance known; any sample size | $$z$$-test |
| 2 | Normal, finite population; variance known | $$z$$-test with FPC |
| 3 | Normal, infinite population; variance unknown; small sample | $$t$$-test, $$n-1$$ df |
| 4 | Normal, finite population; variance unknown; small sample | $$t$$-test with FPC |
| 5 | Non-normal population; large sample; variance known or unknown | $$z$$-test (use $$s$$ if $$\sigma$$ is unknown) |

## 4 Testing the Difference Between Two Means

The null hypothesis is $$\mu_1=\mu_2$$. The alternative may be two-tailed ($$\mu_1\ne\mu_2$$) or one-tailed. $$\bar x_1,\bar x_2$$ are the sample means of independent samples of sizes $$n_1,n_2$$.

### 4.1 Known variances or large samples

| Line | Justification |
| --- | --- |
| $$\operatorname{Var}(\bar x_1-\bar x_2)=\operatorname{Var}(\bar x_1)+\operatorname{Var}(\bar x_2)\qquad(4.1)$$ | Independent samples, so the covariance is zero (Section 1.2) |
| $$\operatorname{Var}(\bar x_1-\bar x_2)=\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}\qquad(4.2)$$ | Equation (3.3) for each sample |
| $$z=\dfrac{\bar x_1-\bar x_2}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}\qquad(4.3)$$ | Standardise the difference, which has mean $$0$$ under the null |

If the variances are unknown, $$s_1^2$$ and $$s_2^2$$ replace $$\sigma_1^2$$ and $$\sigma_2^2$$ when the samples are large.

Applications: average daily wages in two states (45 workers each); weekly working hours of delivery riders in two cities ($$n_1=450$$, $$n_2=500$$).

### 4.2 Large samples from the same population

If the two samples come from one population with a common variance $$\sigma_p^2$$, (4.2) becomes $$\sigma_p^2(1/n_1+1/n_2)$$. The common variance is estimated from the combined sample. Let $$\bar x_{12}$$ be the combined mean, $$s_1^2,s_2^2$$ the sample variances (with divisor $$n$$ here), and $$D_1=\bar x_1-\bar x_{12}$$, $$D_2=\bar x_2-\bar x_{12}$$.

| Line | Justification |
| --- | --- |
| $$\bar x_{12}=\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}\qquad(4.4)$$ | Weighted mean of the two samples |
| $$\displaystyle\sum_{\text{sample }1}(x-\bar x_{12})^2=n_1s_1^2+n_1D_1^2\qquad(4.5)$$ | Add and subtract $$\bar x_1$$; the cross term sums to zero |
| $$\displaystyle\sum_{\text{sample }2}(x-\bar x_{12})^2=n_2s_2^2+n_2D_2^2\qquad(4.6)$$ | Same step for sample 2 |
| $$s_{12}^2=\dfrac{n_1(s_1^2+D_1^2)+n_2(s_2^2+D_2^2)}{n_1+n_2}\qquad(4.7)$$ | Add (4.5) and (4.6) and divide by $$n_1+n_2$$ |
| $$z=\dfrac{\bar x_1-\bar x_2}{\sqrt{s_{12}^2(1/n_1+1/n_2)}}\qquad(4.8)$$ | Replace $$\sigma_p^2$$ in the variance of the difference by $$s_{12}^2$$ |

> **Worked example (illustrative numbers).** Two samples of 100 have $$\bar x_1=50$$, $$s_1=10$$ and $$\bar x_2=60$$, $$s_2=12$$. Then $$\bar x_{12}=55$$, $$D_1=-5$$, $$D_2=5$$, and $$s_{12}^2=[100(100+25)+100(144+25)]/200=147$$. The statistic is $$z=-10/\sqrt{147(0.02)}=-10/1.715=-5.83$$, which is strongly significant.

Applications: yield per hectare of rice before and after a subsidy (150 farms each); turnover of firms using an e-commerce platform versus not, in one textile cluster (80 and 90 firms).

> **Remark.** Samples taken before and after a policy from different farms are independent samples. If the same farms are followed over time, the paired test of Section 5 applies.

### 4.3 Small samples, unknown but equal variances

| Line | Justification |
| --- | --- |
| $$s_p^2=\dfrac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}\qquad(4.9)$$ | Weighted average of the two unbiased variance estimates, with weights equal to their degrees of freedom |
| $$\operatorname{Var}(\bar x_1-\bar x_2)=\sigma^2\left(\dfrac1{n_1}+\dfrac1{n_2}\right)\qquad(4.10)$$ | Equation (4.2) with $$\sigma_1^2=\sigma_2^2=\sigma^2$$ |
| $$\dfrac{(n_1+n_2-2)s_p^2}{\sigma^2}\sim\chi^2_{n_1+n_2-2}\qquad(4.11)$$ | Sum of the independent chi-square variables $$(n_1-1)s_1^2/\sigma^2$$ and $$(n_2-1)s_2^2/\sigma^2$$, each of form (3.14) |
| $$t=\dfrac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}}\qquad(4.12)$$ | Ratio of a standard normal from (4.10) to the square root of (4.11) over its degrees of freedom, as in (3.16) |
| $$df=n_1+n_2-2\qquad(4.13)$$ | Degrees of freedom of (4.11) |

> **Worked example (illustrative numbers).** Floor-space expansion in square feet: 12 shoe units with mean 140 and standard deviation 30, and 14 belt units with mean 118 and standard deviation 28.
>
> | Line | Justification |
> | --- | --- |
> | $$s_p^2=(11\cdot900+13\cdot784)/24=837.2$$ | Equation (4.9) |
> | $$t=22/\sqrt{837.2(1/12+1/14)}=1.93$$ | Equation (4.12) |
>
> With 24 degrees of freedom the two-sided 5% critical value is 2.064 and $$p=0.065$$. The difference is not statistically significant at the 5% level: with samples this small the estimate is too noisy to distinguish a 22 square-foot gap from chance.

Another application: initial seed funding of 8 deep-technology start-ups versus 10 biotechnology start-ups in one incubator ($$df=16$$).

## 5 Comparing Two Related Samples: The Paired $$t$$-Test

The test applies when each observation in one sample is matched with one in the other, typically the same units measured before and after. $$x_i$$ and $$y_i$$ are the two measurements on unit $$i$$, and $$D_i=x_i-y_i$$.

| Line | Justification |
| --- | --- |
| $$\bar D=\dfrac1n\displaystyle\sum D_i\qquad(5.1)$$ | Mean of the differences |
| $$s_D^2=\dfrac1{n-1}\displaystyle\sum(D_i-\bar D)^2\qquad(5.2)$$ | Sample variance of the differences (Section 1.1) |
| $$\operatorname{Var}(D_i)=\operatorname{Var}(x_i)+\operatorname{Var}(y_i)-2\operatorname{Cov}(x_i,y_i)\qquad(5.3)$$ | Section 1.2 |
| $$t=\dfrac{\bar D-0}{s_D/\sqrt n},\quad df=n-1\qquad(5.4)$$ | Treat the $$D_i$$ as a single sample and apply (3.15) with $$\mu_0=0$$ |

The $$D_i$$ are assumed normal and independent across units. Equal variances of the two measurements are not required, because the test uses only the differences.

> **Intuition.** Unit-specific factors such as land size, soil quality or regional wage levels appear in both $$x_i$$ and $$y_i$$ and cancel in $$D_i$$. By (5.3), a positive covariance between the two measurements makes $$\operatorname{Var}(D_i)$$ smaller, so the paired test is more sensitive than an independent-samples test on the same data.

> **Worked example (illustrative numbers).** Monthly incomes (thousand rupees) of six farmers after and before a scheme.
>
> | Line | Justification |
> | --- | --- |
> | After: 23, 24, 17, 29, 34, 27; before: 20, 22, 18, 25, 30, 24 | Data |
> | $$D=3,2,-1,4,4,3$$ | Difference for each farmer |
> | $$\bar D=15/6=2.5$$ | Equation (5.1) |
> | $$s_D=1.87$$ | Equation (5.2) |
> | $$t=2.5/(1.87/\sqrt6)=3.27$$ | Equation (5.4), $$df=5$$ |
>
> The two-sided 5% critical value is 2.571 and $$p=0.022$$, so the increase is statistically significant.

Applications: incomes of 25 small farmers before and after a cash-transfer scheme; daily wages in 30 villages before and after a rural employment policy.

## 6 Testing Proportions

For a qualitative outcome each unit is a success (with probability $$p$$) or a failure (with probability $$q=1-p$$). $$O$$ is the number of successes in $$n$$ units and $$\hat p=O/n$$ is the sample proportion.

| Line | Justification |
| --- | --- |
| $$E(O)=np,\quad\operatorname{Var}(O)=npq\qquad(6.1)$$ | Binomial count (Section 1.6) |
| $$E(\hat p)=p\qquad(6.2)$$ | Divide $$O$$ by the constant $$n$$ (Section 1.2) |
| $$\operatorname{Var}(\hat p)=\dfrac{npq}{n^2}=\dfrac{pq}n\qquad(6.3)$$ | $$\operatorname{Var}(aX)=a^2\operatorname{Var}(X)$$ with $$a=1/n$$ |
| $$z=\dfrac{\hat p-p}{\sqrt{pq/n}}\qquad(6.4)$$ | For large $$n$$ the binomial is approximately normal, so standardise using (6.2) and (6.3); here $$p$$ is the proportion claimed under the null |

> **Worked example 1 (illustrative decision on given data).** A company claims that 50% of visitors click a banner. Of 100 visitors, 35 click ($$\hat p=0.35$$). Then $$z=(0.35-0.50)/\sqrt{0.25/100}=-3.0$$ by (6.4). The two-sided p-value is 0.003, so the claim is rejected: the click rate is statistically significantly below 50%.

> **Worked example 2.** A factory's historical defect rate is 10%. After a machine adjustment 52 of 400 bulbs are defective, so $$\hat p=0.13$$. Then $$z=0.03/\sqrt{0.09/400}=0.03/0.015=2.0$$. This just exceeds the two-sided 5% critical value of 1.96 ($$p=0.0455$$), so the defect rate has changed, although only narrowly.

### 6.1 Difference between two proportions

| Line | Justification |
| --- | --- |
| $$\operatorname{Var}(\hat p_1-\hat p_2)=\operatorname{Var}(\hat p_1)+\operatorname{Var}(\hat p_2)\qquad(6.5)$$ | Independent samples (Section 1.2) |
| $$\operatorname{Var}(\hat p_1-\hat p_2)=\dfrac{p_1q_1}{n_1}+\dfrac{p_2q_2}{n_2}\qquad(6.6)$$ | Equation (6.3) for each sample |
| $$z=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat p_1\hat q_1/n_1+\hat p_2\hat q_2/n_2}}\qquad(6.7)$$ | Standardise, estimating each $$p_iq_i$$ by its sample value |

Applications: the share of rural households using digital payments in two states ($$n_1=400$$, $$n_2=500$$); the share of firms meeting export targets after versus before a scheme ($$n_1=200$$, $$n_2=250$$).

> **Remark.** When the null hypothesis states that the two proportions are equal, many texts use a pooled estimate $$\hat p=(O_1+O_2)/(n_1+n_2)$$ in the standard error. The unpooled form (6.7) is a valid large-sample alternative.

## 7 Testing Variances

### 7.1 One variance

The statistic $$\chi^2=(n-1)s^2/\sigma_p^2$$ with $$n-1$$ degrees of freedom tests $$H_0:\sigma^2=\sigma_p^2$$ for a normal population. It is derived in the Chi-Square Test note, Section 11. For example, a researcher may ask whether household expenditure variance in an industrialising corridor (45 households) exceeds the rural national baseline, or whether the variance of weekly tomato prices over 26 weeks ($$df=25$$) in a new region equals that of established metro markets. With $$s^2=1.8\sigma_p^2$$ and $$n=26$$, $$\chi^2=45>37.65$$, so the variance is statistically significantly larger (illustrative numbers).

### 7.2 Equality of two variances: the $$F$$-test

&#8203;$$s_1^2$$ and $$s_2^2$$ are the sample variances of independent samples of sizes $$n_1$$ and $$n_2$$ from normal populations. The null hypothesis is $$\sigma_1^2=\sigma_2^2$$.

| Line | Justification |
| --- | --- |
| $$\dfrac{(n_1-1)s_1^2}{\sigma_1^2}\sim\chi^2_{n_1-1},\quad\dfrac{(n_2-1)s_2^2}{\sigma_2^2}\sim\chi^2_{n_2-1}\qquad(7.1)$$ | Equation (3.14) for each normal sample |
| $$\dfrac{s_1^2/\sigma_1^2}{s_2^2/\sigma_2^2}\sim F_{n_1-1,\,n_2-1}\qquad(7.2)$$ | Ratio of independent chi-square variables divided by their degrees of freedom (Section 1.5) |
| $$F=\dfrac{s_1^2}{s_2^2}\qquad(7.3)$$ | Under the null, $$\sigma_1^2=\sigma_2^2$$ cancels in (7.2) |
| $$F\ge1\qquad(7.4)$$ | By convention the larger variance is placed in the numerator, with $$n_1-1$$ degrees of freedom for the numerator and $$n_2-1$$ for the denominator |

Four assumptions are required: the populations are normal, the samples are random, the observations are independent, and the data are free of measurement error. The test is now used mainly to check the equal-variance assumption in ANOVA.

> **Worked example (illustrative numbers).** Two samples of 21 daily prices have variances 36 and 16, so $$F=2.25$$ with (20, 20) degrees of freedom. The one-sided 5% critical value is 2.12. For a two-sided test of equality, placing the larger variance on top means the upper 2.5% point is needed, which is 2.46, so the result is not statistically significant two-sided ($$p\approx0.077$$). The test direction must be stated.

Applications: whether daily price fluctuations differ between traditional wholesale markets and digital delivery applications; whether weekly earnings of food-delivery and quick-commerce workers are equally volatile even when average earnings are equal.

> **Intuition.** Two groups can have the same average and very different risk. The $$F$$-test asks whether the spread, not the level, differs.

## 8 Testing Correlation Coefficients

A correlation computed from a sample may be a fluke. The tests below ask whether it indicates a real correlation in the population.

### 8.1 Simple correlation

&#8203;$$n$$ is the number of pairs, $$r$$ is the sample correlation of $$x$$ and $$y$$. Consider the regression $$y_i=a+bx_i+u_i$$ with least-squares slope $$\hat b$$. $$SS_x=\sum(x_i-\bar x)^2$$ and $$SS_y=\sum(y_i-\bar y)^2$$.

| Line | Justification |
| --- | --- |
| $$\hat b=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{SS_x}=r\sqrt{\dfrac{SS_y}{SS_x}}\qquad(8.1)$$ | Least-squares slope; substitute the definition of $$r$$ (Section 1.7) |
| $$SSE=(1-r^2)\,SS_y\qquad(8.2)$$ | The share of $$SS_y$$ explained by $$x$$ is $$r^2$$; the rest is residual |
| $$s_e^2=\dfrac{SSE}{n-2}\qquad(8.3)$$ | Residual variance; two parameters are estimated, so $$n-2$$ degrees of freedom |
| $$SE(\hat b)=\sqrt{\dfrac{s_e^2}{SS_x}}\qquad(8.4)$$ | Standard error of the least-squares slope |
| $$t=\dfrac{\hat b}{SE(\hat b)}=\dfrac{r\sqrt{SS_y/SS_x}}{\sqrt{(1-r^2)SS_y/[(n-2)SS_x]}}\qquad(8.5)$$ | Substitute (8.1)–(8.4); $$\rho=0$$ is equivalent to a zero slope |
| $$t=r\sqrt{\dfrac{n-2}{1-r^2}},\quad df=n-2\qquad(8.6)$$ | $$SS_y$$ and $$SS_x$$ cancel in (8.5) |

If the calculated $$\lvert t\rvert$$ is below the table value, the null hypothesis of no correlation is not rejected: there is no statistically significant relationship.

> **Worked example 1.** Hours studied and marks for 15 students give $$r=0.55$$. Then $$t=0.55\sqrt{13/(1-0.3025)}=2.37$$ with 13 degrees of freedom. The 5% critical value is 2.160 and $$p=0.034$$, so the correlation is statistically significant.

> **Worked example 2.** Monthly advertising spend and sales over 10 months give $$r=0.71$$. Then $$t=0.71\sqrt{8/(1-0.5041)}=2.85$$ with 8 degrees of freedom, against a critical value of 2.306 ($$p=0.021$$): statistically significant.

> **Intuition.** The same $$r$$ is more convincing in a larger sample, and (8.6) shows this: $$t$$ grows with $$\sqrt{n-2}$$. A correlation of 0.55 across 15 students is significant, but the same value across 5 students would not be.

### 8.2 Partial correlation

The partial correlation $$r_p$$ between two variables holding the others fixed is tested by

$$t=r_p\sqrt{\frac{n-k}{1-r_p^2}},\qquad df=n-k,\qquad(8.7)$$

where $$k$$ is the number of variables. Equation (8.7) has the form of (8.6) with the degrees of freedom reduced by one for each additional variable held constant: with two variables $$k=2$$ and (8.7) reduces to (8.6).

> **Example.** Ice-cream sales and drowning incidents rise together only because hot weather drives both. Over $$n=30$$ days with $$k=3$$ variables (ice-cream sales, drownings, temperature), the partial correlation controlling for temperature is tested with $$30-3=27$$ degrees of freedom. As an illustration, $$r_p=0.05$$ gives $$t=0.26$$, far below the critical value 2.05, so no statistically significant direct association is found. Failing to reject does not by itself prove that no link exists.

Another application: whether years of experience relate to salary after controlling for performance rating ($$n=50$$, $$k=3$$, so 47 degrees of freedom).

### 8.3 Multiple correlation

&#8203;$$R$$ is the correlation between an outcome and its best linear combination of $$k-1$$ predictors. The relevant sums of squares are the regression sum of squares $$SSR$$, the residual sum of squares $$SSE$$ and the total $$SST=SSR+SSE$$.

| Line | Justification |
| --- | --- |
| $$R^2=\dfrac{SSR}{SST}\qquad(8.8)$$ | Definition of the multiple correlation coefficient squared |
| $$F=\dfrac{SSR/(k-1)}{SSE/(n-k)}\qquad(8.9)$$ | Ratio of the regression mean square to the residual mean square; degrees of freedom $$k-1$$ and $$n-k$$ |
| $$F=\dfrac{(SSR/SST)/(k-1)}{(SSE/SST)/(n-k)}\qquad(8.10)$$ | Divide numerator and denominator of (8.9) by $$SST$$ |
| $$F=\dfrac{R^2/(k-1)}{(1-R^2)/(n-k)}\qquad(8.11)$$ | Use (8.8) and $$SSE/SST=1-R^2$$ |

If the calculated $$F$$ is below the table value, the null hypothesis of no multiple correlation is not rejected.

> **Worked example (illustrative numbers).** Rainfall and fertiliser as predictors of rice yield across $$n=25$$ plots, with $$k=3$$ variables, give $$R^2=0.60$$. Then $$F=(0.60/2)/(0.40/22)=16.5$$ with (2, 22) degrees of freedom. The 5% critical value is 3.44, so the predictors together are statistically significantly related to yield.

Another application: IQ, study hours and attendance as predictors of grade-point average, with $$n=100$$ students and $$k=4$$, so (3, 96) degrees of freedom.

## Summary

The classical tests share one logic: standardise a sample statistic using its sampling variance, then compare it with a reference distribution. For means, the variance of $$\bar x$$ is $$\sigma^2/n$$, reduced by the finite population correction when a large share of a small population is sampled; replacing $$\sigma$$ by $$s$$ turns $$z$$ into $$t$$ with $$n-1$$ degrees of freedom. Two independent means use the sum of the two variances, or the pooled variance with $$n_1+n_2-2$$ degrees of freedom when variances are equal and unknown; matched data use the paired test on differences. Proportions use $$\sqrt{pq/n}$$, variances use the chi-square and $$F$$ distributions, and correlations use $$t$$ with $$n-2$$ (or $$n-k$$) degrees of freedom or $$F$$ for multiple correlation. Results with $$p\ge0.05$$ are reported as not statistically significant, never as proof of no effect.
