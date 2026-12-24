---
layout: single
title: "Chapter 5. Continuity, Compactness and Fixed Points"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "II. Real analysis"
toc: true
order: 7
---

Almost every existence theorem in economics rests on three ideas from this chapter. A continuous function on a compact set attains its maximum (so an optimum exists). A continuous function on an interval takes every value between two values (so a market-clearing price exists). A contraction on a complete space has exactly one fixed point (so a Bellman equation has exactly one solution). We prove each of them, from the definitions, on the real line first and then in a general metric space.

**Books.** Rudin, *Principles of Mathematical Analysis*, Chapters 2 and 4; Abbott, *Understanding Analysis*, Chapters 3–4; Munkres, *Topology*, Chapters 2–3; Sundaram, *A First Course in Optimization Theory*, Chapter 3; Stokey, Lucas and Prescott, *Recursive Methods in Economic Dynamics*, Chapter 3.

*Prerequisites: Chapter 3 (metric spaces, open and closed sets) and Chapter 4 (sequences, Cauchy sequences, Bolzano–Weierstrass).*

---

## 1. Continuity

Let $$(X, d_X)$$ and $$(Y, d_Y)$$ be metric spaces and $$f : X \to Y$$. (For most of the chapter, $$X \subseteq \mathbb{R}^n$$ with the Euclidean distance and $$Y = \mathbb{R}^m$$.)

> **Definition 1 ($$\varepsilon$$–$$\delta$$ continuity).** $$f$$ is **continuous at** $$a \in X$$ if for every $$\varepsilon > 0$$ there is a $$\delta > 0$$ such that $$d_X(x, a) < \delta$$ implies $$d_Y(f(x), f(a)) < \varepsilon$$. $$f$$ is **continuous** if it is continuous at every point of $$X$$.

As in the definition of a limit, the order of the quantifiers matters: $$\delta$$ may depend on $$\varepsilon$$ and also on the point $$a$$. When it can be chosen without reference to $$a$$ we have uniform continuity (Section 4).

> **Theorem 1 (three equivalent definitions).** For $$f : X \to Y$$ and $$a \in X$$ the following are equivalent.
>
> (i) $$f$$ is continuous at $$a$$ in the sense of Definition 1.
>
> (ii) (**Sequences**) For every sequence $$x_n \to a$$ in $$X$$ we have $$f(x_n) \to f(a)$$.
>
> And $$f$$ is continuous on all of $$X$$ if and only if (iii) (**Open sets**) $$f^{-1}(V)$$ is open in $$X$$ for every open $$V \subseteq Y$$.
>
> *Proof.* (i) $$\Rightarrow$$ (ii). Let $$x_n \to a$$ and $$\varepsilon > 0$$. Take $$\delta$$ from (i) and then $$N$$ with $$d_X(x_n, a) < \delta$$ for $$n \ge N$$. Then $$d_Y(f(x_n), f(a)) < \varepsilon$$ for $$n \ge N$$.
>
> (ii) $$\Rightarrow$$ (i). Suppose (i) fails: there is $$\varepsilon > 0$$ such that for every $$\delta = 1/n$$ there is $$x_n$$ with $$d_X(x_n, a) < 1/n$$ but $$d_Y(f(x_n), f(a)) \ge \varepsilon$$. Then $$x_n \to a$$ while $$f(x_n) \not\to f(a)$$, so (ii) fails.
>
> (i, at every point) $$\Rightarrow$$ (iii). Let $$V$$ be open and $$a \in f^{-1}(V)$$. Since $$f(a) \in V$$ and $$V$$ is open there is $$\varepsilon$$ with $$B(f(a), \varepsilon) \subseteq V$$. Take $$\delta$$ from (i); then $$B(a, \delta) \subseteq f^{-1}(V)$$. So $$f^{-1}(V)$$ is open.
>
> (iii) $$\Rightarrow$$ (i, at every point). Given $$a$$ and $$\varepsilon$$, the ball $$V = B(f(a), \varepsilon)$$ is open, so $$f^{-1}(V)$$ is open and contains $$a$$; hence it contains some ball $$B(a, \delta)$$, which is the required $$\delta$$. $$\blacksquare$$

