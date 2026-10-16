# 1.1 — Statements and the structure of a program

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.1 — Statements and the structure of a program
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.3%** (Lesson 1 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **4.3%** (Lesson 15 of 350 | **335** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [Chapter 0 — Comprehensive Exercises & Final Review](../Chapter_00_Introduction/0_x_chapter_0_comprehensive_exercises.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.2 — Comments](1_2_comments.md)

---

> **Source**: [LearnCPP 1.1 — Statements and the structure of a program](https://www.learncpp.com/cpp-tutorial/statements-and-the-structure-of-a-program/)

---

## Key Points (Short & Clear)

1. **Statements**:
   - A **statement** is an instruction that causes the program to *perform an action*.
   - Smallest independent unit of computation in C++ (like sentences in English).
   - Most statements end with a **semicolon (`;`)**.
2. **Functions & `main()`**:
   - A **function** is a collection of statements that execute **sequentially** (top to bottom).
   - **Rule**: Every C++ program **must** have a function named **`main`** (all lowercase). Execution starts at the first statement inside `main()`.
   - **Identifier**: The name of a function, variable, or type (e.g., `main`).
3. **Characters & Text**:
   - **Character**: A single written symbol (`a`, `2`, `$`, `=`).
   - **Text (String)**: A sequence of characters (`Hello world!`). C++ source files are written in **plain text**.
4. **Anatomy of `Hello world!`**:
   - `#include <iostream>`: **Preprocessor directive** that loads the `iostream` standard library header (needed for `std::cout`). Does *not* end with `;`.
   - `int main()`: Defines function `main`, which returns an integer (`int`).
   - `{ ... }`: Curly braces define the **function body**.
   - `std::cout << "Hello world!";`: Statement that sends text to the console.
   - `return 0;`: Return statement sending `0` back to the OS (`0` = *"everything ran okay"*).
5. **Syntax & Syntax Errors**:
   - **Syntax**: Grammar rules of C++.
   - **Syntax error**: Violating C++ grammar rules; halts compilation.
   - **Key Insight**: If a compiler reports a syntax error on line $N$ and line $N$ looks fine, **check line $N - 1$** (like a missing `;` on the previous line).

---

## Examples in Action

### Example 1: Line-by-Line Breakdown of a C++ Program

```cpp
#include <iostream>              // Line 1: Preprocessor directive (loads std::cout)
                                 // Line 2: Blank line (ignored by compiler, aids readability)
int main()                       // Line 3: Defines entry-point function 'main'
{                                // Line 4: Begins main's function body
    std::cout << "Hello world!"; // Line 5: Statement #1 (prints text)
    return 0;                    // Line 6: Statement #2 (returns status 0 = success to OS)
}                                // Line 7: Ends main's function body
```

---

### Example 2: Sequential Execution Inside `main()`

Statements inside `main()` always run from top to bottom:

```cpp
#include <iostream>

int main()
{
    std::cout << "First, ";
    std::cout << "Second, ";
    std::cout << "Third!\n";
    return 0;
}
```
**Output:**
```text
First, Second, Third!
```

---

### Example 3: Why Missing Semicolons Often Report on the Next Line

```cpp
#include <iostream>

int main()
{
    std::cout << "Hello world!" // Line 5: Missing ';' here!
    return 0;                   // Line 6: MSVC reports "syntax error: missing ';' before 'return'" on Line 6!
}
```

---

## Exercises

### Exercise 1: Core Definitions (LearnCPP Quiz)
Answer in one short sentence each:
1. What is a **statement**, and what symbol do most statements end with?
2. What is a **function**?
3. What is the **identifier** of the function that every C++ program must have, and what happens when the program runs?
4. What is a **syntax error**?

---

### Exercise 2: Dissect the Program
Look at the program below and identify what happens on each numbered line:
```cpp
#include <iostream>          // (A)
int main()                   // (B)
{                            // (C)
    std::cout << "C++ rocks"; // (D)
    return 0;                // (E)
}                            // (F)
```
1. Which line is a **preprocessor directive**?
2. Which lines mark the start and end of the **function body**?
3. Which line sends a status code back to the **operating system**, and what does `0` mean?

---

### Exercise 3: Spot 4 Syntax Errors
Find all **4 syntax errors** in the following program and write the fixed code:
```cpp
#include <iostream>;

int Main()
{
    std::cout << "Starting program\n"
    return 0;
```

---

### Exercise 4: Predict the Compiler Error Line
Suppose line 10 of your program is missing a semicolon at the end, and line 11 is `return 0;`. When your compiler outputs an error pointing to **line 11**, why shouldn't you panic if line 11 is written perfectly?

---

## Solutions & Explanations

### Solution 1: Core Definitions
1. A **statement** is an instruction that tells the program to perform an action; most end with a **semicolon (`;`)**.
2. A **function** is a collection of statements that execute sequentially from top to bottom.
3. **`main`** (all lowercase); when run, the statements inside `main()` execute in sequential order.
4. A **syntax error** occurs when your code violates the grammar rules of the C++ language.

---

### Solution 2: Dissect the Program
1. **Line (A)** (`#include <iostream>`).
2. **Lines (C) and (F)** (`{` and `}`).
3. **Line (E)** (`return 0;`); returning `0` tells the operating system that the program ran and exited **successfully**.

---

### Solution 3: Spot 4 Syntax Errors
1. `#include <iostream>;` has an extra semicolon at the end (preprocessor directives do not end with `;`).
2. `int Main()` uses a capital `M` instead of lowercase `main`.
3. `std::cout << "Starting program\n"` is missing a semicolon `;`.
4. Missing closing curly brace `}` at the end of `main()`.

**Fixed Code:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Starting program\n";
    return 0;
}
```

---

### Solution 4: Predict the Compiler Error Line
**Explanation:** Because C++ ignores newlines between tokens, the compiler doesn't realize the statement on line 10 forgot its `;` until it bumps into the `return` keyword on line 11. Always check the **preceding line** if the reported line looks valid!

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 8.3% Complete (1/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 4.3% Complete (15/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.1 — Statements and the structure of a program**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **335 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.2 — Comments](1_2_comments.md)
