# 2.10 — Introduction to the preprocessor

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.10 — Introduction to the preprocessor
> - **Chapter Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 10 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.3%** (Lesson 36 of 350 | **314** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.9 — Naming collisions and an introduction to namespaces](2_9_naming_collisions_and_namespaces.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.11 — Header files](2_11_header_files.md)

---

Source: [LearnCPP 2.10](https://www.learncpp.com/cpp-tutorial/introduction-to-the-preprocessor/)

---

## Key Points

- **Preprocessor**: A step that runs **before** actual compilation. It scans each code file from top to bottom, strips out comments, ensures files end in a newline, and processes **preprocessor directives** (lines starting with `#` and ending with a newline, NOT a semicolon `;`).
- **Translation Unit**: The temporary output produced by the preprocessor after modifying a `.cpp` file. The compiler compiles this translation unit.
- **Common Preprocessor Directives**:
  1. **`#include`**: Replaces the `#include` line with the entire contents of the specified file.
  2. **`#define` (Object-like Macros)**:
     - **With substitution text**: `#define IDENTIFIER substitution_text` — replaces future occurrences of `IDENTIFIER` with `substitution_text`. (Avoid in modern C++; better alternatives exist in Chapter 5).
     - **Without substitution text**: `#define IDENTIFIER` — defines a flag used for conditional compilation (such as header guards).
  3. **Conditional Compilation**:
     - `#ifdef IDENTIFIER`: Compiles the enclosed block **if** `IDENTIFIER` has been `#define`d.
     - `#ifndef IDENTIFIER`: Compiles the enclosed block **if** `IDENTIFIER` has **NOT** been `#define`d.
     - `#if 0`: Never compiles the enclosed block (great for temporarily commenting out code that already contains `/* ... */` multi-line comments! Change to `#if 1` to re-enable).
     - `#endif`: Ends an `#ifdef`, `#ifndef`, or `#if` block.
- **Scope of `#define`s**:
  - Preprocessor directives **ignore C++ scopes** (like functions `{}`). A `#define` inside a function stays active for the rest of the file!
  - Directives in one `.cpp` file **do NOT affect other `.cpp` files** (unless `#include`d via a header).
  - Macro replacement does **not** occur inside other preprocessor directives (`#ifdef`) or inside double-quoted strings (`"..."`).

---

## Code Examples

### Example 1: Conditional Compilation with `#ifdef` and `#ifndef`
```cpp
#include <iostream>

#define PRINT_JOE

int main()
{
#ifdef PRINT_JOE
    std::cout << "Joe\n"; // Compiled because PRINT_JOE is defined
#endif

#ifdef PRINT_BOB
    std::cout << "Bob\n"; // Excluded because PRINT_BOB is NOT defined
#endif

#ifndef PRINT_BOB
    std::cout << "Bob was not defined!\n"; // Compiled because PRINT_BOB is NOT defined
#endif

    return 0;
}
```
**Output:**
```text
Joe
Bob was not defined!
```

### Example 2: Using `#if 0` to Disable Code Containing Multi-line Comments
```cpp
#include <iostream>

int main()
{
    std::cout << "Active code\n";

#if 0 // Temporarily disable this block (change 0 to 1 to re-enable)
    /* This block already has a multi-line comment,
       so wrapping it in another /* ... */ would break! */
    std::cout << "Disabled code 1\n";
    std::cout << "Disabled code 2\n";
#endif

    return 0;
}
```

### Example 3: Preprocessor Ignores C++ Function Scope
```cpp
#include <iostream>

void foo()
{
#define MY_NAME "Alex" // Defined inside foo(), but active from this line to the end of the file!
}

int main()
{
    std::cout << "My name is: " << MY_NAME << '\n'; // Prints "My name is: Alex"
    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Output
What does the following program print?
```cpp
#include <iostream>

#define FOO 9

int main()
{
#ifdef FOO
    std::cout << FOO << '\n';
    std::cout << "FOO\n";
#endif

#ifndef BAR
    std::cout << "No BAR\n";
#endif

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
9
FOO
No BAR
```

**Explanation:**
- `FOO` is `#define`d with substitution text `9`.
- Inside `#ifdef FOO`, `std::cout << FOO` has `FOO` replaced with `9`.
- Inside the string literal `"FOO\n"`, the preprocessor does **not** perform macro replacement, so it prints `"FOO"`.
- `BAR` is not defined, so `#ifndef BAR` is true and prints `"No BAR"`.
</details>

---

### Exercise 2: Multi-File Preprocessor Scope
Suppose you have two files:

**`config.cpp`:**
```cpp
#define ENABLE_DEBUG
```
**`main.cpp`:**
```cpp
#include <iostream>

int main()
{
#ifdef ENABLE_DEBUG
    std::cout << "Debug mode ON\n";
#endif
#ifndef ENABLE_DEBUG
    std::cout << "Debug mode OFF\n";
#endif
    return 0;
}
```
If you compile both (`g++ main.cpp config.cpp`), what does the program print and why?

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
Debug mode OFF
```

**Explanation:**
Preprocessor directives are only active within the translation unit (`.cpp` file) in which they are processed. Defining `ENABLE_DEBUG` in `config.cpp` has **zero effect** on `main.cpp`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 71.4% Complete (10/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 10.3% Complete (36/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.10 — Introduction to the preprocessor**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **314 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.11 — Header files](2_11_header_files.md)
