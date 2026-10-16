# 27.8 — Exception dangers and downsides

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.8 — Exception dangers and downsides
> - **Chapter Progress:** `[███████████████░░░░░]` **72.7%** (Lesson 8 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **94.0%** (Lesson 329 of 350 | **21** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.7 — Function try blocks](27_7_function_try_blocks.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.9 — Exception specifications and noexcept](27_9_exception_specifications_and_noexcept.md)

---

Source: [LearnCPP 27.8](https://www.learncpp.com/cpp-tutorial/exception-dangers-and-downsides/)

---

## Key Points

- **Dangers**:
  1. **Resource leaks**: If resources are managed by raw pointers instead of RAII smart pointers.
  2. **Exceptions in Destructors**: **Never throw an exception from a destructor!** If an exception is already active during stack unwinding and a destructor throws another exception, the runtime calls `std::terminate()` immediately!
- **Exception Safety Guarantees**:
  - **Basic Guarantee**: No resources are leaked, objects remain in valid (though possibly altered) state.
  - **Strong Guarantee**: Operation succeeds, or if it fails, state rolls back to exactly what it was before the call (transactional).
  - **Nothrow (`noexcept`) Guarantee**: Operation is guaranteed never to throw.

---

## Exercises

### Exercise 1: Why Destructors Must Not Throw
Why does throwing an exception from a destructor trigger `std::terminate()` during stack unwinding?

<details>
<summary><b>Solution & Explanation</b></summary>

C++ can only handle one active propagating exception at a time. If an exception is being handled and a destructor throws a second unhandled exception, C++ cannot handle both simultaneously and aborts the entire program immediately via `std::terminate()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 72.7% Complete (8/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 94.0% Complete (329/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.8 — Exception dangers and downsides**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **21 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.9 — Exception specifications and noexcept](27_9_exception_specifications_and_noexcept.md)
