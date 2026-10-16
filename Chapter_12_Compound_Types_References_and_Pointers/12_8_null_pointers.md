# 12.8 — Null pointers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.8 — Null pointers
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 8 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **45.7%** (Lesson 160 of 350 | **190** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.7 — Introduction to pointers](12_7_introduction_to_pointers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.9 — Pointers and const](12_9_pointers_and_const.md)

---

## Key Points
- A **null pointer** is a pointer holding a **null value**, meaning it is not pointing at anything.
- **Creating a null pointer**: Value-initialize the pointer (`int* ptr{};`) or use the null pointer literal `nullptr` (`int* ptr{ nullptr };`).
- **Best practice**: Use `nullptr` when you need a null pointer literal. Avoid legacy C literals `0` and `NULL`.
- **Dereferencing a null pointer** causes **undefined behavior** (typically a crash).
- **Checking for null**: Pointers implicitly convert to `bool` (`nullptr` converts to `false`, non-null converts to `true`). You can test `if (ptr)` or `if (ptr != nullptr)`.
- **Dangling pointers vs. Null pointers**: Conditionals can only check if a pointer is null; they **cannot** detect whether a non-null pointer is valid or dangling.
- **Best practice**: Ensure every pointer either holds the address of a valid object or is set to `nullptr`. Favor references over pointers unless pointer capabilities (reseating or `nullptr`) are needed.

## Code Examples

### Example 1: Initializing, Assigning, and Checking `nullptr`
```cpp
#include <iostream>

int main()
{
    int* ptr{}; // value-initialized to nullptr

    if (!ptr)
        std::cout << "ptr is initially null\n";

    int x{ 42 };
    ptr = &x; // now points to a valid object

    if (ptr) // safe check before dereferencing
        std::cout << "ptr points to: " << *ptr << '\n';

    ptr = nullptr; // reset back to null
    return 0;
}
```

## Exercises

### Exercise 1: Official LearnCPP Quiz — Question #1
1a) Can we determine whether a pointer is a null pointer or not? If so, how?  
1b) Can we determine whether a non-null pointer is valid or dangling? If so, how?

<details><summary><b>Solution & Explanation</b></summary>

- **1a)** Yes, we can use a conditional (`if (ptr)` or `ptr == nullptr`). A pointer converts to Boolean `false` if it is a null pointer, and `true` otherwise.
- **1b)** No, there is no easy way to determine whether a non-null pointer is valid or dangling.
</details>

### Exercise 2: Official LearnCPP Quiz — Question #2
For each subitem, answer whether the action described will result in behavior that is: **predictable**, **undefined**, or **possibly undefined** (if possibly undefined, clarify when):
- 2a) Assigning the address of an object to a non-const pointer
- 2b) Assigning `nullptr` to a pointer
- 2c) Dereferencing a pointer to a valid object
- 2d) Dereferencing a dangling pointer
- 2e) Dereferencing a null pointer
- 2f) Dereferencing a non-null pointer

<details><summary><b>Solution & Explanation</b></summary>

- **2a)** **Predictable** (copies the address into the pointer object).
- **2b)** **Predictable**.
- **2c)** **Predictable**.
- **2d)** **Undefined**.
- **2e)** **Undefined**.
- **2f)** **Possibly undefined** (undefined if the pointer is dangling).
</details>

### Exercise 3: Official LearnCPP Quiz — Question #3
Why should we set pointers that aren’t pointing to a valid object to `nullptr`?

<details><summary><b>Solution & Explanation</b></summary>

We cannot determine whether a non-null pointer is valid or dangling, and accessing a dangling pointer results in undefined behavior. By ensuring all pointers either point to valid objects or are set to `nullptr`, we can test for null using a conditional and safely assume any non-null pointer is valid.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (8/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 45.7% Complete (160/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.8 — Null pointers**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **190 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.9 — Pointers and const](12_9_pointers_and_const.md)
