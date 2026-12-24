---
layout: single
title: "Appendix B. Interactive Figures"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "Appendices"
toc: false
order: 81
scripts:
  - /assets/js/maths-widgets.js
---

Four small figures to play with while reading the notes. Move the sliders and read the numbers under each figure. Nothing here replaces the proofs; the aim is to see what a result says before you prove it.

## 1. Constrained maximisation (Lagrangian)

A consumer with utility $$u=x^a y^{1-a}$$ chooses a bundle on the budget line. At the optimum the indifference curve just touches the budget line, so their slopes are equal. That equality is the first-order condition of the Lagrangian. Click on the budget line to pick some other bundle and see how much utility you lose.

<div class="widget" data-widget="utility"></div>

## 2. Concavity and the chord

A function is concave if the chord between two points of its graph never lies above the graph. Take $$f(x)=x^a$$ and see what happens to this inequality as $$a$$ moves through $$1$$.

<div class="widget" data-widget="concavity"></div>

## 3. Fixed point and cobweb

The Solow law of motion $$k_{t+1}=sk_t^{\alpha}+(1-\delta)k_t$$ is a map from the line to itself. A steady state is a fixed point of the map, and it is stable when the slope of the map there is smaller than one in modulus. The staircase shows the sequence $$k_0,k_1,k_2,\dots$$

<div class="widget" data-widget="cobweb"></div>

## 4. Linear systems in the plane

For $$\dot x=Ax$$ the eigenvalues of $$A$$ decide the shape of the phase portrait: real eigenvalues of the same sign give a node, opposite signs give a saddle, and complex eigenvalues give a spiral (or a centre if the real part is zero).

<div class="widget" data-widget="linear"></div>
