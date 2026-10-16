# 13.7 — Introduction to structs, members, and member selection

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.7 — Introduction to structs, members, and member selection
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **41.2%** (Lesson 7 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 175 of 350 | **175** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.6 — Scoped enumerations (enum classes)](13_6_scoped_enumerations_enum_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.8 — Struct aggregate initialization](13_8_struct_aggregate_initialization.md)

---

Source: [LearnCPP 13.7](https://www.learncpp.com/cpp-tutorial/introduction-to-structs-members-and-member-selection/)

---

## Key Points

- **Structs**:
  - A program-defined compound type that allows bundling multiple variables of different types into a single cohesive unit.
  - Variables declared inside a struct are called **member variables** (or fields).
- **Member Selection Operator (`.`)**:
  - Use the member selection operator (`.` dot) to access individual member variables: `object.member`.
- **Public by Default**:
  - In a `struct`, all members are public by default (anyone with access to the struct object can read and modify them).

---

## Code Examples

### Example 1: Defining a Struct and Accessing Members
```cpp
#include <iostream>

struct Employee
{
    int id{};
    int age{};
    double wage{};
};

int main()
{
    Employee joe{};
    joe.id = 14;
    joe.age = 32;
    joe.wage = 65000.0;

    std::cout << "Joe's ID: " << joe.id << ", Wage: $" << joe.wage << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Member Selection
Define a struct `Point3d` with three `double` members: `x`, `y`, and `z`. Create an instance `p` and set coordinates to `(1.0, 2.0, 3.0)`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
struct Point3d
{
    double x{};
    double y{};
    double z{};
};

int main()
{
    Point3d p{};
    p.x = 1.0;
    p.y = 2.0;
    p.z = 3.0;
    return 0;
}
```
</details>

---

### Exercise 2: Syntax Trap
What compilation error occurs if you forget the trailing semicolon at the end of a struct definition?

<details>
<summary><b>Solution & Explanation</b></summary>

The compiler attempts to parse whatever comes after the struct definition as the variable name or return type associated with the struct declaration, resulting in confusing syntax errors on subsequent lines.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 41.2% Complete (7/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 50.0% Complete (175/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.7 — Introduction to structs, members, and member selection**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **175 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.8 — Struct aggregate initialization](13_8_struct_aggregate_initialization.md)
