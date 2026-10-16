# 0.4 — Introduction to C++ development

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.4 — Introduction to C++ development
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 4 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **1.1%** (Lesson 4 of 350 | **346** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.3 — Introduction to C/C++](0_3_introduction_to_c_cplusplus.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.5 — Introduction to the compiler, linker, and libraries](0_5_introduction_to_the_compiler_linker_and_libraries.md)

---

> **Source**: [LearnCPP 0.4 — Introduction to C++ development](https://www.learncpp.com/cpp-tutorial/introduction-to-cpp-development/)

---

## Key Points (Short & Clear)

1. **The Development Process (Steps 1–3)**:
   - **Step 1: Define the problem ("What")**: Clearly state what the program must do.
   - **Step 2: Design a solution ("How")**: Plan *before* coding! Good solutions are **straightforward**, **well-documented**, **modular** (easy to change/reuse parts), and **handle errors gracefully**.
   - **Step 3: Write the program**: Type C++ **source code** into a **code editor** and save it (conventionally as `main.cpp`).
2. **Why Planning Matters**:
   - Studies show only **10–40%** of time is spent writing the initial program.
   - **60–90%** is spent on **maintenance**: **debugging** (fixing bugs/errors), OS updates, enhancements, and refactoring.
   - Jumping straight into code without planning creates fragile, bug-ridden software.
3. **Why Use a Code Editor (Not Notepad)**:
   - **Line numbering**: Lets you jump straight to the line mentioned in compiler errors (e.g., `error on line 64`).
   - **Syntax highlighting**: Colors keywords, strings, and comments so structure is obvious.
   - **Monospace (fixed-width) font**: Every character has equal width for clean alignment, and lookalike characters (`0` vs `O`, `1` vs `l` vs `I`) look clearly different.
4. **Best Practice**:
   - Always name the primary source file of your program **`main.cpp`** (other extensions like `.cc` or `.cxx` exist, but `.cpp` is standard).

---

## Examples in Action

### Example 1: Rushed Code vs. Planned Modular Design (Step 2)

Suppose Step 1 ("What") is: *"Calculate the average of 3 test scores and print it."*

**Rushed, Fragile Approach (Hardcoded, not reusable):**
```cpp
#include <iostream>

int main()
{
    // Everything crammed together with magic numbers
    std::cout << (80 + 90 + 85) / 3 << '\n';
    return 0;
}
```

**Planned, Clear Approach (Readable, documented):**
```cpp
#include <iostream>

int main()
{
    // Clear variables and float division so decimals aren't lost
    double score1 = 80.0;
    double score2 = 90.0;
    double score3 = 85.0;

    double average = (score1 + score2 + score3) / 3.0;
    std::cout << "Average score: " << average << '\n';
    return 0;
}
```

---

### Example 2: Why Monospace Fonts Matter in Code Editors

In a bad non-coding font, these two identifiers look almost identical:
```cpp
#include <iostream>

int main()
{
    int value0 = 10; // Ends with number zero (0)
    int valueO = 20; // Ends with capital letter O

    int level1 = 1;  // Ends with number one (1)
    int levell = 2;  // Ends with lowercase letter L (l)

    std::cout << value0 << ' ' << level1 << '\n';
    return 0;
}
```
*Takeaway*: A programming font distinguishes `0`/`O` and `1`/`l`/`I` so you never waste an hour chasing a lookalike typo.

---

## Exercises

### Exercise 1: What vs. How
Classify each statement as **Step 1 (Define the problem / "What")** or **Step 2 (Design the solution / "How")**:
1. *"I want a program that tracks my daily expenses and shows my monthly total."*
2. *"I will store each expense as a number, keep a running sum variable, and reject negative inputs with an error message."*

---

### Exercise 2: The 4 Traits of a Good Solution
You are designing a calculator program before writing code. What are the **4 characteristics** of a good software solution according to Lesson 0.4?

---

### Exercise 3: Where Does Programmer Time Go?
1. On complex software projects, what percentage of time is spent writing the initial code vs. maintenance?
2. List **three activities** that count as software maintenance.

---

### Exercise 4: Code Editor Features
Explain how each of the 3 code editor features directly helps you when writing or fixing C++ code:
1. **Line numbering**
2. **Syntax highlighting**
3. **Monospace programming font**

---

### Exercise 5: File Naming Best Practice
You are starting a new C++ program to simulate a chess game.
1. According to LearnCPP best practices, what should you name the primary source file?
2. What are two alternative C++ file extensions you might see in other people's codebases besides `.cpp`?

---

## Solutions & Explanations

### Solution 1: What vs. How
1. **Step 1 ("What")** — Defines the goal/problem to solve.
2. **Step 2 ("How")** — Designs the data flow, structure, and error handling before coding.

---

### Solution 2: The 4 Traits of a Good Solution
1. **Straightforward**: Simple and not overly complicated.
2. **Well documented**: Clearly notes assumptions and limitations.
3. **Modular**: Built in independent parts that can be reused or modified without breaking the rest of the program.
4. **Robust / Graceful error handling**: Recovers cleanly or gives helpful error messages when unexpected input occurs.

---

### Solution 3: Where Does Programmer Time Go?
1. **10–40%** writing initial code; **60–90%** on maintenance.
2. **Maintenance activities**:
   - **Debugging** (finding and fixing bugs).
   - **Environment updates** (updating for new OS or hardware versions).
   - **Enhancements** (adding new features or usability improvements).
   - **Internal improvements** (refactoring for reliability and maintainability).

---

### Solution 4: Code Editor Features
1. **Line numbering**: Lets you immediately locate the exact line reported by a compiler error (e.g., `main.cpp:42`).
2. **Syntax highlighting**: Visually separates keywords, strings, comments, and identifiers so typos (like an unclosed quote `"`) jump out immediately.
3. **Monospace font**: Aligns code columns cleanly and prevents confusing `0` with `O` or `1` with `l`/`I`.

---

### Solution 5: File Naming Best Practice
1. **`main.cpp`** — Makes it immediately obvious which file is the primary entry point of the program.
2. **`.cc`** and **`.cxx`** (both are valid C++ source extensions used in some projects).

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 28.6% Complete (4/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 1.1% Complete (4/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.4 — Introduction to C++ development**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **346 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.5 — Introduction to the compiler, linker, and libraries](0_5_introduction_to_the_compiler_linker_and_libraries.md)
