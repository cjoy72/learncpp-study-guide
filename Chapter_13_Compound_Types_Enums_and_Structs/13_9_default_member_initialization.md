# 13.9 — Default member initialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.9 — Default member initialization
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **52.9%** (Lesson 9 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **50.6%** (Lesson 177 of 350 | **173** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.8 — Struct aggregate initialization](13_8_struct_aggregate_initialization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.10 — Passing and returning structs](13_10_passing_and_returning_structs.md)

---

Source: [LearnCPP 13.9](https://www.learncpp.com/cpp-tutorial/default-member-initialization/)

---

## Key Points

- **Default Member Initializers**:
  - Provide fallback default values directly in the struct definition:
    - `struct Fraction { int numerator{ 0 }; int denominator{ 1 }; };`
- **Precedence**:
  - Explicit aggregate initializers always override default member initializers:
    - `Fraction f{ 3, 4 };` uses `3` and `4`.
    - `Fraction f{};` uses defaults `0` and `1`.
- **Best Practice**:
  - **Always provide default member initializers** for struct members to prevent uninitialized indeterminate (garbage) values when an empty `{}` is used.

---

## Code Examples

### Example 1: Default Member Initializers
```cpp
#include <iostream>

struct Point
{
    double x{ 0.0 };
    double y{ 0.0 };
};

int main()
{
    Point p1{};           // Uses defaults: (0.0, 0.0)
    Point p2{ 4.5, 7.2 }; // Overrides defaults: (4.5, 7.2)

    std::cout << "p1: (" << p1.x << ", " << p1.y << ")
";
    std::cout << "p2: (" << p2.x << ", " << p2.y << ")
";

    return 0;
}
```

---

## Exercises

### Exercise 1: Identify the Bug
What is the danger of defining a struct without default member initializers as follows?
```cpp
struct User
{
    int id;
    bool isActive;
};

User u; // uninitialized!
```

<details>
<summary><b>Solution & Explanation</b></summary>

Because `User u;` does not use value-initialization (`{}`), and `User` has no default member initializers, both `id` and `isActive` are left uninitialized with indeterminate garbage memory values. Reading them leads to undefined behavior. Providing `{ 0 }` and `{ false }` as default member initializers prevents this.
</details>

---

### Exercise 2: Partial Override
Given `struct Vector { double x{ 1.0 }; double y{ 2.0 }; double z{ 3.0 }; };`, what are the coordinates of `Vector v{ 5.0 };`?

<details>
<summary><b>Solution & Explanation</b></summary>

- `x = 5.0` (explicitly initialized)
- `y = 2.0` (falls back to default member initializer)
- `z = 3.0` (falls back to default member initializer)
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 52.9% Complete (9/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 50.6% Complete (177/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.9 — Default member initialization**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **173 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.10 — Passing and returning structs](13_10_passing_and_returning_structs.md)
