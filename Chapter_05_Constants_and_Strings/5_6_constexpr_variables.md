# 5.6 — Constexpr variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.6 — Constexpr variables
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 6 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 70 of 350 | **280** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.5 — Constant expressions](5_5_constant_expressions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.7 — Introduction to std::string](5_7_introduction_to_std_string.md)

---

Source: [LearnCPP 5.6](https://www.learncpp.com/cpp-tutorial/constexpr-variables/)

---

## Key Points

- **Why `const` Alone Is Flawed for Compile-Time Constants**:
  1. It's not obvious from reading `const int d{ someVar };` whether `d` is usable in a constant expression or is just a runtime constant.
  2. If `someVar` isn't a constant expression, `const int d{ someVar };` silently becomes a runtime constant instead of alerting you with a compiler error.
  3. `const` non-integral variables (`const double gravity{ 9.8 };`) are **never** usable in constant expressions.
- **The `constexpr` Keyword**:
  - Declares a variable that is **always a compile-time constant** and usable in constant expressions.
  - **Must be initialized with a constant expression**, or compilation will fail with an error.
  - Works with **non-integral types** (`constexpr double gravity{ 9.8 };`).
  - `constexpr` variables are **implicitly `const`** (type of `constexpr int` is `const int`). Do not write `constexpr const int`.
- **`const` vs `constexpr` Best Practice**:
  - **Use `constexpr`** for any constant variable whose initializer **is** a constant expression (known at compile-time).
  - **Use `const`** for any constant variable whose initializer is **not** a constant expression (runtime constant, e.g., initialized from user input or a non-`constexpr` function).
- **Function Parameters**:
  - Function parameters **cannot** be declared `constexpr` because arguments are passed at runtime.
- **Brief Intro to `constexpr` Functions**:
  - A function marked `constexpr` before its return type (`constexpr int cmax(int x, int y)`) **can** be called inside a constant expression when given constant expression arguments.

---

## Code Examples

### Example 1: `constexpr` vs `const` Variables
```cpp
#include <iostream>

int five() { return 5; } // Non-constexpr function

int main()
{
    constexpr double gravity{ 9.8 }; // OK: works for double! Usable in constant expressions
    constexpr int sum{ 4 + 5 };      // OK: 4 + 5 is a constant expression
    constexpr int copy{ sum };       // OK: sum is a constant expression

    std::cout << "Enter your age: ";
    int age{};
    std::cin >> age;

    // constexpr int myAge{ age };   // Compile error: age is not a constant expression
    // constexpr int f{ five() };    // Compile error: five() is not a constexpr function

    const int myAge{ age };          // OK: use const for runtime constants!
    const int f{ five() };           // OK: runtime constant

    std::cout << gravity << ' ' << copy << ' ' << myAge << ' ' << f << '\n';
    return 0;
}
```

### Example 2: Calling a `constexpr` Function in a Constant Expression
```cpp
#include <iostream>

constexpr int cmax(int x, int y) // Can be evaluated at compile-time OR runtime
{
    if (x > y)
        return x;
    else
        return y;
}

int main()
{
    constexpr int m1{ cmax(5, 6) }; // Must evaluate at compile-time (constexpr initializer)
    int m2{ cmax(5, 6) };           // May evaluate at compile-time or runtime

    std::cout << m1 << ' ' << m2 << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Choose `constexpr`, `const`, or Non-Const
Replace `???` in each declaration below with the best choice (`constexpr`, `const`, or nothing) according to C++ best practices:
```cpp
#include <iostream>

int getUserInput()
{
    int x{};
    std::cin >> x;
    return x;
}

int main()
{
    ??? double pi{ 3.14159 };
    ??? int maxPlayers{ 4 };
    ??? int totalSlots{ maxPlayers * 2 };
    ??? int userChoice{ getUserInput() }; // never modified after initialization
    ??? int score{ 0 };                   // incremented as player earns points
    score = score + 10;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
constexpr double pi{ 3.14159 };          // Compile-time constant expression initializer -> constexpr
constexpr int maxPlayers{ 4 };           // Compile-time constant expression initializer -> constexpr
constexpr int totalSlots{ maxPlayers * 2 }; // Compile-time constant expression initializer -> constexpr
const int userChoice{ getUserInput() };  // Runtime initializer, never modified -> const
int score{ 0 };                          // Modified later -> non-const
```
</details>

---

### Exercise 2: Spot the Compile Errors
Which lines in the program below will fail to compile, and why?
```cpp
constexpr int doubleValue(constexpr int x) // Line 1
{
    return x * 2;
}

int main()
{
    const double taxRate{ 0.07 };          // Line 8
    constexpr double totalTax{ taxRate };  // Line 9
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Line 1 (`constexpr int x`)**: Function parameters **cannot** be `constexpr` (even inside a `constexpr` function). Change the parameter to `int x`: `constexpr int doubleValue(int x)`.
2. **Line 9 (`constexpr double totalTax{ taxRate };`)**: `taxRate` is declared `const double` (not `constexpr double`). Because `const` non-integral variables are **not** usable in constant expressions, `taxRate` cannot initialize a `constexpr` variable! Fix Line 8 to `constexpr double taxRate{ 0.07 };`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (6/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 20.0% Complete (70/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.6 — Constexpr variables**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **280 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.7 — Introduction to std::string](5_7_introduction_to_std_string.md)
