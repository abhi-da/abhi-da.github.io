---
layout: single
title: "Research Ethics"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 15
---

Research methodology notes: design, integrity, digital technologies and governance

**Contents**

- 1 Mathematical Preliminaries
- 2 Where the Rulebook Came From
- 3 Ethics in Research Design
- 4 Research Integrity and Publication Ethics
- 5 Ethics and Justice in Digital and AI Technologies
- 6 Research Ethics Governance
- 7 Discussion Questions
- Summary

## 1 Mathematical Preliminaries

Few formulas appear in this note. Each is listed with its meaning and the sections where it is used.

### 1.1 Relative difference

$$\text{Relative gap}=\frac{a-b}{b}$$

&#8203;$$a$$ is the value for one group and $$b$$ the value for the comparison group. It expresses a difference as a fraction of the comparison value. Used in Section 3.2.

### 1.2 Benford's law

$$P(d)=\log_{10}\!\left(1+\frac1d\right),\qquad d=1,2,\dots,9$$

$$d$$ is the leading digit of a number. In many naturally occurring sets of numbers the leading digit is 1 about 30% of the time, not 11%. Used in Section 3.4.

### 1.3 Error rates of a classifier

$$\text{FPR}=\frac{FP}{FP+TN},\qquad\text{FNR}=\frac{FN}{FN+TP},\qquad\text{Accuracy}=\frac{TP+TN}{TP+TN+FP+FN}$$

A classifier flags each case as positive or negative. $$TP$$ and $$TN$$ are cases classified correctly as positive and negative. $$FP$$ is the number wrongly flagged positive and $$FN$$ the number wrongly flagged negative. FPR is the false-positive rate and FNR the false-negative rate. Used in Section 7.3.

### 1.4 Probability of at least one false alarm

$$1-(1-\alpha)^m$$

&#8203;$$\alpha$$ is the level of each test and $$m$$ the number of independent tests. Derived in the Analysis of Variance note, Section 2. Used in Section 4.3.

## 2 Where the Rulebook Came From

**The Tuskegee Syphilis Study (1932–1972).** The US Public Health Service followed the untreated progress of syphilis in about 400 Black men in Alabama without telling them their real diagnosis. Treatment was withheld even after penicillin became the standard cure in 1947, and the study ran 25 more years to keep observing. It ended when a journalist exposed it in 1972, not through an internal review.

**The Belmont Report (1979)** answered with three principles.

| Principle | Meaning |
| --- | --- |
| Respect for persons | People are autonomous and entitled to make informed, voluntary decisions about taking part. This answers deception directly |
| Beneficence | Maximise benefits and minimise harms. It requires actively weighing the balance before the study starts, not only avoiding harm |
| Justice | The burdens and benefits of research should be fairly shared; risk-bearing subjects should not be drawn from one powerless group while the benefits go elsewhere |

## 3 Ethics in Research Design

### 3.1 Where ethics sits inside methodology

- **Informed consent** is not a signature. It is real understanding of what taking part involves, that it is voluntary, and that withdrawal carries no penalty.
- **Power asymmetry.** A surveyor questioning a daily-wage worker, tenant farmer or junior clerk is not speaking to an equal, so "voluntary" needs real scrutiny.
- **Deception.** Some of the most-cited results in applied economics depend on participants not knowing they are in a study.
- **Privacy and confidentiality.** A promise of anonymity must survive small samples, identifiable villages or firms, and later data-sharing demands from journals.

### 3.2 Case: deception in a field experiment

Bertrand and Mullainathan (2004, *American Economic Review*) sent nearly 5,000 fictitious résumés to over 1,300 real job advertisements in Boston and Chicago. Names were assigned at random: distinctively White-sounding (Emily Walsh, Greg Baker) or distinctively African-American-sounding (Lakisha Washington, Jamal Jones). Callback rates were 9.65% and 6.45%. Real employers spent real time on fake applications and were never told.

| Line | Justification |
| --- | --- |
| $$9.65-6.45=3.20$$ percentage points | Absolute gap in callback rates |
| $$\dfrac{9.65-6.45}{6.45}=0.496$$ | Relative gap, equation in Section 1.1 |

