# 24.8 — Hiding inherited functionality

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.8 — Hiding inherited functionality
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 8 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **85.7%** (Lesson 300 of 350 | **50** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.7 — Calling inherited functions and overriding behavior](24_7_calling_inherited_functions_and_overriding_behavior.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.9 — Multiple inheritance](24_9_multiple_inheritance.md)

---

Source: [LearnCPP 24.8](https://www.learncpp.com/cpp-tutorial/hiding-inherited-functionality/)

---

## Key Points

- **Changing Member Access with `using`**:
  - A derived class can change an inherited `protected` member to `public` (or vice versa) in its definition:
    - `using Base::m_value;`
- **Deleting Inherited Functions**:
  - Can mark an inherited function `= delete` in the derived class to prevent calling it on derived objects:
    - `void doSomething() = delete;`

---

## Exercises

### Exercise 1: Bypass Risk
If a derived class marks an inherited function `= delete`, can a caller still bypass this and call the base version?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** A caller can cast the derived reference to a base reference (`static_cast<Base&>(derived).doSomething()`) and invoke the base function.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (8/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 85.7% Complete (300/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.8 — Hiding inherited functionality**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **50 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.9 — Multiple inheritance](24_9_multiple_inheritance.md)
