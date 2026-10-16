# 21.6 — Overloading unary operators +, -, and !

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.6 — Overloading unary operators +, -, and !
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 6 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **76.0%** (Lesson 266 of 350 | **84** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.5 — Overloading operators using member functions](21_5_overloading_operators_using_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.7 — Overloading the comparison operators](21_7_overloading_the_comparison_operators.md)

---

Source: [LearnCPP 21.6](https://www.learncpp.com/cpp-tutorial/overloading-unary-operators/)

---

## Key Points

- **Unary Operators**:
  - Operate on a single operand. Common unary operators: unary `-` (negation), unary `+` (identity), `!` (logical NOT).
- **Implementation**:
  - Usually implemented as **const member functions** taking no parameters:
    - `Point operator-() const;`
    - `bool operator!() const;`
  - Unary `-` and `+` return a **new object by value**.
  - `operator!` returns a `bool`.

---

## Code Examples

### Example 1: Overloading Unary `-` and `!`
```cpp
#include <iostream>

class Point
{
private:
    double m_x{};
    double m_y{};

public:
    Point(double x = 0.0, double y = 0.0) : m_x{ x }, m_y{ y } {}

    // Unary negative operator
    Point operator-() const
    {
        return Point{ -m_x, -m_y };
    }

    // Unary ! operator: returns true if point is at origin (0, 0)
    bool operator!() const
    {
        return (m_x == 0.0 && m_y == 0.0);
    }

    void print() const { std::cout << '(' << m_x << ", " << m_y << ")
"; }
};

int main()
{
    Point p{ 3.5, -2.0 };
    Point neg{ -p };
    neg.print(); // (-3.5, 2.0)

    Point origin{};
    if (!origin)
        std::cout << "Point is at origin!
";

    return 0;
}
```

---

## Exercises

### Exercise 1: Overload Unary `+` (Official LearnCPP Quiz)
Implement unary `operator+` for the `Point` class above.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
Point operator+() const
{
    return *this; // Unary + returns copy of operand as-is
}
```
</details>

---

### Exercise 2: Const Member Function
Why should unary operators like `-` and `!` be declared `const`?

<details>
<summary><b>Solution & Explanation</b></summary>

Unary negation and logical NOT evaluate an expression without modifying the underlying operand. Declaring them `const` allows them to be invoked on `const` instances and temporary objects.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (6/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 76.0% Complete (266/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.6 — Overloading unary operators +, -, and !**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **84 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.7 — Overloading the comparison operators](21_7_overloading_the_comparison_operators.md)
