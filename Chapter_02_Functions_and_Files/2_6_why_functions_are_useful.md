# 2.6 — Why functions are useful, and how to use them effectively

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.6 — Why functions are useful, and how to use them effectively
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 6 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.1%** (Lesson 32 of 350 | **318** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.5 — Introduction to local scope](2_5_introduction_to_local_scope.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.7 — Forward declarations and definitions](2_7_forward_declarations_and_definitions.md)

---

Source: [LearnCPP 2.6](https://www.learncpp.com/cpp-tutorial/why-functions-are-useful-and-how-to-use-them-effectively/)

---

## Key Points

- **5 Major Benefits of Functions**:
  1. **Organization**: Breaks a complex program into small, manageable chunks instead of one giant `main()`.
  2. **Reusability**: Write once, call many times (avoids copy-pasting and errors).
  3. **Testing**: Test a function once; when it works, you know every call to it is reliable.
  4. **Extensibility**: Change behavior in one place, and every caller automatically gets the update.
  5. **Abstraction**: To call a function, you only need to know its **name, inputs (parameters), and output (return type)** — not how it works internally.
- **When to Write a Function (Guidelines)**:
  - A group of statements performs **one well-defined task** (Best Practice: *"A function should perform one — and only one — task"*).
  - The same code appears more than once.
  - A function becomes too long or hard to read -> split it into sub-functions (**refactoring**).
  - Separate **input**, **calculation**, and **output** into distinct functions rather than mixing them into a single "do-everything" function.

---

## Code Examples

### Example 1: Bad Design ("Do-Everything" Function) vs. Good Modular Design
**Bad (Mixes calculation and output — hard to reuse):**
```cpp
#include <iostream>

// Bad: What if we want the sum for another calculation without printing it?
void addAndPrint(int x, int y)
{
    std::cout << "Sum: " << x + y << '\n';
}
```

**Good (Each function does ONE job):**
```cpp
#include <iostream>

// Job 1: Get input
int getInteger()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

// Job 2: Calculate sum
int add(int x, int y)
{
    return x + y;
}

// Job 3: Print result
void printSum(int sum)
{
    std::cout << "The sum is: " << sum << '\n';
}

int main()
{
    int a{ getInteger() };
    int b{ getInteger() };
    printSum(add(a, b));

    return 0;
}
```

---

## Exercises

### Exercise 1: Refactor a Monolithic `main()`
Refactor the following `main()` function into 3 single-purpose helper functions (`readWidth()`, `calculateArea(int width, int height)`, and `printArea(int area)`):
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter rectangle width: ";
    int w{};
    std::cin >> w;

    std::cout << "Enter rectangle height: ";
    int h{};
    std::cin >> h;

    int area{ w * h };
    std::cout << "Rectangle area is: " << area << '\n';

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int readDimension()
{
    std::cout << "Enter a rectangle dimension: ";
    int value{};
    std::cin >> value;
    return value;
}

int calculateArea(int width, int height)
{
    return width * height;
}

void printArea(int area)
{
    std::cout << "Rectangle area is: " << area << '\n';
}

int main()
{
    int width{ readDimension() };
    int height{ readDimension() };
    int area{ calculateArea(width, height) };
    printArea(area);

    return 0;
}
```

**Explanation:**
Each function now has a single responsibility: `readDimension()` handles user input, `calculateArea()` computes the product without side effects, and `printArea()` formats the output. `main()` reads like a clean high-level summary.
</details>

---

### Exercise 2: Why Separate Calculation from I/O?
Suppose a teammate writes:
```cpp
void computeSquare(int n)
{
    std::cout << n * n << '\n';
}
```
Why is this function poorly designed if you later need to compute `(3^2) + (4^2)`? Rewrite `computeSquare` so it can be used both for printing and for further math.

<details>
<summary><b>Solution & Explanation</b></summary>

**Why it's poorly designed:**
Because `computeSquare` prints the result instead of returning it (`void`), you cannot use its result in an expression like `computeSquare(3) + computeSquare(4)`.

**Improved version:**
```cpp
#include <iostream>

int computeSquare(int n)
{
    return n * n;
}

int main()
{
    std::cout << "3 squared is: " << computeSquare(3) << '\n';
    std::cout << "3^2 + 4^2 is: " << computeSquare(3) + computeSquare(4) << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 42.9% Complete (6/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 9.1% Complete (32/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.6 — Why functions are useful, and how to use them effectively**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **318 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.7 — Forward declarations and definitions](2_7_forward_declarations_and_definitions.md)
