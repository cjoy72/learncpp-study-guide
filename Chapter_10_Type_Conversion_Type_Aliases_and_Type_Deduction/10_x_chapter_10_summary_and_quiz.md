# 10.x — Chapter 10 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.x — Chapter 10 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 10 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **38.9%** (Lesson 136 of 350 | **214** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.9 — Type deduction for functions](10_9_type_deduction_for_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.1 — Introduction to function overloading](../Chapter_11_Function_Overloading_and_Function_Templates/11_1_introduction_to_function_overloading.md)

---

Source: [LearnCPP 10.x](https://www.learncpp.com/cpp-tutorial/chapter-10-summary-and-quiz/)

---

## Chapter 10 Quick Reference Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **Implicit Conversion** | Automatic conversion when one type is supplied where another is expected. Produces a temporary object. |
| **Numeric Promotions** | Always value-preserving conversions of narrow types to CPU-friendly types: `bool`/`char`/`short` $\to$ `int` (or `unsigned int`), and `float` $\to$ `double`. |
| **Numeric Conversions** | All other conversions between fundamental numeric types. Can be **value-preserving** (`int` $\to$ `long`), **reinterpretive** (`int` $\leftrightarrow$ `unsigned int`), or **lossy** (`double` $\to$ `int`). |
| **Narrowing Conversions** | Unsafe numeric conversions where destination may not hold all source values. Disallowed inside brace initialization `{}` (unless `constexpr` and exact-fitting, though float $\to$ int is *always* narrowing). |
| **Arithmetic Conversions** | Binary operators (`+`, `-`, `*`, `/`, `<`, `==`, etc.) convert operands to a **common type** via promotion and rank hierarchy (`long double` > `double` > `float` > `long long` > `long` > `int`). Mixing signed & unsigned converts signed $\to$ unsigned! |
| **Explicit Casting** | Prefer `static_cast<T>(expr)` over C-style casts `(T)expr` and temporary list-init `T{expr}`. Avoid `const_cast` and `reinterpret_cast`. |
| **Type Aliases (`using`)** | `using AliasName = ExistingType;`. Prefer over `typedef`. Capitalize with no suffix. Not type-safe (creates an alias, not a distinct type). |
| **`auto` for Objects** | Deduces variable type from initializer. Drops `const` (re-add with `const auto` or `constexpr auto`). Requires non-empty initializer. |
| **`auto` for Functions** | Deduces return type if all `return` statements match and function is defined before use. Prefer explicit return types for normal functions. Also used in trailing return syntax `auto fn() -> Type`. |

---

## Official LearnCPP Chapter 10 Quiz

### Quiz Question 1: Identify the Type Conversions
What type of conversion happens in each of the following cases? Valid answers are:
- *No conversion needed*
- *Numeric promotion*
- *Numeric conversion*
- *Won’t compile due to narrowing conversion*

Assume `int` and `long` are both 4 bytes.
```cpp
int main()
{
    int a { 5 };                     // 1a
    int b { 'a' };                   // 1b
    int c { 5.4 };                   // 1c
    int d { true };                  // 1d
    int e { static_cast<int>(5.4) }; // 1e

    double f { 5.0f };               // 1f
    double g { 5 };                  // 1g

    // Extra credit section
    long h { 5 };                    // 1h

    float i { f };                   // 1i (uses previously defined variable f)
    float j { 5.0 };                 // 1j
}
```

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

- **1a)** **No conversion needed** (`5` is already an `int`).
- **1b)** **Numeric promotion** of `char` `'a'` to `int`.
- **1c)** **Won’t compile due to narrowing conversion** (`double` `5.4` to `int` inside brace initialization).
- **1d)** **Numeric promotion** of `bool` `true` to `int`.
- **1e)** **Numeric conversion** of `double` `5.4` to `int` (explicitly requested via `static_cast`, then no further conversion needed to initialize `e`).
- **1f)** **Numeric promotion** of `float` `5.0f` to `double`.
- **1g)** **Numeric conversion** of `int` `5` to `double`.
- **1h)** **Numeric conversion** of `int` `5` to `long` (even though both are 4 bytes, converting `int` to `long` is a numeric conversion, not a promotion).
- **1i)** **Won’t compile due to narrowing conversion** from non-`constexpr` `double` variable `f` to `float`.
- **1j)** **Numeric conversion** of `double` `5.0` to `float` (allowed in brace initialization because `5.0` is `constexpr` and fits within the range of `float`).
</details>

---

### Quiz Question 2: Degrees and Radians Type Aliases

#### 2a) Update the following program to use type aliases for degrees and radians values:
```cpp
#include <iostream>

namespace constants
{
    constexpr double pi { 3.14159 };
}

double convertToRadians(double degrees)
{
    return degrees * constants::pi / 180;
}

int main()
{
    std::cout << "Enter a number of degrees: ";
    double degrees{};
    std::cin >> degrees;

    double radians { convertToRadians(degrees) };
    std::cout << degrees << " degrees is " << radians << " radians.\n";

    return 0;
}
```

#### 2b) Given the definitions for `degrees` and `radians` in the previous quiz solution, explain why the following statement will or won’t compile:
```cpp
radians = degrees;
```

<details>
<summary><b>Solution & Explanation (Question 2a & 2b)</b></summary>

**2a Solution:**
```cpp
#include <iostream>

namespace constants
{
    constexpr double pi{ 3.14159 };
}

using Degrees = double;
using Radians = double;

Radians convertToRadians(Degrees degrees)
{
    return degrees * constants::pi / 180;
}

int main()
{
    std::cout << "Enter a number of degrees: ";
    Degrees degrees{};
    std::cin >> degrees;

    Radians radians{ convertToRadians(degrees) };
    std::cout << degrees << " degrees is " << radians << " radians.\n";

    return 0;
}
```

**2b Solution:**
**It will compile.** `radians` has type `Radians`, which is a type alias for `double`. `degrees` has type `Degrees`, which is also a type alias for `double`. Type aliases do not create distinct types, so this is simply assigning a `double` value to a `double` variable.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (10/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[████████░░░░░░░░░░░░] 38.9% Complete (136/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.x — Chapter 10 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **214 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [11.1 — Introduction to function overloading](../Chapter_11_Function_Overloading_and_Function_Templates/11_1_introduction_to_function_overloading.md)
