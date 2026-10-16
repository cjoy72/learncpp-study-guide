# 18.1 — Sorting an array using selection sort

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 18.1 — Sorting an array using selection sort
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 1 of 5 in *Chapter 18: Iterators and Algorithms*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **69.1%** (Lesson 242 of 350 | **108** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.x — Chapter 17 summary and quiz](../Chapter_17_Fixed_Size_Arrays_std_array_and_C_Style_Arrays/17_x_chapter_17_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 18: Iterators and Algorithms](README.md) &nbsp;|&nbsp; ➡️ **Next:** [18.2 — Introduction to iterators](18_2_introduction_to_iterators.md)

---

Sorting arranges elements in a specific order (e.g., ascending or descending), making human reading and computer searching (like binary search) much faster.

## Key Points

- **`std::swap(a, b)`** (in `<utility>`): Exchanges the values of two variables.
- **Selection Sort Algorithm** (ascending):
  1. Start at index `0`, scan the array to find the smallest value.
  2. Swap the smallest value with the element at index `0`.
  3. Advance to the next index (`1`, `2`, ..., `length - 2`) and repeat until sorted.
- **Outer Loop Bound**: Stops at `length - 1` because the last remaining element is automatically in place.
- **`std::sort(begin, end)`** (in `<algorithm>`): The fast, built-in standard library sort (sorts in ascending order using `operator<` by default).

---

## Code Examples

### Example 1: Selection Sort vs `std::sort`

```cpp
#include <algorithm> // for std::sort
#include <iostream>
#include <iterator>  // for std::size, std::begin, std::end
#include <utility>   // for std::swap

void selectionSort(int arr[], int length)
{
    for (int startIndex{ 0 }; startIndex < length - 1; ++startIndex)
    {
        int smallestIndex{ startIndex };

        for (int currentIndex{ startIndex + 1 }; currentIndex < length; ++currentIndex)
        {
            if (arr[currentIndex] < arr[smallestIndex])
                smallestIndex = currentIndex;
        }

        std::swap(arr[startIndex], arr[smallestIndex]);
    }
}

int main()
{
    int arr1[]{ 30, 50, 20, 10, 40 };
    selectionSort(arr1, static_cast<int>(std::size(arr1)));

    for (int x : arr1)
        std::cout << x << ' ';
    std::cout << '\n';

    // Standard library sort:
    int arr2[]{ 30, 50, 20, 10, 40 };
    std::sort(std::begin(arr2), std::end(arr2));

    for (int x : arr2)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Manually show how selection sort works on the following array: `{ 30, 60, 20, 50, 40, 10 }`. Show the array after each swap that takes place.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Initial**: `30 60 20 50 40 10`
2. **Swap index 0 (`30`) with smallest (`10`)**: **`10`** `60 20 50 40` **`30`**
3. **Swap index 1 (`60`) with smallest (`20`)**: `10` **`20`** **`60`** `50 40 30`
4. **Swap index 2 (`60`) with smallest (`30`)**: `10 20` **`30`** `50 40` **`60`**
5. **Swap index 3 (`50`) with smallest (`40`)**: `10 20 30` **`40`** **`50`** `60`
6. **Swap index 4 (`50`) with smallest (`50`)**: `10 20 30 40` **`50`** `60` *(self-swap)*
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2)
Rewrite the selection sort code to sort `{ 30, 50, 20, 10, 40 }` in **descending order** (largest numbers first).

<details>
<summary><b>Solution & Explanation</b></summary>

Change the comparison from `<` to `>` (and rename `smallestIndex` to `largestIndex`).

```cpp
#include <iostream>
#include <iterator>
#include <utility>

int main()
{
    int array[]{ 30, 50, 20, 10, 40 };
    constexpr int length{ static_cast<int>(std::size(array)) };

    for (int startIndex{ 0 }; startIndex < length - 1; ++startIndex)
    {
        int largestIndex{ startIndex };

        for (int currentIndex{ startIndex + 1 }; currentIndex < length; ++currentIndex)
        {
            if (array[currentIndex] > array[largestIndex])
                largestIndex = currentIndex;
        }

        std::swap(array[startIndex], array[largestIndex]);
    }

    for (int index{ 0 }; index < length; ++index)
        std::cout << array[index] << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

### Exercise 3 (Official LearnCPP Quiz #3 & #4: Bubble Sort & Optimizations)
**Part A (Quiz #3)**: Write unoptimized bubble sort for `int array[]{ 6, 3, 2, 9, 7, 1, 5, 4, 8 };`. Bubble sort compares adjacent elements (`currentIndex` and `currentIndex + 1`) and swaps them if the left element is larger, repeating `length - 1` times.
**Part B (Quiz #4)**: Add two optimizations:
1. Don't re-check elements at the end of the array that have already bubbled into their final sorted position.
2. Track if any swap occurred during an iteration; if no swaps occurred, terminate early and print `"Early termination on iteration: X\n"`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <iterator>
#include <utility>

int main()
{
    int array[]{ 6, 3, 2, 9, 7, 1, 5, 4, 8 };
    constexpr int length{ static_cast<int>(std::size(array)) };

    for (int iteration{ 0 }; iteration < length - 1; ++iteration)
    {
        // Optimization 1: Last `iteration` elements are already sorted
        int endOfArrayIndex{ length - iteration };
        bool swapped{ false };

        for (int currentIndex{ 0 }; currentIndex < endOfArrayIndex - 1; ++currentIndex)
        {
            if (array[currentIndex] > array[currentIndex + 1])
            {
                std::swap(array[currentIndex], array[currentIndex + 1]);
                swapped = true;
            }
        }

        // Optimization 2: Stop early if no swaps occurred
        if (!swapped)
        {
            std::cout << "Early termination on iteration: " << iteration + 1 << '\n';
            break;
        }
    }

    for (int x : array)
        std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (1/5 Lessons in Chapter 18: Iterators and Algorithms)
[██████████████░░░░░░] 69.1% Complete (242/350 Total Lessons in Course)
```

- **What you just studied:** You completed **18.1 — Sorting an array using selection sort**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 18: Iterators and Algorithms*.
- **Remaining in entire course:** **108 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [18.2 — Introduction to iterators](18_2_introduction_to_iterators.md)
