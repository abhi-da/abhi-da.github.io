---
layout: single
title: "Problem Set Generator"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "VII. Practice"
toc: false
order: 91
---

This is a Python script that writes a fresh problem set each time you run it. The numbers change with the seed, and every question comes with a full worked solution that says where each step comes from. The answers are exact fractions, so there is no rounding in the working. The output is a LaTeX file and a PDF.

## Sample sets

These three were made with seeds 1, 2 and 3. Each has ten questions, two of every type, with solutions after the questions.

- [Problem set, seed 1 (PDF)]({{ '/assets/downloads/maths-problem-set-seed1.pdf' | relative_url }})
- [Problem set, seed 2 (PDF)]({{ '/assets/downloads/maths-problem-set-seed2.pdf' | relative_url }})
- [Problem set, seed 3 (PDF)]({{ '/assets/downloads/maths-problem-set-seed3.pdf' | relative_url }})

## Question types

| Type | Name in the script | What the solution shows |
|---|---|---|
| Cobb-Douglas utility with a budget | `utility` | Lagrangian, first-order conditions, eliminating the multiplier, budget check, maximum utility |
| Eigenvalues of a 2×2 matrix | `eigen` | Characteristic equation, eigenvectors, $$A=PDP^{-1}$$, stability of $$x_{t+1}=Ax_t$$ |
| Unconstrained optimum of a quadratic | `optimum` | Gradient, Cramer's rule, Hessian, leading principal minors |
| Linear difference equation | `difference` | Steady state, closed form, stability, a direct check of $$x_3$$ |
| 3×3 linear system | `gauss` | Every row operation on the augmented matrix, back-substitution, determinant |

## How to run it

The script is `scripts/problem_generator.py` in the [site repository](https://github.com/abhi-da/abhi-da.github.io). It needs Python 3 and `pdflatex`; no other packages.

```
python3 scripts/problem_generator.py --seed 4
python3 scripts/problem_generator.py --seed 9 --types utility eigen --per-type 3
python3 scripts/problem_generator.py --seed 9 --no-pdf     # LaTeX only
```

The same seed always gives the same set, so you can hand out a seed and regenerate the solutions later.
