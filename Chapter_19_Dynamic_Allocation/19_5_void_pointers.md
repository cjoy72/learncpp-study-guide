# 19.5 — Void pointers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.5 — Void pointers
> - **Chapter Progress:** `[█████████████████░░░]` **83.3%** (Lesson 5 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **71.7%** (Lesson 251 of 350 | **99** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.4 — Pointers to pointers and dynamic multidimensional arrays](19_4_pointers_to_pointers_and_dynamic_multidimensional_arrays.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.x — Chapter 19 Comprehensive Exercises](19_x_chapter_19_comprehensive_exercises.md)

---

A **void pointer** (`void*`), also called a generic pointer, can point to an object of *any* non-const data type.

## Key Points

- **No Type Knowledge**: Because `void*` does not know the type or size of the object it points to:
  - You **cannot dereference** a `void*` directly (`*voidPtr` is a compile error).
  - You **cannot perform pointer arithmetic** on a `void*`.
  - You **should not `delete`** a `void*` directly (causes undefined behavior because the destructor and object size are unknown).
- **Explicit Casting Required**: Use `static_cast<T*>(voidPtr)` to convert the `void*` back to its concrete pointer type before dereferencing.
- **No `void&`**: Void references do not exist.
- **When to Use**: Rarely in modern C++. Prefer function overloading, templates, or `std::variant`/`std::any` to preserve compile-time type safety.

---

## Code Examples

### Example 1: Casting and Dereferencing `void*`

```cpp
#include <iostream>

enum class Type
{
    tInt,
    tDouble,
    tCString
};

void printValue(void* ptr, Type type)
{
    switch (type)
    {
    case Type::tInt:
        std::cout << *static_cast<int*>(ptr) << '\n';
        break;
    case Type::tDouble:
        std::cout << *static_cast<double*>(ptr) << '\n';
        break;
    case Type::tCString:
        // std::cout prints char* as a C-string without dereferencing
        std::cout << static_cast<char*>(ptr) << '\n';
        break;
    }
}

int main()
{
    int n{ 42 };
    double d{ 3.14 };
    char str[]{ "Hello void*" };

    printValue(&n, Type::tInt);
    printValue(&d, Type::tDouble);
    printValue(str, Type::tCString);

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
What’s the difference between a void pointer and a null pointer?

<details>
<summary><b>Solution & Explanation</b></summary>

- A **void pointer** (`void*`) refers to the **type** of the pointer: it can point to an object of any data type, but does not know what type of object it points to (and must be explicitly cast before dereferencing).
- A **null pointer** (`nullptr`) refers to the **value (address)** stored in the pointer: a pointer of *any* type that does not point to a valid memory address.
- A void pointer can hold a null pointer value (`void* ptr{ nullptr };`).
</details>

---

### Exercise 2: Safe Deletion of Heap Object Held by `void*`
Suppose a `double` is allocated via `void* p{ new double{ 9.81 } };`. Write the code to print its value and safely deallocate it without undefined behavior.

<details>
<summary><b>Solution & Explanation</b></summary>

Cast `p` back to `double*` using `static_cast<double*>(p)` before both dereferencing and calling `delete`.

```cpp
#include <iostream>

int main()
{
    void* p{ new double{ 9.81 } };

    double* dPtr{ static_cast<double*>(p) };
    std::cout << *dPtr << '\n';

    delete dPtr; // safe: deletes as double*
    p = nullptr;

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 83.3% Complete (5/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 71.7% Complete (251/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.5 — Void pointers**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **99 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [19.x — Chapter 19 Comprehensive Exercises](19_x_chapter_19_comprehensive_exercises.md)
