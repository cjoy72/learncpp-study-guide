# 27.1 — The need for exceptions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.1 — The need for exceptions
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.1%** (Lesson 1 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[██████████████████░░]` **92.0%** (Lesson 322 of 350 | **28** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.x — Chapter 26 summary and quiz](../Chapter_26_Templates_and_Classes/26_x_chapter_26_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.2 — Basic exception handling](27_2_basic_exception_handling.md)

---

Source: [LearnCPP 27.1](https://www.learncpp.com/cpp-tutorial/the-need-for-exceptions/)

---

## Key Points

- **Limitations of Return Codes**:
  - Return codes clutter normal control flow with repetitive `if (error)` checks.
  - Some functions (like constructors and operator overloads) **have no return type** and cannot return error codes!
  - Return codes can be accidentally ignored by callers.
- **Exceptions**:
  - Separate error detection (throw) from error handling (catch).
  - Cannot be silently ignored: an unhandled exception terminates the program.
  - Stack unwinding automatically destroys local objects up the call stack to prevent resource leaks.

---

## Exercises

### Exercise 1: Constructor Error Reporting
Why are exceptions the standard method for reporting failures inside class constructors?

<details>
<summary><b>Solution & Explanation</b></summary>

Constructors do not have a return value, so they cannot return an error code. Throwing an exception halts object construction immediately and signals failure to the caller before an invalid object state can be used.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 9.1% Complete (1/11 Lessons in Chapter 27: Exceptions)
[██████████████████░░] 92.0% Complete (322/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.1 — The need for exceptions**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **28 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.2 — Basic exception handling](27_2_basic_exception_handling.md)