The callback rate for the first group was therefore about 50% higher than for the second.

> **Definition.** Debate: "Deception without consent is acceptable in field experiments, as long as no individual is directly harmed."
>
> **For:** audit studies reveal discrimination that no survey can, because people do not admit bias; no individual employer suffered measurable harm; ethics boards routinely approve this category under minimal-risk exemptions.
>
> **Against:** consent concerns autonomy, not only harm; "no harm" is the researcher's judgement, not the participant's, which is the asymmetry that respect for persons exists to correct; if the practice is acceptable because the target is an institution, where is the line (a small employer, a sole proprietor, a landlord screening one tenant)?

### 3.3 What real consent requires

1. State the purpose, the voluntariness and the right to withdraw plainly, including mid-interview, with no penalty.
2. Translate rather than interpret. A script translated on the fly is not the same as a tested, back-translated script in the respondent's own language and register.
3. Take extra care with minors, people in distress, and respondents who depend economically or socially on someone connected to the study.
4. Say exactly what happens to the data: who sees raw responses, how they are anonymised, how long they are kept, and whether they are shared or archived. "Kept confidential" is not specific enough.

### 3.4 Case: curbstoning, when the interviewer fabricates

Curbstoning is an interviewer filling in a respondent's answers without conducting the interview (the name comes from filling in forms while sitting on a curb). Schräpler and Wagner (2003) applied Benford's law to interviewer-level data from Germany's Socio-Economic Panel, a survey of the same design family as India's NSS or PLFS.

**Derivation that the Benford probabilities form a distribution.**

| Line | Justification |
| --- | --- |
| $$P(d)=\log_{10}\dfrac{d+1}d\qquad(3.1)$$ | $$1+\frac1d=\frac{d+1}d$$ |
| $$\displaystyle\sum_{d=1}^{9}\log_{10}\frac{d+1}d=\sum_{d=1}^9\left[\log_{10}(d+1)-\log_{10}d\right]\qquad(3.2)$$ | $$\log(a/b)=\log a-\log b$$ |
| $$\displaystyle\sum_{d=1}^9P(d)=\log_{10}10-\log_{10}1\qquad(3.3)$$ | The sum in (3.2) telescopes: each term cancels the next |
| $$\displaystyle\sum_{d=1}^9P(d)=1-0=1\qquad(3.4)$$ | $$\log_{10}10=1$$ and $$\log_{10}1=0$$ |

**Numerical check.** $$P(1)=\log_{10}2=0.301$$, $$P(2)=\log_{10}1.5=0.176$$ and $$P(9)=\log_{10}(10/9)=0.046$$. Fabricated numbers typically have too many leading digits spread evenly (each about $$1/9=0.111$$) or too few 1s, which is the pattern the test detects.

The method re-identified interviews already known to be fabricated, and also caught an interviewer who had fabricated ten complete interviews that quality control had missed. The US Bureau of Labor Statistics later proposed the same digit-pattern technique for its Consumer Expenditure Interview Survey.

> **Intuition.** Real quantities such as incomes and expenditures grow by multiplication, so they spread across orders of magnitude and small leading digits are more common. People inventing numbers tend to choose digits more evenly.

> **Remark.** The problem was caught by statistical forensics after the fact, not by supervision in the field. A deviation from Benford's law is a signal for inspection, not proof of fabrication, since some genuine data (for example numbers confined to a narrow range) do not follow the law.

### 3.5 Secondary data has its own ethics

- **You inherit the limits of the original consent.** Consent to statistical reporting does not automatically license every reuse; read the actual microdata licence.
- **You inherit the data's integrity problems.** A widely cited dataset can still contain fabricated observations that nobody has checked.
- **De-identification can fail** at fine detail. A district-by-industry firm panel can reveal one firm if the cells are small, which is a live risk with firm databases such as CMIE Prowess.
- **Data use agreements are enforceable.** World Bank, DHS and most restricted microdata come with signed agreements, and breaking them is a real integrity issue.

### 3.6 Randomised controlled trials

