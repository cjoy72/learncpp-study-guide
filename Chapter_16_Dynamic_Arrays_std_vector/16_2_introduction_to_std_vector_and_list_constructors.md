# 16.2 — Introduction to std::vector and list constructors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.2 — Introduction to std::vector and list constructors
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **15.4%** (Lesson 2 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **61.7%** (Lesson 216 of 350 | **134** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.1 — Introduction to containers and arrays](16_1_introduction_to_containers_and_arrays.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.3 — std::vector and the unsigned length and subscript problem](16_3_std_vector_and_the_unsigned_length_and_subscript_problem.md)

---

Source: [LearnCPP 16.2](https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector-and-list-constructors/)

---

## Key Points

- **`std::vector`**: Defined in `<vector>` as a class template (`std::vector<T>`).
  - Value initialization (`std::vector<int> empty{};`) creates an empty vector with `0` elements.
- **List Construction & CTAD**:
  - Containers have a **list constructor** that accepts a braced initializer list (`{ 2, 3, 5, 7 }`), allocates storage, sets the length, and initializes elements in order.
  - Use C++17 **CTAD** (Class Template Argument Deduction) to omit explicit template arguments when initializers are provided: `std::vector primes{ 2, 3, 5, 7 };`.
- **Subscript Operator (`operator[]`)**:
  - Accesses elements using a **zero-based index** (`0` to `N - 1`). Returns a reference to the actual element.
  - **No bounds checking**: Indexing outside `0` to `N - 1` (including index `N`!) causes **undefined behavior**.
- **Contiguous Memory & Random Access**:
  - Array elements occupy adjacent memory addresses (`sizeof(T)` bytes apart), enabling fast **random access** (O(1) direct access to any element).
- **Constructing a Vector of Specific Length (`std::vector<T>(N)`)**:
  - `std::vector<int> data(10);` uses `explicit std::vector<T>(std::size_t)` to create `10` value-initialized (`0`) elements.
  - **Must use direct initialization `()`**, because non-empty `{}` always prefers a matching **list constructor**:
    - `std::vector<int> v1{ 10 };` $\rightarrow$ **1 element** with value `10` (list constructor).
    - `std::vector<int> v2( 10 );` $\rightarrow$ **10 elements** value-initialized to `0` (length constructor).
  - For class/struct member default initializers (where `()` is disallowed), use: `std::vector<int> v{ std::vector<int>(8) };`.
- **`const` and `constexpr`**:
  - `const std::vector<int>` is allowed (makes the vector and its elements read-only). Do **not** make the element type `const` (`std::vector<const int>` is disallowed).
  - `std::vector` **cannot** be made `constexpr` (use `std::array` if you need `constexpr`).

---

## Code Examples

### Example 1: List Construction, CTAD, and Subscripting
```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector primes{ 2, 3, 5, 7, 11 }; // CTAD deduces std::vector<int> of length 5

    std::cout << "First prime: " << primes[0] << '\n';
    std::cout << "Second prime: " << primes[1] << '\n';
    std::cout << "Sum of all 5: " << primes[0] + primes[1] + primes[2] + primes[3] + primes[4] << '\n';

    return 0;
}
```
**Output:**
```text
First prime: 2
Second prime: 3
Sum of all 5: 28
```

### Example 2: Braced `{}` vs. Parenthesized `()` Initialization
```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector<int> v1{ 5 }; // List constructor: 1 element with value 5
    std::vector<int> v2( 5 ); // Explicit length constructor: 5 elements with value 0

    std::cout << "v1[0] = " << v1[0] << '\n';
    std::cout << "v2[0] = " << v2[0] << ", v2[4] = " << v2[4] << '\n';

    return 0;
}
```
**Output:**
```text
v1[0] = 5
v2[0] = 0, v2[4] = 0
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1 & #2): CTAD and `{}` vs. `()`
1. Define a `std::vector` using CTAD and initialize it with the first 5 positive square numbers (`1`, `4`, `9`, `16`, and `25`).
2. What is the behavioral difference between these two definitions?
```cpp
std::vector<int> v1 { 5 };
std::vector<int> v2 ( 5 );
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Definition**:
```cpp
std::vector squares{ 1, 4, 9, 16, 25 };
```
2. **Behavioral Difference**:
- `v1` invokes the **list constructor** to define a **1-element** vector containing the value `5`.
- `v2` invokes the **non-list length constructor** to define a **5-element** vector whose elements are value-initialized to `0`.
</details>

---

### Exercise 2 (Official LearnCPP Quiz #3): Vector of Specific Length
Define a `std::vector` (using an explicit template type argument) to hold the high temperature (to the nearest tenth of a degree) for each day of a year (assume 365 days in a year).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <vector>

std::vector<double> temperature(365); // Creates a vector of 365 value-initialized (0.0) doubles
```
**Explanation:** Because `365` is a length (not an element value) and there are no element initializers for CTAD, we must explicitly specify `<double>` and use direct initialization `(365)`.
</details>

---

### Exercise 3 (Official LearnCPP Quiz #4): Sum and Product of 3 User Integers
Using a `std::vector`, write a program that asks the user to enter 3 integral values. Print the sum and product of those values.
The output should match:
```text
Enter 3 integers: 3 4 5
The sum is: 12
The product is: 60
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector<int> arr(3); // create a vector of length 3

    std::cout << "Enter 3 integers: ";
    std::cin >> arr[0] >> arr[1] >> arr[2];

    std::cout << "The sum is: " << arr[0] + arr[1] + arr[2] << '\n';
    std::cout << "The product is: " << arr[0] * arr[1] * arr[2] << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 15.4% Complete (2/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[████████████░░░░░░░░] 61.7% Complete (216/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.2 — Introduction to std::vector and list constructors**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **134 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.3 — std::vector and the unsigned length and subscript problem](16_3_std_vector_and_the_unsigned_length_and_subscript_problem.md)
