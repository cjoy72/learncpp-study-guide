# 3.2 — The debugging process

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.2 — The debugging process
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.2%** (Lesson 2 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.0%** (Lesson 42 of 350 | **308** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.1 — Syntax and semantic errors](3_1_syntax_and_semantic_errors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.3 — A strategy for debugging](3_3_a_strategy_for_debugging.md)

---

Source: [LearnCPP 3.2](https://www.learncpp.com/cpp-tutorial/the-debugging-process/)

---

## Key Points

- **Root Premise of All Bugs**: *Something that you thought was correct, isn't.*
- **The 6-Step Debugging Process**:
  1. **Find the root cause** of the problem (usually the specific line of code that isn't working, not just a downstream symptom).
  2. **Understand why** the issue is occurring.
  3. **Determine a fix** (choose the right solution rather than a sloppy workaround).
  4. **Repair the issue** in code and recompile.
  5. **Retest** to verify the original problem is fixed.
  6. **Retest for regressions** to ensure no new problems were introduced.
- **Symptom vs. Root Cause**: An empty ice tray is a *symptom*; a broken ice maker is the *root cause*. Always trace symptoms backward to the root cause before changing code!

---

## Code Examples

### Example 1: Applying the 6-Step Process to a Buggy Program
```cpp
#include <iostream>

int multiply(int x, int y)
{
    return x + y; // BUG: Uses + instead of *
}

int main()
{
    std::cout << "4 * 3 = " << multiply(4, 3) << '\n'; // Prints 7 instead of 12
    return 0;
}
```
1. **Find the root cause**: `main()` passes literals `4` and `3`, so the inputs are right. The wrong output `7` comes from `multiply()`, specifically `return x + y;`.
2. **Understand why**: `operator+` was used instead of `operator*`.
3. **Determine a fix**: Replace `+` with `*`.
4. **Repair**: Change `return x + y;` to `return x * y;`.
5. **Retest**: Run program -> prints `4 * 3 = 12`.
6. **Retest for regressions**: Test with other inputs (`0`, negative numbers) to confirm everything works.

---

## Exercises

### Exercise 1: Symptom vs. Root Cause
Consider the following program that prints `"Result: 0"` when the user enters `5`:
```cpp
#include <iostream>

int readInput()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return 0; // Line A
}

int doubleValue(int n)
{
    return n * 2; // Line B
}

int main()
{
    int val{ readInput() };
    std::cout << "Result: " << doubleValue(val) << '\n'; // Line C
    return 0;
}
```
1. Which line exhibits the **observable symptom**?
2. Which line is the **root cause**, and how do you fix it?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Observable symptom**: **Line C** (`std::cout << "Result: " << doubleValue(val)`), where `0` is printed instead of `10`.
2. **Root cause**: **Line A** (`return 0;` inside `readInput()`). Even though `std::cin >> x` reads `5` into `x`, `readInput()` ignores `x` and hardcodes `return 0;`. Fix Line A to `return x;`.
</details>

---

### Exercise 2: Why Step 2 ("Understand Why") Matters
Suppose a programmer sees that `computeDiscount(100)` returns `95` instead of `90`, and "fixes" it by writing `std::cout << computeDiscount(100) - 5;` in `main()`. Which steps of the 6-step debugging process did they violate, and what will go wrong later?

<details>
<summary><b>Solution & Explanation</b></summary>

- They violated **Step 1 (Find the root cause)**, **Step 2 (Understand the problem)**, and **Step 3 (Determine a proper fix)** by patching the *symptom* in `main()` instead of fixing `computeDiscount()`.
- **What goes wrong**: Every other call to `computeDiscount()` with a different price (e.g., `computeDiscount(200)`) will still be wrong!
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.2% Complete (2/11 Lessons in Chapter 3: Debugging C++ Programs)
[██░░░░░░░░░░░░░░░░░░] 12.0% Complete (42/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.2 — The debugging process**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **308 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.3 — A strategy for debugging](3_3_a_strategy_for_debugging.md)
