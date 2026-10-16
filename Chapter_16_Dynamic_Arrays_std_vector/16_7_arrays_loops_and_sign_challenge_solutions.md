# 16.7 — Arrays, loops, and sign challenge solutions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.7 — Arrays, loops, and sign challenge solutions
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **53.8%** (Lesson 7 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **63.1%** (Lesson 221 of 350 | **129** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.6 — Arrays and loops](16_6_arrays_and_loops.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.8 — Range-based for loops (for-each)](16_8_range_based_for_loops_for_each.md)

---

Source: [LearnCPP 16.7](https://www.learncpp.com/cpp-tutorial/arrays-loops-and-sign-challenge-solutions/)

---

## Key Points

- **The Unsigned Loop Trap**:
  - Looping backwards with an unsigned index (`for (std::size_t index{ arr.size() - 1 }; index >= 0; --index)`) causes an **infinite loop** and **undefined behavior**, because `index >= 0` is always true for unsigned types and decrementing `0` wraps around to a huge positive integer.
- **Options for Handling Signed vs. Unsigned Loop Variables (Worst to Best)**:
  1. **Turn off sign conversion warnings**: Simplest, but not recommended (hides real bugs).
  2. **Use an unsigned loop variable (`std::size_t` or `size_type`)**:
     - Avoids casts when indexing, but you must be extremely careful with subtraction/reverse loops and never mix the index with signed quantities.
     - Prefer `std::size_t` over verbose `typename std::vector<T>::size_type`.
  3. **Use a signed loop variable (`int`, `std::ptrdiff_t`, or `using Index = std::ptrdiff_t`)**:
     - Get signed length via `std::ssize(arr)` (C++20) or `static_cast<Index>(arr.size())`.
     - Convert signed index to unsigned via:
       - `static_cast<std::size_t>(index)` (verbose),
       - A short helper `toUZ(index)` (`return static_cast<std::size_t>(value);`),
       - A custom `SignedArrayView` wrapper, or
       - **Best indexing option**: Index the underlying C-style array pointer via **`arr.data()[index]`** (accepts signed indices directly with zero overhead!).
  4. **The Only Sane Choice — Avoid Indexing Altogether!**:
     - Use **range-based `for` loops** (Lesson 16.8) or **iterators** (Chapter 18) whenever you only need to traverse elements without needing the numerical index.

---

## Code Examples

### Example 1: Reverse Traversal Using Signed Index + `std::ssize()` + `data()`
```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector arr{ 9, 7, 5, 3, 1 };

    // std::ssize(arr) returns signed length (std::ptrdiff_t)
    // arr.data()[index] indexes the underlying C-style array pointer with no sign conversion warnings!
    for (auto index{ std::ssize(arr) - 1 }; index >= 0; --index)
        std::cout << arr.data()[index] << ' ';

    std::cout << '\n';
    return 0;
}
```
**Output:**
```text
1 3 5 7 9
```

### Example 2: Using a `toUZ()` Helper Function for Signed Indices
```cpp
#include <iostream>
#include <type_traits>
#include <vector>

template <typename T>
constexpr std::size_t toUZ(T value)
{
    static_assert(std::is_integral<T>() || std::is_enum<T>());
    return static_cast<std::size_t>(value);
}

int main()
{
    std::vector arr{ 9, 7, 5, 3, 1 };

    for (auto index{ std::ssize(arr) - 1 }; index >= 0; --index)
        std::cout << arr[toUZ(index)] << ' ';

    std::cout << '\n';
    return 0;
}
```
**Output:**
```text
1 3 5 7 9
```

---

## Exercises

### Exercise 1: Spot the Unsigned Reverse Loop Bug
What two bugs exist in the following function, especially when `arr` is empty or when `index` reaches `0`?
```cpp
template <typename T>
void printReverse(const std::vector<T>& arr)
{
    for (std::size_t index{ arr.size() - 1 }; index >= 0; --index)
        std::cout << arr[index] << ' ';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Infinite loop (`index >= 0`)**: Since `index` is unsigned (`std::size_t`), it can never be negative, so `index >= 0` is always `true`.
2. **Unsigned underflow (wrap-around)**:
   - When `index` is `0` and `--index` executes, it wraps around to the maximum `std::size_t` value, causing out-of-bounds memory access (undefined behavior) on the next iteration.
   - Similarly, if `arr` is empty (`arr.size() == 0`), `arr.size() - 1` immediately wraps around to the maximum `std::size_t` value!
</details>

---

### Exercise 2: Fixing Reverse Loop with `std::ssize()` and `data()`
Rewrite `printReverse(const std::vector<T>& arr)` from Exercise 1 using a signed loop variable (`std::ssize(arr)`) and `.data()` so that it works safely even when `arr` is empty and triggers no sign conversion warnings.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

template <typename T>
void printReverse(const std::vector<T>& arr)
{
    for (auto index{ std::ssize(arr) - 1 }; index >= 0; --index)
    {
        std::cout << arr.data()[index] << ' ';
    }
    std::cout << '\n';
}

int main()
{
    std::vector arr{ 4, 6, 7, 3, 8, 2, 1, 9 };
    printReverse(arr);

    std::vector<int> empty{};
    printReverse(empty); // Safely prints nothing!

    return 0;
}
```
**Explanation:** When `empty` has length `0`, `std::ssize(empty) - 1` evaluates to signed `-1`, which immediately fails `index >= 0` and skips the loop body safely.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 53.8% Complete (7/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 63.1% Complete (221/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.7 — Arrays, loops, and sign challenge solutions**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **129 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.8 — Range-based for loops (for-each)](16_8_range_based_for_loops_for_each.md)
