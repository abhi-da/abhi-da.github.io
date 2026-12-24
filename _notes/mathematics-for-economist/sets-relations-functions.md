---
layout: single
title: "Chapter 2. Sets, Relations, Functions and Cardinality"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "II. Real analysis"
toc: true
order: 4
---

Sets and functions are the common language of analysis, linear algebra and economic theory. Section 1 builds sets, relations (including equivalence relations and preference orderings) and functions. Section 2 compares sizes of infinite sets and proves that the real numbers cannot be listed.

**Books.** Halmos, *Naive Set Theory*; Munkres, *Topology*, Chapter 1; Rudin, *Principles of Mathematical Analysis*, Chapter 2 (first sections); Tao, *Analysis I*, Chapters 3 and 8.

---

## Sets, Relations and Functions

Everything in economic theory is stated in the language of sets. A consumption bundle is an element of a set, a preference is a relation on a set, a demand function is a function between sets, and a best-response correspondence is a relation that is not quite a function. This note fixes that language precisely. If you are comfortable with logic (the previous part), nothing here needs more than careful reading, but the proofs are written out because the habit of proving small facts is what makes the later material, analysis and linear algebra, readable.

**Books for this section.** Halmos, *Naive Set Theory* (short, exact); Velleman, *How to Prove It*; Munkres, *Topology*, Chapter 1 (the clearest account of relations and functions for later analysis); Rudin, *Principles of Mathematical Analysis*, Chapter 2 (first pages).

---

### 1. Sets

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

### 2. Operations on sets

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

#### Indexed families

Often there are infinitely many sets. Let $$I$$ be an **index set** and let $$A_i \subseteq X$$ for each $$i \in I$$. Define

$$\bigcup_{i \in I} A_i = \{x : x \in A_i \text{ for at least one } i \in I\}, \qquad \bigcap_{i \in I} A_i = \{x : x \in A_i \text{ for every } i \in I\}.$$

The quantifiers are the whole point: union is "there exists $$i$$", intersection is "for all $$i$$". De Morgan's laws extend with exactly the quantifier duality $$\lnot\exists = \forall\lnot$$:

$$\Big(\bigcup_{i} A_i\Big)^c = \bigcap_{i} A_i^c, \qquad \Big(\bigcap_{i} A_i\Big)^c = \bigcup_{i} A_i^c.$$

> **Example.** Let $$A_n = (0, 1/n)$$ for $$n \in \mathbb{N}$$. Then $$\bigcup_n A_n = (0,1)$$ and $$\bigcap_n A_n = \emptyset$$. For the intersection: if $$x > 0$$, choose $$n > 1/x$$ so $$x \notin A_n$$; and $$x \le 0$$ is in no $$A_n$$ at all. Contrast $$B_n = [0, 1/n)$$, for which $$\bigcap_n B_n = \{0\}$$. Infinite intersections of open sets need not be open, and this is one of the reasons topology is more delicate than finite set algebra (Part II, later notes).

---

### 3. Products and relations

**Ordered pairs.** The pair $$(a,b)$$ is not the set $$\{a,b\}$$ since order matters: $$(a,b) = (c,d)$$ iff $$a = c$$ and $$b = d$$. (It can be defined as the set $$\{\{a\},\{a,b\}\}$$, which has this property. Nobody needs to remember that, only that pairs behave as stated.)

**Cartesian product.** $$A \times B = \{(a,b) : a \in A,\ b \in B\}$$. More generally $$A_1 \times \dots \times A_n$$ is the set of $$n$$-tuples. $$\mathbb{R}^n = \mathbb{R} \times \dots \times \mathbb{R}$$, and a consumption set in an economy with $$n$$ goods is typically a subset of $$\mathbb{R}^n_{+}$$.

> **Definition (relation).** A **relation from $$A$$ to $$B$$** is a subset $$R \subseteq A \times B$$. We write $$a \,R\, b$$ for $$(a,b) \in R$$. A **relation on $$A$$** is a subset of $$A \times A$$.

