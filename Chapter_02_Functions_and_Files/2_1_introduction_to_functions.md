# 2.1 — Introduction to functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.1 — Introduction to functions
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **7.1%** (Lesson 1 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **7.7%** (Lesson 27 of 350 | **323** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises](../Chapter_01_Cpp_Basics/1_x_chapter_1_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.2 — Function return values (value-returning functions)](2_2_function_return_values.md)

---

Source: [LearnCPP 2.1](https://www.learncpp.com/cpp-tutorial/introduction-to-functions/)

---

## Key Points

- **Function**: A reusable sequence of statements designed to do a particular job.
- **Function Call**: An expression that tells the CPU to interrupt the current function and execute another function.
  - **Caller**: The function initiating the call.
  - **Callee**: The function being called.
- **Execution Flow**:
  1. The caller pauses at the function call.
  2. The callee executes from top to bottom.
  3. When the callee ends, execution returns to the caller right after the point of the call.
- **Syntax of a User-Defined Function**:
  ```cpp
  returnType functionName() // Function header (tells compiler about the function)
  {
      // Function body (statements telling the function what to do)
  }
  ```
- **Calling a Function**: Append `()` to the function name: `functionName();` (don't forget the parentheses!).
- **Key Rules**:
  - Functions can be called **multiple times**.
  - Functions can call **other functions** (not just `main()`).
  - **Nested functions are NOT supported in C++**: You cannot define a function *inside* the body of another function.
- **Metasyntactic Variables**: Placeholder names like `foo`, `bar`, `baz` are used in examples when the specific name doesn't matter.

---

## Code Examples

### Example 1: Defining and calling a function multiple times
```cpp
#include <iostream>

// Definition of user-defined function doPrint()
void doPrint() // Function header
{
    std::cout << "In doPrint()\n"; // Function body
}

int main()
{
    std::cout << "Starting main()\n";
    doPrint(); // Interrupt main() by calling doPrint() (1st time)
    doPrint(); // Call doPrint() a 2nd time
    std::cout << "Ending main()\n";

    return 0;
}
```
**Output:**
```text
Starting main()
In doPrint()
In doPrint()
Ending main()
```

### Example 2: Functions calling other functions
```cpp
#include <iostream>

void doB()
{
    std::cout << "In doB()\n";
}

void doA()
{
    std::cout << "Starting doA()\n";
    doB(); // doA() is the caller; doB() is the callee
    std::cout << "Ending doA()\n";
}

int main()
{
    std::cout << "Starting main()\n";
    doA();
    std::cout << "Ending main()\n";
    return 0;
}
```
**Output:**
```text
Starting main()
Starting doA()
In doB()
Ending doA()
Ending main()
```

### Example 3: Invalid Nested Function (Compile Error)
```cpp
#include <iostream>

int main()
{
    // COMPILE ERROR: Functions cannot be defined inside other functions!
    void foo()
    {
        std::cout << "foo!\n";
    }

    foo();
    return 0;
}
```

---

## Exercises

### Exercise 1: Trace the Execution
What does the following program print? Trace it line by line.
```cpp
#include <iostream>

void stepTwo()
{
    std::cout << "Step 2\n";
}

void stepOne()
{
    std::cout << "Step 1A\n";
    stepTwo();
    std::cout << "Step 1B\n";
}

int main()
{
    std::cout << "Start\n";
    stepOne();
    stepTwo();
    std::cout << "End\n";
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
Start
Step 1A
Step 2
Step 1B
Step 2
End
```

**Explanation:**
1. `main()` prints `"Start\n"`.
2. `main()` calls `stepOne()`, which prints `"Step 1A\n"`, calls `stepTwo()` (printing `"Step 2\n"`), and then prints `"Step 1B\n"`.
3. Control returns to `main()`, which directly calls `stepTwo()` (printing `"Step 2\n"`).
4. `main()` prints `"End\n"` and terminates.
</details>

---

### Exercise 2: Fix the Broken Program
Find and fix the two errors in the program below:
```cpp
#include <iostream>

int main()
{
    void greet()
    {
        std::cout << "Hello from greet()!\n";
    }

    greet;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Fix 1: Move greet() outside of main() (no nested functions allowed)
void greet()
{
    std::cout << "Hello from greet()!\n";
}

int main()
{
    greet(); // Fix 2: Include parentheses () to actually call the function
    return 0;
}
```

**Explanation:**
1. C++ does not allow nested function definitions (`greet()` must be defined outside `main()`).
2. Writing `greet;` without `()` does not call the function; you must write `greet();`.
</details>

---

### Exercise 3: Write a Multi-Function Banner Program
Write a program with two helper functions:
- `printLine()`: prints `"================\n"`
- `printHeader()`: calls `printLine()`, prints `"  SYSTEM READY  \n"`, and calls `printLine()` again.
Call `printHeader()` from `main()`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void printLine()
{
    std::cout << "================\n";
}

void printHeader()
{
    printLine();
    std::cout << "  SYSTEM READY  \n";
    printLine();
}

int main()
{
    printHeader();
    return 0;
}
```

**Explanation:**
`printLine()` is defined before `printHeader()` so `printHeader()` knows it exists and can call it twice. `main()` only needs a single call to `printHeader()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 7.1% Complete (1/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 7.7% Complete (27/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.1 — Introduction to functions**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **323 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.2 — Function return values (value-returning functions)](2_2_function_return_values.md)
