# 2.3 — Void functions (non-value returning functions)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.3 — Void functions (non-value returning functions)
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **21.4%** (Lesson 3 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.3%** (Lesson 29 of 350 | **321** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.2 — Function return values (value-returning functions)](2_2_function_return_values.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.4 — Introduction to function parameters and arguments](2_4_introduction_to_function_parameters_and_arguments.md)

---

Source: [LearnCPP 2.3](https://www.learncpp.com/cpp-tutorial/void-functions-non-value-returning-functions/)

---

## Key Points

- **Void Function (Non-value returning function)**: A function with return type `void`, meaning it does **not** return a value to the caller.
- **No `return` Statement Required**: When a `void` function finishes its last statement, it automatically returns to the caller.
  - **Best Practice**: Do **not** put an empty `return;` statement at the very end of a `void` function (it is redundant).
  - *(Note: An empty `return;` can be used in the middle of a `void` function to exit early).*
- **Where `void` Functions Can Be Called**:
  - Can be called as standalone statements (`printHi();`).
  - **Cannot** be called inside an expression that requires a value (e.g., `std::cout << printHi();` is a **compile error**).
- **Returning a Value in a `void` Function**: Writing `return 5;` inside a `void` function causes a **compile error**.

---

## Code Examples

### Example 1: Valid vs. Invalid Calls to a `void` Function
```cpp
#include <iostream>

// void means the function does not return a value to the caller
void printHi()
{
    std::cout << "Hi\n";
    // No return statement needed!
}

int main()
{
    printHi(); // Okay: standalone statement, no return value needed

    // std::cout << printHi(); // COMPILE ERROR: printHi() returns void, cannot be sent to std::cout!

    return 0;
}
```

### Example 2: Early return in a `void` function
```cpp
#include <iostream>

void printDemo()
{
    std::cout << "A\n";
    return; // Early return: exits printDemo() immediately
    std::cout << "B\n"; // Unreachable: never printed
}

int main()
{
    printDemo();
    return 0;
}
```

---

## Exercises

### Exercise 1: Will It Compile?
Identify which of the following snippets will compile and which will fail, and explain why:

**Snippet 1:**
```cpp
void sayHello()
{
    std::cout << "Hello\n";
    return 0;
}
```

**Snippet 2:**
```cpp
int getFive()
{
    return 5;
}
int main()
{
    getFive();
    std::cout << getFive() << '\n';
    return 0;
}
```

**Snippet 3:**
```cpp
void doNothing()
{
}
int main()
{
    int x{ doNothing() };
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Snippet 1 — Compile Error**: `sayHello()` has return type `void`, so attempting to return a value (`return 0;`) is illegal.
2. **Snippet 2 — Compiles Fine**: A value-returning function (`getFive()`) can be called both on its own (ignoring the return value) and inside an expression (`std::cout << getFive()`).
3. **Snippet 3 — Compile Error**: `doNothing()` returns `void`, so it produces no value with which to initialize `int x`.
</details>

---

### Exercise 2: Convert Value-Returning vs. Void
Write two functions:
1. `int getLuckyNumber()` that returns `7`.
2. `void printLuckyNumber()` that prints `"Lucky number: 7\n"` directly.
Call both appropriately in `main()`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int getLuckyNumber()
{
    return 7;
}

void printLuckyNumber()
{
    std::cout << "Lucky number: 7\n";
}

int main()
{
    // getLuckyNumber() returns an int, so we can pass it to std::cout:
    std::cout << "From getLuckyNumber(): " << getLuckyNumber() << '\n';

    // printLuckyNumber() returns void, so we call it as a standalone statement:
    printLuckyNumber();

    return 0;
}
```

**Explanation:**
Use a value-returning function when the caller needs to compute with or decide what to do with a value. Use a `void` function when the function's job is purely side effects (like printing).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 21.4% Complete (3/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 8.3% Complete (29/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.3 — Void functions (non-value returning functions)**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **321 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.4 — Introduction to function parameters and arguments](2_4_introduction_to_function_parameters_and_arguments.md)
