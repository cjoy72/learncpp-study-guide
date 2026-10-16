# 18.3 — Introduction to standard library algorithms

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 18.3 — Introduction to standard library algorithms
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 3 of 5 in *Chapter 18: Iterators and Algorithms*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **69.7%** (Lesson 244 of 350 | **106** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [18.2 — Introduction to iterators](18_2_introduction_to_iterators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 18: Iterators and Algorithms](README.md) &nbsp;|&nbsp; ➡️ **Next:** [18.4 — Timing your code](18_4_timing_your_code.md)

---

The `<algorithm>` library provides pre-tested, efficient functions for searching, counting, sorting, and transforming containers using iterators.

## Key Points

- **Algorithm Categories**:
  - **Inspectors**: Read data without modifying it (e.g., `std::find`, `std::count`).
  - **Mutators**: Modify container data (e.g., `std::sort`, `std::for_each`).
  - **Facilitators**: Callable objects/helpers that determine results or ordering (e.g., `std::greater{}`).
- **`std::find(begin, end, val)`**: Returns an iterator to the first element equal to `val`, or `end` if not found.
- **`std::find_if(begin, end, pred)`**: Returns an iterator to the first element where callable `pred(element)` returns `true`, or `end` if none match.
- **`std::count(begin, end, val)` / `std::count_if(begin, end, pred)`**: Counts how many elements match a value or predicate.
- **`std::sort(begin, end, comp)`**: Sorts elements using `comp(a, b)` (returns `true` if `a` should precede `b`). Pass `std::greater{}` (from `<functional>`) for descending order.
- **`std::for_each(begin, end, fn)`**: Calls `fn(element)` on every element in sequential order. Use `std::next(it)` to skip elements.
- **C++20 Ranges**: Many algorithms have `std::ranges::` equivalents (e.g., `std::ranges::sort(arr)`) that accept the container directly without `.begin()` and `.end()`.

---

## Code Examples

### Example 1: `std::find`, `std::find_if`, and `std::count_if`

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <string_view>

bool containsNut(std::string_view str)
{
    return str.find("nut") != std::string_view::npos;
}

int main()
{
    std::array<std::string_view, 5> words{ "apple", "banana", "walnut", "lemon", "peanut" };

    auto firstNut{ std::find_if(words.begin(), words.end(), containsNut) };
    if (firstNut != words.end())
        std::cout << "First nut: " << *firstNut << '\n';

    auto nutCount{ std::count_if(words.begin(), words.end(), containsNut) };
    std::cout << "Total nuts: " << nutCount << '\n';

    return 0;
}
```

### Example 2: Custom `std::sort` and `std::for_each`

```cpp
#include <algorithm>
#include <array>
#include <functional> // for std::greater
#include <iostream>

void doubleNumber(int& n)
{
    n *= 2;
}

int main()
{
    std::array arr{ 13, 90, 99, 5, 40, 80 };

    // Double all elements
    std::for_each(arr.begin(), arr.end(), doubleNumber);

    // Sort in descending order using std::greater{}
    std::sort(arr.begin(), arr.end(), std::greater{});

    for (int x : arr)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Search and Replace with `std::find`
Write a program with `std::array arr{ 10, 20, 30, 40, 50 };` that uses `std::find` to locate `30` and replace it with `999`. If not found, print a message.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main()
{
    std::array arr{ 10, 20, 30, 40, 50 };

    auto found{ std::find(arr.begin(), arr.end(), 30) };
    if (found != arr.end())
        *found = 999;

    for (int x : arr)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Counting with `std::count_if`
Write a predicate function `bool isNegative(int x)` and use `std::count_if` to count how many negative integers exist in `std::array nums{ 4, -2, 7, -9, 0, -1, 12 };`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <iostream>

bool isNegative(int x)
{
    return x < 0;
}

int main()
{
    std::array nums{ 4, -2, 7, -9, 0, -1, 12 };

    auto negatives{ std::count_if(nums.begin(), nums.end(), isNegative) };
    std::cout << "Negative count: " << negatives << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (3/5 Lessons in Chapter 18: Iterators and Algorithms)
[██████████████░░░░░░] 69.7% Complete (244/350 Total Lessons in Course)
```

- **What you just studied:** You completed **18.3 — Introduction to standard library algorithms**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 18: Iterators and Algorithms*.
- **Remaining in entire course:** **106 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [18.4 — Timing your code](18_4_timing_your_code.md)
