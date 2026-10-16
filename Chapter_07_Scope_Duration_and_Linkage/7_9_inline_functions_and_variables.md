# 7.9 — Inline functions and variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.9 — Inline functions and variables
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 9 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **27.7%** (Lesson 97 of 350 | **253** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.8 — Why (non-const) global variables are evil](7_8_why_non_const_global_variables_are_evil.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.10 — Sharing global constants across multiple files using inline variables](7_10_sharing_global_constants_across_multiple_files_using_inline_variables.md)

---

Source: [LearnCPP 7.9](https://www.learncpp.com/cpp-tutorial/inline-functions-and-variables/)

---

## Key Points

- **Historical Inline Expansion**:
  - The `inline` keyword originally requested that the compiler replace function calls with the actual body of the function code in-place to avoid call overhead.
  - Modern compilers optimize and inline functions automatically when beneficial, largely ignoring manual `inline` hints for optimization.
- **The Modern Meaning of `inline` (One Definition Rule / ODR)**:
  - In modern C++, `inline` tells the compiler and linker that **multiple identical definitions of the function or variable across different translation units (files) are allowed**.
  - Without `inline`, defining a non-templated function in a header file included in multiple `.cpp` files causes a linker error: *duplicate symbol / ODR violation*.
  - With `inline`, the linker consolidates identical definitions into a single program entity.
- **Inline Variables (C++17)**:
  - C++17 introduced the `inline` keyword for variables.
  - Allows variables (especially global constants) to be defined in header files without causing duplicate symbol errors when included across multiple translation units.
  - `constexpr` functions are **implicitly inline**.
  - `constexpr` variables are **not** implicitly inline (except static members), so use `inline constexpr` in headers!

---

## Code Examples

### Example 1: Header-Defined Inline Function and Variable (C++17)
```cpp
// math_utils.h
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

// Allowed in header included across multiple cpp files:
inline constexpr double pi{ 3.141592653589793 };

// Multiple identical definitions across translation units will be consolidated:
inline int add(int x, int y)
{
    return x + y;
}

#endif
```

---

## Exercises

### Exercise 1: Why Use `inline` on Header Functions?
Why does defining a regular non-inline function inside a header file cause linker errors if included in multiple `.cpp` files?

<details>
<summary><b>Solution & Explanation</b></summary>

Under the C++ One Definition Rule (ODR), a non-inline function can only have one definition across the entire program. If a header contains `int add(int a, int b) { return a + b; }` and is included in two `.cpp` files, both compile into separate `.o` object files containing a definition of `add`. When the linker combines them, it encounters multiple definitions of the same symbol and issues a duplicate definition error. Marking it `inline` permits multiple identical definitions that the linker coalesces.
</details>

---

### Exercise 2: `constexpr` vs. `inline`
Are `constexpr` functions automatically inline? Are `constexpr` variables automatically inline?

<details>
<summary><b>Solution & Explanation</b></summary>

- `constexpr` **functions** are implicitly `inline` in C++.
- `constexpr` **variables** are **not** implicitly `inline` (unless they are static members of a class). In C++17, to define a global constant variable in a header file without ODR violations, it must be explicitly declared `inline constexpr`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (9/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 27.7% Complete (97/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.9 — Inline functions and variables**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **253 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.10 — Sharing global constants across multiple files using inline variables](7_10_sharing_global_constants_across_multiple_files_using_inline_variables.md)
