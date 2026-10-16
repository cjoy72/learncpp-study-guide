# 15.4 — Introduction to destructors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.4 — Introduction to destructors
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **36.4%** (Lesson 4 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **59.1%** (Lesson 207 of 350 | **143** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.3 — Nested types (member types)](15_3_nested_types_member_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.5 — Class templates with member functions](15_5_class_templates_with_member_functions.md)

---

Source: [LearnCPP 15.4](https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/)

---

## Key Points

- **Destructors**:
  - A special member function called automatically when an object of the class is destroyed (goes out of scope or is deleted).
  - Syntax: `~ClassName()` (tilde prefix, same name as class).
  - Takes **no parameters** and has **no return type**.
  - A class can have only **one destructor** (cannot be overloaded).
- **Purpose**:
  - Clean up resources owned by the object (closing files, releasing database connections, freeing dynamic heap memory).
- **RAII (Resource Acquisition Is Initialization)**:
  - Idiom where resources are acquired in the constructor and released in the destructor.

---

## Code Examples

### Example 1: Basic Destructor
```cpp
#include <iostream>

class Simple
{
private:
    int m_id{};

public:
    Simple(int id) : m_id{ id }
    {
        std::cout << "Constructed: " << m_id << '
';
    }

    ~Simple()
    {
        std::cout << "Destructed: " << m_id << '
';
    }
};

int main()
{
    Simple s1{ 1 };
    {
        Simple s2{ 2 }; // s2 constructed
    } // s2 goes out of scope and is destroyed here!

    return 0;
} // s1 goes out of scope and is destroyed here!
```

---

## Exercises

### Exercise 1: Destructor Invariants
Can a destructor take parameters or return an error code?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Destructors can never take parameters (which means they cannot be overloaded) and never have a return type. They are called automatically by the runtime when an object lifetime ends.
</details>

---

### Exercise 2: Destruction Order
In what order are local objects destroyed when a block ends?
```cpp
void test()
{
    Item a{ 1 };
    Item b{ 2 };
    Item c{ 3 };
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

In the **reverse order of their creation**: `c` is destroyed first, followed by `b`, followed by `a`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 36.4% Complete (4/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 59.1% Complete (207/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.4 — Introduction to destructors**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **143 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.5 — Class templates with member functions](15_5_class_templates_with_member_functions.md)