This is how "$$<$$" on $$\mathbb{R}$$ is made precise: it is the set $$\{(x,y) \in \mathbb{R}^2 : x < y\}$$. A preference is a subset of $$X \times X$$, namely the pairs $$(x,y)$$ with "$$x$$ is at least as good as $$y$$".

#### Properties of a relation $$R$$ on $$A$$

| Property | Meaning |
|---|---|
| reflexive | $$a \,R\, a$$ for all $$a \in A$$ |
| irreflexive | $$a \,R\, a$$ for no $$a \in A$$ |
| symmetric | $$a \,R\, b \Rightarrow b \,R\, a$$ |
| antisymmetric | $$a \,R\, b$$ and $$b \,R\, a \Rightarrow a = b$$ |
| transitive | $$a \,R\, b$$ and $$b \,R\, c \Rightarrow a \,R\, c$$ |
| complete (total) | for all $$a, b$$: $$a \,R\, b$$ or $$b \,R\, a$$ |

Notice that "symmetric" and "antisymmetric" are not opposites: equality is both; "$$<$$" is neither reflexive nor symmetric but is antisymmetric (vacuously).

#### Equivalence relations

> **Definition.** A relation $$\sim$$ on $$A$$ is an **equivalence relation** if it is reflexive, symmetric and transitive. The **equivalence class** of $$a$$ is $$[a] = \{x \in A : x \sim a\}$$.

> **Example.** On $$\mathbb{Z}$$, $$a \sim b$$ iff $$n$$ divides $$a - b$$ (congruence modulo $$n$$). Reflexive: $$n \mid 0$$. Symmetric: $$n \mid (a-b) \Rightarrow n \mid (b-a)$$. Transitive: $$a - c = (a-b) + (b-c)$$. The classes are the $$n$$ residue classes $$[0],[1],\dots,[n-1]$$.

> **Example (economics).** For a preference relation $$\succsim$$, define indifference by $$x \sim y$$ iff $$x \succsim y$$ and $$y \succsim x$$. This is an equivalence relation, and its classes are the **indifference sets** (indifference curves in $$\mathbb{R}^2$$).

A **partition** of $$A$$ is a family of nonempty, pairwise disjoint subsets whose union is $$A$$.

> **Theorem 3 (equivalence relations and partitions).** If $$\sim$$ is an equivalence relation on $$A$$, the equivalence classes form a partition of $$A$$. Conversely every partition of $$A$$ defines an equivalence relation ("lie in the same block") whose classes are the blocks.
>
> *Proof.* Let $$\sim$$ be an equivalence relation. Each class is nonempty since $$a \in [a]$$ by reflexivity, and the classes cover $$A$$ for the same reason. It remains to show that two classes are either equal or disjoint. Suppose $$[a] \cap [b] \neq \emptyset$$, say $$z \in [a] \cap [b]$$, so $$z \sim a$$ and $$z \sim b$$. By symmetry and transitivity, $$a \sim b$$. Now if $$x \in [a]$$ then $$x \sim a \sim b$$, so $$x \in [b]$$; hence $$[a] \subseteq [b]$$, and by symmetry of the argument $$[b] \subseteq [a]$$. So $$[a] = [b]$$. For the converse, define $$a \sim b$$ iff $$a$$ and $$b$$ lie in the same block; reflexivity, symmetry and transitivity are immediate, and the class of $$a$$ is the block containing $$a$$. $$\blacksquare$$

The set of classes is written $$A/{\sim}$$ and called the **quotient set**. Passing to a quotient is the formal version of "identify things that are equivalent for our purposes", for instance treating bundles on the same indifference curve as the same.

#### Orders and preferences

> **Definition.** A relation $$\preceq$$ on $$A$$ is a **partial order** if it is reflexive, antisymmetric and transitive. It is a **total order** (or linear order) if it is also complete. A **preorder** is reflexive and transitive.

