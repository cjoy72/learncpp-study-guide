# 24.9 — Multiple inheritance

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.9 — Multiple inheritance
> - **Chapter Progress:** `[██████████████████░░]` **90.0%** (Lesson 9 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **86.0%** (Lesson 301 of 350 | **49** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.8 — Hiding inherited functionality](24_8_hiding_inherited_functionality.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.x — Chapter 24 summary and quiz](24_x_chapter_24_summary_and_quiz.md)

---

Source: [LearnCPP 24.9](https://www.learncpp.com/cpp-tutorial/multiple-inheritance/)

---

## Key Points

- **Multiple Inheritance**:
  - A derived class can inherit from more than one base class:
    - `class Copier : public Printer, public Scanner { ... };`
- **Problems**:
  - Naming collisions: If both base classes define `void reset()`, calling `copier.reset()` is ambiguous!
  - **The Diamond Problem**: If class D inherits from B and C, and both B and C inherit from A, class D gets **two independent copies of A**! (Solved using virtual base classes in Chapter 25).

---

## Exercises

### Exercise 1: Ambiguity Resolution
If both `Printer` and `Scanner` define `void powerOn()`, how do you call `Printer`'s version on a `Copier c`?

<details>
<summary><b>Solution & Explanation</b></summary>

`c.Printer::powerOn();`
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.0% Complete (9/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 86.0% Complete (301/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.9 — Multiple inheritance**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **49 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.x — Chapter 24 summary and quiz](24_x_chapter_24_summary_and_quiz.md)
