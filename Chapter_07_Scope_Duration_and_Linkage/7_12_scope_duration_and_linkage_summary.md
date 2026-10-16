# 7.12 — Scope, duration, and linkage summary

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.12 — Scope, duration, and linkage summary
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 12 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 100 of 350 | **250** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.11 — Static local variables](7_11_static_local_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.13 — Using declarations and using directives](7_13_using_declarations_and_using_directives.md)

---

Source: [LearnCPP 7.12](https://www.learncpp.com/cpp-tutorial/scope-duration-and-linkage-summary/)

---

## Key Points

- **Definitions**:
  - **Scope**: *Where* an identifier can be accessed in the source code (Block scope vs. File/Global namespace scope).
  - **Duration (Lifetime)**: *When* an object is created and destroyed (Automatic, Static, Dynamic).
  - **Linkage**: Whether multiple declarations in different scopes or files refer to the *same* object or function (No linkage, Internal linkage, External linkage).

### Master Summary Matrix

| Variable Type | Definition Example | Scope | Duration | Linkage |
| :--- | :--- | :--- | :--- | :--- |
| **Local variable** | `int x{ 1 };` | Block | Automatic | None |
| **Static local variable** | `static int s_x{ 1 };` | Block | Static | None |
| **Internal global variable** | `static int g_x{ 1 };` or `constexpr int g_x{ 1 };` | File | Static | Internal |
| **External global variable** | `int g_x{ 1 };` | File | Static | External |
| **External global (forward decl)** | `extern int g_x;` | File | Static | External |
| **Inline global variable (C++17)** | `inline constexpr int g_x{ 1 };` | File | Static | External |

- **Linkage Rules for Global Constants**:
  - `const` and `constexpr` global variables have **internal linkage by default**.
  - Non-const global variables have **external linkage by default**.
  - Prefixing with `extern` gives `const`/`constexpr` variables **external linkage**.
  - Prefixing with `inline` (C++17) allows defining them in headers with external linkage and no ODR violations.

---

## Code Examples

### Example 1: Comparing Identifiers
```cpp
#include <iostream>

int g_a{ 1 };             // File scope, static duration, external linkage
static int g_b{ 2 };      // File scope, static duration, internal linkage
inline constexpr int g_c{ 3 }; // File scope, static duration, external linkage (inline)

void test()
{
    int local{ 4 };        // Block scope, automatic duration, no linkage
    static int s_var{ 5 }; // Block scope, static duration, no linkage
}

int main()
{
    test();
    return 0;
}
```

---

## Exercises

### Exercise 1: Identify Scope, Duration, and Linkage
For each identifier below, specify its scope, duration, and linkage:
1. `int x{ 5 };` defined inside a function.
2. `static int g_y{ 10 };` defined outside any function.
3. `static int s_z{ 15 };` defined inside a function.
4. `inline constexpr double gravity{ 9.8 };` in a header.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`x`**: Block scope, automatic duration, no linkage.
2. **`g_y`**: File (global) scope, static duration, internal linkage.
3. **`s_z`**: Block scope, static duration, no linkage.
4. **`gravity`**: File (global) scope, static duration, external linkage.
</details>

---

### Exercise 2: Linkage of `const` vs Non-const Globals
Why does `const int g_val{ 42 };` outside any function have internal linkage by default, whereas `int g_val{ 42 };` has external linkage?

<details>
<summary><b>Solution & Explanation</b></summary>

In C++, `const` and `constexpr` variables defined at file scope default to internal linkage so they can be placed into header files without causing duplicate symbol / ODR linker errors if included in multiple translation units. Non-const variables default to external linkage so they can be declared across different source files using `extern`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (12/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 28.6% Complete (100/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.12 — Scope, duration, and linkage summary**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **250 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.13 — Using declarations and using directives](7_13_using_declarations_and_using_directives.md)
