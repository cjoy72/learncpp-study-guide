# 3.1 — Syntax and semantic errors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.1 — Syntax and semantic errors
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.1%** (Lesson 1 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.7%** (Lesson 41 of 350 | **309** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.x — Chapter 2 Summary and Comprehensive Quiz](../Chapter_02_Functions_and_Files/2_x_chapter_2_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.2 — The debugging process](3_2_the_debugging_process.md)

---

Source: [LearnCPP 3.1](https://www.learncpp.com/cpp-tutorial/syntax-and-semantic-errors/)

---

## Key Points

- **Two Main Categories of Software Errors**:
  1. **Syntax Errors**: Statements that violate the grammar rules of the C++ language (missing semicolons, mismatched parentheses/braces, invalid identifiers like `1x`, non-existent operators like `+++`).
     - **Always caught by the compiler** via compilation errors.
  2. **Semantic Errors (Logic Errors)**: Statements that are grammatically valid C++ syntax, but violate language rules or do not do what the programmer intended.
- **Two Types of Semantic Errors**:
  - **Compile-Time Semantic Errors**: Caught by the compiler (e.g., using an undeclared variable, assigning to a literal `5 = x;`, returning a string literal `"hello"` from a function returning `int`).
  - **Runtime Semantic Errors**: Compile cleanly, but fail or misbehave when the program runs:
    - Crashes (e.g., division by zero `a / 0`).
    - Undefined behavior (e.g., reading an uninitialized variable).
    - Wrong output/logic (e.g., writing `x - y` inside an `add(x, y)` function).
    - Unreachable code (e.g., putting statements *after* `return 0;`).

---

## Code Examples

### Example 1: Syntax Errors (Caught by Compiler)
```cpp
#include <iostream>

int main( // Syntax error: missing closing parenthesis ')'
{
    int 1x; // Syntax error: identifier cannot start with a digit
    std::cout << "Hi"; << 1x +++ << '\n'; // Syntax errors: stray ';' and invalid '+++'
    return 0 // Syntax error: missing semicolon ';'
}
```

### Example 2: Compile-Time Semantic Errors (Caught by Compiler)
```cpp
int main()
{
    int x{ 5 };
    5 = x;          // Semantic error: grammatically valid 'a = b;', but cannot assign to literal 5
    return "hello"; // Semantic error: cannot convert const char* ("hello") to return type int
}
```

### Example 3: Runtime Semantic Errors (Not Caught by Compiler — Requires Debugging!)
```cpp
#include <iostream>

int add(int x, int y)
{
    return x - y; // Runtime semantic error: wrong operator used (- instead of +)
}

int main()
{
    std::cout << "5 + 3 = " << add(5, 3) << '\n'; // Prints 2 instead of 8!
    return 0;
}
```

---

## Exercises

### Exercise 1: Classify the Error
For each line below, classify the error as **(A) Syntax Error**, **(B) Compile-Time Semantic Error**, or **(C) Runtime Semantic Error**:

1. `std::cout << "Hello world!\n"` *(missing semicolon at end)*
2. `int calculateAverage(int a, int b) { return a + b / 2; }` *(forgot parentheses around `(a + b)`)*
3. `int x{ 10 }; int y{ 0 }; std::cout << x / y;`
4. `void greet() { return 42; }`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **(A) Syntax Error**: Violates C++ grammar rules (statements must end with `;`).
2. **(C) Runtime Semantic Error**: Compiles and runs fine, but computes `a + (b / 2)` instead of `(a + b) / 2` due to operator precedence.
3. **(C) Runtime Semantic Error**: Compiles cleanly, but divides by zero at runtime (crash / undefined behavior).
4. **(B) Compile-Time Semantic Error**: `return 42;` is valid C++ grammar, but violates the semantic rule that a `void` function cannot return an `int`.
</details>

---

### Exercise 2: Fix All Syntax and Semantic Bugs
Fix the 4 bugs in the program below so that it accurately prints the perimeter of a rectangle (`2 * (width + height)`):
```cpp
#include <iostream>

int getPerimeter(int width, int height)
{
    return 2 * width + height; // Bug 1
}

int main()
{
    int width{ 5 } // Bug 2
    int height;    // Bug 3 (when used below without initialization)
    return 0;      // Bug 4
    std::cout << "Perimeter: " << getPerimeter(width, height) << '\n';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int getPerimeter(int width, int height)
{
    return 2 * (width + height); // Fix 1: Add parentheses so both width and height are doubled
}

int main()
{
    int width{ 5 };  // Fix 2: Add missing semicolon (syntax error)
    int height{ 3 }; // Fix 3: Initialize height (avoids undefined behavior)
    std::cout << "Perimeter: " << getPerimeter(width, height) << '\n';
    return 0;        // Fix 4: Move return 0; to the end so std::cout is reachable
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 9.1% Complete (1/11 Lessons in Chapter 3: Debugging C++ Programs)
[██░░░░░░░░░░░░░░░░░░] 11.7% Complete (41/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.1 — Syntax and semantic errors**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **309 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.2 — The debugging process](3_2_the_debugging_process.md)
