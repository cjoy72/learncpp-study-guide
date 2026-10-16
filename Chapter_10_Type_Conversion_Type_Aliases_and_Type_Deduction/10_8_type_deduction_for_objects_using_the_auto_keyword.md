# 10.8 — Type deduction for objects using the auto keyword

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.8 — Type deduction for objects using the auto keyword
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 8 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **38.3%** (Lesson 134 of 350 | **216** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.7 — Typedefs and type aliases](10_7_typedefs_and_type_aliases.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.9 — Type deduction for functions](10_9_type_deduction_for_functions.md)

---

Source: [LearnCPP 10.8](https://www.learncpp.com/cpp-tutorial/type-deduction-for-objects-using-the-auto-keyword/)

---

## Key Points

- **Type Deduction (Type Inference)**: Using the `auto` keyword in place of a variable's type tells the compiler to deduce the variable's type from its initializer:
  ```cpp
  auto d{ 5.0 };    // double
  auto i{ 1 + 2 };  // int
  auto u{ 5u };     // unsigned int
  ```
- **Requires a Non-Empty, Non-`void` Initializer**:
  - `auto a;` and `auto b{};` and `auto c{ voidFcn() };` are all **compile errors**.
- **Drops `const` (and `constexpr` is Not Part of a Type)**:
  - `auto` drops top-level `const` from the initializer's type!
  - Re-apply `const` or `constexpr` explicitly if needed (`const auto b{ a };` or `constexpr auto c{ a };`).
- **String Literals Deduce to `const char*`**:
  - `auto s{ "Hello" };` deduces `const char*`, **not** `std::string`.
  - Use `using namespace std::literals;` with `"Hello"s` (`std::string`) or `"Hello"sv` (`std::string_view`), or write the explicit type.
- **Benefits vs Downsides**:
  - **Pros**: Prevents uninitialized variables, prevents accidental expensive conversions, aligns variable names nicely.
  - **Cons**: Obscures the type in code (e.g., `auto x{ 3 }; auto y{ 2 }; x / y` does integer division), and variable type silently changes if the initializer's type changes.
- **Best Practice**: Use `auto` for variables when the exact type doesn't matter; use an explicit type when you need a specific type that differs from the initializer or when showing the type aids clarity.

---

## Code Examples

### Example 1: `auto` with Literals, `const`, `constexpr`, and String Suffixes
```cpp
#include <iostream>
#include <string>
#include <string_view>

int main()
{
    constexpr double pi{ 3.14159 }; // type is const double
    auto a{ pi };                   // double (const dropped!)
    const auto b{ pi };             // const double (const reapplied)
    constexpr auto c{ pi };         // const double (constexpr reapplied)

    using namespace std::literals;
    auto cstr{ "Hello" };           // const char*
    auto str{ "Hello"s };           // std::string
    auto sv{ "Hello"sv };           // std::string_view

    a = 2.71828; // OK because a is non-const double
    std::cout << a << ' ' << b << ' ' << c << ' ' << cstr << ' ' << str << ' ' << sv << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Deduce the Exact Type
What is the exact type of each variable below (or state if it fails to compile)?
```cpp
#include <string>

int main()
{
    const int x{ 10 };
    constexpr double y{ 2.5 };

    auto v1{ x };            // (1)
    const auto v2{ x };      // (2)
    auto v3{ y };            // (3)
    constexpr auto v4{ y };  // (4)
    auto v5{ "text" };       // (5)
    auto v6{};               // (6)
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `v1`: `int` (`const` is dropped during type deduction).
2. `v2`: `const int` (`const` dropped from `x`, then reapplied by `const auto`).
3. `v3`: `double` (`constexpr` is not part of the type; implicit `const` is dropped).
4. `v4`: `const double` (and usable in constant expressions due to `constexpr`).
5. `v5`: `const char*` (C-style string literal decays to pointer).
6. `v6`: **Compile error** (`auto` cannot deduce a type from an empty initializer `{}`).
</details>

---

### Exercise 2: Spot the `auto` Bug
Why does the following program print `2` instead of `2.5`, and how should you fix it?
```cpp
#include <iostream>

int main()
{
    auto distance{ 5 };
    auto time{ 2 };
    std::cout << "Speed: " << distance / time << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Explanation:** Because `5` and `2` are `int` literals, `auto` deduces both `distance` and `time` as `int`, causing `distance / time` to perform integer division (`5 / 2 == 2`).
**Fix:** Either use explicit `double` types (`double distance{ 5 }; double time{ 2 };`), use `double` literals (`auto distance{ 5.0 };`), or use `static_cast<double>(distance) / time`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (8/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[████████░░░░░░░░░░░░] 38.3% Complete (134/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.8 — Type deduction for objects using the auto keyword**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **216 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.9 — Type deduction for functions](10_9_type_deduction_for_functions.md)
