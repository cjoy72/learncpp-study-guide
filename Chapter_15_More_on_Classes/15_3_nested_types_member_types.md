# 15.3 — Nested types (member types)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.3 — Nested types (member types)
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **27.3%** (Lesson 3 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **58.9%** (Lesson 206 of 350 | **144** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.2 — Classes and header files](15_2_classes_and_header_files.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.4 — Introduction to destructors](15_4_introduction_to_destructors.md)

---

Source: [LearnCPP 15.3](https://www.learncpp.com/cpp-tutorial/nested-types-member-types/)

---

## Key Points

- **Nested Types**:
  - Types (such as `enum`, `struct`, `class`, or type aliases `using`) defined inside a class definition.
- **Benefits**:
  - Clean scoping: Keeps types that are closely tied to a class cleanly associated with it (e.g., `Fruit::Type`, `std::string::size_type`).
  - Access control: Nested types respect `public`, `private`, and `protected` access specifiers. Private nested types can only be used inside the enclosing class.
- **Accessing Nested Types**:
  - Outside the class, public nested types are accessed using the scope resolution operator: `ClassName::NestedType`.

---

## Code Examples

### Example 1: Nested Enum inside Class
```cpp
#include <iostream>

class Fruit
{
public:
    enum Type
    {
        apple,
        banana,
        cherry,
    };

private:
    Type m_type{};

public:
    Fruit(Type type) : m_type{ type } {}
    Type getType() const { return m_type; }
};

int main()
{
    Fruit f{ Fruit::apple };
    if (f.getType() == Fruit::apple)
        std::cout << "Delicious apple!
";

    return 0;
}
```

---

## Exercises

### Exercise 1: Public vs Private Nested Types
When should a nested type be made `private` versus `public`?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Public**: When callers and external code need to refer to that type (e.g., passing an enum value to a constructor or function).
- **Private**: When the type is purely an internal implementation detail of the class (e.g., an internal `Node` struct for a linked list).
</details>

---

### Exercise 2: Defining Type Aliases as Nested Types
Inside a class `Matrix`, define a nested type alias `Index` for `std::size_t`. How does an external function declare a variable of this type?

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
class Matrix
{
public:
    using Index = std::size_t;
};
```
External code declares it as: `Matrix::Index idx{ 0 };`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 27.3% Complete (3/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 58.9% Complete (206/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.3 — Nested types (member types)**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **144 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.4 — Introduction to destructors](15_4_introduction_to_destructors.md)
