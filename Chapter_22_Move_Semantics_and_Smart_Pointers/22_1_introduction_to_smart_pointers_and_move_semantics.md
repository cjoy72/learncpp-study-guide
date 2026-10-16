# 22.1 — Introduction to smart pointers and move semantics

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.1 — Introduction to smart pointers and move semantics
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 1 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **79.1%** (Lesson 277 of 350 | **73** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.y — Chapter 21 project: 15 Puzzle](../Chapter_21_Operator_Overloading/21_y_chapter_21_project.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.2 — R-value references](22_2_rvalue_references.md)

---

Source: [LearnCPP 22.1](https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers-move-semantics/)

---

## Key Points

- **The Problem with Raw Pointers**:
  - Memory leaks if `delete` is skipped (early `return`, thrown exception).
  - Dangling pointers when multiple pointers reference the same deleted memory.
- **Smart Pointers**:
  - A class type that wraps a raw pointer and manages its lifetime automatically.
  - Relies on **RAII**: Allocates/takes ownership in constructor, calls `delete` in destructor when the smart pointer goes out of scope.
  - Overloads `operator*` and `operator->` to behave like a built-in pointer.
- **Copy vs. Move Semantics**:
  - Copy semantics: Duplicates data (expensive for deep copies).
  - Move semantics: **Transfers ownership** of resources from an expiring temporary object to a new object, eliminating unnecessary allocation.

---

## Code Examples

### Example 1: Basic RAII Auto-Cleaning Pointer
```cpp
#include <iostream>

template <typename T>
class AutoPtr
{
private:
    T* m_ptr{};

public:
    explicit AutoPtr(T* ptr = nullptr) : m_ptr{ ptr } {}
    ~AutoPtr() { delete m_ptr; } // Automatically frees memory on destruction!

    T& operator*() const { return *m_ptr; }
    T* operator->() const { return m_ptr; }
};

int main()
{
    AutoPtr<int> ptr{ new int{ 42 } };
    std::cout << *ptr << '
'; // 42
    // Memory is freed automatically here when ptr goes out of scope!
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Prefer Smart Pointers?
Why does wrapping a raw pointer in an RAII smart pointer class prevent memory leaks when early returns or exceptions occur?

<details>
<summary><b>Solution & Explanation</b></summary>

Smart pointer objects are stack-allocated. When a function returns early or throws an exception, the C++ runtime unwinds the stack, calling the destructors of all local objects. The smart pointer's destructor runs automatically and executes `delete` on the wrapped resource.
</details>

---

### Exercise 2: Why Did `std::auto_ptr` Fail?
Why was C++98's `std::auto_ptr` deprecated and removed in C++17?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::auto_ptr` implemented move semantics via its copy constructor! Copying an `auto_ptr` silently stole ownership from the source, leaving the source null without any explicit indication in caller syntax (e.g., passing an `auto_ptr` by value to a function silently nullified the caller's pointer).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (1/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 79.1% Complete (277/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.1 — Introduction to smart pointers and move semantics**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **73 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.2 — R-value references](22_2_rvalue_references.md)
