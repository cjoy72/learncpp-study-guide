# 1.10 — Introduction to expressions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.10 — Introduction to expressions
> - **Chapter Progress:** `[█████████████████░░░]` **83.3%** (Lesson 10 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.9%** (Lesson 24 of 350 | **326** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.9 — Introduction to literals and operators](1_9_introduction_to_literals_and_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.11 — Developing your first program](1_11_developing_your_first_program.md)

---

> **Source**: [LearnCPP 1.10 — Introduction to expressions](https://www.learncpp.com/cpp-tutorial/introduction-to-expressions/)

---

## Key Points (Short & Clear)

1. **What is an Expression?**:
   - A non-empty sequence of **literals, variables, operators, and function calls** that calculates a single value.
   - **Evaluation**: The process of executing an expression.
   - **Result (Return Value)**: The single value produced when an expression is evaluated.
   - **Key Insight**: Anywhere C++ expects a single value, you can put a value-producing **expression** instead!
2. **Expression vs. Statement**:
   - **Expression**: Calculates a value (`2 + 3`, `x = 5`). Does **NOT** end with a semicolon `;` and cannot be compiled by itself.
   - **Statement**: Performs an action (`int x { 2 + 3 };`, `return 0;`). Usually ends with `;`.
3. **Expression Statements**:
   - Turning an expression into a statement by adding a **semicolon (`;`)** at the end: e.g., `x = 5;` or `std::cout << x;`.
   - Any return value produced by the expression statement is **discarded**, so expression statements are only useful when the expression has a **side effect**!
   - **Useless expression statement**: `2 * 3;` (calculates `6`, discards `6`, and has zero side effects—compilers warn about this!).
4. **Expression Types**:
   - **Subexpression**: An expression used as an operand inside a larger expression (in `x = 4 + 5`, `x` and `4 + 5` are subexpressions; inside `4 + 5`, `4` and `5` are subexpressions).
   - **Full expression**: An expression that is *not* a subexpression of another expression.
   - **Compound expression**: An expression containing **two or more uses of operators** (e.g., `x = 4 + 5` uses `operator=` and `operator+`).

---

## Examples in Action

### Example 1: Expressions Inside Variable Initializers

Syntax pattern: `type identifier { expression };`

```cpp
int five()
{
    return 5;
}

int main()
{
    int a { 2 };           // Expression is literal '2' -> evaluates to 2
    int b { 2 + 3 };       // Expression is '2 + 3' -> evaluates to 5
    int c { (2 * 3) + 4 }; // Compound expression -> evaluates to 10
    int d { b };           // Expression is variable 'b' -> evaluates to 5
    int e { five() };      // Expression is function call 'five()' -> evaluates to 5

    return 0;
}
```

---

### Example 2: Useful vs. Useless Expression Statements

```cpp
#include <iostream>

int main()
{
    int x {};

    // USEFUL Expression Statements (have observable side effects):
    x = 5;                 // Side effect: changes x to 5 (return value x is discarded)
    std::cout << x << '\n'; // Side effect: prints 5 (return value std::cout is discarded)

    // USELESS Expression Statement (no side effect, result 6 is discarded!):
    // 2 * 3; // Compiler warning: statement has no effect [-Wunused-value]

    return 0;
}
```

---

## Exercises

### Exercise 1: Statement vs. Expression (LearnCPP Quiz)
In one short sentence, what is the fundamental difference between a **statement** and an **expression**?

---

### Exercise 2: Classify Each Line of Code (LearnCPP Quiz)
Classify each line below into one of three categories:
- **(A)** Statement that does *not* contain an expression
- **(B)** Statement that *contains* an expression (but is not an expression statement)
- **(C)** Expression statement

1. `int x;`
2. `int x = 5;`
3. `x = 5;`
4. `foo();` *(where `foo` is a function)*
5. `std::cout << x;`
6. `return 2 + 3;`

---

### Exercise 3: Subexpressions & Compound Expressions
Consider the full expression:
```cpp
y = 10 + 20 * 3
```
1. Is this a **compound expression**? Why?
2. What are the two top-level **subexpressions** of `operator=`?

---

### Exercise 4: Mental Execution Trace (LearnCPP Quiz)
Without compiling, trace this program line by line in your head and write down the exact 3 lines of output:
```cpp
#include <iostream>

int main()
{
    std::cout << 2 + 3 << '\n';

    int x { 6 };
    int y { x - 2 };
    std::cout << y << '\n';

    int z {};
    z = x;
    std::cout << z * x << '\n';

    return 0;
}
```

---

## Solutions & Explanations

### Solution 1: Statement vs. Expression
**Answer:** **Statements** are used when we want the program to *perform an action*, whereas **expressions** are used when we want the program to *calculate a value*.

---

### Solution 2: Classify Each Line of Code
1. **`int x;`** $\rightarrow$ **(A) Statement that does not contain an expression** (pure variable definition; `x` is being defined, not evaluated).
2. **`int x = 5;`** $\rightarrow$ **(B) Statement that contains an expression** (variable definition statement where the initializer `5` is an expression).
3. **`x = 5;`** $\rightarrow$ **(C) Expression statement** (the expression `x = 5` followed by `;`).
4. **`foo();`** $\rightarrow$ **(C) Expression statement** (a function call `foo()` is an expression, followed by `;`).
5. **`std::cout << x;`** $\rightarrow$ **(C) Expression statement** (`operator<<` with operands `std::cout` and `x`, followed by `;`).
6. **`return 2 + 3;`** $\rightarrow$ **(B) Statement that contains an expression** (a `return` statement containing the expression `2 + 3`).

---

### Solution 3: Subexpressions & Compound Expressions
1. **Yes**, because it uses **two or more operators** (`operator=`, `operator+`, and `operator*`).
2. The left subexpression is **`y`**, and the right subexpression is **`10 + 20 * 3`**.

---

### Solution 4: Mental Execution Trace
```text
5
4
36
```
- Line 1: `2 + 3` evaluates to **`5`**.
- Line 2: `x` is `6`, so `y { x - 2 }` initializes `y` to `6 - 2 =` **`4`**.
- Line 3: `z = x` assigns `6` to `z`, so `z * x` evaluates `6 * 6 =` **`36`**.

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 83.3% Complete (10/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 6.9% Complete (24/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.10 — Introduction to expressions**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **326 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.11 — Developing your first program](1_11_developing_your_first_program.md)
