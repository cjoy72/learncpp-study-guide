# 13.8 — Struct aggregate initialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.8 — Struct aggregate initialization
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **47.1%** (Lesson 8 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **50.3%** (Lesson 176 of 350 | **174** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.7 — Introduction to structs, members, and member selection](13_7_introduction_to_structs_members_and_member_selection.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.9 — Default member initialization](13_9_default_member_initialization.md)

---

Source: [LearnCPP 13.8](https://www.learncpp.com/cpp-tutorial/struct-aggregate-initialization/)

---

## Key Points

- **Aggregates**:
  - A type with no user-declared or inherited constructors, no private or protected non-static data members, and no virtual functions. A simple `struct` is an aggregate!
- **Aggregate Initialization (Brace-Initialization)**:
  - Initialize members in declaration order using list initialization: `Employee joe{ 1, 32, 60000.0 };`.
- **Missing Initializers (Value-Initialization)**:
  - If fewer initializers are provided than members, the remaining members are **value-initialized** (zero-initialized for fundamental types):
    - `Employee joe{ 1 };` -> `id = 1`, `age = 0`, `wage = 0.0`.
  - Empty braces `{}` value-initializes all members: `Employee blank{};`.
- **Designated Initializers (C++20)**:
  - Allows specifying members by name: `Employee joe{ .id = 1, .wage = 60000.0 };`.
  - Members must be listed in the order they are declared in the struct! Unmentioned members are value-initialized.

---

## Code Examples

### Example 1: Aggregate and Designated Initialization
```cpp
#include <iostream>

struct Rectangle
{
    double length{ 1.0 };
    double width{ 1.0 };
};

int main()
{
    // Aggregate list initialization:
    Rectangle r1{ 5.0, 3.0 };

    // C++20 Designated initializers:
    Rectangle r2{ .length = 10.0 }; // width gets default 1.0

    std::cout << "r1: " << r1.length << " x " << r1.width << '
';
    std::cout << "r2: " << r2.length << " x " << r2.width << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Missing Initializers in Aggregates
Given:
```cpp
struct Foo { int a; int b; int c; };
Foo f{ 1 };
```
What are the values of `f.a`, `f.b`, and `f.c`?

<details>
<summary><b>Solution & Explanation</b></summary>

- `f.a = 1`
- `f.b = 0`
- `f.c = 0`

**Explanation**: In aggregate initialization, any members not explicitly provided an initializer are value-initialized (set to 0 for fundamental integer types).
</details>

---

### Exercise 2: C++20 Designated Initializers Rule
Why does `Employee e{ .wage = 50000.0, .id = 2 };` cause a compilation error in C++20 if `id` was declared before `wage` in `Employee`?

<details>
<summary><b>Solution & Explanation</b></summary>

C++20 designated initializers require members to be listed in the exact order of their declaration within the struct definition. Reversing the order violates C++ standard rules.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 47.1% Complete (8/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 50.3% Complete (176/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.8 — Struct aggregate initialization**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **174 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.9 — Default member initialization](13_9_default_member_initialization.md)
