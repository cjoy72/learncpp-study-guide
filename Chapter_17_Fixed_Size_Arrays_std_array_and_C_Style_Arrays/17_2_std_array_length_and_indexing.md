# 17.2 — std::array length and indexing

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.2 — std::array length and indexing
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 2 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **65.4%** (Lesson 229 of 350 | **121** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.1 — Introduction to std::array](17_1_introduction_to_std_array.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.3 — Passing and returning std::array](17_3_passing_and_returning_std_array.md)

---

Source: [LearnCPP 17.2](https://www.learncpp.com/cpp-tutorial/stdarray-length-and-indexing/)

---

## Key Points

- **Access Methods**:
  1. **Subscript `operator[]` (`arr[i]`)**: Fastest access, **no bounds checking**. Undefined behavior if index is out of bounds!
  2. **`arr.at(i)`**: Performs runtime bounds checking; throws `std::out_of_range` exception if index is invalid (small performance cost).
  3. **`std::get<I>(arr)`**: Compile-time bounds checking! Index `I` must be a compile-time constant. Causes compile error if `I >= N`.
- **Length Queries**:
  - Member function: `arr.size()` (returns `std::size_t`).
  - Standard helper (C++17): `std::size(arr)`.
  - Signed size (C++20): `std::ssize(arr)` (returns `std::ptrdiff_t`), avoiding signed/unsigned conversion warnings in loops.

---

## Code Examples

### Example 1: Three Ways to Index `std::array`
```cpp
#include <array>
#include <iostream>

int main()
{
    constexpr std::array arr{ 'h', 'e', 'l', 'l', 'o' };

    std::cout << "Length: " << arr.size() << '
';

    // 1. operator[]: fast, no bounds check
    std::cout << arr[1];

    // 2. at(): runtime bounds check
    std::cout << arr.at(1);

    // 3. std::get: compile-time bounds check
    std::cout << std::get<1>(arr) << '
'; // Prints 'e'

    return 0;
}
```

---

## Exercises

### Exercise 1: Indexing Quiz (Official LearnCPP Quiz)
Initialize a `std::array` with `'h', 'e', 'l', 'l', 'o'`. Print its length, then use `operator[]`, `at()`, and `std::get()` to print element at index 1.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <array>
#include <iostream>

int main()
{
    constexpr std::array arr{ 'h', 'e', 'l', 'l', 'o' };

    std::cout << "The length is " << arr.size() << '
';
    std::cout << arr[1] << arr.at(1) << std::get<1>(arr) << '
';

    return 0;
}
```
**Output**:
```text
The length is 5
eee
```
</details>

---

### Exercise 2: Out of Bounds Detection
Which indexing method detects out-of-bounds access at compile-time?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::get<I>(arr)`. Because `I` is a non-type template parameter, the compiler validates it against the array's size during compilation.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (2/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 65.4% Complete (229/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.2 — std::array length and indexing**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **121 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.3 — Passing and returning std::array](17_3_passing_and_returning_std_array.md)
