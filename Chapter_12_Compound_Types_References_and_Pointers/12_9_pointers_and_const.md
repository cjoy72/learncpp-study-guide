# 12.9 — Pointers and const

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.9 — Pointers and const
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **56.2%** (Lesson 9 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **46.0%** (Lesson 161 of 350 | **189** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.8 — Null pointers](12_8_null_pointers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.10 — Pass by address](12_10_pass_by_address.md)

---

## Key Points
- **Pointer to `const` value (`const int* ptr`)**:
  - `const` is **before** the asterisk (`*`).
  - Treats the pointed-to value as constant (cannot modify `*ptr`).
  - The pointer itself is non-const and **can** be reseated to point to another address (`ptr = &y`).
  - Can point to either `const` or non-const lvalues.
- **`const` pointer (`int* const ptr`)**:
  - `const` is **after** the asterisk (`*`).
  - The pointer's address **cannot** be changed after initialization.
  - The pointed-to value is non-const and **can** be modified through the pointer (`*ptr = 6`).
- **`const` pointer to a `const` value (`const int* const ptr`)**:
  - Neither the address held by the pointer nor the value through the pointer can be modified.
- **Rule of thumb**:
  - `const` on the **left** of `*` belongs to the **value** (low-level `const`).
  - `const` on the **right** of `*` belongs to the **pointer** (top-level `const`).

## Code Examples

### Example 1: All Four Combinations of Pointers and `const`
```cpp
#include <iostream>

int main()
{
    int v{ 5 };
    int w{ 10 };

    int* ptr0{ &v };             // non-const pointer to non-const int (can change *ptr0 and ptr0)
    const int* ptr1{ &v };       // non-const pointer to const int (can change ptr1, not *ptr1)
    int* const ptr2{ &v };       // const pointer to non-const int (can change *ptr2, not ptr2)
    const int* const ptr3{ &v }; // const pointer to const int (can change neither)

    ptr1 = &w;  // ok: reseating pointer to const
    *ptr2 = 7;  // ok: modifying value via const pointer

    std::cout << *ptr0 << ' ' << *ptr1 << ' ' << *ptr2 << ' ' << *ptr3 << '\n';
    return 0;
}
```

## Exercises

### Exercise 1: Identify Valid and Invalid Pointer Operations
Given `int a{ 1 }, b{ 2 };`, which operations below fail to compile?
```cpp
const int* p1{ &a };
int* const p2{ &a };

*p1 = 10; // (1)
p1 = &b;  // (2)
*p2 = 20; // (3)
p2 = &b;  // (4)
```

<details><summary><b>Solution & Explanation</b></summary>

- **(1) `*p1 = 10;`** — **Fails to compile**: `p1` is a pointer to `const int`, so the value cannot be modified through `p1`.
- **(2) `p1 = &b;`** — **Valid**: `p1` itself is not `const`, so it can point to a different object.
- **(3) `*p2 = 20;`** — **Valid**: `p2` points to a non-const `int`.
- **(4) `p2 = &b;`** — **Fails to compile**: `p2` is a `const` pointer (`* const`), so its address cannot be changed after initialization.
</details>

### Exercise 2: Write Declarations from Descriptions
Write the C++ declaration for:
1. A non-const pointer `pA` to a `const double`.
2. A `const` pointer `pB` to a non-const `char` initialized to the address of `ch`.
3. A `const` pointer `pC` to a `const int` initialized to the address of `x`.

<details><summary><b>Solution & Explanation</b></summary>

1. `const double* pA{};`
2. `char* const pB{ &ch };`
3. `const int* const pC{ &x };`
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 56.2% Complete (9/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 46.0% Complete (161/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.9 — Pointers and const**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **189 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.10 — Pass by address](12_10_pass_by_address.md)
