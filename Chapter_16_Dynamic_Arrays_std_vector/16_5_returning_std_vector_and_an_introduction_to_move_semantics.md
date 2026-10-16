# 16.5 — Returning std::vector, and an introduction to move semantics

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.5 — Returning std::vector, and an introduction to move semantics
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **38.5%** (Lesson 5 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **62.6%** (Lesson 219 of 350 | **131** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.4 — Passing std::vector](16_4_passing_std_vector.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.6 — Arrays and loops](16_6_arrays_and_loops.md)

---

Source: [LearnCPP 16.5](https://www.learncpp.com/cpp-tutorial/returning-stdvector-and-an-introduction-to-move-semantics/)

---

## Key Points

- **Copy Semantics**: Defines how objects are copied (e.g., via the copy constructor). Initializing `std::vector arr2{ arr1 };` from an **lvalue** copies every element so both vectors can exist independently.
- **Move Semantics**:
  - Defines how ownership of dynamically allocated data is **transferred ("stolen")** from one object to another instead of copying.
  - Moving a `std::vector` only reassigns a few internal pointers—making it **trivial and fast** (O(1)) regardless of how many elements are in the vector!
- **When Move Semantics Is Invoked Automatically**:
  1. The type supports move semantics (`std::vector` and `std::string` both do!).
  2. The object is initialized with (or assigned) an **rvalue (temporary)** of the same type.
  3. The move isn't already elided by the compiler (copy/move elision).
- **Returning `std::vector` by Value Is Fast**:
  - Returning a local `std::vector` by value either triggers **copy elision** (zero cost) or **move semantics** (near-zero cost).
  - **Best Practice**: For move-capable types (`std::vector`, `std::string`), **pass by `const` reference** and **return by value**.

---

## Code Examples

### Example 1: Returning a `std::vector` by Value (Move Semantics / Elision)
```cpp
#include <iostream>
#include <vector>

std::vector<int> generate() // Return by value is cheap for std::vector!
{
    std::vector arr1{ 1, 2, 3, 4, 5 };
    return arr1; // Moved (or elided) into caller — no expensive element copy!
}

int main()
{
    std::vector arr2{ generate() };
    arr2[0] = 7;

    std::cout << arr2[0] << ' ' << arr2[4] << '\n';
    return 0;
}
```
**Output:**
```text
7 5
```

---

## Exercises

### Exercise 1: Copy Semantics vs. Move Semantics
In the code below, identify whether **copy semantics** or **move semantics** (if not elided) is used for `v2` and `v3`, and explain why:
```cpp
std::vector<int> makeVec() { return { 10, 20, 30 }; }

int main()
{
    std::vector v1{ 1, 2, 3 };
    std::vector v2{ v1 };
    std::vector v3{ makeVec() };
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **`v2` uses copy semantics**: `v1` is a named **lvalue** that stays in scope and can still be used after `v2` is initialized, so `v2` must make an independent copy of `v1`'s elements.
- **`v3` uses move semantics (or copy elision)**: `makeVec()` returns a temporary **rvalue** that is destroyed at the end of the expression. `v3` steals the temporary's internal buffer instead of copying the elements.
</details>

---

### Exercise 2: Why Not Pass by Value or Return by Reference?
1. If `std::vector` supports move semantics, why shouldn't we pass `std::vector` arguments by value?
2. Why shouldn't we return a local `std::vector` by `const` reference to avoid copying?

<details>
<summary><b>Solution & Explanation</b></summary>

1. When you pass an lvalue argument `v1` to a value parameter `std::vector<int> param`, `v1` cannot be moved from because the caller still owns `v1` and may use it after the call. Thus passing an lvalue by value forces a full **copy**. Pass by `const` reference avoids copying for both lvalues and rvalues.
2. A local `std::vector` created inside a function is destroyed when the function returns. Returning a reference to it leaves the caller with a **dangling reference** (undefined behavior).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 38.5% Complete (5/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 62.6% Complete (219/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.5 — Returning std::vector, and an introduction to move semantics**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **131 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.6 — Arrays and loops](16_6_arrays_and_loops.md)
