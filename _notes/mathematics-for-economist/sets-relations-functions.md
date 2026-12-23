---
layout: single
title: "Sets, Relations and Functions"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "II. Sets, functions and the real line"
toc: true
order: 12
---

Everything in economic theory is stated in the language of sets. A consumption bundle is an element of a set, a preference is a relation on a set, a demand function is a function between sets, and a best-response correspondence is a relation that is not quite a function. This note fixes that language precisely. If you are comfortable with logic (the previous part), nothing here needs more than careful reading, but the proofs are written out because the habit of proving small facts is what makes the later material, analysis and linear algebra, readable.

**Books for this note.** Halmos, *Naive Set Theory* (short, exact); Velleman, *How to Prove It*; Munkres, *Topology*, Chapter 1 (the clearest account of relations and functions for later analysis); Rudin, *Principles of Mathematical Analysis*, Chapter 2 (first pages).

---

## 1. Sets

A **set** is a collection of objects, called its **elements** or **members**. We write $$x \in A$$ for "$$x$$ is an element of $$A$$" and $$x \notin A$$ for its negation. We do not define "set" further; we say how sets behave.

> **Axiom (extensionality).** Two sets are equal if and only if they have the same elements: $$A = B \iff (\forall x)\,(x \in A \iff x \in B)$$.

This single rule is why almost every proof that two sets are equal has the same shape: take an arbitrary $$x$$, show $$x \in A \Rightarrow x \in B$$, then show $$x \in B \Rightarrow x \in A$$.

**Ways of writing a set.** By listing, $$\{1,2,3\}$$, or by a defining property, $$\{x \in X : P(x)\}$$, read "the set of all $$x$$ in $$X$$ such that $$P(x)$$". The $$X$$ in front matters. Writing $$\{x : x \notin x\}$$ with no ambient set leads to Russell's paradox (the "set of all sets that are not members of themselves" would contain itself if and only if it did not). Always carve a set out of a set you already have.

**Standard sets.**

| Symbol | Meaning |
|---|---|
| $$\mathbb{N}$$ | natural numbers $$1,2,3,\dots$$ (some authors include $$0$$; say which you use) |
| $$\mathbb{Z}$$ | integers |
| $$\mathbb{Q}$$ | rational numbers $$p/q$$ with $$p,q \in \mathbb{Z}$$, $$q \neq 0$$ |
| $$\mathbb{R}$$ | real numbers |
| $$\mathbb{R}^n$$ | ordered $$n$$-tuples of real numbers |
| $$\emptyset$$ | the empty set, the set with no elements |

**Subsets.** $$A \subseteq B$$ means every element of $$A$$ is an element of $$B$$. Then $$A = B$$ exactly when $$A \subseteq B$$ and $$B \subseteq A$$, which is extensionality restated. $$A \subset B$$ is used by some authors for "proper subset"; we write $$A \subsetneq B$$ for that. The empty set is a subset of every set (the statement "$$x \in \emptyset \Rightarrow x \in A$$" is vacuously true), and there is only one empty set (two sets with no elements have the same elements, so are equal).

**Power set.** $$\mathcal{P}(A)$$ is the set of all subsets of $$A$$. If $$A$$ has $$n$$ elements then $$\mathcal{P}(A)$$ has $$2^n$$ elements (each element is in or out of a subset). For example $$\mathcal{P}(\{a,b\}) = \{\emptyset, \{a\}, \{b\}, \{a,b\}\}$$.

---

## 2. Operations on sets

Fix a universe $$X$$ and let $$A, B \subseteq X$$.

| Operation | Definition |
|---|---|
| union | $$A \cup B = \{x : x \in A \text{ or } x \in B\}$$ |
| intersection | $$A \cap B = \{x : x \in A \text{ and } x \in B\}$$ |
| difference | $$A \setminus B = \{x \in A : x \notin B\}$$ |
| complement | $$A^c = X \setminus A$$ |
| symmetric difference | $$A \triangle B = (A \setminus B) \cup (B \setminus A)$$ |

Two sets are **disjoint** if $$A \cap B = \emptyset$$.

