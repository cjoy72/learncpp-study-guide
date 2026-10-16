# 21.7 — Overloading the comparison operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.7 — Overloading the comparison operators
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **43.8%** (Lesson 7 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **76.3%** (Lesson 267 of 350 | **83** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.6 — Overloading unary operators +, -, and !](21_6_overloading_unary_operators_plus_minus_and_not.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.8 — Overloading the increment and decrement operators](21_8_overloading_the_increment_and_decrement_operators.md)

---

Source: [LearnCPP 21.7](https://www.learncpp.com/cpp-tutorial/overloading-the-comparison-operators/)

---

## Key Points

- **Comparison Operators**:
  - `==`, `!=`, `<`, `<=`, `>`, `>=`.
  - Always return `bool`.
  - Best implemented as **friend or normal functions** to allow symmetric implicit conversions.
- **Minimizing Boilerplate**:
  - Implement `!=` in terms of `==`: `return !(lhs == rhs);`.
  - Implement `<=`, `>`, `>=` in terms of `<` and `==`.
- **C++20 Spaceship Operator (`<=>`)**:
  - C++20 introduced the three-way comparison operator `operator<=>`.
  - Generating `= default` for `<=>` automatically generates all 6 comparison operators!

---

## Code Examples

### Example 1: Implementing `==` and `<`
```cpp
#include <iostream>

class Fraction
{
private:
    int m_num{};
    int m_den{};

public:
    Fraction(int num = 0, int den = 1) : m_num{ num }, m_den{ den } {}

    friend bool operator==(const Fraction& f1, const Fraction& f2)
    {
        return (f1.m_num == f2.m_num && f1.m_den == f2.m_den);
    }

    friend bool operator!=(const Fraction& f1, const Fraction& f2)
    {
        return !(f1 == f2); // Reuse operator==
    }
};

int main()
{
    Fraction a{ 1, 2 };
    Fraction b{ 1, 2 };
    Fraction c{ 2, 3 };

    std::cout << std::boolalpha;
    std::cout << (a == b) << '
'; // true
    std::cout << (a != c) << '
'; // true
    return 0;
}
```

---

## Exercises

### Exercise 1: Reusing Operators
If you have already implemented `operator==` and `operator<`, how do you implement `operator<=`?

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
friend bool operator<=(const Fraction& f1, const Fraction& f2)
{
    return (f1 < f2) || (f1 == f2);
}
```
</details>

---

### Exercise 2: C++20 Default Comparison
In C++20, what single operator declaration can automatically synthesize all six relational comparisons?

<details>
<summary><b>Solution & Explanation</b></summary>

`auto operator<=>(const ClassName&) const = default;` (along with `bool operator==(const ClassName&) const = default;`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 43.8% Complete (7/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 76.3% Complete (267/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.7 — Overloading the comparison operators**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **83 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.8 — Overloading the increment and decrement operators](21_8_overloading_the_increment_and_decrement_operators.md)
