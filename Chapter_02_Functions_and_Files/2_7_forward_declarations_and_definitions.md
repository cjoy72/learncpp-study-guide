# 2.7 — Forward declarations and definitions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.7 — Forward declarations and definitions
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 7 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.4%** (Lesson 33 of 350 | **317** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.6 — Why functions are useful, and how to use them effectively](2_6_why_functions_are_useful.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.8 — Programs with multiple code files](2_8_programs_with_multiple_code_files.md)

---

Source: [LearnCPP 2.7](https://www.learncpp.com/cpp-tutorial/forward-declarations/)

---

## Key Points

- **Sequential Compilation**: The compiler reads your source file sequentially from top to bottom. If `main()` calls `add(3, 4)` before the compiler has seen `add`, compilation fails with *"identifier not found"*.
- **Two Ways to Fix Ordering Issues**:
  1. **Reorder the function definitions** so callees appear above callers (not always possible if Function A calls Function B and Function B calls Function A!).
  2. **Use a Forward Declaration**.
- **Forward Declaration (Function Prototype)**: Tells the compiler about an identifier's existence, return type, name, and parameter types **before** it is actually defined.
  - Syntax: Function header followed by a semicolon `;` and **no body**:
    ```cpp
    int add(int x, int y); // Forward declaration (function prototype)
    ```
  - **Best Practice**: Keep parameter names in your function declarations (e.g., `int add(int x, int y);` instead of `int add(int, int);`) so you can tell what each parameter means just by looking at the declaration.
- **Declaration vs. Definition**:
  - **Declaration**: Tells the compiler about the *existence* and *type* of an identifier.
  - **Definition**: A declaration that actually *implements* (for functions) or *instantiates/allocates memory* (for variables) the identifier.
  - In C++, **all definitions are declarations**, but not all declarations are definitions. Declarations that aren't definitions are called **pure declarations** (like function prototypes).
- **Forgetting the Function Body**: If you forward declare a function and call it, but never define its body, the **compiler succeeds**, and the **linker fails** with an *"unresolved external symbol / undefined reference"* error.
- **The One Definition Rule (ODR)**:
  1. Within a single *file*, each function or variable in a given scope can only have **one definition**.
  2. Within an entire *program*, each function or global variable can only have **one definition** (across all files).
  3. Types, templates, inline functions, and inline variables are allowed duplicate definitions in different files so long as they are identical.
  - *Note*: You can have **many pure declarations** for the same function, as long as there is only **one definition**!

---

## Code Examples

### Example 1: Using a Forward Declaration (Function Prototype)
```cpp
#include <iostream>

// Forward declaration (pure declaration / function prototype):
int add(int x, int y);

int main()
{
    // Works! The compiler already knows add() takes two ints and returns an int
    std::cout << "The sum of 3 and 4 is: " << add(3, 4) << '\n';
    return 0;
}

// Actual function definition (can now appear AFTER main):
int add(int x, int y)
{
    return x + y;
}
```

### Example 2: Mutual Calls Require a Forward Declaration
```cpp
#include <iostream>

void pong(int count); // Forward declaration needed because ping() calls pong() AND pong() calls ping()

void ping(int count)
{
    std::cout << "Ping " << count << '\n';
    pong(count);
}

void pong(int count)
{
    std::cout << "Pong " << count << '\n';
}

int main()
{
    ping(1);
    return 0;
}
```

---

## Exercises

### Exercise 1: Declaration or Definition?
Classify each line below as **(A) Both a declaration and a definition**, or **(B) A pure declaration (not a definition)**:
```cpp
int calculateTax(int price);          // Line 1
int x;                                // Line 2
void printReport() { }                // Line 3
int multiply(int, int);               // Line 4
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Line 1 (`int calculateTax(int price);`)**: **(B) Pure declaration** (function prototype; has no body `{}`).
- **Line 2 (`int x;`)**: **(A) Both declaration and definition** (allocates storage for variable `x`).
- **Line 3 (`void printReport() { }`)**: **(A) Both declaration and definition** (has a function body `{}`).
- **Line 4 (`int multiply(int, int);`)**: **(B) Pure declaration** (function prototype without parameter names).
</details>

---

### Exercise 2: Compiler Error, Linker Error, or Works Fine?
For each program below, state whether it **(1) Compiles & runs**, **(2) Fails at compile time**, or **(3) Compiles but fails at link time**:

**Program A:**
```cpp
#include <iostream>
int square(int x);
int square(int x); // Declared twice!

int main()
{
    std::cout << square(5) << '\n';
    return 0;
}

int square(int x) { return x * x; }
```

**Program B:**
```cpp
#include <iostream>
int square(int x);

int main()
{
    std::cout << square(5) << '\n';
    return 0;
}
```

**Program C:**
```cpp
#include <iostream>
int square(int x) { return x * x; }
int square(int x) { return x * x; }

int main()
{
    std::cout << square(5) << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Program A**: **(1) Compiles & runs**. Multiple identical pure declarations are allowed by the ODR as long as there is only one definition.
- **Program B**: **(3) Compiles but fails at link time**. The forward declaration satisfies the compiler, but `square(int)` is called and never defined anywhere, so the linker cannot resolve `square(int)`.
- **Program C**: **(2) Fails at compile time**. Defining `square(int)` twice in the same file violates Part 1 of the One Definition Rule (ODR).
</details>

---

### Exercise 3: Write Forward Declarations
Fix the following program **without reordering the function definitions** (only add forward declarations at the top):
```cpp
#include <iostream>

int main()
{
    int a{ readInt() };
    int b{ readInt() };
    printMax(a, b);
    return 0;
}

int readInt()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

void printMax(int x, int y)
{
    std::cout << "You entered " << x << " and " << y << '\n';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Forward declarations:
int readInt();
void printMax(int x, int y);

int main()
{
    int a{ readInt() };
    int b{ readInt() };
    printMax(a, b);
    return 0;
}

int readInt()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

void printMax(int x, int y)
{
    std::cout << "You entered " << x << " and " << y << '\n';
}
```

**Explanation:**
Adding `int readInt();` and `void printMax(int x, int y);` above `main()` informs the compiler of their signatures before `main()` calls them.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (7/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 9.4% Complete (33/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.7 — Forward declarations and definitions**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **317 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.8 — Programs with multiple code files](2_8_programs_with_multiple_code_files.md)
