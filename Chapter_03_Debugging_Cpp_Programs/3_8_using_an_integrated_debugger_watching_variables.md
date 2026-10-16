# 3.8 — Using an integrated debugger: Watching variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.8 — Using an integrated debugger: Watching variables
> - **Chapter Progress:** `[███████████████░░░░░]` **72.7%** (Lesson 8 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **13.7%** (Lesson 48 of 350 | **302** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.7 — Using an integrated debugger: Running and breakpoints](3_7_using_an_integrated_debugger_running_and_breakpoints.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.9 — Using an integrated debugger: The call stack](3_9_using_an_integrated_debugger_the_call_stack.md)

---

Source: [LearnCPP 3.8](https://www.learncpp.com/cpp-tutorial/using-an-integrated-debugger-watching-variables/)

---

## Key Points

- **Watching a Variable**: Inspecting a variable's value while paused in debug mode — without adding any `std::cerr` statements to your code!
- **4 Ways to Inspect Variables in a Debugger**:
  1. **Mouse Hover / QuickWatch**: Hover your mouse cursor over any variable in scope to see its current value in a tooltip.
  2. **Locals Window**: Automatically displays **all local variables and parameters** currently in scope (`Debug > Windows > Locals` in VS; `VARIABLES > Locals` in VS Code; `info locals` in `gdb`).
  3. **Watch Window**: A custom list where you type variable names or **expressions** (like `x + 2` or `width * height`) to track continuously as you step through the program (`print expr` or `display expr` in `gdb`).
     - Out-of-scope variables stay in the Watch window (grayed out / "unavailable") and automatically reappear when their function is entered again.
  4. **Data Breakpoints ("Break When Value Changes")**: A breakpoint attached to a watched variable rather than a line of code — pauses execution the instant that variable's value is modified (`watch var` in `gdb`).

---

## Code Examples

### Example 1: Tracking a Variable in the Watch Window
```cpp
#include <iostream>

int main()
{
    int x{ 1 };             // Line 5
    std::cout << x << ' ';  // Line 6 (At Line 6: Watch shows x = 1)

    x = x + 2;              // Line 8
    std::cout << x << ' ';  // Line 9 (At Line 9: Watch shows x = 3)

    x = x + 3;              // Line 11
    std::cout << x << ' ';  // Line 12 (At Line 12: Watch shows x = 6, and expression x + 2 = 8)

    return 0;
}
```
> **Note**: When paused on Line 5 (`int x{ 1 };`), Line 5 has **not executed yet**, so `x` will contain uninitialized garbage until you step *past* Line 5 to Line 6!

---

## Exercises

### Exercise 1: What Does the Watch Window Show?
Trace the value of `total` and the watched expression `total * 2` in the Watch window when the execution marker is paused **at the start of** each requested line (before that line executes):
```cpp
1: int main()
2: {
3:     int total{ 5 };
4:     total = total + 10;
5:     total = total - 3;
6:     return 0;
7: }
```
1. Paused at **Line 4**: `total` = ?, `total * 2` = ?
2. Paused at **Line 5**: `total` = ?, `total * 2` = ?
3. Paused at **Line 6**: `total` = ?, `total * 2` = ?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Paused at Line 4** (Line 3 has executed, Line 4 has not): `total = 5`, `total * 2 = 10`.
2. **Paused at Line 5** (Line 4 has executed): `total = 15`, `total * 2 = 30`.
3. **Paused at Line 6** (Line 5 has executed): `total = 12`, `total * 2 = 24`.
</details>

---

### Exercise 2: When to Use a Data Breakpoint ("Break When Value Changes")
Suppose you have a 2,000-line program where a variable `playerHealth` mysteriously becomes `-999` somewhere during execution, and you have no idea which line modifies it. What is the fastest debugger feature to catch the exact line modifying `playerHealth`?

<details>
<summary><b>Solution & Explanation</b></summary>

Add `playerHealth` to the **Watch Window**, right-click it, and enable **"Break when value changes"** (or use `watch playerHealth` in `gdb`). Then run the program (`Continue`). The debugger will automatically pause on the exact statement that modifies `playerHealth`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 72.7% Complete (8/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 13.7% Complete (48/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.8 — Using an integrated debugger: Watching variables**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **302 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.9 — Using an integrated debugger: The call stack](3_9_using_an_integrated_debugger_the_call_stack.md)
