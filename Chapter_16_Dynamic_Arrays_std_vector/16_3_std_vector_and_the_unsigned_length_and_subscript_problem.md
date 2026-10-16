# 16.3 — std::vector and the unsigned length and subscript problem

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.3 — std::vector and the unsigned length and subscript problem
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **23.1%** (Lesson 3 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **62.0%** (Lesson 217 of 350 | **133** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.2 — Introduction to std::vector and list constructors](16_2_introduction_to_std_vector_and_list_constructors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.4 — Passing std::vector](16_4_passing_std_vector.md)

---

Source: [LearnCPP 16.3](https://www.learncpp.com/cpp-tutorial/stdvector-and-the-unsigned-length-and-subscript-problem/)

---

## Key Points

- **The Container Length Sign Problem**: Standard library containers use **unsigned** integers for lengths and indices (a historical design mistake from C++98).
- **Narrowing Sign Conversions Recap**:
  - Converting between signed and unsigned types at **runtime** is a **narrowing conversion** (disallowed in `{}` list init; triggers `-Wsign-conversion` warnings elsewhere).
  - If the source value is **`constexpr`** and can be represented in the target type (e.g., `constexpr int s{ 5 };`), the conversion is **non-narrowing** and safe.
- **`size_type`**:
  - Every standard container defines a nested typedef `T::size_type` (e.g., `std::vector<int>::size_type`) for its length and indices.
  - `size_type` is almost always an alias for **`std::size_t`** (an unsigned type).
- **Getting the Length of a `std::vector`**:
  1. **`v.size()`** (member function): Returns length as unsigned `size_type` (`std::size_t`). (Note: `std::vector` has no `.length()` member).
  2. **`std::size(v)`** (C++17 non-member function): Calls `v.size()`, returning unsigned `size_type` (also works on non-decayed C-style arrays).
  3. **`std::ssize(v)`** (C++20 non-member function): Returns length as a **large signed integral type** (usually `std::ptrdiff_t`). Cast to `int` (`static_cast<int>(std::ssize(v))`) or use `auto`.
- **`operator[]` vs. `at()`**:
  - **`v[i]`**: No bounds checking (fast; out-of-bounds is undefined behavior).
  - **`v.at(i)`**: Performs **runtime bounds checking**; throws `std::out_of_range` exception (terminating the program if unhandled) on invalid index. Slower than `operator[]`.
- **Indexing `std::vector` Without Warnings**:
  - Literal or `constexpr int` indices convert implicitly to `std::size_t` without warnings.
  - For non-constexpr indices, use `std::size_t` (only for indexing), `static_cast<std::size_t>(index)`, or index the underlying C-style array pointer via **`v.data()[index]`** (which accepts signed and unsigned indices!).

---

## Code Examples

### Example 1: Getting Vector Length (`size()`, `std::size()`, `std::ssize()`)
```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector prime{ 2, 3, 5, 7, 11 };

    std::cout << "size():      " << prime.size() << '\n';       // unsigned size_type
    std::cout << "std::size(): " << std::size(prime) << '\n';   // C++17: unsigned size_type
    std::cout << "std::ssize():" << std::ssize(prime) << '\n';  // C++20: signed std::ptrdiff_t

    int length{ static_cast<int>(std::ssize(prime)) };
    std::cout << "int length:  " << length << '\n';

    return 0;
}
```
**Output:**
```text
size():      5
std::size(): 5
std::ssize():5
int length:  5
```

### Example 2: `operator[]`, `at()`, and `data()` Indexing
```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector prime{ 2, 3, 5, 7, 11 };

    constexpr int cIdx{ 3 };
    std::cout << prime[cIdx] << '\n';        // OK: constexpr int converts safely to std::size_t
    std::cout << prime.at(cIdx) << '\n';     // OK: runtime bounds-checked access

    int runtimeIdx{ 3 };
    std::cout << prime.data()[runtimeIdx] << '\n'; // OK: data() returns pointer, accepts signed int!

    return 0;
}
```
**Output:**
```text
7
7
7
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Length, `operator[]`, and `at()`
Initialize a `std::vector` with the following values: `'h'`, `'e'`, `'l'`, `'l'`, `'o'`. Then print the length of the array (use `std::size()`). Finally, print the value of the element with index `1` using the subscript operator and the `at()` member function.
The program should output:
```text
The array has 5 elements.
ee
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

int main()
{
    std::vector arr{ 'h', 'e', 'l', 'l', 'o' };
    std::cout << "The array has " << std::size(arr) << " elements.\n";
    std::cout << arr[1] << arr.at(1) << '\n';

    return 0;
}
```
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2): Understanding `size_type`
1. What is `size_type` and what is it used for?
2. What type does `size_type` default to? Is it signed or unsigned?
3. Which functions to get the length of a container return `size_type`?

<details>
<summary><b>Solution & Explanation</b></summary>

1. `size_type` is a nested typedef defined in standard library containers that aliases the type used to store the length (and indices, if supported) of the container.
2. It defaults to `std::size_t`, which is an **unsigned** integral type.
3. Both the **`size()`** member function and **`std::size()`** return `size_type` (whereas C++20's `std::ssize()` returns a signed type, typically `std::ptrdiff_t`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 23.1% Complete (3/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[████████████░░░░░░░░] 62.0% Complete (217/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.3 — std::vector and the unsigned length and subscript problem**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **133 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.4 — Passing std::vector](16_4_passing_std_vector.md)
