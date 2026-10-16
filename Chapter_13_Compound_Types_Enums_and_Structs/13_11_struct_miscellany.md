# 13.11 — Struct miscellany

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.11 — Struct miscellany
> - **Chapter Progress:** `[█████████████░░░░░░░]` **64.7%** (Lesson 11 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **51.1%** (Lesson 179 of 350 | **171** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.10 — Passing and returning structs](13_10_passing_and_returning_structs.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.12 — Member selection with pointers and references](13_12_member_selection_with_pointers_and_references.md)

---

Source: [LearnCPP 13.11](https://www.learncpp.com/cpp-tutorial/struct-miscellany/)

---

## Key Points

- **Nested Structs**:
  - Structs can contain members that are themselves other structs:
    - `struct Company { Employee ceo{}; int numEmployees{}; };`
- **Struct Size and Padding (Alignment)**:
  - The size of a struct is **not always the sum of the sizes of its members**!
  - Compilers add invisible **padding bytes** to align data members to word boundaries for CPU performance.
- **Member Ordering Optimization**:
  - To minimize padding and binary size, declare members in decreasing order of size (e.g., pointers/doubles (8 bytes) first, ints (4 bytes) second, shorts (2 bytes) third, chars/bools (1 byte) last).

---

## Code Examples

### Example 1: Struct Padding and Size
```cpp
#include <iostream>

struct Unoptimized
{
    char a;   // 1 byte
    // 7 bytes padding
    double b; // 8 bytes
    char c;   // 1 byte
    // 7 bytes padding
}; // Total size: 24 bytes!

struct Optimized
{
    double b; // 8 bytes
    char a;   // 1 byte
    char c;   // 1 byte
    // 6 bytes padding
}; // Total size: 16 bytes!

int main()
{
    std::cout << "Unoptimized size: " << sizeof(Unoptimized) << '
'; // 24
    std::cout << "Optimized size:   " << sizeof(Optimized) << '
';   // 16
    return 0;
}
```

---

## Exercises

### Exercise 1: Nested Struct Access
Given:
```cpp
struct Point { int x{}; int y{}; };
struct Line { Point start{}; Point end{}; };
Line l{};
```
How do you access the `x` coordinate of the `end` point of `l`?

<details>
<summary><b>Solution & Explanation</b></summary>

`l.end.x`

**Explanation**: Chain member access operators from the outer struct to the inner struct member.
</details>

---

### Exercise 2: Why Does Struct Size Exceed Member Sum?
Why might `sizeof(struct { char c; int i; })` be 8 bytes instead of 5 bytes on a 64-bit platform?

<details>
<summary><b>Solution & Explanation</b></summary>

CPU architectures access 4-byte integers most efficiently when stored at memory addresses divisible by 4. The compiler inserts 3 padding bytes after `char c` so that `int i` is aligned on a 4-byte boundary.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 64.7% Complete (11/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 51.1% Complete (179/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.11 — Struct miscellany**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **171 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.12 — Member selection with pointers and references](13_12_member_selection_with_pointers_and_references.md)
