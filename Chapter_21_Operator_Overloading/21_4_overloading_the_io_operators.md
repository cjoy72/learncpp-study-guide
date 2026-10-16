# 21.4 — Overloading the I/O operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.4 — Overloading the I/O operators
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 4 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **75.4%** (Lesson 264 of 350 | **86** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.3 — Overloading operators using normal functions](21_3_overloading_operators_using_normal_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.5 — Overloading operators using member functions](21_5_overloading_operators_using_member_functions.md)

---

Source: [LearnCPP 21.4](https://www.learncpp.com/cpp-tutorial/overloading-the-io-operators/)

---

## Key Points

- **Must Be Non-Member Functions**:
  - `operator<<` and `operator>>` **must** be implemented as non-member (often friend) functions because the left-hand operand is `std::ostream` or `std::istream`, which cannot be modified to add member functions for our class!
- **Overloading `operator<<`**:
  - `std::ostream& operator<<(std::ostream& out, const MyClass& obj)`
  - Prints object data to `out` and returns `out` by reference to support chaining.
- **Overloading `operator>>`**:
  - `std::istream& operator>>(std::istream& in, MyClass& obj)`
  - Reads input and assigns to `obj`. If extraction fails, sets `in.setstate(std::ios_base::failbit)`.

---

## Code Examples

### Example 1: Overloading `<<` and `>>` for a Point
```cpp
#include <iostream>

class Point
{
private:
    int m_x{};
    int m_y{};

public:
    Point(int x = 0, int y = 0) : m_x{ x }, m_y{ y } {}

    friend std::ostream& operator<<(std::ostream& out, const Point& p)
    {
        out << "Point(" << p.m_x << ", " << p.m_y << ')';
        return out;
    }

    friend std::istream& operator>>(std::istream& in, Point& p)
    {
        in >> p.m_x >> p.m_y;
        return in;
    }
};

int main()
{
    Point p{};
    std::cout << "Enter x and y: ";
    std::cin >> p;
    std::cout << "You entered: " << p << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Fraction I/O (Official LearnCPP Quiz)
Implement `operator<<` and `operator>>` for `Fraction` (`m_numerator`, `m_denominator`) such that input like `3/4` can be read properly.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

class Fraction
{
private:
    int m_numerator{ 0 };
    int m_denominator{ 1 };

public:
    Fraction(int num = 0, int den = 1) : m_numerator{ num }, m_denominator{ den } {}

    friend std::ostream& operator<<(std::ostream& out, const Fraction& f)
    {
        out << f.m_numerator << '/' << f.m_denominator;
        return out;
    }

    friend std::istream& operator>>(std::istream& in, Fraction& f)
    {
        char slash{};
        in >> f.m_numerator >> slash >> f.m_denominator;
        if (slash != '/')
            in.setstate(std::ios_base::failbit);
        return in;
    }
};
```
</details>

---

### Exercise 2: Why Return `std::ostream&`?
What happens if `operator<<` returns `void` instead of `std::ostream&`?

<details>
<summary><b>Solution & Explanation</b></summary>

Stream insertion chaining (`std::cout << a << b;`) will fail to compile because `(std::cout << a)` evaluates to `void`, which cannot be used as the left operand of `<< b`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (4/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 75.4% Complete (264/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.4 — Overloading the I/O operators**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **86 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.5 — Overloading operators using member functions](21_5_overloading_operators_using_member_functions.md)