&#8203;$$\le$$ on $$\mathbb{R}$$ is a total order. $$\subseteq$$ on $$\mathcal{P}(X)$$ is a partial order that is not total when $$X$$ has two or more elements ($$\{a\}$$ and $$\{b\}$$ are incomparable). Divisibility on $$\mathbb{N}$$ is a partial order. Componentwise order on $$\mathbb{R}^n$$ ($$x \le y$$ iff $$x_i \le y_i$$ for all $$i$$) is a partial order, and the reason many economic statements are made "for each good" and not "for the bundle".

> **Remark (rational preferences).** In consumer theory a preference $$\succsim$$ on a consumption set $$X$$ is called **rational** if it is complete and transitive, in other words a complete preorder. Completeness says any two bundles can be compared; transitivity rules out cycles. Antisymmetry is *not* required, because two distinct bundles may be indifferent. Utility representation theory asks when such a relation can be written as $$x \succsim y \iff u(x) \ge u(y)$$ for a function $$u : X \to \mathbb{R}$$. Completeness and transitivity are necessary; for uncountable $$X$$ they are not sufficient (the lexicographic order on $$\mathbb{R}^2$$ is complete and transitive but has no utility representation, which you can revisit after the notes on cardinality and topology).

---

### 4. Functions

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

#### Injective, surjective, bijective

