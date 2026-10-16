# 10.9 — Type deduction for functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.9 — Type deduction for functions
> - **Chapter Progress:** `[██████████████████░░]` **90.0%** (Lesson 9 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **38.6%** (Lesson 135 of 350 | **215** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.8 — Type deduction for objects using the auto keyword](10_8_type_deduction_for_objects_using_the_auto_keyword.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.x — Chapter 10 summary and quiz](10_x_chapter_10_summary_and_quiz.md)

---

Source: [LearnCPP 10.9](https://www.learncpp.com/cpp-tutorial/type-deduction-for-functions/)

---

## Key Points

- **Return Type Deduction (`auto`)**: Since C++14, `auto` can be used as a function's return type; the compiler deduces the return type from the `return` statement(s).
- **All `return` Statements Must Match**: If a function has multiple `return` statements, they must all deduce to the **exact same type** (e.g., returning `5` in one branch and `6.7` in another is a compile error with `auto`).
- **Major Downsides of `auto` Return Types**:
  1. **Cannot use forward declarations alone**: A function returning `auto` must be **fully defined** before it can be called!
  2. **Hides the interface**: Readers must inspect the function body (or hover in an IDE) to know what type is returned.
- **Best Practice**: Prefer **explicit return types** for normal functions unless the return type is unimportant, fragile, or hard to express.
- **Trailing Return Type Syntax (`auto func(...) -> ReturnType`)**:
  - Uses `auto` before the function name and `-> Type` after the parameter list:
    ```cpp
    auto add(int x, int y) -> int;
    ```
  - Does **not** perform type deduction—it explicitly specifies the return type at the end.
  - Useful for aligning function names, simplifying complex return types, or referencing parameter names via `decltype(x)` in the return type.
- **`auto` in Function Parameters (`void addAndPrint(auto x, auto y)`)**:
  - Invalid before C++20. In C++20, this is legal, but it creates an **abbreviated function template** (covered in Chapter 11), not simple type deduction.

---

## Code Examples

### Example 1: `auto` Return Type Deduction vs Trailing Return Syntax
```cpp
#include <iostream>
#include <type_traits>

// 1. Return type deduced as int (must be defined before call)
auto multiply(int x, int y)
{
    return x * y;
}

// 2. Trailing return type syntax (can be forward-declared!)
auto add(int x, double y) -> std::common_type_t<decltype(x), decltype(y)>;

int main()
{
    std::cout << multiply(3, 4) << '\n'; // 12
    std::cout << add(3, 4.5) << '\n';    // 7.5
    return 0;
}

auto add(int x, double y) -> std::common_type_t<decltype(x), decltype(y)>
{
    return x + y;
}
```

---

## Exercises

### Exercise 1: Diagnose `auto` Function Errors
Find the two compilation errors in the following program and explain how to fix them:
```cpp
#include <iostream>

auto getVal();

auto choose(bool flag)
{
    if (flag)
        return 10;
    else
        return 20.5;
}

int main()
{
    std::cout << getVal() << ' ' << choose(true) << '\n';
    return 0;
}

auto getVal()
{
    return 42;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Error 1 (`getVal`)**: A function with an `auto` return type cannot be called before its full definition is seen (a forward declaration is not enough). **Fix:** Either change `getVal`'s return type to `int` (or `auto getVal() -> int`), or move its full definition above `main()`.
2. **Error 2 (`choose`)**: When using `auto` return type deduction, all `return` statements must return the exact same type (`10` is `int`, `20.5` is `double`). **Fix:** Change `choose`'s return type to explicit `double`, or change `return 10;` to `return 10.0;`.
</details>

---

### Exercise 2: Rewrite Using Trailing Return Syntax
Rewrite the following function declarations using C++ trailing return type syntax so that the function names align vertically:
```cpp
int getHealth();
double calculateDamage(int base, double multiplier);
void logEvent();
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
auto getHealth() -> int;
auto calculateDamage(int base, double multiplier) -> double;
auto logEvent() -> void;
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.0% Complete (9/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[████████░░░░░░░░░░░░] 38.6% Complete (135/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.9 — Type deduction for functions**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **215 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.x — Chapter 10 summary and quiz](10_x_chapter_10_summary_and_quiz.md)
