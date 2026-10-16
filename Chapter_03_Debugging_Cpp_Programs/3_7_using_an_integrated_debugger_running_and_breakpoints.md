# 3.7 — Using an integrated debugger: Running and breakpoints

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.7 — Using an integrated debugger: Running and breakpoints
> - **Chapter Progress:** `[█████████████░░░░░░░]` **63.6%** (Lesson 7 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **13.4%** (Lesson 47 of 350 | **303** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.6 — Using an integrated debugger: Stepping](3_6_using_an_integrated_debugger_stepping.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.8 — Using an integrated debugger: Watching variables](3_8_using_an_integrated_debugger_watching_variables.md)

---

Source: [LearnCPP 3.7](https://www.learncpp.com/cpp-tutorial/using-an-integrated-debugger-running-and-breakpoints/)

---

## Key Points

- **Navigating Large Programs**: Stepping line-by-line from the top of `main()` is too slow when a bug happens thousands of lines later. Use **Run to Cursor**, **Breakpoints**, and **Continue** to jump straight to the action!
- **Key Navigation Commands**:

| Command | What It Does | VS / VS Code Shortcut | Code::Blocks Shortcut | `gdb` Command |
| :--- | :--- | :--- | :--- | :--- |
| **Run to Cursor** | Runs the program until it reaches the line where your text cursor is placed, then pauses. (One-time target). | `Ctrl+F10` (Right-click -> Run to Cursor) | `F4` | `until <line>` |
| **Start** | Starts debugging from the beginning of the program until termination or a breakpoint is hit. | `F5` | `F8` | `run` (`r`) |
| **Continue** | Resumes normal execution from a paused state until termination or the next breakpoint is hit. | `F5` | `F8` | `continue` (`c`) |
| **Toggle Breakpoint** | Places/removes a persistent red marker on a line. The debugger pauses **every time** execution reaches that line. | `F9` (or click left of line number) | `F5` | `break <line>` (`b`) |
| **Set Next Statement** *(Jumping)* | Moves the execution marker directly to another statement within the **same function** (skipping lines forward or re-running lines backward). | `Ctrl+Shift+F10` (`Jump to cursor`) | Right-click -> Set next statement | `jump <line>` |

- **Breakpoint vs. Run to Cursor**:
  - **Run to Cursor** is temporary (stops once).
  - **Breakpoint** persists until removed and pauses **every single time** that line is reached.
- **Step Back vs. Jumping Backwards (`Set Next Statement`)**:
  - **Step Back** rewinds both the execution point AND variable values (true undo).
  - **Set Next Statement** ONLY moves the execution point — variables keep whatever values they already had! Never jump into a different function (causes undefined behavior/crashes).

---

## Code Examples

### Example 1: Breakpoints vs. Run to Cursor, and Jumping (`Set Next Statement`)
```cpp
#include <iostream>

void printValue(int value)
{
    std::cout << value << '\n'; // Line 5: Put a BREAKPOINT here!
}

int main()
{
    printValue(5); // Line 10
    printValue(6); // Line 11
    printValue(7); // Line 12

    return 0;
}
```
- **Scenario A (Breakpoint on Line 5)**:
  - Press `Start` (`F5`) -> pauses at Line 5 (`value = 5`).
  - Press `Continue` (`F5`) -> pauses at Line 5 a 2nd time (`value = 6`).
  - Press `Continue` (`F5`) -> pauses at Line 5 a 3rd time (`value = 7`).
- **Scenario B (Skipping Line 11 with `Set Next Statement`)**:
  - Pause at Line 11 (`printValue(6);`), right-click Line 12 (`printValue(7);`) and select **Set Next Statement**, then press `Continue`.
  - Output is `5` and `7` (`printValue(6)` was skipped without commenting out code!).

---

## Exercises

### Exercise 1: How Many Times Does It Pause?
Given the code in Example 1 above:
1. If you use **Run to Cursor** on Line 5 from the start of the program, and then press **Continue** once, how many times total does the debugger pause on Line 5?
2. If you place a **Breakpoint** on Line 5 and press **Start**, how many times total will the debugger pause on Line 5 before the program exits (assuming you press **Continue** each time)?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **1 time**: `Run to Cursor` only pauses when reaching the cursor the first time. Pressing `Continue` runs the rest of the program to completion.
2. **3 times**: `printValue` is called 3 times (`printValue(5)`, `printValue(6)`, `printValue(7)`), and a breakpoint pauses execution every time that line is reached.
</details>

---

### Exercise 2: Predict the Output After `Set Next Statement`
Consider the following program:
```cpp
1: #include <iostream>
2:
3: int main()
4: {
5:     int x{ 10 };
6:     x = x + 5;
7:     std::cout << x << '\n';
8:     return 0;
9: }
```
Suppose you run to cursor at **Line 7** (so Line 6 `x = x + 5;` has already executed and `x` is `15`).
Now you use **Set Next Statement** to jump backwards to **Line 6**, and then press **Continue**. What does the program print on Line 7, and why?

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
20
```

**Explanation:**
`Set Next Statement` moves the execution point back to Line 6 (`x = x + 5;`), **without** resetting `x`'s value back to `10`. Since `x` was already `15`, executing Line 6 a second time computes `15 + 5 = 20`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 63.6% Complete (7/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 13.4% Complete (47/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.7 — Using an integrated debugger: Running and breakpoints**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **303 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.8 — Using an integrated debugger: Watching variables](3_8_using_an_integrated_debugger_watching_variables.md)
