# 10.6 — Explicit type conversion (casting) and static_cast

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.6 — Explicit type conversion (casting) and static_cast
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 6 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **37.7%** (Lesson 132 of 350 | **218** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.5 — Arithmetic conversions](10_5_arithmetic_conversions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.7 — Typedefs and type aliases](10_7_typedefs_and_type_aliases.md)

---

Source: [LearnCPP 10.6](https://www.learncpp.com/cpp-tutorial/explicit-type-conversion-casting-and-static-cast/)

---

## Key Points

- **Explicit Type Conversion (Casting)**: Programmer-requested conversion via a cast operator.
- **5 Casts in C++**:
  1. **`static_cast<T>(expr)`**: Compile-time safe conversion between related types. **Prefer this for almost all conversions!**
  2. **`dynamic_cast<T>(expr)`**: Runtime safe conversion across inheritance hierarchies.
  3. **`const_cast<T>(expr)`**: Adds or removes `const` (avoid removing `const`!).
  4. **`reinterpret_cast<T>(expr)`**: Unsafe bit-level reinterpretation of unrelated types (avoid!).
  5. **C-style casts** `(T)expr` or function-style `T(expr)`: **Avoid!** Can silently perform `const_cast` or `reinterpret_cast`, and is hard to search for.
- **Why Use `static_cast`?**
  - **Force floating-point division** with integer variables: `static_cast<double>(x) / y`.
  - **Make intentional narrowing conversions explicit** to suppress compiler warnings and allow brace initialization: `char ch{ static_cast<char>(i) };`.
- **`static_cast<T>(x)` vs `T{ x }` (Temporary Direct-List-Initialization)**:
  - **Prefer `static_cast<T>(x)`**:
    1. `T{ x }` disallows narrowing conversions (e.g., `double{ x }` works on 32-bit `int` but fails to compile if `int` is 64-bit!).
    2. `T{ x }` only works with single-word type names (`unsigned int{ c }` is a syntax error!).
    3. `static_cast` makes the intent to convert unmistakable and searchable.

---

## Code Examples

### Example 1: Floating-Point Division and Intentional Narrowing with `static_cast`
```cpp
#include <iostream>

int main()
{
    int x{ 10 };
    int y{ 4 };

    // Integer division yields 2, then converts to 2.0:
    double badDiv{ static_cast<double>(x / y) };

    // Casting x to double first forces floating-point division (10.0 / 4 -> 2.5):
    double goodDiv{ static_cast<double>(x) / y };

    std::cout << "badDiv: " << badDiv << ", goodDiv: " << goodDiv << '\n';

    // Intentional narrowing conversion without compiler warnings:
    int ascii{ 65 };
    char letter{ static_cast<char>(ascii) };
    std::cout << "letter: " << letter << '\n'; // 'A'

    return 0;
}
```

---

## Exercises

### Exercise 1: Implicit vs Explicit Type Conversion (Official LearnCPP Quiz #1)
What’s the difference between implicit and explicit type conversion?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Implicit type conversion** is performed automatically by the compiler whenever one data type is expected, but a different data type is supplied.
- **Explicit type conversion** happens when the programmer uses a type cast (such as `static_cast`) to explicitly convert a value from one type to another type.
</details>

---

### Exercise 2: Why `static_cast` Beats C-Style Casts and `Type{x}`
Fix the two issues in the code below using Modern C++ best practices:
```cpp
#include <iostream>

int main()
{
    int items{ 7 };
    int boxes{ 2 };
    std::cout << (double)items / boxes << '\n'; // Issue 1: C-style cast

    unsigned char c{ 'a' };
    std::cout << unsigned int{ c } << '\n';     // Issue 2: Won't compile!
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    int items{ 7 };
    int boxes{ 2 };
    std::cout << static_cast<double>(items) / boxes << '\n';

    unsigned char c{ 'a' };
    std::cout << static_cast<unsigned int>(c) << '\n';
    return 0;
}
```
**Explanation:**
1. Replace `(double)items` with `static_cast<double>(items)` for compile-time safety and readability.
2. `unsigned int{ c }` fails to compile because temporary brace initialization only accepts single-word type names. `static_cast<unsigned int>(c)` works with multi-word types.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (6/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[████████░░░░░░░░░░░░] 37.7% Complete (132/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.6 — Explicit type conversion (casting) and static_cast**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **218 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.7 — Typedefs and type aliases](10_7_typedefs_and_type_aliases.md)
