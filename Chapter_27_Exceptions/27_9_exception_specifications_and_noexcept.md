# 27.9 — Exception specifications and noexcept

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.9 — Exception specifications and noexcept
> - **Chapter Progress:** `[████████████████░░░░]` **81.8%** (Lesson 9 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **94.3%** (Lesson 330 of 350 | **20** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.8 — Exception dangers and downsides](27_8_exception_dangers_and_downsides.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.10 — std::move_if_noexcept](27_10_std_move_if_noexcept.md)

---

Source: [LearnCPP 27.9](https://www.learncpp.com/cpp-tutorial/exception-specifications-and-noexcept/)

---

## Key Points

- **The `noexcept` Specifier**:
  - Tells the compiler and caller that a function **promises not to throw any exceptions**:
    - `void doSomething() noexcept;`
- **What If a `noexcept` Function Throws?**:
  - The runtime calls `std::terminate()` immediately without unwinding the stack.
- **The `noexcept` Operator**:
  - Evaluates at compile time to `true` if an expression is guaranteed not to throw:
    - `static_assert(noexcept(5 + 2));`
- **When to Use**:
  - Move constructors and move assignment operators.
  - Destructors (implicitly `noexcept` in C++11!).
  - Swap functions.
  - Simple getters and memory deallocators.

---

## Code Examples

### Example 1: `noexcept` Function
```cpp
#include <iostream>

void safeFunction() noexcept
{
    std::cout << "Guaranteed not to throw!
";
}

int main()
{
    safeFunction();
    std::cout << std::boolalpha;
    std::cout << "Is safeFunction noexcept? " << noexcept(safeFunction()) << '
'; // true
    return 0;
}
```

---

## Exercises

### Exercise 1: Implicit `noexcept`
Are destructors in C++11 and newer `noexcept` by default?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** In modern C++, destructors are implicitly marked `noexcept(true)` unless explicitly declared otherwise.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.8% Complete (9/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 94.3% Complete (330/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.9 — Exception specifications and noexcept**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **20 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [27.10 — std::move_if_noexcept](27_10_std_move_if_noexcept.md)
