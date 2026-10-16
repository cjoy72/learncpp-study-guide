# 20.2 — The stack and the heap

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.2 — The stack and the heap
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 2 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **72.6%** (Lesson 254 of 350 | **96** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.1 — Function Pointers](20_1_function_pointers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.3 — Recursion](20_3_recursion.md)

---

A running C++ program's memory is divided into five segments: **Code/Text** (compiled instructions), **BSS** (zero-initialized globals/statics), **Data** (initialized globals/statics), **Heap** (dynamic variables), and **Call Stack** (active functions & local variables).

## Key Points

- **The Heap (Free Store)**:
  - Used by `new` / `delete`. Large memory pool (gigabytes).
  - Allocation is slower; accessed indirectly via pointers; stays allocated until explicitly deleted (risk of memory leaks).
- **The Call Stack**:
  - A **LIFO (Last-In, First-Out)** data structure tracked by the CPU's **stack pointer (SP)** register.
  - Calling a function **pushes** a **stack frame** (return address, arguments, local variables, saved registers).
  - Returning from a function **pops** (unwinds) the stack frame by moving the stack pointer back—making stack allocation/deallocation extremely fast.
- **Stack Overflow**:
  - Stack memory is small (typically 1 MB on Windows, 8 MB on Linux).
  - Allocating huge local arrays or infinite/deeply nested function calls exhausts the stack, causing an OS access violation crash.

---

## Code Examples

### Example 1: Visualizing Call Stack Frames vs Heap Allocation

```cpp
#include <iostream>

int multiply(int a, int b)
{
    // Stack frame for multiply() is on top of main()
    int product{ a * b };
    return product;
} // multiply() stack frame popped here

int main()
{
    int localVal{ 6 };                   // Allocated on the call stack
    int* heapArr{ new int[1000000]{} };  // Large array safely allocated on the heap

    heapArr[0] = multiply(localVal, 7);
    std::cout << "Result: " << heapArr[0] << '\n';

    delete[] heapArr;                    // Free heap memory
    return 0;
}
```

---

## Exercises

### Exercise 1: Trace the Call Stack
Given the program below, list the active stack frames on the call stack (from top to bottom) when execution reaches `// Point X`:
```cpp
void bar(int z)
{
    // Point X
}

void foo(int y)
{
    bar(y + 1);
}

int main()
{
    foo(10);
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

From top of the stack (most recently pushed) to bottom:
1. `bar(int z = 11)`
2. `foo(int y = 10)`
3. `main()`

When `bar()` finishes, it is popped off, returning to `foo()`, which then pops and returns to `main()`.
</details>

---

### Exercise 2: Stack vs Heap Comparison
State two reasons why the stack is faster than the heap, and one scenario where you *must* use the heap instead of the stack.

<details>
<summary><b>Solution & Explanation</b></summary>

- **Why the stack is faster**:
  1. Allocating/deallocating stack memory just moves the CPU's stack pointer register (`SP`), whereas heap allocation searches a free-list for an available block.
  2. Stack variables are accessed directly at known offsets from the frame pointer, whereas heap objects require pointer indirection (`*ptr`).
- **When the heap is required**:
  - When allocating a very large object/array (e.g., tens of megabytes) that would overflow the stack, or when the size/lifetime is determined dynamically at runtime and must outlive the function that created it.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (2/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 72.6% Complete (254/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.2 — The stack and the heap**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **96 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.3 — Recursion](20_3_recursion.md)
