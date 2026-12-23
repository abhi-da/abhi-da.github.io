---
layout: single
title: "Cardinality and Countable Sets"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "II. Sets, functions and the real line"
toc: true
order: 13
---

How do you compare the sizes of infinite sets? Counting does not work, but *matching* does: two finite sets have the same number of elements exactly when their elements can be paired off one-to-one with none left over. Cantor's insight was to take that as the definition of "same size" for every set. The consequences are surprising (there are as many even numbers as natural numbers; there are strictly more real numbers than rational numbers) and they are used directly in economic theory: in the existence of utility functions, in what a "continuum of agents" means, and in the difference between a sequence space and a function space.

**Books.** Halmos, *Naive Set Theory*, §§ 21–25; Rudin, *Principles of Mathematical Analysis*, Chapter 2 (the first sections); Tao, *Analysis I*, Chapter 8; Abbott, *Understanding Analysis*, Section 1.5.

*Prerequisite: the previous note (functions, injective, surjective, bijective).*

---

## 1. Same size

> **Definition.** Sets $$A$$ and $$B$$ are **equinumerous**, written $$A \sim B$$, if there is a bijection $$f : A \to B$$.

Because the inverse of a bijection is a bijection and a composition of bijections is a bijection, $$\sim$$ behaves like an equivalence relation: $$A \sim A$$, $$A \sim B \Rightarrow B \sim A$$, and $$A \sim B,\ B \sim C \Rightarrow A \sim C$$. (It is an equivalence relation on any collection of sets; it is not a relation on a set of all sets, for the Russell reason of the previous note.)

> **Definition.** A set is **finite** if it is empty or equinumerous to $$\{1, \dots, n\}$$ for some $$n \in \mathbb{N}$$; otherwise it is **infinite**. A set is **countably infinite** if $$A \sim \mathbb{N}$$, **countable** if it is finite or countably infinite, and **uncountable** otherwise.

A countably infinite set can be written as a list $$a_1, a_2, a_3, \dots$$ in which each element appears exactly once. That is all a bijection $$\mathbb{N} \to A$$ is: an enumeration.