> **Theorem 1 (De Morgan's laws).** For $$A, B \subseteq X$$: $$(A \cup B)^c = A^c \cap B^c$$ and $$(A \cap B)^c = A^c \cup B^c$$.
>
> *Proof of the first.* Take $$x \in X$$. Then $$x \in (A \cup B)^c$$ iff it is not true that ($$x \in A$$ or $$x \in B$$), iff ($$x \notin A$$ and $$x \notin B$$), iff $$x \in A^c \cap B^c$$. Every step is a logical equivalence, so the sets have the same elements. The second law is identical with "and" and "or" exchanged. $$\blacksquare$$

Notice that the proof is the logical De Morgan law, line by line. Set identities are logical identities in disguise: $$\cup$$ is $$\lor$$, $$\cap$$ is $$\land$$, complement is $$\lnot$$, $$\subseteq$$ is $$\Rightarrow$$.

> **Theorem 2 (distributive laws).** $$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$$ and $$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$$.
>
> *Proof of the first.* ($$\subseteq$$) Let $$x \in A \cap (B \cup C)$$. Then $$x \in A$$ and ($$x \in B$$ or $$x \in C$$). In the first case $$x \in A \cap B$$; in the second $$x \in A \cap C$$. Either way $$x \in (A \cap B) \cup (A \cap C)$$. ($$\supseteq$$) If $$x \in A \cap B$$ then $$x \in A$$ and $$x \in B \subseteq B \cup C$$, so $$x \in A \cap (B \cup C)$$; the case $$x \in A \cap C$$ is the same. $$\blacksquare$$

### Indexed families

Often there are infinitely many sets. Let $$I$$ be an **index set** and let $$A_i \subseteq X$$ for each $$i \in I$$. Define

$$\bigcup_{i \in I} A_i = \{x : x \in A_i \text{ for at least one } i \in I\}, \qquad \bigcap_{i \in I} A_i = \{x : x \in A_i \text{ for every } i \in I\}.$$

The quantifiers are the whole point: union is "there exists $$i$$", intersection is "for all $$i$$". De Morgan's laws extend with exactly the quantifier duality $$\lnot\exists = \forall\lnot$$:

$$\Big(\bigcup_{i} A_i\Big)^c = \bigcap_{i} A_i^c, \qquad \Big(\bigcap_{i} A_i\Big)^c = \bigcup_{i} A_i^c.$$

> **Example.** Let $$A_n = (0, 1/n)$$ for $$n \in \mathbb{N}$$. Then $$\bigcup_n A_n = (0,1)$$ and $$\bigcap_n A_n = \emptyset$$. For the intersection: if $$x > 0$$, choose $$n > 1/x$$ so $$x \notin A_n$$; and $$x \le 0$$ is in no $$A_n$$ at all. Contrast $$B_n = [0, 1/n)$$, for which $$\bigcap_n B_n = \{0\}$$. Infinite intersections of open sets need not be open, and this is one of the reasons topology is more delicate than finite set algebra (Part II, later notes).

---

## 3. Products and relations

**Ordered pairs.** The pair $$(a,b)$$ is not the set $$\{a,b\}$$ since order matters: $$(a,b) = (c,d)$$ iff $$a = c$$ and $$b = d$$. (It can be defined as the set $$\{\{a\},\{a,b\}\}$$, which has this property. Nobody needs to remember that, only that pairs behave as stated.)

**Cartesian product.** $$A \times B = \{(a,b) : a \in A,\ b \in B\}$$. More generally $$A_1 \times \dots \times A_n$$ is the set of $$n$$-tuples. $$\mathbb{R}^n = \mathbb{R} \times \dots \times \mathbb{R}$$, and a consumption set in an economy with $$n$$ goods is typically a subset of $$\mathbb{R}^n_{+}$$.

> **Definition (relation).** A **relation from $$A$$ to $$B$$** is a subset $$R \subseteq A \times B$$. We write $$a \,R\, b$$ for $$(a,b) \in R$$. A **relation on $$A$$** is a subset of $$A \times A$$.

This is how "$$<$$" on $$\mathbb{R}$$ is made precise: it is the set $$\{(x,y) \in \mathbb{R}^2 : x < y\}$$. A preference is a subset of $$X \times X$$, namely the pairs $$(x,y)$$ with "$$x$$ is at least as good as $$y$$".

### Properties of a relation $$R$$ on $$A$$

| Property | Meaning |
|---|---|
| reflexive | $$a \,R\, a$$ for all $$a \in A$$ |
| irreflexive | $$a \,R\, a$$ for no $$a \in A$$ |
| symmetric | $$a \,R\, b \Rightarrow b \,R\, a$$ |
| antisymmetric | $$a \,R\, b$$ and $$b \,R\, a \Rightarrow a = b$$ |
| transitive | $$a \,R\, b$$ and $$b \,R\, c \Rightarrow a \,R\, c$$ |
| complete (total) | for all $$a, b$$: $$a \,R\, b$$ or $$b \,R\, a$$ |

Notice that "symmetric" and "antisymmetric" are not opposites: equality is both; "$$<$$" is neither reflexive nor symmetric but is antisymmetric (vacuously).

### Equivalence relations

> **Definition.** A relation $$\sim$$ on $$A$$ is an **equivalence relation** if it is reflexive, symmetric and transitive. The **equivalence class** of $$a$$ is $$[a] = \{x \in A : x \sim a\}$$.

> **Example.** On $$\mathbb{Z}$$, $$a \sim b$$ iff $$n$$ divides $$a - b$$ (congruence modulo $$n$$). Reflexive: $$n \mid 0$$. Symmetric: $$n \mid (a-b) \Rightarrow n \mid (b-a)$$. Transitive: $$a - c = (a-b) + (b-c)$$. The classes are the $$n$$ residue classes $$[0],[1],\dots,[n-1]$$.

> **Example (economics).** For a preference relation $$\succsim$$, define indifference by $$x \sim y$$ iff $$x \succsim y$$ and $$y \succsim x$$. This is an equivalence relation, and its classes are the **indifference sets** (indifference curves in $$\mathbb{R}^2$$).

A **partition** of $$A$$ is a family of nonempty, pairwise disjoint subsets whose union is $$A$$.

> **Theorem 3 (equivalence relations and partitions).** If $$\sim$$ is an equivalence relation on $$A$$, the equivalence classes form a partition of $$A$$. Conversely every partition of $$A$$ defines an equivalence relation ("lie in the same block") whose classes are the blocks.
>
> *Proof.* Let $$\sim$$ be an equivalence relation. Each class is nonempty since $$a \in [a]$$ by reflexivity, and the classes cover $$A$$ for the same reason. It remains to show that two classes are either equal or disjoint. Suppose $$[a] \cap [b] \neq \emptyset$$, say $$z \in [a] \cap [b]$$, so $$z \sim a$$ and $$z \sim b$$. By symmetry and transitivity, $$a \sim b$$. Now if $$x \in [a]$$ then $$x \sim a \sim b$$, so $$x \in [b]$$; hence $$[a] \subseteq [b]$$, and by symmetry of the argument $$[b] \subseteq [a]$$. So $$[a] = [b]$$. For the converse, define $$a \sim b$$ iff $$a$$ and $$b$$ lie in the same block; reflexivity, symmetry and transitivity are immediate, and the class of $$a$$ is the block containing $$a$$. $$\blacksquare$$

The set of classes is written $$A/{\sim}$$ and called the **quotient set**. Passing to a quotient is the formal version of "identify things that are equivalent for our purposes", for instance treating bundles on the same indifference curve as the same.

### Orders and preferences

> **Definition.** A relation $$\preceq$$ on $$A$$ is a **partial order** if it is reflexive, antisymmetric and transitive. It is a **total order** (or linear order) if it is also complete. A **preorder** is reflexive and transitive.

&#8203;$$\le$$ on $$\mathbb{R}$$ is a total order. $$\subseteq$$ on $$\mathcal{P}(X)$$ is a partial order that is not total when $$X$$ has two or more elements ($$\{a\}$$ and $$\{b\}$$ are incomparable). Divisibility on $$\mathbb{N}$$ is a partial order. Componentwise order on $$\mathbb{R}^n$$ ($$x \le y$$ iff $$x_i \le y_i$$ for all $$i$$) is a partial order, and the reason many economic statements are made "for each good" and not "for the bundle".

> **Remark (rational preferences).** In consumer theory a preference $$\succsim$$ on a consumption set $$X$$ is called **rational** if it is complete and transitive, in other words a complete preorder. Completeness says any two bundles can be compared; transitivity rules out cycles. Antisymmetry is *not* required, because two distinct bundles may be indifferent. Utility representation theory asks when such a relation can be written as $$x \succsim y \iff u(x) \ge u(y)$$ for a function $$u : X \to \mathbb{R}$$. Completeness and transitivity are necessary; for uncountable $$X$$ they are not sufficient (the lexicographic order on $$\mathbb{R}^2$$ is complete and transitive but has no utility representation, which you can revisit after the notes on cardinality and topology).

---

## 4. Functions

> **Definition.** A **function** $$f : A \to B$$ is a relation $$f \subseteq A \times B$$ such that for every $$a \in A$$ there is **exactly one** $$b \in B$$ with $$(a,b) \in f$$. We write $$b = f(a)$$. $$A$$ is the **domain**, $$B$$ the **codomain**, and the **range** (or image) is $$f(A) = \{f(a) : a \in A\}$$.

Two requirements hide in "exactly one": *existence* (every input has an output) and *uniqueness* (no input has two outputs). A function is not just a formula; $$f(x) = x^2$$ on $$\mathbb{R}$$ and on $$[0,\infty)$$ are different functions (different domains), and $$f : \mathbb{R} \to \mathbb{R}$$ versus $$f : \mathbb{R} \to [0,\infty)$$ differ in their codomain, which matters for surjectivity.

**Image and preimage.** For $$S \subseteq A$$ and $$T \subseteq B$$:

$$f(S) = \{f(a) : a \in S\}, \qquad f^{-1}(T) = \{a \in A : f(a) \in T\}.$$

&#8203;$$f^{-1}(T)$$ is the **preimage** and is defined for any function, invertible or not. (The notation does not mean $$f$$ has an inverse.)

> **Theorem 4 (images and preimages).** Let $$f : A \to B$$, $$S_i \subseteq A$$, $$T_i \subseteq B$$. Then
>
> 1. &#8203;$$f\big(\bigcup_i S_i\big) = \bigcup_i f(S_i)$$, but $$f\big(\bigcap_i S_i\big) \subseteq \bigcap_i f(S_i)$$ with equality in general only if $$f$$ is injective.
> 2. &#8203;$$f^{-1}\big(\bigcup_i T_i\big) = \bigcup_i f^{-1}(T_i)$$ and $$f^{-1}\big(\bigcap_i T_i\big) = \bigcap_i f^{-1}(T_i)$$.
> 3. &#8203;$$f^{-1}(T^c) = \big(f^{-1}(T)\big)^c$$.
>
> *Proof of the preimage–intersection identity.* $$a \in f^{-1}(\bigcap_i T_i)$$ iff $$f(a) \in \bigcap_i T_i$$ iff $$f(a) \in T_i$$ for every $$i$$ iff $$a \in f^{-1}(T_i)$$ for every $$i$$ iff $$a \in \bigcap_i f^{-1}(T_i)$$. The other identities are the same chain of equivalences. For the failure of equality in the image of an intersection: $$f(x) = x^2$$ on $$\mathbb{R}$$, $$S_1 = \{-1\}$$, $$S_2 = \{1\}$$ give $$f(S_1 \cap S_2) = \emptyset$$ but $$f(S_1) \cap f(S_2) = \{1\}$$. $$\blacksquare$$

Preimages commute with *all* set operations; images commute only with unions. That asymmetry is why continuity (Part II, later) is defined with preimages: "the preimage of every open set is open" works cleanly in a way "the image of every open set is open" does not.

### Injective, surjective, bijective

| Term | Meaning |
|---|---|
| injective (one-to-one) | $$f(a) = f(a') \Rightarrow a = a'$$ |
| surjective (onto) | for every $$b \in B$$ there is $$a \in A$$ with $$f(a) = b$$, i.e. $$f(A) = B$$ |
| bijective | both |

> **Example.** $$f(x) = e^x$$ is injective but not surjective as a map $$\mathbb{R} \to \mathbb{R}$$ (nothing maps to $$-1$$); as a map $$\mathbb{R} \to (0,\infty)$$ it is a bijection. $$f(x) = x^3 - x$$ is surjective but not injective ($$f(-1) = f(0) = f(1) = 0$$).

### Composition and inverses

For $$f : A \to B$$ and $$g : B \to C$$ the **composition** $$g \circ f : A \to C$$ is $$(g\circ f)(a) = g(f(a))$$. Composition is associative but not commutative. The **identity** $$\mathrm{id}_A(a) = a$$.

> **Theorem 5 (inverse function).** $$f : A \to B$$ has a function $$g : B \to A$$ with $$g \circ f = \mathrm{id}_A$$ and $$f \circ g = \mathrm{id}_B$$ if and only if $$f$$ is bijective. Such $$g$$ is unique and is denoted $$f^{-1}$$.
>
> *Proof.* If $$f$$ is bijective, for each $$b \in B$$ surjectivity gives some $$a$$ with $$f(a) = b$$ and injectivity makes it unique; define $$g(b) = a$$. Then $$f(g(b)) = b$$ and $$g(f(a)) = a$$. Conversely, suppose such $$g$$ exists. If $$f(a) = f(a')$$ then $$a = g(f(a)) = g(f(a')) = a'$$, so $$f$$ is injective; and for any $$b$$, $$b = f(g(b))$$ is in the range, so $$f$$ is surjective. Uniqueness: if $$g, g'$$ both work, $$g = g \circ (f \circ g') = (g \circ f) \circ g' = g'$$. $$\blacksquare$$

One-sided versions are useful. $$f$$ is injective iff it has a **left inverse** ($$g \circ f = \mathrm{id}_A$$, when $$A \neq \emptyset$$); $$f$$ is surjective iff it has a **right inverse** ($$f \circ g = \mathrm{id}_B$$). The second statement requires choosing one preimage for each $$b$$, which for infinite $$B$$ is an appeal to the **axiom of choice** (it says that from any family of nonempty sets you can choose one element from each). You will meet this axiom implicitly in many existence proofs. In linear algebra the same two statements become "full column rank" and "full row rank".

### Sequences and families as functions

A **sequence** in $$X$$ is a function $$x : \mathbb{N} \to X$$, written $$(x_n)$$. A family $$(A_i)_{i \in I}$$ of sets is a function from $$I$$ to subsets of $$X$$. A vector in $$\mathbb{R}^n$$ is a function $$\{1,\dots,n\} \to \mathbb{R}$$. Treating all of these as functions makes later definitions (limit, basis, product) short.

### Correspondences

Economics constantly needs something that is *like* a function but is allowed to return a set. A **correspondence** $$\Gamma : A \rightrightarrows B$$ assigns to each $$a \in A$$ a nonempty subset $$\Gamma(a) \subseteq B$$. Equivalently it is a relation from $$A$$ to $$B$$ in which every $$a$$ is related to at least one $$b$$; drop the uniqueness requirement and you have a correspondence. Examples are the budget correspondence $$p, w \mapsto \{x : p\cdot x \le w\}$$, the demand correspondence when preferences are not strictly convex, and the best-response correspondence of a player in a game, whose fixed points are the Nash equilibria. Existence of those fixed points (Kakutani's theorem) is proved in a later note.

---

## 5. Where this goes next

* Relations and functions give the equivalence of "$$f$$ is a bijection $$A \to B$$" and "$$A$$ and $$B$$ have the same size", which is the definition of cardinality in the next note.
* Preimages and unions of families are the language of topology: open sets, closed sets and continuity.
* Orders lead to the supremum and the completeness of $$\mathbb{R}$$, treated in the note on ordered sets and metric spaces.

---

## Exercises

1. Prove $$A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$$ using the element method, and then again using De Morgan and the identity $$A \setminus B = A \cap B^c$$.
2. Show $$A \subseteq B \iff A \cup B = B \iff A \cap B = A$$.
3. For the family $$A_n = [0, 1 - 1/n]$$ find $$\bigcup_n A_n$$ and $$\bigcap_n A_n$$. Then do the same for $$A_n = (-1/n, 1/n)$$.
4. Is the relation "$$a \sim b$$ iff $$\lvert a - b \rvert < 1$$" on $$\mathbb{R}$$ an equivalence relation? Find the property that fails and give a counterexample.
5. On $$\mathbb{R}^2$$ define $$(x_1, y_1) \sim (x_2, y_2)$$ iff $$x_1^2 + y_1^2 = x_2^2 + y_2^2$$. Prove it is an equivalence relation and describe the classes geometrically.
6. Let $$f : A \to B$$, $$S \subseteq A$$, $$T \subseteq B$$. Prove $$S \subseteq f^{-1}(f(S))$$ and $$f(f^{-1}(T)) \subseteq T$$. When are these equalities? (Answer: the first for all $$S$$ iff $$f$$ is injective, the second for all $$T$$ iff $$f$$ is surjective.)
7. Prove that the composition of two injective functions is injective, and of two surjective functions is surjective. Suppose $$g \circ f$$ is injective; which of $$f, g$$ must be injective? Suppose $$g \circ f$$ is surjective; which must be surjective?
8. Show that the lexicographic order on $$\mathbb{R}^2$$, defined by $$(x_1,y_1) \succ (x_2,y_2)$$ iff $$x_1 > x_2$$, or $$x_1 = x_2$$ and $$y_1 > y_2$$, is complete and transitive. (Its failure to have a utility representation is shown after the note on cardinality.)
9. **Economics.** A consumer's preference on $$X = \mathbb{R}^2_+$$ is $$x \succsim y$$ iff $$\min\{x_1,x_2\} \ge \min\{y_1,y_2\}$$ (perfect complements). Show $$\succsim$$ is complete and transitive, and describe its indifference classes.

*Hints.* (4) Take $$a=0$$, $$b=0.6$$, $$c=1.2$$: transitivity fails. (6) For the first, injectivity gives that anything mapping into $$f(S)$$ comes from $$S$$. (7) $$g \circ f$$ injective forces $$f$$ injective; $$g \circ f$$ surjective forces $$g$$ surjective.
