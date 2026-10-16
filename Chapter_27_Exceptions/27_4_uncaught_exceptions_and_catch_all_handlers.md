# 27.4 — Uncaught exceptions and catch-all handlers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.4 — Uncaught exceptions and catch-all handlers
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **36.4%** (Lesson 4 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **92.9%** (Lesson 325 of 350 | **25** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.3 — Exceptions, functions, and stack unwinding](27_3_exceptions_functions_and_stack_unwinding.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.5 — Exceptions, classes, and inheritance](27_5_exceptions_classes_and_inheritance.md)

---

Source: [LearnCPP 27.4](https://www.learncpp.com/cpp-tutorial/uncaught-exceptions-catch-all-handlers/)

---

## Key Points

- **Uncaught Exceptions**:
  - If an exception reaches the top of the call stack (`main()`) without finding a matching catch handler, the program calls `std::terminate()`, which calls `std::abort()` to terminate immediately.
  - Stack unwinding may or may not occur for uncaught exceptions!
- **Catch-All Handler (`catch(...)`)**:
  - Syntax: `catch (...) { ... }` (three dots / ellipsis).
  - Catches **any exception of any type**.
  - Must be placed **last** in a chain of catch handlers.

---

## Code Examples

### Example 1: Catch-All Handler
```cpp
#include <iostream>

int main()
{
    try
    {
        throw 3.14; // Throws double
    }
    catch (int)
    {
        std::cout << "Caught int
";
    }
    catch (...) // Catch-all: handles any unhandled type!
    {
        std::cout << "Caught an unknown exception!
";
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Catch-All Handler Placement
Why must `catch (...)` always be placed at the very end of a sequence of `catch` blocks?

<details>
<summary><b>Solution & Explanation</b></summary>

Catch blocks are evaluated in top-to-bottom order. Because `catch (...)` matches all exception types, placing it first would intercept every exception, rendering all subsequent specific catch blocks unreachable (dead code).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 36.4% Complete (4/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 92.9% Complete (325/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.4 — Uncaught exceptions and catch-all handlers**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **25 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.5 — Exceptions, classes, and inheritance](27_5_exceptions_classes_and_inheritance.md)
