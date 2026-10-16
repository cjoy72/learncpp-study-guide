# 2.x — Chapter 2 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.x — Chapter 2 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 14 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.4%** (Lesson 40 of 350 | **310** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.13 — How to design your first programs](2_13_how_to_design_your_first_programs.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.1 — Syntax and semantic errors](../Chapter_03_Debugging_Cpp_Programs/3_1_syntax_and_semantic_errors.md)

---

Source: [LearnCPP 2.x](https://www.learncpp.com/cpp-tutorial/chapter-2-summary-and-quiz/)

---

## Chapter 2 Quick Reference Summary

| Concept | Key Takeaway |
| :--- | :--- |
| **Function** | Reusable sequence of statements (`returnType name(params) { body }`). Cannot be nested inside other functions. |
| **Caller vs. Callee** | **Caller** initiates the function call; **callee** is the function being executed. |
| **Value-Returning Function** | Returns a single value via `return expr;` (return by value). Forgetting `return` in a non-`void` function (except `main`) causes **Undefined Behavior**. |
| **`main()` Status Codes** | Returns `int`: `0` / `EXIT_SUCCESS` for success, `EXIT_FAILURE` for failure (`<cstdlib>`). Cannot call `main()` explicitly. |
| **`void` Function** | Returns no value. Omit redundant `return;` at the end. Cannot be used where a value is required (`std::cout << voidFunc()` is an error). |
| **Parameters vs. Arguments** | **Parameters** are variables in the function header; **arguments** are values passed by the caller (`pass by value` copies arguments into parameters). |
| **Local Scope & Lifetime** | Local variables have **block scope** (compile-time visibility `{}`) and **automatic lifetime** (created at definition, destroyed at `}`). |
| **Forward Declaration** | Function prototype (`int add(int x, int y);`) that declares a function before its definition. |
| **Declaration vs. Definition** | **Declaration** introduces existence/type; **definition** implements/instantiates. All definitions are declarations. |
| **One Definition Rule (ODR)** | Only **one definition** allowed per scope/program, though multiple pure declarations are allowed. |
| **Multiple Files** | Compiler compiles each `.cpp` file independently. Never `#include` a `.cpp` file! |
| **Namespaces & `std::`** | Prevent naming collisions. Avoid `using namespace std;`; always prefix with `std::`. |
| **Preprocessor** | Runs before compilation on each translation unit (`#include`, `#define`, `#ifdef`, `#ifndef`, `#if 0`, `#endif`). |
| **Header Files (`.h`)** | Propagate declarations across `.cpp` files. Put **only declarations** in headers. `.cpp` files should `#include` their paired `.h` first. |
| **Header Guards** | `#ifndef NAME_H` / `#define NAME_H` / `#endif` prevents a header from being included more than once inside the **same** `.cpp` file. |

---

## Official LearnCPP Chapter 2 Quiz (3-Part Progression)

### Quiz Question 1: Single-File Program (`main.cpp`)
Write a single-file program (`main.cpp`) that reads two separate integers from the user, adds them together, and then outputs the answer. The program should use three functions:
- A function named `readNumber` should be used to get (and return) a single integer from the user.
- A function named `writeAnswer` should be used to output the answer. This function should take a single parameter and have no return value.
- A `main()` function should be used to glue the above functions together.

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

**`main.cpp`:**
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Enter a number to add: ";
    int x{};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The answer is " << x << '\n';
}

int main()
{
    int x{ readNumber() };
    int y{ readNumber() };
    writeAnswer(x + y); // Or pass x + y via a third variable

    return 0;
}
```

**Explanation:**
`readNumber()` takes no parameters and returns an `int` by value. It is called twice in `main()` to initialize `x` and `y`. `writeAnswer(int x)` takes the sum `x + y` and has a `void` return type.
</details>

---

### Quiz Question 2: Multi-File Program (`main.cpp` + `io.cpp`)
Modify the program you wrote in Question 1 so that `readNumber` and `writeAnswer` live in a separate file called `io.cpp`. Use a forward declaration to access them from `main.cpp`.

<details>
<summary><b>Solution & Explanation (Question 2)</b></summary>

**`io.cpp`:**
```cpp
#include <iostream>

int readNumber()
{
    std::cout << "Enter a number to add: ";
    int x{};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The answer is " << x << '\n';
}
```

**`main.cpp`:**
```cpp
// Forward declarations for functions defined in io.cpp:
int readNumber();
void writeAnswer(int x);

int main()
{
    int x{ readNumber() };
    int y{ readNumber() };
    writeAnswer(x + y);

    return 0;
}
```

**Compile Command:**
```bash
g++ main.cpp io.cpp -o quiz2 && ./quiz2
```

**Explanation:**
`io.cpp` needs `#include <iostream>` because it uses `std::cout` and `std::cin`. `main.cpp` doesn't directly use `std::cout`, so it only needs the forward declarations `int readNumber();` and `void writeAnswer(int x);`.
</details>

---

### Quiz Question 3: Multi-File Program with Header File (`main.cpp` + `io.cpp` + `io.h`)
Modify the program you wrote in Question 2 so that it uses a header file named `io.h` to access the functions instead of putting forward declarations directly in your `.cpp` files. Make sure your header file uses header guards!

<details>
<summary><b>Solution & Explanation (Question 3)</b></summary>

**`io.h`:**
```cpp
#ifndef IO_H
#define IO_H

int readNumber();
void writeAnswer(int x);

#endif
```

