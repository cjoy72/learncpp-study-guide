# 7.7 — External linkage and variable forward declarations

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.7 — External linkage and variable forward declarations
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **46.7%** (Lesson 7 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **27.1%** (Lesson 95 of 350 | **255** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.6 — Internal linkage](7_6_internal_linkage.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.8 — Why (non-const) global variables are evil](7_8_why_non_const_global_variables_are_evil.md)

---

> **Source**: [LearnCPP 7.7 — External linkage and variable forward declarations](https://www.learncpp.com/cpp-tutorial/external-linkage-and-variable-forward-declarations/)

---

## Key Points

- **What is External Linkage?**:
  - An identifier with **external linkage** is visible to the linker and can be used both in the file where it is defined and in **other translation units** (via a forward declaration).
- **Functions & Non-Const Globals**:
  - **Functions** have external linkage by default (forward declared via function prototype `void sayHi();`).
  - **Non-const global variables** have external linkage by default (`int g_x { 2 };`).
  - **`const` global variables** have internal linkage by default, so they require `extern` on their definition to be given external linkage: `extern const int g_y { 3 };`.
- **Variable Forward Declarations via `extern`**:
  - To use an external global variable defined in another file, declare it with `extern` and **no initializer**:
    - Non-const forward declaration: `extern int g_x;`
    - Const forward declaration: `extern const int g_y;`
- **Important Rules & Warnings**:
  - **Context of `extern`**:
    - `extern` **with no initializer** (`extern int g_x;`) = **forward declaration**.
    - `extern` **on a `const` with an initializer** (`extern const int g_y{ 3 };`) = **external definition**.
  - **Do NOT use `extern` on a non-const definition with an initializer** (`extern int g_x{ 1 };` triggers a compiler warning because `int g_x{ 1 };` is already external by default).
  - **Do NOT use `extern` on an uninitialized non-const definition** (`extern int g_x;` is a forward declaration, not a definition!).
  - **`constexpr` cannot be forward declared** (`extern constexpr int g_z;` is illegal because the compiler needs the value at compile time in the current file).

---

## Code Examples

### Example 1: Variable Definitions vs. Forward Declarations

```cpp
#include <iostream>

// In a multi-file program, these definitions would live in a.cpp:
int g_x{ 2 };              // non-const global has external linkage by default
extern const int g_y{ 3 }; // extern gives const global external linkage

// And these forward declarations would live in main.cpp:
extern int g_x;            // forward declaration for non-const global g_x
extern const int g_y;      // forward declaration for const global g_y

int main()
{
    std::cout << g_x << ' ' << g_y << '\n'; // prints 2 3
    return 0;
}
```
**Output:**
```text
2 3
```

---

## Exercises

### Exercise 1: Scope, Duration, and Linkage of Global Variables (Official LearnCPP Quiz #1)
What's the difference between a variable's **scope**, **duration**, and **linkage**? What kind of scope, duration, and linkage do global variables have?

<details><summary><b>Solution & Explanation</b></summary>

- **Scope** determines *where* a variable is accessible. **Duration** determines *when* a variable is created and destroyed. **Linkage** determines whether the variable can be exported to another file or not.
- **Global variables** have:
  - **Global scope (file scope)**: Accessible from the point of declaration to the end of the file in which they are declared.
  - **Static duration**: Created when the program starts and destroyed when it ends.
  - **Either internal or external linkage**: Internal via `static` (or by default for `const`/`constexpr`), or external via `extern` (or by default for non-const globals).

</details>

---

### Exercise 2: Definition vs. Forward Declaration Quiz
Classify each global-scope statement below as a **definition**, a **forward declaration**, or a **compile error/warning**:
1. `int g_a;`
2. `extern int g_b;`
3. `extern int g_c { 5 };`
4. `extern const int g_d { 5 };`
5. `extern const int g_e;`
6. `extern constexpr int g_f;`

<details><summary><b>Solution & Explanation</b></summary>

1. `int g_a;` $\rightarrow$ **Definition** (uninitialized external non-const global, zero-initialized to `0`).
2. `extern int g_b;` $\rightarrow$ **Forward declaration** for a non-const global defined elsewhere.
3. `extern int g_c { 5 };` $\rightarrow$ **Definition with compiler warning** (redundant `extern` on initialized non-const global).
4. `extern const int g_d { 5 };` $\rightarrow$ **Definition** of an external `const` global variable.
5. `extern const int g_e;` $\rightarrow$ **Forward declaration** for an external `const` global variable.
6. `extern constexpr int g_f;` $\rightarrow$ **Compile error!** `constexpr` variables cannot be forward declared.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 46.7% Complete (7/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 27.1% Complete (95/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.7 — External linkage and variable forward declarations**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **255 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.8 — Why (non-const) global variables are evil](7_8_why_non_const_global_variables_are_evil.md)
