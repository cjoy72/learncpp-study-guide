# 3.3 — A strategy for debugging

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.3 — A strategy for debugging
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **27.3%** (Lesson 3 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.3%** (Lesson 43 of 350 | **307** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.2 — The debugging process](3_2_the_debugging_process.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.4 — Basic debugging tactics](3_4_basic_debugging_tactics.md)

---

Source: [LearnCPP 3.3](https://www.learncpp.com/cpp-tutorial/a-strategy-for-debugging/)

---

## Key Points

- **Where Time Goes**: Finding the bug takes 90%+ of debugging time; fixing it is usually fast once located.
- **Why Code Inspection Alone Fails on Large Programs**:
  1. Too many lines of code to read manually.
  2. Code is complex with many moving parts.
  3. Output may give zero clues (e.g., blank output).
  4. **Bad assumptions**: If a bug was caused by a wrong assumption when writing the code, you will likely make the same wrong assumption when reading the code!
- **Runtime Debugging Strategy**:
  1. **Reproduce the problem**: Write down clear, deterministic **reproduction steps** that make the bug happen consistently. You cannot reliably debug what you cannot observe!
  2. **Home in on the issue (Binary Search / "Hi-Lo" Strategy)**:
     - The bug MUST lie between the **start of `main()`** and the **first observable incorrect symptom**.
     - Check program state at a midpoint:
       - If everything is still **correct** at point $P$ ("too low") -> the bug is **after** point $P$.
       - If the state is already **wrong** at point $P$ ("too high") -> the bug is **before** point $P$.
     - Repeat until you isolate the exact line causing the error.

---

## Code Examples

### Example 1: Using the "Hi-Lo" (Binary Search) Strategy on Code Flow
```cpp
#include <iostream>

int step1(int x) { return x + 2; }      // Expected: 5 -> 7
int step2(int x) { return x * 3; }      // Expected: 7 -> 21
int step3(int x) { return x - 1 + 10; } // BUG: accidentally added + 10! Expected: 21 -> 20, Actual: 30
int step4(int x) { return x * 2; }      // Expected: 20 -> 40, Actual: 30 -> 60

int main()
{
    int val{ 5 };
    val = step1(val);
    val = step2(val);
    // Check midpoint here: val is 21 (CORRECT -> bug is AFTER step2!)
    val = step3(val);
    // Check midpoint here: val is 30 instead of 20 (WRONG -> bug is inside step3!)
    val = step4(val);

    std::cout << "Final: " << val << '\n'; // Prints 60 instead of 40
    return 0;
}
```

---

## Exercises

### Exercise 1: Apply the Hi-Lo Debugging Strategy
Suppose a program calls 5 functions in sequence:
```cpp
int x{ 10 };
x = func1(x); // Line 1 (expected x = 20)
x = func2(x); // Line 2 (expected x = 25)
x = func3(x); // Line 3 (expected x = 50)
x = func4(x); // Line 4 (expected x = 45)
x = func5(x); // Line 5 (expected x = 90)
```
At the end of `main()`, `x` is `70` instead of `90`.
1. Which line should you inspect **first** to cut the search space in half?
2. Suppose after `func3(x)` (Line 3), you inspect `x` and find `x == 50`. Which functions can you completely rule out?
3. Next, you inspect `x` after `func4(x)` (Line 4) and find `x == 35` (expected `45`). Which function contains the bug?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Inspect after `func3(x)` (Line 3)**: It is the midpoint of the 5 function calls.
2. **Rule out `func1`, `func2`, and `func3`**: Since `x` is still the expected value `50` after `func3`, the bug has not happened yet ("too low") and must be in `func4` or `func5`.
3. **`func4` contains the bug**: `x` was correct (`50`) entering `func4` and wrong (`35` instead of `45`) immediately exiting `func4`.
</details>

---

### Exercise 2: Reproducing Intermittent Bugs
A user reports: *"Your calculator program crashes sometimes!"* Why is it a mistake to immediately start reading thousands of lines of code, and what should your very first step be?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Why it's a mistake**: Without knowing *when* or *how* it crashes, reading code is blind guessing.
- **First step**: Find **reproduction steps** (e.g., ask what inputs they typed, such as entering `0` as the second number in division). Once you can reproduce the crash on demand, you can quickly isolate the exact line.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 27.3% Complete (3/11 Lessons in Chapter 3: Debugging C++ Programs)
[██░░░░░░░░░░░░░░░░░░] 12.3% Complete (43/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.3 — A strategy for debugging**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **307 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.4 — Basic debugging tactics](3_4_basic_debugging_tactics.md)
