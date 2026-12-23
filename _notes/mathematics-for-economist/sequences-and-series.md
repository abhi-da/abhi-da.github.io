---
layout: single
title: "Sequences and Series of Real Numbers"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "II. Sets, functions and the real line"
toc: true
order: 15
---

A limit is the first genuinely new idea in analysis. It is how we say "the price converges", "the capital stock approaches its steady state", "the infinite sum of discounted utilities is finite". This note builds sequences and series on the real line from the completeness property of $$\mathbb{R}$$ (the least-upper-bound property of the previous note), and ends with the equivalent forms of completeness that every later theorem uses.

**Books.** Rudin, *Principles of Mathematical Analysis*, Chapters 3; Abbott, *Understanding Analysis*, Chapters 2–2 (gentlest); Tao, *Analysis I*, Chapters 5–7; Apostol, *Mathematical Analysis*, Chapter 4. For economists: de la Fuente, *Mathematical Methods and Models for Economists*, Chapter 2.

*Prerequisites: sets and functions; the least upper bound property of $$\mathbb{R}$$ (note "Ordered sets, Euclidean space and metric spaces").*

---

## 1. Convergence

A **sequence** of real numbers is a function $$\mathbb{N} \to \mathbb{R}$$, $$n \mapsto x_n$$, written $$(x_n)$$.

> **Definition 1 (limit).** $$(x_n)$$ **converges** to $$L \in \mathbb{R}$$, written $$x_n \to L$$ or $$\lim_{n\to\infty} x_n = L$$, if
> $$\forall \varepsilon > 0\ \ \exists N \in \mathbb{N}\ \ \forall n \ge N:\quad \lvert x_n - L \rvert < \varepsilon.$$
> If no such $$L$$ exists the sequence **diverges**.

Read it as a game: an adversary names a tolerance $$\varepsilon$$, you must produce a cutoff $$N$$ beyond which *every* term is within $$\varepsilon$$ of $$L$$. The order of quantifiers matters: $$N$$ may (and usually must) depend on $$\varepsilon$$, but it cannot depend on $$n$$. In terms of neighbourhoods, $$x_n \to L$$ iff every open interval around $$L$$ contains all but finitely many terms.

> **Example 1.** $$x_n = 1/n \to 0$$. Given $$\varepsilon$$, choose $$N > 1/\varepsilon$$ (possible by the Archimedean property). For $$n \ge N$$, $$\lvert 1/n - 0\rvert = 1/n \le 1/N < \varepsilon$$.
>
> **Example 2.** $$x_n = (3n+1)/(n+2) \to 3$$. Compute $$\lvert x_n - 3 \rvert = \lvert (3n+1 - 3n - 6)/(n+2) \rvert = 5/(n+2) < 5/n$$. Choose $$N > 5/\varepsilon$$.
>
> **Example 3 (divergence).** $$x_n = (-1)^n$$ does not converge. If $$x_n \to L$$, take $$\varepsilon = 1$$; then all terms from some $$N$$ on lie in $$(L-1, L+1)$$, an interval of length $$2$$ that cannot contain both $$1$$ and $$-1$$ whose distance is $$2$$ (open interval of length $$2$$ contains no two points at distance $$2$$). Contradiction.
>
> **Example 4 (geometric sequence).** If $$\lvert r \rvert < 1$$ then $$r^n \to 0$$. For $$r = 0$$ trivial; otherwise write $$\lvert r \rvert = 1/(1+h)$$ with $$h > 0$$. Bernoulli's inequality $$(1+h)^n \ge 1 + nh$$ gives $$\lvert r^n \rvert \le 1/(1+nh) < 1/(nh)$$, so choose $$N > 1/(h\varepsilon)$$.

**Divergence to infinity.** We write $$x_n \to +\infty$$ if for every $$M$$ there is $$N$$ with $$x_n > M$$ for all $$n \ge N$$. This is a form of divergence in the sense of Definition 1 but it is a precise, useful statement (compare "capital per worker goes to infinity").

