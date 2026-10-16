# 22.5 — std::unique_ptr

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.5 — std::unique_ptr
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 5 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **80.3%** (Lesson 281 of 350 | **69** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.4 — std::move](22_4_std_move.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.6 — std::shared_ptr](22_6_std_shared_ptr.md)

---

Source: [LearnCPP 22.5](https://www.learncpp.com/cpp-tutorial/stdunique_ptr/)

---

## Key Points

- **`std::unique_ptr` (`<memory>`)**:
  - The default smart pointer for managing dynamically allocated objects with **exclusive, single ownership**.
  - Automatically deletes the managed object when the `std::unique_ptr` goes out of scope.
  - Zero overhead: has the exact same memory footprint and performance as a raw pointer!
- **Copying is Disabled**:
  - Copy constructor and copy assignment are **deleted** (`= delete`).
  - Ownership can only be transferred via **move semantics** (`std::move`).
- **Creation via `std::make_unique` (C++14)**:
  - **Always use `std::make_unique<T>(args...)`** instead of raw `new`.
  - Exception-safe and cleaner syntax: `auto ptr = std::make_unique<Fraction>(3, 4);`.
- **Passing `std::unique_ptr`**:
  - If a function just needs to use the resource without taking ownership, pass by raw reference (`T&`) or raw pointer (`ptr.get()`).
  - Pass `std::unique_ptr` by value only when transferring ownership into the function.

---

## Code Examples

### Example 1: `std::make_unique` and Move Semantics
```cpp
#include <iostream>
#include <memory> // for std::unique_ptr and std::make_unique

struct Resource
{
    Resource() { std::cout << "Resource acquired
"; }
    ~Resource() { std::cout << "Resource destroyed
"; }
    void sayHi() const { std::cout << "Hi!
"; }
};

int main()
{
    // Best practice: std::make_unique (C++14)
    auto ptr1{ std::make_unique<Resource>() };
    ptr1->sayHi();

    // auto ptr2 = ptr1; // COMPILE ERROR: Copying is prohibited!

    // Moving ownership is allowed:
    std::unique_ptr<Resource> ptr2{ std::move(ptr1) };

    if (!ptr1)
        std::cout << "ptr1 is now null after move
";

    return 0; // ptr2 destroys Resource automatically!
}
```

---

## Exercises

### Exercise 1: Why Prefer `std::make_unique`?
Name two benefits of creating a `std::unique_ptr` using `std::make_unique<T>()` instead of `std::unique_ptr<T>(new T())`.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Exception Safety**: In expressions like `foo(std::unique_ptr<A>(new A), std::unique_ptr<B>(new B))`, compilers can interleave evaluation order, risking a memory leak if an exception is thrown before the second pointer is constructed. `std::make_unique` eliminates this.
2. **Readability**: Avoids repeating the type name twice (e.g., `auto p = std::make_unique<MyType>();`).
</details>

---

### Exercise 2: Inspecting Raw Pointer
How do you obtain the underlying raw pointer from a `std::unique_ptr` without relinquishing ownership?

<details>
<summary><b>Solution & Explanation</b></summary>

Using the `.get()` member function: `Resource* raw = ptr.get();`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (5/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 80.3% Complete (281/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.5 — std::unique_ptr**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **69 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.6 — std::shared_ptr](22_6_std_shared_ptr.md)
