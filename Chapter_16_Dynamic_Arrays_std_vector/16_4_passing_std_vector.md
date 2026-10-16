# 16.4 — Passing std::vector

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.4 — Passing std::vector
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **30.8%** (Lesson 4 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **62.3%** (Lesson 218 of 350 | **132** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.3 — std::vector and the unsigned length and subscript problem](16_3_std_vector_and_the_unsigned_length_and_subscript_problem.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.5 — Returning std::vector, and an introduction to move semantics](16_5_returning_std_vector_and_an_introduction_to_move_semantics.md)

---

Source: [LearnCPP 16.4](https://www.learncpp.com/cpp-tutorial/passing-stdvector/)

---

## Key Points

- **Pass by `const` Reference**: Passing a `std::vector` by value copies all elements (expensive!). Always pass `std::vector` by **`const` reference** (`const std::vector<T>&`) unless you need to modify the caller's vector.
- **CTAD Does Not Work on Function Parameters**:
  - You cannot write `void passByRef(const std::vector& arr)`. You must specify the element type explicitly (e.g., `const std::vector<int>&`) or use templates.
- **Passing Vectors of Any Element Type**:
  1. **Function Template Parameterizing `T`**:
     ```cpp
     template <typename T>
     void passByRef(const std::vector<T>& arr)
     ```
     Accepts `std::vector` of any element type `T`.
  2. **Generic Template or C++20 Abbreviated Function Template (`const auto&`)**:
     ```cpp
     void passByRef(const auto& arr) // or template <typename T> void passByRef(const T& arr)
     ```
     Accepts *any* indexable container (`std::vector`, `std::array`, `std::string`, etc.).
- **Asserting on Vector Length**:
  - Because `std::vector::size()` is not `constexpr` on runtime vectors, you cannot `static_assert` on a vector parameter's length; use runtime `assert(arr.size() > N)` or check bounds with an `if` statement.

---

## Code Examples

### Example 1: Passing `std::vector` via Function Templates
```cpp
#include <iostream>
#include <vector>

template <typename T>
void printFirst(const std::vector<T>& arr)
{
    if (!arr.empty())
        std::cout << arr[0] << '\n';
}

int main()
{
    std::vector primes{ 2, 3, 5, 7, 11 };
    printFirst(primes); // Instantiates printFirst(const std::vector<int>&)

    std::vector dbl{ 1.1, 2.2, 3.3 };
    printFirst(dbl);    // Instantiates printFirst(const std::vector<double>&)

    return 0;
}
```
**Output:**
```text
2
1.1
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Bounds-Checked `printElement` Template
Write a function that takes two parameters: a `std::vector` and an index. If the index is out of bounds, print an error. If the index is in bounds, print the value of the element.
The following sample program should compile:
```cpp
#include <iostream>
#include <vector>

// Write your printElement function here

int main()
{
    std::vector v1 { 0, 1, 2, 3, 4 };
    printElement(v1, 2);
    printElement(v1, 5);

    std::vector v2 { 1.1, 2.2, 3.3 };
    printElement(v2, 0);
    printElement(v2, -1);

    return 0;
}
```
and produce the following result:
```text
The element has value 2
Invalid index
The element has value 1.1
Invalid index
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

// index must be a signed int (not std::size_t) so we can detect negative arguments like -1!
template <typename T>
void printElement(const std::vector<T>& arr, int index)
{
    if (index < 0 || index >= static_cast<int>(arr.size())) // In C++20, can use std::ssize(arr)
        std::cout << "Invalid index\n";
    else
        std::cout << "The element has value " << arr[static_cast<std::size_t>(index)] << '\n';
}

int main()
{
    std::vector v1 { 0, 1, 2, 3, 4 };
    printElement(v1, 2);
    printElement(v1, 5);

    std::vector v2 { 1.1, 2.2, 3.3 };
    printElement(v2, 0);
    printElement(v2, -1);

    return 0;
}
```
**Explanation:** If `index` were `std::size_t`, passing `-1` would implicitly wrap around to a huge positive number (still caught by `>= arr.size()`, but triggers a sign conversion warning at the call site). Using `int index` cleanly catches `index < 0`.
</details>

---

### Exercise 2: `const std::vector<T>&` vs. `const auto&`
When should you prefer `template <typename T> void foo(const std::vector<T>& v)` over `void foo(const auto& v)`?

<details>
<summary><b>Solution & Explanation</b></summary>

- Prefer **`const std::vector<T>&`** when the function is specifically designed to operate only on a `std::vector` (e.g., it calls vector-specific operations like `.capacity()` or `.resize()` on a non-const ref, or you want the compiler to reject non-vector types at the call site).
- Prefer **`const auto&`** when the function can work generically with any container supporting the used operations (like `std::array`, `std::vector`, or `std::string`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 30.8% Complete (4/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[████████████░░░░░░░░] 62.3% Complete (218/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.4 — Passing std::vector**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **132 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.5 — Returning std::vector, and an introduction to move semantics](16_5_returning_std_vector_and_an_introduction_to_move_semantics.md)
