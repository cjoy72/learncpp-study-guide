# 25.8 — Virtual base classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.8 — Virtual base classes
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 8 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **88.6%** (Lesson 310 of 350 | **40** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.7 — Pure virtual functions, abstract base classes, and interface classes](25_7_pure_virtual_functions_abstract_base_classes_and_interface_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.9 — Object slicing](25_9_object_slicing.md)

---

Source: [LearnCPP 25.8](https://www.learncpp.com/cpp-tutorial/virtual-base-classes/)

---

## Key Points

- **The Diamond Problem**:
  - Class `Scanner` and class `Printer` both inherit from `PoweredDevice`.
  - Class `Copier` inherits from both `Scanner` and `Printer`.
  - By default, `Copier` gets **two separate `PoweredDevice` subobjects**, causing ambiguity when accessing `PoweredDevice` members.
- **The Solution: Virtual Base Classes**:
  - Inherit using the `virtual` keyword:
    - `class Scanner : virtual public PoweredDevice`
    - `class Printer : virtual public PoweredDevice`
  - Ensures that **only a single shared instance** of `PoweredDevice` is inherited into `Copier`!
- **Initialization Rule**:
  - The most-derived class (`Copier`) is responsible for directly calling the virtual base class constructor in its member initializer list.

---

## Exercises

### Exercise 1: Solving the Diamond Problem
What keyword resolves the diamond problem in C++ multiple inheritance?

<details>
<summary><b>Solution & Explanation</b></summary>

The `virtual` keyword in the inheritance declaration (`class B : virtual public A`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (8/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 88.6% Complete (310/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.8 — Virtual base classes**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **40 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.9 — Object slicing](25_9_object_slicing.md)
