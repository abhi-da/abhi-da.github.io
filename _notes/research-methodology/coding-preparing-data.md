---
layout: single
title: "Coding and Preparing Data"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 6
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 Data coding
- 3 Data preparation
- Summary

## 1 Mathematical Preliminaries

No equations are used in this note. It describes how responses are turned into numbers or labelled themes, and how a dataset is cleaned before analysis.



## 2 Data coding

Data coding is turning raw data into a structured form by giving concise labels or numbers to pieces of information, so they can be sorted, analysed and interpreted.

- *Quantitative research:* a mechanical process. Responses become numbers (for example Male = 1, Female = 2) so software can calculate.
- *Qualitative research:* an interpretive process. Segments of text get short labels (for example a paragraph labelled "Workplace Stress") to find patterns and themes.

### 2.1 Coding in quantitative studies: four steps

1. Develop a codebook.
2. Pre-test the codebook.
3. Code the data.
4. Verify the coded data.

**Step 1: the codebook.** A codebook is the set of rules for converting questionnaire answers into numbers. It is a table with five columns:

| Column | What it holds |
| --- | --- |
| Variable name | Short header for the spreadsheet, with no spaces |
| Question reference | The question number on the form |
| Variable label | A human-readable description |
| Data type or measurement scale | Nominal, ordinal, interval or ratio; numeric or text |
| Value codes and labels | Which number means what, including missing-data codes |

> **Example rows.** 

| Variable name | Question | Label | Scale | Codes |
| --- | --- | --- | --- | --- |
| AGE | Q1(a) | Age bracket | Ordinal | 1 = 20-24, 2 = 25-29, 3 = 30-34, 4 = 35-39, 5 = 40-44, 6 = 45-49, 9 = No response |
| MARITAL | Q1(c) | Current marital status | Nominal | 1 = Married, 2 = De facto, 3 = Separated, 4 = Divorced, 5 = Never married, 9 = No response |
| satisfaction\_score | Q2 | Overall satisfaction | Ordinal (Likert) | 1 = Extremely dissatisfied ... 5 = Extremely satisfied, 9 = No response |
| monthly\_income | Q4 | Gross household income (INR) | Ratio | Actual values; -99 = prefer not to answer |

Using a negative number such as -99 for missing income stops software from accidentally averaging it as real income.

### 2.2 How different question types are coded

| Question type | How to code |
| --- | --- |
| Closed, pick one (gender) | One column, one code per option, plus a no-response code |
| Multiple response ("select all that apply") | One separate column per option, coded 1 = Yes, 0 = No (for example media\_pref\_print, media\_pref\_digital, media\_pref\_tv) |
| Continuous (income) | Enter the actual number; still define missing codes |
| Open-ended | Content analysis: take a random sample of forms, list answers on a sheet until no new answers appear (saturation), group similar meanings into named categories, and give **each category its own column** coded 1 = mentioned, 0 = not mentioned |

### 2.3 Three rules for open-ended categories

1. **Mutually exclusive:** no response fits more than one category.
2. **Exhaustive:** categories cover almost every response.
3. **Minimise "Other":** it is a waste basket; if it holds more than 5% of responses, or more than any regular category, the classification is poor.

**Standard non-response codes.** Use the same numbers across the whole survey (for example 8 = not applicable, 9 = no response), which speeds coding and memory.

**Steps 2 to 4.** *Pre-test* the codebook on 5 to 10 questionnaires to confirm every possible answer has a clear code. *Code* by typing into SPSS, R or Excel, or export automatically from online platforms. *Verify* by running frequency tables to catch impossible values (for example a 6 on a 1 to 5 scale).

### 2.4 Coding in qualitative studies: four steps

| Step | What you do |
| --- | --- |
| 1. Identify main themes | Read responses or field notes for core meaning; choose wording that captures the participants' language |
| 2. Assign codes | Give each theme a code; build the code list from a few random responses until no new themes emerge (saturation) |
| 3. Classify responses | Go through all transcripts and tag text under the themes, manually or with software such as NVivo or XSight |
| 4. Integrate into the report | Weave in verbatim quotes for the participants' voice, or give theme frequencies alongside sample quotes |

> **Example (working from home).** Respondent A: "My internet keeps dropping out during meetings... I don't have a proper desk, so my back hurts." Respondent B: "The Wi-Fi in my apartment is terrible... the kitchen table is a terrible workspace for my posture." Themes: (1) technical and connectivity issues, coded TECH\_FAIL; (2) inadequate ergonomics and physical discomfort, coded BAD\_ERGO. Each phrase is tagged with one code. In the report, Option A quotes the participants directly; Option B states that connectivity issues occurred in 85% of interviews (TECH\_FAIL) and then gives a quote.

## 3 Data preparation

Preparation bridges collection and analysis: once data are collected and coded, you clean, transform and structure them. There are six steps.

| Step | Goal | What to do | Example |
| --- | --- | --- | --- |
| 1. Structural and type alignment | Software reads entries correctly | Convert numeric text to numbers; make dates real date objects in one format (YYYY-MM-DD) and one time zone; unify text case | "Mumbai" and "mumbai" must not count as two cities |
| 2. Strip irrelevant data | Isolate what you need | Drop columns with no analytical value (tracking IDs, metadata); remove out-of-scope rows | Remove decades-old records if analysing current annual performance |
| 3. De-duplication | Avoid skewed averages | Delete exact duplicate rows; for partial duplicates (same ID, slightly different data) keep the most accurate or updated record | Two orders with the same order number but different amounts |
| 4. Missing values | Handle blanks | *Listwise deletion* (drop rows, only if blanks are rare and random); *imputation* (fill with mean or median); *placeholder flagging* ("Unknown" when absence itself is meaningful) | Replace a missing age with the column median |
| 5. Outlier audit | Remove distortion | Sort or plot to find impossible values; delete or fix typing errors; keep genuine extremes but isolate them in a separate subset | A delivery time of 500 days is an error; one very large genuine transaction goes to a subset |
| 6. Validation | Final quality check | Verify row and column counts; run cross-field logic checks | Discount price must never exceed retail price |



## Summary

Turn raw answers into numbers or labelled themes (coding), then clean the dataset so analysis is reliable (preparation).
