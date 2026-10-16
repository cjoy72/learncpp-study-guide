# 25.6 — The virtual table

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.6 — The virtual table
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 6 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **88.0%** (Lesson 308 of 350 | **42** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.5 — Early binding and late binding](25_5_early_binding_and_late_binding.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.7 — Pure virtual functions, abstract base classes, and interface classes](25_7_pure_virtual_functions_abstract_base_classes_and_interface_classes.md)

---

Source: [LearnCPP 25.6](https://www.learncpp.com/cpp-tutorial/the-virtual-table/)

---

## Key Points

- **The Virtual Table (vtable)**:
  - A static lookup table of function pointers created by the compiler for every class containing virtual functions.
  - Each entry in the table points to the most-derived implementation of the virtual function for that class.
- **The Virtual Pointer (`*__vptr`)**:
  - A hidden pointer member automatically added to every instance of a class that has virtual functions.
  - Set by the constructor to point to the class's vtable.
- **Resolution Mechanism**:
  - When calling `ptr->virtualFunc()`:
    1. Dereferences `ptr` to get the object's `*__vptr`.
    2. Looks up the function pointer index in the vtable.
    3. Calls the function at that pointer address.

---

## Exercises

### Exercise 1: Memory Cost of Virtual Functions
What is the size increase of an object when virtual functions are added to its class definition?

<details>
<summary><b>Solution & Explanation</b></summary>

The object increases in size by the size of one pointer (the `*__vptr`), which is 8 bytes on a 64-bit platform, regardless of how many virtual functions the class contains.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (6/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 88.0% Complete (308/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.6 — The virtual table**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **42 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.7 — Pure virtual functions, abstract base classes, and interface classes](25_7_pure_virtual_functions_abstract_base_classes_and_interface_classes.md)
