# 15.2 — Classes and header files

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.2 — Classes and header files
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.2%** (Lesson 2 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **58.6%** (Lesson 205 of 350 | **145** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.1 — The hidden “this” pointer and member function chaining](15_1_the_hidden_this_pointer_and_member_function_chaining.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.3 — Nested types (member types)](15_3_nested_types_member_types.md)

---

Source: [LearnCPP 15.2](https://www.learncpp.com/cpp-tutorial/classes-and-header-files/)

---

## Key Points

- **Separating Interface and Implementation**:
  - Place class declarations (member variable definitions and member function prototypes) in a **header file** (`.h`).
  - Place member function definitions in a corresponding **source file** (`.cpp`).
- **Scope Resolution for Out-of-Class Member Functions**:
  - When defining member functions outside the class definition, prefix the function name with the class name and `::`:
    - `void Date::setDate(int day, int month, int year) { ... }`
- **Inlining Rules**:
  - Functions defined **inside** the class declaration are implicitly considered `inline`.
  - Functions defined **outside** the class declaration in a `.cpp` file are non-inline. If defined outside the class in a header, they must be explicitly marked `inline` to prevent ODR linker errors.

---

## Code Examples

### Example 1: Header and Source Separation
```cpp
// Date.h
#ifndef DATE_H
#define DATE_H

class Date
{
private:
    int m_year{};
    int m_month{};
    int m_day{};

public:
    Date(int year, int month, int day);
    void print() const;
};

#endif
```

```cpp
// Date.cpp
#include "Date.h"
#include <iostream>

Date::Date(int year, int month, int day)
    : m_year{ year }, m_month{ month }, m_day{ day }
{
}

void Date::print() const
{
    std::cout << m_year << '/' << m_month << '/' << m_day << '
';
}
```

---

## Exercises

### Exercise 1: Why Separate Classes into Header/Source? (Official LearnCPP Quiz)
What are two key benefits of defining member functions outside the class definition in separate `.cpp` files?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Clarity**: It separates the public interface (how callers interact with the class) from the implementation details, making header files much shorter and easier to read.
2. **Compilation Time**: When implementation details change in the `.cpp` file, only that single source file needs to be recompiled, rather than every translation unit that includes the header.
</details>

---

### Exercise 2: Defining Out-of-Class Member in Header
If you decide to define an out-of-class member function inside the header file itself, what keyword must you add to its definition?

<details>
<summary><b>Solution & Explanation</b></summary>

The `inline` keyword. Without `inline`, including the header in more than one `.cpp` file causes a multiple-definition linker error (ODR violation).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.2% Complete (2/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 58.6% Complete (205/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.2 — Classes and header files**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **145 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.3 — Nested types (member types)](15_3_nested_types_member_types.md)
