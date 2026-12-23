---
layout: single
title: "Sampling"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 5
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 Main terms
- 3 Three principles of sampling
- 4 Types of sampling
- 5 Probability (random) sampling
- 6 Non-probability sampling
- 7 Mixed design: systematic sampling
- 8 How Large Should the Sample Be?
- 9 Sampling in quantitative versus qualitative research
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Variance of a scaled variable and of a sum of independent variables

$$\operatorname{Var}(aX)=a^2\operatorname{Var}(X),\qquad \operatorname{Var}(X_1+\cdots+X_n)=\sum_{i=1}^n\operatorname{Var}(X_i)\ \text{(independent }X_i\text{)}$$

&#8203;$$a$$ is a constant, $$X_i$$ is the $$i$$-th observation and $$n$$ is the number of observations. Multiplying a variable by $$a$$ multiplies its variance by $$a^2$$. Variances of independent variables add. Used in Section 8.

### 1.2 Standardisation and the normal distribution

$$Z=\frac{X-\mu}{\sigma}\sim N(0,1)\ \text{when }X\sim N(\mu,\sigma^2)$$

&#8203;$$\mu$$ is the mean and $$\sigma$$ the standard deviation. Used in Section 8.

### 1.3 The Central Limit Theorem

For independent observations with mean $$\mu$$ and variance $$\sigma^2$$, the sample mean $$\bar x$$ is approximately $$N(\mu,\sigma^2/n)$$ when $$n$$ is large, whatever the population's shape. Used in Section 8.

### 1.4 Critical value of the standard normal

$$P(-z\le Z\le z)=1-\alpha,\qquad z=1.645,\ 1.960,\ 2.576\ \text{for confidence levels }90\%,\ 95\%,\ 99\%$$

&#8203;$$\alpha$$ is the total probability in the two tails, and $$1-\alpha$$ is the confidence level. Used in Section 8.

### 1.5 Finite population correction

$$\operatorname{Var}(\bar x)=\frac{\sigma^2}{n}\cdot\frac{N-n}{N-1}\quad\text{for sampling without replacement}$$

$$N$$ is the population size. This result is derived in the Classical Parametric Tests note, Section 3.2. Used in Section 8.5.

### 1.6 Sampling interval

$$k=\frac{N}{n}$$

In systematic sampling, one unit in every $$k$$ is taken after a random start. Used in Section 7.



## 2 Main terms

Running example: a company wants to know the defect rate of all smart TVs it made this year.

| Term | Meaning | TV example |
| --- | --- | --- |
| Population (N) | The entire group you want to draw conclusions about | Every smart TV made this year |
| Sample | The smaller subset you actually collect data from | 200 TVs pulled for testing |
| Sample size (n) | Number of units from which data are successfully collected | 200 |
| Sampling design (strategy) | The plan used to choose the sample | Picking every 50th TV off the line |
| Sampling unit (element) | The single item that forms the basis of selection | One TV |
| Sampling frame | A complete list identifying every element (if you cannot list everyone, no frame exists) | A registry of all serial numbers |
| Sample statistic | A result calculated from the sample | 4% of the 200 TVs had a screen defect |
| Population parameter | The true value for the whole population, which you estimate | True defect share across all TVs |

## 3 Three principles of sampling

| Principle | Statement | Streaming-platform example (100 million users) |
| --- | --- | --- |
| 1. Error | A sample statistic almost never equals the population parameter exactly; the gap comes purely from which units happened to be chosen | A random 500 users average 12 hours a week; the true average is 13.5. The 1.5 hour gap is natural sampling error, not a mistake. |
| 2. Size | A larger sample gives a more accurate estimate | With 50,000 users the sample average becomes 13.4 hours. |
| 3. Variance | For a fixed sample size, the more varied the population, the larger the gap | 1,000 children's profiles (5 to 7 hours each) match reality closely; 1,000 adult profiles (0 to 40+ hours) swing widely. |

## 4 Types of sampling

There are three families: **probability (random)**, **non-probability (non-random)** and a **mixed** design.

## 5 Probability (random) sampling

**The golden rule.** Every element must have an **equal** and **independent** chance of selection.

- *Equal:* the probability of selection is the same for every unit; the researcher's preferences cannot influence it.
- *Independent:* choosing one unit has no effect on whether another is chosen.
- Only when both hold is the sample truly representative.

**Threats:** (1) you cannot identify or list everyone, so not everyone can have an equal chance; (2) many selected people refuse, so their views are missed (a few refusals are normal; a large number is a problem); (3) a group demands to be picked together or not at all, which breaks independence.