The open-set formulation is the one that generalises: it is the **definition** of continuity in a topological space, and it makes proofs about composites and preimages short. Taking complements, $$f$$ is continuous iff the preimage of every closed set is closed.

> **Theorem 2 (algebra of continuous functions).** Sums, products and (where the denominator is nonzero) quotients of continuous real functions are continuous. A composite of continuous functions is continuous. A vector-valued function $$f = (f_1, \dots, f_m)$$ is continuous iff each coordinate $$f_i$$ is continuous.
>
> *Proof.* The first part follows from Theorem 1(ii) and the algebra of limits (Chapter 4, Theorem 2). For the composite, $$(g \circ f)^{-1}(W) = f^{-1}(g^{-1}(W))$$ is open when $$W$$ is open. The coordinate statement follows from the inequality $$\lvert y_i \rvert \le \lVert y \rVert \le \sum_i \lvert y_i \rvert$$. $$\blacksquare$$

Consequently polynomials, rational functions, $$\exp$$, $$\ln$$ on $$(0,\infty)$$, and all functions built from them are continuous on their domains. The norm $$x \mapsto \lVert x \rVert$$ and the distance $$x \mapsto d(x, A)$$ to a set $$A$$ are continuous (both are 1-Lipschitz by the triangle inequality).

> **Example 1 (discontinuities).** (a) $$f(x) = 1$$ for $$x \ge 0$$, $$f(x) = 0$$ for $$x < 0$$ is discontinuous at $$0$$: take $$x_n = -1/n \to 0$$ and $$f(x_n) = 0 \not\to 1$$. (b) Dirichlet's function ($$1$$ on $$\mathbb{Q}$$, $$0$$ off $$\mathbb{Q}$$) is continuous nowhere. (c) $$f(x) = x \sin(1/x)$$ with $$f(0) = 0$$ is continuous at $$0$$ since $$\lvert f(x) \rvert \le \lvert x \rvert$$. (d) A demand function with a kink is continuous; one with a jump (a fixed fee) is not.

---

## 2. Compactness

> **Definition 2.** A set $$K \subseteq X$$ is **compact** if every open cover has a finite subcover: whenever $$K \subseteq \bigcup_{\alpha} U_\alpha$$ with each $$U_\alpha$$ open, finitely many of the $$U_\alpha$$ already cover $$K$$. A set is **bounded** if it lies in some ball; it is **sequentially compact** if every sequence in $$K$$ has a subsequence converging to a point of $$K$$.

The definition looks abstract, but it is exactly the property that makes "local" facts become "global" facts: finitely many neighbourhoods are enough to control the whole set.

> **Theorem 3 (Heine–Borel).** A subset of $$\mathbb{R}^n$$ is compact if and only if it is closed and bounded.

*Proof sketch.* ($$\Rightarrow$$) If $$K$$ is compact, the open balls $$B(0, k)$$, $$k \in \mathbb{N}$$, cover $$K$$, so finitely many do: $$K$$ is bounded. If $$p \notin K$$, the open sets $$U_k = \{x : d(x, p) > 1/k\}$$ cover $$K$$; a finite subcover gives $$B(p, 1/k) \cap K = \emptyset$$, so the complement of $$K$$ is open and $$K$$ is closed. ($$\Leftarrow$$) A closed bounded set sits inside a closed box $$[-M, M]^n$$. The box is compact: if an open cover had no finite subcover, bisect the box repeatedly, always keeping a piece that has no finite subcover; the nested boxes shrink to one point $$p$$, which lies in some cover element $$U$$, and $$U$$ contains all small enough boxes of the nested sequence, a contradiction. A closed subset of a compact set is compact. $$\blacksquare$$

> **Theorem 4 (sequential compactness).** In a metric space, $$K$$ is compact iff it is sequentially compact. In $$\mathbb{R}^n$$, both are equivalent to "closed and bounded".

