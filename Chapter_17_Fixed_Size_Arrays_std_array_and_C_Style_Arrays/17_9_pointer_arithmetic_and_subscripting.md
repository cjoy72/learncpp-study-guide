# 17.9 — Pointer arithmetic and subscripting

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.9 — Pointer arithmetic and subscripting
> - **Chapter Progress:** `[█████████████░░░░░░░]` **64.3%** (Lesson 9 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **67.4%** (Lesson 236 of 350 | **114** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.8 — C-style array decay](17_8_c_style_array_decay.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.10 — C-style strings](17_10_c_style_strings.md)

---

Source: [LearnCPP 17.9](https://www.learncpp.com/cpp-tutorial/pointer-arithmetic-and-subscripting/)

---

## Key Points

- **Pointer Arithmetic**:
  - Adding an integer `n` to a pointer (`ptr + n`) advances the pointer address by `n * sizeof(*ptr)` bytes (moves by `n` elements).
  - Subtracting two pointers (`ptr2 - ptr1`) returns the number of elements between them (type `std::ptrdiff_t`).
- **Array Subscript Equivalence**:
  - In C++, the array subscript operator `arr[i]` is defined by the language as identical to:
    - `*(arr + i)`
  - Because addition is commutative, `arr[i]` is even equivalent to `i[arr]`!
  - `*arr` is shorthand for `arr[0]`.

---

## Code Examples

### Example 1: Pointer Arithmetic and Dereferencing
```cpp
#include <iostream>

int main()
{
    int array[]{ 10, 20, 30, 40 };

    int* ptr{ array }; // Points to array[0] (10)

    std::cout << *ptr << '
';       // 10
    std::cout << *(ptr + 2) << '
'; // 30 (advances 2 elements)

    ++ptr; // Points to array[1] (20)
    std::cout << *ptr << '
';       // 20

    return 0;
}
```

---

## Exercises

### Exercise 1: Subscript Equivalence (Official LearnCPP Quiz)
Why is `arr[0]` identical to `*arr`?

<details>
<summary><b>Solution & Explanation</b></summary>

By definition, `arr[i]` is rewritten by the compiler as `*(arr + i)`. When `i = 0`, `*(arr + 0)` simplifies directly to `*arr`.
</details>

---

### Exercise 2: Scaling by Type Size
If pointer `ptr` has hexadecimal address `0x1000` and points to a 4-byte `int`, what memory address does `ptr + 3` evaluate to?

<details>
<summary><b>Solution & Explanation</b></summary>

`0x100C`.
Pointer arithmetic scales the offset by the size of the underlying type: $3 	imes 4	ext{ bytes} = 12	ext{ bytes}$ (`0xC` in hex). Adding `0xC` to `0x1000` gives `0x100C`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 64.3% Complete (9/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 67.4% Complete (236/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.9 — Pointer arithmetic and subscripting**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **114 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.10 — C-style strings](17_10_c_style_strings.md)
