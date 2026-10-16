# 27.5 — Exceptions, classes, and inheritance

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.5 — Exceptions, classes, and inheritance
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **45.5%** (Lesson 5 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **93.1%** (Lesson 326 of 350 | **24** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.4 — Uncaught exceptions and catch-all handlers](27_4_uncaught_exceptions_and_catch_all_handlers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.6 — Rethrowing exceptions](27_6_rethrowing_exceptions.md)

---

Source: [LearnCPP 27.5](https://www.learncpp.com/cpp-tutorial/exceptions-classes-and-inheritance/)

---

## Key Points

- **Standard Exception Hierarchy (`<stdexcept>`)**:
  - All standard exceptions derive from base class **`std::exception`**.
  - Common derived types: `std::runtime_error`, `std::logic_error`, `std::out_of_range`, `std::bad_alloc`.
  - Member function: `virtual const char* what() const noexcept;` returns an explanatory C-string.
- **Catch by Const Reference**:
  - **Always catch exceptions by const reference** (`catch (const std::exception& e)`):
    1. Prevents expensive copying.
    2. **Prevents object slicing** of derived exception classes!
- **Catch Order for Inherited Exceptions**:
  - Handlers for derived exception types **must be listed before** handlers for base exception types!

---

## Code Examples

### Example 1: Catching Standard Exceptions by Const Reference
```cpp
#include <iostream>
#include <stdexcept>

void test()
{
    throw std::runtime_error("Database connection lost");
}

int main()
{
    try
    {
        test();
    }
    catch (const std::exception& e) // Polymorphic catch by const ref!
    {
        std::cerr << "Caught exception: " << e.what() << '
';
    }
    return 0;
}
```

---

## Exercises

### Exercise 1: Catch Order Hazard
What happens if `catch (const std::exception& e)` is placed BEFORE `catch (const std::runtime_error& e)`?

<details>
<summary><b>Solution & Explanation</b></summary>

Because `std::runtime_error` derives from `std::exception`, the base class handler matches first, intercepting the exception. The specific `std::runtime_error` handler will never execute.
</details>

---

### Exercise 2: Why Catch by Reference?
What bug occurs if an exception is caught by value (`catch (std::exception e)`)?

<details>
<summary><b>Solution & Explanation</b></summary>

**Object slicing**. If a derived exception like `std::runtime_error` is thrown, catching by value slices off the derived portion, reducing it to a pure `std::exception`, and calling `e.what()` may lose the custom error message.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 45.5% Complete (5/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 93.1% Complete (326/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.5 — Exceptions, classes, and inheritance**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **24 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.6 — Rethrowing exceptions](27_6_rethrowing_exceptions.md)