For $$\mathbb{R}^n$$ the sequential statement is Bolzano–Weierstrass (Chapter 4, Theorem 6, applied coordinatewise) together with closedness for the limit to stay in the set. The equivalence is false in general topological spaces, but it holds for every metric space, which is all we need.

**Warning (infinite dimensions).** In an infinite-dimensional space "closed and bounded" is not enough: the closed unit ball of $$\ell^2$$ contains the sequence $$e_1, e_2, \dots$$ of unit vectors with $$\lVert e_i - e_j \rVert = \sqrt{2}$$ for $$i \ne j$$, which has no convergent subsequence. This is why optimisation over sequence spaces or function spaces needs extra assumptions (weak topologies, equicontinuity).

> **Example 2 (compact and not compact).** In $$\mathbb{R}$$: $$[0,1]$$ is compact; $$(0,1]$$ is bounded but not closed, so not compact (the cover $$\{(1/n, 2)\}$$ has no finite subcover); $$[0, \infty)$$ is closed but not bounded. The budget set $$\{x \in \mathbb{R}^n_+ : p \cdot x \le m\}$$ is compact when $$p \gg 0$$ and $$m \ge 0$$; it is not compact if some price is zero, because the set is then unbounded. The unit simplex $$\Delta^{n-1}$$ is compact.

> **Theorem 5 (continuous images of compact sets are compact).** If $$K$$ is compact and $$f : K \to Y$$ is continuous then $$f(K)$$ is compact.
>
> *Proof.* Let $$\{V_\alpha\}$$ be an open cover of $$f(K)$$. Then $$\{f^{-1}(V_\alpha)\}$$ is an open cover of $$K$$ (Theorem 1). Choose a finite subcover $$f^{-1}(V_{\alpha_1}), \dots, f^{-1}(V_{\alpha_k})$$. Then $$V_{\alpha_1}, \dots, V_{\alpha_k}$$ cover $$f(K)$$. $$\blacksquare$$

---

## 3. The Weierstrass extreme value theorem

> **Theorem 6 (Weierstrass).** Let $$K \subseteq \mathbb{R}^n$$ be nonempty and compact and $$f : K \to \mathbb{R}$$ continuous. Then $$f$$ attains a maximum and a minimum on $$K$$: there are $$x_*, x^* \in K$$ with $$f(x_*) \le f(x) \le f(x^*)$$ for all $$x \in K$$.
>
> *Proof.* By Theorem 5, $$f(K)$$ is a compact subset of $$\mathbb{R}$$, hence closed and bounded. A nonempty bounded set has a supremum $$M$$. Since $$f(K)$$ is closed and $$M$$ is a limit of points of $$f(K)$$ (for each $$n$$ some point lies within $$1/n$$ of $$M$$), $$M \in f(K)$$, so $$M = f(x^*)$$ for some $$x^* \in K$$. The minimum is the same argument for $$-f$$. $$\blacksquare$$

*Direct proof by sequences.* Let $$M = \sup_K f$$ (possibly $$+\infty$$ a priori) and choose $$x_n \in K$$ with $$f(x_n) \to M$$. By sequential compactness a subsequence $$x_{n_k} \to x^* \in K$$. By continuity $$f(x_{n_k}) \to f(x^*)$$, so $$f(x^*) = M$$; in particular $$M$$ is finite.

**Each hypothesis is needed.** (a) *Not closed:* $$f(x) = x$$ on $$(0,1)$$ has no maximum. (b) *Not bounded:* $$f(x) = x$$ on $$[0, \infty)$$ has no maximum. (c) *Not continuous:* $$f(x) = x$$ on $$[0,1)$$ and $$f(1) = 0$$ on $$[0,1]$$ has no maximum.

