# 3.9 — Using an integrated debugger: The call stack

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.9 — Using an integrated debugger: The call stack
> - **Chapter Progress:** `[████████████████░░░░]` **81.8%** (Lesson 9 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.0%** (Lesson 49 of 350 | **301** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.8 — Using an integrated debugger: Watching variables](3_8_using_an_integrated_debugger_watching_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.10 — Finding issues before they become problems](3_10_finding_issues_before_they_become_problems.md)

---

Source: [LearnCPP 3.9](https://www.learncpp.com/cpp-tutorial/using-an-integrated-debugger-the-call-stack/)

---

## Key Points

- **Call Stack**: A list of all **active functions** that have been called to reach the current point of execution, along with the return line number for each caller.
  - **When a function is called**: It is pushed onto the **top** of the call stack.
  - **When a function returns**: It is popped (removed) from the **top** of the call stack, and execution resumes in the function directly below it.
- **Reading the Call Stack Window** (`Debug > Windows > Call Stack` in VS, `CALL STACK` in VS Code, `backtrace` / `bt` in `gdb`):
  - **Top entry**: The **currently executing function** and its current line number.
  - **Entries below the top**: The chain of caller functions waiting to be returned to (and the next line that will execute in each caller once returned to).
  - **Bottom entry**: `main()` (often above `[External Code]` / OS startup code).
- **Why It's Useful**: If a function `a()` is called from 20 different places and hits a breakpoint or crashes, the **Call Stack** immediately tells you *which* function called `a()`!

---

## Code Examples

### Example 1: Watching the Call Stack Grow and Shrink
```cpp
1:  #include <iostream>
2:
3:  void a()
4:  {
5:      std::cout << "a() called\n"; // Breakpoint 1 here (Line 5)
6:  }
7:
8:  void b()
9:  {
10:     std::cout << "b() called\n"; // Breakpoint 2 here (Line 10)
11:     a();                         // Line 11
12: }
13:
14: int main()
15: {
16:     a(); // Line 16
17:     b(); // Line 17
18:
19:     return 0;
20: }
```

1. **1st stop (Breakpoint at Line 5 via `main` -> `a`)**:
   ```text
   a()    line 5   <-- Currently executing
   main() line 17  <-- Will return here next
   ```
2. **2nd stop (Breakpoint at Line 10 via `main` -> `b`)** *(Note: `a()` returned and was removed from the stack!)*:
   ```text
   b()    line 10  <-- Currently executing
   main() line 19  <-- Will return here next
   ```
3. **3rd stop (Breakpoint at Line 5 via `main` -> `b` -> `a`)**:
   ```text
   a()    line 5   <-- Currently executing
   b()    line 12  <-- Caller of a()
   main() line 19  <-- Caller of b()
   ```

---

## Exercises

### Exercise 1: Write the Call Stack
Given the following program, write the call stack (from **top to bottom**, function names only) when execution is paused at `// HERE` inside `funcC()`:
```cpp
void funcC()
{
    // HERE
}

void funcB()
{
    funcC();
}

void funcA()
{
    funcC();
}

int main()
{
    funcA();
    funcB();
    return 0;
}
```
1. What is the call stack the **first** time `// HERE` is reached?
2. What is the call stack the **second** time `// HERE` is reached?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **First time `// HERE` is reached** (called via `main()` -> `funcA()` -> `funcC()`):
   ```text
   funcC
   funcA
   main
   ```
2. **Second time `// HERE` is reached** (`funcC` and `funcA` have both returned and been removed; now called via `main()` -> `funcB()` -> `funcC()`):
   ```text
   funcC
   funcB
   main
   ```
</details>

---

### Exercise 2: Why Isn't a Returned Function on the Call Stack?
In Exercise 1, when execution is paused at `// HERE` the **second** time (inside `funcC` called from `funcB`), why does `funcA` NOT appear anywhere on the call stack even though `funcA()` already ran earlier?

<details>
<summary><b>Solution & Explanation</b></summary>

The call stack only tracks **currently active** functions that have been called and have **not yet returned**. Once `funcA()` finished executing and returned to `main()`, its stack frame was popped off the call stack.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.8% Complete (9/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 14.0% Complete (49/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.9 — Using an integrated debugger: The call stack**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **301 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.10 — Finding issues before they become problems](3_10_finding_issues_before_they_become_problems.md)
