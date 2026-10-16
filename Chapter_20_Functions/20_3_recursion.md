# 20.3 — Recursion

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.3 — Recursion
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 3 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **72.9%** (Lesson 255 of 350 | **95** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.2 — The stack and the heap](20_2_the_stack_and_the_heap.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.4 — Command line arguments](20_4_command_line_arguments.md)

---

A **recursive function** is a function that calls itself to solve a smaller instance of the same problem.

## Key Points

- **Base Case (Termination Condition)**: Every recursive function **must** have a base case where it returns directly without recursing; otherwise, it recurses until the call stack overflows.
- **Unwinding the Stack**: Statements *before* the recursive call execute in forward order (as frames are pushed); statements *after* the recursive call execute in reverse order (as frames are popped).
- **Memoization**: Caching previously computed results (e.g., in a `static std::vector`) avoids exponential redundant calls in overlapping subproblems like Fibonacci ($1205$ calls reduced to $35$ calls for $n = 12$).
- **Recursion vs Iteration**: Iteration (`for`/`while`) avoids function call stack overhead and is generally preferred unless recursion is significantly cleaner and recursion depth is bounded.

---

## Code Examples

### Example 1: Memoized Fibonacci Sequence

```cpp
#include <cstddef>
#include <iostream>
#include <vector>

int fibonacci(std::size_t n)
{
    static std::vector results{ 0, 1 }; // Cache base cases F(0)=0, F(1)=1

    if (n < results.size())
        return results[n]; // Return cached result in O(1)

    results.push_back(fibonacci(n - 1) + fibonacci(n - 2));
    return results[n];
}

int main()
{
    for (std::size_t i{ 0 }; i < 13; ++i)
        std::cout << fibonacci(i) << ' ';
    std::cout << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1: Recursive Factorial)
A factorial of an integer $N$ (written $N!$) is the product of all numbers between $1$ and $N$ ($0! = 1$). Write a recursive function `int factorial(int n)` and test it with the first 7 factorials ($0!$ through $6!$).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int factorial(int n)
{
    if (n <= 0)
        return 1; // base case

    return factorial(n - 1) * n;
}

int main()
{
    for (int count{ 0 }; count < 7; ++count)
        std::cout << count << "! = " << factorial(count) << '\n';

    return 0;
}
```
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2: Sum of Digits)
Write a recursive function `int sumDigits(int x)` that takes a positive integer and returns the sum of its digits (e.g., `357` $\rightarrow 3 + 5 + 7 = 15$). Print the answer for `93427` (which is `25`).

<details>
<summary><b>Solution & Explanation</b></summary>

`x % 10` extracts the rightmost digit, and `x / 10` strips the rightmost digit for the recursive call.

```cpp
#include <iostream>

int sumDigits(int x)
{
    if (x < 10)
        return x; // base case: single digit

    return sumDigits(x / 10) + (x % 10);
}

int main()
{
    std::cout << sumDigits(93427) << '\n'; // prints 25
    return 0;
}
```
</details>

---

### Exercise 3 (Official LearnCPP Quiz #3a & #3b: Print Binary Representation)
- **3a)** Write a recursive function `void printBinary(int x)` that prints the binary representation of a positive integer by recursing on `x / 2` and printing `x % 2` *after* the recursive call.
- **3b) Extra Credit**: Update `printBinary` to handle `0` and negative numbers (using `unsigned int` so negative 32-bit two's complement integers print their full bit pattern, e.g., `-15` $\rightarrow$ `11111111111111111111111111110001`).

<details>
<summary><b>Solution & Explanation</b></summary>

Casting a signed `int` to `unsigned int` preserves the exact two's complement bit representation while making the value non-negative. Recursing only when `n > 1` naturally handles `n == 0` (printing a single `0`).

```cpp
#include <iostream>

void printBinary(unsigned int n)
{
    if (n > 1)
        printBinary(n / 2);

    std::cout << (n % 2);
}

int main()
{
    int x{ -15 };
    std::cout << x << " in binary: ";
    printBinary(static_cast<unsigned int>(x));
    std::cout << '\n';

    std::cout << "0 in binary:   ";
    printBinary(0u);
    std::cout << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (3/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 72.9% Complete (255/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.3 — Recursion**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **95 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.4 — Command line arguments](20_4_command_line_arguments.md)
