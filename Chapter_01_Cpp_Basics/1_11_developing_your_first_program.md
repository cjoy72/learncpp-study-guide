# 1.11 — Developing your first program

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.11 — Developing your first program
> - **Chapter Progress:** `[██████████████████░░]` **91.7%** (Lesson 11 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **7.1%** (Lesson 25 of 350 | **325** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.10 — Introduction to expressions](1_10_introduction_to_expressions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises](1_x_chapter_1_summary_and_quiz.md)

---

> **Source**: [LearnCPP 1.11 — Developing your first program](https://www.learncpp.com/cpp-tutorial/developing-your-first-program/)

---

## Key Points (Short & Clear)

1. **Incremental Development Best Practice**:
   - **Never write an entire program all at once** before compiling!
   - **Add one small step at a time $\rightarrow$ Compile $\rightarrow$ Test**.
   - *Why*: If a compile error appears, you know 100% that the bug is in the 1–2 lines you just added!
2. **Comparing 3 Ways to Compute & Print a Result ("Double a Number")**:
   - **Worst Approach (`num = num * 2;`)**:
     - Overwrites the user's original input in `num`. If you need the original `num` on the next line (e.g., to triple it), the original value is destroyed!
   - **Mostly-Good Approach (`int doublenum { num * 2 };`)**:
     - Preserves `num`, but creates an extra single-use variable that adds clutter if you only print it once.
   - **Preferred Approach (`std::cout << num * 2 << '\n';`)**:
     - Evaluates the expression `num * 2` directly inside the `std::cout` statement! Preserves `num` *and* avoids unnecessary variables.
3. **Iterative Refinement**:
   - First goal: Make the program work.
   - Second goal: Clean up, remove debug code, format, and simplify redundant variables/statements.
   - You don't need to memorize every C++ detail—focus on understanding what is possible and look up specifics as needed.

---

## Examples in Action

### Example 1: Worst vs. Mostly-Good vs. Preferred Implementation

```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";
    int num {};
    std::cin >> num;

    // 1. WORST: Overwrites 'num' (destroys user's original input!)
    // num = num * 2;
    // std::cout << "Double is: " << num << '\n';

    // 2. MOSTLY-GOOD: Preserves 'num', but creates a variable used only once
    // int doublenum { num * 2 };
    // std::cout << "Double is: " << doublenum << '\n';

    // 3. PREFERRED: Computes expression directly in output; 'num' stays intact!
    std::cout << "Double that number is: " << num * 2 << '\n';

    return 0;
}
```

---

### Example 2: Why Preserving `num` Makes Extending the Program Easy (LearnCPP Quiz)

Because the preferred solution didn't overwrite `num`, adding "Triple that number" takes just one line:

```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";

    int num {};
    std::cin >> num;

    std::cout << "Double " << num << " is: " << num * 2 << '\n';
    std::cout << "Triple " << num << " is: " << num * 3 << '\n';

    return 0;
}
```
**Sample Output (for input `4`):**
```text
Enter an integer: 4
Double 4 is: 8
Triple 4 is: 12
```

---

## Exercises

### Exercise 1: Spot the Operator Direction Bug
A student writes the following step while building their input program:
```cpp
int num {};
std::cin << num;
```
The compiler outputs:
`error: no match for 'operator<<' (operand types are 'std::istream' and 'int')`
What is wrong on that line, and how do you fix it?

---

### Exercise 2: Why Overwriting Input Variables Backfires
Look at this buggy program intended to print both the double and triple of a user's number:
```cpp
#include <iostream>

int main()
{
    int num {};
    std::cin >> num;

    num = num * 2;
    std::cout << "Double: " << num << '\n';

    num = num * 3;
    std::cout << "Triple: " << num << '\n';
    return 0;
}
```
1. If the user enters `4`, what does this program actually print for `Double` and `Triple`?
2. Why did `Triple` print the wrong answer, and how should you rewrite the two output lines?

---

### Exercise 3: Write a Square & Cube Calculator
Using the **preferred approach** (evaluating expressions directly in `std::cout` without modifying the input variable), write a complete program that asks the user for an integer and outputs its square (`num * num`) and its cube (`num * num * num`):
```text
Enter an integer: 3
3 squared is: 9
3 cubed is: 27
```

---

## Solutions & Explanations

### Solution 1: Spot the Operator Direction Bug
**Answer:** `std::cin` requires the **extraction operator (`>>`)**, not the insertion operator (`<<`).
**Fix:**
```cpp
std::cin >> num;
```

---

### Solution 2: Why Overwriting Input Variables Backfires
1. It prints `Double: 8` and **`Triple: 24`** (instead of `12`)!
2. Because `num = num * 2;` overwrote `num` with `8`, the subsequent `num = num * 3;` multiplied `8 * 3 = 24` instead of `4 * 3 = 12`!
   **Fixed lines:**
   ```cpp
   std::cout << "Double: " << num * 2 << '\n';
   std::cout << "Triple: " << num * 3 << '\n';
   ```

---

### Solution 3: Write a Square & Cube Calculator
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";

    int num {};
    std::cin >> num;

    std::cout << num << " squared is: " << num * num << '\n';
    std::cout << num << " cubed is: " << num * num * num << '\n';

    return 0;
}
```

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 91.7% Complete (11/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 7.1% Complete (25/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.11 — Developing your first program**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **325 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.x — Chapter 1 Summary, Quiz & Comprehensive Exercises](1_x_chapter_1_summary_and_quiz.md)
