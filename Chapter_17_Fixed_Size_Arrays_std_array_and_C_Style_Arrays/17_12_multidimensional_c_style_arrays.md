# 17.12 — Multidimensional C-style Arrays

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.12 — Multidimensional C-style Arrays
> - **Chapter Progress:** `[█████████████████░░░]` **85.7%** (Lesson 12 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **68.3%** (Lesson 239 of 350 | **111** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.11 — C-style string symbolic constants](17_11_c_style_string_symbolic_constants.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.13 — Multidimensional std::array](17_13_multidimensional_std_array.md)

---

Source: [LearnCPP 17.12](https://www.learncpp.com/cpp-tutorial/multidimensional-c-style-arrays/)

---

## Key Points

- **Multidimensional C-style Arrays**:
  - Arrays with two or more dimensions: `int grid[3][4];` (3 rows, 4 columns).
  - Stored contiguously in memory in **row-major order** (row 0 elements first, then row 1, etc.).
- **Nested Loops**:
  - Traversed using nested `for` loops (outer loop for rows, inner loop for columns).
- **Function Parameters**:
  - When passing a multidimensional array to a function, all dimensions **except the first** must have explicit sizes:
    - `void printGrid(int grid[][4], int rows)`

---

## Code Examples

### Example 1: 2D Array Traversal
```cpp
#include <iostream>

int main()
{
    constexpr int rows{ 3 };
    constexpr int cols{ 4 };

    int matrix[rows][cols]{
        { 1,  2,  3,  4 },
        { 5,  6,  7,  8 },
        { 9, 10, 11, 12 },
    };

    for (int r{ 0 }; r < rows; ++r)
    {
        for (int c{ 0 }; c < cols; ++c)
        {
            std::cout << matrix[r][c] << '	';
        }
        std::cout << '
';
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Row-Major Layout
In a 2D array `int arr[2][3] = { {1, 2, 3}, {4, 5, 6} };`, in what order are the numbers stored in physical RAM?

<details>
<summary><b>Solution & Explanation</b></summary>

Contiguously: `1, 2, 3, 4, 5, 6`.
C++ uses row-major ordering, so entire rows are laid out sequentially in memory.
</details>

---

### Exercise 2: Parameter Dimension Requirement
Why can the second dimension of `void foo(int arr[][5])` not be omitted?

<details>
<summary><b>Solution & Explanation</b></summary>

The compiler needs the column count to calculate pointer offsets for indexing. To access `arr[r][c]`, the compiler computes `*(arr + (r * 5) + c)`. Without knowing the row width (5), it cannot compute the row offset.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 85.7% Complete (12/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[██████████████░░░░░░] 68.3% Complete (239/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.12 — Multidimensional C-style Arrays**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **111 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.13 — Multidimensional std::array](17_13_multidimensional_std_array.md)
