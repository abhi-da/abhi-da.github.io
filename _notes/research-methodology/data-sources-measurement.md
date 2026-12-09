---
layout: single
title: "Data Sources, Measurement and Scaling"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 3
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 Academic databases and journal rankings
- 3 Statistical datasets
- 4 Data and how it is classified
- 5 Measurement quality
- 6 Scaling techniques
- Summary

## 1 Mathematical Preliminaries

No formulas are used without derivation in this note. The four levels of measurement (Section 4) are the vocabulary on which the later notes on tests depend: the level of a variable decides which summary statistics and which tests are valid.



## 2 Academic databases and journal rankings

Database literacy is a research skill: it tells you where to search first, where to publish, how far to trust a dataset, and how to avoid costly mistakes.

### 2.1 Tools for finding literature

| Tool | What it is | Best for | Limit |
| --- | --- | --- | --- |
| Google Scholar | Broadest free coverage; ranks by citations; "Cited by" traces how an idea spread | Quick, wide search | No quality filter |
| EconLit (EBSCO) | The American Economic Association's index of economics literature, with JEL codes | Searching "everything ever written" in economics | Abstracts only, no full text |
| JSTOR | Independent non-profit archive of journals and books from many publishers | Older articles, history of thought | "Moving wall" hides the latest 3 to 5 years |
| ScienceDirect | Elsevier's full-text platform | The current frontier (e.g. Energy Economics) | Elsevier journals only |
| Scopus, Web of Science | Citation databases used to compute impact factors and h-indices | Citation analysis | Not full text |
| RePEc/IDEAS, SSRN, NBER | Free working papers and bibliographic data | Reading a result 1 to 2 years before journal publication | Not yet peer reviewed |

A good search routine: use EconLit to search, then JSTOR, ScienceDirect or Wiley for the full text.

**Logging in to library resources.** On campus, publisher sites recognise the IGIDR network automatically (CMIE and EPWRF may still need a library-issued username and password). Off campus, go to the IGIDR identity provider page (idp.igidr.ac.in), choose the resource, confirm "IGIDR" as your institution, and sign in with library credentials.

### 2.2 How journals are ranked

- **ABDC Journal Quality List** (Australian Business Deans Council): four bands, A\* (top about 7%), A (about 24%), B (about 32%), C (about 36%). Examples at A\*: American Economic Review, Econometrica, Quarterly Journal of Economics, Journal of Development Economics.
- **JCR Impact Factor (Clarivate):** journals ranked in quartiles Q1 to Q4 within a subject category.
- **SJR / Scimago:** a free alternative that also gives quartiles.
- Practical advice: check the ABDC list, then cross-check against JCR or SJR quartiles before choosing where to submit.

## 3 Statistical datasets

**Who produces India's official statistics.** The Ministry of Statistics and Programme Implementation (MoSPI) houses the National Statistical Office (NSO, formed 2019), which merged the Central Statistics Office (GDP, Index of Industrial Production, CPI, Annual Survey of Industries) and the erstwhile NSSO (household surveys). The survey wing has three divisions: Survey Design and Research (Kolkata: methodology, sampling, schedules), Field Operations (New Delhi: fieldwork, supervising enumerators) and Data Processing (Kolkata: entry, validation, tabulation).

