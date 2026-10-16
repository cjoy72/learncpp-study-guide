# 11.10 — Using function templates in multiple files

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.10 — Using function templates in multiple files
> - **Chapter Progress:** `[██████████████████░░]` **90.9%** (Lesson 10 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **41.7%** (Lesson 146 of 350 | **204** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.9 — Non-type template parameters](11_9_non_type_template_parameters.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.x — Chapter 11 summary and quiz](11_x_chapter_11_summary_and_quiz.md)

---

Source: [LearnCPP 11.10](https://www.learncpp.com/cpp-tutorial/using-function-templates-in-multiple-files/)

---

## Key Points

- **Why Putting Template Definitions in `.cpp` Files Fails**:
  - A function template is not a compiled function—it is a stencil that the compiler uses to instantiate functions *when it sees a call*.
  - If `main.cpp` only sees a forward declaration `template <typename T> T addOne(T x);` and the definition is hidden in `add.cpp`, `main.cpp` cannot instantiate `addOne<int>`, and `add.cpp` doesn't instantiate it either (if not called there), causing a **linker error (unresolved external symbol)**!
- **Solution: Define Templates in Header (`.h`) Files**:
  - Put the **full definition** of function templates directly inside a header file (`.h`) and `#include` that header wherever the template is used.
- **Why Doesn't This Violate the One-Definition Rule (ODR)?**
  1. **Template definitions** are exempt from the one-definition-per-program rule (identical template definitions in multiple translation units are allowed).
  2. **Functions implicitly instantiated from templates are implicitly `inline`**, so identical instantiated functions across multiple `.cpp` files are merged by the linker without ODR errors.

---

## Code Examples

### Example 1: Sharing a Function Template Across Multiple Files via a Header
```cpp
// --- max.h ---
#ifndef MAX_H
#define MAX_H

template <typename T>
T max(T x, T y)
{
    return (x < y) ? y : x;
}

#endif

// --- main.cpp ---
// #include "max.h"
#include <iostream>

int main()
{
    std::cout << max(3, 5) << '\n';     // Instantiates max<int>(int, int)
    std::cout << max(2.5, 1.1) << '\n'; // Instantiates max<double>(double, double)
    return 0;
}
```

---

## Exercises

### Exercise 1: Diagnose the Linker Error
A programmer splits their template into two files as shown below and gets an `unresolved external symbol "int triple<int>(int)"` linker error. Explain why and how to fix it.
```cpp
// math.h
#ifndef MATH_H
#define MATH_H
template <typename T>
T triple(T x);
#endif

// math.cpp
#include "math.h"
template <typename T>
T triple(T x) { return x * 3; }

// main.cpp
#include "math.h"
#include <iostream>
int main() { std::cout << triple(4) << '\n'; }
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Why it fails:** When compiling `main.cpp`, the compiler only sees the forward declaration of `triple<T>` from `math.h`, so it cannot instantiate `triple<int>(int)`. When compiling `math.cpp`, no call to `triple<int>(int)` exists, so nothing is instantiated there either. The linker then fails to find `triple<int>(int)`.

**Fix:** Move the entire definition of `triple<T>` into `math.h` and delete `math.cpp`.
</details>

---

### Exercise 2: ODR and Implicit `inline`
If both `a.cpp` and `b.cpp` `#include "max.h"` and both call `max(1, 2)`, both translation units instantiate `max<int>(int, int)`. Why doesn't the linker complain about duplicate definitions of `max<int>(int, int)`?

<details>
<summary><b>Solution & Explanation</b></summary>

Functions implicitly instantiated from a function template are **implicitly `inline`**. The One-Definition Rule (ODR) allows `inline` functions to be defined in multiple translation units as long as all definitions are identical; the linker deduplicates them.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.9% Complete (10/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 41.7% Complete (146/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.10 — Using function templates in multiple files**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **204 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.x — Chapter 11 summary and quiz](11_x_chapter_11_summary_and_quiz.md)
