# 9.4 — Detecting and handling errors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.4 — Detecting and handling errors
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 4 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **35.1%** (Lesson 123 of 350 | **227** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.3 — Common semantic errors in C++](9_3_common_semantic_errors_in_cpp.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.5 — std::cin and handling invalid input](9_5_std_cin_and_handling_invalid_input.md)

---

Source: [LearnCPP 9.4](https://www.learncpp.com/cpp-tutorial/detecting-and-handling-errors/)

---

## Key Points

- **Sources of Program Errors**:
  - Faulty assumptions made by the developer (e.g., assuming user input is always positive or non-empty).
  - External system failures (e.g., missing files, exhausted disk or network).
  - Function callers passing unexpected or out-of-range arguments.
- **Approaches to Error Handling**:
  1. **Handle the error within the function**: Fix the invalid state or re-prompt locally if possible.
  2. **Pass the error back to the caller**: Return an error code, a boolean status, or `std::optional` (or throw an exception).
  3. **Halt the program**: Terminate immediately using `std::exit` or `std::abort` when continued execution could cause data corruption.
- **Defensive Programming**:
  - Anticipate failure modes and validate all external inputs and function arguments before processing them.
  - Fail fast and cleanly rather than propagating corrupted state.

---

## Code Examples

### Example 1: Handling Errors Locally vs. Returning Status
```cpp
#include <iostream>
#include <optional>

// Returns std::optional: empty if division by zero occurred
std::optional<double> divide(double numerator, double denominator)
{
    if (denominator == 0.0)
        return std::nullopt; // Signal failure to caller cleanly

    return numerator / denominator;
}

int main()
{
    auto result{ divide(10.0, 0.0) };

    if (result)
        std::cout << "Result: " << *result << '\n';
    else
        std::cout << "Error: Cannot divide by zero!\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Three Primary Strategies
Name the three primary strategies for handling an error once detected inside a function.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Handle locally**: Fix the problem or retry within the function (e.g., re-prompt the user).
2. **Pass back to caller**: Return a status code, boolean, `std::optional`, or throw an exception so the caller can decide.
3. **Halt execution**: Terminate the program immediately (e.g., `std::exit` or `std::abort`) when safe recovery is impossible.
</details>

---

### Exercise 2: Why Avoid Silent Failures?
Why is returning a default or fallback value (like `0`) without signaling an error dangerous in mathematical functions?

<details>
<summary><b>Solution & Explanation</b></summary>

Returning `0` on error introduces ambiguity: the caller cannot determine whether `0` was the true mathematical result of the calculation or an error indicator. This can allow corrupted state to silently propagate through the rest of the application.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 57.1% Complete (4/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 35.1% Complete (123/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.4 — Detecting and handling errors**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **227 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.5 — std::cin and handling invalid input](9_5_std_cin_and_handling_invalid_input.md)
