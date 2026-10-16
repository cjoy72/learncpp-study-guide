# 19.2 — Dynamically allocating arrays

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.2 — Dynamically allocating arrays
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 2 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **70.9%** (Lesson 248 of 350 | **102** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.1 — Dynamic memory allocation with new and delete](19_1_dynamic_memory_allocation_with_new_and_delete.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.3 — Destructors](19_3_destructors.md)

---

Unlike fixed C-style arrays whose length must be known at compile time, dynamically allocated arrays allow choosing the length at runtime on the heap.

## Key Points

- **`new[]` Operator**: Allocates a contiguous array on the heap (`int* arr{ new int[length]{} };`). Length has type `std::size_t`.
- **`delete[]` Operator**: Deallocates a dynamic array (`delete[] arr;`).
  - **Warning**: Using scalar `delete` instead of `delete[]` on an array results in **undefined behavior** (memory corruption/leaks).
- **Initialization**:
  - `new int[length]{}` zero-initializes all elements.
  - `new int[5]{ 9, 7, 5, 3, 1 }` initializes with an initializer list (since C++11).
- **No Built-in Length or Resize**: A dynamic C-style array starts life as a decayed pointer (`T*`). It does not know its own `sizeof` length, cannot be used directly with range-based `for` loops, and cannot be resized in-place (prefer `std::vector` in real code!).

---

## Code Examples

### Example 1: Allocating, Initializing, and Deleting a Dynamic Array

```cpp
#include <cstddef>
#include <iostream>

int main()
{
    std::size_t length{ 5 };

    // Allocate and initialize dynamic array on the heap
    int* arr{ new int[length]{ 10, 20, 30, 40, 50 } };

    for (std::size_t i{ 0 }; i < length; ++i)
        std::cout << arr[i] << ' ';
    std::cout << '\n';

    delete[] arr; // MUST use delete[] for arrays!

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Write a program that:
1. Asks the user how many names they wish to enter.
2. Dynamically allocates a `std::string` array.
3. Asks the user to enter each name (use `std::getline(std::cin >> std::ws, ...)`).
4. Calls `std::sort(names, names + length)` to sort the names alphabetically.
5. Prints the sorted list of names and deallocates the array with `delete[]`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm> // for std::sort
#include <cstddef>
#include <iostream>
#include <string>

std::size_t getNameCount()
{
    std::cout << "How many names would you like to enter? ";
    std::size_t length{};
    std::cin >> length;
    return length;
}

void getNames(std::string* names, std::size_t length)
{
    for (std::size_t i{ 0 }; i < length; ++i)
    {
        std::cout << "Enter name #" << i + 1 << ": ";
        std::getline(std::cin >> std::ws, names[i]);
    }
}

void printNames(const std::string* names, std::size_t length)
{
    std::cout << "\nHere is your sorted list:\n";
    for (std::size_t i{ 0 }; i < length; ++i)
        std::cout << "Name #" << i + 1 << ": " << names[i] << '\n';
}

int main()
{
    std::size_t length{ getNameCount() };

    auto* names{ new std::string[length]{} };

    getNames(names, length);
    std::sort(names, names + length);
    printNames(names, length);

    delete[] names;

    return 0;
}
```
</details>

---

### Exercise 2: Dynamic Array Sum & Average
Write a function `int* createSequence(std::size_t n)` that dynamically allocates an `int` array of size `n`, fills it with squares (`1, 4, 9, ..., n*n`), and returns the pointer. Call it in `main()`, print the values, and free the array with `delete[]`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cstddef>
#include <iostream>

int* createSequence(std::size_t n)
{
    int* arr{ new int[n]{} };
    for (std::size_t i{ 0 }; i < n; ++i)
    {
        int val{ static_cast<int>(i + 1) };
        arr[i] = val * val;
    }
    return arr;
}

int main()
{
    constexpr std::size_t count{ 6 };
    int* squares{ createSequence(count) };

    for (std::size_t i{ 0 }; i < count; ++i)
        std::cout << squares[i] << ' ';
    std::cout << '\n';

    delete[] squares;
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (2/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 70.9% Complete (248/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.2 — Dynamically allocating arrays**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **102 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [19.3 — Destructors](19_3_destructors.md)
