---
layout: single
title: "Chapter 1. Logic and Proof"
date: 2026-07-21
subject: "Mathematics for Economists"
part: "I. Foundations"
toc: true
order: 2
---

This chapter teaches the language in which every later chapter is written. We start with statements, connectives and quantifiers (Section 1), learn to test arguments by truth tables (Section 2) and by algebra (Sections 3 and 4), and finish with the standard ways of proving a theorem: direct proof, contrapositive, contradiction and induction (Section 5). The exercises, with full solutions, are in the next note.

**Books.** Velleman, *How to Prove It*; Daniel Solow, *How to Read and Do Proofs*; Hammack, *Book of Proof* (free online); Chartrand, Polimeni and Zhang, *Mathematical Proofs*.

---

## Introduction to Logic

Graduate mathematics differs from school mathematics mainly in precision. At school, continuity is taught as "a graph you can draw without lifting the pen". At graduate level, every such idea gets a definition that can be checked, and every result is proved from those definitions. Intuition alone is not enough, and sometimes it is wrong: the Banach–Tarski theorem says a solid ball can be cut into finitely many pieces and reassembled, by rotations and translations only, into two balls of the same size as the original. Nothing in this course depends on that theorem; it is a reminder that we need exact definitions and valid proofs.

Precise language also removes ambiguity in ordinary questions. "How many months have 28 days?" has the answer "twelve" if it means *at least* 28 days, and a different answer if it means *exactly* 28 days. Logic gives us the notation to say which one we mean.

These notes are meant to be worked through, not read like a novel. Skip what you already know, go back when a definition is needed, and write out the examples yourself. The rest of this section sets up the vocabulary of logic.

### Logic

#### Statements

A sentence which can be either _true_ or _false_ but not _both_ is a statement. For example,

1. 2 is an even number. This statement is true.
2. 6 is a prime number. This statement is false.

Now, sometimes a sentence can be true or false, but we cannot immediately declare which. That does not mean we cannot call it a statement — it just means we are not yet able to determine its truth value.

Since statements have truth values, we can build a truth table.

A statement A can either be True or False.

**One statement (A):**

|  A  |
| :-: |
|  T  |
|  F  |

**Two statements (A, B):** each can be True or False, so there are four possible combinations.

|  A  |  B  |
| :-: | :-: |
|  T  |  T  |
|  T  |  F  |
|  F  |  T  |
|  F  |  F  |

**Three statements (A, B, C):** each can be True or False, so there are eight possible combinations.

| **A** |  B  |  C  |
| :---: | :-: | :-: |
|   T   |  T  |  T  |
|   T   |  T  |  F  |
|   T   |  F  |  T  |
|   T   |  F  |  F  |
|   F   |  T  |  T  |
|   F   |  T  |  F  |
|   F   |  F  |  T  |
|   F   |  F  |  F  |

Now we can see a pattern: if there are $$n$$ statements, there are $$2^n$$ possible combinations of truth values.

#### Negations

Just like there are operations between two numbers, we have operations between two or more statements.

For example, we see $$-2$$ as the complete opposite of $$2$$.

Similarly, the negation of a statement $$P$$ is **not $$P$$**, denoted by $$\neg P$$. For example, if $$P$$: "2 is a whole number," then $$\neg P$$: "2 is not a whole number."

So the truth table for this new statement is as follows:

|  P  | $$\neg P$$ |
| :-: | :------: |
|  T  |    F     |
|  F  |    T     |

#### Conjunction

Now, one more method to produce a new statement is by joining two statements together.

For example:
A: 2 is a whole number
B: 5 is an odd number

The new statement becomes $$Q = A \land B$$: "2 is a whole number and 5 is an odd number." This operation is called **conjunction**, and the symbol $$\land$$ means **and**.

The truth table for conjunction is as follows:

|  A  |  B  | $$A \land B$$ |
| :-: | :-: | :---------: |
|  T  |  T  |      T      |
|  T  |  F  |      F      |
|  F  |  T  |      F      |
|  F  |  F  |      F      |

**Why we need conjunction:** In everyday language, we often combine two facts into one sentence using "and." Conjunction lets us capture this formally — the combined statement $$A \land B$$ is true only when _both_ individual statements are true. If either one is false, the combined statement is false. This matches how we naturally think about "and" — saying "it is raining and it is cold" is only true if both parts actually hold.

#### Disjunction

Similarly, we can join two statements using **disjunction**, denoted by the symbol $$\lor$$, which means **or**.

Using the same statements:
A: 2 is a whole number
B: 5 is an odd number

The new statement becomes $$Q = A \lor B$$: "2 is a whole number or 5 is an odd number."

The truth table for disjunction is as follows:

|  A  |  B  | $$A \lor B$$ |
| :-: | :-: | :--------: |
|  T  |  T  |     T      |
|  T  |  F  |     T      |
|  F  |  T  |     T      |
|  F  |  F  |     F      |

**Why we need disjunction:** In everyday language, we often say two things are connected by "or" — meaning at least one of them holds. Disjunction captures this formally — the combined statement $$A \lor B$$ is true if _at least one_ of the individual statements is true. It is false only when both are false. This matches how we think about "or" in most everyday situations — saying "it is raining or it is cold" is true as long as at least one of those is happening.

#### Implications

Another way to join two statements is through **implication**, denoted by the symbol $$\rightarrow$$, which means **if...then**.

Using the same statements:
A: 2 is a whole number
B: 5 is an odd number

The new statement becomes $$Q = A \rightarrow B$$: "If 2 is a whole number, then 5 is an odd number."

The truth table for implication is as follows:

|  A  |  B  | $$A \rightarrow B$$ |
| :-: | :-: | :---------------: |
|  T  |  T  |         T         |
|  T  |  F  |         F         |
|  F  |  T  |         T         |
|  F  |  F  |         T         |

**Why we need implication:** In everyday language, we often say things like "if this happens, then that happens." Implication captures this formally — the statement $$A \rightarrow B$$ is false only in the case where $$A$$ is true but $$B$$ turns out false, since that is the one case where the "promise" is broken. In every other case, the implication is considered true. This can feel a bit strange at first — especially that $$A \rightarrow B$$ is true whenever $$A$$ is false, regardless of $$B$$ — but the idea is that if the starting condition never holds, the implication is not violated, so we treat it as true. We call such a case **vacuously true**.

$$P \Rightarrow Q$$ can also be stated as:

- If $$P$$, then $$Q$$
- &#8203;$$Q$$ if $$P$$
- &#8203;$$P$$ implies $$Q$$
- &#8203;$$P$$ only if $$Q$$
- &#8203;$$P$$ is sufficient for $$Q$$
- &#8203;$$Q$$ is necessary for $$P$$

Let's break this down with a simple example. Let:

P: It is raining
Q: The ground is wet

The statment P is called assumption and Q is called as conclusion.

**"If P, then Q," "Q if P," and "P implies Q"** clearly say the same thing: if it is raining, the ground is wet. That part feels obvious.

The tricky part is seeing that **"P only if Q," "P is sufficient for Q,"** and **"Q is necessary for P"** are _also_ saying the same thing.

**P only if Q:** "It is raining only if the ground is wet." This means raining can only happen when the ground is already wet — so if it is raining, the ground _must_ be wet. If the ground were somehow not wet, it could not be raining. That is exactly the same condition as "if P, then Q."

**Q is necessary for P:** "The ground being wet is necessary for it to be raining." Same idea — you cannot have rain without a wet ground. Wet ground is a _requirement_ for rain to be true. Again, this just says: if it is raining, the ground must be wet.

**P is sufficient for Q:** "Raining is sufficient for the ground to be wet." This means rain alone is enough to guarantee wet ground — you do not need anything else. If it is raining, that fact by itself is enough to conclude the ground is wet. This is just "if P, then Q" phrased from the other direction — instead of stating the requirement (Q), it states that P is _enough_ to produce it.

So all six phrasings are really the same rule — "if it is raining, the ground is wet" — just said in different everyday ways.

Now, how do we interpret them:

Let us analyse the statement,*If 'you got 10 CGPA' then 'I will throw a party'* - This simply means that if ryou got 10 CGPA, then we are sure that you will get a party. However, it doesn't mean that if you don't get a party, the you will not get a party. We don't claim anything when you don't get 10 CGPA. If you don't get 10 CGPA, you may get a party, due to several other reasons, like.  In such a case, when the assumption is False and Conclusion is true, the statment is vaculously true. The only time the statment is false when you got 10 CGPA but you I don't throw a party. This is the only case when my promise is False. 

*If 'you got 10 CGPA' then 'I will throw a party'* - The party could mean two things, either you got 10 CGPA or it might be due to other reasons. So '10 CGPA' as a possibility exists only you get 10 CGPA. If I am true to the promise, If I don't throw a party, that would mean that you didn't get 10 CGPA.  

So, throwing a party is necessary for promise to be true. If you got a party, doesn't matter you got 10 CGPA or not the promise is fullfilled. The promise is only broken, when you don't get a party and you get a 10 CGPA. So, it should not be the case that You get 10 CGPA and you don't get a party. If Q doesn't happen, you can be sure that P didn't happen as well.
That is implied by P only if Q.




#### Bi-Conditionals