| Tension | What the field built in response |
| --- | --- |
| **Equipoise:** randomise only when there is real uncertainty about which arm is better | **Staggered or phase-in designs.** Mexico's PROGRESA/Oportunidades randomised 320 of 506 eligible communities for immediate treatment; the rest were delayed by about two years, not denied |
| **Who is in the control group:** often the poorest and most vulnerable, the group the justice principle protects | **Pre-registration:** commit to the design and analysis before seeing outcomes (Section 4.4) |
| **Cluster designs complicate consent:** in village- or school-level randomisation individuals never personally consented to their group | **Independent ethics review:** funders such as the World Bank, J-PAL and IPA increasingly require review of the kind an ethics board gives, even where Indian law does not |

## 4 Research Integrity and Publication Ethics

### 4.1 Vocabulary

| Term | Meaning |
| --- | --- |
| Honest error | A real mistake, caught and corrected |
| Questionable research practices (QRPs) | P-hacking, HARKing (hypothesising after the results are known) and selective reporting. They are not fabrication but are flexible enough to manufacture significance |
| Fabrication, falsification, plagiarism (FFP) | Inventing data, altering results, or stealing words or ideas: the internationally recognised core definition of research misconduct |

The categories are investigated and punished differently, and mixing them up in either direction makes for a bad-faith conversation with a supervisor.

### 4.2 Cases

| Case | What happened | Lesson |
| --- | --- | --- |
| Gino and Data Colada (flagged 2021, public 2023) | Three data-forensics researchers flagged irregularities in several datasets of a highly cited behavioural scientist, including a 2012 finding that people are more honest when they sign at the top of a form. Papers were retracted; the author disputes the findings and litigation is partly unresolved | A clean finding was cited in nudge-style policy design for over a decade before anyone checked the raw data |
| LaCour and Green (*Science*, 2014; retracted 2015) | A study claimed that a 20-minute conversation could durably shift views on same-sex marriage. Two graduate students building a follow-up noticed suspiciously high test-retest reliability; the survey firm had no record of the project | Peer review did not catch fabricated survey data; replication did |
| "Worm Wars": Miguel and Kremer (2004) | A well-known Kenyan deworming trial. A reanalysis found that the code used a spillover radius of about 3–4 km, not the 6 km stated in the text. Both sides agree it was an error, not fraud; the corrected result still showed smaller spillovers | Someone re-ran the code a decade later. Share data and code, and try re-running the replication files of papers you cite |
| Hindawi and Wiley (disclosed December 2023) | Systematic compromise of peer review in many special issues; more than 8,000 articles tied to "paper mills" were to be retracted, and the brand was discontinued | The failure was of the whole system, not one researcher |

> **Definition.** Debate: "Publish or perish is the root cause of most research misconduct."
>
> **For:** prolific, highly cited authors publish constantly under career pressure that rewards clean, surprising findings; paper mills are a commercial response to pressure to publish quickly; p-hacking rarely feels like lying because careers reward significant results, not honest nulls.
>
> **Against:** thousands of researchers face the same pressure and never fabricate, so incentives explain opportunity, not the choice; blaming the system lets individuals off the hook; fields with very different incentive structures (humanities, industry research and development) still see fabrication.

### 4.3 P-hacking: manufacturing significance without lying

Brodeur, Lé, Sangnier and Zylberberg (2016) collected about 50,000 test statistics from three top economics journals. A natural distribution of test statistics tapers smoothly past the conventional significance cut-offs, but theirs showed a "two-humped camel": a pile-up just above the cut-off and a dip just below, the fingerprint of specification searching. They estimated that roughly 10% to 20% of marginally rejected tests showed signs of researchers trying several specifications and reporting the one that crossed the line.

P-hacking is arguably worse than fabrication because no single step feels dishonest: trying a few outcome variables or control sets feels like ordinary robustness checking.

