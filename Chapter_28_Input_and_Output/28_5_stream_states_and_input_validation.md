# 28.5 — Stream states and input validation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.5 — Stream states and input validation
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 5 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **96.3%** (Lesson 337 of 350 | **13** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.4 — Stream classes for strings](28_4_stream_classes_for_strings.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.6 — Basic file I/O](28_6_basic_file_io.md)

---

Source: [LearnCPP 28.5](https://www.learncpp.com/cpp-tutorial/stream-states-and-input-validation/)

---

## Key Points

- **Stream State Flags (`std::ios_base::iostate`)**:
  - `goodbit`: No errors, stream healthy (`stream.good()`).
  - `eofbit`: Reached end-of-file / end of stream (`stream.eof()`).
  - `failbit`: Non-fatal extraction formatting error, e.g. text when number expected (`stream.fail()`).
  - `badbit`: Fatal unrecoverable I/O error (`stream.bad()`).
- **Clearing and Resetting**:
  - `stream.clear()`: Clears all error flags, restoring `goodbit`.
  - `stream.setstate(flag)`: Sets specific error flag.

---

## Exercises

### Exercise 1: Difference Between `failbit` and `badbit`
What is the difference between `failbit` and `badbit`?

<details>
<summary><b>Solution & Explanation</b></summary>

`failbit` indicates a recoverable formatting error (e.g. attempting to read an `int` when the user typed letters). `badbit` indicates an unrecoverable low-level I/O failure (e.g. hardware read failure or corrupted stream buffer).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (5/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 96.3% Complete (337/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.5 — Stream states and input validation**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **13 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.6 — Basic file I/O](28_6_basic_file_io.md)
