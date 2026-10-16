# 17.3 — Passing and returning std::array

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.3 — Passing and returning std::array
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **21.4%** (Lesson 3 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **65.7%** (Lesson 230 of 350 | **120** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.2 — std::array length and indexing](17_2_std_array_length_and_indexing.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.4 — std::array of class types, and brace elision](17_4_std_array_of_class_types_and_brace_elision.md)

---

Source: [LearnCPP 17.3](https://www.learncpp.com/cpp-tutorial/passing-and-returning-stdarray/)

---

## Key Points

- **Passing `std::array`**:
  - Unlike C-style arrays, `std::array` does **NOT decay to a pointer** when passed to a function!
  - It behaves like a normal struct: passing by value makes an expensive full copy of all elements.
  - **Best Practice**: Pass `std::array` by **const reference** (`const std::array<T, N>&`).
- **Function Templates for Arbitrary Size**:
  - Because `N` is part of the type, `std::array<int, 4>` and `std::array<int, 5>` are different types.
  - To write a function accepting a `std::array` of any size and element type, use a function template:
    - `template <typename T, std::size_t N> void printArray(const std::array<T, N>& arr)`
- **Returning `std::array`**:
  - Return by value (`std::array<T, N> func()`). The compiler optimizes this using move semantics and copy elision (RVO).

---

## Code Examples

### Example 1: Template Function Printing Any `std::array`
```cpp
#include <array>
#include <iostream>

template <typename T, std::size_t N>
void printArray(const std::array<T, N>& arr)
{
    std::cout << "Array (" << N << "): ";
    for (const auto& elem : arr)
    {
        std::cout << elem << ' ';
    }
    std::cout << '
';
}

int main()
{
    constexpr std::array arr1{ 1, 4, 9, 16 };
    constexpr std::array arr2{ 'h', 'e', 'l', 'l', 'o' };

    printArray(arr1);
    printArray(arr2);

    return 0;
}
```

---

## Exercises

### Exercise 1: Why Use Templates for `std::array` Parameters? (Official LearnCPP Quiz)
Why can a single non-template function `void print(const std::array<int, 4>&)` not accept `std::array<int, 5>` as an argument?

<details>
<summary><b>Solution & Explanation</b></summary>

In C++, the size `N` of a `std::array<T, N>` is part of its type definition. `std::array<int, 4>` and `std::array<int, 5>` are two completely distinct, incompatible types. A function template parameterized on `std::size_t N` is required to accept arrays of varying lengths.
</details>

---

### Exercise 2: Pass by Value Overhead
What is the performance consequence of passing `std::array<double, 1000> arr` by value?

<details>
<summary><b>Solution & Explanation</b></summary>

Passing by value copies the entire array byte-for-byte, copying 8,000 bytes onto the stack for every function call. Passing by const reference passes an 8-byte pointer under the hood, avoiding all copying.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 21.4% Complete (3/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 65.7% Complete (230/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.3 — Passing and returning std::array**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **120 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.4 — std::array of class types, and brace elision](17_4_std_array_of_class_types_and_brace_elision.md)
