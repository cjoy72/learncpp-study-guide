# 27.10 — std::move_if_noexcept

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.10 — std::move_if_noexcept
> - **Chapter Progress:** `[██████████████████░░]` **90.9%** (Lesson 10 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **94.6%** (Lesson 331 of 350 | **19** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.9 — Exception specifications and noexcept](27_9_exception_specifications_and_noexcept.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.x — Chapter 27 summary and quiz](27_x_chapter_27_summary_and_quiz.md)

---

Source: [LearnCPP 27.10](https://www.learncpp.com/cpp-tutorial/stdmove_if_noexcept/)

---

## Key Points

- **The Problem with Move in `std::vector`**:
  - When `std::vector` resizes, it allocates a larger array and transfers elements from the old array.
  - If a move constructor throws mid-transfer, the old array has already been modified (stolen from), breaking the **strong exception guarantee**!
- **`std::move_if_noexcept` (`<utility>`)**:
  - Inspects the move constructor of the type at compile-time:
    - If the move constructor is `noexcept`, it returns an **r-value reference** (moves).
    - If the move constructor is NOT `noexcept`, it returns a **const l-value reference** (falls back to copying safely!).

---

## Code Examples

### Example 1: `std::move_if_noexcept` in Action
```cpp
#include <iostream>
#include <utility>

class Moveable
{
public:
    Moveable() = default;
    Moveable(const Moveable&) { std::cout << "Copied
"; }
    Moveable(Moveable&&) noexcept { std::cout << "Moved safely!
"; }
};

int main()
{
    Moveable m1;
    // Inspects m1: since Move constructor is noexcept, moves!
    Moveable m2 = std::move_if_noexcept(m1); // "Moved safely!"
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Vector Resizing Requires `noexcept`
Why will `std::vector` copy elements instead of moving them during reallocation if the element type's move constructor is not marked `noexcept`?

<details>
<summary><b>Solution & Explanation</b></summary>

To satisfy the strong exception guarantee. If an element's move constructor threw an exception halfway through reallocating, the elements already moved would be left empty/corrupted, making rollback impossible. Copying preserves the original elements so the vector can abort cleanly if an exception occurs.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.9% Complete (10/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 94.6% Complete (331/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.10 — std::move_if_noexcept**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **19 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.x — Chapter 27 summary and quiz](27_x_chapter_27_summary_and_quiz.md)
