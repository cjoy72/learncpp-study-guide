# 17.13 — Multidimensional std::array

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.13 — Multidimensional std::array
> - **Chapter Progress:** `[███████████████████░]` **92.9%** (Lesson 13 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **68.6%** (Lesson 240 of 350 | **110** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.12 — Multidimensional C-style Arrays](17_12_multidimensional_c_style_arrays.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.x — Chapter 17 summary and quiz](17_x_chapter_17_summary_and_quiz.md)

---

Source: [LearnCPP 17.13](https://www.learncpp.com/cpp-tutorial/multidimensional-stdarray/)

---

## Key Points

- **Multidimensional `std::array`**:
  - Created by nesting `std::array` instances:
    - `std::array<std::array<int, cols>, rows> grid;`
- **Aliases for Readability**:
  - Use type aliases to simplify nested declarations:
    - `using Row = std::array<int, 4>;`
    - `using Matrix = std::array<Row, 3>;`
- **Indexing**:
  - Accessed via double brackets: `grid[r][c]`.
- **Advantages over C-Style 2D Arrays**:
  - Full copy semantics (`grid1 = grid2;`).
  - Size queries available at any level: `grid.size()` (rows), `grid[0].size()` (cols).
  - Can be passed by const reference without decaying.

---

## Code Examples

### Example 1: 2D `std::array` with Type Aliases
```cpp
#include <array>
#include <iostream>

int main()
{
    constexpr std::size_t rows{ 2 };
    constexpr std::size_t cols{ 3 };

    using Row = std::array<int, cols>;
    using Grid = std::array<Row, rows>;

    constexpr Grid grid{{
        Row{ 1, 2, 3 },
        Row{ 4, 5, 6 }
    }};

    for (const auto& row : grid)
    {
        for (int val : row)
        {
            std::cout << val << ' ';
        }
        std::cout << '
';
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Size Queries
Given `std::array<std::array<int, 5>, 3> matrix;`, how do you query the number of rows and number of columns?

<details>
<summary><b>Solution & Explanation</b></summary>

- Number of rows: `matrix.size()` (evaluates to 3).
- Number of columns: `matrix[0].size()` (evaluates to 5).
</details>

---

### Exercise 2: Pass by Const Reference
Write the function signature for a function `void renderMap` that takes `using Map = std::array<std::array<char, 10>, 10>;` without copying it.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
void renderMap(const Map& map);
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 92.9% Complete (13/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[██████████████░░░░░░] 68.6% Complete (240/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.13 — Multidimensional std::array**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **110 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.x — Chapter 17 summary and quiz](17_x_chapter_17_summary_and_quiz.md)
