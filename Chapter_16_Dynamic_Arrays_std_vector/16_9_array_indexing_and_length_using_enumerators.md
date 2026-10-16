# 16.9 — Array indexing and length using enumerators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.9 — Array indexing and length using enumerators
> - **Chapter Progress:** `[██████████████░░░░░░]` **69.2%** (Lesson 9 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **63.7%** (Lesson 223 of 350 | **127** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.8 — Range-based for loops (for-each)](16_8_range_based_for_loops_for_each.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.10 — std::vector resizing and capacity](16_10_std_vector_resizing_and_capacity.md)

---

Source: [LearnCPP 16.9](https://www.learncpp.com/cpp-tutorial/array-indexing-and-length-using-enumerators/)

---

## Key Points

- **Documenting Array Indices with Unscoped Enumerators**:
  - Magic integer indices (`testScores[2]`) don't explain what element `2` represents.
  - **Unscoped enumerators** (`enum Names` inside a `namespace` or class) implicitly convert to `std::size_t` and are `constexpr` (avoiding narrowing sign conversion warnings): `testScores[Students::stan] = 76;`.
  - If indexing with a **non-constexpr** variable of an unscoped enum type, specify an unsigned underlying type (`enum Names : unsigned int`) to prevent sign conversion warnings.
- **Count Enumerators**:
  - Define an extra final enumerator (e.g., `max_students`) when all preceding enumerators use default values (`0, 1, 2, ...`).
  - Its value automatically equals the **count** of preceding enumerators.
  - Use the count enumerator to set initial vector length (`std::vector<int> testScores(Students::max_students);`) or to **`assert(std::size(arr) == max_students)`** (or `static_assert` for `constexpr` arrays) that an initializer list has the right number of elements.
- **Scoped Enumerations (`enum class`) as Indices**:
  - `enum class` does not implicitly convert to integers. Either overload unary `operator+` (`+StudentNames::stan`) to cast to the underlying type, or prefer a regular `enum` inside a `namespace`.

---

## Code Examples

### Example 1: Indexing and Asserting Length with an Unscoped Enum in a Namespace
```cpp
#include <cassert>
#include <iostream>
#include <vector>

namespace Students
{
    enum Names
    {
        kenny,        // 0
        kyle,         // 1
        stan,         // 2
        butters,      // 3
        cartman,      // 4
        max_students  // 5 (count enumerator)
    };
}

int main()
{
    std::vector testScores{ 78, 94, 66, 77, 14 };

    // Ensure the number of initializers matches the number of students
    assert(std::size(testScores) == Students::max_students);

    testScores[Students::stan] = 76;
    std::cout << "Stan's updated score: " << testScores[Students::stan] << '\n';
    std::cout << "Total students: " << Students::max_students << '\n';

    return 0;
}
```
**Output:**
```text
Stan's updated score: 76
Total students: 5
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Animal Legs with Enumerators
Create a program-defined `enum` (inside a `namespace`) containing the names of the following animals: `chicken`, `dog`, `cat`, `elephant`, `duck`, and `snake`. Define an array with an element for each of these animals, and use an initializer list to initialize each element to hold the number of legs that animal has. Assert that the array has the correct number of initializers.
Write a `main()` function that prints the number of legs an elephant has, using the enumerator.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cassert>
#include <iostream>
#include <vector>

namespace Animals
{
    enum Animals
    {
        chicken,
        dog,
        cat,
        elephant,
        duck,
        snake,
        max_animals
    };

    const std::vector legs{ 2, 4, 4, 4, 2, 0 };
}

int main()
{
    // Ensure the number of legs is the same as the number of animals
    assert(std::size(Animals::legs) == Animals::max_animals);

    std::cout << "An elephant has " << Animals::legs[Animals::elephant] << " legs.\n";

    return 0;
}
```
</details>

---

### Exercise 2: Why Non-`constexpr` Enum Variables Can Warn When Indexing
Why does `testScores[Students::stan]` compile without sign conversion warnings, whereas `Students::Names s{ Students::stan }; testScores[s];` may trigger a sign conversion warning unless `enum Names : unsigned int` is used?

<details>
<summary><b>Solution & Explanation</b></summary>

- `Students::stan` is an enumerator, which is implicitly **`constexpr`**. Converting a non-negative `constexpr` signed value to `std::size_t` at compile time is **not** a narrowing conversion.
- `s` is a **non-`constexpr`** variable, and the underlying type of an unscoped `enum` is implementation-defined (often signed `int`). Converting a runtime signed `int` to unsigned `std::size_t` is a narrowing sign conversion unless the enum's underlying type is explicitly set to an unsigned type (`enum Names : unsigned int`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 69.2% Complete (9/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 63.7% Complete (223/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.9 — Array indexing and length using enumerators**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **127 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.10 — std::vector resizing and capacity](16_10_std_vector_resizing_and_capacity.md)
