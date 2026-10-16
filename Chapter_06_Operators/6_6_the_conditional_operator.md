# 6.6 — The conditional operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.6 — The conditional operator
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 6 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **22.9%** (Lesson 80 of 350 | **270** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.5 — The comma operator](6_5_the_comma_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.7 — Relational operators and floating point comparisons](6_7_relational_operators_and_floating_point_comparisons.md)

---

Source: [LearnCPP 6.6](https://www.learncpp.com/cpp-tutorial/the-conditional-operator/)

---

## Key Points

- **The Conditional Operator (`?:`)**:
  - C++'s only **ternary operator** (takes 3 operands): `<condition> ? <expression1> : <expression2>`.
  - If `<condition>` evaluates to `true`, `<expression1>` is evaluated; if `false`, `<expression2>` is evaluated.
  - The operand not chosen is **not evaluated** (guaranteed branch evaluation, no unnecessary side effects).
- **Conditional Operator vs. `if-else`**:
  - `if-else` is a **statement** (produces no value directly).
  - `?:` is an **expression** (produces a value).
  - Can be used where an expression is required: initializing a `const` or `constexpr` variable, inlining inside a stream output (`std::cout`), or passing an argument directly to a function.
- **Type Requirements**:
  - Both `<expression1>` and `<expression2>` must have the same type, or types that can be implicitly converted to a common type.
  - Example: `true ? 5 : 2.5` evaluates to double `5.0`.
- **Precedence Warning**:
  - `?:` has very low precedence (Level 16).
  - When used with `<<` (Level 7) or binary operators, **always enclose the entire conditional expression in parentheses**:
    - `std::cout << (x > y ? x : y);` (Correct)
    - `std::cout << x > y ? x : y;` (Bug! Groups as `(std::cout << x) > y ? x : y;`)
- **Best Practice**:
  - Use `?:` for simple single-line conditional initialization, return, or printing.
  - Avoid nesting `?:` or using it for complex logic; prefer `if-else` for readability.

---

## Code Examples

### Example 1: Initializing Const Variables and Safe Stream Output
```cpp
#include <iostream>

int main()
{
    constexpr bool isMember{ true };

    // Initializing a const variable based on condition (impossible with simple if-else without helper function)
    constexpr double discount{ isMember ? 0.20 : 0.05 };

    int x{ 10 };
    int y{ 20 };

    // Always parenthesize inside << stream expressions
    std::cout << "The greater value is: " << (x > y ? x : y) << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Const Initialization with Ternary Operator
Rewrite the following `if-else` structure so that `taxRate` can be made `constexpr`:
```cpp
constexpr bool isExempt{ false };
double taxRate{};
if (isExempt)
    taxRate = 0.0;
else
    taxRate = 0.08;
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
constexpr bool isExempt{ false };
constexpr double taxRate{ isExempt ? 0.0 : 0.08 };
```

**Explanation**: Because `if-else` is a statement, assigning to `taxRate` inside an `if` requires `taxRate` to be mutable (`non-const`). The conditional operator is an expression, allowing direct compile-time initialization of `constexpr double`.
</details>

---

### Exercise 2: Identify the Bug
What is wrong with the following line of code, and how do you fix it?
```cpp
std::cout << x > y ? "greater" : "not greater";
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Bug**: `<<` has higher precedence than `>` and `?:`. The statement groups as:
```cpp
((std::cout << x) > y) ? "greater" : "not greater";
```
This attempts to compare `std::cout` with `y`, which causes a compile error.

**Fix**: Wrap the entire conditional expression in parentheses:
```cpp
std::cout << (x > y ? "greater" : "not greater");
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (6/9 Lessons in Chapter 6: Operators)
[█████░░░░░░░░░░░░░░░] 22.9% Complete (80/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.6 — The conditional operator**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **270 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.7 — Relational operators and floating point comparisons](6_7_relational_operators_and_floating_point_comparisons.md)