**Advantages:** conclusions can be generalised to the whole population, and certain powerful probability-based tests can only properly be applied to randomly collected data.

| Design | How it works | When it helps | Example |
| --- | --- | --- | --- |
| Simple random sampling (SRS) | Build a complete frame, number every element, then draw using blind draw, random number tables or software | The baseline method, when a full list exists | Draw 100 student roll numbers from a list of 2,000 using software |
| Stratified random sampling | Split a diverse population into non-overlapping, internally uniform groups (strata) using a trait that is easy to identify and relevant to the study, then run SRS inside each stratum. *Proportionate:* draw from each stratum in line with its share of the population. *Disproportionate:* draw without regard to stratum size | Population is diverse (Principle 3) | Divide employees by gender, then sample randomly within each |
| Cluster sampling | Group the population into easily identified clusters and randomly select whole clusters, instead of listing every individual | Population is huge and no full list exists | Randomly pick 10 villages, then survey households in them |

**Multi-stage cluster sampling** narrows the pool step by step: Stage 1 (macro) selects large areas or institution types, for example states; Stage 2 (meso) selects sub-units within them, such as programmes within chosen colleges; Stage 3 (micro) selects individuals by SRS from the final groups.

*Illustration of proportionate stratified sampling (our own numbers):* a college has 600 women and 400 men, and you want a sample of 100. Proportionate sampling takes 60 women and 40 men, each by SRS. Disproportionate sampling might take 50 and 50.

## 6 Non-probability sampling

These designs do not give every element an equal and independent chance, so findings **cannot be generalised** to the wider population. They are often cheap and need no sampling frame.

| Design | How it works | Strengths | Weaknesses |
| --- | --- | --- | --- |
| Quota | Choose people by pre-set categories (age, gender) at an accessible location; stop when each quota is full | Cheapest method; no frame needed; guarantees subgroups are included | No generalisation; accessible people may be unrepresentative (fix: use several diverse locations) |
| Accidental / convenience | Take whoever happens to be available, with no screening; stop at the target number | Cheap; no frame; used for mall interviews and "man on the street" journalism | No generalisation; many people may lack relevant knowledge |
| Purposive / judgmental | The researcher handpicks "information-rich" people who have the information and are willing to share it | Good for exploring unknown areas or when only a few people hold the answers | Depends on the researcher's judgement |
| Expert | Recruit widely recognised experts with proven credentials; identify, obtain consent, then collect individually or in an expert panel | Authoritative data | Needs verifiable expertise (judgmental sampling relies only on the researcher's opinion) |
| Snowball | Start with a few seed participants; each names others who fit the criteria; stop at target size or data saturation | Excellent for hidden or hard-to-reach groups; maps networks and how knowledge spreads | Inherits the bias of the seeds; hard to manage when large |

**Quota versus convenience:** quota sampling targets visible traits (gender, age) until each quota is met; convenience sampling does no screening at all.

## 7 Mixed design: systematic sampling

Systematic sampling picks elements at fixed intervals after a random start. It is "mixed" because the first element is random (SRS) but every later element is fixed by the first, so later choices are not independent.

**Steps:** (1) divide the frame into equal intervals; (2) pick one number at random in the first interval; (3) take the same position in every later interval.

> **Example.** 100 people in 10 intervals of 10. If the 5th person is drawn first, the sample is positions 5, 15, 25, 35, 45, 55, 65, 75, 85, 95.

**To make it fully probability-based**, draw a fresh random element from each interval using SRS.

## 8 How Large Should the Sample Be?

Sample size depends on the purpose of the study, the accuracy required and the budget, which sets the maximum. For quantitative work a larger sample is more accurate. This section derives how large it must be to estimate a population mean to a stated accuracy.

### 8.1 What must be decided

Three quantities are fixed before the formula is applied.

- **Confidence level** $$1-\alpha$$ (usually 95% or 99%): how often the interval procedure captures the true mean over repeated samples.
- **Margin of error** $$E$$, in the units of the variable: the largest tolerated distance between the sample mean and the population mean.
- **Population standard deviation** $$\sigma$$, in the units of the variable: how much the variable varies across units.

&#8203;$$z$$ is the standard normal value that leaves $$\alpha/2$$ in each tail (Section 1.4). $$\bar x$$ is the sample mean and $$\mu$$ the population mean.

### 8.2 Derivation

| Line | Justification |
| --- | --- |
| $$\operatorname{Var}(\bar x)=\dfrac1{n^2}\displaystyle\sum_{i=1}^n\operatorname{Var}(x_i)\qquad(8.1)$$ | $$\bar x=\frac1n\sum x_i$$; scaling by $$1/n$$ multiplies the variance by $$1/n^2$$ (Section 1.1) |
| $$\operatorname{Var}(\bar x)=\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}{n}\qquad(8.2)$$ | Each $$x_i$$ has variance $$\sigma^2$$; the $$n$$ equal terms add |
| $$\text{SE}=\dfrac{\sigma}{\sqrt n}\qquad(8.3)$$ | The standard error is the square root of (8.2) |
| $$Z=\dfrac{\bar x-\mu}{\sigma/\sqrt n}\qquad(8.4)$$ | Standardise $$\bar x$$, which is approximately normal (Sections 1.2 and 1.3) |
| $$P\!\left(\left\vert \dfrac{\bar x-\mu}{\sigma/\sqrt n}\right\vert \le z\right)=1-\alpha\qquad(8.5)$$ | Definition of $$z$$ (Section 1.4) |
| $$P\!\left(\vert \bar x-\mu\vert \le z\dfrac{\sigma}{\sqrt n}\right)=1-\alpha\qquad(8.6)$$ | Multiply the inequality inside (8.5) by the positive number $$\sigma/\sqrt n$$ |
| $$E=z\dfrac{\sigma}{\sqrt n}\qquad(8.7)$$ | Define the margin of error as the bound in (8.6) |
| $$\sqrt n=\dfrac{z\sigma}{E}\qquad(8.8)$$ | Solve (8.7) for $$\sqrt n$$; $$E>0$$ and $$\sigma>0$$ |
| $$n=\dfrac{z^2\sigma^2}{E^2}\qquad(8.9)$$ | Square both sides of (8.8); both sides are positive, so squaring preserves the equation |

