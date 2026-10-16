# 7.10 — Sharing global constants across multiple files using inline variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.10 — Sharing global constants across multiple files using inline variables
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 10 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **28.0%** (Lesson 98 of 350 | **252** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.9 — Inline functions and variables](7_9_inline_functions_and_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.11 — Static local variables](7_11_static_local_variables.md)

---

Source: [LearnCPP 7.10](https://www.learncpp.com/cpp-tutorial/sharing-global-constants-across-multiple-files-using-inline-variables/)

---

## Key Points

- **The Problem**:
  - Global symbolic constants (e.g., `pi`, `gravity`) are often needed across many files.
  - Old approaches had severe drawbacks:
    1. Defining `constexpr` variables in headers without `inline`: Creates an independent copy of each variable in every translation unit that includes the header (wastes memory and cache).
    2. Defining `extern const` in a `.cpp` and declaring `extern` in a `.h`: Avoids duplicates, but loses compile-time `constexpr` evaluation in other files!
- **The Modern Solution (C++17 `inline constexpr`)**:
  - Define global constants inside a namespace within a header file as `inline constexpr`.
  - The compiler ensures:
    1. The variable is known at compile-time (`constexpr`) in every file that includes the header.
    2. Only a **single instance** of the variable exists across the entire executable (`inline`), eliminating duplicate storage.

---

## Code Examples

### Example 1: Modern Global Constants Header (C++17)
```cpp
// constants.h
#ifndef CONSTANTS_H
#define CONSTANTS_H

namespace Constants
{
    // inline constexpr gives compile-time constants with a single memory address
    inline constexpr double pi{ 3.141592653589793 };
    inline constexpr double gravity{ 9.80665 };
    inline constexpr int maxScore{ 100 };
}

#endif
```

```cpp
// main.cpp
#include "constants.h"
#include <iostream>

int main()
{
    std::cout << "Circumference factor: " << 2 * Constants::pi << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Prefer `inline constexpr` Over `constexpr` in Headers?
What happens if you define `constexpr double pi{ 3.14 };` in a header file without the `inline` keyword in C++17, and include it in five different `.cpp` files?

<details>
<summary><b>Solution & Explanation</b></summary>

Because global `constexpr` variables have internal linkage by default, each of the five `.cpp` files receives its own unique, duplicated copy of `pi`. This bloats binary size and gives each file a distinct address for `&pi`. Adding `inline` tells the linker to consolidate them into a single, shared instance.
</details>

---

### Exercise 2: Header Constant Namespace Pattern
Write a header named `physics_constants.h` defining `speedOfLight` (`299792458` m/s) and `planck` (`6.62607015e-34`) inside a `Physics` namespace using modern C++ best practices.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#ifndef PHYSICS_CONSTANTS_H
#define PHYSICS_CONSTANTS_H

namespace Physics
{
    inline constexpr long long speedOfLight{ 299'792'458 };
    inline constexpr double planck{ 6.62607015e-34 };
}

#endif
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (10/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 28.0% Complete (98/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.10 — Sharing global constants across multiple files using inline variables**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **252 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.11 — Static local variables](7_11_static_local_variables.md)