The last basic operation is **biconditional**, denoted by the symbol $$\leftrightarrow$$, which means **if and only if**.

Consider the following statements:
A: A number $$n$$ is even
B: $$n$$ is divisible by 2

The new statement becomes $$Q = A \leftrightarrow B$$: "A number $$n$$ is even if and only if $$n$$ is divisible by 2."

The truth table for biconditional is as follows:

|  A  |  B  | $$A \leftrightarrow B$$ |
| :-: | :-: | :-------------------: |
|  T  |  T  |           T           |
|  T  |  F  |           F           |
|  F  |  T  |           F           |
|  F  |  F  |           T           |

**Why we need biconditional:** Sometimes we want to say two statements always hold together — either both are true, or both are false. Biconditional captures exactly this — $$A \leftrightarrow B$$ is true whenever $$A$$ and $$B$$ have the _same_ truth value, and false whenever they differ. In our example, whenever $$n$$ is even, it is also divisible by 2, and whenever it is not even, it is also not divisible by 2 — the two statements always agree, which is exactly what makes this a genuine "if and only if" relationship.

The biconditional $$P \leftrightarrow Q$$ can be stated in a few equivalent ways:

- &#8203;$$P$$ is equivalent to $$Q$$
- &#8203;$$P$$ if and only if $$Q$$
- &#8203;$$P$$ is necessary and sufficient for $$Q$$

For statements $$P$$ and $$Q$$, the biconditional "$$P$$ if and only if $$Q$$" is true only when $$P$$ and $$Q$$ have the same truth value.

#### Tautology and Contradiction

A **tautology** is a statement that is always true, no matter what truth values its parts have. For example, "$$P \lor \neg P$$" (P or not P) is always true — either P is true, or it isn't. There's no case where this fails.

|  P  | $$\neg P$$ | $$P \lor \neg P$$ |
| :-: | :------: | :-------------: |
|  T  |    F     |        T        |
|  F  |    T     |        T        |

A **contradiction** is the opposite — a statement that is always false, no matter what. For example, "$$P \land \neg P$$" (P and not P) can never be true — a statement and its negation cannot both hold at the same time.

|  P  | $$\neg P$$ | $$P \land \neg P$$ |
| :-: | :------: | :--------------: |
|  T  |    F     |        F         |
|  F  |    T     |        F         |

---

#### Syllogism and Modus Ponens

A **syllogism** is a form of reasoning where we draw a conclusion from two given statements (called premises). For example:

- All men are mortal.
- Socrates is a man.
- Therefore, Socrates is mortal.

**Modus ponens** is one specific, very common pattern of valid reasoning. It says: if we know "if P, then Q" is true, and we also know P is true, then we can conclude Q is true.

Example:

- If it rains, the ground gets wet. ($$P \rightarrow Q$$)
- It is raining. ($$P$$)
- Therefore, the ground is wet. ($$Q$$)

This pattern is always valid — whenever both premises are true, the conclusion must be true too.

---

#### Logical Equivalence

Two statements are **logically equivalent** if they always have the same truth value, no matter what truth values their individual parts take. We showed something similar earlier — "P only if Q," "P is sufficient for Q," and "Q is necessary for P" were all logically equivalent to "if P, then Q," because they matched in every possible case.

To check if two statements are logically equivalent, we build a truth table for both and compare — if the final columns match in every row, the statements are equivalent. For example, $$P \rightarrow Q$$ and $$\neg P \lor Q$$ are logically equivalent:

|  P  |  Q  | $$P \rightarrow Q$$ | $$\neg P$$ | $$\neg P \lor Q$$ |
| :-: | :-: | :---------------: | :------: | :-------------: |
|  T  |  T  |         T         |    F     |        T        |
|  T  |  F  |         F         |    F     |        F        |
|  F  |  T  |         T         |    T     |        T        |
|  F  |  F  |         T         |    T     |        T        |

Since the last two columns match in every row, we say $$P \rightarrow Q \equiv \neg P \lor Q$$.

### 2.9 Some Fundamental Properties of Logical Equivalence

It's probably not surprising that a statement $$P$$ and its double negation $$\sim(\sim P)$$ mean the same thing. Let's check this with a truth table.

|  P  | $$\sim P$$ | $$\sim(\sim P)$$ |
| :-: | :------: | :------------: |
|  T  |    F     |       T        |
|  F  |    T     |       F        |

The first and last columns match, so $$P \equiv \sim(\sim P)$$.

We already saw earlier that $$P \land Q$$ and $$Q \land P$$ are logically equivalent — order doesn't matter for "and." There are a few more of these basic equivalences that come up all the time, so it's worth knowing them by name.

#### Some Fundamental Logical Equivalences

For statements $$P$$, $$Q$$, and $$R$$:

**1. Commutative Laws** : order doesn't matter
(a) $$P \lor Q \equiv Q \lor P$$
(b) $$P \land Q \equiv Q \land P$$

**2. Associative Laws** : grouping doesn't matter
(a) $$P \lor (Q \lor R) \equiv (P \lor Q) \lor R$$
(b) $$P \land (Q \land R) \equiv (P \land Q) \land R$$

**3. Distributive Laws** : you can "distribute" one operation over the other, just like multiplication distributes over addition in regular algebra
(a) $$P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$$
(b) $$P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)$$

**4. De Morgan's Laws** : negating an "and/or" statement flips the operation and pushes the negation inside
(a) $$\sim(P \lor Q) \equiv (\sim P) \land (\sim Q)$$
(b) $$\sim(P \land Q) \equiv (\sim P) \lor (\sim Q)$$

Each of these can be checked the same way we've been checking equivalences, build a truth table for both sides and confirm the columns match. Let's do this for the first distributive law, $$P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$$:

|  P  |  Q  |  R  | $$Q \land R$$ | $$P \lor Q$$ | $$P \lor R$$ | $$P \lor (Q \land R)$$ | $$(P \lor Q) \land (P \lor R)$$ |
| :-: | :-: | :-: | :---------: | :--------: | :--------: | :------------------: | :---------------------------: |
|  T  |  T  |  T  |      T      |     T      |     T      |          T           |               T               |
|  T  |  T  |  F  |      F      |     T      |     T      |          T           |               T               |
|  T  |  F  |  T  |      F      |     T      |     T      |          T           |               T               |
|  T  |  F  |  F  |      F      |     T      |     T      |          T           |               T               |
|  F  |  T  |  T  |      T      |     T      |     T      |          T           |               T               |
|  F  |  T  |  F  |      F      |     T      |     F      |          F           |               F               |
|  F  |  F  |  T  |      F      |     F      |     T      |          F           |               F               |
|  F  |  F  |  F  |      F      |     F      |     F      |          F           |               F               |

The last two columns are identical in every row, confirming the equivalence.

**5. Negation of Implication and Biconditional**
(a) $$\sim(P \Rightarrow Q) \equiv P \land (\sim Q)$$
(b) $$\sim(P \Leftrightarrow Q) \equiv (P \land (\sim Q)) \lor (Q \land (\sim P))$$

The first one makes sense if you think about it in words: "$$P \Rightarrow Q$$" is only broken when $$P$$ is true but $$Q$$ turns out false — so saying "$$P \Rightarrow Q$$ is false" is exactly the same as saying "$$P$$ is true and $$Q$$ is false."

Let's verify (a) with a truth table:

|  P  |  Q  | $$P \Rightarrow Q$$ | $$\sim(P \Rightarrow Q)$$ | $$\sim Q$$ | $$P \land (\sim Q)$$ |
| :-: | :-: | :---------------: | :---------------------: | :------: | :----------------: |
|  T  |  T  |         T         |            F            |    F     |         F          |
|  T  |  F  |         F         |            T            |    T     |         T          |
|  F  |  T  |         T         |            F            |    F     |         F          |
|  F  |  F  |         T         |            F            |    T     |         F          |

The last two columns match, so $$\sim(P \Rightarrow Q) \equiv P \land (\sim Q)$$.

For (b), the idea is similar: $$P \Leftrightarrow Q$$ is true exactly when $$P$$ and $$Q$$ agree, so it's false exactly when they disagree — either $$P$$ is true and $$Q$$ is false, or $$Q$$ is true and $$P$$ is false.

|  P  |  Q  | $$P \Leftrightarrow Q$$ | $$\sim(P \Leftrightarrow Q)$$ | $$P \land (\sim Q)$$ | $$Q \land (\sim P)$$ | $$(P \land (\sim Q)) \lor (Q \land (\sim P))$$ |
| :-: | :-: | :-------------------: | :-------------------------: | :----------------: | :----------------: | :------------------------------------------: |
|  T  |  T  |           T           |              F              |         F          |         F          |                      F                       |
|  T  |  F  |           F           |              T              |         T          |         F          |                      T                       |
|  F  |  T  |           F           |              T              |         F          |         T          |                      T                       |
|  F  |  F  |           T           |              F              |         F          |         F          |                      F                       |

The last two columns match, so $$\sim(P \Leftrightarrow Q) \equiv (P \land (\sim Q)) \lor (Q \land (\sim P))$$.

Once we know these basic laws hold, we can use them to prove new logical equivalences just by rewriting one side step by step into the other — without having to build a fresh truth table every time.

### 2.10 Quantified Statements

