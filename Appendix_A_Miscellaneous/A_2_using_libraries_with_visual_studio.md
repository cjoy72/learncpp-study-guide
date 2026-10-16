# A.2 — Using libraries with Visual Studio

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** A.2 — Using libraries with Visual Studio
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 2 of 4 in *Appendix A: Miscellaneous Subjects & Libraries*)
> - **Overall Course Progress:** `[████████████████████]` **97.7%** (Lesson 342 of 350 | **8** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [A.1 — Static and dynamic libraries](A_1_static_and_dynamic_libraries.md) &nbsp;|&nbsp; 📋 **Chapter:** [Appendix A: Miscellaneous Subjects & Libraries](README.md) &nbsp;|&nbsp; ➡️ **Next:** [A.3 — Using libraries with Code::Blocks](A_3_using_libraries_with_codeblocks.md)

---

Source: [LearnCPP A.2](https://www.learncpp.com/cpp-tutorial/a2-using-libraries-with-visual-studio-2005-express/)

---

## Key Points

- **Steps to Link a Library**:
  1. Add header include path to `Additional Include Directories`.
  2. Add library directory path to `Additional Library Directories`.
  3. Add library filename (`.lib`) to `Additional Dependencies`.
  4. For dynamic libraries: Ensure `.dll` is copied to the same directory as the executable.

---

## Exercises

### Exercise 1: Three Required Settings
What are the three project settings in any C++ IDE needed to use a 3rd party static library?

<details>
<summary><b>Solution & Explanation</b></summary>

1. Include directories (for headers)
2. Library search directories (for `.lib`/`.a` files)
3. Linker dependencies (specifying the exact `.lib` or `.a` file name)
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (2/4 Lessons in Appendix A: Miscellaneous Subjects & Libraries)
[████████████████████] 97.7% Complete (342/350 Total Lessons in Course)
```

- **What you just studied:** You completed **A.2 — Using libraries with Visual Studio**.
- **Remaining in this chapter:** **2 lessons** remaining in *Appendix A: Miscellaneous Subjects & Libraries*.
- **Remaining in entire course:** **8 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [A.3 — Using libraries with Code::Blocks](A_3_using_libraries_with_codeblocks.md)
