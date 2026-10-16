# 17.7 — Introduction to C-style arrays

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.7 — Introduction to C-style arrays
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 7 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **66.9%** (Lesson 234 of 350 | **116** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.6 — std::array and enumerations](17_6_std_array_and_enumerations.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.8 — C-style array decay](17_8_c_style_array_decay.md)

---

Source: [LearnCPP 17.7](https://www.learncpp.com/cpp-tutorial/introduction-to-c-style-arrays/)

---

## Key Points

- **C-Style Arrays**:
  - Inherited from C: `int arr[5];`.
  - Fixed size determined at compile-time: `constexpr int primes[3]{ 2, 3, 5 };`.
- **Drawbacks Compared to `std::array`**:
  - Automatically **decays into a raw pointer** in almost every expression context (losing size and bounds information).
  - Cannot be assigned or copied directly using `=` (`arr1 = arr2;` is illegal).
  - Does not know its own length (no `.size()` member function).
  - Easy to access out-of-bounds without compiler warning.
- **Best Practice**:
  - **Avoid C-style arrays!** Prefer `std::array` for fixed-size arrays and `std::vector` for dynamic arrays.

---

## Code Examples

### Example 1: C-Style Array Declaration and Initialization
```cpp
#include <iostream>

int main()
{
    // Explicit size:
    int fib[6]{ 0, 1, 1, 2, 3, 5 };

    // Deduced size:
    int squares[]{ 1, 4, 9, 16, 25 };

    std::cout << "fib[3]: " << fib[3] << '
'; // 2

    return 0;
}
```

---

## Exercises

### Exercise 1: Convert `std::array` to C-style Array (Official LearnCPP Quiz)
Convert `constexpr std::array<int, 3> a{};` to an equivalent C-style array.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
constexpr int a[3]{};
```
</details>

---

### Exercise 2: Why Avoid C-style Arrays?
Give two major reasons why modern C++ guidelines advise against using raw C-style arrays.

<details>
<summary><b>Solution & Explanation</b></summary>

1. They decay implicitly into pointers, losing length and element count.
2. They do not support assignment (`=`), pass-by-value, or standard member functions like `.size()`, making them prone to buffer overruns.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (7/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 66.9% Complete (234/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.7 — Introduction to C-style arrays**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **116 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.8 — C-style array decay](17_8_c_style_array_decay.md)
