# 0.11 — Configuring your compiler: Warning and error levels

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.11 — Configuring your compiler: Warning and error levels
> - **Chapter Progress:** `[████████████████░░░░]` **78.6%** (Lesson 11 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **3.1%** (Lesson 11 of 350 | **339** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.10 — Configuring your compiler: Compiler extensions](0_10_configuring_your_compiler_compiler_extensions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.12 — Configuring your compiler: Choosing a language standard](0_12_configuring_your_compiler_choosing_a_language_standard.md)

---

> **Source**: [LearnCPP 0.11 — Configuring your compiler: Warning and error levels](https://www.learncpp.com/cpp-tutorial/configuring-your-compiler-warning-and-error-levels/)

---

## Key Points (Short & Clear)

1. **Ill-Formed Programs & Diagnostics**:
   - A program that definitively violates C++ language rules is called **ill-formed**.
   - When the compiler spots an issue, it emits a **diagnostic message** (filename + line number + expected vs. found):
     - **Diagnostic Error (Compile Error)**: Serious violation; compiler **halts compilation** immediately.
     - **Diagnostic Warning**: Suspicious code that likely has a bug even if technically legal; compiler **does NOT halt** by default.
2. **Best Practices for Warnings**:
   - **Never let warnings pile up**: Fix every warning immediately as if it were an error.
   - **Turn warning levels UP**: Default warning levels are too quiet and miss common beginner mistakes.
   - **Enable "Treat warnings as errors"**: Forces the compiler to stop on any warning so you must fix it before running.
3. **Recommended Warning Flags**:
   - **GCC / Clang / Code::Blocks / VS Code**:
     - Warning flags: **`-Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion`**
     - Treat warnings as errors: **`-Werror`**
   - **Visual Studio**:
     - Warning level: **`Level4 (/W4)`** (Do *not* use `/Wall` in MSVC, as it floods you with internal standard library warnings).
     - Signed/unsigned conversion warning: Add **`/w44365`** in *Command Line -> Additional Options*, and set *External Header Warning Level* to **`Level3 (/external:W3)`**.
     - Treat warnings as errors: **`Yes (/WX)`**.

---

## Examples in Action

### Example 1: Catching a Silent Sign-Conversion Bug with High Warning Levels

Passing an `unsigned int` into a function expecting a signed `int` can corrupt large numbers, yet default compiler settings stay completely silent!

```cpp
void foo(int)
{
}

int main()
{
    unsigned int x { 5 };
    foo(x); // Suspicious conversion from 'unsigned int' to 'int'!
    return 0;
}
```

**Compiling with default `g++` (Silent—no warning!):**
```bash
g++ main.cpp
# 0 warnings, 0 errors
```

**Compiling with LearnCPP recommended flags (`-Wsign-conversion -Werror`):**
```bash
g++ -Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror main.cpp
# error: conversion to ‘int’ from ‘unsigned int’ may change the sign of the result [-Werror=sign-conversion]
```

---

### Example 2: Unused Variable Warning Caught by `-Wall`

```cpp
#include <iostream>

int main()
{
    int score = 100; // Warning: unused variable 'score' [-Wunused-variable]
    std::cout << "Game Over!\n"; // Oops! Forgot to print score!
    return 0;
}
```
*Why this helps*: An unused variable warning often alerts you that you calculated a value and forgot to use it!

---

## Exercises

### Exercise 1: Error vs. Warning vs. Ill-Formed
Define these three terms in one short sentence each:
1. **Ill-formed program**
2. **Diagnostic error (compile error)**
3. **Diagnostic warning**

---

### Exercise 2: Why "Treat Warnings as Errors"?
1. Why is it dangerous to ignore warnings and let 50 warnings sit in your build log?
2. What flag enables "Treat warnings as errors" in **GCC/Clang**, and what flag enables it in **Visual Studio**?

---

### Exercise 3: Visual Studio `/W4` vs `/Wall` Trap
In GCC and Clang, `-Wall` is great. Why does LearnCPP explicitly warn **against** selecting `EnableAllWarnings (/Wall)` in Microsoft Visual Studio, and what should you select instead?

---

### Exercise 4: Build Your Full GCC/Clang Warning Command
Write the complete `g++` command to compile `main.cpp` with:
- Strict ISO C++ conformance (no compiler extensions)
- All 5 recommended LearnCPP warning flags
- Treating warnings as errors

---

## Solutions & Explanations

### Solution 1: Error vs. Warning vs. Ill-Formed
1. **Ill-formed program**: A program that violates the rules of the C++ language.
2. **Diagnostic error**: A message emitted when the compiler halts compilation due to a language violation.
3. **Diagnostic warning**: A message emitted when the compiler spots questionable code that might be a bug, without halting compilation (unless `-Werror` / `/WX` is enabled).

---

### Solution 2: Why "Treat Warnings as Errors"?
1. If you have 50 minor warnings in your log, a **critical new warning** pointing to a severe bug will get buried and overlooked.
2. **GCC/Clang**: `-Werror` | **Visual Studio**: `/WX` (*Treat Warnings As Errors: Yes*).

---

### Solution 3: Visual Studio `/W4` vs `/Wall` Trap
**Explanation:** In Visual Studio, `/Wall` enables every diagnostic including thousands of pedantic warnings inside Microsoft's own C++ Standard Library headers, burying your code's warnings. Instead, use **`Level4 (/W4)`** (plus `/w44365` and `/external:W3`).

---

### Solution 4: Build Your Full GCC/Clang Warning Command
```bash
g++ -pedantic-errors -Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror main.cpp -o main
```

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 78.6% Complete (11/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 3.1% Complete (11/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.11 — Configuring your compiler: Warning and error levels**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **339 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.12 — Configuring your compiler: Choosing a language standard](0_12_configuring_your_compiler_choosing_a_language_standard.md)
