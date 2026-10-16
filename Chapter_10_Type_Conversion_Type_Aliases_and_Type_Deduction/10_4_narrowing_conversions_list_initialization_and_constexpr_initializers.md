# 10.4 — Narrowing conversions, list initialization, and constexpr initializers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.4 — Narrowing conversions, list initialization, and constexpr initializers
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 4 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **37.1%** (Lesson 130 of 350 | **220** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.3 — Numeric conversions](10_3_numeric_conversions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.5 — Arithmetic conversions](10_5_arithmetic_conversions.md)

---

Source: [LearnCPP 10.4](https://www.learncpp.com/cpp-tutorial/narrowing-conversions-list-initialization-and-constexpr-initializers/)

---

## Key Points

- **Narrowing Conversion**: A potentially unsafe numeric conversion where the destination type may not be able to hold all values of the source type:
  1. **Floating-point $\to$ integral** (ALWAYS narrowing, even if `constexpr` like `5.0`).
  2. **Floating-point $\to$ narrower floating-point** (e.g., `double` $\to$ `float`), *unless* the source is `constexpr` and in range of the destination (even if precision is lost!).
  3. **Integral $\to$ floating-point**, *unless* the source is `constexpr` and can be stored *exactly* in the destination.
  4. **Integral $\to$ another integral** that cannot represent all values of the original type (wider-to-narrower or signed/unsigned flip), *unless* the source is `constexpr` and can be stored *exactly* in the destination.
- **Best Practices**:
  - Avoid narrowing conversions whenever possible.
  - When a narrowing conversion is intentional, make it explicit with `static_cast<T>(expr)`.
- **Brace (List) Initialization Forbids Narrowing**:
  - `int i{ 3.5 };` produces a compile error.
- **`constexpr` Exception Clause**:
  - Allows convenient brace initialization using literals or `constexpr` variables when the compiler can verify at compile time that the exact value fits (`unsigned int u{ 5 };`, `short s{ 5 };`, `float f{ 1.5 };`) without needing literal suffixes or `static_cast`.
  - If a `constexpr` value does *not* fit (`unsigned int u{ -5 };`), brace initialization fails to compile!

---

## Code Examples

### Example 1: Narrowing Errors vs `constexpr` Exception Clauses in Brace Initialization
```cpp
#include <iostream>

int main()
{
    // 1. Runtime variable narrowing -> COMPILE ERROR with {}
    int runtimeVal{ 5 };
    // unsigned int u0{ runtimeVal }; // Error: runtime int -> unsigned int is narrowing

    // 2. constexpr integral in-range -> OK (constexpr exception clause!)
    constexpr int constPos{ 5 };
    unsigned int u1{ constPos };      // OK: 5 fits exactly in unsigned int
    short s1{ 5 };                    // OK: 5 fits exactly in short

    // 3. constexpr integral out-of-range -> COMPILE ERROR
    constexpr int constNeg{ -5 };
    // unsigned int u2{ constNeg };   // Error: -5 cannot be represented in unsigned int

    // 4. Floating-point to integral -> ALWAYS narrowing (even if constexpr!)
    // int i1{ 5.0 };                 // Error: double -> int is always narrowing
    int i2{ static_cast<int>(5.0) };  // OK: explicit static_cast

    // 5. constexpr double -> float -> OK if in range (even with precision loss!)
    float f1{ 1.23456789 };           // OK (not narrowing per C++ rules, though loses precision)

    std::cout << u1 << ' ' << s1 << ' ' << i2 << ' ' << f1 << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Will It Compile with Brace Initialization?
Determine which of the following lines inside `main()` will compile and which will fail due to narrowing conversion:
```cpp
int main()
{
    int x{ 10 };
    constexpr int cx{ 10 };
    constexpr int cneg{ -1 };

    unsigned int a{ x };      // (a)
    unsigned int b{ cx };     // (b)
    unsigned int c{ cneg };   // (c)
    int d{ 10.0 };            // (d)
    float e{ 0.1 };           // (e)
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **(a) Fails**: `x` is not `constexpr`, so `int` $\to$ `unsigned int` is a narrowing conversion disallowed by `{}`.
- **(b) Compiles**: `cx` is `constexpr` (`10`) and fits exactly in `unsigned int`.
- **(c) Fails**: `cneg` is `constexpr` (`-1`), which cannot be stored in `unsigned int`.
- **(d) Fails**: Floating-point (`10.0`) to integral (`int`) has no `constexpr` exception clause and is always narrowing.
- **(e) Compiles**: `0.1` is a `constexpr` `double` in range of `float` (even though precision is lost).
</details>

---

### Exercise 2: Making Intentional Narrowing Explicit
Rewrite the following code so that it uses brace initialization and compiles cleanly without warnings:
```cpp
void setPixel(int x, int y) {}

int main()
{
    double mouseX = 120.7;
    double mouseY = 45.2;
    setPixel(mouseX, mouseY);
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
void setPixel(int x, int y) {}

int main()
{
    double mouseX{ 120.7 };
    double mouseY{ 45.2 };
    setPixel(static_cast<int>(mouseX), static_cast<int>(mouseY));
    return 0;
}
```
**Explanation:** Using `static_cast<int>` documents that truncating the `double` coordinates to `int` is intentional and silences compiler narrowing warnings.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (4/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[███████░░░░░░░░░░░░░] 37.1% Complete (130/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.4 — Narrowing conversions, list initialization, and constexpr initializers**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **220 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.5 — Arithmetic conversions](10_5_arithmetic_conversions.md)
