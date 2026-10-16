# 20.6 — Introduction to lambdas (anonymous functions)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.6 — Introduction to lambdas (anonymous functions)
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 6 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **73.7%** (Lesson 258 of 350 | **92** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.5 — Ellipsis (and why to avoid them)](20_5_ellipsis_and_why_to_avoid_them.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.7 — Lambda captures](20_7_lambda_captures.md)

---

A **lambda expression** (or **closure**) defines an anonymous function object (**functor**) directly inside another function, right where it is needed.

## Key Points

- **Lambda Syntax**:
  ```cpp
  [captureClause](parameters) -> returnType {
      statements;
  }
  ```
  - `()`: Optional if there are no parameters and no trailing return type/specifiers (`[]{}` is a valid trivial lambda).
  - `-> returnType`: Optional; deduced via `auto` if omitted (all `return` statements must return the same type unless an explicit `-> returnType` is specified).
- **Storing & Passing Lambdas**:
  - Lambdas have unique compiler-generated types; store named lambdas using **`auto`** (`auto isEven{ [](int i) { return i % 2 == 0; } };`).
  - Lambdas with an **empty capture clause (`[]`)** implicitly convert to raw function pointers.
  - Pass lambdas to functions via `const auto& fn` (C++20), template parameter `const T& fn`, or `const std::function<...>& fn`.
- **Generic Lambdas (C++14)**: Use `auto` parameters (`[](const auto& a, const auto& b)`). Instantiates a separate function per unique argument type (each getting its own `static` local variables).
- **`constexpr` Lambdas (C++17)**: Lambdas are implicitly `constexpr` if their captures and body satisfy constant expression rules.

---

## Code Examples

### Example 1: Named Generic Lambda & Trailing Return Type

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main()
{
    // Trailing return type (-> double) resolves mixed int/double returns
    auto divide{ [](int x, int y, bool intDiv) -> double {
        if (intDiv)
            return x / y; // implicitly converted to double
        return static_cast<double>(x) / y;
    } };

    std::cout << divide(7, 2, true) << '\n';  // 3
    std::cout << divide(7, 2, false) << '\n'; // 3.5

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Create a `struct Student` that stores the `name` and `points` of a student. Create an array of students and use `std::max_element` with a lambda to find the student with the most points, then print that student’s name (`Dan is the best student`).

<details>
<summary><b>Solution & Explanation</b></summary>

`std::max_element` takes a comparator returning `true` if the first element is *less than* the second.

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <string_view>

struct Student
{
    std::string_view name{};
    int points{};
};

int main()
{
    constexpr std::array<Student, 8> arr{
        { { "Albert", 3 },
          { "Ben", 5 },
          { "Christine", 2 },
          { "Dan", 8 },
          { "Enchilada", 4 },
          { "Francis", 1 },
          { "Greg", 3 },
          { "Hagrid", 5 } }
    };

    const auto best{
        std::max_element(arr.begin(), arr.end(), [](const auto& a, const auto& b) {
            return a.points < b.points;
        })
    };

    std::cout << best->name << " is the best student\n";

    return 0;
}
```
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2)
Use `std::sort` and a lambda to sort the `seasons` array by ascending `averageTemperature` so it prints `Winter`, `Spring`, `Fall`, `Summer`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <string_view>

struct Season
{
    std::string_view name{};
    double averageTemperature{};
};

int main()
{
    std::array<Season, 4> seasons{
        { { "Spring", 285.0 },
          { "Summer", 296.0 },
          { "Fall", 288.0 },
          { "Winter", 263.0 } }
    };

    std::sort(seasons.begin(), seasons.end(),
              [](const auto& a, const auto& b) {
                  return a.averageTemperature < b.averageTemperature;
              });

    for (const auto& season : seasons)
        std::cout << season.name << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (6/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 73.7% Complete (258/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.6 — Introduction to lambdas (anonymous functions)**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **92 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.7 — Lambda captures](20_7_lambda_captures.md)
