# 12.2 — Value categories (lvalues and rvalues)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.2 — Value categories (lvalues and rvalues)
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 2 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **44.0%** (Lesson 154 of 350 | **196** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.1 — Introduction to compound data types](12_1_introduction_to_compound_data_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.3 — Lvalue references](12_3_lvalue_references.md)

---

## Key Points
- Every expression in C++ has two properties: a **type** (determined at compile time) and a **value category**.
- **Value category** indicates whether an expression resolves to a value, a function, or an identifiable object.
- **Lvalue** ("left value" or "locator value"): evaluates to an identifiable object or function that persists beyond the end of the expression (e.g., variables, `++x`, C-style string literals `"Hello"`).
  - **Modifiable lvalue**: an lvalue whose value can be changed (e.g., `int x{}`).
  - **Non-modifiable lvalue**: an lvalue that is `const` or `constexpr` (e.g., `const int y{}`).
- **Rvalue** ("right value"): evaluates to a temporary value that does not persist beyond the expression (e.g., literals like `5`, `x + 1`, `x++`, functions returning by value).
- **Lvalue-to-rvalue conversion**: lvalues implicitly convert to rvalues whenever an rvalue is expected (e.g., on the right side of `=` or as operands to `+`). Rvalues do **not** implicitly convert to lvalues.
- Assignment (`=`) requires its left operand to be a **modifiable lvalue** and its right operand to be an **rvalue**.

## Code Examples

### Example 1: Lvalues, Rvalues, and Lvalue-to-Rvalue Conversion
```cpp
#include <iostream>

int return5() { return 5; }

int main()
{
    int x{ 5 };          // 5 is an rvalue
    const int d{ 10 };   // 10 is an rvalue

    int y{ x };          // x is a modifiable lvalue (implicitly converted to rvalue)
    int z{ return5() };  // return5() is an rvalue (returned by value)
    int w{ x + 1 };      // x + 1 is an rvalue

    x = y;               // left x is modifiable lvalue; right y converts to rvalue
    // 5 = x;            // compile error: 5 is not a modifiable lvalue
    // d = 6;            // compile error: d is a non-modifiable lvalue

    std::cout << x << ' ' << z << ' ' << w << '\n';
    return 0;
}
```

### Example 2: Compiler Check for Lvalue vs. Rvalue
```cpp
#include <iostream>
#include <string>

template <typename T>
constexpr bool is_lvalue(T&) { return true; }

template <typename T>
constexpr bool is_lvalue(T&&) { return false; }

#define PRINTVCAT(expr) std::cout << #expr << " is an " << (is_lvalue(expr) ? "lvalue\n" : "rvalue\n")

int main()
{
    int x{ 5 };
    PRINTVCAT(5);        // rvalue
    PRINTVCAT(x);        // lvalue
    PRINTVCAT("Hello");  // lvalue (C-style string literal decays from array)
    PRINTVCAT(++x);      // lvalue
    PRINTVCAT(x++);      // rvalue
    return 0;
}
```

## Exercises

### Exercise 1: Classify Expressions as Lvalue or Rvalue
Given `int a{ 3 }; const int b{ 4 };`, classify each expression as a **modifiable lvalue**, **non-modifiable lvalue**, or **rvalue**:
1. `a`
2. `b`
3. `a + b`
4. `++a`
5. `a++`
6. `"C++"`

<details><summary><b>Solution & Explanation</b></summary>

1. `a` — **Modifiable lvalue** (identifiable non-const variable).
2. `b` — **Non-modifiable lvalue** (identifiable `const` variable).
3. `a + b` — **Rvalue** (produces a temporary value `7`).
4. `++a` — **Modifiable lvalue** (prefix increment increments `a` and returns `a` itself).
5. `a++` — **Rvalue** (postfix increment returns a temporary copy of `a`'s old value).
6. `"C++"` — **Non-modifiable lvalue** (C-style string literals are `const char` arrays, which are lvalues).
</details>

### Exercise 2: Why Does This Fail to Compile?
Explain why the statement `(x + 1) = 10;` fails to compile in terms of value categories.

<details><summary><b>Solution & Explanation</b></summary>

The assignment operator (`=`) requires its left operand to be a **modifiable lvalue**. The expression `x + 1` evaluates to a temporary value (an **rvalue**), and rvalues cannot implicitly convert to lvalues or be assigned to.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (2/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 44.0% Complete (154/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.2 — Value categories (lvalues and rvalues)**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **196 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.3 — Lvalue references](12_3_lvalue_references.md)