An **open sentence** is a sentence that contains one or more variables, where each variable stands for some value from a set called the **domain** of that variable. It only becomes a true or false statement once we actually plug in a specific value for the variable.

For example, the open sentence "$$3x = 12$$," where $$x$$ is an integer, only becomes true when $$x = 4$$. For any other integer, it's false.

We usually write an open sentence in $$x$$ as $$P(x)$$, $$Q(x)$$, or $$R(x)$$. If $$P(x)$$ is an open sentence and the domain of $$x$$ is $$S$$, we say $$P(x)$$ is an open sentence **over the domain $$S$$**. Plugging in any specific value of $$x$$ from $$S$$ turns $$P(x)$$ into an actual statement (true or false).

For example, take the open sentence
$$P(x): (x-3)^2 \le 1$$
over the domain $$\mathbb{Z}$$ (the integers). This is true exactly when $$x \in \{2, 3, 4\}$$, and false for every other integer.

#### Example

Let $$S = \{1, 2, \ldots, 7\}$$, and let

$$P(n): \frac{2n^2 + 5 + (-1)^n}{2} \text{ is prime.}$$

Plugging in each $$n \in S$$ gives a statement:

- &#8203;$$P(1)$$: 3 is prime. — **True**
- &#8203;$$P(2)$$: 7 is prime. — **True**
- &#8203;$$P(3)$$: 11 is prime. — **True**
- &#8203;$$P(4)$$: 19 is prime. — **True**
- &#8203;$$P(5)$$: 27 is prime. — **False**
- &#8203;$$P(6)$$: 39 is prime. — **False**
- &#8203;$$P(7)$$: 51 is prime. — **False**

#### Turning an open sentence into a statement: quantifiers

Besides plugging in a specific value, there's another way to turn an open sentence into a statement — by adding a **quantifier**, a phrase that tells us how many values of the domain the sentence applies to.

**The universal quantifier** ($$\forall$$) — means "for every," "for each," or "for all." Adding this to an open sentence $$P(x)$$ over domain $$S$$ gives:

$$\forall x \in S,\ P(x)$$

which reads: "For every $$x \in S$$, $$P(x)$$."

This statement is **true** if $$P(x)$$ holds for _every single_ $$x$$ in $$S$$, and **false** if it fails for even _one_ value of $$x$$ in $$S$$.

**The existential quantifier** ($$\exists$$) — means "there exists," "there is," "for some," or "for at least one." Adding this gives:

$$\exists x \in S,\ P(x)$$

which reads: "There exists $$x \in S$$ such that $$P(x)$$."

This statement is **true** if $$P(x)$$ holds for _at least one_ value of $$x$$ in $$S$$, and **false** only if it fails for _every_ value of $$x$$ in $$S$$.

#### Example

Going back to the open sentence
$$P(n): \frac{2n^2 + 5 + (-1)^n}{2} \text{ is prime.}$$
over $$S = \{1, 2, \ldots, 7\}$$:

- &#8203;$$\forall n \in S, P(n)$$: "For every $$n \in S$$, ... is prime." — **False**, since $$P(5)$$ is false.
- &#8203;$$\exists n \in S, P(n)$$: "There exists $$n \in S$$ such that ... is prime." — **True**, since $$P(1)$$ is true.

So the same open sentence can produce either a true or a false statement, just depending on which quantifier you attach.

#### Two variables

