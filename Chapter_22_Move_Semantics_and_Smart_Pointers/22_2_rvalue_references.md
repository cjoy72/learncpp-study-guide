# 22.2 — R-value references

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.2 — R-value references
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 2 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **79.4%** (Lesson 278 of 350 | **72** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.1 — Introduction to smart pointers and move semantics](22_1_introduction_to_smart_pointers_and_move_semantics.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.3 — Move constructors and move assignment](22_3_move_constructors_and_move_assignment.md)

---

Source: [LearnCPP 22.2](https://www.learncpp.com/cpp-tutorial/rvalue-references/)

---

## Key Points

- **L-values vs. R-values**:
  - L-value: An expression that evaluates to an identifiable memory location (has an identity/address, e.g., named variables).
  - R-value: A temporary value that does not persist beyond the expression (e.g., literals `5`, return values of functions returned by value `x + y`).
- **R-value References (`Type&&`) (C++11)**:
  - Created using double ampersands: `int&& rref = 5;`.
  - Can **only bind to temporary r-values**. Cannot bind to non-const l-values!
  - Extends the lifetime of the temporary object to the lifetime of the reference.
  - Can be modified!
- **Primary Purpose**:
  - Function overloading: Allows functions (especially constructors and assignment operators) to distinguish whether the argument is a persistent l-value or a disposable temporary r-value.

---

## Code Examples

### Example 1: L-value Ref vs. R-value Ref Overloads
```cpp
#include <iostream>

void print(const int& lref)
{
    std::cout << "l-value reference: " << lref << '
';
}

void print(int&& rref)
{
    std::cout << "r-value reference: " << rref << '
';
}

int main()
{
    int x{ 10 };
    print(x);   // Calls print(const int&): x is an l-value
    print(20);  // Calls print(int&&): 20 is an r-value temporary
    print(x + 5); // Calls print(int&&): (x + 5) is an r-value temporary

    return 0;
}
```

---

## Exercises

### Exercise 1: Identify Valid Bindings
Which of the following bindings are legal?
1. `int& a = 5;`
2. `const int& b = 5;`
3. `int&& c = 5;`
4. `int x = 10; int&& d = x;`

<details>
<summary><b>Solution & Explanation</b></summary>

- 1 is **illegal**: Non-const l-value reference cannot bind to an r-value literal.
- 2 is **legal**: Const l-value reference can bind to an r-value (extends lifetime).
- 3 is **legal**: R-value reference binds directly to temporary `5`.
- 4 is **illegal**: R-value reference `d` cannot bind to l-value `x`.
</details>

---

### Exercise 2: R-value Reference Named Identity
Is an r-value reference variable itself an l-value or an r-value when used in an expression?

<details>
<summary><b>Solution & Explanation</b></summary>

An r-value reference variable (like `c` in `int&& c = 5;`) **has a name and an address**, so within expressions, `c` itself is treated as an **l-value**!
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (2/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 79.4% Complete (278/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.2 — R-value references**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **72 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.3 — Move constructors and move assignment](22_3_move_constructors_and_move_assignment.md)
