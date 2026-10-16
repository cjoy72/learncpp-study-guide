# 17.5 — Arrays of references via std::reference_wrapper

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.5 — Arrays of references via std::reference_wrapper
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **35.7%** (Lesson 5 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **66.3%** (Lesson 232 of 350 | **118** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.4 — std::array of class types, and brace elision](17_4_std_array_of_class_types_and_brace_elision.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.6 — std::array and enumerations](17_6_std_array_and_enumerations.md)

---

Source: [LearnCPP 17.5](https://www.learncpp.com/cpp-tutorial/arrays-of-references-via-stdreference_wrapper/)

---

## Key Points

- **References Cannot Be Array Elements**:
  - In C++, references are not objects; they cannot be uninitialized, reseated, or have their addresses taken directly.
  - Therefore, `std::array<int&, 3>` is illegal and causes a compiler error!
- **The Solution: `std::reference_wrapper` (`<functional>`)**:
  - A copyable, assignable object that behaves like a reference.
  - Can be stored inside standard containers (`std::array`, `std::vector`).
  - Helper functions:
    - `std::ref(var)`: Creates a `std::reference_wrapper<T>`.
    - `std::cref(var)`: Creates a `std::reference_wrapper<const T>`.
  - Implicitly converts to `T&` or access via `.get()`.

---

## Code Examples

### Example 1: Array of References using `std::reference_wrapper`
```cpp
#include <array>
#include <functional> // for std::reference_wrapper and std::ref
#include <iostream>

int main()
{
    int a{ 1 };
    int b{ 2 };
    int c{ 3 };

    // Array of reference wrappers
    std::array<std::reference_wrapper<int>, 3> arr{ std::ref(a), std::ref(b), std::ref(c) };

    // Modifying through wrapper modifies original variable!
    arr[0].get() = 10;
    arr[1] = 20; // Implicit conversion

    std::cout << "a: " << a << ", b: " << b << '
'; // 10, 20
    return 0;
}
```

---

## Exercises

### Exercise 1: Why is `std::array<int&, 5>` Illegal?
Explain why the C++ language prohibits creating an array of raw references.

<details>
<summary><b>Solution & Explanation</b></summary>

C++ references are language aliases, not independent objects. They have no storage identity of their own, cannot be reseated, and cannot have pointers pointing to them. Arrays require elements to be real objects with distinct memory storage.
</details>

---

### Exercise 2: Modifying Original via Wrapper
If `arr[0]` holds a `std::reference_wrapper<int>` bound to variable `x`, does changing `arr[0].get() = 50;` change `x`?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** `std::reference_wrapper` holds an internal pointer to `x` and acts as an alias. Modifying its referred value modifies `x` directly.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 35.7% Complete (5/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 66.3% Complete (232/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.5 — Arrays of references via std::reference_wrapper**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **118 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.6 — std::array and enumerations](17_6_std_array_and_enumerations.md)
