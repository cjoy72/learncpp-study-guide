# 6.7 — Relational operators and floating point comparisons

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.7 — Relational operators and floating point comparisons
> - **Chapter Progress:** `[████████████████░░░░]` **77.8%** (Lesson 7 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **23.1%** (Lesson 81 of 350 | **269** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.6 — The conditional operator](6_6_the_conditional_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.8 — Logical operators](6_8_logical_operators.md)

---

Source: [LearnCPP 6.7](https://www.learncpp.com/cpp-tutorial/relational-operators-and-floating-point-comparisons/)

---

## Key Points

- **The Six Relational Operators**:
  - `>` (greater than), `<` (less than), `>=` (greater than or equal), `<=` (less than or equal) — Precedence Level 9 (`L->R`).
  - `==` (equality), `!=` (inequality) — Precedence Level 10 (`L->R`).
  - Return `bool` (`true` or `false`).
- **Floating-Point Comparison Pitfall**:
  - Due to rounding errors in binary floating-point representation, **never use `==` or `!=` on floating-point numbers**!
  - `0.1 + 0.2 == 0.3` evaluates to `false` because `0.1 + 0.2` produces `0.3000000000000000444...`.
- **Epsilon Comparisons**:
  - An **epsilon** is a small tolerance value representing acceptable difference.
  - **Absolute Epsilon (`std::abs(a - b) <= absEps`)**: Works only when the magnitude of the numbers is close to 1. Fails when numbers are very large (epsilon is too small) or very small (epsilon is too large).
  - **Relative Epsilon (`std::abs(a - b) <= (std::max(std::abs(a), std::abs(b)) * relEps)`)**: Scales with magnitude. Works great for large and medium numbers, but breaks when numbers approach zero.
  - **Combined Abs/Rel Epsilon Comparison (Knuth's approach)**:
    - Checks absolute epsilon first for numbers near zero, and relative epsilon for all other magnitudes.

---

## Code Examples

### Example 1: Floating-Point Rounding Error
```cpp
#include <iostream>
#include <iomanip>

int main()
{
    constexpr double d1{ 100.0 - 99.99 }; // Expected: 0.01
    constexpr double d2{ 10.0 - 9.99 };   // Expected: 0.01

    if (d1 == d2)
        std::cout << "d1 == d2\n";
    else
        std::cout << "d1 != d2\n"; // Prints "d1 != d2" due to rounding errors!

    std::cout << std::setprecision(17);
    std::cout << "d1: " << d1 << '\n'; // 0.010000000000005116
    std::cout << "d2: " << d2 << '\n'; // 0.0099999999999997868

    return 0;
}
```

### Example 2: Robust Floating-Point Equality Function
```cpp
#include <algorithm> // for std::max
#include <cmath>     // for std::abs
#include <iostream>

// Robust comparison using absolute and relative epsilon
bool approximatelyEqualAbsRel(double a, double b, double absEpsilon, double relEpsilon)
{
    // Check if the numbers are really close -- needed when comparing numbers near zero.
    if (std::abs(a - b) <= absEpsilon)
        return true;

    // Otherwise fall back to Knuth's relative epsilon algorithm
    return (std::abs(a - b) <= (std::max(std::abs(a), std::abs(b)) * relEpsilon));
}

int main()
{
    constexpr double a{ 0.1 + 0.2 };
    constexpr double b{ 0.3 };

    std::cout << std::boolalpha;
    std::cout << "Direct equality (a == b): " << (a == b) << '\n'; // false
    std::cout << "Epsilon equality: " << approximatelyEqualAbsRel(a, b, 1e-12, 1e-8) << '\n'; // true

    return 0;
}
```

---

## Exercises

### Exercise 1: Evaluating Precedence with Relational Operators
Add parentheses to indicate the grouping order of:
```cpp
bool res = a + 5 > b * 2 == c <= d;
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Grouping**: `bool res = (((a + 5) > (b * 2)) == (c <= d));`

**Explanation**:
1. Multiplicative `*` (Level 5) and Additive `+` (Level 6) run first: `(a + 5)` and `(b * 2)`.
2. Relational `>` and `<=` (Level 9) run next: `((a + 5) > (b * 2))` and `(c <= d)`.
3. Equality `==` (Level 10) runs after relational operators.
4. Assignment `=` (Level 16) runs last.
</details>

---

### Exercise 2: Why Absolute Epsilon Fails for Small Numbers
Why does an absolute epsilon of `0.0001` fail when comparing two very small numbers like `0.0000001` and `0.00005`?

<details>
<summary><b>Solution & Explanation</b></summary>

The difference between `0.00005` and `0.0000001` is approximately `0.0000499`, which is strictly smaller than `0.0001`. Therefore, an absolute epsilon check considers them "equal", even though one number is 500 times larger than the other!
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 77.8% Complete (7/9 Lessons in Chapter 6: Operators)
[█████░░░░░░░░░░░░░░░] 23.1% Complete (81/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.7 — Relational operators and floating point comparisons**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **269 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.8 — Logical operators](6_8_logical_operators.md)