> **Example 3 (existence of a consumer optimum).** Let $$u : \mathbb{R}^n_+ \to \mathbb{R}$$ be continuous, prices $$p \gg 0$$, income $$m > 0$$. The budget set $$B(p, m)$$ is nonempty (it contains $$0$$), closed (it is defined by weak inequalities of continuous functions) and bounded (each $$x_i \le m / p_i$$), so compact. By Theorem 6 the problem $$\max_{x \in B(p, m)} u(x)$$ has a solution. We have shown existence without computing anything. Uniqueness needs strict quasi-concavity of $$u$$ (Chapter on convexity).
>
> **Example 4 (no solution when a price is zero).** If $$p_1 = 0$$ and $$u$$ is strictly increasing in $$x_1$$, the budget set is unbounded in the $$x_1$$ direction and no maximum exists: the consumer wants an infinite amount of the free good.

---

## 4. Uniform continuity

> **Definition 3.** $$f : X \to Y$$ is **uniformly continuous** if for every $$\varepsilon > 0$$ there is $$\delta > 0$$ such that for **all** $$x, y \in X$$, $$d(x, y) < \delta \Rightarrow d(f(x), f(y)) < \varepsilon$$.

Here $$\delta$$ depends only on $$\varepsilon$$, not on where we are. The function $$f(x) = 1/x$$ is continuous on $$(0, 1)$$ but not uniformly: near $$0$$ ever smaller changes of $$x$$ produce large changes of $$f$$. Similarly $$f(x) = x^2$$ on $$\mathbb{R}$$ is not uniformly continuous.

> **Theorem 7 (Heine–Cantor).** A continuous function on a compact metric space is uniformly continuous.
>
> *Proof.* Suppose not. There is $$\varepsilon > 0$$ and sequences $$x_n, y_n$$ with $$d(x_n, y_n) < 1/n$$ and $$d(f(x_n), f(y_n)) \ge \varepsilon$$. By sequential compactness choose a subsequence $$x_{n_k} \to z \in K$$. Then $$y_{n_k} \to z$$ as well, because $$d(y_{n_k}, z) \le 1/n_k + d(x_{n_k}, z)$$. By continuity at $$z$$ both $$f(x_{n_k})$$ and $$f(y_{n_k})$$ tend to $$f(z)$$, so their distance tends to $$0$$, contradicting $$\ge \varepsilon$$. $$\blacksquare$$

A **Lipschitz** function, with $$d(f(x), f(y)) \le L\, d(x, y)$$, is uniformly continuous (take $$\delta = \varepsilon / L$$). Contractions (Section 6) are the case $$L < 1$$.

---

## 5. Connectedness and the intermediate value theorem

> **Definition 4.** A metric space $$X$$ is **connected** if it cannot be written as a union of two disjoint nonempty open sets. A subset $$A \subseteq X$$ is connected if it is connected in the subspace metric.

> **Theorem 8.** A subset of $$\mathbb{R}$$ is connected if and only if it is an interval.
>
> *Proof.* Suppose $$A \subseteq \mathbb{R}$$ is not an interval: there are $$a < c < b$$ with $$a, b \in A$$ and $$c \notin A$$. Then $$A \cap (-\infty, c)$$ and $$A \cap (c, \infty)$$ are disjoint, nonempty, open in $$A$$, and cover $$A$$: so $$A$$ is not connected. Conversely suppose $$I$$ is an interval and $$I = U \cup V$$ with $$U, V$$ disjoint, nonempty and open in $$I$$. Pick $$a \in U$$ and $$b \in V$$ with $$a < b$$ (swap the names if necessary); then $$[a, b] \subseteq I$$. Let $$s = \sup (U \cap [a, b])$$, so $$s \in [a,b] \subseteq I$$. If $$s \in U$$, then $$s \ne b$$ (as $$b \in V$$), and since $$U$$ is open in $$I$$ it contains points of $$[a,b]$$ larger than $$s$$, contradicting the definition of $$s$$. If $$s \in V$$, then since $$V$$ is open in $$I$$ some interval $$(s - \eta, s]$$ lies in $$V$$, so it contains no point of $$U$$; but $$s$$ is the supremum of $$U \cap [a,b]$$, so $$U$$ has points in $$(s - \eta, s]$$, a contradiction. Either way we reach a contradiction, so $$I$$ is connected. $$\blacksquare$$