| Line | Justification |
| --- | --- |
| $$P(\text{at least one}\ p<0.05\text{ among }m\text{ specifications})=1-0.95^m\qquad(4.1)$$ | Equation in Section 1.4, with a true null in every specification |
| $$m=1:\ 1-0.95=0.05$$ | Limiting case: one test gives the nominal 5% |
| $$m=10:\ 1-0.95^{10}=0.401$$ | Ten tries give about a 40% chance of a spurious significant result |
| $$m=20:\ 1-0.95^{20}=0.642$$ | Twenty tries give about a 64% chance |

> **Remark.** Specifications that use the same data are positively correlated, so (4.1) overstates the probability somewhat. It shows the direction and rough size of the problem. Reporting only the specification that crosses the line hides how many were tried.

### 4.4 The field's response: pre-registration

- **What it requires.** Before collecting or examining outcome data, publicly record the hypotheses, outcomes and planned analysis. Exploration is still allowed, but what was planned and what was discovered afterwards must be labelled.
- **Why it helps.** It makes HARKing visible, because a reader can compare the registered plan with the published paper. A registered protocol would have exposed the 6 km against 4 km discrepancy immediately.
- **AEA RCT Registry.** Founded in 2013 by J-PAL and the American Economic Association for field experiments, it held over 7,400 trials from about 7,700 researchers by early 2024, with close to 1,000 new registrations a year. Many top journals and funders now expect a registry entry for any randomised trial.

### 4.5 Authorship and peer-review ethics

- **Authorship means accountability, not only contribution.** Under ICMJE and COPE standards an author must be able to take responsibility for the accuracy and integrity of the whole work. This is why an AI tool can never be an author.
- **Honorary authorship** (adding a senior name that did not contribute) and **ghost authorship** (omitting someone who did) violate the same standard in opposite directions.
- **Salami slicing and duplicate publication.** Splitting one coherent study into minimum publishable units, or publishing the same result twice without disclosure.

## 5 Ethics and Justice in Digital and AI Technologies

**Facebook's emotional-contagion experiment (PNAS, 2014).** For one week in January 2012 the News Feed of roughly 155,000 users per condition was altered to show fewer positive or fewer negative posts, to test whether emotions spread through a network. No user was told; Facebook's position was that its Terms of Service covered it. PNAS issued an Editorial Expression of Concern rather than a retraction.

**Cambridge Analytica (exposed March 2018).** A personality-quiz app collected data from about 270,000 installers and, through then-default permissions, from their friends: up to 87 million users by Facebook's own estimate. The data was repurposed for political micro-targeting.

**ProPublica's COMPAS investigation (2016).** A US risk-scoring algorithm used in bail and sentencing decisions, structurally like a credit-scoring or welfare-eligibility model.

| Group | Share of non-reoffenders wrongly flagged high-risk (FPR) | Share of reoffenders wrongly flagged low-risk (FNR) |
| --- | --- | --- |
| Black defendants | 45% | 28% |
| White defendants | 23% | 48% |

Overall accuracy was nearly identical for the two groups (about 62–63%). The harm lay entirely in how the errors were distributed, and the developer used a different statistical definition of "fair".

### 5.1 AI tools and your own work

- AI tools cannot be authors, because they cannot be responsible for accuracy, integrity and originality.
- Disclosure is a formal requirement. ICMJE and COPE require authors to disclose AI use at submission and to describe how it was used, typically in the methods section or cover letter.
- Non-disclosure may be treated as misconduct in some circumstances.
- In India, undisclosed AI-generated text may already be treated as plagiarism under the UGC framework, although there is no separate nationally notified percentage threshold for AI text.

### 5.2 India's Digital Personal Data Protection Act (DPDPA), 2023

- **Status.** The Act received presidential assent on 11 August 2023, and implementing Rules were notified in November 2025. It is current, binding law.
- **A researcher is probably a data fiduciary:** anyone who decides the purpose and means of processing personal data, including a lone PhD student sending an online form or running a household survey.
- **Requirements:** clear, specific consent, and respect for the rights of data principals: access, correction, erasure and withdrawal of consent at any time.
- **Practical meaning.** Consent language, the data-retention plan and the ability to delete a respondent's data on request are legal obligations, not only good practice.

