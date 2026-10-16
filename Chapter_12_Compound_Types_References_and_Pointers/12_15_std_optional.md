# 12.15 — std::optional

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.15 — std::optional
> - **Chapter Progress:** `[███████████████████░]` **93.8%** (Lesson 15 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **47.7%** (Lesson 167 of 350 | **183** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.14 — Type deduction with pointers, references, and const](12_14_type_deduction_with_pointers_references_and_const.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.x — Chapter 12 summary and quiz](12_x_chapter_12_summary_and_quiz.md)

---

## Key Points
- **Sentinel value pitfalls**: Using magic sentinel return values (like `0.0` or `std::numeric_limits<int>::lowest()`) to indicate function failure is error-prone and suffers from the **semipredicate problem** when every possible return value is also a valid result.
- **`std::optional<T>` (C++17, `<optional>`)**: A class template that holds either a value of type `T` or "no value" (`std::nullopt` / `{}`).
- **Value semantics**: Unlike a pointer (which has reference semantics), `std::optional<T>` owns and copies its contained value directly, making it safe to return local values from a function.
- **Checking & accessing `std::optional`**:
  - Check if a value exists: `if (opt)` or `if (opt.has_value())`.
  - Access the value:
    - `*opt` — fast dereference, but causes **undefined behavior** if `opt` has no value!
    - `opt.value()` — throws `std::bad_optional_access` if `opt` has no value.
    - `opt.value_or(defaultVal)` — returns the contained value if present, or `defaultVal` otherwise.
- **Best practices**:
  - Prefer returning `std::optional<T>` (instead of a sentinel value) for functions that may fail, unless you need to return extra error information (in which case consider `std::expected` in C++23).
  - For optional function parameters, prefer **function overloading** when possible. Otherwise, use `std::optional<T>` only when `T` is cheap to copy (since `std::optional` copies its argument and does not support references as of C++23), and `const T*` when `T` is expensive to copy.

## Code Examples

### Example 1: Returning and Accessing `std::optional<int>`
```cpp
#include <iostream>
#include <optional>

std::optional<int> doIntDivision(int x, int y)
{
    if (y == 0)
        return std::nullopt; // or return {};
    return x / y;
}

int main()
{
    std::optional<int> r1{ doIntDivision(20, 5) };
    if (r1)
        std::cout << "20 / 5 = " << *r1 << '\n';

    std::optional<int> r2{ doIntDivision(5, 0) };
    std::cout << "5 / 0 = " << r2.value_or(-1) << " (fallback)\n";

    return 0;
}
```

## Exercises

### Exercise 1: Safe Square Root with `std::optional`
Write a function `std::optional<double> safeSqrt(double x)` that returns `std::nullopt` if `x < 0.0`, and `std::sqrt(x)` otherwise. Call it in `main()` with `25.0` and `-4.0`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <cmath>
#include <iostream>
#include <optional>

std::optional<double> safeSqrt(double x)
{
    if (x < 0.0)
        return std::nullopt;
    return std::sqrt(x);
}

int main()
{
    if (auto res1{ safeSqrt(25.0) })
        std::cout << "sqrt(25.0) = " << *res1 << '\n';

    if (auto res2{ safeSqrt(-4.0) })
        std::cout << "sqrt(-4.0) = " << *res2 << '\n';
    else
        std::cout << "sqrt(-4.0) is undefined for real numbers.\n";

    return 0;
}
```
</details>

### Exercise 2: `*opt` vs. `opt.value()` vs. `opt.value_or()`
What is the difference in behavior between `*opt`, `opt.value()`, and `opt.value_or(0)` when `opt` is an empty `std::optional<int>` (`std::nullopt`)?

<details><summary><b>Solution & Explanation</b></summary>

- `*opt`: Results in **undefined behavior** (no check is performed).
- `opt.value()`: Throws a `std::bad_optional_access` exception.
- `opt.value_or(0)`: Safely returns the fallback value `0`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 93.8% Complete (15/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[██████████░░░░░░░░░░] 47.7% Complete (167/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.15 — std::optional**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **183 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.x — Chapter 12 summary and quiz](12_x_chapter_12_summary_and_quiz.md)