> **Theorem 9 (continuous images of connected sets are connected).** If $$A$$ is connected and $$f$$ is continuous on $$A$$, then $$f(A)$$ is connected.
>
> *Proof.* If $$f(A) = U \cup V$$ is a separation, then $$A = f^{-1}(U) \cup f^{-1}(V)$$ is a separation of $$A$$ into disjoint nonempty open sets. $$\blacksquare$$

> **Corollary 10 (Intermediate Value Theorem).** If $$f : [a, b] \to \mathbb{R}$$ is continuous and $$y$$ lies between $$f(a)$$ and $$f(b)$$, then $$f(c) = y$$ for some $$c \in [a, b]$$.
>
> *Proof.* $$[a,b]$$ is connected (Theorem 8), so $$f([a,b])$$ is connected, hence an interval containing $$f(a)$$ and $$f(b)$$, hence containing $$y$$. $$\blacksquare$$

> **Example 5 (existence of a market-clearing price).** Let $$z : [p_L, p_H] \to \mathbb{R}$$ be a continuous excess demand function for one good with $$z(p_L) > 0$$ (shortage at the low price) and $$z(p_H) < 0$$ (surplus at the high price). By the Intermediate Value Theorem there is $$p^*$$ with $$z(p^*) = 0$$. Continuity is essential: with a jump in demand there may be no price at which the market clears exactly. With many goods the same idea needs Brouwer's fixed point theorem (Section 7).
>
> **Example 6 (a fixed point of a map of an interval).** If $$g : [0,1] \to [0,1]$$ is continuous then $$h(x) = g(x) - x$$ satisfies $$h(0) \ge 0 \ge h(1)$$, so $$h(c) = 0$$ for some $$c$$: $$g$$ has a fixed point. This is Brouwer's theorem in dimension one. For the Solow map $$g(k) = s k^\alpha + (1-\delta) k$$ it shows that a steady state exists; uniqueness requires concavity.

---

## 6. The contraction mapping theorem

> **Definition 5.** A function $$T : X \to X$$ on a metric space is a **contraction** if there is $$\beta \in [0, 1)$$ with $$d(Tx, Ty) \le \beta\, d(x, y)$$ for all $$x, y \in X$$. A **fixed point** of $$T$$ is a point $$x^*$$ with $$Tx^* = x^*$$.

> **Theorem 11 (Banach).** Let $$(X, d)$$ be a **complete** metric space and $$T : X \to X$$ a contraction with modulus $$\beta$$. Then:
>
> (a) $$T$$ has exactly one fixed point $$x^*$$.
>
> (b) For every $$x_0 \in X$$ the iterates $$x_n = T^n x_0$$ converge to $$x^*$$, and $$d(x_n, x^*) \le \dfrac{\beta^n}{1 - \beta}\, d(x_1, x_0)$$.
>
> *Proof.* (Uniqueness.) If $$x, y$$ are fixed points, $$d(x, y) = d(Tx, Ty) \le \beta d(x, y)$$, so $$(1 - \beta) d(x, y) \le 0$$ and $$x = y$$.
>
> (Existence.) Start anywhere and put $$x_{n+1} = T x_n$$. Then $$d(x_{n+1}, x_n) \le \beta d(x_n, x_{n-1}) \le \dots \le \beta^n d(x_1, x_0)$$. For $$m > n$$, by the triangle inequality and the geometric sum,
>
> $$
> d(x_m, x_n) \le \sum_{j=n}^{m-1} \beta^{j} d(x_1, x_0) \le \frac{\beta^n}{1-\beta}\, d(x_1, x_0).
> $$
>
> So $$(x_n)$$ is Cauchy; by completeness it converges to some $$x^*$$. A contraction is continuous, so $$T x^* = \lim T x_n = \lim x_{n+1} = x^*$$. Letting $$m \to \infty$$ in the display gives the error bound in (b). $$\blacksquare$$

