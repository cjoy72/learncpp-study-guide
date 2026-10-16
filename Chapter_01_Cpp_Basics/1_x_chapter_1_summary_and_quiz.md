# 1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 12 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **7.4%** (Lesson 26 of 350 | **324** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.11 — Developing your first program](1_11_developing_your_first_program.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.1 — Introduction to functions](../Chapter_02_Functions_and_Files/2_1_introduction_to_functions.md)

---

> **Source**: [LearnCPP 1.x — Chapter 1 summary and quiz](https://www.learncpp.com/cpp-tutorial/chapter-1-summary-and-quiz/)

---

## Chapter 1 Master Summary (Ultra-Condensed)

| Concept | Key Takeaway |
| :--- | :--- |
| **Statement** | Instruction that performs an action; usually ends with `;`. |
| **`main()` Function** | Every C++ program must have one `main()` function; statements inside run sequentially. |
| **Comments** | `//` (single-line) and `/* */` (multi-line, cannot nest). Explain **what** (function), **how** (steps), **why** (statement). |
| **Object & Variable** | **Object** = region of storage holding a value. **Variable** = named object (`int x {};`). |
| **6 Initializations** | Default (`int x;` -> garbage!), Copy (`int x = 5;`), Direct (`int x(5);`), **Direct-list (`int x { 5 };`)**, Copy-list (`int x = { 5 };`), **Value (`int x {};` -> `0`)**. |
| **Best Init Style** | Prefer **brace initialization** (`{ 5 }` or `{}`)—it forbids **narrowing conversions** (`int x { 4.5 };` fails to compile). |
| **Console I/O** | `std::cout << expr << '\n';` (prefer `'\n'` over `std::endl` to avoid slow buffer flushes). `std::cin >> var;` extracts input. |
| **Undefined Behavior** | Reading an uninitialized variable causes **UB**—anything can happen! Always initialize variables. |
| **Identifiers** | Letters, digits, `_` only; cannot start with a digit; cannot be a keyword; case-sensitive. Prefer `camelCase` or `snake_case` starting with lowercase. |
| **Literals & Operators** | **Literal** = fixed value in code (`5`, `"Hi"`). **Operator** acts on **operands** (Unary = 1, Binary = 2, Ternary = 3, Nullary = 0). |
| **Expressions** | Sequence of literals, variables, operators, and function calls that evaluates to a single value. Adding `;` makes an **expression statement**. |

---

## Part 1: Official LearnCPP Chapter 1 Quiz

### Exercise 1: Initialization vs. Assignment
1. What is the difference between **initialization** and **assignment**?
2. How many times can a variable be initialized, and how many times can it be assigned a value?

---

### Exercise 2: Undefined Behavior
When does **undefined behavior** occur, and what are the consequences of undefined behavior?

---

### Exercise 3: Addition and Subtraction Program
Write a complete C++ program that asks the user to enter a number, and then enter a second number. The program should tell the user what the result of adding and subtracting the two numbers is.
The output must match the following (assuming inputs of `6` and `4`):
```text
Enter an integer: 6
Enter another integer: 4
6 + 4 is 10.
6 - 4 is 2.
```

---

## Part 2: Extra Comprehensive Chapter 1 Exercises

### Exercise 4: Spot All 6 Bugs & Bad Practices
Inspect the following program. Find **3 compiler errors** and **3 best-practice/runtime bugs**, then write the clean, corrected version:
```cpp
#include <iostream>

int Main()
{
    int 1stNumber;
    int secondNumber = 4.8;

    std::cout << "First number is: " << 1stNumber << '/n';
    std::cout << "Second number is: " << secondNumber << std::end1;

    return 0;
}
```

---

### Exercise 5: Trace the Expressions & Buffer
What does the following program print if the user types `7 3` and presses Enter?
```cpp
#include <iostream>

int main()
{
    int a {};
    int b {};
    std::cin >> a >> b;

    int c { a * 2 + b };
    std::cout << c << '\n';
    std::cout << (a = b + 1) << '\n';
    std::cout << a + b << '\n';

    return 0;
}
```

---

### Exercise 6: Write a Full 4-Operation Arithmetic Calculator
Write a complete program that asks the user for two integers (`x` and `y`, where `y` is non-zero) and prints their sum (`+`), difference (`-`), product (`*`), and integer quotient (`/`), without modifying `x` or `y` or creating extra variables:
```text
Enter first integer: 15
Enter second integer: 4
15 + 4 = 19
15 - 4 = 11
15 * 4 = 60
15 / 4 = 3
```

---

### Exercise 7: Rectangle Area & Perimeter Program
Write a complete program that asks the user for the integer `length` and `width` of a rectangle, and outputs both the **area** (`length * width`) and **perimeter** (`2 * (length + width)`):
```text
Enter rectangle length: 8
Enter rectangle width: 5
Area: 40
Perimeter: 26
```

---

## Solutions & Explanations

### Solution 1: Initialization vs. Assignment
1. **Initialization** gives a variable an initial value at the point it is created/defined. **Assignment** gives a variable a new value *after* it has already been defined.
2. Since a variable is created only once, it can be **initialized only once**, but it can be **assigned as many times as desired**.

---

### Solution 2: Undefined Behavior
**Answer:** Undefined behavior occurs when a program executes code whose behavior is not well-defined by the C++ standard (such as reading an uninitialized variable). The consequences can be anything: crashing, printing garbage, behaving differently on every run, or even appearing to work until you change unrelated code.

---

### Solution 3: Addition and Subtraction Program
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";
    int x {};
    std::cin >> x;

    std::cout << "Enter another integer: ";
    int y {};
    std::cin >> y;

    std::cout << x << " + " << y << " is " << x + y << ".\n";
    std::cout << x << " - " << y << " is " << x - y << ".\n";

    return 0;
}
```
*Explanation*: Notice we use `".\n"` in double quotes (since `.` and `\n` are two characters) and evaluate `x + y` and `x - y` directly in `std::cout` so `x` and `y` are never overwritten!

---

### Solution 4: Spot All 6 Bugs & Bad Practices
**3 Compiler/Linker Errors:**
1. `int Main()` uses a capital `M` instead of `int main()`.
2. `1stNumber` starts with a digit (`1`), which is an illegal identifier name.
3. `std::end1` uses digit `1` instead of lowercase letter `l`.

**3 Runtime Bugs / Bad Practices:**
4. `1stNumber` is **uninitialized**, so printing it causes **Undefined Behavior**!
5. `int secondNumber = 4.8;` uses copy-initialization to silently **narrow** `4.8` to `4` (losing `.8`).
6. `'/n'` uses a forward slash instead of a backslash `'\n'` (prints a weird multi-character integer like `12142`!).

**Clean Corrected Program:**
```cpp
#include <iostream>

