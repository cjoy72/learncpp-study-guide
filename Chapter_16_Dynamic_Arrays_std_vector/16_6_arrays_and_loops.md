# 16.6 — Arrays and loops

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.6 — Arrays and loops
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **46.2%** (Lesson 6 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **62.9%** (Lesson 220 of 350 | **130** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.5 — Returning std::vector, and an introduction to move semantics](16_5_returning_std_vector_and_an_introduction_to_move_semantics.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.7 — Arrays, loops, and sign challenge solutions](16_7_arrays_loops_and_sign_challenge_solutions.md)

---

Source: [LearnCPP 16.6](https://www.learncpp.com/cpp-tutorial/arrays-and-loops/)

---

## Key Points

- **Traversal (Iteration)**: Accessing each element of a container in sequence.
- **Templates + Arrays + Loops = Scalability**:
  - **Arrays** store multiple unnamed elements in a single object.
  - **Loops** traverse elements without listing each index manually (`0` to `length - 1`).
  - **Templates** parameterize the element type (`T`).
- **Four Common Operations via Array Traversal**:
  1. **Calculate a summary value** (e.g., sum, average).
  2. **Search for an element** (e.g., find value, count matches, find min/max).
  3. **Operate on each element** (e.g., print all, double each element).
  4. **Reorder elements** (e.g., sorting—prefer standard library algorithms over nested manual loops).
- **Beware Off-By-One Errors**:
  - Loop from `index = 0` while **`index < length`** (never `index <= length`, as `arr[length]` is out of bounds!).
  - When finding the maximum/minimum in an array, initialize `max` to `arr[0]` (after checking for an empty array), **not** `0` (which fails if all elements are negative!).

---

## Code Examples

### Example 1: Generic Average Calculation with Templates and Loops
```cpp
#include <iostream>
#include <vector>

template <typename T>
T calculateAverage(const std::vector<T>& arr)
{
    std::size_t length{ arr.size() };
    if (length == 0)
        return T{};

    T average{ 0 };
    for (std::size_t index{ 0 }; index < length; ++index)
        average += arr[index];

    average /= static_cast<int>(length);
    return average;
}

int main()
{
    std::vector class1{ 84, 92, 76, 81, 56 };
    std::cout << "The class 1 average is: " << calculateAverage(class1) << '\n';

    std::vector class2{ 93.2, 88.6, 64.2, 81.0 };
    std::cout << "The class 2 average is: " << calculateAverage(class2) << '\n';

    return 0;
}
```
**Output:**
```text
The class 1 average is: 77
The class 2 average is: 81.75
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1 & #2): Print Array with Loop & Function Template
Write a function template `printArray()` that prints the elements of `std::vector arr{ 4, 6, 7, 3, 8, 2, 1, 9 };` separated by spaces using an indexed `for` loop.
Output:
```text
4 6 7 3 8 2 1 9
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

template <typename T>
void printArray(const std::vector<T>& arr)
{
    for (std::size_t index{ 0 }; index < arr.size(); ++index)
    {
        std::cout << arr[index] << ' ';
    }

    if (arr.size() > 0)
        std::cout << '\n';
}

int main()
{
    std::vector arr{ 4, 6, 7, 3, 8, 2, 1, 9 };
    printArray(arr);

    return 0;
}
```
</details>

---

### Exercise 2 (Official LearnCPP Quiz #3 & #4): Validated Input and Generic Array Search
1. Ask the user for a number between `1` and `9`. Repeatedly ask until valid, clearing error states and ignoring extraneous input.
2. Print the array, then use a function template `findIndex()` to return the index of the value (or `-1` if not found).
3. Support both `int` and `double` vectors (e.g., `std::vector arr{ 4.4, 6.6, 7.7, 3.3, 8.8, 2.2, 1.1, 9.9 };`).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <limits>
#include <string_view>
#include <vector>

template <typename T>
void printArray(const std::vector<T>& arr)
{
    for (std::size_t index{ 0 }; index < arr.size(); ++index)
        std::cout << arr[index] << ' ';

    if (arr.size() > 0)
        std::cout << '\n';
}

template <typename T>
int findIndex(const std::vector<T>& arr, T val)
{
    for (std::size_t index{ 0 }; index < arr.size(); ++index)
    {
        if (arr[index] == val)
            return static_cast<int>(index);
    }

    return -1;
}

template <typename T>
T getValidNumber(std::string_view prompt, T low, T high)
{
    T val{};
    do
    {
        std::cout << prompt;
        std::cin >> val;

        if (!std::cin)
            std::cin.clear();

        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    } while (val < low || val > high);

    return val;
}

int main()
{
    std::vector arr{ 4, 6, 7, 3, 8, 2, 1, 9 };
    int num{ getValidNumber("Enter a number between 1 and 9: ", 1, 9) };

    printArray(arr);

    int index{ findIndex(arr, num) };
    if (index != -1)
        std::cout << "The number " << num << " has index " << index << '\n';
    else
        std::cout << "The number " << num << " was not found\n";

    return 0;
}
```
</details>

---

### Exercise 3 (Official LearnCPP Quiz #5 & #6): `findMax()` and Vector-Driven `fizzbuzz()`
1. Write a function template `findMax()` that returns the largest value in a `std::vector` (or `T{}` if empty). Test on `{ 84, 92, 76, 81, 56 }`, `{ -13.0, -26.7, -105.5, -14.8 }`, and `std::vector<int>{}`.
2. Implement `fizzbuzz(150)` using two parallel vectors: `divisors { 3, 5, 7, 11, 13, 17, 19 }` and `words { "fizz", "buzz", "pop", "bang", "jazz", "pow", "boom" }`. Assert that their lengths match.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cassert>
#include <iostream>
#include <string_view>
#include <vector>

template <typename T>
T findMax(const std::vector<T>& arr)
{
    std::size_t length{ arr.size() };
    if (length == 0)
        return T{};

    T max{ arr[0] }; // Initialize to first element so all-negative arrays work!
    for (std::size_t index{ 1 }; index < length; ++index)
    {
        if (arr[index] > max)
            max = arr[index];
    }

    return max;
}

void fizzbuzz(int count)
{
    static const std::vector divisors{ 3, 5, 7, 11, 13, 17, 19 };
    static const std::vector<std::string_view> words{ "fizz", "buzz", "pop", "bang", "jazz", "pow", "boom" };
    assert(std::size(divisors) == std::size(words) && "fizzbuzz: array sizes don't match");

    for (int i{ 1 }; i <= count; ++i)
    {
        bool printed{ false };
        for (std::size_t j{ 0 }; j < divisors.size(); ++j)
        {
            if (i % divisors[j] == 0)
            {
                std::cout << words[j];
                printed = true;
            }
        }

        if (!printed)
            std::cout << i;

        std::cout << '\n';
    }
}

int main()
{
    std::vector data1{ 84, 92, 76, 81, 56 };
    std::cout << findMax(data1) << '\n'; // 92

    std::vector data2{ -13.0, -26.7, -105.5, -14.8 };
    std::cout << findMax(data2) << '\n'; // -13

    std::vector<int> data3{};
    std::cout << findMax(data3) << '\n'; // 0

    fizzbuzz(21);
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 46.2% Complete (6/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 62.9% Complete (220/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.6 — Arrays and loops**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **130 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.7 — Arrays, loops, and sign challenge solutions](16_7_arrays_loops_and_sign_challenge_solutions.md)
