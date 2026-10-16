# 6.1 — Operator precedence and associativity

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.1 — Operator precedence and associativity
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.1%** (Lesson 1 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **21.4%** (Lesson 75 of 350 | **275** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.x — Chapter 5 Summary and Comprehensive Quiz](../Chapter_05_Constants_and_Strings/5_x_chapter_5_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.2 — Arithmetic operators](6_2_arithmetic_operators.md)

---

Source: [LearnCPP 6.1](https://www.learncpp.com/cpp-tutorial/operator-precedence-and-associativity/)

---

## Key Points

- **Operator Precedence (Levels 1 to 17)**:
  - Determines which operators are **grouped with their operands first** in a compound expression (Level 1 = highest, Level 17 = lowest).
  - Example: `*` (Level 5) has higher precedence than `+` (Level 6), so `4 + 2 * 3` groups as `4 + (2 * 3)`.
- **Operator Associativity (`L->R` or `R->L`)**:
  - Breaks ties when two adjacent operators have the **same precedence level**.
  - Most operators are **Left-to-Right (`L->R`)**: `7 - 4 - 1` groups as `(7 - 4) - 1`.
  - **Right-to-Left (`R->L`)** operators: **Level 3** (unary `+`, `-`, `++x`, `--x`, `!`, `sizeof`) and **Level 16** (assignment `=`, `+=`, `*=` and conditional `?:`). So `x = y = z` groups as `x = (y = z)`.
- **Key Precedence Hierarchy (High to Low)**:
  1. `::` (Scope resolution)
  2. `()`, `f()`, `x++`, `x--`, `static_cast`
  3. `++x`, `--x`, `!`, unary `+`/`-`, `sizeof` (`R->L`)
  5. `*`, `/`, `%`
  6. `+`, `-`
  7. `<<`, `>>`
  9. `<`, `<=`, `>`, `>=`
  10. `==`, `!=`
  14. `&&` (higher than `||`!)
  15. `||`
  16. `?:`, `=`, `+=`, `-=`, `*=` (`R->L`)
  17. `,` (Comma operator — lowest of all!)
- **Parenthesization Best Practices**:
  - **Parenthesize everything** in non-trivial compound expressions, **except** simple `+`, `-`, `*`, `/` math and the right-hand side of a **single assignment** (`x = y + z;` needs no outer parentheses).
- **Order of Evaluation of Operands Is Unspecified!**
  - Precedence and associativity only dictate **grouping and value computation**, **NOT** the order in which operands or function arguments are evaluated!
  - In `printCalculation(getValue(), getValue(), getValue())`, Clang evaluates arguments left-to-right while GCC evaluates right-to-left!
  - **Rule**: Never write expressions or function calls whose behavior depends on operand/argument evaluation order — extract calls into separate statements first.

---

## Code Examples

### Example 1: Fixing Ambiguous Function Argument Evaluation Order
```cpp
#include <iostream>

int getValue()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

void printCalculation(int x, int y, int z)
{
    std::cout << x + (y * z) << '\n';
}

int main()
{
    // BAD: printCalculation(getValue(), getValue(), getValue()); // Evaluation order is unspecified!

    // GOOD: Evaluate each call in a separate statement to guarantee order:
    int a{ getValue() }; // Always executes 1st
    int b{ getValue() }; // Always executes 2nd
    int c{ getValue() }; // Always executes 3rd

    printCalculation(a, b, c); // Unambiguous!
    return 0;
}
```

---

## Exercises

### Exercise 1: Parenthesize by Precedence & Associativity (Official LearnCPP Quiz)
Add parentheses to each expression below to show how the compiler groups it:
1. `x = 3 + 4 + 5;`
2. `x = y = z;`
3. `z *= ++y + 5;`
4. `a || b && c || d;`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`x = ((3 + 4) + 5);`**
   - Binary `+` (Level 6, `L->R`) has higher precedence than `=` (Level 16).
2. **`x = (y = z);`**
   - Assignment `=` (Level 16) has **Right-to-Left (`R->L`)** associativity.
3. **`z *= ((++y) + 5);`**
   - Prefix `++` (Level 3) is highest, then binary `+` (Level 6), then `*=` (Level 16).
4. **`(a || (b && c)) || d;`**
   - Logical `&&` (Level 14) has higher precedence than `||` (Level 15, `L->R`).
</details>

---

### Exercise 2: Grouping vs Operand Evaluation Order
In the expression `(a * b) + (c * d)`, does the compiler have to evaluate `a * b` before `c * d`? Why or why not?

<details>
<summary><b>Solution & Explanation</b></summary>

**No!** Precedence only guarantees that the *results* of `(a * b)` and `(c * d)` are computed before `+` adds them together. The compiler is completely free to evaluate `c`, `d`, and `c * d` before `a`, `b`, and `a * b`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 11.1% Complete (1/9 Lessons in Chapter 6: Operators)
[████░░░░░░░░░░░░░░░░] 21.4% Complete (75/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.1 — Operator precedence and associativity**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **275 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.2 — Arithmetic operators](6_2_arithmetic_operators.md)
