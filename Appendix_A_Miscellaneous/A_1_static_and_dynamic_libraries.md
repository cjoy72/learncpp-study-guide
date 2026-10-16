# A.1 — Static and dynamic libraries

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** A.1 — Static and dynamic libraries
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 1 of 4 in *Appendix A: Miscellaneous Subjects & Libraries*)
> - **Overall Course Progress:** `[███████████████████░]` **97.4%** (Lesson 341 of 350 | **9** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.x — Chapter 28 summary and comprehensive exercises](../Chapter_28_Input_and_Output/28_x_chapter_28_summary_and_comprehensive_exercises.md) &nbsp;|&nbsp; 📋 **Chapter:** [Appendix A: Miscellaneous Subjects & Libraries](README.md) &nbsp;|&nbsp; ➡️ **Next:** [A.2 — Using libraries with Visual Studio](A_2_using_libraries_with_visual_studio.md)

---

Source: [LearnCPP A.1](https://www.learncpp.com/cpp-tutorial/a1-static-and-dynamic-libraries/)

---

## Key Points

- **Static Libraries (`.lib`, `.a`)**:
  - Precompiled object code bundled into an archive.
  - Linked directly into the executable file at link time.
  - **Pros**: Self-contained executable, no external dependency files required at runtime.
  - **Cons**: Larger binary executable size; updating the library requires recompiling/relinking the application.
- **Dynamic (Shared) Libraries (`.dll`, `.so`, `.dylib`)**:
  - Loaded into memory when the program launches or on-demand at runtime.
  - **Pros**: Multiple applications can share a single copy in memory; library can be updated without recompiling the executable.
  - **Cons**: Requires external DLL/.so file distributed alongside the executable; risks "DLL hell" / missing dependency errors if missing.

---

## Exercises

### Exercise 1: Static vs Dynamic Trade-offs
When would you choose a static library over a dynamic library?

<details>
<summary><b>Solution & Explanation</b></summary>

Choose a static library when you want a standalone single-binary deployment without worrying about missing runtime DLL/.so dependencies or version incompatibilities on the end user's machine.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (1/4 Lessons in Appendix A: Miscellaneous Subjects & Libraries)
[███████████████████░] 97.4% Complete (341/350 Total Lessons in Course)
```

- **What you just studied:** You completed **A.1 — Static and dynamic libraries**.
- **Remaining in this chapter:** **3 lessons** remaining in *Appendix A: Miscellaneous Subjects & Libraries*.
- **Remaining in entire course:** **9 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [A.2 — Using libraries with Visual Studio](A_2_using_libraries_with_visual_studio.md)