int main()
{
    int firstNumber { 0 };
    double secondNumber { 4.8 }; // Use double for fractional numbers, or int { 5 }

    std::cout << "First number is: " << firstNumber << '\n';
    std::cout << "Second number is: " << secondNumber << '\n';

    return 0;
}
```

---

### Solution 5: Trace the Expressions & Buffer
**Output for input `7 3`:**
```text
17
4
7
```
**Step-by-step explanation:**
1. `a` gets `7`, `b` gets `3`.
2. `c { a * 2 + b }` evaluates `(7 * 2) + 3 = 14 + 3 =` **`17`**.
3. `(a = b + 1)` evaluates `3 + 1 = 4`, assigns `4` to `a`, and returns `a` (**`4`**).
4. Now `a` is `4` and `b` is `3`, so `a + b` prints `4 + 3 =` **`7`**.

---

### Solution 6: Write a Full 4-Operation Arithmetic Calculator
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter first integer: ";
    int x {};
    std::cin >> x;

    std::cout << "Enter second integer: ";
    int y {};
    std::cin >> y;

    std::cout << x << " + " << y << " = " << x + y << '\n';
    std::cout << x << " - " << y << " = " << x - y << '\n';
    std::cout << x << " * " << y << " = " << x * y << '\n';
    std::cout << x << " / " << y << " = " << x / y << '\n';

    return 0;
}
```
*Note*: In C++, dividing two integers (`15 / 4`) performs integer division and drops the fractional remainder, producing `3`.

---

### Solution 7: Rectangle Area & Perimeter Program
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter rectangle length: ";
    int length {};
    std::cin >> length;

    std::cout << "Enter rectangle width: ";
    int width {};
    std::cin >> width;

    std::cout << "Area: " << length * width << '\n';
    std::cout << "Perimeter: " << 2 * (length + width) << '\n';

    return 0;
}
```
*Explanation*: Using parentheses in `2 * (length + width)` ensures addition happens before multiplication (PEMDAS).

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (12/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 7.4% Complete (26/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **324 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [2.1 — Introduction to functions](../Chapter_02_Functions_and_Files/2_1_introduction_to_functions.md)