**`io.cpp`:**
```cpp
#include "io.h" // Always include the paired header first!
#include <iostream>

int readNumber()
{
    std::cout << "Enter a number to add: ";
    int x{};
    std::cin >> x;
    return x;
}

void writeAnswer(int x)
{
    std::cout << "The answer is " << x << '\n';
}
```

**`main.cpp`:**
```cpp
#include "io.h"

int main()
{
    int x{ readNumber() };
    int y{ readNumber() };
    writeAnswer(x + y);

    return 0;
}
```

**Explanation:**
- `io.h` wraps the two function prototypes in `#ifndef IO_H` / `#define IO_H` / `#endif` header guards.
- Both `io.cpp` and `main.cpp` `#include "io.h"` using double quotes `""`.
- Including `"io.h"` in `io.cpp` allows the compiler to verify that the function definitions match their prototypes.
</details>

---

## Extra Comprehensive Chapter 2 Exercises

### Exercise 4: Spot All 5 Bugs Across Files
Find all 5 bugs in this multi-file project and explain how to fix them:

**`calc.h`:**
```cpp
// Bug 1: Something is missing at the top and bottom of this header
int multiply(int a, int b) // Bug 2: Why shouldn't the body be here?
{
    return a * b;
}
```

**`main.cpp`:**
```cpp
#include <calc.h> // Bug 3: Wrong brackets for project header
#include <iostream>

int getBonus()
{
    int bonus{ 10 };
    // Bug 4: Missing something critical!
}

int main()
{
    void helper() // Bug 5: Illegal C++ construct!
    {
        std::cout << "Helping!\n";
    }

    std::cout << multiply(3, 4) + getBonus() << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Exercise 4)</b></summary>

1. **Bug 1 (Missing Header Guards in `calc.h`)**: Wrap `calc.h` in `#ifndef CALC_H`, `#define CALC_H`, and `#endif`.
2. **Bug 2 (Function Definition in Header)**: Putting `int multiply(int a, int b) { ... }` in `calc.h` will violate the One Definition Rule (ODR) if `calc.h` is included in more than one `.cpp` file. Put only `int multiply(int a, int b);` in `calc.h` and move the body into `calc.cpp`.
3. **Bug 3 (`#include <calc.h>`)**: Use double quotes `#include "calc.h"` for user-created headers in the current project directory.
4. **Bug 4 (`getBonus()` Missing `return` Statement)**: Falling off the end of a non-`void` function causes **Undefined Behavior (UB)**. Add `return bonus;`.
5. **Bug 5 (Nested Function `helper()` inside `main()`)**: C++ does not allow nested functions. Move `void helper()` outside and above `main()`.
</details>

---

### Exercise 5: Trace Local Scope, Pass-by-Value, and Preprocessor
What is the exact output of the following program?
```cpp
#include <iostream>

#define MULTIPLIER 3

int transform(int x)
{
    x = x * MULTIPLIER;
    return x + 1;
}

int main()
{
    int x{ 4 };
    int y{ transform(x) };

#if 0
    x = 100;
#endif

    std::cout << "x = " << x << ", y = " << y << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Exercise 5)</b></summary>

**Output:**
```text
x = 4, y = 13
```

**Explanation:**
1. The preprocessor replaces `MULTIPLIER` with `3` and strips out `x = 100;` inside `#if 0 ... #endif`.
2. In `main()`, `x` is initialized to `4`.
3. `transform(x)` receives a copy of `4` in its own local parameter `x`, sets its local `x = 4 * 3 = 12`, and returns `12 + 1 = 13`.
4. `main()`'s `x` is still `4`, and `y` is initialized to `13`.
</details>

---

### Exercise 6: Build a Multi-File Temperature Converter (Integer Math)
Design and write a 3-file program (`temp.h`, `temp.cpp`, `main.cpp`) that:
1. Reads a temperature in Celsius (integer) from the user via `int readCelsius()`.
2. Converts it to Fahrenheit using `int celsiusToFahrenheit(int celsius)` with the integer formula `(celsius * 9 / 5) + 32`.
3. Prints the result using `void printFahrenheit(int celsius, int fahrenheit)`.

<details>
<summary><b>Solution & Explanation (Exercise 6)</b></summary>

**`temp.h`:**
```cpp
#ifndef TEMP_H
#define TEMP_H

int readCelsius();
int celsiusToFahrenheit(int celsius);
void printFahrenheit(int celsius, int fahrenheit);

#endif
```

**`temp.cpp`:**
```cpp
#include "temp.h"
#include <iostream>

int readCelsius()
{
    std::cout << "Enter temperature in Celsius: ";
    int c{};
    std::cin >> c;
    return c;
}

int celsiusToFahrenheit(int celsius)
{
    return (celsius * 9 / 5) + 32;
}

void printFahrenheit(int celsius, int fahrenheit)
{
    std::cout << celsius << " C is approximately " << fahrenheit << " F\n";
}
```

**`main.cpp`:**
```cpp
#include "temp.h"

int main()
{
    int c{ readCelsius() };
    int f{ celsiusToFahrenheit(c) };
    printFahrenheit(c, f);

    return 0;
}
```

**Explanation:**
This follows all Chapter 2 best practices:
- Single-responsibility functions separating input (`readCelsius`), calculation (`celsiusToFahrenheit`), and output (`printFahrenheit`).
- Header guards in `temp.h` with pure declarations only.
- Paired header `#include "temp.h"` included first in `temp.cpp`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (14/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 11.4% Complete (40/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.x — Chapter 2 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **310 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [3.1 — Syntax and semantic errors](../Chapter_03_Debugging_Cpp_Programs/3_1_syntax_and_semantic_errors.md)
