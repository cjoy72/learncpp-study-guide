# 27.7 — Function try blocks

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.7 — Function try blocks
> - **Chapter Progress:** `[█████████████░░░░░░░]` **63.6%** (Lesson 7 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **93.7%** (Lesson 328 of 350 | **22** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.6 — Rethrowing exceptions](27_6_rethrowing_exceptions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.8 — Exception dangers and downsides](27_8_exception_dangers_and_downsides.md)

---

Source: [LearnCPP 27.7](https://www.learncpp.com/cpp-tutorial/function-try-blocks/)

---

## Key Points

- **Function Try Blocks**:
  - Encloses the entire body of a function (including the constructor's member initializer list) in a try-catch construct.
- **Primary Use Case**:
  - Catching exceptions thrown by base class constructors or member initializers in a derived class constructor!
- **Critical Invariant for Constructors**:
  - If a constructor's function-try-block catches an exception, it **cannot absorb or swallow the exception**.
  - If the catch block reaches its end without explicitly throwing, the runtime **automatically rethrows** the exception! (Because a failed constructor means the object was not created).

---

## Code Examples

### Example 1: Function Try Block in a Constructor
```cpp
#include <iostream>
#include <stdexcept>

class Member
{
public:
    Member() { throw std::runtime_error("Member initialization failed"); }
};

class Owner
{
private:
    Member m_member;

public:
    // Function try block wrapping member initializer list:
    Owner() try : m_member{}
    {
    }
    catch (const std::exception& e)
    {
        std::cerr << "Caught in Owner constructor: " << e.what() << '
';
        // Exception automatically rethrows at the end of this block!
    }
};

int main()
{
    try { Owner o; }
    catch (...) { std::cerr << "Caught in main
"; }
    return 0;
}
```

---

## Exercises

### Exercise 1: Automatic Rethrow
Can a constructor's function-try-block catch an exception from a member initializer, print a warning, and allow object creation to succeed normally?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** In C++, if an exception is caught in a constructor's function-try-block, the runtime automatically rethrows the exception if the catch block does not do so explicitly. An object whose construction fails cannot be allowed to exist.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 63.6% Complete (7/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 93.7% Complete (328/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.7 — Function try blocks**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **22 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.8 — Exception dangers and downsides](27_8_exception_dangers_and_downsides.md)
