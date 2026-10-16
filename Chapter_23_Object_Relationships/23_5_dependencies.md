# 23.5 — Dependencies

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.5 — Dependencies
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 5 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[█████████████████░░░]` **82.6%** (Lesson 289 of 350 | **61** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.4 — Association](23_4_association.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.6 — Container classes](23_6_container_classes.md)

---

Source: [LearnCPP 23.5](https://www.learncpp.com/cpp-tutorial/dependencies/)

---

## Key Points

- **Dependency Characteristics**:
  - An object relies on another object temporarily to perform a specific action.
  - The dependent object is **not stored as a member variable**!
  - Typically passed as a function argument, instantiated as a local variable inside a member function, or returned from a function.
- **Example**:
  - A `Point` class has a member function `print(std::ostream& out)`: `Point` depends on `std::ostream`, but does not own or store an `ostream`.

---

## Code Examples

### Example 1: Dependency via Function Parameter
```cpp
#include <iostream>

class Point
{
private:
    int m_x{};
    int m_y{};

public:
    Point(int x, int y) : m_x{ x }, m_y{ y } {}

    // Point depends on std::ostream for this operation only
    void print(std::ostream& out) const
    {
        out << '(' << m_x << ", " << m_y << ")
";
    }
};

int main()
{
    Point p{ 1, 2 };
    p.print(std::cout); // Passing dependency
    return 0;
}
```

---

## Exercises

### Exercise 1: Dependency vs Association
How can you distinguish whether a relationship between Class A and Class B is an association or a dependency?

<details>
<summary><b>Solution & Explanation</b></summary>

If Class A retains a persistent pointer/reference to Class B as a member variable, it is an **association**. If Class A only interacts with Class B temporarily as a function parameter or local variable, it is a **dependency**.
</details>

---

### Exercise 2: Reducing Dependencies
Why is minimizing unnecessary dependencies considered good software architecture?

<details>
<summary><b>Solution & Explanation</b></summary>

High dependency coupling makes classes fragile: modifying one class forces changes and recompilations across all dependent classes, and makes unit testing in isolation difficult.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (5/8 Lessons in Chapter 23: Object Relationships)
[█████████████████░░░] 82.6% Complete (289/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.5 — Dependencies**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **61 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.6 — Container classes](23_6_container_classes.md)
