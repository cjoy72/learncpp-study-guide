# 11.8 — Function templates with multiple template types

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.8 — Function templates with multiple template types
> - **Chapter Progress:** `[███████████████░░░░░]` **72.7%** (Lesson 8 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **41.1%** (Lesson 144 of 350 | **206** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.7 — Function template instantiation](11_7_function_template_instantiation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.9 — Non-type template parameters](11_9_non_type_template_parameters.md)

---

Source: [LearnCPP 11.8](https://www.learncpp.com/cpp-tutorial/function-templates-with-multiple-template-types/)

---

## Key Points

- **Why `max(2, 3.5)` Fails with `template <typename T> T max(T x, T y)`**:
  - **Template argument deduction does NOT perform implicit type conversions!**
  - Since `2` is `int` and `3.5` is `double`, no single type `T` can match both parameters simultaneously.
- **3 Ways to Call a Function Template with Mixed Argument Types**:
  1. Cast an argument with `static_cast`: `max(static_cast<double>(2), 3.5)` (clunky).
  2. Provide an explicit template argument: `max<double>(2, 3.5)` (bypasses deduction and converts `2` to `double`).
  3. **Best: Use multiple template type parameters (`template <typename T, typename U>`)**!
- **Avoiding Narrowing Return Types with `auto` or `std::common_type_t`**:
  - If `template <typename T, typename U> T max(T x, U y)` is called as `max(2, 3.5)`, `T` is `int`, so the return value `3.5` is narrowed to `3`!
  - Fix by using **`auto` return type deduction** (or `auto max(T x, U y) -> std::common_type_t<T, U>` if you need a forward declaration).
- **Abbreviated Function Templates (C++20)**:
  - Using `auto` for parameter types automatically creates a function template where **each `auto` parameter is an independent template parameter**:
    ```cpp
    auto max(auto x, auto y) // C++20 shorthand for template <typename T, typename U> auto max(T x, U y)
    {
        return (x < y) ? y : x;
    }
    ```
- **Overloading Function Templates**:
  - Function templates can be overloaded (`add(T, T)`, `add(T, U)`, `add(T, U, V)`). The compiler picks the **more restrictive/specialized** template (e.g., `add(1.2, 3.4)` prefers `add<T>(T, T)` over `add<T, U>(T, U)`).

---

## Code Examples

### Example 1: Multi-Type Function Template vs C++20 Abbreviated Template
```cpp
#include <iostream>
#include <type_traits>

// Classic C++14/17 syntax (with trailing std::common_type_t so it can be forward-declared)
template <typename T, typename U>
auto maxClassic(T x, U y) -> std::common_type_t<T, U>
{
    return (x < y) ? y : x;
}

// C++20 Abbreviated Function Template (concise & preferred in C++20!)
auto maxModern(auto x, auto y)
{
    return (x < y) ? y : x;
}

int main()
{
    std::cout << maxClassic(2, 3.5) << '\n'; // 3.5
    std::cout << maxModern(2, 3.5) << '\n';  // 3.5

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Narrowing Bug in a Multi-Type Template
Why does `max(2, 3.5)` print `3` in the code below, and what are two ways to fix it?
```cpp
#include <iostream>

template <typename T, typename U>
T max(T x, U y)
{
    return (x < y) ? y : x;
}

int main()
{
    std::cout << max(2, 3.5) << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Why it prints `3`:** In `max(2, 3.5)`, `T` is deduced as `int` and `U` as `double`. Although `(x < y) ? y : x` evaluates to `double` `3.5`, the function's declared return type is `T` (`int`), which truncates `3.5` to `3`!

**Two fixes:**
1. Change the return type to `auto`: `template <typename T, typename U> auto max(T x, U y)` (or in C++20: `auto max(auto x, auto y)`).
2. Use `std::common_type_t<T, U>` as the return type: `template <typename T, typename U> std::common_type_t<T, U> max(T x, U y)`.
</details>

---

### Exercise 2: Which Template Overload Wins?
Given the two function templates below, which one is instantiated by `combine(5, 10)` and which by `combine(5, 10.5)`? Why?
```cpp
template <typename T>
auto combine(T x, T y) { return x + y; } // (A)

template <typename T, typename U>
auto combine(T x, U y) { return x + y; } // (B)
```

<details>
<summary><b>Solution & Explanation</b></summary>

- `combine(5, 10)` instantiates **(A) `combine<T>(T, T)`**: Both (A) and (B) match, but (A) is **more restrictive/specialized** (requires both arguments to have the same type `T`), so partial ordering of function templates prefers (A).
- `combine(5, 10.5)` instantiates **(B) `combine<T, U>(T, U)`**: (A) cannot match `int` and `double`, so only (B) is viable.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 72.7% Complete (8/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 41.1% Complete (144/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.8 — Function templates with multiple template types**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **206 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.9 — Non-type template parameters](11_9_non_type_template_parameters.md)