Sometimes an open sentence has two variables, each with its own domain (the domains don't have to match). Consider:

> For every two real numbers $$x$$ and $$y$$, $$x^2 + y^2 \ge 0$$.

Let $$P(x, y): x^2 + y^2 \ge 0$$, where both $$x$$ and $$y$$ range over $$\mathbb{R}$$. We can write this statement as:

$$\forall x \in \mathbb{R}, \forall y \in \mathbb{R}, P(x, y)$$

or equally well with the order of the quantifiers swapped — $$\forall y \in \mathbb{R}, \forall x \in \mathbb{R}, P(x,y)$$ — since two quantifiers of the _same_ type can be swapped without changing the meaning. We can also just group them: $$\forall x, y \in \mathbb{R}, P(x, y)$$.

Since $$x^2 \ge 0$$ and $$y^2 \ge 0$$ always, their sum $$x^2 + y^2 \ge 0$$ always too — so this statement is **true**.

#### Negating a quantified statement

To negate $$\forall x \in \mathbb{R}, \forall y \in \mathbb{R}, P(x, y)$$, the universal quantifiers flip into existential ones, and the negation moves inside onto $$P(x,y)$$:

$$\sim\big(\forall x \in \mathbb{R}, \forall y \in \mathbb{R}, P(x,y)\big) \equiv \exists x \in \mathbb{R}, \exists y \in \mathbb{R}, \sim P(x, y)$$

In words: "There exist real numbers $$x$$ and $$y$$ such that $$x^2 + y^2 < 0$$."

Since we already know the original statement is true, this negation must be **false** — and indeed, $$x^2 + y^2$$ can never be negative.

---


---

## Constructing Truth Tables

When constructing a truth table for $$n$$ propositional statements $$P_1, P_2, P_3, \dots, P_n$$, follow this recursive halving procedure to ensure all unique combinations of truth values ($$\text{T}$$ and $$\text{F}$$) are systematically enumerated without repetition or omission.

---

### The General Algorithm

#### **Step 1: Determine Dimensions**

* **Total Rows:** For $$n$$ binary statements, there are $$2^n$$ unique truth-value combinations.
* **Total Columns:** Prepare $$n$$ initial columns for the input statements $$P_1, P_2, \dots, P_n$$ (plus additional columns for composite logical expressions as needed).

---

#### **Step 2: Fill Column 1 ($$P_1$$)**

* Since there are $$2^n$$ rows, divide the total rows into two equal halves of size $$\frac{2^n}{2} = 2^{n-1}$$.
* Fill the **first $$2^{n-1}$$ rows** with **$$\text{T}$$**.
* Fill the **remaining $$2^{n-1}$$ rows** with **$$\text{F}$$**.

---

#### **Step 3: Fill Column 2 ($$P_2$$)**

* Halve the block size again to $$\frac{2^{n-1}}{2} = 2^{n-2}$$.
* Alternately fill blocks of size $$2^{n-2}$$ with **$$\text{T}$$** and **$$\text{F}$$**:
* Top half (where $$P_1 = \text{T}$$): First $$2^{n-2}$$ rows $$\text{T}$$, next $$2^{n-2}$$ rows $$\text{F}$$.
* Bottom half (where $$P_1 = \text{F}$$): Next $$2^{n-2}$$ rows $$\text{T}$$, remaining $$2^{n-2}$$ rows $$\text{F}$$.



---

#### **Step $$k$$: General Rule for Column $$k$$ ($$P_k$$)**

* For the $$k$$-th column ($$1 \le k \le n$$), the block size of repeating truth values is:

$$\text{Block Size} = 2^{n-k}$$


* Alternate between blocks of $$2^{n-k}$$ $$\text{T}$$s and $$2^{n-k}$$ $$\text{F}$$s until all $$2^n$$ rows are filled.
* The final column ($$P_n$$) will always alternate strictly row-by-row ($$2^{n-n} = 2^0 = 1$$): $$\text{T}, \text{F}, \text{T}, \text{F}, \dots$$.

---

### Examples

### 1. Example: $$n = 3$$ Statements ($$A, B, C$$)

* **Total Rows:** $$2^3 = 8$$
* **Column 1 ($$A$$):** Block size $$2^{3-1} = 4 \implies 4\text{ T}'\text{s}, 4\text{ F}'\text{s}$$
* **Column 2 ($$B$$):** Block size $$2^{3-2} = 2 \implies 2\text{ T}'\text{s}, 2\text{ F}'\text{s}, 2\text{ T}'\text{s}, 2\text{ F}'\text{s}$$
* **Column 3 ($$C$$):** Block size $$2^{3-3} = 1 \implies \text{Alternating } 1\text{ T}, 1\text{ F}$$

| $$A$$ | $$B$$ | $$C$$ |
| --- | --- | --- |
| T | T | T |
| T | T | F |
| T | F | T |
| T | F | F |
| F | T | T |
| F | T | F |
| F | F | T |
| F | F | F |

---

### 2. Example: $$n = 4$$ Statements ($$A, B, C, D$$)

* **Total Rows:** $$2^4 = 16$$
* **Block sizes:** $$A = 8$$, $$B = 4$$, $$C = 2$$, $$D = 1$$

| Row | $$A$$ | $$B$$ | $$C$$ | $$D$$ |
| --- | --- | --- | --- | --- |
| 1 | T | T | T | T |
| 2 | T | T | T | F |
| 3 | T | T | F | T |
| 4 | T | T | F | F |
| 5 | T | F | T | T |
| 6 | T | F | T | F |
| 7 | T | F | F | T |
| 8 | T | F | F | F |
| 9 | F | T | T | T |
| 10 | F | T | T | F |
| 11 | F | T | F | T |
| 12 | F | T | F | F |
| 13 | F | F | T | T |
| 14 | F | F | T | F |
| 15 | F | F | F | T |
| 16 | F | F | F | F |

---

### 3. Example: $$n = 5$$ Statements ($$A, B, C, D, E$$)

* **Total Rows:** $$2^5 = 32$$
* **Block sizes:** $$A = 16$$, $$B = 8$$, $$C = 4$$, $$D = 2$$, $$E = 1$$

| Row | $$A$$ | $$B$$ | $$C$$ | $$D$$ | $$E$$ |
| --- | --- | --- | --- | --- | --- |
| 1 | T | T | T | T | T |
| 2 | T | T | T | T | F |
| 3 | T | T | T | F | T |
| 4 | T | T | T | F | F |
| 5 | T | T | F | T | T |
| 6 | T | T | F | T | F |
| 7 | T | T | F | F | T |
| 8 | T | T | F | F | F |
| 9 | T | F | T | T | T |
| 10 | T | F | T | T | F |
| 11 | T | F | T | F | T |
| 12 | T | F | T | F | F |
| 13 | T | F | F | T | T |
| 14 | T | F | F | T | F |
| 15 | T | F | F | F | T |
| 16 | T | F | F | F | F |
| 17 | F | T | T | T | T |
| 18 | F | T | T | T | F |
| 19 | F | T | T | F | T |
| 20 | F | T | T | F | F |
| 21 | F | T | F | T | T |
| 22 | F | T | F | T | F |
| 23 | F | T | F | F | T |
| 24 | F | T | F | F | F |
| 25 | F | F | T | T | T |
| 26 | F | F | T | T | F |
| 27 | F | F | T | F | T |
| 28 | F | F | T | F | F |
| 29 | F | F | F | T | T |
| 30 | F | F | F | T | F |
| 31 | F | F | F | F | T |
| 32 | F | F | F | F | F |


---

## Boolean Algebra

### 1. Boolean Variables & Operations

**Binary Domain:** Variables operate on the set **B = {0, 1}**, where 0 ≡ False and 1 ≡ True.

| Operation | Symbol | Meaning |
|---|---|---|
| OR (Disjunction) | A + B (or A ∨ B) | Outputs 1 if at least one operand is 1 |
| AND (Conjunction) | A · B (or A ∧ B) | Outputs 1 only if both operands are 1 |
| NOT (Negation) | A̅ (or ¬A) | Inverts the binary value (0 → 1, 1 → 0) |

Notice something already — we are writing logic like **ordinary arithmetic**: `+` for OR, `·` for AND. This is not a coincidence, this is the whole trick. Our brain is already trained since school days to manipulate `+` and `·` expressions fast. Boolean Algebra is simply borrowing that comfort and applying it to logic.

---

### 2. Laws of Boolean Algebra

#### Commutative & Associative
- A + B = B + A
- A · B = B · A
- (A + B) + C = A + (B + C)
- (A · B) · C = A · (B · C)

#### Idempotent & Involution
- A + A = A  |  A · A = A
- A̿ = A  (double negation gives back A)

#### Distributive & Identity
- A(B + C) = AB + AC
- A + BC = (A + B)(A + C)
- A + 0 = A  |  A · 1 = A
- A + 1 = 1  |  A · 0 = 0

#### Absorption Laws
- A + AB = A
- A(A + B) = A

#### De Morgan's Laws
- A₁ · A₂ · · · Aₙ‾‾‾‾‾‾‾‾‾‾‾‾ = A̅₁ + A̅₂ + · · · + A̅ₙ
- A₁ + A₂ + · · · + Aₙ‾‾‾‾‾‾‾‾‾‾‾‾ = A̅₁ · A̅₂ · · · A̅ₙ

In plain words — "the negation of an AND becomes an OR of negations" and vice versa. Very useful when a compound expression is looking messy with brackets everywhere.



---
#### Illustration: Deriving a Statement from a Truth Table — SOP and POS (10)

Given a truth table's final column, we can always reconstruct a matching logical expression two ways:

Let us first understand how to derive an expression from a truth table:

##### The Truth Table for $$A \lor B$$

Union, in set language, is exactly "or" in logic — an element is in $$A \cup B$$ if it's in $$A$$, or in $$B$$, or both:

| $$A$$ | $$B$$ | $$A \lor B$$ |
|:---:|:---:|:---:|
| T | T | **T** |
| T | F | **T** |
| F | T | **T** |
| F | F | **F** |

---

### Deriving the SOP

### Minterm and Maxterm

**Minterm.** For a set of $$n$$ variables, a **minterm** is an AND-term that includes *every* variable exactly once — either the variable itself or its negation, never both, never left out. Because every variable is forced to take a specific True/False value in a minterm, each minterm corresponds to exactly **one row** of the truth table, and is **True for that one row only, and False everywhere else**.

For two variables $$A, B$$, there are $$2^2 = 4$$ possible minterms — one per row:

| Row | $$A$$ | $$B$$ | Minterm |
|:---:|:---:|:---:|:---:|
| 1 | T | T | $$A \land B$$ |
| 2 | T | F | $$A \land \neg B$$ |
| 3 | F | T | $$\neg A \land B$$ |
| 4 | F | F | $$\neg A \land \neg B$$ |

Check row 2's minterm, $$A \land \neg B$$, against the table: it's True only when $$A{=}T$$ and $$B{=}F$$ — exactly row 2, and False in the other three rows. That's the defining property of a minterm — it "picks out" one single row and no other.

---

**Maxterm.** A **maxterm** is the mirror image: an OR-term that includes every variable exactly once — itself or its negation — but built with the *opposite* convention. Because of how OR works, a maxterm is **False for exactly one row, and True everywhere else**.

The same four maxterms for $$A, B$$:

| Row | $$A$$ | $$B$$ | Maxterm |
|:---:|:---:|:---:|:---:|
| 1 | T | T | $$\neg A \lor \neg B$$ |
| 2 | T | F | $$\neg A \lor B$$ |
| 3 | F | T | $$A \lor \neg B$$ |
| 4 | F | F | $$A \lor B$$ |

Check row 4's maxterm, $$A \lor B$$: it's False only when $$A{=}F$$ and $$B{=}F$$ — exactly row 4 — and True in the other three rows.

---

### Why the Conventions Are Opposite

This is the part that's easy to mix up, so here's the reasoning behind it, not just the rule.

**For a minterm** (built for a *True* row): you want the AND-term to be True *at that row and nowhere else*. AND is True only when every piece is True — so if $$A{=}T$$ at that row, you keep $$A$$ (so it can be True there); if $$A{=}F$$ at that row, you write $$\neg A$$ instead (so *it* becomes True there). Match the term's truth to the row's actual values.

**For a maxterm** (built for a *False* row): you want the OR-term to be False *at that row and nowhere else*. OR is False only when *every* piece is False — so if $$A{=}T$$ at that row, you need a piece that's False when $$A$$ is True, which is $$\neg A$$; if $$A{=}F$$ at that row, you need $$A$$ itself (False when $$A$$ is False). So you write the *opposite* of what the row shows — which is exactly why the maxterm convention flips the minterm convention.

A minterm is "True exactly at its row," built by matching the row; a maxterm is "False exactly at its row," built by mismatching the row — and SOP/POS are just "OR together the minterms for the True rows" and "AND together the maxterms for the False rows," respectively, which is exactly the recipe you've already been using.

**Rule:** OR together one minterm for every row where the output is **True**. In that minterm, write the variable as-is if it's True in that row, or negate it if it's False.

#### A Worked Example: $$A \lor B$$

Let's apply both definitions to one  table:

| $$A$$ | $$B$$ | $$A \lor B$$ |
|:---:|:---:|:---:|
| T | T | **T** |
| T | F | **T** |
| F | T | **T** |
| F | F | **F** |

**Picking out the minterms (True rows):** rows 1, 2, and 3 are True, so we build one minterm per row and OR them together:

$$(A \land B) \lor (A \land \neg B) \lor (\neg A \land B)$$

Each minterm here is doing exactly what the definition says— $$A \land B$$ is True only at row 1, $$A \land \neg B$$ is True only at row 2, $$\neg A \land B$$ is True only at row 3 — so their OR is True at rows 1, 2, and 3, and False at row 4. That matches the table exactly.

**Picking out the maxterms (False rows):** only row 4 is False, so there's just one maxterm, built with the flipped convention — since $$A{=}F$$ and $$B{=}F$$ at that row, we write both variables as-is (no negation):

$$A \lor B$$

This single maxterm is False only at row 4 (where $$A{=}F$$ and $$B{=}F$$) and True everywhere else — again matching the table exactly, and in this case handing us back the original expression with no simplification needed at all.

We can simplify this using the laws we already have — $$(A\land B)\lor(A\land\neg B) \equiv A$$ (Distributive + Negation + Identity), then $$A \lor (\neg A\land B) \equiv A\lor B$$ (the same pattern from A22 in the last set) — which correctly lands us back at $$A \lor B$$. 

We can confirm the sam eusing truth table.

---

### 4. Proving Tautologies and Contradictions

A statement is a **tautology** if it is always TRUE, that is, in the truth-table world, the final column is *all T's, no exceptions*. In the Boolean Algebra world, a tautology means the expression algebraically **simplifies to 1** (since 1 ≡ True), no matter what A, B, C stand for.

Before jumping to examples, one small conversion rule you must keep in your pocket, since Boolean Algebra doesn't have `→` and `↔` directly and we don't perform operstion on `→` and `↔`, we convert:

- **P → Q ≡ P̅ + Q**
- **P ↔ Q ≡ (P̅ + Q)(Q̅ + P)**

This conversion is standard and once done, everything is pure `+`, `·`, and `¬` — plain algebra from here.

---


#### Example 1 — Modus Ponens: (A  (A → B)) → B


Convert: [A · (A̅ + B)]̅ + B

Step 1 — distribute inside: A(A̅ + B) = AA̅ + AB = 0 + AB = AB  (using A·A̅ = 0 and Identity law)

So expression becomes: (AB)̅ + B

Step 2 — apply De Morgan's: A̅ + B̅ + B

Step 3 — B̅ + B = 1 (a tautology), 

Step 4: and A̅ + 1 = 1 (Identity/Domination law)



---



#### Example 2 — Hypothetical Syllogism: ((A → B) ∧ (B → C)) → (A → C)



Convert: [(A̅ + B)(B̅ + C)]̅ + (A̅ + C)

Expand the bracket: (A̅ + B)(B̅ + C) = A̅B̅ + A̅C + BB̅ + BC = A̅B̅ + A̅C + 0 + BC = A̅B̅ + A̅C + BC

Negate using De Morgan's: (A̅B̅ + A̅C + BC)̅ — treat as OR of 3 terms, negate each and AND them:
= (A + B)(A + C̅)(B̅ + C̅)



We have: **X + Y**, where X = (A + B)(A + C̅)(B̅ + C̅) and Y = (A̅ + C)

##### Expand X fully

First multiply the first two brackets:

(A + B)(A + C̅) = AA + AC̅ + AB + BC̅ = A + AC̅ + AB + BC̅

Since A + AC̅ + AB = A(1 + C̅ + B) = A·1 = A (Domination law: 1 + anything = 1), this collapses to:

**(A + B)(A + C̅) = A + BC̅**

Now multiply this result with the third bracket (B̅ + C̅):

(A + BC̅)(B̅ + C̅) = AB̅ + AC̅ + BC̅B̅ + BC̅C̅

Simplify each piece:
- BC̅B̅ = BB̅C̅ = 0·C̅ = 0  (since B·B̅ = 0)
- BC̅C̅ = BC̅  (since C̅·C̅ = C̅, Idempotent law)

So:

**X = AB̅ + AC̅ + BC̅**



##### Add Y

X + Y = AB̅ + AC̅ + BC̅ + A̅ + C

Now here's the neat regrouping — pick out **AC̅** and **C** from this sum:

AC̅ + C = C + AC̅ = (C + A)(C + C̅)  — using Distributive law in reverse (X + YZ pattern, here X=C, Y=A, Z=C̅)

= (C + A)(1) = **A + C**  (since C + C̅ = 1)

So our expression becomes:

X + Y = AB̅ + BC̅ + **(A + C)** + A̅

Rearranging the terms (Commutative law):

= AB̅ + BC̅ + C + **A + A̅**



Now **A + A̅ = 1** (Excluded Middle / Complement law), so:

= AB̅ + BC̅ + C + **1**

And by Domination law, **anything + 1 = 1**, so the whole thing collapses to:

**X + Y = 1**

---

##### Example 3 — A (A + B)  (¬A + C)  (¬B ∨ C) → C



Convert: [(A+B)(A̅+C)(B̅+C)]̅ + C

Step 1 — first simplify (A+B)(A̅+C): expand = AA̅ + AC + A̅B + BC = 0 + AC + A̅B + BC = AC + A̅B + BC

Step 2 — now AND this with (B̅+C): 
(AC + A̅B + BC)(B̅+C) = ACB̅ + AC·C + A̅BB̅ + A̅BC + BCB̅ + BC·C
= ACB̅ + AC + 0 + A̅BC + 0 + BC   (using B·B̅=0, C·C=C)
= AC(B̅+1) + A̅BC + BC = AC + A̅BC + BC   (since B̅+1 = 1)
= AC + BC(A̅+1) = AC + BC   (since A̅+1 = 1)
= C(A+B)   (factoring out C, Distributive law)

Step 3 — negate: [C(A+B)]̅ = C̅ + (A+B)̅ = C̅ + A̅B̅   (De Morgan's twice)

Step 4 — OR with C: C̅ + A̅B̅ + C = (C̅+C) + A̅B̅ = 1 + A̅B̅ = 1



---

##### Example 4: (A + B)·A̅·B̅ 

Expand (A+B) with the AND terms , use Distributive law:

(A + B)·A̅·B̅ = A·A̅·B̅ + B·A̅·B̅

Simplify each term:

A·A̅·B̅ = (A·A̅)·B̅ = 0·B̅ = 0
B·A̅·B̅ = A̅·(B·B̅) = A̅·0 = 0

Add:

= 0 + 0 = 0

 Contradiction.
 ----
 
##### Example 5: A(A̅ + B)B̅ 

Expand A·(A̅+B) first (distribute law):

A·(A̅ + B) = AA̅ + AB = 0 + AB = AB

Now AND with B̅:

AB·B̅ = A·(BB̅) = A·0 = 0

Contradiction

----


---

## Reference Sheet of Logical Laws

---



Across all the tautology, contradiction, and equivalence problems we've solved so far, you'll notice the *same* handful of laws showing up again and again, just combined differently. This sheet collects every law used, in **both notations** side by side — Boolean form (+, ·, overline) and standard Logic form (∧, ∨, ¬).

---

### 1. Commutative Law

**What it says:** Order doesn't matter for OR or AND.

| Boolean Form | Logic Form |
|---|---|
| A + B = B + A | A ∨ B ≡ B ∨ A |
| A · B = B · A | A ∧ B ≡ B ∧ A |



---

### 2. Associative Law

**What it says:** Grouping/bracket placement doesn't matter for OR or AND, as long as the operation stays the same throughout.

| Boolean Form | Logic Form |
|---|---|
| (A + B) + C = A + (B + C) | (A ∨ B) ∨ C ≡ A ∨ (B ∨ C) |
| (A · B) · C = A · (B · C) | (A ∧ B) ∧ C ≡ A ∧ (B ∧ C) |



---

### 3. Idempotent Law

**What it says:** Repeating the same variable with itself changes nothing.

| Boolean Form | Logic Form |
|---|---|
| A + A = A | A ∨ A ≡ A |
| A · A = A | A ∧ A ≡ A |



---

### 4. Double Negation (Involution) Law

**What it says:** Negating something twice brings it back to the original.

| Boolean Form | Logic Form |
|---|---|
| A̿ = A | ¬¬A ≡ A |



---

### 5. Identity Law

**What it says:** OR-ing with False (0) or AND-ing with True (1) changes nothing.

| Boolean Form | Logic Form |
|---|---|
| A + 0 = A | A ∨ False ≡ A |
| A · 1 = A | A ∧ True ≡ A |


---

### 6. Domination (Null) Law

**What it says:** OR-ing with True (1) always gives True; AND-ing with False (0) always gives False — the "dominant" value wins no matter what the other term is.

| Boolean Form | Logic Form |
|---|---|
| A + 1 = 1 | A ∨ True ≡ True |
| A · 0 = 0 | A ∧ False ≡ False |

**Used for:** the fastest way to prove a Tautology — if you can manipulate an expression until a bare "+1" appears anywhere, you're instantly done, the whole thing collapses to 1.

---

### 7. Complement Law

**What it says:** A variable OR-ed with its own negation is always True; AND-ed with its own negation is always False.

| Boolean Form | Logic Form |
|---|---|
| A + A̅ = 1 | A ∨ ¬A ≡ True |
| A · A̅ = 0 | A ∧ ¬A ≡ False |



---

### 8. Distributive Law (Two Forms — Important!)

**What it says:** AND distributes over OR, **and** (unlike ordinary arithmetic) OR also distributes over AND. This second form doesn't exist in normal number algebra, so it always feels surprising the first time.

| Boolean Form | Logic Form |
|---|---|
| A(B + C) = AB + AC | A ∧ (B ∨ C) ≡ (A∧B) ∨ (A∧C) |
| A + BC = (A + B)(A + C) | A ∨ (B ∧ C) ≡ (A∨B) ∧ (A∨C) |



---

### 9. Absorption Law

**What it says:** A bigger, more complicated term gets "absorbed" into a simpler one that already contains it.

| Boolean Form | Logic Form |
|---|---|
| A + AB = A | A ∨ (A∧B) ≡ A |
| A(A + B) = A | A ∧ (A∨B) ≡ A |



---

### 10. De Morgan's Laws

**What it says:** Negating an AND turns it into an OR of negations, and negating an OR turns it into an AND of negations. Works for any number of terms, not just two.

| Boolean Form | Logic Form |
|---|---|
| (A · B)‾ = A̅ + B̅ | ¬(A ∧ B) ≡ ¬A ∨ ¬B |
| (A + B)‾ = A̅ · B̅ | ¬(A ∨ B) ≡ ¬A ∧ ¬B |
| A₁·A₂···Aₙ‾‾‾‾‾‾‾ = A̅₁+A̅₂+···+A̅ₙ | ¬(A₁∧A₂∧···∧Aₙ) ≡ ¬A₁∨¬A₂∨···∨¬Aₙ |



---

### 11. Conversion Rules 


| Rule | Form |
|---|---|
| Conversion of Implication | A → B ≡ ¬A ∨ B |
| Conversion of Biconditional | A ↔ B ≡ (A → B) ∧ (B → A) ≡ (¬A∨B) ∧ (¬B∨A) |


---





Every single problem we solve follows the *same* overall rhythm:

1. **Convert** (→ and ↔ )
2. **De Morgan's + Double Negation** (get rid of all negations)
3. **Distribute / Expand** (open up all brackets)
4. **Complement + Identity/Domination** (kill the  0's and 1's that appear)
5. **Absorb / Commute / Associate** (arrange the terms for a clean expression)


---

## Proof Techniques

### Setting the Scene

Up to now, you've built a toolbox — statements, connectives, quantifiers, logical equivalence. Time to actually use it.

From here on, we ask one question, over and over: **given a mathematical statement that is true, how do we *show* that it's true?**

This is genuinely different from what "proof" meant in school. In school, "prove" often meant "manipulate the algebra until you reach the given answer." Here, "prove" means: start from what's known, and reason forward, step by step, using only logically valid moves, until you reach the claim — with every step defensible if someone challenges it.

### Some Vocabulary You'll See Constantly

Mathematicians have a small set of words for "a true statement," and the choice of word signals something about the statement's role, not its truth. None of these words means "more true" than another — a statement is either true or it isn't. They differ in *why we're stating it*.

- **Axiom** — a starting statement we simply *agree* to accept, without proof. It's the foundation everything else is built on. Example: Euclid's parallel postulate — through a point not on a line, there is exactly one line parallel to it. We don't prove axioms; we choose them as our starting rules of the game.
- **Theorem** — a true statement that has been proved, and is significant enough that we'll lean on it later to prove other things. Not every true fact earns this label — "2 + 3 = 5" is true, but nobody calls it a theorem.
- **Proposition / Result / Observation / Fact** — other names for a true, provable statement, chosen based on how important or how difficult it is. In this course we'll mostly say "Result," because most of what we prove here exists to *illustrate a technique*, not to become a famous fact you'll cite for the rest of your career.
- **Lemma** — a "helper" result. It isn't interesting on its own; its whole purpose is to make the proof of some *other*, more important result possible. (Fun fact: the German word is *hilfsatz*, literally "helping theorem.")
- **Corollary** — a result that falls out almost for free once some earlier result is already proved.

Nearly every result you'll meet in this course is phrased as an implication: *if [some condition], then [some conclusion]*. So before we can prove anything, we need to understand exactly what we're being asked to establish about that implication.

---

### Reading an Implication Correctly

Most results look like this:

> Let $$x \in S$$. If $$P(x)$$, then $$Q(x)$$.

or equivalently

> For all $$x \in S$$, if $$P(x)$$, then $$Q(x)$$.

Both are just informal ways of writing the quantified statement $$\forall x \in S,\ P(x) \Rightarrow Q(x)$$.

Here's the part that trips people up: **this statement isn't really about one specific $$x$$.** It's a claim about *every single* $$x$$ in the domain $$S$$ at once. It's true only if $$P(x) \Rightarrow Q(x)$$ holds for *every* $$x \in S$$ — and false if there's even *one* $$x \in S$$ where it fails.

Recall the implication's truth table:

| $$P(x)$$ | $$Q(x)$$ | $$P(x) \Rightarrow Q(x)$$ |
|:---:|:---:|:---:|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

Look closely at this table, and two shortcuts jump out — cases where you don't even need to check both $$P(x)$$ and $$Q(x)$$ properly, because the outcome is guaranteed no matter what.

#### Trivial Proof: When $$Q(x)$$ Is Just Always True

Look at the table again: whenever $$Q(x)$$ is true, the whole row reads T — regardless of what $$P(x)$$ is. So if you can show $$Q(x)$$ is true for *every* $$x$$ in the domain, without even touching $$P(x)$$, you're done. This is called a **trivial proof**, and no, "trivial" isn't an insult here — it's a technical term for "the conclusion holds unconditionally, so the hypothesis was never needed."

**Example.** *Let $$x \in \mathbb{R}$$. If $$x < 0$$, then $$x^2 + 1 > 0$$.*

We never actually need $$x < 0$$ here. For **any** real $$x$$, $$x^2 \geq 0$$, so $$x^2 + 1 \geq 1 > 0$$. Done — $$Q(x)$$ was true all along, for every real number, hypothesis or no hypothesis.

#### Vacuous Proof: When $$P(x)$$ Is Just Always False

Now look at the F rows in the hypothesis column: whenever $$P(x)$$ is false, the whole implication is true, no matter what $$Q(x)$$ says. So if you can show $$P(x)$$ is *never* true on the domain, the implication is true automatically — for the slightly uncomfortable reason that the "if" part never even gets triggered. This is a **vacuous proof**.

**Example.** *Let $$n \in \mathbb{Z}$$. If $$n^3 > 0$$ and $$3$$ is even, then [anything at all].* Since $$3$$ is never even, the hypothesis can never be true, so the implication holds vacuously — there's simply nothing to check.

These two tricks are rare — most results genuinely need both $$P(x)$$ and $$Q(x)$$ to interact. But they're worth spotting, because when they apply, they save you all the real work.

---

### Direct Proof — the Workhorse

This is the technique you will use more than any other, by a wide margin. The idea is almost embarrassingly simple once it's said out loud:

> To prove $$\forall x \in S,\ P(x) \Rightarrow Q(x)$$: pick an **arbitrary** $$x \in S$$, **assume** $$P(x)$$ is true for that $$x$$, and **show** $$Q(x)$$ must also be true for that same $$x$$.

Why is this enough to cover *every* $$x \in S$$, when we only checked one? Because we never used anything special about the $$x$$ we picked — no particular value, no extra property beyond "it's in $$S$$ and $$P(x)$$ holds." Since the argument works for a completely generic, unspecified element, it works for literally every element that satisfies $$P$$. This is the single most important idea to internalize about direct proofs: **"arbitrary" is doing all the work.**

There's also a small logical shortcut hiding here. Go back to the truth table: whenever $$P(x)$$ is false, the implication is automatically true (we just saw this with vacuous proofs). So a direct proof only needs to worry about the case where $$P(x)$$ is true — that's the *only* case where the implication could possibly fail, so that's the only case we need to check by hand.

#### Before the Example: Two Definitions We'll Lean On Constantly

We'll use even and odd integers to illustrate proof techniques for a while, so let's nail down precise definitions — because in this course, "even" isn't a vague idea, it's a specific, checkable condition.

- An integer $$n$$ is **even** if $$n = 2k$$ for some integer $$k$$.
- An integer $$n$$ is **odd** if $$n = 2k + 1$$ for some integer $$k$$.

Notice we *defined* odd this way rather than as "not even" — technically equivalent, but far more useful, because it hands you a concrete algebraic form ($$2k+1$$) to compute with.

We'll also freely use three facts about integers, without re-proving them each time:

1. The negative of an integer is an integer.
2. The sum (or difference) of two integers is an integer.
3. The product of two integers is an integer.

But — and this is important — properties of *even and odd* integers specifically are **not** free. "The sum of two even integers is even" sounds obvious, but until it's proved from the definition above, we're not allowed to use it.

#### Worked Example

> **Result.** If $$n$$ is an odd integer, then $$3n + 7$$ is an even integer.

**Proof.** Assume $$n$$ is an odd integer. Since $$n$$ is odd, we can write $$n = 2k + 1$$ for some integer $$k$$. Then
$$3n + 7 = 3(2k+1) + 7 = 6k + 3 + 7 = 6k + 10 = 2(3k+5).$$
Since $$3k + 5$$ is an integer (product and sum of integers), $$3n + 7$$ is even by definition. $$\blacksquare$$

**What just happened, in plain terms:**

- We didn't pick a *specific* odd number like $$n = 7$$. We let $$n$$ stand for *any* odd integer at all, which is why the proof covers all of them at once.
- We used the *definition* of odd — writing $$n$$ as $$2k+1$$ — rather than any vague description. This is non-negotiable: to use "$$n$$ is odd" in a calculation, you must convert it to its defining algebraic form.
- The whole goal was to force the final expression into the shape "$$2 \times (\text{some integer})$$", because that's exactly what the definition of *even* demands. Once you see $$6k+10$$, spotting that it factors as $$2(3k+5)$$ is really just working backward from what you needed to show.

**One phrasing detail worth noticing:** the proof says *"Since $$n$$ is odd, we can write..."* — not *"if $$n$$ is odd."* We already assumed $$n$$ is odd in the first line; by the second line it's an established fact for this proof, not a hypothesis still up in the air. Small wording, but it reflects a real distinction in what you currently know versus what you're still assuming.

---

### Proof by Contrapositive

Sometimes a direct proof forces you into a mess. Here's the escape hatch.

For statements $$P$$ and $$Q$$, the **contrapositive** of $$P \Rightarrow Q$$ is $$(\sim Q) \Rightarrow (\sim P)$$. The critical fact — and it's worth checking on a truth table until it feels obvious — is that **an implication and its contrapositive are logically equivalent**:
$$P \Rightarrow Q \;\equiv\; (\sim Q) \Rightarrow (\sim P).$$

| $$P$$ | $$Q$$ | $$P\Rightarrow Q$$ | $$\sim Q$$ | $$\sim P$$ | $$(\sim Q)\Rightarrow(\sim P)$$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| T | T | T | F | F | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | F | T | T | T | T |

The last two columns match on every row — so proving one is exactly as good as proving the other. This means: **to prove $$P(x) \Rightarrow Q(x)$$ for all $$x \in S$$, it is completely legitimate to instead assume $$\sim Q(x)$$ and prove $$\sim P(x)$$.** You're not cutting a corner — you're proving a *different but equivalent* statement, and equivalence means the truth of one guarantees the truth of the other.

#### Why Bother? A Case Where Direct Proof Genuinely Struggles

> **Result.** Let $$x \in \mathbb{Z}$$. If $$5x - 7$$ is even, then $$x$$ is odd.

Try a direct proof first, just to feel the pain: assume $$5x - 7$$ is even, so $$5x - 7 = 2a$$ for some integer $$a$$. Solving for $$x$$ gives $$x = (2a+7)/5$$. Now you're stuck — it isn't even obvious from this expression that $$x$$ is an integer, let alone odd, even though we already know $$x$$ *is* an integer because the problem told us so. The algebra fights you.

Now try the contrapositive. We want $$(\sim Q(x)) \Rightarrow (\sim P(x))$$: *if $$x$$ is even, then $$5x-7$$ is odd.*

**Proof.** Assume $$x$$ is even. Then $$x = 2a$$ for some integer $$a$$. So
$$5x - 7 = 5(2a) - 7 = 10a - 7 = 10a - 8 + 1 = 2(5a-4) + 1.$$
Since $$5a - 4$$ is an integer, $$5x - 7$$ is odd. $$\blacksquare$$

Night and day. Substituting $$x = 2a$$ into $$5x - 7$$ is trivial algebra; substituting a messy expression for $$x$$ was not.

**How do you know in advance which technique to reach for?** A useful rule of thumb: ask which starting assumption gives you something *simpler* to substitute. A direct proof of this result would force you to start from "$$5x - 7$$ is even" — a clunky expression. The contrapositive instead lets you start from "$$x$$ is even" — clean and immediately usable. When the *conclusion's negation* is simpler to work with than the *hypothesis itself*, that's your signal to try the contrapositive.

---

### Proof by Cases

Sometimes an element $$x$$ doesn't hand you one clean algebraic form to substitute — but it does fall into one of a small number of categories, and each category is easy to handle on its own. **Proof by cases** means: split the domain into pieces that cover every possibility, and prove the result separately within each piece.

Common ways to split (you'll see these constantly):

- &#8203;$$n$$ even, or $$n$$ odd (covers all integers)
- &#8203;$$x = 0$$, or $$x < 0$$, or $$x > 0$$ (covers all reals)
- &#8203;$$n = 1$$, or $$n \geq 2$$ (covers all positive integers)

The only rule: your cases must genuinely cover the *entire* domain between them, with no element slipping through the gaps.

#### Worked Example

> **Result.** If $$n \in \mathbb{Z}$$, then $$n^2 + 3n + 5$$ is an odd integer.

Here, there's no single algebraic substitution that handles all integers at once — but "even or odd" splits $$\mathbb{Z}$$ completely, and each half is easy.

**Proof.** We proceed by cases.

**Case 1: $$n$$ is even.** Then $$n = 2x$$ for some integer $$x$$. So
$$n^2+3n+5 = (2x)^2 + 3(2x) + 5 = 4x^2+6x+5 = 2(2x^2+3x+2)+1.$$
Since $$2x^2+3x+2$$ is an integer, $$n^2+3n+5$$ is odd.

**Case 2: $$n$$ is odd.** Then $$n = 2y+1$$ for some integer $$y$$. So
$$n^2+3n+5 = (2y+1)^2+3(2y+1)+5 = 4y^2+10y+9 = 2(2y^2+5y+4)+1.$$
Since $$2y^2+5y+4$$ is an integer, $$n^2+3n+5$$ is odd. $$\blacksquare$$

Since every integer is either even or odd, and the result holds in both cases, it holds for every integer.

**A related idea you'll see by name:** two integers $$x, y$$ are of the **same parity** if both are even or both are odd, and of **opposite parity** if one is even and the other odd. Any result phrased in terms of "same parity" or "opposite parity" is basically begging for a proof by cases, since the definition itself is a two-way split.

---

### Disproving a Statement: Counterexamples

Not every quantified claim you're handed will be true — and showing a claim is *false* uses a completely different (and much shorter) strategy than proving it true.

Recall: $$\sim(\forall x \in S,\ R(x)) \equiv \exists x \in S,\ \sim R(x)$$. In words: if "$$R(x)$$ holds for all $$x$$" is false, that's exactly the same as saying "some $$x$$ makes $$R(x)$$ false." Such an $$x$$ is called a **counterexample**.

This matters because it tells you the proof burden is completely asymmetric:

- To prove $$\forall x \in S,\ R(x)$$, you must handle *every* $$x$$ — one exception ruins it.
- To disprove it, you only need *one* $$x$$ that fails. A single counterexample is a complete, valid proof of falsehood — nothing more is required.

**Example.** Consider the claim: *for every real $$x$$, $$(x^2-1)^2 > 0$$.*

Try $$x = 1$$: $$(1^2-1)^2 = 0^2 = 0$$, which is *not* greater than $$0$$. So $$x=1$$ is a counterexample, and the claim is false. ($$x = -1$$ also works, and these turn out to be the *only* two counterexamples — meaning the modified claim "for every real $$x \neq \pm 1$$, $$(x^2-1)^2 > 0$$" is actually true.)

---

### Proof by Contradiction

This technique doesn't care whether your statement is phrased as an implication at all — it works on any statement $$R$$ you're trying to establish.

The idea: **assume $$R$$ is false, and show that this assumption forces something impossible** — a statement $$C$$ that is both true and false at once ($$C: P \land (\sim P)$$ for some fact $$P$$ you already know). Once you've derived an impossibility from "$$R$$ is false," that assumption itself must have been the problem — so $$R$$ has to be true after all.

If $$R$$ happens to be the implication $$\forall x \in S,\ P(x) \Rightarrow Q(x)$$, here's the useful part: negating it gives
$$\sim(\forall x \in S,\ P(x)\Rightarrow Q(x)) \;\equiv\; \exists x \in S,\ (P(x) \land \sim Q(x)).$$

So a proof by contradiction of an implication always starts the same way: **assume there exists some $$x \in S$$ for which $$P(x)$$ is true and $$Q(x)$$ is false — i.e., assume a counterexample exists — and derive an impossibility from that assumption.** You'll often see proofs literally open with the phrase *"Assume, to the contrary, that..."* — that phrase is your cue that a contradiction is coming.

#### A Clean, Classic Example

> **Result.** There is no smallest positive real number.

This isn't an implication, so direct proof and contrapositive don't naturally apply here — but contradiction handles it easily.

**Proof.** Assume, to the contrary, that there *is* a smallest positive real number; call it $$r$$. Since $$0 < r/2 < r$$, the number $$r/2$$ is a positive real number smaller than $$r$$. But we assumed $$r$$ was the *smallest* positive real number — contradiction. $$\blacksquare$$

The trick, as always with contradiction, is to name the thing you're assuming exists (here, $$r$$), and then hunt for something that breaks the very property that made it special.

---

### Comparing All Three Techniques on the Same Result

It's worth seeing direct proof, contrapositive, and contradiction attack the *same* claim side by side, so the differences stop being abstract.

> **Result.** If $$n$$ is an even integer, then $$3n + 7$$ is odd.

**Direct proof.** Let $$n$$ be even, so $$n = 2x$$ for some integer $$x$$. Then
$$3n+7 = 3(2x)+7 = 6x+7 = 2(3x+3)+1.$$
Since $$3x+3$$ is an integer, $$3n+7$$ is odd. $$\blacksquare$$

**Contrapositive.** Assume $$3n+7$$ is even, so $$3n+7 = 2y$$ for some integer $$y$$. Then
$$n = (3n+7) + (-2n-7) = 2y - 2n - 7 = 2(y-n-4)+1.$$
Since $$y - n - 4$$ is an integer, $$n$$ is odd. $$\blacksquare$$

**Contradiction.** Assume, to the contrary, that there's an even integer $$n$$ with $$3n+7$$ *also* even. Since $$n$$ is even, $$n = 2x$$, so $$3n+7 = 6x+7 = 2(3x+3)+1$$, which is odd — contradicting our assumption that it's even. $$\blacksquare$$

All three are valid. But look at how different the *effort* is: the direct proof is one clean substitution; the contrapositive requires an awkward algebraic rearrangement of $$n$$ in terms of $$y$$; the contradiction proof basically repeats the direct proof's calculation and then adds a contradiction at the end. **When a direct proof is available and clean, most mathematicians reach for it first** — it's usually the easiest to both write and read. But this is a guideline, not a rule; sometimes, as with $$5x-7$$ earlier, direct proof is the one that fights back.

#### A Trickier Comparison: Inequalities

> **Result.** Let $$x$$ be a nonzero real number. If $$x + \dfrac{1}{x} < 2$$, then $$x < 0$$.

**Direct proof.** Assume $$x + \frac{1}{x} < 2$$. Since $$x \neq 0$$, $$x^2 > 0$$. Multiply both sides by $$x^2$$:
$$x^2\left(x+\frac{1}{x}\right) < 2x^2 \implies x^3 + x - 2x^2 < 0 \implies x(x-1)^2 < 0.$$
Since $$(x-1)^2 \geq 0$$ always, and the product $$x(x-1)^2$$ is strictly negative, $$(x-1)^2$$ can't be $$0$$ here — so $$(x-1)^2 > 0$$ strictly. A negative number divided by a positive number is negative, so $$x < 0$$. $$\blacksquare$$

**Contrapositive.** We instead prove: if $$x \geq 0$$, then $$x + \frac{1}{x} \geq 2$$.

*Strategy first:* working backward from the target inequality $$x + \frac1x \ge 2$$, multiplying through by $$x$$ gives $$x^2+1 \ge 2x$$, i.e. $$(x-1)^2 \ge 0$$ — which we already know is always true. Reversing that chain of steps gives the proof:

**Proof.** Assume $$x \geq 0$$; since $$x \neq 0$$, $$x > 0$$. We know $$(x-1)^2 \geq 0$$, i.e., $$x^2 - 2x + 1 \geq 0$$, i.e., $$x^2+1 \geq 2x$$. Dividing both sides by the positive number $$x$$ gives $$x + \frac{1}{x} \geq 2$$, as desired. $$\blacksquare$$

**Contradiction.** Assume, to the contrary, that there's a nonzero real $$x$$ with $$x + \frac1x < 2$$ *and* $$x \geq 0$$. Since $$x \ne 0$$, $$x > 0$$. Multiplying $$x+\frac1x<2$$ by $$x$$ gives $$x^2+1 < 2x$$, i.e. $$(x-1)^2 < 0$$ — impossible, since a square can never be negative. Contradiction. $$\blacksquare$$

Notice the contrapositive proof here is noticeably *cleaner* than the direct one — the direct proof has to fight to justify that $$(x-1)^2$$ is strictly positive rather than just non-negative, while the contrapositive sidesteps that entirely. This is exactly the kind of situation — inequalities where the conclusion's negation gives you a friendlier starting point — where contrapositive tends to shine.

#### A Cheat Sheet: What to Assume, and What Counts as a Mistake

When you're proving $$\forall x \in S,\ P(x) \Rightarrow Q(x)$$, here's what's valid to assume at the *start* of a proof, and what silently breaks the logic:

| You start by assuming... | What this means |
|---|---|
| $$P(x)$$ true, for arbitrary $$x$$ | ✅ Direct proof. Goal: show $$Q(x)$$ true. |
| $$\sim Q(x)$$ true, for arbitrary $$x$$ | ✅ Proof by contrapositive. Goal: show $$\sim P(x)$$ true. |
| There exists $$x$$ with $$P(x)$$ true and $$Q(x)$$ false | ✅ Proof by contradiction. Goal: derive an impossibility. |
| $$P(x)$$ false, for arbitrary $$x$$ | ❌ Mistake — this proves nothing about the implication. |
| $$Q(x)$$ false, for arbitrary $$x$$ | ❌ Mistake. |
| $$P(x)$$ and $$Q(x)$$ both false, for arbitrary $$x$$, or various other "there exists" combinations mixing true/false | ❌ Mistake, except the one contradiction-style opening above. |

The pattern to notice: a valid proof either (a) fixes an *arbitrary* element and assumes something about $$P$$ or $$\sim Q$$ specifically — never $$\sim P$$ or $$Q$$ alone — or (b) assumes the *existence* of a counterexample, for contradiction. Every other opening move quietly assumes something that doesn't actually pin down the truth of the implication.

---

### Mathematical Induction

All four techniques so far — direct, contrapositive, cases, contradiction — can, in principle, be used to prove a statement about *every* element of a set. But for one particular kind of domain — the positive integers — there's a technique tailor-made for the job, because of how that set is built: $$1, 2, 3, \ldots$$, each one obtained from the last by adding $$1$$.

#### The Idea, Before the Formal Statement

Imagine an infinite line of dominoes. If you can guarantee two things — (1) the first domino falls, and (2) *whenever* any domino falls, it knocks over the next one — then you know, without checking each one individually, that *every* domino eventually falls. That's induction, in one picture.

#### The Formal Principle

**Principle of Mathematical Induction.** For each positive integer $$n$$, let $$P(n)$$ be a statement. If

1. $$P(1)$$ is true, and
2. for every positive integer $$k$$, the implication "if $$P(k)$$, then $$P(k+1)$$" is true,

then $$P(n)$$ is true for every positive integer $$n$$.

Step (1) is called the **base case** — checking the first domino falls. Step (2) is called the **inductive step** — checking that each domino, if it falls, knocks over the next one. Crucially, in step (2) you are *not* claiming $$P(k)$$ is actually true for every $$k$$ — that would be assuming the very thing you're trying to prove. You're only claiming the *implication* $$P(k) \Rightarrow P(k+1)$$ holds, for an arbitrary fixed $$k$$. This is itself just... a direct proof, nested inside an induction argument.

*(Where does this principle itself come from? It follows from a deeper fact called the* **Well-Ordering Principle** *— that every nonempty subset of the positive integers has a smallest element. That's a separate discussion; for now, treat induction as a tool you're licensed to use.)*

#### Worked Example: The Sum of the First $$n$$ Positive Integers

> **Result.** For every positive integer $$n$$,
> $$1+2+3+\cdots+n = \frac{n(n+1)}{2}.$$

**Proof.** We use induction.

**Base case ($$n=1$$):** $$1 = \frac{1 \cdot 2}{2}$$, so the statement holds for $$n=1$$.

**Inductive step:** Assume, for some positive integer $$k$$, that
$$1+2+3+\cdots+k = \frac{k(k+1)}{2}.$$
(This assumption is called the **inductive hypothesis**.) We must show the statement also holds for $$k+1$$, i.e., that $$1+2+\cdots+(k+1) = \frac{(k+1)(k+2)}{2}$$.

$$1+2+\cdots+(k+1) = \underbrace{(1+2+\cdots+k)}_{\text{use the inductive hypothesis here}} + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1)+2(k+1)}{2} = \frac{(k+1)(k+2)}{2}.$$

By the Principle of Mathematical Induction, the formula holds for every positive integer $$n$$. $$\blacksquare$$

**A word of warning that trips up almost everyone the first time:** in the inductive step, we assumed the formula holds *for the one specific value $$k$$*, not for every positive integer up to $$k$$, and certainly not for all $$n$$. Writing "assume the formula is true for all positive integers $$k$$" would be circular — you'd be assuming the very conclusion you're trying to reach. The inductive hypothesis is a single, local assumption: *if* it's true at $$k$$, *then* it's true at $$k+1$$ — and the base case is what gets this chain started.

#### Where This Formula Actually Comes From — Gauss's Trick

The induction proof above is completely rigorous, but it doesn't really explain *why* the formula is $$\frac{n(n+1)}{2}$$ — it just confirms it. There's a famous, much more intuitive derivation, often attributed to a young Carl Friedrich Gauss.

Let $$S = 1+2+3+\cdots+n$$. Write the same sum backward:
$$S = n+(n-1)+(n-2)+\cdots+1.$$
Now add the two versions of $$S$$ term by term:
$$2S = (n+1)+(n+1)+(n+1)+\cdots+(n+1) \quad (n \text{ copies, one per term}).$$
So $$2S = n(n+1)$$, giving $$S = \frac{n(n+1)}{2}$$ — the same formula, reached by a clever trick rather than by induction.

**Why show you both?** Induction is a completely general machine — it will grind through *any* claim about positive integers, whether or not a clever shortcut exists. Gauss's trick is elegant but specific to this one sum; it doesn't generalize to arbitrary claims. In this course, you'll mostly rely on induction precisely *because* it's the general-purpose tool, even when — as here — a shorter, cleverer argument happens to exist for a particular case.

---

### Putting It All Together

You now have five genuinely different strategies for proving $$\forall x \in S,\ P(x) \Rightarrow Q(x)$$ (plus induction, for when $$S$$ is specifically the positive integers), and one strategy for disproving it:

- **Trivial / vacuous proof** — for the rare cases where the truth table already guarantees the answer without real work.
- **Direct proof** — assume $$P(x)$$, derive $$Q(x)$$. Try this first.
- **Proof by contrapositive** — assume $$\sim Q(x)$$, derive $$\sim P(x)$$. Reach for this when the *negated conclusion* is easier to compute with than the original hypothesis.
- **Proof by cases** — split the domain into pieces that cover everything, and handle each piece separately.
- **Proof by contradiction** — assume a counterexample exists, and derive something impossible.
- **Mathematical induction** — for claims about all positive integers: check the base case, then show each case implies the next.
- **Counterexample** — to *disprove* a universal claim, one failing instance is a complete proof.

None of these is "the right one" in general — picking a technique is itself part of the mathematical skill you're building, and often the fastest way to find out which one fits is simply to *start* a direct proof and see whether the algebra cooperates.
