# 23.2 — Composition

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.2 — Composition
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 2 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[████████████████░░░░]` **81.7%** (Lesson 286 of 350 | **64** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.1 — Object relationships](23_1_object_relationships.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.3 — Aggregation](23_3_aggregation.md)

---

Source: [LearnCPP 23.2](https://www.learncpp.com/cpp-tutorial/composition/)

---

## Key Points

- **Composition Characteristics**:
  - The part is a member of only **one** whole at a time.
  - The whole **manages the creation and destruction** of the part (coincident lifetime).
  - The part does not know about the whole.
  - Unidirectional relationship.
- **Implementation in C++**:
  - Typically implemented by storing the part directly **by value** as a normal member variable, or as a private pointer where the enclosing class creates and deletes it.

---

## Code Examples

### Example 1: Implementing Composition
```cpp
#include <iostream>
#include <string>

class Point2D
{
private:
    int m_x{};
    int m_y{};

public:
    Point2D(int x = 0, int y = 0) : m_x{ x }, m_y{ y } {}
};

class Creature
{
private:
    std::string m_name{};
    Point2D m_location{}; // Creature IS COMPOSED OF Point2D

public:
    Creature(std::string_view name, const Point2D& loc)
        : m_name{ name }, m_location{ loc } {}
    // When Creature is destroyed, m_location is destroyed with it!
};

int main()
{
    Creature goblin{ "Grum", { 5, 10 } };
    return 0;
}
```

---

## Exercises

### Exercise 1: Composition Invariant
If class `A` is composed of class `B`, can an instance of `B` outlive the instance of `A` that contains it?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** In composition, the whole manages the lifetime of its parts. When `A` is destroyed, its member `B` is destroyed simultaneously.
</details>

---

### Exercise 2: Example of Composition
Give a real-world software example of composition.

<details>
<summary><b>Solution & Explanation</b></summary>

A `Fraction` class composed of an integer `m_numerator` and integer `m_denominator`. Neither number has any independent identity or purpose outside of that specific fraction.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (2/8 Lessons in Chapter 23: Object Relationships)
[████████████████░░░░] 81.7% Complete (286/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.2 — Composition**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **64 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.3 — Aggregation](23_3_aggregation.md)
