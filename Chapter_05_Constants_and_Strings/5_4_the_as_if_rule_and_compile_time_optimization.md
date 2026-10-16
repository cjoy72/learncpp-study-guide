# 5.4 — The as-if rule and compile-time optimization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.4 — The as-if rule and compile-time optimization
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 4 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **19.4%** (Lesson 68 of 350 | **282** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)](5_3_numeral_systems_decimal_binary_hexadecimal_and_octal.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.5 — Constant expressions](5_5_constant_expressions.md)

---

Source: [LearnCPP 5.4](https://www.learncpp.com/cpp-tutorial/the-as-if-rule-and-compile-time-optimization/)

---

## Key Points

- **The As-If Rule**: The compiler may modify, reorder, or eliminate any part of a program to optimize it, **so long as the program's "observable behavior" does not change** (sole notable exception: eliding unnecessary copy/move constructor calls).
- **Compile-Time Evaluation**: Evaluating expressions during compilation rather than at runtime, making executables smaller and faster.
- **Three Classic Compile-Time Optimizations**:
  1. **Constant Folding**: Replacing expressions that have literal/constant operands with their computed result (e.g., `3 + 4` $\rightarrow$ `7`).
  2. **Constant Propagation**: Replacing uses of a variable known to hold a constant value with that value directly (avoiding memory fetches).
  3. **Dead Code Elimination**: Removing variables or code that have no effect on observable program behavior (variables removed this way are **"optimized out"** or **"optimized away"**).
- **Why `const` Helps the Optimizer**: Marking a variable `const` guarantees its value never changes, making it much easier for the compiler to apply constant propagation and dead code elimination.
- **Debug vs Release Builds**:
  - Optimizations rearrange and remove variables/functions, making step-debugging difficult (variables may be "optimized out").
  - **Debug builds** disable optimization for accurate debugging; **Release builds** enable optimization for maximum performance.
- **Compile-Time vs Runtime Constants (Informal Terms)**:
  - **Compile-time constant**: Value is known at compile time (literals, `const` objects with compile-time initializers).
  - **Runtime constant**: Value is determined at runtime (`const` function parameters, `const` variables initialized from non-const variables or normal function calls).

---

## Code Examples

### Example 1: Constant Folding, Constant Propagation, and Dead Code Elimination
```cpp
#include <iostream>

int main()
{
    const int x{ 3 + 4 }; // 1. Constant folding: 3 + 4 -> 7
    std::cout << x << '\n'; // 2. Constant propagation: x -> 7 (std::cout << 7 << '\n';)
                            // 3. Dead code elimination: x is never needed in memory, so x is optimized out!
    return 0;
}
```

### Example 2: Compile-Time vs Runtime Constants
```cpp
#include <iostream>

int getFive() { return 5; } // Non-constexpr function executes at runtime

int main()
{
    int a{ 5 };                  // Non-constant variable

    const int b{ 5 };            // Compile-time constant (literal initializer)
    const int c{ b + 2 };        // Compile-time constant (initialized from compile-time constants)

    const int d{ a };            // Runtime constant (initialized from non-const variable a)
    const int e{ getFive() };    // Runtime constant (return value not known until runtime)

    std::cout << c << ' ' << d << ' ' << e << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Identify the Optimization Steps
Show step-by-step how an optimizing compiler transforms the following program using **constant propagation**, **constant folding**, and **dead code elimination**:
```cpp
#include <iostream>

int main()
{
    const int width{ 8 };
    const int height{ 5 };
    const int area{ width * height };
    std::cout << area << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Constant Propagation**: Replace `width` and `height` in `width * height` with `8 * 5`.
2. **Constant Folding**: Evaluate `8 * 5` at compile time to `40`, so `area` is initialized to `40`.
3. **Constant Propagation**: Replace `area` in `std::cout << area << '\n';` with `40`.
4. **Dead Code Elimination**: Since `width`, `height`, and `area` are no longer referenced, optimize all three variables out completely, leaving:
   ```cpp
   std::cout << 40 << '\n';
   ```
</details>

---

### Exercise 2: Why Did the Variable Disappear in the Debugger?
You compile your program in **Release mode** (`-O2` or `-O3`), set a breakpoint in `main()`, and try to inspect `const int maxUsers{ 100 };`, but the debugger says `<optimized out>`. Why did this happen, and how should you compile when debugging?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Why**: Under the **as-if rule**, the compiler used **constant propagation** to substitute `100` wherever `maxUsers` was used, and then used **dead code elimination** to remove `maxUsers` from memory entirely.
- **Fix**: Switch to a **Debug build** (`-O0 -g`), which disables compile-time optimizations so variables remain in memory and source lines match machine instructions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (4/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 19.4% Complete (68/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.4 — The as-if rule and compile-time optimization**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **282 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.5 — Constant expressions](5_5_constant_expressions.md)