Because $$n$$ must be a whole number of units and a smaller $$n$$ would give a margin larger than $$E$$, the value from (8.9) is **rounded up**.

### 8.3 Worked example and check

Estimate the average age of a class within $$\pm0.5$$ years at 95% confidence when $$\sigma=2$$ years.

| Line | Justification |
| --- | --- |
| $$z=1.96$$ | 95% confidence (Section 1.4) |
| $$n=\dfrac{(1.96)^2(2)^2}{(0.5)^2}$$ | Equation (8.9) |
| $$n=\dfrac{3.8416\times4}{0.25}=61.46$$ | Arithmetic |
| $$n=62$$ | Round up |

Check by substituting back into (8.7). With $$n=62$$: $$E=1.96(2)/\sqrt{62}=0.4979\le0.5$$, so the requirement is met. With $$n=61$$: $$E=1.96(2)/\sqrt{61}=0.5019>0.5$$, so it is not. Rounding up is therefore necessary.

> **Intuition.** Accuracy improves with the square root of the sample size, not with the size itself. Equation (8.9) shows that halving $$E$$ multiplies $$n$$ by four, and doubling $$\sigma$$ multiplies $$n$$ by four. If $$\sigma\to0$$ every unit is identical and one observation suffices, which (8.9) reflects by giving $$n\to0$$ (in practice at least one unit is needed).

> **Remark.** The formula gives the number of units from which data are successfully collected. If a response rate below 100% is expected, the number approached must be larger: divide $$n$$ by the expected response rate.

### 8.4 When the population standard deviation is unknown

Equation (8.9) needs $$\sigma$$ before any data exist. The assumption has four plain alternatives, and each supplies a number to place in (8.9).

1. An educated guess based on the plausible range of the variable.
2. The judgement of a subject expert.
3. The value reported by earlier, similar studies.
4. A pilot study of a small sample, whose sample standard deviation $$s$$ replaces $$\sigma$$.

**Do the results change?** The formula is unchanged, but its input is now an estimate $$\hat\sigma$$. Let $$\hat\sigma=c\sigma$$, where $$c$$ is the ratio of the estimate to the truth. Then:

| Line | Justification |
| --- | --- |
| $$n_{\text{used}}=\dfrac{z^2(c\sigma)^2}{E^2}\qquad(8.10)$$ | Equation (8.9) with $$\hat\sigma=c\sigma$$ |
| $$n_{\text{used}}=c^2\,n_{\text{needed}}\qquad(8.11)$$ | Factor $$c^2$$ out of (8.10); the remaining factor is (8.9) |
| $$E_{\text{achieved}}=z\dfrac{\sigma}{\sqrt{n_{\text{used}}}}=\dfrac{E}{c}\qquad(8.12)$$ | Substitute (8.11) into (8.7): $$\sqrt{n_{\text{used}}}=c\,z\sigma/E$$ |