> **Example 1 (Hilbert's hotel).** $$\mathbb{N} \sim \{2,4,6,\dots\}$$ by $$n \mapsto 2n$$. A proper subset can be as large as the whole set. (This is a *characterisation* of infinite sets: Dedekind defined a set as infinite if it is equinumerous to a proper subset of itself.)
>
> **Example 2.** $$\mathbb{Z}$$ is countable: list $$0, -1, 1, -2, 2, -3, 3, \dots$$. The bijection is $$f(n) = n/2$$ for even $$n$$ and $$f(n) = -(n+1)/2$$ for odd $$n$$, from $$\mathbb{N}_0 \to \mathbb{Z}$$ (with $$\mathbb{N}_0$$ the naturals including $$0$$).

---

## 2. Countable sets

> **Theorem 1.** Every subset of a countable set is countable.
>
> *Proof.* It is enough to treat $$E \subseteq \mathbb{N}$$ infinite (a subset of $$A \sim \mathbb{N}$$ can be moved into $$\mathbb{N}$$ by the bijection, and finite subsets are countable by definition). Define $$n_1 = \min E$$, and given $$n_1 < \dots < n_{k}$$ let $$n_{k+1} = \min (E \setminus \{n_1,\dots,n_k\})$$. Each minimum exists because every nonempty subset of $$\mathbb{N}$$ has a least element (well-ordering). The map $$k \mapsto n_k$$ is injective and strictly increasing, hence $$n_k \ge k$$. Every $$m \in E$$ is hit: if $$m$$ were never chosen, then $$n_k < m$$ for all $$k$$ would contradict $$n_k \ge k$$ at $$k = m$$. So $$k \mapsto n_k$$ is a bijection $$\mathbb{N} \to E$$. $$\blacksquare$$

> **Corollary.** If there is an injection $$f : A \to B$$ and $$B$$ is countable, then $$A$$ is countable (for $$f$$ is a bijection of $$A$$ onto $$f(A) \subseteq B$$).

This corollary is the working tool. To show something is countable, **inject it into $$\mathbb{N}$$**.

> **Theorem 2.** $$\mathbb{N} \times \mathbb{N}$$ is countable.
>
> *Proof.* Define $$f(m,n) = 2^m 3^n$$. By uniqueness of prime factorisation $$f$$ is injective into $$\mathbb{N}$$. (An alternative is to walk along the diagonals $$m + n = 2, 3, 4, \dots$$, which lists all pairs.) $$\blacksquare$$

> **Theorem 3.** A countable union of countable sets is countable.
>
> *Proof.* Let $$A_1, A_2, \dots$$ each be countable, with enumeration $$a_{i1}, a_{i2}, \dots$$ (choosing an enumeration for each $$i$$ uses the axiom of countable choice). Send each element $$x$$ of the union to the pair $$(i,j)$$, where $$i$$ is the least index with $$x \in A_i$$ and $$j$$ is the position of $$x$$ in the enumeration of $$A_i$$. This is an injection of $$\bigcup_i A_i$$ into $$\mathbb{N} \times \mathbb{N}$$, which is countable by Theorem 2, so the union is countable by the corollary of Theorem 1. $$\blacksquare$$

> **Corollary 1.** $$\mathbb{Q}$$ is countable.
>
> *Proof.* $$\mathbb{Q} = \bigcup_{q \in \mathbb{N}} \{p/q : p \in \mathbb{Z}\}$$, a countable union of sets each in bijection with $$\mathbb{Z}$$. $$\blacksquare$$
>
> **Corollary 2.** If $$A$$ is countable then $$A^k = A \times \dots \times A$$ is countable for each $$k$$; and the set of all *finite* sequences from $$A$$ is countable. In particular the set of all polynomials with integer coefficients is countable, hence so is the set of **algebraic numbers** (real roots of such polynomials, each polynomial having finitely many roots).

So the rationals, which are dense in the real line, and even the algebraic numbers, are a countable "thin" subset. This is the first hint that $$\mathbb{R}$$ is much bigger.

---

## 3. Uncountable sets

> **Theorem 4 (Cantor).** The set $$\{0,1\}^{\mathbb{N}}$$ of all infinite binary sequences is uncountable.
>
> *Proof (diagonal argument).* Suppose to the contrary that the sequences can be listed: $$s^{(1)}, s^{(2)}, s^{(3)}, \dots$$, with $$s^{(n)} = (s^{(n)}_1, s^{(n)}_2, \dots)$$. Define a new sequence $$t$$ by $$t_n = 1 - s^{(n)}_n$$. Then $$t$$ differs from $$s^{(n)}$$ in the $$n$$-th place for every $$n$$, so $$t$$ is not on the list, a contradiction. $$\blacksquare$$

The same device proves the theorem that matters for the real numbers.

> **Theorem 5.** $$\mathbb{R}$$ is uncountable. In fact $$(0,1)$$ is uncountable.
>
> *Proof.* Suppose $$(0,1)$$ is countable, list its elements, and write each in decimal expansion $$0.d_1 d_2 d_3 \dots$$ (using the expansion that does not end in all nines, to make it unique). Let $$x^{(n)}$$ be the $$n$$-th number and $$d^{(n)}_k$$ its $$k$$-th digit. Build $$y = 0.e_1 e_2 \dots$$ with $$e_n = 5$$ if $$d^{(n)}_n \neq 5$$ and $$e_n = 6$$ if $$d^{(n)}_n = 5$$. Then $$y \in (0,1)$$, $$y$$ has no digit $$0$$ or $$9$$ (so no ambiguity of expansion), and $$y$$ differs from $$x^{(n)}$$ in the $$n$$-th digit, so $$y$$ is not on the list. Contradiction. Since $$(0,1) \subseteq \mathbb{R}$$ and subsets of countable sets are countable (Theorem 1), $$\mathbb{R}$$ is uncountable. $$\blacksquare$$

> **Corollary.** Transcendental numbers (real numbers that are not algebraic) exist, and in fact "almost all" real numbers are transcendental: the algebraic numbers are countable (Corollary 2 above) and $$\mathbb{R}$$ is not. Cantor's proof that such numbers exist is non-constructive; it does not exhibit a single one.

### Cantor's theorem: no set is as large as its power set

> **Theorem 6 (Cantor).** For every set $$A$$ there is no surjection $$A \to \mathcal{P}(A)$$. In particular $$A \not\sim \mathcal{P}(A)$$.
>
> *Proof.* Let $$f : A \to \mathcal{P}(A)$$ be any function. Define $$D = \{a \in A : a \notin f(a)\}$$. Then $$D \in \mathcal{P}(A)$$. If $$D = f(a_0)$$ for some $$a_0$$, then $$a_0 \in D \iff a_0 \notin f(a_0) = D$$, which is absurd. So $$D$$ is not in the range of $$f$$. $$\blacksquare$$

Since $$a \mapsto \{a\}$$ injects $$A$$ into $$\mathcal{P}(A)$$, we say $$A$$ has strictly smaller cardinality than $$\mathcal{P}(A)$$. Starting from $$\mathbb{N}$$ this produces an unending tower of larger and larger infinities: $$\mathbb{N}$$, $$\mathcal{P}(\mathbb{N})$$, $$\mathcal{P}(\mathcal{P}(\mathbb{N}))$$, and so on. Each element of $$\mathcal{P}(\mathbb{N})$$ is a subset of $$\mathbb{N}$$, which corresponds to a binary sequence (its indicator function), so $$\mathcal{P}(\mathbb{N}) \sim \{0,1\}^{\mathbb{N}}$$, uncountable by Theorem 4.

### Comparing sizes in general

> **Definition.** Write $$\lvert A \rvert \le \lvert B \rvert$$ if there is an injection $$A \to B$$, and $$\lvert A \rvert < \lvert B \rvert$$ if there is an injection but no bijection.

> **Theorem 7 (Cantor–Schröder–Bernstein).** If there are injections $$f : A \to B$$ and $$g : B \to A$$, then $$A \sim B$$.

*Why it is needed.* It makes $$\le$$ antisymmetric, so "same size" can be proved without building a bijection by hand: two injections are enough. Example: $$[0,1] \sim (0,1)$$ because $$(0,1) \hookrightarrow [0,1]$$ trivially and $$x \mapsto (x+1)/3$$ injects $$[0,1]$$ into $$(0,1)$$. The proof builds a bijection as follows (sketch): put $$C_0 = A \setminus g(B)$$ and $$C_{k+1} = g(f(C_k))$$, $$C = \bigcup_k C_k$$; define $$h(a) = f(a)$$ for $$a \in C$$ and $$h(a) = g^{-1}(a)$$ for $$a \notin C$$; one checks that $$h$$ is a bijection $$A \to B$$.

> **Fact (the continuum).** $$\mathbb{R} \sim (0,1) \sim [0,1] \sim \mathcal{P}(\mathbb{N}) \sim \{0,1\}^{\mathbb{N}}$$, and $$\mathbb{R}^n \sim \mathbb{R}$$ for every $$n$$. This common cardinality is the **continuum**, $$\mathfrak{c} = 2^{\aleph_0}$$. The **continuum hypothesis** asks whether there is a set strictly between $$\mathbb{N}$$ and $$\mathbb{R}$$ in size; it is independent of the standard axioms of set theory (Gödel, Cohen), so neither it nor its negation can be proved. Nothing in this course depends on it.

| Set | Cardinality |
|---|---|
| $$\{1,\dots,n\}$$ | finite, $$n$$ |
| $$\mathbb{N}, \mathbb{Z}, \mathbb{Q}$$, algebraic numbers, finite sequences from $$\mathbb{N}$$ | countably infinite, $$\aleph_0$$ |
| $$\mathbb{R}, \mathbb{R}^n, (0,1), \mathcal{P}(\mathbb{N}), \{0,1\}^{\mathbb{N}}$$ | continuum, $$\mathfrak{c}$$ |
| $$\mathcal{P}(\mathbb{R})$$ and the set of all functions $$\mathbb{R} \to \mathbb{R}$$ | strictly larger than $$\mathfrak{c}$$ |

---

## 4. Why economists care

**(a) Lexicographic preferences have no utility representation.** Let $$X = \mathbb{R}^2$$ with $$(x_1,x_2) \succ (y_1,y_2)$$ iff $$x_1 > y_1$$, or $$x_1 = y_1$$ and $$x_2 > y_2$$. This is complete and transitive (Exercise 8 of the previous note). Suppose $$u : \mathbb{R}^2 \to \mathbb{R}$$ represents it. For each $$t \in \mathbb{R}$$ we have $$(t, 1) \succ (t, 0)$$, so $$u(t,1) > u(t,0)$$, and the open interval $$I_t = (u(t,0), u(t,1))$$ is nonempty; pick a rational $$q(t) \in I_t$$. If $$s < t$$ then $$(s,1) \prec (t,0)$$, so $$u(s,1) < u(t,0)$$, which means $$I_s$$ lies entirely below $$I_t$$ and in particular $$I_s \cap I_t = \emptyset$$. Therefore $$q(s) \neq q(t)$$ and $$t \mapsto q(t)$$ is an injection $$\mathbb{R} \to \mathbb{Q}$$. But $$\mathbb{Q}$$ is countable and $$\mathbb{R}$$ is not, a contradiction. The uncountably many indifference classes cannot be separated by real numbers. This argument is the origin of the condition "a *countable order-dense subset*" in Debreu's utility representation theorem: complete preorders on $$X$$ have a utility representation iff $$X$$ has a countable subset $$Z$$ such that whenever $$x \succ y$$ there is $$z \in Z$$ with $$x \succsim z \succsim y$$ (Debreu, *Theory of Value*; Debreu 1954).

**(b) Sequences versus functions.** The set of infinite consumption plans $$(c_t)_{t \ge 0}$$ with $$c_t \in \{0,1\}$$ is uncountable. A model with infinite horizon therefore has an uncountable set of plans even when each period offers just two choices. This is relevant to dynamic programming and to the repeated-game strategy space.

**(c) Continuum of agents.** A model with a continuum $$[0,1]$$ of consumers has uncountably many agents. Countable additivity is no longer enough to define aggregates by summing; one integrates, which needs measure theory. (Aumann 1964 uses exactly this to show equilibria of large economies are competitive.)

**(d) Probability.** There is no way to choose a natural number "uniformly at random": a uniform probability on a countably infinite set would have to assign the same probability $$p$$ to each point, and $$\sum_n p$$ is $$0$$ or $$\infty$$, never $$1$$. Countable additivity of probability is tied to the cardinality of the sample space.

---

## Exercises

1. Show that $$(0,1) \sim \mathbb{R}$$ by exhibiting a bijection (hint: $$x \mapsto \tan(\pi(x - 1/2))$$), and that $$[0,1] \sim (0,1)$$ using Theorem 7.
2. Prove that the union of two countable sets is countable, and that a *finite* union of countable sets is countable.
3. Show that the set of all finite subsets of $$\mathbb{N}$$ is countable. (Inject $$E$$ to $$\prod_{n \in E} p_n$$ where $$p_n$$ is the $$n$$-th prime.) Contrast this with the set of all subsets of $$\mathbb{N}$$, which is uncountable.
4. Prove that the set of **isolated points** of any subset $$E \subseteq \mathbb{R}$$ is countable. (For each isolated point choose a rational interval containing it and no other point of $$E$$.)
5. Is the set of all strictly increasing sequences of natural numbers countable? Is the set of all *eventually constant* sequences of natural numbers countable?
6. Prove Cantor's theorem for $$A = \mathbb{N}$$ directly: there is no list of all subsets of $$\mathbb{N}$$.
7. A function $$f : \mathbb{R} \to \mathbb{R}$$ is **monotone** if it is weakly increasing. Prove that the set of points where $$f$$ is discontinuous is countable. (For a jump at $$x$$ there is a rational in the gap between $$f(x^-)$$ and $$f(x^+)$$.)
8. **Economics.** Show that a countable set of agents with positive weights $$w_i$$, $$\sum_i w_i = 1$$, cannot be "uniformly weighted", and explain how this differs for a measure on $$[0,1]$$.

*Hints.* (2) Interleave two enumerations, or use Theorem 3. (5) Strictly increasing sequences: uncountable (send the binary sequence $$b$$ to $$n_k = 2k + b_k$$, which is strictly increasing and determines $$b$$). Eventually constant sequences: countable, since they are in bijection with finite sequences plus the value at the end.
