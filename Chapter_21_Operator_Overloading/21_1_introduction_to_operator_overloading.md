# 21.1 — Introduction to operator overloading

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.1 — Introduction to operator overloading
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.2%** (Lesson 1 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **74.6%** (Lesson 261 of 350 | **89** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.x — Chapter 20 summary and quiz](../Chapter_20_Functions/20_x_chapter_20_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.2 — Overloading the arithmetic operators using friend functions](21_2_overloading_the_arithmetic_operators_using_friend_functions.md)

---

Source: [LearnCPP 21.1](https://www.learncpp.com/cpp-tutorial/introduction-to-operator-overloading/)

---

## Key Points

- **What is Operator Overloading?**:
  - Allows existing C++ operators (`+`, `-`, `*`, `==`, `<<`, etc.) to be given custom definitions when applied to user-defined class types.
- **Rules & Limitations**:
  - You **cannot create new operators** (e.g., `**` or `%%` cannot be created).
  - At least one operand must be a user-defined type (cannot redefine `1 + 2`).
  - Precedence, associativity, and operand arity (unary vs binary) **cannot be changed**.
  - Operators that **cannot be overloaded**:
    - `.` (member access)
    - `.*` (pointer-to-member)
    - `::` (scope resolution)
    - `?:` (conditional ternary)
    - `sizeof`, `typeid`
- **Overload Methods**:
  1. Member functions
  2. Friend functions
  3. Normal non-member functions

---

## Code Examples

### Example 1: Function Call vs. Overloaded Operator Syntax
```cpp
#include <iostream>

struct Dollars
{
    int cents{};
};

// Overloading + via non-member function
Dollars operator+(Dollars d1, Dollars d2)
{
    return Dollars{ d1.cents + d2.cents };
}

int main()
{
    Dollars a{ 500 };
    Dollars b{ 250 };

    Dollars total = a + b; // Equivalent to operator+(a, b)
    std::cout << "Total cents: " << total.cents << '
'; // 750

    return 0;
}
```

---

## Exercises

### Exercise 1: Operators that Cannot be Overloaded
Which of the following operators can be overloaded in C++?
1. `+`
2. `::`
3. `.`
4. `==`
5. `?:`

<details>
<summary><b>Solution & Explanation</b></summary>

Only **1 (`+`)** and **4 (`==`)** can be overloaded.
The scope resolution operator `::`, dot operator `.`, and ternary conditional operator `?:` cannot be overloaded in C++.
</details>

---

### Exercise 2: Arity and Precedence Invariants
If you overload the `*` multiplication operator for a `Matrix` class, can you make it have higher precedence than parenthesized expressions or change it to take 3 operands?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** In C++, operator overloading retains the original operator's arity (binary remains binary), precedence, and associativity.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 6.2% Complete (1/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 74.6% Complete (261/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.1 — Introduction to operator overloading**.
- **Remaining in this chapter:** **15 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **89 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.2 — Overloading the arithmetic operators using friend functions](21_2_overloading_the_arithmetic_operators_using_friend_functions.md)
