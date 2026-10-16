# 8.4 — Constexpr if statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.4 — Constexpr if statements
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 4 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **30.6%** (Lesson 107 of 350 | **243** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.3 — Common if statement problems](8_3_common_if_statement_problems.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.5 — Switch statement basics](8_5_switch_statement_basics.md)

---

Source: [LearnCPP 8.4](https://www.learncpp.com/cpp-tutorial/constexpr-if-statements/)

---

## Key Points

- **Runtime vs. Compile-Time Conditionals**: Normally, `if` statement conditions are evaluated at runtime. However, if the condition is a constant expression, evaluating it at runtime and compiling dead branches into the executable is wasteful.
- **`if constexpr` (C++17)**: Requires the conditional expression to be a **constant expression** and evaluates it at **compile time**.
  - If `true`, the entire `if-else` is replaced by the `true_statement` at compile time.
  - If `false`, the entire `if-else` is replaced by the `false_statement` (or nothing if there is no `else`).
- **Best Practice**: Favor `if constexpr` over non-`constexpr` `if` statements whenever the conditional is a constant expression.

---

## Code Examples

### Example 1: Compile-Time Branch Elimination with `if constexpr`
```cpp
#include <iostream>

int main()
{
    constexpr double gravity{ 9.8 };

    if constexpr (gravity == 9.8) // Evaluated at compile time!
        std::cout << "Gravity is normal.\n";   // Kept in compiled binary
    else
        std::cout << "We are not on Earth.\n"; // Discarded at compile time

    return 0;
}
```

---

## Exercises

### Exercise 1: Valid vs. Invalid `if constexpr`
Why does the following code fail to compile, and when should `if constexpr` be used?
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;

    if constexpr (x > 0)
        std::cout << "Positive\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

`if constexpr` requires a **compile-time constant expression**, but `x` is a runtime variable populated by user input (`std::cin >> x`). Use a regular runtime `if (x > 0)` for runtime inputs, and reserve `if constexpr` for `constexpr` constants and template metaprogramming.
</details>

---

### Exercise 2: Compile-Time Configuration Check
Write a program with a `constexpr int maxConnections{ 100 };` constant and use `if constexpr` to print `"High-capacity mode\n"` if `maxConnections >= 50`, or `"Low-capacity mode\n"` otherwise.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    constexpr int maxConnections{ 100 };

    if constexpr (maxConnections >= 50)
    {
        std::cout << "High-capacity mode\n";
    }
    else
    {
        std::cout << "Low-capacity mode\n";
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (4/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 30.6% Complete (107/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.4 — Constexpr if statements**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **243 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.5 — Switch statement basics](8_5_switch_statement_basics.md)