| Dataset | What it covers | Main facts to remember |
| --- | --- | --- |
| National Sample Survey (NSS) | Household socio-economic surveys | Set up 1950 under P. C. Mahalanobis; numbered "rounds"; "thick" rounds have large samples on employment and consumption, annual "thin" rounds rotate subjects (health, education, debt, land) |
| Periodic Labour Force Survey (PLFS) | Employment and unemployment | Launched 2017-18 replacing the five-yearly survey; from January 2025 monthly estimates for rural and urban; rotational panel; unit-level data at microdata.gov.in |
| Annual Survey of Industries (ASI) | Registered (organised) factories | Annual; census plus sample hybrid design; roughly 80,000 to 83,000 factories a year; excludes the unorganised sector |
| Census of India | Whole population | Decennial in principle; 2021 census postponed; Census 2027 underway; finest level (village, ward, block) |
| CMIE Prowess | Firm-level financial data | Listed and unlisted companies, from 1989; built from audited annual reports, MCA filings and exchange feeds |
| CMIE Consumer Pyramids (CPHS) | Household panel | About 174,000 households; three waves a year since January 2014; true panel; fee-based; critique: household selection within villages not strictly random |
| RBI DBIE | Macro and financial series | Free at data.rbi.org.in; Handbook of Statistics on the Indian Economy is the companion publication |
| EPWRF India Time Series | Long continuous state and sector series | From 1950 where available; subscribed by IGIDR |
| World Bank WDI, IMF Data Portal | Cross-country indicators | Free; IMF World Economic Outlook released each April and October |
| Penn World Table (PWT 11.0) | Comparable national accounts, capital, human capital, productivity | Free; workhorse for cross-country growth and productivity work |

### 3.1 Which database for which question?

| Your question needs | Go to |
| --- | --- |
| Cross-country macro or growth comparison | World Bank WDI, IMF Data Portal, Penn World Table |
| Indian household consumption, poverty or labour micro-data | NSS rounds, PLFS, CMIE CPHS |
| Indian firm-level financial or productivity data | CMIE Prowess; ASI (organised manufacturing only) |
| Indian macro and financial time series | RBI DBIE (free), EPWRF ITS |
| A literature search before writing | EconLit, then JSTOR, ScienceDirect or Wiley |
| Where to submit a paper | ABDC list, cross-checked with JCR or SJR |

### 3.2 Four pitfalls to avoid

1. *Treating pooled cross-sections as panel data.* NSS rounds sample different households each time, so you cannot follow one household across rounds (CPHS and Prowess do allow this).
2. *Ignoring definitional breaks.* NSS consumption data before and after the 1993-94 (Round 50) mixed-reference-period change, or across the gap from 2011-12 to 2022-23, are not automatically comparable.
3. *Using data below its representative level.* A district-representative estimate is not valid for a village; a state-representative CPHS stratum should not be read down to the district.
4. *Skipping the metadata.* Read the "Concepts and Definitions" document for weights, non-response adjustments and recall periods.

**The unifying insight:** PLFS, ASI and CPHS all draw their first-stage units (villages and urban blocks) from the Census frame, so a delayed Census means every survey works from an ageing frame.

## 4 Data and how it is classified

The usual path of an empirical paper is **concept, construct, variable, indicator, data**. (Sometimes the path runs backwards, when a rough data pattern motivates the question.)

> **Example.** Concept = energy poverty (inability to secure adequate, reliable, affordable energy). Candidate indicators: kWh consumed per person, share of household spending on energy, hours of reliable supply per day, access to clean cooking fuel. Each indicator captures a different dimension (quantity, affordability, reliability, cleanliness), so choosing an indicator is a theoretical claim, not just a data-availability decision. This process is called **operationalising** a concept.

### 4.1 Three ways to classify data

| Axis | Types | Example |
| --- | --- | --- |
| By source | **Primary:** collected by you for your question (surveys, interviews, experiments). **Secondary:** collected by someone else for another purpose (Census, NSS, CMIE, RBI, World Bank) | Your own household survey versus NSS data |
| By structure | **Cross-section:** many units, one time. **Time series:** one unit, many times. **Panel (longitudinal):** many units repeated over time. **Pooled cross-section:** different units sampled afresh each period | PLFS 2023-24 (cross-section); India's monthly CPI (time series); Prowess firms (panel); successive NSS rounds (pooled) |
| By nature | Qualitative or quantitative; discrete or continuous; structured or unstructured | Interview transcripts versus tariff in rupees per kWh; a panel dataset versus satellite images |

New sources such as night-time light, satellite land use, mobile call records and web-scraped prices are increasingly used as proxies for GDP, electrification and consumption where official surveys are thin.

## 5 Measurement quality

