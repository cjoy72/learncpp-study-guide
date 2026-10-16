# 3.6 — Using an integrated debugger: Stepping

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.6 — Using an integrated debugger: Stepping
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **54.5%** (Lesson 6 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **13.1%** (Lesson 46 of 350 | **304** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.5 — More debugging tactics](3_5_more_debugging_tactics.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.7 — Using an integrated debugger: Running and breakpoints](3_7_using_an_integrated_debugger_running_and_breakpoints.md)

---

Source: [LearnCPP 3.6](https://www.learncpp.com/cpp-tutorial/using-an-integrated-debugger-stepping/)

---

## Key Points

- **Program State**: Everything tracked while a program runs: variable values, active function calls, and the current execution point.
- **Debugger**: A tool that lets you **control program execution** and **inspect/modify program state** without altering your source code.
  - **Command-line debuggers**: `gdb`, `lldb`.
  - **Integrated debuggers**: Built directly into your IDE (VS Code, Visual Studio, CLion, Code::Blocks).
- **Prerequisite**: Always compile in **Debug build configuration** (`-g -O0` in `g++`/`clang++`), NOT Release mode! Release optimizations reorder or eliminate code and break stepping.
- **Stepping**: Executing your program statement-by-statement while paused in the debugger. The **execution marker** (yellow arrow) points to the **next statement that will execute**.
- **The 4 Stepping Commands**:

| Command | What It Does | VS / VS Code Shortcut | Code::Blocks Shortcut | `gdb` Command |
| :--- | :--- | :--- | :--- | :--- |
| **Step Into** | Executes the next statement. **If it calls a function, jumps INSIDE that function** and pauses at its top. | `F11` | `Shift+F7` | `step` (`s`) |
| **Step Over** | Executes the next statement. **If it calls a function, runs the ENTIRE function** at full speed and pauses on the line after the call. | `F10` | `F7` (Next line) | `next` (`n`) |
| **Step Out** | Executes all **remaining lines in the current function** and pauses right after returning to the caller. | `Shift+F11` | `Ctrl+F7` | `finish` (`fin`) |
| **Step Back** | *(Advanced/Rare)* Rewinds execution and state by one step (supported by `rr`, VS Enterprise). | — | — | `reverse-next` |

- **Tip (`std::cout` buffering while stepping)**: If `std::cout` output doesn't appear immediately when stepping, add `std::cout << std::unitbuf;` at the top of `main()` during debugging.

---

## Code Examples

### Example 1: Stepping Through `main()` and `printValue()`
```cpp
#include <iostream>

void printValue(int value)
{ // Line 4
    std::cout << value << '\n'; // Line 5
} // Line 6

int main()
{ // Line 9
    printValue(5); // Line 10
    return 0;      // Line 11
} // Line 12
```
- **Using `Step Into` (`F11`) from Line 10**:
  - Jumps **into** `printValue` -> Line 4 -> Line 5 (prints `5`) -> Line 6 -> returns to Line 10 -> Line 11.
- **Using `Step Over` (`F10`) at Line 10**:
  - Executes `printValue(5)` completely without entering it -> prints `5` -> pauses directly at Line 11!
- **Using `Step Out` (`Shift+F11`) while paused on Line 5 inside `printValue`**:
  - Finishes `printValue` and pauses back in `main()` at Line 10.

---

## Exercises

### Exercise 1: Choose the Right Stepping Command
Suppose your debugger's execution marker is paused on the highlighted line in each scenario below. Which command (`Step Into`, `Step Over`, or `Step Out`) should you use?
1. You are paused on `int x{ calculateTax(income) };`. You suspect `calculateTax` has a bug and want to trace inside it line by line.
2. You are paused on `printBanner();`. You already know `printBanner()` works fine and want to move to the next line in `main()` without going inside `printBanner()`.
3. You accidentally pressed `Step Into` on `std::cout << x;` and landed inside a complex Standard Library header file (`ostream`). You want to return immediately to your own function.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`Step Into` (`F11` / `gdb step`)**: Enters `calculateTax()` and pauses at its first line.
2. **`Step Over` (`F10` / `gdb next`)**: Runs `printBanner()` in one go and pauses on the following statement in `main()`.
3. **`Step Out` (`Shift+F11` / `gdb finish`)**: Completes the remaining statements of `operator<<` and returns control to your function.
</details>

---

### Exercise 2: Trace the Execution Marker
Given the program below:
```cpp
1: #include <iostream>
2:
3: int doubleIt(int n)
4: {
5:     return n * 2;
6: }
7:
8: int main()
9: {
10:    int a{ doubleIt(3) };
11:    int b{ doubleIt(4) };
12:    return 0;
13: }
```
Suppose the execution marker is currently at **Line 10**. You press:
1. **Step Over** once -> Which line is the execution marker on now?
2. **Step Into** once -> Where does the execution marker go?

<details>
<summary><b>Solution & Explanation</b></summary>

1. After **Step Over** on Line 10, `doubleIt(3)` executes completely and the marker moves to **Line 11** (`int b{ doubleIt(4) };`).
2. Pressing **Step Into** on Line 11 jumps inside `doubleIt` (Line 4/5) with `n = 4`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 54.5% Complete (6/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 13.1% Complete (46/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.6 — Using an integrated debugger: Stepping**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **304 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.7 — Using an integrated debugger: Running and breakpoints](3_7_using_an_integrated_debugger_running_and_breakpoints.md)
