# 5.1 — Constant variables (named constants)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.1 — Constant variables (named constants)
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.0%** (Lesson 1 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **18.6%** (Lesson 65 of 350 | **285** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.x — Chapter 4 Summary and Comprehensive Quiz](../Chapter_04_Fundamental_Data_Types/4_x_chapter_4_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.2 — Literals](5_2_literals.md)

---

Source: [LearnCPP 5.1](https://www.learncpp.com/cpp-tutorial/constant-variables-named-constants/)

---

## Key Points

- **Constant**: A value that cannot be changed during program execution.
  - **Named (Symbolic) Constants**: Constants associated with an identifier (`const` variables, object-like macros,枚举/enumerations).
  - **Literal Constants**: Unnamed values inserted directly into code (`5`, `3.14`).
- **Declaring `const` Variables**:
  - Place `const` **before** the type (conventional best practice): `const double gravity{ 9.8 };` (type is `const double`).
  - *East const* (`double const gravity{ 9.8 };`) is valid but less conventional.
  - **Must be initialized** when defined; cannot be modified via assignment afterward.
  - Can be initialized from **non-const** variables (e.g., runtime user input).
- **Naming Convention**: Use regular variable names (`earthGravity`) rather than `ALL_CAPS` (macros) or `kPrefix`.
- **When NOT to Use `const`**:
  - **Do NOT use `const` for value parameters** (`void foo(const int x)`): the parameter is already a copy destroyed at function exit, and `const` clutters the signature.
  - **Do NOT use `const` when returning by value** (`const int getValue()`): ignored for fundamental types and can inhibit move optimizations for class types.
- **Why Prefer `const` Variables Over `#define` Macros**:
  1. Macros ignore C++ scoping rules and replace text everywhere after `#define`.
  2. Macros are invisible to the compiler and debugger (harder to inspect/debug).
  3. Macros do raw text substitution, causing subtle syntax errors.
- **Type Qualifiers (cv-qualifiers)**: Keywords that modify a type's behavior. As of C++23, C++ has only two: `const` and `volatile`.

---

## Code Examples

### Example 1: Initializing `const` Variables from Literals and Non-Const Variables
```cpp
#include <iostream>

int main()
{
    const double earthGravity{ 9.8 }; // Must be initialized at definition
    // earthGravity = 9.9;            // Compile error: cannot modify a const variable

    std::cout << "Enter your age: ";
    int age{};
    std::cin >> age;

    const int constAge{ age }; // OK: const variable initialized from non-const variable
    age = age + 1;             // OK: age is non-const
    // constAge = age;         // Compile error: constAge is const

    std::cout << "Initial age was: " << constAge << ", next year: " << age << '\n';
    return 0;
}
```

### Example 2: Why `#define` Macros Break Scope (Use `const` Instead)
```cpp
#include <iostream>

void printGravity(double gravity) // Safe parameter name when we don't use #define gravity
{
    std::cout << "gravity: " << gravity << '\n';
}

int main()
{
    const double gravity{ 9.8 }; // Scoped to main(), visible in debugger
    printGravity(gravity);
    printGravity(3.71);          // Mars gravity

    return 0;
}
```

---

## Exercises

### Exercise 1: Fix the `const` Declarations
Identify all compilation errors and style violations in the following code, and rewrite it following LearnCPP best practices:
```cpp
#define MAX_SCORE 100

const int getBonus(const int base)
{
    const int multiplier;
    multiplier = 2;
    return base * multiplier;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
constexpr int maxScore{ 100 }; // Or const int maxScore{ 100 }; instead of #define

int getBonus(int base) // Removed const from return value and value parameter
{
    const int multiplier{ 2 }; // Must initialize const variable at definition!
    return base * multiplier;
}
```

**Explanation:**
1. Replaced `#define MAX_SCORE 100` with a typed constant variable (`maxScore`).
2. Removed `const` from the by-value return type (`const int`) and by-value parameter (`const int base`).
3. Initialized `multiplier` at the point of definition (`const int multiplier{ 2 };`), since uninitialized `const` variables and subsequent assignments are illegal.
</details>

---

### Exercise 2: `const` vs Non-Const Behavior
What happens when you compile and run the following code?
```cpp
#include <iostream>

int main()
{
    int x{ 10 };
    const int y{ x };
    x = 20;
    std::cout << x << ' ' << y << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

It compiles cleanly and outputs:
```text
20 10
```

**Explanation:**
- `y` is initialized with the *current value* of `x` (`10`).
- Modifying `x` to `20` later is legal because `x` is non-const, and it does not affect `y` (which holds its own copy of `10` that cannot be reassigned).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 10.0% Complete (1/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 18.6% Complete (65/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.1 — Constant variables (named constants)**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **285 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.2 — Literals](5_2_literals.md)
