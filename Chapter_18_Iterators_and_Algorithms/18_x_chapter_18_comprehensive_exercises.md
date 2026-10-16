# 18.x — Chapter 18 Comprehensive Exercises

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 18.x — Chapter 18 Comprehensive Exercises
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 5 of 5 in *Chapter 18: Iterators and Algorithms*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **70.3%** (Lesson 246 of 350 | **104** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [18.4 — Timing your code](18_4_timing_your_code.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 18: Iterators and Algorithms](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.1 — Dynamic memory allocation with new and delete](../Chapter_19_Dynamic_Allocation/19_1_dynamic_memory_allocation_with_new_and_delete.md)

---

## Chapter 18 Summary Table

| Concept / Tool | Header | Purpose |
| :--- | :--- | :--- |
| **Selection Sort** | `<utility>` (`std::swap`) | Repeatedly finds the minimum element in the unsorted suffix and swaps it to the front ($O(n^2)$). |
| **Bubble Sort** | `<utility>` (`std::swap`) | Repeatedly swaps adjacent out-of-order elements so larger values bubble to the end ($O(n^2)$). |
| **Iterators** | `<iterator>` | Objects providing `operator*`, `operator++`, and `operator!=` to traverse containers from `begin()` to `end()`. |
| **Iterator Invalidation** | Container headers | Structural changes (e.g., reallocation or `erase()`) leave existing iterators dangling (UB if dereferenced). |
| **`std::find` / `std::find_if`** | `<algorithm>` | Finds the first element matching a value or unary predicate; returns `end()` if not found. |
| **`std::count` / `std::count_if`** | `<algorithm>` | Counts elements matching a value or unary predicate. |
| **`std::sort`** | `<algorithm>` | Fast $O(n \log n)$ sort; accepts an optional comparator (e.g., `std::greater{}`). |
| **`std::for_each`** | `<algorithm>` | Applies a function sequentially to each element in `[begin, end)`. |
| **`Timer` (`std::chrono`)** | `<chrono>` | Uses `std::chrono::steady_clock` and `duration_cast` to benchmark code execution time. |

---

## Comprehensive Exercises

### Exercise 1: Custom Comparator & `<algorithm>` Pipeline
Given an array of test scores `{ 72, 95, 48, 88, 60, 100, 55, 83 }`:
1. Use `std::for_each` and a helper function `void curveScore(int& s)` to add 5 points to every score (capped at 100).
2. Use `std::count_if` and a helper function `bool isPassing(int s)` to count how many scores are $\ge 60$.
3. Sort the array in descending order using `std::sort` and `std::greater{}` and print the results.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <functional>
#include <iostream>

void curveScore(int& s)
{
    s = std::min(100, s + 5);
}

bool isPassing(int s)
{
    return s >= 60;
}

int main()
{
    std::array scores{ 72, 95, 48, 88, 60, 100, 55, 83 };

    std::for_each(scores.begin(), scores.end(), curveScore);

    auto passingCount{ std::count_if(scores.begin(), scores.end(), isPassing) };
    std::cout << "Passing students: " << passingCount << '\n';

    std::sort(scores.begin(), scores.end(), std::greater{});

    std::cout << "Curved scores (high to low): ";
    for (int s : scores)
        std::cout << s << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Safe Vector Filtering with Iterators
Write a function `void removeBelowThreshold(std::vector<int>& v, int threshold)` that iterates through `v` using explicit iterators (`v.begin()`, `v.end()`) and erases all elements strictly less than `threshold` without triggering iterator invalidation.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

void removeBelowThreshold(std::vector<int>& v, int threshold)
{
    for (auto it{ v.begin() }; it != v.end(); )
    {
        if (*it < threshold)
            it = v.erase(it); // revalidate iterator
        else
            ++it;
    }
}

int main()
{
    std::vector nums{ 12, 4, 19, 3, 7, 25, 8 };
    removeBelowThreshold(nums, 10);

    for (int n : nums)
        std::cout << n << ' '; // 12 19 25
    std::cout << '\n';

    return 0;
}
```
</details>

---

### Exercise 3: Timing Optimized Bubble Sort vs Selection Sort vs `std::sort`
Write a complete program using `Timer` that compares the runtime of Optimized Bubble Sort, Selection Sort, and `std::sort` on a reverse-sorted `std::array<int, 5000>`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <chrono>
#include <cstddef>
#include <iostream>
#include <numeric>
#include <utility>

class Timer
{
private:
    using Clock = std::chrono::steady_clock;
    using Second = std::chrono::duration<double, std::ratio<1>>;
    std::chrono::time_point<Clock> m_beg{ Clock::now() };

public:
    void reset() { m_beg = Clock::now(); }
    double elapsed() const
    {
        return std::chrono::duration_cast<Second>(Clock::now() - m_beg).count();
    }
};

constexpr std::size_t N{ 5000 };

void bubbleSort(std::array<int, N>& arr)
{
    for (std::size_t iter{ 0 }; iter < N - 1; ++iter)
    {
        bool swapped{ false };
        for (std::size_t i{ 0 }; i < N - iter - 1; ++i)
        {
            if (arr[i] > arr[i + 1])
            {
                std::swap(arr[i], arr[i + 1]);
                swapped = true;
            }
        }
        if (!swapped)
            break;
    }
}

void selectionSort(std::array<int, N>& arr)
{
    for (std::size_t start{ 0 }; start < N - 1; ++start)
    {
        std::size_t smallest{ start };
        for (std::size_t curr{ start + 1 }; curr < N; ++curr)
        {
            if (arr[curr] < arr[smallest])
                smallest = curr;
        }
        std::swap(arr[start], arr[smallest]);
    }
}

int main()
{
    std::array<int, N> arr;

    std::iota(arr.rbegin(), arr.rend(), 1);
    Timer t;
    bubbleSort(arr);
    std::cout << "Bubble sort:    " << t.elapsed() << " s\n";

    std::iota(arr.rbegin(), arr.rend(), 1);
    t.reset();
    selectionSort(arr);
    std::cout << "Selection sort: " << t.elapsed() << " s\n";

    std::iota(arr.rbegin(), arr.rend(), 1);
    t.reset();
    std::sort(arr.begin(), arr.end());
    std::cout << "std::sort:      " << t.elapsed() << " s\n";

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (5/5 Lessons in Chapter 18: Iterators and Algorithms)
[██████████████░░░░░░] 70.3% Complete (246/350 Total Lessons in Course)
```

- **What you just studied:** You completed **18.x — Chapter 18 Comprehensive Exercises**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 18: Iterators and Algorithms*.
- **Remaining in entire course:** **104 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [19.1 — Dynamic memory allocation with new and delete](../Chapter_19_Dynamic_Allocation/19_1_dynamic_memory_allocation_with_new_and_delete.md)
