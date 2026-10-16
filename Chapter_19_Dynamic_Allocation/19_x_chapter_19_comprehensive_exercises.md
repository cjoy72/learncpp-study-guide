# 19.x — Chapter 19 Comprehensive Exercises

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.x — Chapter 19 Comprehensive Exercises
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 6 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **72.0%** (Lesson 252 of 350 | **98** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.5 — Void pointers](19_5_void_pointers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.1 — Function Pointers](../Chapter_20_Functions/20_1_function_pointers.md)

---

## Chapter 19 Summary Table

| Concept | Syntax / Example | Key Rule |
| :--- | :--- | :--- |
| **Scalar `new` / `delete`** | `int* p{ new int{ 5 } };`<br>`delete p;` | Allocates/frees a single object on the heap. Set `p = nullptr` if not leaving scope. |
| **Array `new[]` / `delete[]`** | `int* a{ new int[n]{} };`<br>`delete[] a;` | Allocates/frees a runtime-sized array on the heap. Never mix `new[]` with scalar `delete`. |
| **Destructor (`~T()`)** | `~MyClass() { delete[] m_arr; }` | Automatically runs when an object goes out of scope or is `delete`d. No parameters or return type. |
| **RAII** | Acquire in constructor, release in destructor | Ties resource lifetime to stack object lifetime to prevent leaks. |
| **Double Pointer (`T**`)** | `int** grid{ new int*[rows] };` | Holds address of a pointer; deallocate inner arrays before outer array, or flatten to 1D (`rows * cols`). |
| **Void Pointer (`void*`)** | `static_cast<int*>(voidPtr)` | Generic pointer with no type info; cannot dereference, do pointer arithmetic, or `delete` without casting first. |

---

## Comprehensive Exercises

### Exercise 1: RAII 2D Matrix Class (Flattened 1D Storage)
Implement a `Matrix` class that:
1. Dynamically allocates a flattened 1D `int` array of size `rows * cols` in its constructor (zero-initialized).
2. Releases the memory in its destructor (`~Matrix()`).
3. Disables copy construction and copy assignment (`= delete`).
4. Provides `int& at(int r, int c)` and `int at(int r, int c) const` to access element `(r, c)`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cassert>
#include <cstddef>
#include <iostream>

class Matrix
{
private:
    int m_rows{};
    int m_cols{};
    int* m_data{};

    std::size_t index(int r, int c) const
    {
        assert(r >= 0 && r < m_rows && c >= 0 && c < m_cols);
        return static_cast<std::size_t>(r * m_cols + c);
    }

public:
    Matrix(int rows, int cols)
        : m_rows{ rows }, m_cols{ cols }
    {
        assert(rows > 0 && cols > 0);
        m_data = new int[static_cast<std::size_t>(rows * cols)]{};
    }

    ~Matrix()
    {
        delete[] m_data;
    }

    Matrix(const Matrix&) = delete;
    Matrix& operator=(const Matrix&) = delete;

    int& at(int r, int c) { return m_data[index(r, c)]; }
    int at(int r, int c) const { return m_data[index(r, c)]; }

    int rows() const { return m_rows; }
    int cols() const { return m_cols; }
};

int main()
{
    Matrix m(3, 4);
    m.at(1, 2) = 77;
    m.at(2, 3) = 99;

    for (int r{ 0 }; r < m.rows(); ++r)
    {
        for (int c{ 0 }; c < m.cols(); ++c)
            std::cout << m.at(r, c) << '\t';
        std::cout << '\n';
    }

    return 0;
}
```
</details>

---

### Exercise 2: Dynamic Array Filtering & Resizing
Write a function `int* filterPositives(const int* src, std::size_t srcLen, std::size_t& outLen)` that counts how many positive numbers (`> 0`) are in `src`, dynamically allocates a new array of that exact size, copies the positive numbers into it, sets `outLen`, and returns the new array (or `nullptr` if none are positive). Test it in `main()` and clean up with `delete[]`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cstddef>
#include <iostream>

int* filterPositives(const int* src, std::size_t srcLen, std::size_t& outLen)
{
    outLen = 0;
    for (std::size_t i{ 0 }; i < srcLen; ++i)
    {
        if (src[i] > 0)
            ++outLen;
    }

    if (outLen == 0)
        return nullptr;

    int* result{ new int[outLen]{} };
    std::size_t destIdx{ 0 };
    for (std::size_t i{ 0 }; i < srcLen; ++i)
    {
        if (src[i] > 0)
            result[destIdx++] = src[i];
    }

    return result;
}

int main()
{
    int data[]{ -3, 12, 0, 7, -8, 25, -1 };
    std::size_t posLen{};

    int* positives{ filterPositives(data, 7, posLen) };

    for (std::size_t i{ 0 }; i < posLen; ++i)
        std::cout << positives[i] << ' ';
    std::cout << '\n';

    delete[] positives;
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (6/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 72.0% Complete (252/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.x — Chapter 19 Comprehensive Exercises**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **98 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [20.1 — Function Pointers](../Chapter_20_Functions/20_1_function_pointers.md)
