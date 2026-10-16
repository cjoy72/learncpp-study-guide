# 20.x — Chapter 20 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.x — Chapter 20 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 8 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **74.3%** (Lesson 260 of 350 | **90** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.7 — Lambda captures](20_7_lambda_captures.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.1 — Introduction to operator overloading](../Chapter_21_Operator_Overloading/21_1_introduction_to_operator_overloading.md)

---

## Chapter 20 Review Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **Pass / Return Styles** | Pass fundamental/enum types by value, structs/classes by `const&`, arrays/pointers by address. Never return a reference or pointer to a local stack variable! |
| **Function Pointers** | Hold addresses of functions (`int (*fp)(int)` or `std::function<int(int)>`). Enable callbacks. |
| **Stack vs Heap** | The **call stack** stores active stack frames and local variables (fast, LIFO, small size). The **heap** stores dynamically allocated memory (slow, large, manual/RAII cleanup). |
| **Recursion** | A function calling itself. Always requires a **base case** (termination condition) to prevent stack overflow. Use memoization to cache overlapping subproblems. |
| **Command Line Args** | `int main(int argc, char* argv[])`. Arguments are C-strings; parse numbers with `std::stringstream`. |
| **Ellipsis (`...`)** | C-style variadic parameters (`<cstdarg>`). Avoid: suspends type checking and loses argument count. |
| **Lambdas & Captures** | Anonymous function objects: `[captures](params) -> ret { body }`. Capture by value (`[x]`, `[=]`) or by reference (`[&x]`, `[&]`). Beware of dangling reference captures and unintended copies of `mutable` lambdas (`std::ref`). |

---

## Official LearnCPP Chapter 20 Quiz

### Question #1: Function Prototypes
Write function prototypes for the following cases (use `const` if/when necessary):
- **a)** A function named `max()` that takes two `double`s and returns the larger of the two.
- **b)** A function named `swap()` that swaps two integers.
- **c)** A function named `getLargestElement()` that takes a dynamically allocated array of integers and returns the largest number in such a way that the caller can change the value of the element returned (don’t forget the length parameter).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
// a) Pass fundamental types by value
double max(double x, double y);

// b) Pass by non-const reference to modify caller's arguments
void swap(int& x, int& y);

// c) Return by non-const reference so caller can modify the array element.
// Note: `array` cannot be `const int*` because returning a non-const reference to a const element violates constness.
int& getLargestElement(int* array, int length);
```
</details>

---

### Question #2: What’s Wrong with These Programs?

**2a)**
```cpp
int& doSomething()
{
    int array[]{ 1, 2, 3, 4, 5 };
    return array[3];
}
```
**2b)**
```cpp
int sumTo(int value)
{
    return value + sumTo(value - 1);
}
```
**2c)**
```cpp
float divide(float x, float y) { return x / y; }
double divide(float x, float y) { return x / y; }
```
**2d)**
```cpp
int main()
{
    int array[100000000]{};
    for (auto x : array) std::cout << x << ' ';
    return 0;
}
```
**2e)**
```cpp
int main(int argc, char* argv[])
{
    int age{ argv[1] };
    std::cout << "The user's age is " << age << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **2a)** `doSomething()` returns a **dangling reference** to a local stack array (`array[3]`) that is destroyed when `doSomething()` returns.
- **2b)** `sumTo()` has **no termination condition (base case)**. It will recurse infinitely into negative numbers until the call stack overflows.
- **2c)** The two `divide` functions have identical parameter types (`(float, float)`) and differ only by return type, so they **cannot be overloaded** (compile error). Also lacks divide-by-zero handling.
- **2d)** `array[100000000]` (~400 MB) is far too large for the **call stack** and will cause a **stack overflow** crash. Allocate large arrays on the heap (`std::vector` or `new[]`).
- **2e)** Two bugs: `argv[1]` might not exist if the user ran the program with no arguments (`argc <= 1`), and `argv[1]` is a `char*` C-style string which cannot initialize an `int` directly (use `std::stringstream` to parse it).
</details>

---

### Question #3: Binary Search (Iterative & Recursive)
Implement both **3a) an iterative version** and **3b) a recursive version** of `binarySearch`:
```cpp
// Returns the index of `target` in sorted `array[min..max]`, or -1 if not found.
int binarySearch(const int* array, int target, int min, int max);
```
Test both against the official test harness:
`constexpr int array[]{ 3, 6, 8, 12, 14, 17, 20, 21, 26, 32, 36, 37, 42, 44, 48 };`

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cassert>
#include <iostream>
#include <iterator>
#include <numeric> // for std::midpoint (C++20)

// 3a) Iterative Binary Search
int binarySearchIterative(const int* array, int target, int min, int max)
{
    assert(array);

    while (min <= max)
    {
        int midpoint{ std::midpoint(min, max) }; // or min + ((max - min) / 2)

        if (array[midpoint] > target)
            max = midpoint - 1;
        else if (array[midpoint] < target)
            min = midpoint + 1;
        else
            return midpoint;
    }

    return -1;
}

// 3b) Recursive Binary Search
int binarySearchRecursive(const int* array, int target, int min, int max)
{
    assert(array);

    if (min > max)
        return -1; // base case: not found

    int midpoint{ std::midpoint(min, max) };

    if (array[midpoint] > target)
        return binarySearchRecursive(array, target, min, midpoint - 1);
    else if (array[midpoint] < target)
        return binarySearchRecursive(array, target, midpoint + 1, max);

    return midpoint;
}

int main()
{
    constexpr int array[]{ 3, 6, 8, 12, 14, 17, 20, 21, 26, 32, 36, 37, 42, 44, 48 };
    constexpr int testValues[]{ 0, 3, 12, 13, 22, 26, 43, 44, 48, 49 };
    constexpr int expectedResult[]{ -1, 0, 3, -1, -1, 8, -1, 13, 14, -1 };

    static_assert(std::size(testValues) == std::size(expectedResult));

    int numTestValues{ static_cast<int>(std::size(testValues)) };
    for (int count{ 0 }; count < numTestValues; ++count)
    {
        int maxIdx{ static_cast<int>(std::size(array)) - 1 };
        int idxIter{ binarySearchIterative(array, testValues[count], 0, maxIdx) };
        int idxRec{ binarySearchRecursive(array, testValues[count], 0, maxIdx) };

        if (idxIter == expectedResult[count] && idxRec == expectedResult[count])
            std::cout << "test value " << testValues[count] << " passed!\n";
        else
            std::cout << "test value " << testValues[count] << " failed!\n";
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (8/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 74.3% Complete (260/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.x — Chapter 20 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **90 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [21.1 — Introduction to operator overloading](../Chapter_21_Operator_Overloading/21_1_introduction_to_operator_overloading.md)
