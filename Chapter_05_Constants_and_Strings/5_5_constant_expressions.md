# 5.5 — Constant expressions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.5 — Constant expressions
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 5 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **19.7%** (Lesson 69 of 350 | **281** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.4 — The as-if rule and compile-time optimization](5_4_the_as_if_rule_and_compile_time_optimization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.6 — Constexpr variables](5_6_constexpr_variables.md)

---

Source: [LearnCPP 5.5](https://www.learncpp.com/cpp-tutorial/constant-expressions/)

---

## Key Points

- **Constant Expression**: A non-empty sequence of literals, constant variables, operators, and function calls where **every part of the expression is evaluatable at compile-time**.
  - Any expression that is not a constant expression is a **non-constant expression** (informally called a **runtime expression**).
- **What CAN Be in a Constant Expression**:
  - Literals (`5`, `1.2`, `'q'`, `"Hello"`).
  - Most operators whose operands are constant expressions (`3 + 4`, `2 * sizeof(int)`).
  - `constexpr` variables and `constexpr` function calls with constant expression arguments.
  - **Historical exception**: `const` **integral** variables (`const int`, `const char`, `const long`) initialized with a constant expression.
- **What CANNOT Be in a Constant Expression**:
  - Non-const variables (`int x{ 5 };`).
  - **`const` non-integral variables**, even with a literal initializer (`const double d{ 1.2 };` is **NOT** usable in a constant expression! Use `constexpr double` instead).
  - Return values of non-`constexpr` functions (even `int five() { return 5; }`).
  - Function parameters (even inside a `constexpr` function).
  - Runtime I/O (`std::cout`, `std::cin`), `new`, `delete`, `throw`, comma operator `,`.
- **When Are Constant Expressions Actually Evaluated at Compile-Time?**
  - The compiler is **only required** to evaluate a constant expression at compile-time in a context that **requires** a constant expression (called a *manifestly constant-evaluated expression*, such as a `constexpr` initializer or `const int` with a constant expression initializer).
  - In contexts that don't require a constant expression (e.g., `int y{ 3 + 4 };`), the compiler is free to evaluate it at compile-time or runtime.

---

## Code Examples

### Example 1: Constant Expressions vs Runtime Expressions
```cpp
#include <iostream>

int five()
{
    return 5; // Return expression is a constant expression, but five() itself is NOT constexpr!
}

int main()
{
    // Usable in constant expressions:
    const int a{ 5 };           // const integral + literal initializer -> constant expression
    const int b{ a + 2 };       // const integral + constant expression initializer -> constant expression

    // NOT usable in constant expressions:
    int c{ 5 };                 // Non-const variable
    const int d{ c };           // Initializer 'c' is not a constant expression
    const double e{ 1.2 };      // const non-integral type (double) -> NOT a constant expression!
    const int f{ five() };      // Non-constexpr function call -> runtime expression

    std::cout << b << ' ' << d << ' ' << e << ' ' << f << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Constant vs Non-Constant Expressions (Official LearnCPP Quiz)
For each statement below, identify:
1. Whether the **initializer** is a constant expression or non-constant expression.
2. Whether the **variable** is usable in a constant expression or not.

```cpp
char a{ 'q' };
const int b{ 0 };
const double c{ 5.0 };
const int d{ a * 2 };       // a defined as char a{ 'q' };
int e{ c + 1.0 };           // c defined as const double c{ 5.0 };
const int f{ d * 2 };       // ASSUME d defined as const int d{ 0 };
const int g{ getNumber() }; // getNumber() returns an int by value
const int h{};              // Extra credit!
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **a) `char a{ 'q' };`**
  - Initializer `'q'`: **Constant expression** (literal).
  - Variable `a`: **Non-constant expression** (not `const`).
- **b) `const int b{ 0 };`**
  - Initializer `0`: **Constant expression** (literal).
  - Variable `b`: **Constant expression** (`const` integral type with a constant expression initializer).
- **c) `const double c{ 5.0 };`**
  - Initializer `5.0`: **Constant expression** (literal).
  - Variable `c`: **Non-constant expression**! `c` is `const`, but `double` is **not an integral type** (only `const` *integral* variables are grandfathered in; floating-point types require `constexpr`).
- **d) `const int d{ a * 2 };` (with `char a{ 'q' };`)**
  - Initializer `a * 2`: **Non-constant expression** (`a` is non-const).
  - Variable `d`: **Non-constant expression** (initializer is not a constant expression).
- **e) `int e{ c + 1.0 };` (with `const double c{ 5.0 };`)**
  - Initializer `c + 1.0`: **Non-constant expression** (`c` is not usable in a constant expression).
  - Variable `e`: **Non-constant expression** (neither `const` nor initialized by a constant expression).
- **f) `const int f{ d * 2 };` (with `const int d{ 0 };`)**
  - Initializer `d * 2`: **Constant expression** (both `d` and `2` are usable in constant expressions).
  - Variable `f`: **Constant expression** (`const` integral type with constant expression initializer).
- **g) `const int g{ getNumber() };`**
  - Initializer `getNumber()`: **Non-constant expression** (non-`constexpr` function call).
  - Variable `g`: **Non-constant expression**.
- **h) `const int h{};` (Extra credit)**
  - Initializer `{}`: Value-initializes `h` to `0` (a constant expression).
  - Variable `h`: **Constant expression** (`const` integral type initialized to constant `0`).
</details>

---

### Exercise 2: Required vs Optional Compile-Time Evaluation
In the two lines below, `3 + 4` is a constant expression in both places. In which line is the compiler **required** to evaluate `3 + 4` at compile time, and why?
```cpp
const int x{ 3 + 4 };
int y{ 3 + 4 };
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **`const int x{ 3 + 4 };`**: The compiler is **required** to evaluate `3 + 4` at compile-time because `x` is a `const` integral variable with a constant expression initializer, making `x` itself usable in subsequent constant expressions.
- **`int y{ 3 + 4 };`**: The compiler is **not required** to evaluate `3 + 4` at compile-time (though it likely will when optimizations are enabled) because `y` is non-const and cannot be used in constant expressions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (5/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 19.7% Complete (69/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.5 — Constant expressions**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **281 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.6 — Constexpr variables](5_6_constexpr_variables.md)