---

## 2. Basic properties of limits

> **Theorem 1.** (a) Limits are unique. (b) A convergent sequence is bounded.
>
> *Proof.* (a) Suppose $$x_n \to L$$ and $$x_n \to L'$$ with $$L \neq L'$$. Take $$\varepsilon = \lvert L - L' \rvert / 2$$. For large $$n$$ both $$\lvert x_n - L\rvert < \varepsilon$$ and $$\lvert x_n - L' \rvert < \varepsilon$$ hold, so $$\lvert L - L' \rvert \le \lvert L - x_n \rvert + \lvert x_n - L' \rvert < 2\varepsilon = \lvert L - L' \rvert$$, absurd. (b) Take $$\varepsilon = 1$$ and $$N$$ from the definition. Then all $$x_n$$ with $$n \ge N$$ lie within $$1$$ of $$L$$, and $$\max\{\lvert x_1\rvert, \dots, \lvert x_{N-1} \rvert, \lvert L \rvert + 1\}$$ bounds the whole sequence. $$\blacksquare$$

The converse of (b) is false ($$(-1)^n$$), which is why monotonicity or Cauchy-ness (below) is needed.

> **Theorem 2 (algebra of limits).** If $$x_n \to a$$ and $$y_n \to b$$, then $$x_n + y_n \to a + b$$; $$c\,x_n \to c\,a$$; $$x_n y_n \to ab$$; and $$x_n / y_n \to a/b$$ if $$b \neq 0$$ and every $$y_n \neq 0$$.
>
> *Proof of the product.* Write $$x_n y_n - ab = (x_n - a)\,y_n + a\,(y_n - b)$$. By Theorem 1 there is $$B$$ with $$\lvert y_n \rvert \le B$$ for all $$n$$. Given $$\varepsilon$$, choose $$N$$ so that for $$n \ge N$$: $$\lvert x_n - a \rvert < \varepsilon/(2B)$$ and $$\lvert y_n - b \rvert < \varepsilon/(2(\lvert a\rvert + 1))$$. Then $$\lvert x_n y_n - ab \rvert < \varepsilon/2 + \varepsilon/2$$. The sum and quotient are proved the same way. $$\blacksquare$$

> **Theorem 3 (order and squeeze).** (a) If $$x_n \to a$$, $$y_n \to b$$ and $$x_n \le y_n$$ for all $$n$$, then $$a \le b$$. (b) **Squeeze:** if $$x_n \le z_n \le y_n$$ and $$x_n \to L$$, $$y_n \to L$$, then $$z_n \to L$$.
>
> *Proof.* (a) If $$a > b$$, take $$\varepsilon = (a-b)/2$$; for large $$n$$, $$x_n > a - \varepsilon > b + \varepsilon > y_n$$, contradicting $$x_n \le y_n$$. (b) For large $$n$$, $$L - \varepsilon < x_n \le z_n \le y_n < L + \varepsilon$$. $$\blacksquare$$

*Warning.* Strict inequalities are not preserved: $$1/n > 0$$ for all $$n$$ but the limit is $$0$$, not positive. This is why economists say "weakly" when taking limits of inequalities.

---

## 3. Monotone sequences and the first completeness theorem

> **Theorem 4 (Monotone Convergence).** A monotone bounded sequence of real numbers converges. If $$(x_n)$$ is increasing and bounded above then $$x_n \to \sup_n x_n$$; if decreasing and bounded below then $$x_n \to \inf_n x_n$$.
>
> *Proof.* Let $$(x_n)$$ be increasing and bounded above. By the least upper bound property, $$S = \sup\{x_n : n \in \mathbb{N}\}$$ exists. Given $$\varepsilon > 0$$, $$S - \varepsilon$$ is not an upper bound, so some $$x_N > S - \varepsilon$$. For $$n \ge N$$ monotonicity gives $$S - \varepsilon < x_N \le x_n \le S$$, hence $$\lvert x_n - S \rvert < \varepsilon$$. $$\blacksquare$$

