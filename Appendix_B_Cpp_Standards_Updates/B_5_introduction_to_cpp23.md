# B.5 — Introduction to C++23

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** B.5 — Introduction to C++23
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 5 of 5 in *Appendix B: C++ Standards & Updates (C++11 to C++23)*)
> - **Overall Course Progress:** `[████████████████████]` **99.7%** (Lesson 349 of 350 | **1** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [B.4 — Introduction to C++20](B_4_introduction_to_cpp20.md) &nbsp;|&nbsp; 📋 **Chapter:** [Appendix B: C++ Standards & Updates (C++11 to C++23)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [C.1 — The end?](../Appendix_C_Conclusion/C_1_the_end.md)

---

Source: [LearnCPP B.5](https://www.learncpp.com/cpp-tutorial/introduction-to-c23/)

---

## Key Points

- **Major Features**:
  - `std::print` and `std::println`: Safe, high-performance formatted output without iostream overhead.
  - `std::expected`: Monadic error handling alternative to exceptions.
  - Explicit object parameter ("deducing this").
  - Multidimensional subscript operator (`operator[]` with multiple arguments).
  - `std::to_underlying` for enums.
  - `std::stacktrace`.

---

## Exercises

### Exercise 1: `std::println`
What makes `std::println` from C++23 superior to `std::cout << ... << '
'`?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::println` uses Python-style format strings (`"{}"`), is completely type-safe, eliminates stream manipulator verbosity, avoids iostream locale synchronization overhead, and is significantly faster.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (5/5 Lessons in Appendix B: C++ Standards & Updates (C++11 to C++23))
[████████████████████] 99.7% Complete (349/350 Total Lessons in Course)
```

- **What you just studied:** You completed **B.5 — Introduction to C++23**.
- **Remaining in this chapter:** **0 lessons** remaining in *Appendix B: C++ Standards & Updates (C++11 to C++23)*.
- **Remaining in entire course:** **1 lesson** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [C.1 — The end?](../Appendix_C_Conclusion/C_1_the_end.md)
