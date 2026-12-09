---
layout: single
title: "Citation, Reference and Bibliography"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 16
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 What Citation Is For
- 3 Citation, Reference List and Bibliography Are Not Synonyms
- 4 The Major Citation Style Families
- 5 Four Source Types in AEA Style
- 6 Reference Managers Compared
- 7 Citation Errors That Erode Trust Fastest
- Summary

## 1 Mathematical Preliminaries

No equations are used in this note. Two counting rules recur and are stated here without proof.

### 1.1 One-to-one match

Every in-text citation must correspond to exactly one entry in the reference list, and every entry must be cited at least once in the text. Used in Sections 3 and 7.

### 1.2 Ordering rules

An author–date reference list is ordered alphabetically by the first author's surname. A numbered list is ordered by first appearance in the text. Used in Section 4.

## 2 What Citation Is For

- **Giving credit** to the people whose work is used.
- **Enabling verification.** A citation tells the reader that the claim can be checked.
- **Positioning the contribution.** The reference list is a map of the conversation the author claims to join.
- **Signalling care.** Referees and examiners treat citation discipline as the fastest indicator of how careful the author was elsewhere.

## 3 Citation, Reference List and Bibliography Are Not Synonyms

| Term | Meaning | Common confusion |
| --- | --- | --- |
| In-text citation | The pointer inside the prose, for example (Besley and Burgess 2004) | Loosely called "a reference" in speech |
| Reference list | Every source cited in the text and nothing else: a one-to-one match (Section 1.1) | Padded with sources that were read but never cited |
| Bibliography | A broader reading list that may include works consulted but not directly cited | Most empirical economics papers use a reference list, even though people say "bibliography" |

The Shodhganga guidelines use "bibliography" in a generic sense.

## 4 The Major Citation Style Families

| Family | How it works | Typical use |
| --- | --- | --- |
| Author–date | APA, Chicago author–date, Harvard. In text: (Author Year). The reference list is alphabetical by surname | The economics default |
| Numbered | Vancouver, IEEE. In text: a bracketed number such as [3]. The list is ordered by first appearance, not alphabetically | Engineering and medicine |
| Notes–bibliography | Chicago notes, and in part MLA. The full citation is in a footnote or endnote the first time, and shortened afterwards | History and humanities |
| AEA (economics house style) | Author–date, explicitly built on the Chicago Manual of Style author–date system | Economics journals |

### 4.1 Features of the AEA style

- **Base system:** author–date, built on Chicago.
- **Author counts vary by journal.** For example, in the *American Economic Review* all authors are listed in the text up to a threshold (commonly four), then "et al."; in the reference list all authors are listed up to ten, and for eleven or more the first seven are listed plus "et al."
- **Footnotes, not endnotes:** explanatory asides go at the bottom of the page.
- **LaTeX users:** the AEA provides an `aea.bst` BibTeX style file that automates the format.

## 5 Four Source Types in AEA Style

| Source | In text | Reference-list entry (abridged) |
| --- | --- | --- |
| Journal article | (Besley and Burgess 2004) | Besley, Timothy, and Robin Burgess. 2004. "Can Labor Regulation Hinder Economic Performance?" *Quarterly Journal of Economics* 119 (1): 91–134. |
| Book | (Kornai 1992) | Kornai, János. 1992. *The Socialist System*. Princeton: Princeton University Press. |
| Working paper | (Chetty et al. 2014) | Chetty, Raj, et al. 2014. "Where is the Land of Opportunity?" National Bureau of Economic Research (NBER) Working Paper 19843. |
| Dataset or official statistics | (MoSPI 2023) | Ministry of Statistics and Programme Implementation (MoSPI). 2023. *Periodic Labour Force Survey 2022-23*. Government of India. |

Datasets need citation entries too. For graphs and figures, the source (or "constructed by the author from …") goes under the figure.

## 6 Reference Managers Compared

| | Zotero | Mendeley | EndNote |
| --- | --- | --- | --- |
| Cost | Free, open-source core; paid tiers only for extra cloud storage | Free; owned by Elsevier since 2013 | Paid unless the institution licenses it |
| Free cloud storage | 300 MB (paid tiers for more) | 2 GB | Depends on the institution |
| Word and Google Docs | Strong with both | Strong with Word; limited with Google Docs | Most mature Word integration; no Google Docs |
| Citation styles | 10,000+ (open CSL format) | Fewer than Zotero | Large built-in library |
| Best for | Most PhD students, by default | PDF-heavy, Word-centred workflows | Very large, long-running or collaborative libraries |

### 6.1 Setting up Zotero

1. Install the desktop app and the browser connector (one-click "save to Zotero" from JSTOR, ScienceDirect, Google Scholar or any publisher page).
2. Install the Word or Google Docs plugin: typing a few letters of an author's name builds the reference list automatically.
3. Set the output style once. Search for "American Economic Association" (or the target journal); switching styles later reformats everything instantly.
4. Use a shared group library for co-authored chapters so that everyone's citations stay in sync.

## 7 Citation Errors That Erode Trust Fastest

- **Citing a source that has not been read** ("citation laundering"): copying a citation from another paper's list without checking it. The original claim is often misrepresented by the time it has been copied twice.
- **Inconsistent style within one document:** mixing "Smith (2020)" with "[14]", or alphabetising half the list and date-ordering the rest.
- **Citing data without a source, or the wrong vintage.** "According to NSS data" with no round or year is not a citation. NSS and PLFS numbers get revised, so the specific release used must be cited.
- **Over-citing or under-citing a single source:** three citations of one paper in one paragraph look like padding; none for a claim that is clearly not the author's own looks like plagiarism.

## Summary

A citation is a promise that the reader can check the source. The reference list contains exactly the sources cited, in a one-to-one match with the in-text citations, and is distinct from a bibliography of works merely consulted. Economics uses the author–date AEA style, built on Chicago, with entries for articles, books, working papers and datasets. A reference manager such as Zotero keeps the style consistent, and the errors that damage trust most are unchecked citations, mixed styles and data cited without a release.
