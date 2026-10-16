# 28.1 — Input and output (I/O) streams

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.1 — Input and output (I/O) streams
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 1 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **95.1%** (Lesson 333 of 350 | **17** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.x — Chapter 27 summary and quiz](../Chapter_27_Exceptions/27_x_chapter_27_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.2 — Input with istream](28_2_input_with_istream.md)

---

Source: [LearnCPP 28.1](https://www.learncpp.com/cpp-tutorial/input-and-output-io-streams/)

---

## Key Points

- **Streams**:
  - A stream is a unidirectional abstraction representing a sequence of bytes moving from a source (producer) to a sink (consumer).
  - Input stream: Bytes flow from device (keyboard, disk file, network socket) into memory.
  - Output stream: Bytes flow from memory to device (screen, printer, file).
- **The Stream Class Hierarchy**:
  - Base class: `std::ios_base` (general flags, formatting).
  - Virtual base: `std::ios` (buffer management, state flags).
  - `std::istream`: Formatted input (`operator>>`).
  - `std::ostream`: Formatted output (`operator<<`).
  - `std::iostream`: Inherits from both `istream` and `ostream` for bidirectional I/O.
- **Standard Streams**:
  - `std::cin`: Standard input (buffered).
  - `std::cout`: Standard output (buffered).
  - `std::cerr`: Standard error (unbuffered, immediate flush).
  - `std::clog`: Standard log (buffered error logging).

---

## Exercises

### Exercise 1: `std::cerr` vs `std::cout`
Why should error diagnostics be printed to `std::cerr` instead of `std::cout`?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::cerr` is unbuffered, ensuring error messages are flushed and displayed immediately before a potential crash. Additionally, in terminal environments, `std::cout` can be redirected to a file while `std::cerr` remains visible in the console.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (1/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 95.1% Complete (333/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.1 — Input and output (I/O) streams**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **17 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.2 — Input with istream](28_2_input_with_istream.md)