This theorem is the first place where completeness of $$\mathbb{R}$$ *does work*. It fails in $$\mathbb{Q}$$: the sequence $$x_1 = 1,\ x_{n+1} = (x_n + 2/x_n)/2$$ consists of rational numbers, is bounded and (after the first term) decreasing, but its limit is $$\sqrt{2} \notin \mathbb{Q}$$.

> **Example 5 (the number $$e$$).** Define $$x_n = (1 + 1/n)^n$$. By the binomial theorem and AM–GM one shows $$x_n$$ is increasing and $$x_n < 3$$. By Theorem 4 it converges, and the limit is called $$e$$.

> **Example 6 (economics: Solow convergence).** In the Solow model with $$k_{t+1} = s f(k_t) + (1-\delta) k_t$$ and $$f$$ increasing concave, starting below the steady state the sequence $$(k_t)$$ is increasing and bounded above by $$k^*$$. Theorem 4 says it converges; continuity of the map then forces the limit to be a fixed point, and uniqueness of the interior fixed point identifies it as $$k^*$$. This is a complete proof of global convergence in a few lines, and it is the argument behind many "phase diagram" statements in discrete time.

---

## 4. Subsequences and Bolzano–Weierstrass

A **subsequence** of $$(x_n)$$ is $$(x_{n_k})_{k \ge 1}$$ where $$n_1 < n_2 < n_3 < \cdots$$. Clearly if $$x_n \to L$$ then every subsequence converges to $$L$$; so two subsequences with different limits prove divergence ($$(-1)^n$$ has subsequences tending to $$1$$ and to $$-1$$).

> **Lemma 5 (monotone subsequence).** Every real sequence has a monotone subsequence.
>
> *Proof.* Call $$m$$ a **peak** if $$x_m \ge x_n$$ for all $$n > m$$. If there are infinitely many peaks $$m_1 < m_2 < \dots$$, then $$x_{m_1} \ge x_{m_2} \ge \cdots$$ is a decreasing subsequence. If there are finitely many, choose $$n_1$$ larger than all peaks. Since $$n_1$$ is not a peak, there is $$n_2 > n_1$$ with $$x_{n_2} > x_{n_1}$$; $$n_2$$ is not a peak either, so there is $$n_3 > n_2$$ with $$x_{n_3} > x_{n_2}$$; and so on, an increasing subsequence. $$\blacksquare$$

> **Theorem 6 (Bolzano–Weierstrass).** Every bounded sequence of real numbers has a convergent subsequence.
>
> *Proof.* By Lemma 5 there is a monotone subsequence; it is bounded because the original is; by Theorem 4 it converges. $$\blacksquare$$

This theorem is the engine behind existence results: to show a maximum is attained (Weierstrass), take a maximising sequence, extract a convergent subsequence, and pass the limit through a continuous function. It generalises to $$\mathbb{R}^k$$ (apply it coordinate by coordinate) and fails in infinite-dimensional spaces, which is why optimisation over function spaces needs additional structure.

---

## 5. Cauchy sequences and completeness

Convergence as in Definition 1 refers to the unknown limit $$L$$. A **Cauchy sequence** is one whose terms eventually become close to each other:

> **Definition 2.** $$(x_n)$$ is **Cauchy** if $$\forall \varepsilon > 0\ \exists N\ \forall m, n \ge N:\ \lvert x_m - x_n \rvert < \varepsilon$$.

