# 27.2 — Basic exception handling

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.2 — Basic exception handling
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.2%** (Lesson 2 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[██████████████████░░]` **92.3%** (Lesson 323 of 350 | **27** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.1 — The need for exceptions](27_1_the_need_for_exceptions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.3 — Exceptions, functions, and stack unwinding](27_3_exceptions_functions_and_stack_unwinding.md)

---

Source: [LearnCPP 27.2](https://www.learncpp.com/cpp-tutorial/basic-exception-handling/)

---

## Key Points

- **The Three Keywords**:
  1. `throw`: Signals an error by throwing an exception object: `throw -1;` or `throw std::runtime_error("fail");`.
  2. `try`: Encloses code that might throw an exception.
  3. `catch`: Catches and handles exceptions of a matching type.
- **No Implicit Conversions**:
  - Catch handlers do **not perform implicit type conversions**! A `catch(double)` will NOT catch a thrown `int`!
  - Derived-to-base conversions are permitted.

---

## Code Examples

### Example 1: Basic Try-Throw-Catch
```cpp
#include <iostream>
#include <cmath>

double mySqrt(double x)
{
    if (x < 0.0)
        throw "Cannot take square root of negative number"; // Throw C-style string

    return std::sqrt(x);
}

int main()
{
    try
    {
        std::cout << mySqrt(-4.0) << '
';
    }
    catch (const char* exception)
    {
        std::cout << "Error: " << exception << '
';
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Type Matching Trap
If a function executes `throw 42;`, which catch block handles it?
```cpp
catch (double d) { ... } // Block A
catch (int i) { ... }    // Block B
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Block B (`catch (int i)`)**. Exception matching requires exact type equivalence; `int` will not be implicitly converted to `double`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.2% Complete (2/11 Lessons in Chapter 27: Exceptions)
[██████████████████░░] 92.3% Complete (323/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.2 — Basic exception handling**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **27 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.3 — Exceptions, functions, and stack unwinding](27_3_exceptions_functions_and_stack_unwinding.md)
