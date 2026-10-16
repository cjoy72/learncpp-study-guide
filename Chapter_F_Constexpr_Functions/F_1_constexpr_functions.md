# F.1 — Constexpr functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** F.1 — Constexpr functions
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 1 of 5 in *Chapter F: Constexpr Functions*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **42.3%** (Lesson 148 of 350 | **202** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.x — Chapter 11 summary and quiz](../Chapter_11_Function_Overloading_and_Function_Templates/11_x_chapter_11_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter F: Constexpr Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [F.2 — Constexpr functions (part 2)](F_2_constexpr_functions_part_2.md)

---

Source: [LearnCPP F.1](https://www.learncpp.com/cpp-tutorial/constexpr-functions/)

---

## Key Points

- **What is a `constexpr` Function?**:
  - A function defined with the `constexpr` keyword whose return value is eligible to be calculated at **compile-time**.
  - Dual nature: If called in a context requiring a constant expression with compile-time arguments, it executes at **compile-time**. If called with non-constant arguments or in a runtime context, it executes at **runtime**!
- **Requirements for Compile-Time Execution**:
  1. Return type and parameter types must be literal types.
  2. The function cannot call non-`constexpr` functions or perform runtime-only operations (e.g., standard I/O via `std::cin`/`std::cout`, dynamic memory allocation without deallocation).
  3. Arguments passed in that call must be constant expressions.
- **Implicitly Inline**:
  - `constexpr` functions are **implicitly `inline`**. They can (and should) be defined in header files without violating the One Definition Rule (ODR).
  - The compiler must see the full definition (not just a forward declaration) to evaluate it at compile time.

---

## Code Examples

### Example 1: Basic `constexpr` Function
```cpp
#include <iostream>

constexpr int max(int x, int y)
{
    return (x > y) ? x : y;
}

int main()
{
    // Evaluated at compile-time:
    constexpr int m1{ max(5, 10) };
    std::cout << "Compile-time max: " << m1 << '\n';

    int a{ 20 };
    int b{ 15 };
    // Evaluated at runtime because a and b are runtime variables:
    int m2{ max(a, b) };
    std::cout << "Runtime max: " << m2 << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Compile-time Eligibility
Which of the following function calls can be evaluated at compile-time?
```cpp
constexpr int add(int x, int y) { return x + y; }

int a{ 5 };
const int b{ 10 };
constexpr int c{ 15 };

// Call 1:
constexpr int r1{ add(b, c) };
// Call 2:
int r2{ add(a, c) };
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Call 1 (`add(b, c)`)**: Evaluated at compile-time because both `b` and `c` are compile-time constants, and the result initializes a `constexpr` variable.
- **Call 2 (`add(a, c)`)**: Evaluated at runtime because `a` is a non-const runtime variable.
</details>

---

### Exercise 2: Why Put `constexpr` Functions in Headers?
Why must the complete definition of a `constexpr` function be visible in every translation unit that calls it at compile-time?

<details>
<summary><b>Solution & Explanation</b></summary>

Because compile-time evaluation happens during compilation of a single translation unit before the linker runs. The compiler needs the function's AST and code body to execute it and produce a constant value. Therefore, `constexpr` functions are implicitly `inline` and intended to be defined in header files.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (1/5 Lessons in Chapter F: Constexpr Functions)
[████████░░░░░░░░░░░░] 42.3% Complete (148/350 Total Lessons in Course)
```

- **What you just studied:** You completed **F.1 — Constexpr functions**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter F: Constexpr Functions*.
- **Remaining in entire course:** **202 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [F.2 — Constexpr functions (part 2)](F_2_constexpr_functions_part_2.md)
