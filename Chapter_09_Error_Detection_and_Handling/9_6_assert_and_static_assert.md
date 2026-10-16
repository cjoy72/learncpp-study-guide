# 9.6 — Assert and static_assert

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.6 — Assert and static_assert
> - **Chapter Progress:** `[█████████████████░░░]` **85.7%** (Lesson 6 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **35.7%** (Lesson 125 of 350 | **225** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.5 — std::cin and handling invalid input](9_5_std_cin_and_handling_invalid_input.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.x — Chapter 9 summary and quiz](9_x_chapter_9_summary_and_quiz.md)

---

Source: [LearnCPP 9.6](https://www.learncpp.com/cpp-tutorial/assert-and-static_assert/)

---

## Key Points

- **Preconditions, Invariants, and Postconditions**:
  - **Precondition**: Condition that must be true prior to function execution.
  - **Invariant**: Condition that must remain true throughout execution of a function/class.
  - **Postcondition**: Condition that must be true after function execution completes.
- **Runtime `assert` (`<cassert>`)**:
  - Preprocessor macro: `assert(expression);`
  - Evaluates condition at **runtime**. If condition is `false`, prints diagnostic info (file name, line number, failed expression) to standard error and halts the program via `std::abort`.
  - Intended to catch **programmer logic bugs** in debug builds.
  - **Disabled in release builds**: Defining `NDEBUG` (e.g., `-DNDEBUG`) disables all `assert` calls completely (they compile to nothing).
  - **Never put expressions with side effects inside `assert`!** (e.g., `assert(++x > 5);` will not execute in release mode!).
- **Compile-time `static_assert`**:
  - Built-in keyword (no header required).
  - Syntax: `static_assert(constexpr_condition, "Error message");`
  - Evaluated entirely at **compile-time**. If false, causes compilation to fail with the specified diagnostic message.
  - Ideal for validating type sizes, compiler assumptions, and template parameters.

---

## Code Examples

### Example 1: `assert` and `static_assert` in Action
```cpp
#include <cassert>  // for assert
#include <iostream>

// Verify compiler assumption at compile time:
static_assert(sizeof(int) >= 4, "int must be at least 4 bytes!");

double calculateAverage(double sum, int count)
{
    // Runtime assertion to check precondition:
    assert(count > 0 && "calculateAverage(): count must be greater than 0");

    return sum / count;
}

int main()
{
    std::cout << "Average: " << calculateAverage(100.0, 4) << '\n';
    // calculateAverage(100.0, 0); // Triggers assert and terminates program in debug mode

    return 0;
}
```

---

## Exercises

### Exercise 1: Runtime `assert` vs. `static_assert`
What are the two major differences between `assert` and `static_assert`?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Evaluation Phase**: `static_assert` is evaluated at compile-time by the compiler, whereas `assert` is evaluated at runtime.
2. **Release Build Presence**: `assert` is disabled and stripped out when `NDEBUG` is defined in release builds, whereas `static_assert` is always active and enforced during compilation.
</details>

---

### Exercise 2: The Side-Effect Trap
Why is the statement `assert(cleanupTempFiles() == true);` dangerous?

<details>
<summary><b>Solution & Explanation</b></summary>

In release builds where `NDEBUG` is defined, `assert(...)` is completely removed by the preprocessor. As a result, the function call `cleanupTempFiles()` will never be called in release builds, leading to file resource leaks or application bugs that only appear in production.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 85.7% Complete (6/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 35.7% Complete (125/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.6 — Assert and static_assert**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **225 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.x — Chapter 9 summary and quiz](9_x_chapter_9_summary_and_quiz.md)
