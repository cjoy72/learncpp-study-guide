# 3.10 — Finding issues before they become problems

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.10 — Finding issues before they become problems
> - **Chapter Progress:** `[██████████████████░░]` **90.9%** (Lesson 10 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 50 of 350 | **300** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.9 — Using an integrated debugger: The call stack](3_9_using_an_integrated_debugger_the_call_stack.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.x — Chapter 3 Summary and Comprehensive Quiz](3_x_chapter_3_summary_and_quiz.md)

---

Source: [LearnCPP 3.10](https://www.learncpp.com/cpp-tutorial/finding-issues-before-they-become-problems/)

---

## Key Points

- **Prevention Beats Debugging**: The longer a bug sits in your codebase, the harder it is to track down.
- **How to Avoid Making Errors in the First Place**:
  - Follow C++ best practices and learn common language pitfalls.
  - Keep functions short (ideally **< 10 lines**, or < 5 lines; if a function is longer than one vertical screen, split it up!).
  - Prefer the C++ Standard Library over writing custom low-level code.
  - Write simple, clear code — **avoid "clever" / obscure code** and optimize for readability/maintainability first.
  - Write a little code at a time and test immediately.
  - *"Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?"* — Brian Kernighan
- **Refactoring**: Making **structural changes** (e.g., splitting a long function into smaller functions) **without changing program behavior**.
  - **Key Insight**: Make *either* behavioral changes (new features) *or* structural changes (refactoring) at one time, then retest — **never mix both at once!**
- **Defensive Programming**: Anticipating all ways your code or program could be misused (by end-users entering bad input, or by developers passing invalid arguments) and detecting/mitigating them.
- **Catching Errors Fast**:
  1. **Unit Testing / Testing Functions**: Write dedicated test functions (like `testAdd()`) that call your functions with various inputs (positive, negative, zero) and verify the outputs.
  2. **Constraints (`assert` / `static_assert`)**: Runtime/compile-time checks that halt immediately if an assumption is violated (e.g., negative input to factorial).
  3. **Static Analysis Tools (Linters)**: Tools that inspect source code *without running it* to flag semantic bugs and bad practices:
     - Your **compiler** with high warning flags (`-Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror`) is your first static analyzer!
     - Dedicated static analyzers: **`clang-tidy`**, **`cppcheck`**, **`cpplint`**, **`SonarLint`**.

---

## Code Examples

### Example 1: Writing a Simple Unit Test Function (`testAdd()`)
```cpp
#include <iostream>

int add(int x, int y)
{
    return x + y;
}

// Unit test function that exercises add() with positive, negative, and mixed inputs:
void testAdd()
{
    std::cout << "This function should print: 2 0 0 -2\n";
    std::cout << add(1, 1) << ' ';
    std::cout << add(-1, 1) << ' ';
    std::cout << add(1, -1) << ' ';
    std::cout << add(-1, -1) << '\n';
}

int main()
{
    testAdd();
    return 0;
}
```

---

## Exercises

### Exercise 1: Write a Unit Test Function (`testSquare()`)
Write a function `int square(int x)` that returns `x * x`, and a unit test function `void testSquare()` that tests `square()` with `0`, `1`, `5`, and `-4`, printing both the expected output and actual output.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int square(int x)
{
    return x * x;
}

void testSquare()
{
    std::cout << "Expected: 0 1 25 16\n";
    std::cout << "Actual:   "
              << square(0) << ' '
              << square(1) << ' '
              << square(5) << ' '
              << square(-4) << '\n';
}

int main()
{
    testSquare();
    return 0;
}
```

**Explanation:**
Testing edge cases (`0`, `1`, positive, and negative numbers) ensures `square()` works across all typical categories of integer inputs.
</details>

---

### Exercise 2: Refactoring vs. Behavioral Changes
Suppose you have a working 40-line `calculateInvoice()` function, and you need to (1) split it into 4 smaller helper functions AND (2) add a new international shipping fee calculation. In what order should you perform these steps, and why?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **First**, perform the **structural change (refactoring)**: split `calculateInvoice()` into the 4 smaller functions **without** changing any math, and retest to confirm the output is 100% identical.
2. **Second**, perform the **behavioral change**: add the new international shipping fee to the newly modularized code, and test the new feature.
- **Why**: If you refactor and change behavior at the same time and a test fails, you won't know if you broke existing logic during the split or made a mistake in the new shipping formula.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.9% Complete (10/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (50/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.10 — Finding issues before they become problems**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **300 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.x — Chapter 3 Summary and Comprehensive Quiz](3_x_chapter_3_summary_and_quiz.md)