An underestimate ($$c<1$$) gives a sample that is too small and a margin of error $$E/c$$ larger than planned. For example, $$c=0.8$$ turns a planned margin of 0.5 into $$0.625$$. An overestimate ($$c>1$$) wastes resources but meets the target. A cautious guess is therefore the safer error.

### 8.5 When sampling without replacement from a small population

The derivation above treats the observations as independent, which holds for sampling with replacement or from a very large population. With $$N$$ units and no replacement, the variance of $$\bar x$$ is multiplied by $$(N-n)/(N-1)$$ (Section 1.5). Let $$n_0$$ be the value from (8.9).

| Line | Justification |
| --- | --- |
| $$E^2=\dfrac{z^2\sigma^2}{n}\cdot\dfrac{N-n}{N-1}\qquad(8.13)$$ | Square (8.7) after replacing $$\sigma^2/n$$ by the corrected variance (Section 1.5) |
| $$nE^2(N-1)=z^2\sigma^2(N-n)\qquad(8.14)$$ | Multiply (8.13) by $$n(N-1)$$ |
| $$n\left[E^2(N-1)+z^2\sigma^2\right]=z^2\sigma^2N\qquad(8.15)$$ | Collect the terms in $$n$$ |
| $$n=\dfrac{N\,z^2\sigma^2}{E^2(N-1)+z^2\sigma^2}\qquad(8.16)$$ | Divide by the bracket |
| $$n=\dfrac{N\,n_0}{N-1+n_0}\qquad(8.17)$$ | Divide numerator and denominator of (8.16) by $$E^2$$ and use $$n_0=z^2\sigma^2/E^2$$ |

**Check with limiting cases.** As $$N\to\infty$$, (8.17) gives $$n\to n_0$$. As $$n_0\to\infty$$, it gives $$n\to N$$, so the sample never exceeds the population. For $$N=100$$ and $$n_0=61.46$$: $$n=100(61.46)/(99+61.46)=38.3$$, rounded up to 39.

> **Intuition.** In a small population each unit sampled removes uncertainty about the rest, so fewer units are needed.

### 8.6 Estimating a proportion

When the quantity of interest is a share $$p$$ of units with some attribute, the variance of one unit's indicator (1 if it has the attribute, 0 otherwise) is $$p(1-p)$$. Replacing $$\sigma^2$$ in (8.9):

$$n=\frac{z^2\,p(1-p)}{E^2}\qquad(8.18)$$

&#8203;$$p(1-p)$$ is largest at $$p=0.5$$, where it equals $$0.25$$. Using $$p=0.5$$ when $$p$$ is unknown gives the largest, and therefore safe, sample size. For 95% confidence and a margin of $$E=0.05$$: $$n=(1.96)^2(0.25)/(0.05)^2=384.16$$, rounded up to 385.

> **Remark.** The sample size formulas apply to probability samples. They do not make a convenience sample representative.

## 9 Sampling in quantitative versus qualitative research

| Feature | Quantitative | Qualitative |
| --- | --- | --- |
| Guiding aim | Avoid bias; represent the entire population | Information richness, case relevance, access or extreme differences |
| Purpose | Draw general conclusions about the population | Gain in-depth knowledge of a situation, event or person |
| Sample size | Fixed in advance from design, resources and policy goals | No fixed size; stop at data saturation (nothing new appears) |
| Importance of size | High; larger samples improve representativeness | Low; a few cases map the spread of diversity, not its magnitude |
| Selection | Randomisation to avoid bias | Purposive selection of information-rich respondents |
| Strategies | Mostly probability designs (some non-probability) | Non-probability designs only |



## Summary

Sampling selects units from a population so that conclusions can be drawn about it. Probability designs give every unit a known chance of selection and allow statistical inference; non-probability designs do not. For a mean, the sample size that achieves a margin of error $$E$$ at confidence level $$z$$ is $$n=z^2\sigma^2/E^2$$, rounded up; an underestimate of $$\sigma$$ by the factor $$c$$ inflates the margin to $$E/c$$. A finite population reduces the requirement to $$n=Nn_0/(N-1+n_0)$$, and for a proportion the safe choice is $$p=0.5$$. Qualitative sampling is purposive and stops at saturation.
