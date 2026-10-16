# 25.5 — Early binding and late binding

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.5 — Early binding and late binding
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **41.7%** (Lesson 5 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **87.7%** (Lesson 307 of 350 | **43** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.4 — Virtual destructors, virtual assignment, and overriding virtualization](25_4_virtual_destructors_virtual_assignment_and_overriding_virtualization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.6 — The virtual table](25_6_the_virtual_table.md)

---

Source: [LearnCPP 25.5](https://www.learncpp.com/cpp-tutorial/early-binding-and-late-binding/)

---

## Key Points

- **Binding**:
  - The process of connecting function calls to the actual function definition / machine code instructions.
- **Early Binding (Static Binding / Compile-Time)**:
  - Occurs at compile/link time. The compiler directly writes the target function's memory address into the executable.
  - Used for normal non-virtual function calls.
  - Fastest execution (zero dispatch overhead, can be inlined).
- **Late Binding (Dynamic Binding / Runtime)**:
  - Occurs at runtime. The target function to call is determined while the program is running (via function pointers or virtual tables).
  - Used for virtual function calls.
  - Offers flexibility at the cost of a slight pointer indirection overhead.

---

## Exercises

### Exercise 1: Identify Binding Type
Does calling a normal non-virtual member function `p.print()` use early binding or late binding?

<details>
<summary><b>Solution & Explanation</b></summary>

**Early binding** (static binding). The compiler knows the exact address of the function at compile-time.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 41.7% Complete (5/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 87.7% Complete (307/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.5 — Early binding and late binding**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **43 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.6 — The virtual table](25_6_the_virtual_table.md)
