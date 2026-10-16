# 3.4 — Basic debugging tactics

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.4 — Basic debugging tactics
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **36.4%** (Lesson 4 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **12.6%** (Lesson 44 of 350 | **306** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.3 — A strategy for debugging](3_3_a_strategy_for_debugging.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.5 — More debugging tactics](3_5_more_debugging_tactics.md)

---

Source: [LearnCPP 3.4](https://www.learncpp.com/cpp-tutorial/basic-debugging-tactics/)

---

## Key Points

- **Tactic #1: Commenting Out Code**:
  - Comment out suspected or unrelated function calls to narrow down the search space:
    - If the bug disappears -> the commented-out code caused the bug!
    - If the bug remains unchanged -> the commented-out code is not responsible.
  - *Warning*: Remember to uncomment code when done (use `git diff` to make sure no temporary changes are left behind).
- **Tactic #2: Validating Code Flow**:
  - Print the function's name at the start of the function (`std::cerr << "func() called\n";`) to verify whether functions are being called the expected number of times.
  - **Tip**: Place temporary `std::cerr` statements flush-left (unindented) so they stand out and are easy to spot and delete later!
- **Tactic #3: Printing Values**:
  - Print variables, parameters, and return values (`std::cerr << "main::x = " << x << '\n';`) to find the exact point where a value becomes wrong.
- **Always Prefer `std::cerr` Over `std::cout` for Debug Prints**:
  - `std::cout` is **buffered** (if your program crashes right after `std::cout << ...`, the text may still be sitting in the buffer and never appear on screen, misleading you about where the crash happened!).
  - `std::cerr` is **unbuffered** — it outputs **immediately**, guaranteeing you see every debug message right before a crash.
- **Why Print-Debugging Isn't Ideal**:
  1. Clutters your source code.
  2. Clutters your program's console output.
  3. Modifying code to add/remove debug prints can accidentally introduce new bugs.
  4. Must be removed afterward (non-reusable).

---

## Code Examples

### Example 1: Catching a Missing `()` Function Call Using Code-Flow Validation
```cpp
#include <iostream>

int getValue()
{
std::cerr << "getValue() called\n"; // Unindented so we remember to remove it!
    return 4;
}

int main()
{
std::cerr << "main() called\n";
    std::cout << getValue << '\n'; // BUG: Forgot parentheses ()! Prints 1 (or address), never calls getValue()!
    return 0;
}
```
**Output:**
```text
main() called
1
```
Because `"getValue() called"` never printed, we immediately know `getValue()` was never called and spot the missing `()` on `getValue()`.

### Example 2: Finding a Value Bug Using `std::cerr`
```cpp
#include <iostream>

int getUserInput()
{
std::cerr << "getUserInput() called\n";
    std::cout << "Enter a number: ";
    int x{};
    std::cin >> x;
std::cerr << "getUserInput::x = " << x << '\n';
    return --x; // BUG: --x decrements x before returning!
}

int main()
{
    int x{ getUserInput() };
std::cerr << "main::x = " << x << '\n'; // Shows 3 when user entered 4!
    return 0;
}
```

---

## Exercises

### Exercise 1: `std::cout` vs. `std::cerr` Before a Crash
Suppose a program crashes due to division by zero on Line 2:
```cpp
std::cout << "Checkpoint A"; // Line 1 (Note: no '\n' or std::endl)
int z{ 10 / 0 };             // Line 2 (Crash!)
```
Why might `"Checkpoint A"` **never appear** on your console, and what are two ways to ensure it prints immediately before the crash?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Why it might not appear**: `std::cout` is buffered. Without a flush, `"Checkpoint A"` sits in memory when Line 2 crashes the program, so it is never written to the terminal.
- **Two fixes**:
  1. Use `std::cerr << "Checkpoint A\n";` (since `std::cerr` is unbuffered and prints immediately).
  2. Enable automatic flushing on `std::cout` during debugging via `std::cout << std::unitbuf;`.
</details>

---

### Exercise 2: Instrument and Fix the Bug
Look at the following buggy program that outputs `The answer is: 9` when the user inputs `4` and `3`. Explain how printing the parameters inside `add()` reveals the bug, and fix the code:
```cpp
#include <iostream>

int add(int x, int y)
{
    return x + y;
}

int getUserInput()
{
    std::cout << "Enter a number: ";
    int x{};
    std::cin >> x;
    return x;
}

int main()
{
    int x{ getUserInput() };
    int y{ getUserInput() };

    int z{ add(x, 5) };
    std::cout << "The answer is: " << z << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

Adding `std::cerr << "add() called (x=" << x << ", y=" << y << ")\n";` inside `add()` outputs:
```text
add() called (x=4, y=5)
```
Even though `main::y` was `3`, `add`'s parameter `y` received `5`. Looking at the call site `int z{ add(x, 5) };` in `main()`, we see the literal `5` was passed instead of `y`.
**Fix**: Change `int z{ add(x, 5) };` to `int z{ add(x, y) };`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 36.4% Complete (4/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 12.6% Complete (44/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.4 — Basic debugging tactics**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **306 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.5 — More debugging tactics](3_5_more_debugging_tactics.md)