> **Theorem 7.** A sequence of real numbers converges if and only if it is Cauchy.
>
> *Proof.* ($$\Rightarrow$$) If $$x_n \to L$$, choose $$N$$ with $$\lvert x_n - L\rvert < \varepsilon/2$$ for $$n \ge N$$; then $$\lvert x_m - x_n\rvert < \varepsilon$$ for $$m, n \ge N$$. ($$\Leftarrow$$) A Cauchy sequence is bounded (take $$\varepsilon = 1$$, as in Theorem 1). By Bolzano–Weierstrass there is a subsequence $$x_{n_k} \to L$$. Given $$\varepsilon$$, pick $$N$$ with $$\lvert x_m - x_n \rvert < \varepsilon/2$$ for $$m,n \ge N$$, and choose $$k$$ with $$n_k \ge N$$ and $$\lvert x_{n_k} - L \rvert < \varepsilon/2$$. Then for $$n \ge N$$: $$\lvert x_n - L \rvert \le \lvert x_n - x_{n_k}\rvert + \lvert x_{n_k} - L \rvert < \varepsilon$$. $$\blacksquare$$

A metric space in which every Cauchy sequence converges is called **complete**. Theorem 7 says $$\mathbb{R}$$ is complete, whereas $$\mathbb{Q}$$ is not (the Newton iterates for $$\sqrt 2$$ are Cauchy in $$\mathbb{Q}$$ with no limit in $$\mathbb{Q}$$). Cauchy-ness is the criterion you can check **without knowing the limit**, which is exactly the situation of the contraction-mapping argument used to solve dynamic programmes (a later note).

> **Summary: five faces of completeness.** For an ordered field these are equivalent: (i) least upper bound property; (ii) monotone convergence; (iii) nested closed bounded intervals have a common point; (iv) Bolzano–Weierstrass together with the Archimedean property; (v) Cauchy completeness together with the Archimedean property. Each of the standard theorems in the rest of the course (extreme value, intermediate value, existence of the integral) is a consequence of one of them.

> **Example 7 (a contraction is Cauchy).** Suppose $$\lvert x_{n+1} - x_n \rvert \le c\,\lvert x_n - x_{n-1} \rvert$$ for some constant $$0 \le c < 1$$. Then $$\lvert x_{n+1} - x_n \rvert \le c^{n-1} \lvert x_2 - x_1 \rvert$$, and for $$m > n$$, by the triangle inequality and the geometric sum $$\lvert x_m - x_n \rvert \le \sum_{j = n}^{m-1} c^{j-1} \lvert x_2 - x_1 \rvert \le \dfrac{c^{n-1}}{1-c}\lvert x_2 - x_1 \rvert$$, which is small for large $$n$$. So the sequence is Cauchy and converges. The same computation is the core of Banach's fixed point theorem.

---

## 6. limsup and liminf

Not every sequence converges but a bounded sequence always has two extreme limit behaviours.

> **Definition 3.** For a bounded sequence $$(x_n)$$ put
> $$\limsup_{n\to\infty} x_n = \lim_{n \to \infty}\ \sup_{k \ge n} x_k, \qquad \liminf_{n\to\infty} x_n = \lim_{n \to \infty}\ \inf_{k \ge n} x_k.$$

The sequence $$s_n = \sup_{k \ge n} x_k$$ is decreasing and bounded below, so the limit exists by Theorem 4; similarly for $$\liminf$$. They are the largest and smallest subsequential limits, $$\liminf x_n \le \limsup x_n$$, and

> **Theorem 8.** $$x_n \to L$$ if and only if $$\limsup x_n = \liminf x_n = L$$.

*Why economists meet this.* Statements such as "growth is asymptotically at least $$g$$ in the long run" are $$\liminf$$ statements; "the sequence of capital stocks never exceeds $$\bar k$$ in the limit" is a $$\limsup$$ statement. They also appear in the root test for series and in the transversality condition $$\lim_{t\to\infty} \lambda_t k_t = 0$$ (when the limit is not known to exist one writes $$\limsup$$).

---

## 7. Series

A **series** $$\sum_{n=1}^\infty a_n$$ is the sequence of partial sums $$S_N = \sum_{n=1}^N a_n$$. It **converges** to $$S$$ if $$S_N \to S$$.

