# 16.1 — Introduction to containers and arrays

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.1 — Introduction to containers and arrays
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **7.7%** (Lesson 1 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **61.4%** (Lesson 215 of 350 | **135** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.x — Chapter 15 summary and quiz](../Chapter_15_More_on_Classes/15_x_chapter_15_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.2 — Introduction to std::vector and list constructors](16_2_introduction_to_std_vector_and_list_constructors.md)

---

Source: [LearnCPP 16.1](https://www.learncpp.com/cpp-tutorial/introduction-to-containers-and-arrays/)

---

## Key Points

- **The Scalability Problem**: Defining individual named variables (`testScore1`, `testScore2`, ..., `testScore30`) or plain struct members does not scale when managing many related values.
- **Containers**: A data type that provides storage for a collection of **unnamed objects** (called **elements**).
  - Because elements are unnamed, a container can hold any number of elements without needing unique identifiers for each.
  - **Length** (or **count** / **size**): The number of elements in a container. (Prefer "length" for element count to avoid confusion with byte `sizeof`).
  - **Homogeneous**: In C++, containers require all elements to have the **same type** (typically parameterized via class templates).
- **C++ Containers Library**:
  - A **container class** is a standard library class type implementing a container (e.g., `std::vector`, `std::array`).
  - *Pseudo-containers*: `C-style arrays`, `std::string`, and `std::vector<bool>` are containers in general programming, but do not satisfy all strict C++ standard container requirements.
- **Arrays**: A container that stores a sequence of elements **contiguously** in memory (adjacent with no gaps), enabling fast, direct access to any element.
- **Three Primary Array Types in C++**:
  1. **`std::vector`** (C++03): Most flexible dynamic array container class; has extra capabilities like runtime resizing.
  2. **`std::array`** (C++11): Fixed-size container class replacement for C-style arrays; supports `constexpr` and high efficiency for small arrays.
  3. **C-style arrays**: Inherited from C (built into the core language); behave strangely and are dangerous by modern standards.

---

## Code Examples

### Example 1: `std::string` as a Character Container
```cpp
#include <iostream>
#include <string>

int main()
{
    std::string name{ "Alex" }; // Container holding 4 unnamed char elements ('A', 'l', 'e', 'x')
    std::cout << name << " has " << name.length() << " characters\n";

    return 0;
}
```
**Output:**
```text
Alex has 4 characters
```

---

## Exercises

### Exercise 1: Why Container Elements Are Unnamed
Why aren't plain `struct`s (e.g., `struct Scores { int s1{}; int s2{}; int s3{}; };`) considered containers, and why is having unnamed elements essential for scalability?

<details>
<summary><b>Solution & Explanation</b></summary>

Plain structs require a unique identifier (name) for every data member, meaning you must manually write out each member name in code whenever you define or process them. Container elements are **unnamed** so a container can hold tens, thousands, or millions of elements and process them programmaticly (e.g., via indices and loops) without needing a unique variable name per element.
</details>

---

### Exercise 2: Homogeneous vs. Heterogeneous Containers and Array Types
1. What does it mean that C++ containers are **homogeneous**?
2. What defines an **array** compared to other container types, and what are the three primary array types in C++?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Homogeneous** means every element in the container must have the **exact same data type** (e.g., all `int` or all `double`).
2. An **array** stores its elements **contiguously** in adjacent memory locations with no gaps, providing fast direct access to any element. The three primary C++ array types are **`std::vector`**, **`std::array`**, and **C-style arrays**.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 7.7% Complete (1/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[████████████░░░░░░░░] 61.4% Complete (215/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.1 — Introduction to containers and arrays**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **135 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.2 — Introduction to std::vector and list constructors](16_2_introduction_to_std_vector_and_list_constructors.md)
