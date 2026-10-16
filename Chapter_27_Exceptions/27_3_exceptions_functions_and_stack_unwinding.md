# 27.3 — Exceptions, functions, and stack unwinding

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.3 — Exceptions, functions, and stack unwinding
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **27.3%** (Lesson 3 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **92.6%** (Lesson 324 of 350 | **26** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.2 — Basic exception handling](27_2_basic_exception_handling.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.4 — Uncaught exceptions and catch-all handlers](27_4_uncaught_exceptions_and_catch_all_handlers.md)

---

Source: [LearnCPP 27.3](https://www.learncpp.com/cpp-tutorial/exceptions-functions-and-stack-unwinding/)

---

## Key Points

- **Stack Unwinding**:
  - When an exception is thrown, the runtime searches the current function for an enclosing `try` block with a matching `catch`.
  - If none is found, the current function terminates immediately, its local variables are destroyed (destructors run), and control pops up to the calling function.
  - This process repeats up the call stack until a matching catch handler is found.
- **RAII Integration**:
  - Because stack unwinding calls destructors for all local objects on popped stack frames, smart pointers and RAII objects clean up their resources automatically during an exception!

---

## Code Examples

### Example 1: Stack Unwinding in Action
```cpp
#include <iostream>

struct Tracker
{
    ~Tracker() { std::cout << "Tracker destroyed during stack unwinding!
"; }
};

void f3()
{
    Tracker t;
    throw 1; // Throws exception; t's destructor runs immediately!
}

void f2() { f3(); }
void f1() { f2(); }

int main()
{
    try
    {
        f1();
    }
    catch (int)
    {
        std::cout << "Caught exception in main()
";
    }
    return 0;
}
```

---

## Exercises

### Exercise 1: Raw Pointer Leak during Unwinding
What happens if a function dynamically allocates memory with `int* p = new int[50];` and an exception is thrown before `delete[] p;`?

<details>
<summary><b>Solution & Explanation</b></summary>

Stack unwinding pops the pointer variable `p` off the stack without freeing the dynamic memory it points to, causing a memory leak. Using `std::unique_ptr` ensures memory is freed during unwinding.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 27.3% Complete (3/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 92.6% Complete (324/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.3 — Exceptions, functions, and stack unwinding**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **26 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.4 — Uncaught exceptions and catch-all handlers](27_4_uncaught_exceptions_and_catch_all_handlers.md)