> **Definition.** Debate: "A researcher should need ethics clearance before sending even a single online form."
>
> **For:** Facebook and Cambridge Analytica show how quickly "just collecting data" becomes harm at scale; DPDPA already treats the researcher as a data fiduciary regardless of scale; a lightweight process could simply mean someone else checks the form once.
>
> **Against:** most student forms are low-risk, and clearance for everything risks box-ticking; over-bureaucratising pushes people towards informal, unreviewed collection; scale matters, since a 155,000-user experiment and a 40-respondent thesis survey are different risk categories.

## 6 Research Ethics Governance

### 6.1 Who reviews research in India

- **Institutional Ethics Committees and review boards.** India has no single universal mandate for social-science review as the US does, but funders increasingly require it regardless.
- **ICMR's 2017 National Ethical Guidelines.** Written mainly for biomedical and health research, but the published commentary explicitly extends to social and behavioural research with human participants.
- **Funder and co-author institution requirements.** The World Bank, J-PAL, IPA and a foreign co-author's university will typically need their own clearance.
- **Publication-stage governance.** The UGC 2018 plagiarism regulation, ICMJE and COPE act after data collection.

### 6.2 One map, four stages

| Stage | What is at stake | Who or what governs it |
| --- | --- | --- |
| Design | Consent, deception, vulnerable participants, RCT equipoise | Ethics committee where required; ICMR 2017 guidelines; funder ethics boards |
| Data collection | Consent in practice, data privacy, de-identification, curbstoning risk | DPDPA 2023; the researcher's consent protocol, data management plan and field supervision |
| Analysis | P-hacking, HARKing, selective reporting, undetected coding errors | Pre-registration; AEA RCT Registry; the researcher's pre-analysis plan and replication checks |
| Writing and submission | Plagiarism, AI disclosure, authorship, data and code availability | UGC (2018); ICMJE; COPE; journal data and AI policies |

### 6.3 A practical checklist

1. Write a real **consent script** in the language that will actually be used: purpose, voluntariness, withdrawal rights and what happens to the data.
2. Write a **data management plan** before collecting anything: who sees raw data, how it is anonymised, how long it is kept, and how a respondent could ask for deletion.
3. **Register a pre-analysis plan** for any randomised trial or field experiment, on the AEA RCT Registry, before looking at outcome data.
4. Find out **specifically who needs to clear the project**: the supervisor, the funder, any co-author's institution. Do not assume "nobody" just because Indian law has no blanket requirement.

## 7 Discussion Questions

The questions below have no single correct answer. Each solution sets out points on which an argument can be built.

### 7.1 Deception in a field experiment

> **Question.** Is deceiving thousands of real employers, with no debrief, an acceptable price for evidence this clean (Bertrand and Mullainathan, Section 3.2)?

