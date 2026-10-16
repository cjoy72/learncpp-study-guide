# 19.1 — Dynamic memory allocation with new and delete

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.1 — Dynamic memory allocation with new and delete
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.7%** (Lesson 1 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **70.6%** (Lesson 247 of 350 | **103** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [18.x — Chapter 18 Comprehensive Exercises](../Chapter_18_Iterators_and_Algorithms/18_x_chapter_18_comprehensive_exercises.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.2 — Dynamically allocating arrays](19_2_dynamically_allocating_arrays.md)

---

C++ supports three memory allocation types: **static** (global/static variables), **automatic** (parameters/local variables on the stack), and **dynamic** (allocated at runtime from the **heap**).

## Key Points

- **Why Dynamic Allocation?**: Stack memory is small (often 1–8 MB) and requires compile-time sizes. The **heap** can be gigabytes in size and supports runtime-determined sizes.
- **`new` Operator**: Allocates a single object on the heap and returns a pointer to its address:
  - `int* ptr{ new int{ 42 } };` (uniform initialization).
- **`delete` Operator**: Returns the allocated memory back to the OS (`delete ptr;`). It does *not* destroy the pointer variable itself.
- **Dangling Pointers**: A pointer pointing to deallocated memory. Dereferencing or double-deleting a dangling pointer causes **undefined behavior**.
  - **Best Practice**: Set deleted pointers to `nullptr` unless they go out of scope immediately.
  - Deleting a `nullptr` is safe and does nothing (no `if (ptr)` check needed before `delete ptr;`).
- **`std::nothrow`**: If `new` fails, it throws `std::bad_alloc` by default. `new (std::nothrow) int` returns `nullptr` instead of throwing.
- **Memory Leaks**: Occur when a program loses the address of heap memory before deleting it (e.g., pointer goes out of scope, is reassigned to another address, or is overwritten by a second `new`).

---

## Code Examples

### Example 1: Allocating, Using, and Deleting a Single Variable

```cpp
#include <iostream>
#include <new> // for std::nothrow

int main()
{
    int* ptr{ new (std::nothrow) int{ 25 } };
    if (!ptr)
    {
        std::cerr << "Memory allocation failed!\n";
        return 1;
    }

    std::cout << "Allocated value: " << *ptr << '\n';
    *ptr = 50;
    std::cout << "Updated value:   " << *ptr << '\n';

    delete ptr;    // return memory to the OS
    ptr = nullptr; // prevent dangling pointer

    delete ptr;    // safe: deleting nullptr does nothing

    return 0;
}
```

---

## Exercises

### Exercise 1: Identify the Memory Bugs
Find all memory leaks or undefined behaviors in the snippet below and fix them:
```cpp
void buggyFunction()
{
    int x{ 10 };
    int* p1{ new int{ 5 } };
    p1 = &x;

    int* p2{ new int{ 20 } };
    delete p2;
    std::cout << *p2 << '\n';
    delete p2;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `p1 = &x;` overwrites the address of `new int{ 5 }` without deleting it (**memory leak**), and leaves `p1` pointing to a stack variable.
2. `*p2` after `delete p2;` dereferences a **dangling pointer** (UB).
3. The second `delete p2;` is a **double delete** (UB).

```cpp
#include <iostream>

void fixedFunction()
{
    int x{ 10 };
    int* p1{ new int{ 5 } };
    delete p1; // free heap memory before reassigning p1
    p1 = &x;
    std::cout << *p1 << '\n';

    int* p2{ new int{ 20 } };
    std::cout << *p2 << '\n'; // use before deleting
    delete p2;
    p2 = nullptr;
}

int main()
{
    fixedFunction();
    return 0;
}
```
</details>

---

### Exercise 2: Dynamic Struct Allocation
Define a `struct Point { double x{}; double y{}; };`. Dynamically allocate a `Point` initialized to `{ 3.5, -1.2 }`, print its members using `->`, and properly deallocate it.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct Point
{
    double x{};
    double y{};
};

int main()
{
    Point* pt{ new Point{ 3.5, -1.2 } };
    std::cout << "(" << pt->x << ", " << pt->y << ")\n";

    delete pt;
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 16.7% Complete (1/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 70.6% Complete (247/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.1 — Dynamic memory allocation with new and delete**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **103 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [19.2 — Dynamically allocating arrays](19_2_dynamically_allocating_arrays.md)
