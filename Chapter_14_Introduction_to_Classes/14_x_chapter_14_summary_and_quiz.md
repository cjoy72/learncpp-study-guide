# 14.x — Chapter 14 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.x — Chapter 14 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 18 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **58.0%** (Lesson 203 of 350 | **147** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.17 — Constexpr aggregates and classes](14_17_constexpr_aggregates_and_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.1 — The hidden “this” pointer and member function chaining](../Chapter_15_More_on_Classes/15_1_the_hidden_this_pointer_and_member_function_chaining.md)

---

## Key Points
- **OOP** bundles properties (data members) and behaviors (member functions) into class types so objects can maintain **class invariants**.
- **Member functions** operate on an **implicit object**. Mark member functions `const` if they do not modify the object's state.
- **Access levels**: `struct` defaults to `public`; `class` defaults to `private`. Access levels are enforced **per-class**, not per-object.
- **Data hiding (encapsulation)**: Make data members `private` (prefixed with `m_`) and expose a `public` interface (declared first in the class). Prefer non-member functions when direct access to private data isn't needed.
- **Constructors**: Initialize non-aggregate class objects via **member initializer lists** (which always initialize members in the order they are declared in the class).
- **Default constructors**: Accept no arguments (`Foo() = default;`). Constructors can chain via **delegating constructors** in the initializer list.
- **Copy constructors** (`Foo(const Foo&)`) initialize an object from another of the same type. **Copy elision** allows the compiler to omit unnecessary copies (mandatory in C++17 for rvalue temporaries).
- **`explicit` constructors**: Mark single-argument constructors `explicit` by default to prevent unintended implicit conversions.
- **`constexpr` classes**: Mark constructors and member functions `constexpr` to support compile-time evaluation.

## Code Examples

### Example 1: Complete Encapsulated `Point2d` Class
```cpp
#include <cmath>
#include <iostream>

class Point2d
{
public:
    constexpr Point2d() = default;

    constexpr Point2d(double x, double y)
        : m_x{ x }, m_y{ y }
    {
    }

    void print() const
    {
        std::cout << "Point2d(" << m_x << ", " << m_y << ")\n";
    }

    double distanceTo(const Point2d& other) const
    {
        return std::sqrt(
            (m_x - other.m_x) * (m_x - other.m_x) +
            (m_y - other.m_y) * (m_y - other.m_y)
        );
    }

private:
    double m_x{ 0.0 };
    double m_y{ 0.0 };
};

int main()
{
    Point2d first{};
    Point2d second{ 3.0, 4.0 };

    first.print();
    second.print();
    std::cout << "Distance between two points: " << first.distanceTo(second) << '\n';

    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1a & #1b)
a) Write a class named `Point2d` containing two private `double` member variables `m_x` and `m_y` (both defaulted to `0.0`), a constructor, and a `print()` function so that `Point2d first{};` and `Point2d second{ 3.0, 4.0 };` work, but `Point2d third{ 4.0 };` errors.
b) Add a member function `distanceTo(const Point2d& other) const` using `std::sqrt((x1 - x2)*(x1 - x2) + (y1 - y2)*(y1 - y2))` from `<cmath>`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cmath>
#include <iostream>

class Point2d
{
private:
	double m_x{ 0.0 };
	double m_y{ 0.0 };

public:
	Point2d() = default;

	Point2d(double x, double y)
		: m_x{ x }, m_y{ y }
	{
	}

	void print() const
	{
		std::cout << "Point2d(" << m_x << ", " << m_y << ")\n";
	}

	double distanceTo(const Point2d& other) const
	{
		return std::sqrt(
            (m_x - other.m_x)*(m_x - other.m_x) +
            (m_y - other.m_y)*(m_y - other.m_y)
            );
	}
};

int main()
{
    Point2d first{};
    Point2d second{ 3.0, 4.0 };

    first.print();
    second.print();

    std::cout << "Distance between two points: " << first.distanceTo(second) << '\n';

    return 0;
}
```
**Explanation:** Defining `Point2d() = default;` and `Point2d(double, double)` without default arguments ensures 0 or 2 arguments are accepted, while 1 argument (`Point2d{ 4.0 }`) fails to compile.
</details>

### Exercise 2 (Official LearnCPP Quiz #2)
Convert `Fraction` from a struct with non-member functions (`getFraction`, `multiply`, `printFraction`) into a class where all functions are non-static member functions.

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
    explicit Fraction(int numerator = 0, int denominator = 1)
        : m_numerator{ numerator }, m_denominator{ denominator }
    {
    }

    void getFraction()
    {
        std::cout << "Enter a value for numerator: ";
        std::cin >> m_numerator;
        std::cout << "Enter a value for denominator: ";
        std::cin >> m_denominator;
        std::cout << '\n';
    }

    Fraction multiply(const Fraction& f) const
    {
        return Fraction{ m_numerator * f.m_numerator, m_denominator * f.m_denominator };
    }

    void printFraction() const
    {
        std::cout << m_numerator << '/' << m_denominator << '\n';
    }
};

int main()
{
    Fraction f1{};
    f1.getFraction();

    Fraction f2{};
    f2.getFraction();

    std::cout << "Your fractions multiplied together: ";
    f1.multiply(f2).printFraction();

    return 0;
}
```
**Explanation:** All member functions operate on the implicit object (`f1` or the temporary `Fraction` returned by `f1.multiply(f2)`).
</details>

### Exercise 3 (Official LearnCPP Quiz #3 & #4)
1. In the prior quiz solution, why was the `Fraction` constructor made `explicit`?
2. Why might it be better to leave `getFraction()` and `printFraction()` as non-members?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Why `explicit`:** Because `Fraction(int numerator = 0, int denominator = 1)` can be called with a single argument, marking it `explicit` prevents nonsensical implicit conversions like `f1.multiply(true)`.
2. **Why non-members are better for `getFraction()` and `printFraction()`:**
   - Non-member `getFraction()` lets us define and initialize `Fraction f1{ getFraction() };` in a single step and keeps application-specific console prompts out of the class.
   - Non-member `printFraction()` keeps the class interface smaller and doesn't need to be reviewed if `Fraction`'s internal implementation changes.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (18/18 Lessons in Chapter 14: Introduction to Classes)
[████████████░░░░░░░░] 58.0% Complete (203/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.x — Chapter 14 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **147 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [15.1 — The hidden “this” pointer and member function chaining](../Chapter_15_More_on_Classes/15_1_the_hidden_this_pointer_and_member_function_chaining.md)
