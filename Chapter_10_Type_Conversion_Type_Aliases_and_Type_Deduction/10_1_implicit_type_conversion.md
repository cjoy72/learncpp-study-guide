# 10.1 — Implicit type conversion

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.1 — Implicit type conversion
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.0%** (Lesson 1 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **36.3%** (Lesson 127 of 350 | **223** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.x — Chapter 9 summary and quiz](../Chapter_09_Error_Detection_and_Handling/9_x_chapter_9_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.2 — Floating-point and integral promotion](10_2_floating_point_and_integral_promotion.md)

---

Source: [LearnCPP 10.1](https://www.learncpp.com/cpp-tutorial/implicit-type-conversion/)

---

## Key Points

- **Type Conversion**: Converting a value of one type into an equivalent value of another type.
  - Produces a **new temporary object** of the target type; it never mutates the original object.
  - Needed because different types represent the same value with different bit patterns (e.g., `int 3` vs `float 3.0`).
- **Implicit Type Conversion (Coercion)**: Performed automatically by the compiler when one type is expected, but another is supplied:
  1. Initializing or assigning a variable with a different type (`double d{ 3 };`).
  2. Returning a value whose type differs from the function's declared return type.
  3. Binary operators with operands of different types (`4.0 / 3`).
  4. Non-`bool` condition in an `if` statement (`if (5)`).
  5. Passing an argument whose type differs from the function parameter (`void fn(long l); fn(3);`).
- **Standard Conversions**: 14 built-in C++ rules grouped into 5 categories:
  1. **Numeric promotions** (`char`/`short`/`bool` $\to$ `int`, `float` $\to$ `double`).
  2. **Numeric conversions** (other integral/floating-point conversions).
  3. **Qualification conversions** (adding/removing `const` or `volatile`).
  4. **Value transformations** (lvalue-to-rvalue, array decay, function-to-pointer).
  5. **Pointer conversions** (`nullptr` or derived-to-base pointer conversions).
- **When Conversions Fail**: Compilation fails if no valid conversion exists (e.g., `int x{ "14" };`), if brace initialization blocks a narrowing conversion (`int x{ 3.5 };`), or if overload resolution is ambiguous.

---

## Code Examples

### Example 1: Common Triggers of Implicit Type Conversion
```cpp
#include <iostream>

float getFloat()
{
    return 3.0; // double 3.0 implicitly converted to float
}

void printLong(long l)
{
    std::cout << "long: " << l << '\n';
}

int main()
{
    double d{ 3 };          // int 3 -> double 3.0
    double div{ 4.0 / 3 };  // int 3 -> double 3.0 before division

    if (5)                  // int 5 -> bool true
    {
        printLong(42);      // int 42 -> long 42L
    }

    std::cout << d << ", " << div << ", " << getFloat() << '\n';
    return 0;
}
```

### Example 2: Why Bit-Copying Fails vs Proper Conversion
```cpp
#include <cstring>
#include <iostream>

int main()
{
    int n{ 3 };
    float rawBits{};
    std::memcpy(&rawBits, &n, sizeof(float)); // Raw bit copy (wrong!)
    float converted{ static_cast<float>(n) }; // Proper value conversion

    std::cout << "Raw bit copy of int 3 into float: " << rawBits << '\n';   // ~4.2039e-45
    std::cout << "Proper conversion of int 3 to float: " << converted << '\n'; // 3
    return 0;
}
```

---

## Exercises

### Exercise 1: Identify Implicit Conversions
List every implicit conversion that occurs in the following code snippet, including the source and target types:
```cpp
double compute(int a)
{
    if (a)
        return a;
    return 0;
}

int main()
{
    double result{ compute('A') };
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `compute('A')`: `char` `'A'` is implicitly converted (numerically promoted) to `int` (`65`) to match parameter `int a`.
2. `if (a)`: `int` `a` is implicitly converted to `bool` (`true` if non-zero).
3. `return a;`: `int` `a` is implicitly converted to `double` (`65.0`) to match the return type of `compute()`.
4. `return 0;`: `int` `0` is implicitly converted to `double` (`0.0`) to match the return type of `compute()`.
</details>

---

### Exercise 2: Diagnosing Failed Implicit Conversions
Why do each of the following statements fail to compile? Fix each one.
```cpp
int main()
{
    int a{ "42" };
    int b{ 9.81 };
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `int a{ "42" };` fails because there is no standard conversion from a C-style string literal (`const char[3]` / `const char*`) to `int`. Fix by using an integer literal: `int a{ 42 };`.
2. `int b{ 9.81 };` fails because converting `double` to `int` loses fractional data (a narrowing conversion), which brace initialization forbids. Fix by either changing `b`'s type to `double` (`double b{ 9.81 };`) or explicitly casting (`int b{ static_cast<int>(9.81) };`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 10.0% Complete (1/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[███████░░░░░░░░░░░░░] 36.3% Complete (127/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.1 — Implicit type conversion**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **223 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.2 — Floating-point and integral promotion](10_2_floating_point_and_integral_promotion.md)
