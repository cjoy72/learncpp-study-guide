# 27.6 — Rethrowing exceptions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.6 — Rethrowing exceptions
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **54.5%** (Lesson 6 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **93.4%** (Lesson 327 of 350 | **23** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.5 — Exceptions, classes, and inheritance](27_5_exceptions_classes_and_inheritance.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.7 — Function try blocks](27_7_function_try_blocks.md)

---

Source: [LearnCPP 27.6](https://www.learncpp.com/cpp-tutorial/rethrowing-exceptions/)

---

## Key Points

- **Why Rethrow?**:
  - A function may need to log an error or clean up local state, but still allow higher-level callers to handle the exception.
- **How to Rethrow**:
  - Use `throw;` with **no operand** inside a `catch` block.
  - **Do NOT write `throw e;`**:
    - `throw e;` creates a brand-new copy and causes **object slicing** if `e` was caught via a base class reference!
    - `throw;` preserves the original dynamic type and original call-site information.

---

## Code Examples

### Example 1: Safe Rethrowing with `throw;`
```cpp
#include <iostream>
#include <stdexcept>

void process()
{
    try
    {
        throw std::runtime_error("Disk read error");
    }
    catch (const std::exception& e)
    {
        std::cerr << "Logged locally: " << e.what() << '
';
        throw; // Safely rethrows the exact same exception to caller!
    }
}

int main()
{
    try
    {
        process();
    }
    catch (const std::exception& e)
    {
        std::cerr << "Handled in main: " << e.what() << '
';
    }
    return 0;
}
```

---

## Exercises

### Exercise 1: `throw;` vs `throw e;`
Explain why writing `throw;` is safer than `throw e;` inside `catch (const BaseException& e)`.

<details>
<summary><b>Solution & Explanation</b></summary>

If the actual thrown exception was `DerivedException`, `throw e;` creates a new exception object using the static type `BaseException`, slicing off `DerivedException`'s data and virtual table. Bare `throw;` rethrows the exact original polymorphic exception object without slicing.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 54.5% Complete (6/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 93.4% Complete (327/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.6 — Rethrowing exceptions**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **23 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.7 — Function try blocks](27_7_function_try_blocks.md)
