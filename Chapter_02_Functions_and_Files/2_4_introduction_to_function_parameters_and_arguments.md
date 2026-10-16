# 2.4 — Introduction to function parameters and arguments

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.4 — Introduction to function parameters and arguments
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 4 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.6%** (Lesson 30 of 350 | **320** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.3 — Void functions (non-value returning functions)](2_3_void_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.5 — Introduction to local scope](2_5_introduction_to_local_scope.md)

---

Source: [LearnCPP 2.4](https://www.learncpp.com/cpp-tutorial/introduction-to-function-parameters-and-arguments/)

---

## Key Points

- **Function Parameter**: A variable declared inside the parentheses of a function header (`void printValue(int x)`). Initialized when the function is called.
  - Multiple parameters are separated by commas, and **each parameter needs its own type**: `int add(int x, int y)`.
- **Argument**: The value passed from the caller to the function when making a function call (`add(4, 5)` — here `4` and `5` are arguments).
- **Pass by Value**: When a function is called, each parameter is created and **copy-initialized** with the value of the corresponding argument.
- **Combining Parameters and Return Values**: Functions can accept arguments, compute a result, and return that result to the caller. You can even pass a function call's return value directly as an argument to another function (`printValue(getValueFromUser())`).
- **Unreferenced Parameters**: A parameter that is never used in the function body. Compilers with high warning levels warn about unused parameters.
  - **Best Practice**: If a parameter must exist (e.g., for compatibility) but is unused, omit its name and comment it out: `void doSomething(int /*count*/)`.

---

## Code Examples

### Example 1: Passing Arguments by Value and Returning Results
```cpp
#include <iostream>

// x and y are function parameters
int add(int x, int y)
{
    return x + y;
}

int multiply(int z, int w)
{
    return z * w;
}

int main()
{
    std::cout << add(4, 5) << '\n';          // 4 and 5 are arguments -> prints 9
    std::cout << add(1 + 2, 3 * 4) << '\n';  // Evaluates to add(3, 12) -> prints 15

    int a{ 5 };
    std::cout << add(a, a) << '\n';          // Evaluates to add(5, 5) -> prints 10

    // Passing the return value of multiply(2, 3) as the 2nd argument to add():
    std::cout << add(1, multiply(2, 3)) << '\n'; // add(1, 6) -> prints 7

    return 0;
}
```

### Example 2: Unreferenced / Unnamed Parameter
```cpp
#include <iostream>

// Parameter 'count' was needed earlier, now unused.
// Commenting out the identifier avoids "unused parameter" compiler warnings while documenting its purpose.
void doSomething(int /*count*/)
{
    std::cout << "Doing something!\n";
}

int main()
{
    doSomething(5); // Still requires an int argument!
    return 0;
}
```

---

## Exercises

### Exercise 1: Write `doubleNumber()` (Official LearnCPP Quiz)
Write a complete program that reads an integer from the user, doubles it using a function called `doubleNumber()` that takes one `int` parameter and returns the doubled value, and then prints the doubled value to the console.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int getValueFromUser()
{
    std::cout << "Enter an integer: ";
    int input{};
    std::cin >> input;
    return input;
}

int doubleNumber(int x)
{
    return 2 * x;
}

int main()
{
    int num{ getValueFromUser() };
    std::cout << num << " doubled is: " << doubleNumber(num) << '\n';

    return 0;
}
```

**Explanation:**
`doubleNumber(int x)` receives a copy of `num` in its parameter `x` and returns `2 * x` to the caller.
</details>

---

### Exercise 2: Find the Errors
What is wrong with the following program? Fix all issues.
```cpp
#include <iostream>

void multiply(int x, y)
{
    return x * y;
}

int main()
{
    std::cout << multiply(4, 5) << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Fix 1: Change return type from void to int (since it returns a value)
// Fix 2: Give parameter y its own type (int y)
int multiply(int x, int y)
{
    return x * y;
}

int main()
{
    std::cout << multiply(4, 5) << '\n';
    return 0;
}
```

**Explanation:**
1. Every parameter in a parameter list requires an explicit type (`int x, int y`, not `int x, y`).
2. A function that returns `x * y` must have return type `int`, not `void`.
</details>

---

### Exercise 3: Nested Function Calls Trace
What does the following program output?
```cpp
#include <iostream>

int subtract(int a, int b)
{
    return a - b;
}

int square(int n)
{
    return n * n;
}

int main()
{
    std::cout << subtract(square(4), square(3)) << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
7
```

**Explanation:**
1. `square(4)` evaluates to `16`.
2. `square(3)` evaluates to `9`.
3. `subtract(16, 9)` evaluates `16 - 9` and returns `7`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 28.6% Complete (4/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 8.6% Complete (30/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.4 — Introduction to function parameters and arguments**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **320 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.5 — Introduction to local scope](2_5_introduction_to_local_scope.md)
