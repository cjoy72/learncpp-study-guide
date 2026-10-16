# 3.x — Chapter 3 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.x — Chapter 3 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 11 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.6%** (Lesson 51 of 350 | **299** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.10 — Finding issues before they become problems](3_10_finding_issues_before_they_become_problems.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.1 — Introduction to fundamental data types](../Chapter_04_Fundamental_Data_Types/4_1_introduction_to_fundamental_data_types.md)

---

Source: [LearnCPP 3.x](https://www.learncpp.com/cpp-tutorial/chapter-3-summary-and-quiz/)

---

## Chapter 3 Quick Reference Summary

| Term / Tool | Definition & Key Takeaway |
| :--- | :--- |
| **Syntax Error** | Invalid C++ grammar (e.g., missing `;`). Always caught by the compiler. |
| **Semantic Error** | Valid grammar, wrong meaning/logic. Can be caught at compile-time (undeclared identifier) or manifest at runtime (wrong output, crash). |
| **Debugging Process** | 1. Find root cause -> 2. Understand problem -> 3. Determine fix -> 4. Repair -> 5. Retest -> 6. Retest for regressions. |
| **Reproducing the Bug** | The first and most important step in runtime debugging: finding reliable **reproduction steps**. |
| **`std::cerr` vs. `std::cout`** | Use `std::cerr` for temporary debug prints because it is **unbuffered** (prints immediately even right before a crash). |
| **Logging (`Logfile.txt`)** | Records timestamped events to a disk file (using libraries like `plog` or `spdlog`), keeping console output and code clean. |
| **Refactoring** | Restructuring code without changing its behavior. Never mix refactoring and behavioral changes in the same step! |
| **Unit Testing** | Testing small units of code (functions) in isolation with test inputs. |
| **Defensive Programming** | Anticipating and mitigating misuse by users or developers. |
| **Static Analysis Tools** | Tools (`clang-tidy`, `cppcheck`, compiler warnings) that inspect source code for semantic issues *without* running it. |
| **Program State** | Variable values + active function calls + current point of execution. |
| **Step Into / Over / Out** | **Step Into (`F11`)**: enters function calls. **Step Over (`F10`)**: runs function calls without entering. **Step Out (`Shift+F11`)**: finishes current function and returns to caller. |
| **Run to Cursor vs. Breakpoint** | **Run to Cursor**: pauses once at cursor. **Breakpoint (`F9`)**: persistent marker that pauses *every time* that line is hit. |
| **Continue / Start (`F5`)** | Runs the program until termination or the next breakpoint. |
| **Set Next Statement** | Jumps the execution marker forward/backward within the same function without undoing variable changes. |
| **Watch / Locals Window** | Inspects variable values and expressions live in the debugger without modifying code. |
| **Call Stack Window** | Lists all active functions from top (currently executing function) to bottom (`main()`). |

---

## Official LearnCPP Chapter 3 Quiz

### Quiz Question 1: Debug and Fix the Addition Program
The following program is supposed to add two numbers, but doesn't work correctly. Step through it (mentally or with a debugger), watch `x`, identify the two issues, and fix the program:
```cpp
#include <iostream>

int readNumber(int x)
{
    std::cout << "Please enter a number: ";
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The sum is: " << x << '\n';
}

int main()
{
    int x {};
    readNumber(x);
    x = x + readNumber(x);
    writeAnswer(x);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

**What was wrong:**
1. **Major bug (Line `readNumber(x);` in `main()`)**: Because C++ passes arguments by value, `readNumber(x)` only modifies its own parameter `x` and returns the user's input — but the first call `readNumber(x);` **discards the return value**! Thus `main`'s `x` remains `0`.
2. **Minor design bug (`int readNumber(int x)`)**: `readNumber` shouldn't take a parameter `x` from the caller; `x` should be a local variable defined inside `readNumber()`.

**Fixed Program:**
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Please enter a number: ";
    int x{};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The sum is: " << x << '\n';
}

int main()
{
    int x{ readNumber() };
    x = x + readNumber();
    writeAnswer(x);

    return 0;
}
```
</details>

---

### Quiz Question 2: Debug and Fix the Division Program
The following program is supposed to divide two numbers (e.g., inputs `8` and `4`), but crashes or misbehaves. Find the bug and fix it:
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Please enter a number: ";
    int x {};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The quotient is: " << x << '\n';
}

int main()
{
    int x{ };
    int y{ };
    x = readNumber();
    x = readNumber();
    writeAnswer(x/y);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 2)</b></summary>

**What was wrong:**
In `main()`, the second call `x = readNumber();` accidentally assigns the second input to `x` again instead of `y`! That leaves `y` equal to `0`, so `x / y` performs **division by zero** (Undefined Behavior / crash).

**Fixed Program (also initializing `x` and `y` directly):**
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Please enter a number: ";
    int x{};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The quotient is: " << x << '\n';
}

int main()
{
    int x{ readNumber() };
    int y{ readNumber() };
    writeAnswer(x / y);

    return 0;
}
```
</details>

---

### Quiz Question 3: Call Stack Trace
What does the call stack look like in the following program when the point of execution is at `// here` inside `d()`? (List function names from top to bottom).
```cpp
#include <iostream>

void d()
{ // here
}

void c()
{
}

void b()
{
    c();
    d();
}

void a()
{
    b();
}

int main()
{
    a();

    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 3)</b></summary>

**Call Stack (Top to Bottom):**
```text
d
b
a
main
```

**Explanation:**
1. `main()` calls `a()`, which calls `b()`.
2. `b()` calls `c()`, and then `c()` finishes and returns — so `c()` is **removed** from the call stack!
3. Next, `b()` calls `d()`, pushing `d` onto the top of the call stack above `b`, `a`, and `main`.
</details>

---

### Quiz Question 4 (Extra Credit): Why Does `8 + 4` Equal `108`?
The following program is supposed to add two numbers, but when you enter `8` and `4`, it prints `The sum is: 108`! Step through or inspect the types to find out why, and fix it:
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Please enter a number: ";
    char x{};
    std::cin >> x;

    return x;
}

void writeAnswer(int x)
{
    std::cout << "The sum is: " << x << '\n';
}

int main()
{
    int x { readNumber() };
    int y { readNumber() };
    writeAnswer(x + y);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 4)</b></summary>

**What was wrong:**
Inside `readNumber()`, variable `x` was declared with type **`char`** instead of **`int`**!
- When the user enters `'8'`, `char x` stores the ASCII character code for `'8'`, which is **`56`**.
- When the user enters `'4'`, `char x` stores the ASCII character code for `'4'`, which is **`52`**.
- `readNumber()` returns `56` and `52`, and `56 + 52 = 108`!

**Fix:** Change `char x{};` to `int x{};` inside `readNumber()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (11/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 14.6% Complete (51/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.x — Chapter 3 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **299 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [4.1 — Introduction to fundamental data types](../Chapter_04_Fundamental_Data_Types/4_1_introduction_to_fundamental_data_types.md)
