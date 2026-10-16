# 14.2 — Introduction to classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.2 — Introduction to classes
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.1%** (Lesson 2 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **53.4%** (Lesson 187 of 350 | **163** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.1 — Introduction to object-oriented programming](14_1_introduction_to_object_oriented_programming.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.3 — Member functions](14_3_member_functions.md)

---

## Key Points
- **Class invariant**: A condition that must remain true throughout an object's lifetime for the object to stay in a valid state (e.g., a `Fraction`'s denominator cannot be `0`, or correlated members must stay synchronized).
- Using an object whose class invariant is violated leads to unexpected or undefined behavior.
- **Aggregate structs** cannot effectively enforce class invariants because users can directly initialize or modify public members to invalid values.
- **Classes** (`class` keyword) are program-defined compound types designed to solve the invariant problem.
- Technically, `struct` and `class` are almost identical, but practically we use structs for simple data bundles and classes for objects with invariants.
- Most C++ Standard Library types (`std::string`, `std::string_view`, `std::vector`) are classes.

## Code Examples

### Example 1: Violating a Struct Invariant vs. Defining a Basic Class
```cpp
#include <iostream>

struct Fraction
{
    int numerator{ 0 };
    int denominator{ 1 }; // class invariant: should never be 0
};

class Date
{
public:
    int m_day{};
    int m_month{};
    int m_year{};
};

void printDate(const Date& date)
{
    std::cout << date.m_day << '/' << date.m_month << '/' << date.m_year << '\n';
}

int main()
{
    // Nothing prevents creating an invalid Fraction { 5, 0 } with an aggregate struct!
    Fraction f{ 5, 1 };
    std::cout << "Fraction value: " << f.numerator / f.denominator << '\n';

    Date date{ 4, 10, 21 };
    printDate(date);

    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Given some set of values (ages, address numbers, etc.), we might want to know what the minimum and maximum values are in that set:
```cpp
struct minMax
{
    int min; // holds the minimum value seen so far
    int max; // holds the maximum value seen so far
};
```
However, as written, this struct has an unspecified class invariant. What is the invariant?

<details>
<summary><b>Solution & Explanation</b></summary>

The invariant is that `min <= max`. If `min` is ever greater than `max`, any code that uses this struct may malfunction.
</details>

### Exercise 2
Consider a struct `Rectangle { int width{}; int height{}; };` used to represent physical boxes. What class invariant exists for `Rectangle`, and why can't a plain aggregate struct enforce it?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** The invariant is `width > 0 && height > 0` (or `>= 0`). A plain aggregate struct cannot enforce this because any caller can aggregate-initialize `Rectangle r{ -5, 10 };` or directly assign `r.width = -3;`, putting the object into an invalid state.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 11.1% Complete (2/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 53.4% Complete (187/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.2 — Introduction to classes**.
- **Remaining in this chapter:** **16 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **163 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.3 — Member functions](14_3_member_functions.md)