> **Theorem 9 (necessary condition).** If $$\sum a_n$$ converges then $$a_n \to 0$$. The converse is false.
>
> *Proof.* $$a_n = S_n - S_{n-1}$$, and both converge to the same limit. For the converse, the **harmonic series** $$\sum 1/n$$ diverges: grouping the terms from $$2^k + 1$$ to $$2^{k+1}$$ gives $$2^k$$ terms each at least $$1/2^{k+1}$$, so each group sums to at least $$1/2$$ and $$S_{2^{k}} \ge 1 + k/2 \to \infty$$. $$\blacksquare$$

> **Theorem 10 (geometric series).** For $$r \ne 1$$, $$\sum_{n=0}^{N} r^n = \dfrac{1 - r^{N+1}}{1 - r}$$. Hence $$\sum_{n=0}^\infty r^n = \dfrac{1}{1-r}$$ if $$\lvert r \rvert < 1$$, and the series diverges if $$\lvert r \rvert \ge 1$$.
>
> *Proof.* Multiply the partial sum by $$1 - r$$ and telescope; let $$N \to \infty$$ using $$r^{N+1} \to 0$$ (Example 4). For $$\lvert r \rvert \ge 1$$ the terms do not tend to $$0$$, so Theorem 9 applies. $$\blacksquare$$

> **Example 8 (present value).** A stream paying $$c$$ every period for ever, discounted at factor $$\beta \in (0,1)$$ per period, is worth $$\sum_{t=0}^\infty \beta^t c = \dfrac{c}{1-\beta}$$. If the discount rate is $$r$$ and $$\beta = 1/(1+r)$$ this equals $$c(1+r)/r$$ for the stream starting today, and $$c/r$$ if payments start next period. This one line is the value of a perpetuity, the price of a consol, and the lifetime utility of a consumer with constant consumption.

> **Theorem 11 (comparison).** If $$0 \le a_n \le b_n$$ and $$\sum b_n$$ converges, then $$\sum a_n$$ converges. If $$\sum a_n$$ diverges, so does $$\sum b_n$$.
>
> *Proof.* Partial sums of nonnegative terms are increasing; they are bounded by $$\sum b_n$$, so converge by Theorem 4. The second statement is the contrapositive. $$\blacksquare$$

> **Theorem 12 (ratio test).** Let $$a_n > 0$$ and $$\rho = \lim a_{n+1}/a_n$$ exist. If $$\rho < 1$$ the series $$\sum a_n$$ converges; if $$\rho > 1$$ it diverges; if $$\rho = 1$$ the test says nothing ($$\sum 1/n$$ diverges and $$\sum 1/n^2$$ converges, both have $$\rho = 1$$).
>
> *Proof for $$\rho < 1$$.* Pick $$r$$ with $$\rho < r < 1$$. Eventually $$a_{n+1} \le r\, a_n$$, so $$a_{N+j} \le r^j a_N$$, and $$\sum a_n$$ is dominated by a geometric series. For $$\rho > 1$$ eventually $$a_{n+1} > a_n$$, so $$a_n \not\to 0$$. $$\blacksquare$$

The **root test** replaces $$a_{n+1}/a_n$$ by $$\limsup a_n^{1/n}$$ with the same thresholds; it is stronger than the ratio test.

### Absolute and conditional convergence

> **Definition 4.** $$\sum a_n$$ **converges absolutely** if $$\sum \lvert a_n \rvert$$ converges. If it converges but not absolutely, it converges **conditionally**.

Absolute convergence implies convergence (apply Theorem 7 and the inequality $$\lvert \sum_{n=m}^{k} a_n \rvert \le \sum_{n=m}^k \lvert a_n \rvert$$). The alternating harmonic series $$1 - 1/2 + 1/3 - \cdots = \ln 2$$ converges conditionally (alternating series test: terms decrease to $$0$$). The difference is not cosmetic: **Riemann's rearrangement theorem** says a conditionally convergent series can be reordered to converge to *any* real number, or to diverge, whereas an absolutely convergent series has the same sum under every rearrangement. So sums of economic quantities that must not depend on the order of summation (aggregating over infinitely many goods or periods) should be absolutely convergent.

