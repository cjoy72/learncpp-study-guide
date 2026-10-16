# F.3 — Constexpr functions (part 3) and consteval

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** F.3 — Constexpr functions (part 3) and consteval
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 3 of 5 in *Chapter F: Constexpr Functions*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 150 of 350 | **200** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [F.2 — Constexpr functions (part 2)](F_2_constexpr_functions_part_2.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter F: Constexpr Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [F.4 — Constexpr functions (part 4)](F_4_constexpr_functions_part_4.md)

---

Source: [LearnCPP F.3](https://www.learncpp.com/cpp-tutorial/constexpr-functions-part-3-and-consteval/)

---

## Key Points

- **The Limitation of `constexpr` Functions**:
  - `constexpr` means: *"can be evaluated at compile-time if possible, but also allowed to run at runtime"*.
  - You cannot force a `constexpr` function to evaluate at compile time without forcing its caller into a constant expression context (e.g. initializing a `constexpr` variable).
- **Consteval Functions (C++20 Immediate Functions)**:
  - C++20 introduced the `consteval` keyword.
  - A `consteval` function **MUST evaluate at compile-time**.
  - If called where compile-time evaluation cannot occur (e.g., passed a runtime variable or called outside a constant context), the compiler will generate a **compilation error**.
  - `consteval` functions are strictly compile-time; they have no runtime equivalent.
- **`std::is_constant_evaluated()` (C++20) and `if consteval` (C++23)**:
  - Inside a `constexpr` function, allows executing one code branch when running at compile-time and a different (e.g. SIMD or optimized runtime) branch when running at runtime.

---

## Code Examples

### Example 1: `consteval` Enforcing Compile-Time Execution (C++20)
```cpp
#include <iostream>

consteval int compileTimeOnly(int n)
{
    return n * n;
}

int main()
{
    // OK: Argument 5 is a constant expression
    constexpr int a{ compileTimeOnly(5) };
    std::cout << a << '\n';

    int x{ 5 };
    // ERROR at compile-time: x is not a constant expression!
    // int b{ compileTimeOnly(x) };

    return 0;
}
```

---

## Exercises

### Exercise 1: `constexpr` vs. `consteval`
What is the key difference between declaring a function `constexpr` versus `consteval`?

<details>
<summary><b>Solution & Explanation</b></summary>

- A `constexpr` function can be evaluated at either compile-time or runtime depending on how and where it is called.
- A `consteval` (immediate) function **must** evaluate at compile-time; calling it with non-constant arguments causes a compile-time error.
</details>

---

### Exercise 2: Selecting Function Specifier
For a function `int getHash(std::string_view str)` intended to pre-hash string IDs at compile-time for lookup tables, which keyword (`constexpr` or `consteval`) guarantees that runtime overhead is impossible?

<details>
<summary><b>Solution & Explanation</b></summary>

`consteval`. Marking `getHash` as `consteval` guarantees that hashing is always performed at compile time, and will produce a compiler error if anyone accidentally attempts to pass a runtime string.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (3/5 Lessons in Chapter F: Constexpr Functions)
[█████████░░░░░░░░░░░] 42.9% Complete (150/350 Total Lessons in Course)
```

- **What you just studied:** You completed **F.3 — Constexpr functions (part 3) and consteval**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter F: Constexpr Functions*.
- **Remaining in entire course:** **200 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [F.4 — Constexpr functions (part 4)](F_4_constexpr_functions_part_4.md)
