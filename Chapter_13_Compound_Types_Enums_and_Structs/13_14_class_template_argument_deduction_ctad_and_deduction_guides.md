# 13.14 — Class template argument deduction (CTAD) and deduction guides

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.14 — Class template argument deduction (CTAD) and deduction guides
> - **Chapter Progress:** `[████████████████░░░░]` **82.4%** (Lesson 14 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **52.0%** (Lesson 182 of 350 | **168** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.13 — Class templates](13_13_class_templates.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.15 — Alias templates](13_15_alias_templates.md)

---

Source: [LearnCPP 13.14](https://www.learncpp.com/cpp-tutorial/class-template-argument-deduction-ctad-and-deduction-guides/)

---

## Key Points

- **Class Template Argument Deduction (CTAD) (C++17)**:
  - In C++17, the compiler can automatically deduce template type arguments for a class template from the initializers:
    - Instead of `Pair<int> p{ 1, 2 };`, you can write `Pair p{ 1, 2 };`.
- **Deduction Guides**:
  - Tell the compiler how to map constructor/aggregate arguments to template arguments when deduction cannot be automatically inferred.
  - Syntax:
    `template <typename T>`
    `Pair(T, T) -> Pair<T>;`
- **C++20 Aggregate CTAD**:
  - In C++20, compilers automatically generate deduction guides for aggregate structs, so manual guides are rarely needed for simple structs!

---

## Code Examples

### Example 1: CTAD in Action
```cpp
#include <iostream>

template <typename T>
struct Point
{
    T x{};
    T y{};
};

// C++17 deduction guide (optional in C++20):
template <typename T>
Point(T, T) -> Point<T>;

int main()
{
    // CTAD deduces Point<int> automatically!
    Point pt{ 10, 20 };

    std::cout << "Point: " << pt.x << ", " << pt.y << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Triad Deduction Guide (Official LearnCPP Quiz)
Write a C++17 deduction guide for:
```cpp
template <typename T>
struct Triad
{
    T first{};
    T second{};
    T third{};
};
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
template <typename T>
Triad(T, T, T) -> Triad<T>;
```

**Explanation**: This informs the compiler that passing three arguments of type `T` should deduce the specialization `Triad<T>`.
</details>

---

### Exercise 2: CTAD Limitation
Can CTAD deduce template arguments if an object is defined without initializers (e.g. `Pair p;`)?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** CTAD relies entirely on examining the types of the initializer arguments. Without initializers, explicit template arguments must be supplied (e.g., `Pair<int> p;`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 82.4% Complete (14/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 52.0% Complete (182/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.14 — Class template argument deduction (CTAD) and deduction guides**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **168 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.15 — Alias templates](13_15_alias_templates.md)