**Solution.** Weigh the benefit (credible evidence of discrimination that surveys cannot reveal) against the cost (no consent, no debrief, employers' time used as data). Check which Belmont principle each side leans on: beneficence for the study, respect for persons against it (Section 2). A middle position is to allow such a study only with ethics-board approval, minimal burden on each employer, and no individual employer identifiable in the results.

> **Intuition.** The disagreement is about which principle takes priority when two of them conflict, not about the facts.

### 7.2 Whose consent counts

> **Question.** In a rural household energy survey the protocol requires the adult woman who manages fuel and electricity decisions. In several homes the husband answers for her or tells her what to say. The enumerator has a quota and a bus to catch. A signed household consent form is held, but it is unclear whose decision it reflects. What should be done?

**Solution.** Consent must come from the person actually interviewed (Section 3.3). Try to interview the intended respondent privately, return at another time, or record the household as a non-response rather than accept the husband's answers as hers. The enumerator's quota should never outrank consent, so supervisors should avoid rewarding quota-filling over valid interviews. Document what happened.

> **Intuition.** A signature shows that someone agreed; it does not show that the right person did.

### 7.3 Checking secondary data for curbstoning

> **Question.** If a cleaned microdata file were downloaded tomorrow, what would be checked to be confident that none of it was curbstoned?

**Solution.** Read the survey documentation on quality control and back-checks. Look at interviewer identifiers if they are provided. Run digit-pattern (Benford-type) tests (Section 3.4) and look for duplicated or implausibly regular answers. Compare totals with published aggregates and with other surveys. If none of this can be checked, state that as a limitation.

> **Intuition.** Fabrication leaves statistical fingerprints that fieldwork supervision may miss.

### 7.4 Contested findings in the literature

> **Question.** What should a responsible researcher do with the literature affected by the Gino case (Section 4.2)?

**Solution.** Do not cite the contested findings as settled. Check the retraction and correction status of each paper, prefer independent replications, and if the findings must be mentioned, flag them as disputed. Because the author disputes the findings and litigation is unresolved, state no more than is established.

> **Intuition.** Citing a result transfers some of its credibility to the citing paper, so the status of the original matters.

### 7.5 What peer review checks

> **Question.** What does the LaCour case say about what peer review checks?

**Solution.** Peer review checks plausibility, argument and method as described. It generally does not re-examine raw data or confirm that the survey firm exists. Replication and attempts to extend a result exposed the fabrication.

> **Intuition.** Review judges what is presented, not what is hidden behind it.

### 7.6 Re-running replication files

> **Question.** What is gained by re-running the replication files of a paper that is cited?

**Solution.** Running the files from start to finish checks that the paper's text, code and data agree. The "Worm Wars" error (6 km stated, 3–4 km coded) was found only in this way. Make it a habit for important papers, and release one's own code and data.

> **Intuition.** A result that cannot be reproduced from its own files cannot be trusted by anyone else.

### 7.7 Publish or perish

> **Question.** What does "publish or perish" mean, including in economics and policy research?

**Solution.** Careers (jobs, promotion, funding) depend on a steady stream of publications, which rewards surprising, significant results and speed. This creates incentives for p-hacking and selective reporting, and a market for paper mills. The debate in Section 4.2 notes that incentives create opportunity, but individuals still choose.

> **Intuition.** Incentives change what is easy and rewarded; they do not remove personal responsibility.

### 7.8 Experiments by commercial applications

> **Question.** What stops a ride-hailing or fintech application running Facebook-style experiments on its users?

**Solution.** Little, apart from outside rules: ethics review for academic collaborations, journal and funder requirements, consent standards and law. In India the DPDPA 2023 requires clear, specific consent for processing personal data (Section 5.2). Terms of Service alone are a weak substitute for informed consent.

> **Intuition.** Agreement to terms of service is not the same as understanding what is done with one's behaviour.

### 7.9 Research or exploitation

> **Question.** Where does secondary-use ethics draw the line between research and exploitation (Cambridge Analytica, Section 5)?

**Solution.** A common test is purpose limitation: data used for a purpose that participants did not agree to, and especially for political targeting, lies outside the original consent. Ask what people were told, whether they could withdraw, whether others (such as friends) were included without their knowledge, and whether the use harms them.

> **Intuition.** Consent attaches to a purpose, so a change of purpose needs a new consent.

### 7.10 Unequal errors in a prediction model

> **Question.** In a prediction model one builds, whose errors fall unevenly, and would one know?

**Solution.** Compute false-positive and false-negative rates (Section 1.3) separately for each group, for example by gender, caste, region or income, not only overall accuracy. COMPAS had nearly equal overall accuracy but very different error rates by race (Section 5). Decide in advance which error is costlier for a subsidy or loan decision, and who bears it.

> **Intuition.** Accuracy is an average, and an average can hide a large difference between groups.

## Summary

Research ethics grew from the Tuskegee study and the Belmont principles of respect for persons, beneficence and justice. These principles bear on design choices such as consent, deception, secondary data and the control group of a trial; on analysis choices, where testing $$m$$ specifications raises the chance of a spurious significant result to $$1-0.95^m$$; and on publication and technology choices, including authorship, disclosure of AI use and the obligations that India's DPDPA 2023 places on anyone collecting personal data. Forensic tools such as Benford's law, $$P(d)=\log_{10}(1+1/d)$$, and group-specific false-positive and false-negative rates detect problems that supervision and overall accuracy can hide.