**Validity versus reliability.** Think of a dartboard. *Reliability* means hitting the same spot every time. *Validity* means that spot is the bullseye. You can have one without the other.

| Validity (right thing?) | Reliability (consistent?) |
| --- | --- |
| **Content:** covers the full domain of the concept | **Test-retest:** same respondent gives the same answer at two times |
| **Construct:** behaves as theory predicts relative to other constructs | **Internal consistency:** items of one scale agree with each other |
| **Criterion:** correlates with an established outside benchmark | **Inter-rater:** two coders classify the same case the same way |

### 5.1 Levels of measurement (Stevens, 1946)

| Level | What it tells you | Example | Permissible statistics |
| --- | --- | --- | --- |
| Nominal | Categories, no order | Fuel type (coal, gas, hydro, solar) | Mode, frequency, chi-square |
| Ordinal | Ordered categories, unequal gaps | Star rating 1 to 5; a Likert item | Median, rank correlation |
| Interval | Equal gaps, no true zero | Temperature in °C; calendar year | Mean, standard deviation, correlation, t-test |
| Ratio | Equal gaps and a true zero | Electricity used (kWh); tariff (rupees per kWh) | All of the above plus ratios and geometric mean |

Common mistakes: averaging an ordinal Likert item as if it were ratio data, or running OLS on a nominal outcome coded 1, 2, 3.

### 5.2 Random versus systematic measurement error

|  | Random error | Systematic error (bias) |
| --- | --- | --- |
| Meaning | Noise that averages toward zero over many observations | Error pushing estimates consistently one way |
| Effect | Lowers precision (bigger standard errors), not necessarily biased | Biases the estimate itself, however large the sample |
| Example | An enumerator occasionally mishears a stated income | Recall bias, social-desirability bias, non-response related to the outcome |

Biases to watch for in household surveys: recall bias, social-desirability bias, telescoping (placing an event in the wrong time period) and non-response bias.

## 6 Scaling techniques

Scaling assigns numbers to attitudes, perceptions and preferences that have no natural physical unit.

| Type | Idea | Output | Techniques |
| --- | --- | --- | --- |
| Comparative | Respondents judge items *relative to each other* | Ordinal, meaningful only within the comparison set | Paired comparison, rank order, constant sum, Q-sort |
| Non-comparative | Each item is rated *on its own* | Can be treated as interval-like, with care | Continuous rating, itemised rating (Likert), semantic differential |

### 6.1 The four comparative techniques

| Technique | How it works | Note |
| --- | --- | --- |
| Paired comparison | Pick one of every possible pair | Very precise, but pairs grow as n(n-1)/2, so it is unwieldy beyond about 6 items |
| Rank order | Rank all items 1st, 2nd, 3rd | Fast, but forces a strict order even between near-ties |
| Constant sum | Split a fixed budget (e.g. 100 points) across items | Shows relative intensity, not just order |
| Q-sort | Sort many statements into a forced, roughly normal distribution | Useful to survey opinion on a large set of items |

**Likert scale (Likert, 1932).** Build a pool of statements, pre-test and drop ambiguous ones, present each with a 5 or 7 point agreement scale, then sum or average the retained items. *Example item:* "India's rooftop solar subsidy scheme is easy for a household to apply for" with options from Strongly Disagree (1) to Strongly Agree (5). *Strengths:* easy to administer and analyse, intuitive, can be summed into an index. *Weaknesses:* central-tendency bias (everyone picks neutral), acquiescence bias (tendency to agree), and it is strictly ordinal, so averaging assumes equal gaps.

**Semantic differential (Osgood, Suci and Tannenbaum, 1957).** The respondent marks a position (typically 7 points) between pairs of opposite adjectives. *Example:* rate your electricity distribution company on Reliable-Unreliable, Efficient-Inefficient, Responsive-Unresponsive, Affordable-Expensive. It builds a multi-dimensional profile of an institution or brand.



## Summary

Know where to find literature and data, know what kind of data you hold, and know how to turn an abstract idea into a number you can trust.
