# 8.1 — Control flow introduction

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.1 — Control flow introduction
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.2%** (Lesson 1 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **29.7%** (Lesson 104 of 350 | **246** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.x — Chapter 7 summary and quiz](../Chapter_07_Scope_Duration_and_Linkage/7_x_chapter_7_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.2 — If statements and blocks](8_2_if_statements_and_blocks.md)

---

Source: [LearnCPP 8.1](https://www.learncpp.com/cpp-tutorial/control-flow-introduction/)

---

## Key Points

- **Execution Path (Path)**: The specific sequence of statements the CPU executes when a program runs.
- **Straight-Line Program**: A program that takes the exact same execution path every time it runs.
- **Control Flow Statements (Flow Control Statements)**: Statements that allow the programmer to change the normal sequential path of execution.
- **Branching**: When a control flow statement causes execution to jump to a non-sequential statement.
- **6 Categories of Flow Control Statements in C++**:
  | Category | Meaning | C++ Keywords / Functions |
  | :--- | :--- | :--- |
  | **Conditional statements** | Execute code only if a condition is met | `if`, `else`, `switch` |
  | **Jumps** | Start executing statements at another location | `goto`, `break`, `continue` |
  | **Function calls** | Jump to another location and return back | Function calls, `return` |
  | **Loops** | Repeatedly execute code zero or more times until a condition is met | `while`, `do-while`, `for`, ranged-`for` |
  | **Halts** | Terminate the program immediately | `std::exit()`, `std::abort()` |
  | **Exceptions** | Special flow control structure for error handling | `try`, `throw`, `catch` |

---

## Code Examples

### Example 1: Straight-Line vs. Branching Program
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;

    // Straight-line part above; branching conditional below
    if (x >= 0)
        std::cout << x << " is non-negative.\n";
    else
        std::cout << x << " is negative.\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Execution Path Analysis
What is the difference between a straight-line program and a branching program? Why can't a straight-line program repeatedly ask a user to re-enter invalid input?

<details>
<summary><b>Solution & Explanation</b></summary>

- A **straight-line program** executes the exact same sequence of statements in order every time it runs.
- A **branching program** uses control flow statements (like conditionals or loops) to alter the path of execution based on runtime conditions.
- Because the number of times a user might enter invalid input is unknown at compile time, a straight-line program cannot repeat an input prompt dynamically—it requires a loop or jump branch.
</details>

---

### Exercise 2: Categorizing Control Flow Statements
Match each C++ construct to its flow control category:
1. `switch`
2. `continue`
3. `do-while`
4. `std::exit()`
5. `throw`

<details>
<summary><b>Solution & Explanation</b></summary>

1. `switch` — **Conditional statement**
2. `continue` — **Jump**
3. `do-while` — **Loop**
4. `std::exit()` — **Halt**
5. `throw` — **Exception**
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 6.2% Complete (1/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 29.7% Complete (104/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.1 — Control flow introduction**.
- **Remaining in this chapter:** **15 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **246 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.2 — If statements and blocks](8_2_if_statements_and_blocks.md)
