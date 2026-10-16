# 23.3 — Aggregation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.3 — Aggregation
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 3 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[████████████████░░░░]` **82.0%** (Lesson 287 of 350 | **63** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.2 — Composition](23_2_composition.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.4 — Association](23_4_association.md)

---

Source: [LearnCPP 23.3](https://www.learncpp.com/cpp-tutorial/aggregation/)

---

## Key Points

- **Aggregation Characteristics**:
  - The part is part of the whole ("has-a").
  - The part **can belong to more than one whole** at a time.
  - The whole **does not manage the existence** of the part.
  - The part outlives the whole!
- **Implementation in C++**:
  - Implemented by storing the part as a **reference (`T&`)** or a **pointer (`T*` / `std::reference_wrapper`)**, rather than by value.

---

## Code Examples

### Example 1: Implementing Aggregation via Pointer/Reference
```cpp
#include <iostream>
#include <string>

class Teacher
{
private:
    std::string m_name{};

public:
    Teacher(std::string_view name) : m_name{ name } {}
    const std::string& getName() const { return m_name; }
};

class Department
{
private:
    const Teacher* m_teacher{}; // Aggregation: holds a pointer to an external Teacher

public:
    Department(const Teacher* teacher = nullptr) : m_teacher{ teacher } {}
};

int main()
{
    Teacher bob{ "Bob" }; // Created independently
    {
        Department dept{ &bob };
    } // Department is destroyed here, but bob continues to exist!

    std::cout << bob.getName() << " is still alive!
";
    return 0;
}
```

---

## Exercises

### Exercise 1: Aggregation vs Composition
What is the primary difference between aggregation and composition regarding resource cleanup?

<details>
<summary><b>Solution & Explanation</b></summary>

In composition, the enclosing class is responsible for destroying its parts in its destructor. In aggregation, the parts are created outside the enclosing class, and the enclosing class must **never** delete them.
</details>

---

### Exercise 2: Dangling Pointer Risk in Aggregation
What bug occurs if an object referenced by an aggregating class is destroyed before the aggregating class?

<details>
<summary><b>Solution & Explanation</b></summary>

The aggregating class is left holding a **dangling pointer/reference** to deallocated memory, leading to undefined behavior if accessed.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (3/8 Lessons in Chapter 23: Object Relationships)
[████████████████░░░░] 82.0% Complete (287/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.3 — Aggregation**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **63 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.4 — Association](23_4_association.md)
