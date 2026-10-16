# 18.2 — Introduction to iterators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 18.2 — Introduction to iterators
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 2 of 5 in *Chapter 18: Iterators and Algorithms*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **69.4%** (Lesson 243 of 350 | **107** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [18.1 — Sorting an array using selection sort](18_1_sorting_an_array_using_selection_sort.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 18: Iterators and Algorithms](README.md) &nbsp;|&nbsp; ➡️ **Next:** [18.3 — Introduction to standard library algorithms](18_3_introduction_to_standard_library_algorithms.md)

---

An **iterator** is an object designed to traverse a container, providing a uniform interface to step through and access elements regardless of how the container stores data.

## Key Points

- **Core Iterator Operations**:
  - `begin()` / `std::begin(c)`: Points to the first element.
  - `end()` / `std::end(c)`: Points **one past** the last element (sentinel marker; never dereference `end()`).
  - `operator++`: Advances the iterator to the next element.
  - `operator*`: Dereferences the iterator to access the current element.
  - `operator!=`: Compares two iterators (prefer `!=` over `<` because non-contiguous containers like lists/trees don't support `<`).
- **Pointers as Iterators**: Raw pointers work as iterators for contiguous arrays (`arr.data()` to `arr.data() + arr.size()`). Avoid `&arr[std::size(arr)]` as it implicitly dereferences out-of-bounds memory (UB).
- **Range-based `for` Loops**: Internally call `begin()` and `end()`. They work on any type that provides `begin()` and `end()`.
- **Iterator Invalidation**: Modifying a container's structure (e.g., `v.push_back()` reallocating memory, or `v.erase(it)`) leaves existing iterators **dangling**. Reassign the iterator (e.g., `it = v.erase(it);`) to revalidate it.

---

## Code Examples

### Example 1: Traversing with Standard Library Iterators

```cpp
#include <array>
#include <iostream>
#include <iterator> // for std::begin, std::end

int main()
{
    std::array arr{ 10, 20, 30, 40 };

    auto begin{ std::begin(arr) };
    auto end{ std::end(arr) };

    for (auto it{ begin }; it != end; ++it)
    {
        std::cout << *it << ' ';
    }
    std::cout << '\n';

    return 0;
}
```

### Example 2: Avoiding Iterator Invalidation with `erase()`

```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector v{ 1, 2, 3, 4, 5 };

    auto it{ v.begin() };
    ++it; // points to 2

    // v.erase(it) invalidates `it`, but returns a valid iterator to the next element (3)
    it = v.erase(it);

    std::cout << "Element after erased: " << *it << '\n'; // safely prints 3

    return 0;
}
```

---

## Exercises

### Exercise 1: Pointer Iterator Loop
Given `std::array arr{ 5, 10, 15, 20 };`, write a loop using raw pointers (`arr.data()`) to double every element in-place without using subscripting `[]`.

<details>
<summary><b>Solution & Explanation</b></summary>

Use `arr.data()` for `begin` and `arr.data() + arr.size()` for `end`.

```cpp
#include <array>
#include <iostream>

int main()
{
    std::array arr{ 5, 10, 15, 20 };

    int* begin{ arr.data() };
    int* end{ arr.data() + arr.size() };

    for (int* ptr{ begin }; ptr != end; ++ptr)
    {
        *ptr *= 2;
    }

    for (int x : arr)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Spot the Iterator Invalidation Bug
Explain why the following code exhibits undefined behavior and fix it to safely remove all even numbers from the `std::vector`.
```cpp
std::vector v{ 1, 2, 4, 5, 6 };
for (auto it{ v.begin() }; it != v.end(); ++it)
{
    if (*it % 2 == 0)
        v.erase(it);
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Bug**: `v.erase(it)` invalidates `it`, and then `++it` increments an invalidated iterator (plus skips the element immediately following an erased even number, missing `4` after `2`).
**Fix**: Capture the return value of `v.erase(it)` when erasing, and only increment `it` when not erasing.

```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector v{ 1, 2, 4, 5, 6 };

    for (auto it{ v.begin() }; it != v.end(); )
    {
        if (*it % 2 == 0)
            it = v.erase(it); // returns iterator to the next element
        else
            ++it;
    }

    for (int x : v)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (2/5 Lessons in Chapter 18: Iterators and Algorithms)
[██████████████░░░░░░] 69.4% Complete (243/350 Total Lessons in Course)
```

- **What you just studied:** You completed **18.2 — Introduction to iterators**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 18: Iterators and Algorithms*.
- **Remaining in entire course:** **107 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [18.3 — Introduction to standard library algorithms](18_3_introduction_to_standard_library_algorithms.md)