> **Example 9 (infinite-horizon utility).** Let $$u : X \to \mathbb{R}$$ be bounded, $$\lvert u \rvert \le M$$, and $$0 \le \beta < 1$$. Then $$\sum_t \beta^t u(c_t)$$ converges absolutely for every plan $$(c_t)$$, since $$\lvert \beta^t u(c_t) \rvert \le M \beta^t$$ and the geometric series converges. Moreover $$\big\lvert \sum_t \beta^t u(c_t) \big\rvert \le M/(1-\beta)$$ uniformly in the plan. This is the standing assumption behind dynamic programming (bounded returns, discounting), and its violation (for example $$u(c) = \ln c$$ unbounded, or $$\beta = 1$$) is why one then needs extra arguments such as overtaking criteria or truncation.

---

## Exercises

1. Prove from the definition: (a) $$\dfrac{n}{n^2+1} \to 0$$; (b) $$\sqrt{n+1} - \sqrt{n} \to 0$$; (c) $$\sqrt[n]{n} \to 1$$ (hint: write $$n^{1/n} = 1 + h_n$$ and use the binomial theorem to bound $$h_n$$).
2. Show that if $$x_n \to L$$ then $$\lvert x_n \rvert \to \lvert L \rvert$$, and give a counterexample to the converse. When is the converse true?
3. Let $$x_1 = 1$$, $$x_{n+1} = \sqrt{2 + x_n}$$. Prove $$(x_n)$$ is increasing and bounded above by $$2$$, hence converges, and find the limit.
4. Prove that if $$(x_n)$$ is bounded and every convergent subsequence has the same limit $$L$$, then $$x_n \to L$$. (Hint: otherwise there is $$\varepsilon$$ and a subsequence staying $$\varepsilon$$ away from $$L$$; apply Bolzano–Weierstrass.)
5. Compute $$\limsup$$ and $$\liminf$$ of $$x_n = (-1)^n (1 + 1/n)$$ and of $$x_n = \sin(n\pi/2)$$.
6. Decide convergence: (a) $$\sum \dfrac{n}{2^n}$$; (b) $$\sum \dfrac{n!}{n^n}$$; (c) $$\sum \dfrac{1}{\sqrt{n}}$$; (d) $$\sum \dfrac{(-1)^n}{n}$$; (e) $$\sum \dfrac{1}{n \ln n}$$ (starting at $$n = 2$$; compare with an integral or condense).
7. **Economics.** A consumer lives for ever and receives $$y_t = y(1+g)^t$$ with $$g < r$$. Compute the present value of the income stream at discount rate $$r$$ and state the condition for convergence. What happens to the formula when $$g \ge r$$ (compare the no-Ponzi condition)?
8. Show that in the Solow model $$k_{t+1} = s A k_t^{\alpha} + (1-\delta)k_t$$ starting from any $$k_0 > 0$$, the sequence $$(k_t)$$ is monotone and bounded, and identify its limit. (Cases $$k_0 < k^*$$ and $$k_0 > k^*$$.)
9. Let $$(x_n)$$ satisfy $$\lvert x_{n+1} - x_n \rvert \le 2^{-n}$$ for every $$n$$. Prove $$(x_n)$$ is Cauchy, hence convergent, without knowing its limit.

*Hints.* (3) Induction: if $$x_n < 2$$ then $$x_{n+1} = \sqrt{2 + x_n} < \sqrt 4 = 2$$; and $$x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(1 + x_n) > 0$$. Limit $$L = \sqrt{2 + L}$$, so $$L = 2$$. (6) (a), (b) ratio test; (c) $$p$$-series with $$p = 1/2$$ diverges; (d) alternating series test; (e) diverges (condensation: $$\sum 2^k a_{2^k} = \sum 1/(k \ln 2)$$). (7) $$\sum_t (1+g)^t/(1+r)^t\,y = y(1+r)/(r-g)$$ if $$g < r$$.
