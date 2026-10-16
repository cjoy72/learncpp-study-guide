# 8.12 — Halts (exiting your program early)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.12 — Halts (exiting your program early)
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 12 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **32.9%** (Lesson 115 of 350 | **235** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.11 — Break and continue](8_11_break_and_continue.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.13 — Introduction to random number generation](8_13_introduction_to_random_number_generation.md)

---

Source: [LearnCPP 8.12](https://www.learncpp.com/cpp-tutorial/halts-exiting-your-program-early/)

---

## Key Points

- **Halt**: A flow control statement (implemented as a function in `<cstdlib>`) that terminates the entire program immediately.
- **Normal Termination (`std::exit()`)**:
  - Called implicitly when `main()` returns, or explicitly via `std::exit(status_code)`.
  - Destroys objects with **static storage duration** and flushes/closes C files, then returns `status_code` to the OS.
  - **WARNING**: Calling `std::exit()` explicitly **does NOT clean up local variables** in the current function or up the call stack!
- **`std::atexit()`**: Registers one or more cleanup functions (taking no parameters and returning `void`) to be called automatically when `std::exit()` is invoked (in reverse order of registration).
- **Multi-Threaded Quick Exit**: `std::quick_exit()` and `std::at_quick_exit()` terminate normally without cleaning up static objects (preventing crashes if other threads are still accessing them).
- **Abnormal Termination (`std::abort()` and `std::terminate()`)**:
  - `std::abort()` terminates the program abnormally (indicating an unrecoverable runtime error) without doing **any** cleanup.
  - `std::terminate()` is called implicitly when an exception goes unhandled; by default, it calls `std::abort()`.
- **Best Practice**: Almost never use explicit halts (`std::exit()` / `std::abort()`). Prefer returning normally from `main()` or using **exceptions** so local objects are properly destroyed.

---

## Code Examples

### Example 1: Registering Cleanup with `std::atexit()` and `std::exit()`
```cpp
#include <cstdlib> // for std::exit() and std::atexit()
#include <iostream>

void cleanup()
{
    std::cout << "cleanup!\n";
}

int main()
{
    // Register cleanup() to be called automatically when std::exit() runs
    std::atexit(cleanup); // Pass function name without parentheses

    std::cout << 1 << '\n';

    std::exit(0); // Terminates program; invokes cleanup() then exits to OS

    // Never executes:
    std::cout << 2 << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: `return` from `main()` vs. `std::exit()`
What is the critical difference regarding local variables between returning from `main()` and calling `std::exit(0)` directly inside a function?

<details>
<summary><b>Solution & Explanation</b></summary>

When `main()` returns normally, all local variables and function parameters on the call stack are properly destroyed before `std::exit()` is implicitly called. When `std::exit(0)` is called explicitly, the call stack is **not** unwound and **no local variables are destroyed**, which can leak resources or skip important destructor logic.
</details>

---

### Exercise 2: Multiple `std::atexit()` Handlers Order
If you register `std::atexit(firstCleanup);` followed by `std::atexit(secondCleanup);` in `main()`, in what order do they execute when the program exits?

<details>
<summary><b>Solution & Explanation</b></summary>

They execute in **reverse order of registration**: `secondCleanup()` runs first, followed by `firstCleanup()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (12/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 32.9% Complete (115/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.12 — Halts (exiting your program early)**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **235 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.13 — Introduction to random number generation](8_13_introduction_to_random_number_generation.md)
