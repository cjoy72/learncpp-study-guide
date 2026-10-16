# 13.1 — Introduction to program-defined (user-defined) types

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.1 — Introduction to program-defined (user-defined) types
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **5.9%** (Lesson 1 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **48.3%** (Lesson 169 of 350 | **181** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.x — Chapter 12 summary and quiz](../Chapter_12_Compound_Types_References_and_Pointers/12_x_chapter_12_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.2 — Unscoped enumerations](13_2_unscoped_enumerations.md)

---

Source: [LearnCPP 13.1](https://www.learncpp.com/cpp-tutorial/introduction-to-program-defined-user-defined-types/)

---

## Key Points

- **Program-Defined Types**:
  - Types defined by the programmer (or a library) rather than built into the core language.
  - Examples include `enum`, `struct`, `class`, and `union`.
  - Also historically referred to as *user-defined types*.
- **Naming Conventions**:
  - Program-defined types should begin with an uppercase letter and use CamelCase (e.g., `Fraction`, `EmployeeType`, `Monster`).
- **Scope and Definition**:
  - Defining a type creates a blueprint; it allocates **no memory** until an object of that type is instantiated.
  - Definitions should end with a semicolon `;`.
  - Type definitions intended to be used in multiple files should be placed into **header files** and included via `#include`. Header guards prevent duplicate type definitions.

---

## Code Examples

### Example 1: Defining and Instantiating a Type
```cpp
#include <iostream>

// Type definition (blueprint) -- allocates no memory
struct Fraction
{
    int numerator{};
    int denominator{ 1 };
};

int main()
{
    // Object instantiation -- allocates memory
    Fraction f1{ 3, 4 };
    std::cout << f1.numerator << '/' << f1.denominator << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Memory Allocation of Type Definitions
Does defining `struct Point { double x; double y; };` allocate any memory for `x` and `y` when compiled?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Defining a struct or class defines a new type (a blueprint or layout). Memory is only allocated when an actual variable of that type is instantiated (e.g., `Point p{};`).
</details>

---

### Exercise 2: Where to Define Types Used Across Files
Where should program-defined types be defined if they are required in multiple source files?

<details>
<summary><b>Solution & Explanation</b></summary>

In a **header file** (e.g., `Point.h`) with header guards (`#ifndef` or `#pragma once`). Each source file that needs the type can then `#include` that header.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 5.9% Complete (1/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 48.3% Complete (169/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.1 — Introduction to program-defined (user-defined) types**.
- **Remaining in this chapter:** **16 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **181 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.2 — Unscoped enumerations](13_2_unscoped_enumerations.md)
