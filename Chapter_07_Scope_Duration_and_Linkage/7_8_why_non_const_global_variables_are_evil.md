# 7.8 — Why (non-const) global variables are evil

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.8 — Why (non-const) global variables are evil
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **53.3%** (Lesson 8 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **27.4%** (Lesson 96 of 350 | **254** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.7 — External linkage and variable forward declarations](7_7_external_linkage_and_variable_forward_declarations.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.9 — Inline functions and variables](7_9_inline_functions_and_variables.md)

---

> **Source**: [LearnCPP 7.8 — Why (non-const) global variables are evil](https://www.learncpp.com/cpp-tutorial/why-non-const-global-variables-are-evil/)

---

## Key Points

- **Why Non-Const Global Variables Are Evil**:
  - **Unpredictable state**: Any function can silently modify a non-const global variable without the caller knowing.
  - **Poor locality**: To understand how a global variable is used or modified, you may have to search the entire codebase.
  - **Reduced modularity**: Functions that rely on globals are coupled to global state and harder to reuse or test.
- **The Static Initialization Order Fiasco**:
  - Static variables initialize before `main()` in two phases:
    1. **Static initialization**: `constexpr` initializers (**constant initialization**) and uninitialized globals (**zero-initialization**).
    2. **Dynamic initialization**: Non-`constexpr` initializers (e.g., `int g_x{ initX() };`).
  - **Fiasco**: The order in which global variables are initialized across **different translation units (`.cpp` files)** is **ambiguous**. Initializing a global in `a.cpp` using a global from `b.cpp` has a 50% chance of reading an uninitialized value!
  - **Warning**: Avoid dynamic initialization of global variables, and never initialize a static-duration object using another static-duration object from a different translation unit.
- **When Is a Non-Const Global Acceptable?**:
  - Rare cases where **only one instance** ever exists in the program and its use is **ubiquitous** (e.g., an error/debug logger, global random number generator, `std::cout`/`std::cin`).
- **3 Rules for Protecting Global Variables**:
  1. Put them in a **namespace** (or prefix with `g_`).
  2. **Encapsulate** them: make the variable internal (`static` or `constexpr` inside the `.cpp` file) and expose an access function (e.g., `getGravity()`).
  3. **Pass globals as arguments** to standalone functions (`instantVelocity(5, constants::gravity)`) rather than hardcoding the global inside the function body.

---

## Code Examples

### Example 1: Same-File Initialization Order Bug & Proper Encapsulation

```cpp
#include <iostream>

namespace Constants
{
    constexpr double gravity{ 9.8 }; // internal linkage, safe constant initialization
}

// Pass gravity as a parameter instead of hardcoding Constants::gravity inside the function
double instantVelocity(int time, double gravity)
{
    return gravity * time;
}

int main()
{
    std::cout << "Velocity on Earth: " << instantVelocity(5, Constants::gravity) << '\n';
    std::cout << "Velocity on Moon : " << instantVelocity(5, 1.62) << '\n';
    return 0;
}
```
**Output:**
```text
Velocity on Earth: 49
Velocity on Moon : 8.1
```

---

## Exercises

### Exercise 1: Diagnosing Dynamic Initialization Order
What does the following program print, and why?
```cpp
#include <iostream>

int initX();
int initY();

int g_x{ initX() };
int g_y{ initY() };

int initX() { return g_y; }
int initY() { return 5; }

int main()
{
    std::cout << g_x << ' ' << g_y << '\n';
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:** `0 5`
1. During static initialization, both `g_x` and `g_y` are zero-initialized to `0`.
2. During dynamic initialization (top to bottom within the file), `g_x` is initialized first by calling `initX()`. At that moment, `g_y` has not yet been dynamically initialized, so `initX()` returns `g_y`'s zero-initialized value (`0`).
3. Next, `g_y` is initialized by calling `initY()`, becoming `5`.

</details>

---

### Exercise 2: Refactoring a Function Coupled to a Global Variable
Why is `double calculateTax(double price) { return price * g_taxRate; }` poorly modular, and how should you rewrite it following Lesson 7.8's three defensive practices?

<details><summary><b>Solution & Explanation</b></summary>

`calculateTax` is tightly coupled to `g_taxRate` and cannot compute tax for any other rate. Instead:
1. Place the constant inside a namespace (`Config::defaultTaxRate`).
2. Pass `taxRate` as a parameter to `calculateTax(double price, double taxRate)` so the function is pure and reusable.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 53.3% Complete (8/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 27.4% Complete (96/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.8 — Why (non-const) global variables are evil**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **254 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.9 — Inline functions and variables](7_9_inline_functions_and_variables.md)