| Term | Meaning |
|---|---|
| injective (one-to-one) | $$f(a) = f(a') \Rightarrow a = a'$$ |
| surjective (onto) | for every $$b \in B$$ there is $$a \in A$$ with $$f(a) = b$$, i.e. $$f(A) = B$$ |
| bijective | both |

> **Example.** $$f(x) = e^x$$ is injective but not surjective as a map $$\mathbb{R} \to \mathbb{R}$$ (nothing maps to $$-1$$); as a map $$\mathbb{R} \to (0,\infty)$$ it is a bijection. $$f(x) = x^3 - x$$ is surjective but not injective ($$f(-1) = f(0) = f(1) = 0$$).

#### Composition and inverses

For $$f : A \to B$$ and $$g : B \to C$$ the **composition** $$g \circ f : A \to C$$ is $$(g\circ f)(a) = g(f(a))$$. Composition is associative but not commutative. The **identity** $$\mathrm{id}_A(a) = a$$.

> **Theorem 5 (inverse function).** $$f : A \to B$$ has a function $$g : B \to A$$ with $$g \circ f = \mathrm{id}_A$$ and $$f \circ g = \mathrm{id}_B$$ if and only if $$f$$ is bijective. Such $$g$$ is unique and is denoted $$f^{-1}$$.
>
> *Proof.* If $$f$$ is bijective, for each $$b \in B$$ surjectivity gives some $$a$$ with $$f(a) = b$$ and injectivity makes it unique; define $$g(b) = a$$. Then $$f(g(b)) = b$$ and $$g(f(a)) = a$$. Conversely, suppose such $$g$$ exists. If $$f(a) = f(a')$$ then $$a = g(f(a)) = g(f(a')) = a'$$, so $$f$$ is injective; and for any $$b$$, $$b = f(g(b))$$ is in the range, so $$f$$ is surjective. Uniqueness: if $$g, g'$$ both work, $$g = g \circ (f \circ g') = (g \circ f) \circ g' = g'$$. $$\blacksquare$$

One-sided versions are useful. $$f$$ is injective iff it has a **left inverse** ($$g \circ f = \mathrm{id}_A$$, when $$A \neq \emptyset$$); $$f$$ is surjective iff it has a **right inverse** ($$f \circ g = \mathrm{id}_B$$). The second statement requires choosing one preimage for each $$b$$, which for infinite $$B$$ is an appeal to the **axiom of choice** (it says that from any family of nonempty sets you can choose one element from each). You will meet this axiom implicitly in many existence proofs. In linear algebra the same two statements become "full column rank" and "full row rank".

#### Sequences and families as functions

A **sequence** in $$X$$ is a function $$x : \mathbb{N} \to X$$, written $$(x_n)$$. A family $$(A_i)_{i \in I}$$ of sets is a function from $$I$$ to subsets of $$X$$. A vector in $$\mathbb{R}^n$$ is a function $$\{1,\dots,n\} \to \mathbb{R}$$. Treating all of these as functions makes later definitions (limit, basis, product) short.

#### Correspondences

Economics constantly needs something that is *like* a function but is allowed to return a set. A **correspondence** $$\Gamma : A \rightrightarrows B$$ assigns to each $$a \in A$$ a nonempty subset $$\Gamma(a) \subseteq B$$. Equivalently it is a relation from $$A$$ to $$B$$ in which every $$a$$ is related to at least one $$b$$; drop the uniqueness requirement and you have a correspondence. Examples are the budget correspondence $$p, w \mapsto \{x : p\cdot x \le w\}$$, the demand correspondence when preferences are not strictly convex, and the best-response correspondence of a player in a game, whose fixed points are the Nash equilibria. Existence of those fixed points (Kakutani's theorem) is proved in a later note.

---

### 5. Where this goes next

* Relations and functions give the equivalence of "$$f$$ is a bijection $$A \to B$$" and "$$A$$ and $$B$$ have the same size", which is the definition of cardinality in the next note.
* Preimages and unions of families are the language of topology: open sets, closed sets and continuity.
* Orders lead to the supremum and the completeness of $$\mathbb{R}$$, treated in the note on ordered sets and metric spaces.

---

### Exercises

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


---

## Cardinality and Countable Sets

How do you compare the sizes of infinite sets? Counting does not work, but *matching* does: two finite sets have the same number of elements exactly when their elements can be paired off one-to-one with none left over. Cantor's insight was to take that as the definition of "same size" for every set. The consequences are surprising (there are as many even numbers as natural numbers; there are strictly more real numbers than rational numbers) and they are used directly in economic theory: in the existence of utility functions, in what a "continuum of agents" means, and in the difference between a sequence space and a function space.

**Books.** Halmos, *Naive Set Theory*, §§ 21–25; Rudin, *Principles of Mathematical Analysis*, Chapter 2 (the first sections); Tao, *Analysis I*, Chapter 8; Abbott, *Understanding Analysis*, Section 1.5.

*Prerequisite: Section 1 (functions; injective, surjective, bijective).*

---

### 1. Same size

> **Definition.** Sets $$A$$ and $$B$$ are **equinumerous**, written $$A \sim B$$, if there is a bijection $$f : A \to B$$.

Because the inverse of a bijection is a bijection and a composition of bijections is a bijection, $$\sim$$ behaves like an equivalence relation: $$A \sim A$$, $$A \sim B \Rightarrow B \sim A$$, and $$A \sim B,\ B \sim C \Rightarrow A \sim C$$. (It is an equivalence relation on any collection of sets; it is not a relation on a set of all sets, for the Russell reason of Section 1.)

> **Definition.** A set is **finite** if it is empty or equinumerous to $$\{1, \dots, n\}$$ for some $$n \in \mathbb{N}$$; otherwise it is **infinite**. A set is **countably infinite** if $$A \sim \mathbb{N}$$, **countable** if it is finite or countably infinite, and **uncountable** otherwise.

A countably infinite set can be written as a list $$a_1, a_2, a_3, \dots$$ in which each element appears exactly once. That is all a bijection $$\mathbb{N} \to A$$ is: an enumeration.

> **Example 1 (Hilbert's hotel).** $$\mathbb{N} \sim \{2,4,6,\dots\}$$ by $$n \mapsto 2n$$. A proper subset can be as large as the whole set. (This is a *characterisation* of infinite sets: Dedekind defined a set as infinite if it is equinumerous to a proper subset of itself.)
>
> **Example 2.** $$\mathbb{Z}$$ is countable: list $$0, -1, 1, -2, 2, -3, 3, \dots$$. The bijection is $$f(n) = n/2$$ for even $$n$$ and $$f(n) = -(n+1)/2$$ for odd $$n$$, from $$\mathbb{N}_0 \to \mathbb{Z}$$ (with $$\mathbb{N}_0$$ the naturals including $$0$$).

---

### 2. Countable sets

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

### 3. Uncountable sets

> **Theorem 4 (Cantor).** The set $$\{0,1\}^{\mathbb{N}}$$ of all infinite binary sequences is uncountable.
>
> *Proof (diagonal argument).* Suppose to the contrary that the sequences can be listed: $$s^{(1)}, s^{(2)}, s^{(3)}, \dots$$, with $$s^{(n)} = (s^{(n)}_1, s^{(n)}_2, \dots)$$. Define a new sequence $$t$$ by $$t_n = 1 - s^{(n)}_n$$. Then $$t$$ differs from $$s^{(n)}$$ in the $$n$$-th place for every $$n$$, so $$t$$ is not on the list, a contradiction. $$\blacksquare$$

The same device proves the theorem that matters for the real numbers.

> **Theorem 5.** $$\mathbb{R}$$ is uncountable. In fact $$(0,1)$$ is uncountable.
>
> *Proof.* Suppose $$(0,1)$$ is countable, list its elements, and write each in decimal expansion $$0.d_1 d_2 d_3 \dots$$ (using the expansion that does not end in all nines, to make it unique). Let $$x^{(n)}$$ be the $$n$$-th number and $$d^{(n)}_k$$ its $$k$$-th digit. Build $$y = 0.e_1 e_2 \dots$$ with $$e_n = 5$$ if $$d^{(n)}_n \neq 5$$ and $$e_n = 6$$ if $$d^{(n)}_n = 5$$. Then $$y \in (0,1)$$, $$y$$ has no digit $$0$$ or $$9$$ (so no ambiguity of expansion), and $$y$$ differs from $$x^{(n)}$$ in the $$n$$-th digit, so $$y$$ is not on the list. Contradiction. Since $$(0,1) \subseteq \mathbb{R}$$ and subsets of countable sets are countable (Theorem 1), $$\mathbb{R}$$ is uncountable. $$\blacksquare$$

> **Corollary.** Transcendental numbers (real numbers that are not algebraic) exist, and in fact "almost all" real numbers are transcendental: the algebraic numbers are countable (Corollary 2 above) and $$\mathbb{R}$$ is not. Cantor's proof that such numbers exist is non-constructive; it does not exhibit a single one.

#### Cantor's theorem: no set is as large as its power set

> **Theorem 6 (Cantor).** For every set $$A$$ there is no surjection $$A \to \mathcal{P}(A)$$. In particular $$A \not\sim \mathcal{P}(A)$$.
>
> *Proof.* Let $$f : A \to \mathcal{P}(A)$$ be any function. Define $$D = \{a \in A : a \notin f(a)\}$$. Then $$D \in \mathcal{P}(A)$$. If $$D = f(a_0)$$ for some $$a_0$$, then $$a_0 \in D \iff a_0 \notin f(a_0) = D$$, which is absurd. So $$D$$ is not in the range of $$f$$. $$\blacksquare$$

Since $$a \mapsto \{a\}$$ injects $$A$$ into $$\mathcal{P}(A)$$, we say $$A$$ has strictly smaller cardinality than $$\mathcal{P}(A)$$. Starting from $$\mathbb{N}$$ this produces an unending tower of larger and larger infinities: $$\mathbb{N}$$, $$\mathcal{P}(\mathbb{N})$$, $$\mathcal{P}(\mathcal{P}(\mathbb{N}))$$, and so on. Each element of $$\mathcal{P}(\mathbb{N})$$ is a subset of $$\mathbb{N}$$, which corresponds to a binary sequence (its indicator function), so $$\mathcal{P}(\mathbb{N}) \sim \{0,1\}^{\mathbb{N}}$$, uncountable by Theorem 4.

#### Comparing sizes in general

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

### 4. Why economists care

**(a) Lexicographic preferences have no utility representation.** Let $$X = \mathbb{R}^2$$ with $$(x_1,x_2) \succ (y_1,y_2)$$ iff $$x_1 > y_1$$, or $$x_1 = y_1$$ and $$x_2 > y_2$$. This is complete and transitive (Exercise 8 of Section 1). Suppose $$u : \mathbb{R}^2 \to \mathbb{R}$$ represents it. For each $$t \in \mathbb{R}$$ we have $$(t, 1) \succ (t, 0)$$, so $$u(t,1) > u(t,0)$$, and the open interval $$I_t = (u(t,0), u(t,1))$$ is nonempty; pick a rational $$q(t) \in I_t$$. If $$s < t$$ then $$(s,1) \prec (t,0)$$, so $$u(s,1) < u(t,0)$$, which means $$I_s$$ lies entirely below $$I_t$$ and in particular $$I_s \cap I_t = \emptyset$$. Therefore $$q(s) \neq q(t)$$ and $$t \mapsto q(t)$$ is an injection $$\mathbb{R} \to \mathbb{Q}$$. But $$\mathbb{Q}$$ is countable and $$\mathbb{R}$$ is not, a contradiction. The uncountably many indifference classes cannot be separated by real numbers. This argument is the origin of the condition "a *countable order-dense subset*" in Debreu's utility representation theorem: complete preorders on $$X$$ have a utility representation iff $$X$$ has a countable subset $$Z$$ such that whenever $$x \succ y$$ there is $$z \in Z$$ with $$x \succsim z \succsim y$$ (Debreu, *Theory of Value*; Debreu 1954).

**(b) Sequences versus functions.** The set of infinite consumption plans $$(c_t)_{t \ge 0}$$ with $$c_t \in \{0,1\}$$ is uncountable. A model with infinite horizon therefore has an uncountable set of plans even when each period offers just two choices. This is relevant to dynamic programming and to the repeated-game strategy space.

**(c) Continuum of agents.** A model with a continuum $$[0,1]$$ of consumers has uncountably many agents. Countable additivity is no longer enough to define aggregates by summing; one integrates, which needs measure theory. (Aumann 1964 uses exactly this to show equilibria of large economies are competitive.)

**(d) Probability.** There is no way to choose a natural number "uniformly at random": a uniform probability on a countably infinite set would have to assign the same probability $$p$$ to each point, and $$\sum_n p$$ is $$0$$ or $$\infty$$, never $$1$$. Countable additivity of probability is tied to the cardinality of the sample space.

---

### Exercises

1. Show that $$(0,1) \sim \mathbb{R}$$ by exhibiting a bijection (hint: $$x \mapsto \tan(\pi(x - 1/2))$$), and that $$[0,1] \sim (0,1)$$ using Theorem 7.
2. Prove that the union of two countable sets is countable, and that a *finite* union of countable sets is countable.
3. Show that the set of all finite subsets of $$\mathbb{N}$$ is countable. (Inject $$E$$ to $$\prod_{n \in E} p_n$$ where $$p_n$$ is the $$n$$-th prime.) Contrast this with the set of all subsets of $$\mathbb{N}$$, which is uncountable.
4. Prove that the set of **isolated points** of any subset $$E \subseteq \mathbb{R}$$ is countable. (For each isolated point choose a rational interval containing it and no other point of $$E$$.)
5. Is the set of all strictly increasing sequences of natural numbers countable? Is the set of all *eventually constant* sequences of natural numbers countable?
6. Prove Cantor's theorem for $$A = \mathbb{N}$$ directly: there is no list of all subsets of $$\mathbb{N}$$.
7. A function $$f : \mathbb{R} \to \mathbb{R}$$ is **monotone** if it is weakly increasing. Prove that the set of points where $$f$$ is discontinuous is countable. (For a jump at $$x$$ there is a rational in the gap between $$f(x^-)$$ and $$f(x^+)$$.)
8. **Economics.** Show that a countable set of agents with positive weights $$w_i$$, $$\sum_i w_i = 1$$, cannot be "uniformly weighted", and explain how this differs for a measure on $$[0,1]$$.

*Hints.* (2) Interleave two enumerations, or use Theorem 3. (5) Strictly increasing sequences: uncountable (send the binary sequence $$b$$ to $$n_k = 2k + b_k$$, which is strictly increasing and determines $$b$$). Eventually constant sequences: countable, since they are in bijection with finite sequences plus the value at the end.
