# 19.4 — Pointers to pointers and dynamic multidimensional arrays

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.4 — Pointers to pointers and dynamic multidimensional arrays
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 4 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 250 of 350 | **100** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.3 — Destructors](19_3_destructors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.5 — Void pointers](19_5_void_pointers.md)

---

A **pointer to a pointer** (`T**`) holds the memory address of another pointer.

## Key Points

- **Declaration & Indirection**: `int** ptrptr{ &ptr };` requires two dereferences (`**ptrptr`) to access the underlying `int`.
  - Note: `&&value` is invalid because `&value` is an rvalue (and `&&` is the logical AND / rvalue reference token).
- **Dynamic 2D Arrays**:
  1. **Rightmost dimension is `constexpr`**: `auto array{ new int[rows][5] };` (type is `int(*)[5]`, deallocated with a single `delete[] array;`).
  2. **Both dimensions are runtime values (`int**`)**: Allocate an array of row pointers (`new int*[rows]`), then loop to allocate each row (`new int[cols]`). Deallocate in **reverse order**: `delete[]` each row in a loop first, then `delete[] array;`.
  3. **Flattened 1D Array (Recommended)**: Allocate a single 1D array of size `rows * cols` (`new int[rows * cols]`), and map `(row, col)` to `row * cols + col`. Faster, contiguous in memory, and only requires one allocation/deallocation!

---

## Code Examples

### Example 1: Dynamic 2D Array (`int**`) vs Flattened 1D Array

```cpp
#include <iostream>

int getSingleIndex(int row, int col, int numCols)
{
    return (row * numCols) + col;
}

int main()
{
    int rows{ 3 };
    int cols{ 4 };

    // Method A: Array of pointers (int**)
    int** grid{ new int*[rows] };
    for (int r{ 0 }; r < rows; ++r)
        grid[r] = new int[cols]{};

    grid[2][3] = 42;
    std::cout << "2D grid[2][3]: " << grid[2][3] << '\n';

    // Deallocate in reverse order (columns first, then rows)
    for (int r{ 0 }; r < rows; ++r)
        delete[] grid[r];
    delete[] grid;

    // Method B: Flattened 1D array (preferred)
    int* flatGrid{ new int[rows * cols]{} };
    flatGrid[getSingleIndex(2, 3, cols)] = 99;
    std::cout << "Flat grid(2,3): " << flatGrid[getSingleIndex(2, 3, cols)] << '\n';

    delete[] flatGrid;

    return 0;
}
```

---

## Exercises

### Exercise 1: Triangular (Jagged) Dynamic Array
Using `int**`, dynamically allocate a 5-row triangular array where row `r` has length `r + 1`. Fill each element with `(r + 1) * 10 + c`, print the triangle, and properly deallocate all memory.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    constexpr int rows{ 5 };
    int** triangle{ new int*[rows] };

    for (int r{ 0 }; r < rows; ++r)
    {
        triangle[r] = new int[r + 1]{};
        for (int c{ 0 }; c <= r; ++c)
            triangle[r][c] = (r + 1) * 10 + c;
    }

    for (int r{ 0 }; r < rows; ++r)
    {
        for (int c{ 0 }; c <= r; ++c)
            std::cout << triangle[r][c] << ' ';
        std::cout << '\n';
    }

    for (int r{ 0 }; r < rows; ++r)
        delete[] triangle[r];
    delete[] triangle;

    return 0;
}
```
</details>

---

### Exercise 2: Why Deallocation Order Matters
What happens if you call `delete[] array;` *before* looping over `delete[] array[r];` on a dynamically allocated `int**` 2D array?

<details>
<summary><b>Solution & Explanation</b></summary>

1. Calling `delete[] array;` first deallocates the outer array of `int*` row pointers.
2. Subsequent accesses to `array[r]` read from **deallocated memory** (undefined behavior / potential crash).
3. If you skip the loop altogether, every individual row (`new int[cols]`) is **leaked**. Always delete inner allocations before deleting the outer pointer array.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (4/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 71.4% Complete (250/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.4 — Pointers to pointers and dynamic multidimensional arrays**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **100 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [19.5 — Void pointers](19_5_void_pointers.md)
