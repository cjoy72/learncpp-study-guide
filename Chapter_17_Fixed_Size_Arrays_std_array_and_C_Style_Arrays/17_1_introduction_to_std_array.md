# 17.1 — Introduction to std::array

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.1 — Introduction to std::array
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **7.1%** (Lesson 1 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **65.1%** (Lesson 228 of 350 | **122** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.x — Chapter 16 Summary and Comprehensive Quiz](../Chapter_16_Dynamic_Arrays_std_vector/16_x_chapter_16_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.2 — std::array length and indexing](17_2_std_array_length_and_indexing.md)

---

Source: [LearnCPP 17.1](https://www.learncpp.com/cpp-tutorial/introduction-to-stdarray/)

---

## Key Points

- **`std::array<T, N>` (`<array>`)**:
  - A fixed-size sequence container that wraps a C-style array in a safe, object-oriented struct.
  - `T`: The type of elements.
  - `N`: Non-type template parameter representing the length (must be a **compile-time constant expression** $\ge 0$).
- **Aggregate Type**:
  - `std::array` is an aggregate! It has no user-defined constructors.
  - Uses aggregate initialization: `std::array<int, 3> arr{ 1, 2, 3 };`.
  - Always value-initialize when no initializers are provided: `std::array<int, 5> arr{};` (otherwise elements are uninitialized garbage).
- **CTAD (C++17)**:
  - Can deduce both type and size: `std::array arr{ 1, 2, 3 };` deduces `std::array<int, 3>`.
- **`constexpr` Support**:
  - `std::array` can be made `constexpr`, enabling compile-time lookup tables.

---

## Code Examples

### Example 1: Defining and Initializing `std::array`
```cpp
#include <array>
#include <iostream>

int main()
{
    // Explicit type and size:
    std::array<int, 3> a{ 10, 20, 30 };

    // CTAD (C++17):
    constexpr std::array primes{ 2, 3, 5, 7, 11 };

    std::cout << "primes[0]: " << primes[0] << '
';
    std::cout << "primes size: " << primes.size() << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Value-Initialization of `std::array` (Official LearnCPP Quiz)
Why should you explicitly value-initialize a `std::array` (`std::array<int, 5> a{};`) instead of default-initializing it (`std::array<int, 5> a;`)?

<details>
<summary><b>Solution & Explanation</b></summary>

Because `std::array` is an aggregate containing a raw fixed-size array internally. Default initialization (`std::array<int, 5> a;`) leaves fundamental type elements uninitialized with indeterminate garbage values. Value-initialization (`{}`) ensures all elements are zero-initialized.
</details>

---

### Exercise 2: Runtime Length Trap
Why does `int n = 5; std::array<int, n> arr;` fail to compile?

<details>
<summary><b>Solution & Explanation</b></summary>

The size `N` of `std::array<T, N>` is a non-type template parameter, which must be a compile-time constant expression. Because `n` is a runtime variable, compilation fails. For runtime sizing, use `std::vector`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 7.1% Complete (1/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 65.1% Complete (228/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.1 — Introduction to std::array**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **122 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.2 — std::array length and indexing](17_2_std_array_length_and_indexing.md)
