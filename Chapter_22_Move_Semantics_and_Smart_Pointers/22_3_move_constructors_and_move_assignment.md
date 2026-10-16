# 22.3 — Move constructors and move assignment

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.3 — Move constructors and move assignment
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 3 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **79.7%** (Lesson 279 of 350 | **71** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.2 — R-value references](22_2_rvalue_references.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.4 — std::move](22_4_std_move.md)

---

Source: [LearnCPP 22.3](https://www.learncpp.com/cpp-tutorial/move-constructors-and-move-assignment/)

---

## Key Points

- **Move Constructor**:
  - Signature: `ClassName(ClassName&& other) noexcept;`
  - Transfers ownership of `other`'s internal pointers/resources to `*this`.
  - Sets `other`'s pointers to `nullptr` (or safe default state) so `other`'s destructor doesn't free the stolen resource!
- **Move Assignment Operator**:
  - Signature: `ClassName& operator=(ClassName&& other) noexcept;`
  - Checks for self-assignment (`if (this == &other) return *this;`).
  - Frees existing resources owned by `*this`, steals resources from `other`, nullifies `other`, and returns `*this`.
- **Mark `noexcept`**:
  - Standard library containers (like `std::vector`) only use move constructors during resizing if they are declared **`noexcept`**; otherwise, they fall back to slow copy operations!

---

## Code Examples

### Example 1: Implementing Move Constructor and Move Assignment
```cpp
#include <iostream>

class DynamicArray
{
private:
    int* m_data{};
    int m_size{};

public:
    DynamicArray(int size) : m_data{ new int[size]{} }, m_size{ size } {}

    ~DynamicArray() { delete[] m_data; }

    // Move constructor: steals pointer and nullifies source
    DynamicArray(DynamicArray&& other) noexcept
        : m_data{ other.m_data }, m_size{ other.m_size }
    {
        other.m_data = nullptr;
        other.m_size = 0;
    }

    // Move assignment operator
    DynamicArray& operator=(DynamicArray&& other) noexcept
    {
        if (this == &other)
            return *this;

        delete[] m_data; // Free our own resource

        m_data = other.m_data; // Steal resource
        m_size = other.m_size;

        other.m_data = nullptr; // Nullify source
        other.m_size = 0;

        return *this;
    }
};
```

---

## Exercises

### Exercise 1: Why Nullify the Source?
Why must the source object's pointer be set to `nullptr` inside a move constructor?

<details>
<summary><b>Solution & Explanation</b></summary>

The source object is an expiring temporary that will have its destructor invoked shortly. If its pointer is not set to `nullptr`, its destructor will execute `delete[] m_data`, freeing the memory that was just transferred to the new object, corrupting the new object.
</details>

---

### Exercise 2: Why `noexcept` Matters
What does `std::vector` do during a reallocation if a class's move constructor is NOT marked `noexcept`?

<details>
<summary><b>Solution & Explanation</b></summary>

To provide the strong exception guarantee, `std::vector` will fall back to using the copy constructor instead of the move constructor if the move constructor is not marked `noexcept`, incurring substantial performance overhead.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (3/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 79.7% Complete (279/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.3 — Move constructors and move assignment**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **71 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.4 — std::move](22_4_std_move.md)