Why each hypothesis matters: on $$X = (0, 1]$$ (not complete) the contraction $$T x = x / 2$$ has no fixed point; with $$\beta = 1$$ the map $$Tx = x + 1$$ on $$\mathbb{R}$$ has none; and without the strict inequality $$d(Tx, Ty) < d(x, y)$$ one still needs compactness.

> **Theorem 12 (Blackwell's sufficient conditions).** Let $$B(S)$$ be the set of bounded real functions on a set $$S$$ with the sup norm $$\lVert f \rVert = \sup_s \lvert f(s) \rvert$$; it is a complete metric space. Let $$T : B(S) \to B(S)$$ satisfy (i) *monotonicity*: $$f \le g \Rightarrow Tf \le Tg$$, and (ii) *discounting*: there is $$\beta \in (0,1)$$ with $$T(f + c) \le Tf + \beta c$$ for all constants $$c \ge 0$$. Then $$T$$ is a contraction with modulus $$\beta$$.
>
> *Proof.* For $$f, g \in B(S)$$ we have $$f \le g + \lVert f - g \rVert$$. By monotonicity and discounting, $$Tf \le T(g + \lVert f - g \rVert) \le Tg + \beta \lVert f - g \rVert$$. Swap $$f$$ and $$g$$ and combine: $$\lVert Tf - Tg \rVert \le \beta \lVert f - g \rVert$$. $$\blacksquare$$

> **Example 7 (the Bellman operator).** In the optimal growth problem with bounded reward $$u$$ and discount factor $$\beta \in (0,1)$$,
>
> $$
> (Tv)(k) = \max_{0 \le k' \le f(k)} \big\{ u(f(k) - k') + \beta\, v(k') \big\}.
> $$
>
> &#8203;$$T$$ is monotone (a larger $$v$$ gives a larger maximum) and, for a constant $$c \ge 0$$, $$T(v + c) = Tv + \beta c$$. By Blackwell's conditions $$T$$ is a contraction on $$B(S)$$, which is complete, so by Theorem 11 the Bellman equation $$v = Tv$$ has exactly one bounded solution, and value function iteration $$v_{n+1} = T v_n$$ converges to it at geometric rate $$\beta^n$$ from any start. This is the theoretical basis for the numerical method used in computational macroeconomics.
>
> **Example 8 (a linear system).** For $$x = A x + b$$ in $$\mathbb{R}^n$$ with a norm in which $$\lVert A \rVert < 1$$, $$Tx = Ax + b$$ is a contraction, so $$x^* = (I - A)^{-1} b$$ is its unique fixed point and $$x_{n+1} = A x_n + b$$ converges to it. In Chapter 11 (eigenvalues) the condition becomes: all eigenvalues of $$A$$ have modulus less than one.

---

## 7. Fixed point theorems without contraction

Banach's theorem needs a contraction. For many models (existence of Nash equilibrium, general equilibrium) we only have continuity and compactness, and then use a topological theorem.

> **Theorem 13 (Brouwer).** Let $$K \subseteq \mathbb{R}^n$$ be nonempty, compact and convex and $$f : K \to K$$ continuous. Then $$f$$ has a fixed point.

For $$n = 1$$ this is Example 6. The proof for $$n \ge 2$$ uses either Sperner's lemma or algebraic topology and is beyond these notes. Uses in economics: Nash's theorem (the best-response map on the product of mixed-strategy simplices) and Arrow–Debreu existence (a price-adjustment map on the price simplex). Each hypothesis is needed: a rotation of a circle (not convex-contractible) and a translation of $$\mathbb{R}$$ (not compact) have no fixed points.

> **Theorem 14 (Kakutani).** Let $$K$$ be nonempty, compact and convex and $$\Phi : K \rightrightarrows K$$ a correspondence with nonempty, convex values and a closed graph. Then $$\Phi$$ has a fixed point: $$x^* \in \Phi(x^*)$$.

Kakutani is Brouwer's theorem for correspondences. It is what one needs for best responses, which are correspondences when a player is indifferent between several strategies. A correspondence has a *closed graph* if $$x_n \to x$$, $$y_n \to y$$ and $$y_n \in \Phi(x_n)$$ imply $$y \in \Phi(x)$$; this is the "upper hemicontinuity" property used in the Maximum Theorem of the optimisation chapter.

> **Example 9 (Nash equilibrium exists in finite games).** In a finite game, each player's mixed-strategy set $$\Delta_i$$ is a simplex. Let $$K = \prod_i \Delta_i$$ (compact and convex) and define $$\Phi(\sigma) = \prod_i BR_i(\sigma_{-i})$$. Each $$BR_i(\sigma_{-i})$$ is nonempty (Weierstrass: expected payoff is continuous on a compact set), convex (the set of maximisers of a function linear in $$\sigma_i$$ is a face of the simplex) and has closed graph (by continuity of the payoffs). Kakutani gives $$\sigma^* \in \Phi(\sigma^*)$$, a Nash equilibrium.

---

## Exercises

1. Prove directly from Definition 1 that $$f(x) = x^2$$ is continuous at every $$a \in \mathbb{R}$$ (choose $$\delta = \min\{1, \varepsilon / (2\lvert a \rvert + 1)\}$$), and that it is not uniformly continuous on $$\mathbb{R}$$.
2. Show that $$f : X \to Y$$ is continuous iff $$f^{-1}(C)$$ is closed for every closed $$C \subseteq Y$$. Deduce that $$\{x : f(x) \le c\}$$ is closed for continuous $$f$$, and give an example of a discontinuous $$f$$ where this set is not closed.
3. Is $$\{(x, y) \in \mathbb{R}^2 : x y \ge 1, x > 0\}$$ compact? Is $$\{(x,y) : x^2 + y^2 \le 4, y \ge x^2\}$$?
4. Prove that a finite union of compact sets is compact, and that the intersection of a compact set and a closed set is compact.
5. Let $$f : [0,1] \to \mathbb{R}$$ be continuous with $$f(0) = f(1)$$. Prove that there is $$x \in [0, 1/2]$$ with $$f(x) = f(x + 1/2)$$. (Apply the intermediate value theorem to $$g(x) = f(x + 1/2) - f(x)$$.)
6. Let $$K$$ be compact and $$f : K \to \mathbb{R}$$ continuous and strictly positive. Show that $$\inf_K f > 0$$. Is this true if $$K$$ is not compact?
7. Let $$Tx = \tfrac12 x + 3$$ on $$\mathbb{R}$$. Show that $$T$$ is a contraction, find its fixed point, and use the error bound of Theorem 11 to say how many iterations from $$x_0 = 0$$ give an error below $$10^{-6}$$.
8. Verify Blackwell's conditions for $$(Tv)(s) = \max_{a \in A} \{ r(s, a) + \beta \sum_{s'} P(s' \,\vert\, s, a)\, v(s') \}$$ with $$r$$ bounded and $$P \ge 0$$ with rows summing to one, and conclude that the value function of a finite Markov decision problem is unique.
9. **Economics.** A firm's profit $$\pi(q)$$ is continuous on $$[0, \infty)$$ and $$\pi(q) \to -\infty$$ as $$q \to \infty$$. Show that a profit-maximising output exists. (Restrict to a compact interval $$[0, \bar q]$$ outside of which $$\pi < \pi(0)$$.)

*Hints.* (3) First set: not compact (unbounded). Second: closed and bounded, so compact. (4) Use sequential compactness. (6) Take a minimising sequence; for non-compact $$K$$ take $$f(x) = x$$ on $$(0,1]$$. (7) $$\beta = 1/2$$, $$x^* = 6$$, $$d(x_1, x_0) = 3$$, so the bound is $$2^{-n} \cdot 6 < 10^{-6}$$ iff $$n \ge 23$$. (8) For monotonicity use that $$P \ge 0$$; for discounting $$T(v + c) = Tv + \beta c$$ since the rows of $$P$$ sum to $$1$$.
