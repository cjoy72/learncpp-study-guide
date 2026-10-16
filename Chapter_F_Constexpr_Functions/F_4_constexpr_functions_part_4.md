# F.4 — Constexpr functions (part 4)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** F.4 — Constexpr functions (part 4)
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 4 of 5 in *Chapter F: Constexpr Functions*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **43.1%** (Lesson 151 of 350 | **199** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [F.3 — Constexpr functions (part 3) and consteval](F_3_constexpr_functions_part_3_and_consteval.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter F: Constexpr Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [F.x — Chapter F summary and quiz](F_x_chapter_f_summary_and_quiz.md)

---

Source: [LearnCPP F.4](https://www.learncpp.com/cpp-tutorial/constexpr-functions-part-4/)

---

## Key Points

- **Relaxed Rules Since C++14**:
  - In C++11, `constexpr` functions could contain almost nothing except a single `return` statement.
  - Since C++14, `constexpr` functions can contain:
    - Multiple statements.
    - Local non-const variables whose values are modified.
    - Conditional statements (`if`, `switch`).
    - Loops (`for`, `while`, `do-while`).
- **Restrictions Remaining on Constexpr**:
  - Cannot use `goto`.
  - Cannot use non-constexpr dynamic memory allocation (unless fully allocated and deallocated within the same compile-time evaluation in C++20).
  - Cannot declare `static` or `thread_local` local variables.
  - Cannot perform I/O (`std::cin`, `std::cout`, file access).
- **Rule of Thumb**:
  - Any pure mathematical, logical, or data-transformation function that does not do I/O can and should be marked `constexpr`!

---

## Code Examples

### Example 1: Loops and Mutable Locals in a Constexpr Function (C++14+)
```cpp
#include <iostream>

constexpr long long factorial(int n)
{
    long long result{ 1 };
    for (int i{ 2 }; i <= n; ++i)
    {
        result *= i; // Mutating local variable at compile-time!
    }
    return result;
}

int main()
{
    constexpr long long f5{ factorial(5) }; // Computed at compile-time: 120
    std::cout << "5! = " << f5 << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Permitted Language Features
Which of the following are legal inside a modern (C++14 or newer) `constexpr` function?
1. A `for` loop
2. Modifying a local non-const variable
3. Printing to `std::cout`
4. An `if-else` statement

<details>
<summary><b>Solution & Explanation</b></summary>

1, 2, and 4 are completely legal. 
3 (`std::cout`) is not allowed because console I/O is inherently a runtime operation that cannot be executed during compilation.
</details>

---

### Exercise 2: Writing a Constexpr Loop
Write a `constexpr` function `constexpr int countDigits(int n)` that counts and returns the number of digits in a positive integer.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
constexpr int countDigits(int n)
{
    if (n == 0)
        return 1;

    int digits{ 0 };
    while (n > 0)
    {
        n /= 10;
        ++digits;
    }
    return digits;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (4/5 Lessons in Chapter F: Constexpr Functions)
[█████████░░░░░░░░░░░] 43.1% Complete (151/350 Total Lessons in Course)
```

- **What you just studied:** You completed **F.4 — Constexpr functions (part 4)**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter F: Constexpr Functions*.
- **Remaining in entire course:** **199 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [F.x — Chapter F summary and quiz](F_x_chapter_f_summary_and_quiz.md)
