# 22.4 — std::move

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.4 — std::move
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 4 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **80.0%** (Lesson 280 of 350 | **70** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.3 — Move constructors and move assignment](22_3_move_constructors_and_move_assignment.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.5 — std::unique_ptr](22_5_std_unique_ptr.md)

---

Source: [LearnCPP 22.4](https://www.learncpp.com/cpp-tutorial/stdmove/)

---

## Key Points

- **What is `std::move` (`<utility>`)?**:
  - `std::move` does **not** move anything!
  - It performs an unconditional cast of its argument to an **r-value reference** (`static_cast<std::remove_reference_t<T>&&>(t)`).
  - Tells the compiler: *"I am done using this object; you are permitted to steal its resources via move operations."*
- **Moved-from State**:
  - After an object is moved from, it is in a **valid but unspecified state**.
  - You can safely assign a new value to it or let it be destroyed, but you should not read its value.
- **When to Use**:
  - Swapping objects.
  - Passing an existing named object into a function that takes by value or rvalue reference when you no longer need the object.

---

## Code Examples

### Example 1: `std::move` in a Swap Function
```cpp
#include <iostream>
#include <string>
#include <utility> // for std::move

template <typename T>
void customSwap(T& a, T& b)
{
    T temp{ std::move(a) }; // Move construct temp from a (a now empty)
    a = std::move(b);       // Move assign b into a (b now empty)
    b = std::move(temp);    // Move assign temp into b
}

int main()
{
    std::string s1{ "Hello" };
    std::string s2{ "World" };

    customSwap(s1, s2); // 0 dynamic allocations!

    std::cout << s1 << ' ' << s2 << '
'; // "World Hello"
    return 0;
}
```

---

## Exercises

### Exercise 1: What Does `std::move` Actually Do?
Does calling `std::move(x)` execute any memory copying, moving, or CPU instructions?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** `std::move` is purely a compile-time cast. It casts an l-value expression to an r-value reference type so that the compiler can select a move constructor or move assignment operator overload instead of a copy overload.
</details>

---

### Exercise 2: Using Moved-From Objects
Is it legal to use a variable after `std::move` has been applied to it?

<details>
<summary><b>Solution & Explanation</b></summary>

It is legal to destroy it or reassign a brand-new value to it (e.g. `x = 10;`). However, you should never read its value or make assumptions about its contents, because standard library types are left in an indeterminate "valid but unspecified" state.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (4/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 80.0% Complete (280/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.4 — std::move**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **70 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.5 — std::unique_ptr](22_5_std_unique_ptr.md)
