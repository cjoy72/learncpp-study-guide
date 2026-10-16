# F.2 — Constexpr functions (part 2)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** F.2 — Constexpr functions (part 2)
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 2 of 5 in *Chapter F: Constexpr Functions*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **42.6%** (Lesson 149 of 350 | **201** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [F.1 — Constexpr functions](F_1_constexpr_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter F: Constexpr Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [F.3 — Constexpr functions (part 3) and consteval](F_3_constexpr_functions_part_3_and_consteval.md)

---

Source: [LearnCPP F.2](https://www.learncpp.com/cpp-tutorial/constexpr-functions-part-2/)

---

## Key Points

- **When is Compile-Time Evaluation Guaranteed?**:
  - Compile-time evaluation of a `constexpr` function is **only guaranteed** when the call is used in a **context that requires a constant expression** (e.g., initializing a `constexpr` variable, non-type template parameter, array bounds).
  - In non-required contexts (e.g., initializing a non-const variable or calling inside a regular statement), the compiler is **permitted, but not required**, to evaluate the function at compile-time, even if all arguments are constant!
- **Function Parameters are NOT `constexpr`**:
  - Inside a `constexpr` function, its parameters are **not** `constexpr`, even if the function was called with constant arguments!
  - You cannot use function parameters inside the function to initialize other `constexpr` variables or non-type template parameters.
- **Compiler Optimizations**:
  - In release builds with optimizations enabled (`-O2`), compilers often evaluate eligible `constexpr` calls at compile time anyway under the *as-if* rule, but this is an optimization, not a language guarantee.

---

## Code Examples

### Example 1: Required vs Non-Required Constant Expression Contexts
```cpp
#include <iostream>

constexpr int square(int x)
{
    return x * x;
}

int main()
{
    // Context 1: Constant expression REQUIRED -> Guaranteed compile-time evaluation
    constexpr int s1{ square(5) };

    // Context 2: Constant expression NOT required -> Compiler MAY evaluate at compile-time or runtime!
    int s2{ square(5) };

    std::cout << s1 << ' ' << s2 << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Parameter `constexpr` Trap
Why does the following function produce a compilation error?
```cpp
constexpr int getValue(int n)
{
    constexpr int doubled{ n * 2 }; // Compile error!
    return doubled;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

Function parameters (like `n`) are never constant expressions within the body of a function, because the function could be invoked at runtime with a non-constant argument. Since `doubled` is declared `constexpr`, its initializer must be a constant expression, which `n * 2` is not.

**Fix**: Change `constexpr int doubled` to `const int doubled` or simple `int doubled`.
</details>

---

### Exercise 2: Guaranteeing Compile-Time Evaluation
Given `constexpr int cube(int x) { return x * x * x; }`, how do you guarantee that `cube(3)` is computed at compile-time?

<details>
<summary><b>Solution & Explanation</b></summary>

Use the result in a context that requires a constant expression, such as initializing a `constexpr` variable:
```cpp
constexpr int val{ cube(3) };
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (2/5 Lessons in Chapter F: Constexpr Functions)
[█████████░░░░░░░░░░░] 42.6% Complete (149/350 Total Lessons in Course)
```

- **What you just studied:** You completed **F.2 — Constexpr functions (part 2)**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter F: Constexpr Functions*.
- **Remaining in entire course:** **201 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [F.3 — Constexpr functions (part 3) and consteval](F_3_constexpr_functions_part_3_and_consteval.md)
