# 14.11 — Default constructors and default arguments

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.11 — Default constructors and default arguments
> - **Chapter Progress:** `[████████████░░░░░░░░]` **61.1%** (Lesson 11 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **56.0%** (Lesson 196 of 350 | **154** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.10 — Constructor member initializer lists](14_10_constructor_member_initializer_lists.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.12 — Delegating constructors](14_12_delegating_constructors.md)

---

## Key Points
- **Default constructor**: A constructor that accepts no arguments (either has no parameters, or all parameters have default arguments).
- **Value initialization (`Foo foo{};`) vs. default initialization (`Foo foo2;`)**: Always prefer value initialization `{}` for all class types.
- **Overloaded constructors**: A class can have multiple constructors with different parameter lists, but **at most one** default constructor (having both `Foo()` and `Foo(int x = 0)` causes an ambiguous constructor call error when instantiating `Foo{}`).
- **Implicit default constructor**: Generated automatically by the compiler *only* if a class has **no user-declared constructors**.
- **Explicitly defaulted default constructor (`Foo() = default;`)**: Tells the compiler to generate a default constructor even when other user-declared constructors exist.
- **Best practice**: Prefer `Foo() = default;` over writing an empty user-defined `Foo() {}` because `= default` zero-initializes members upon value initialization before default-initializing them.
- **Design rule**: Only provide a default constructor when a default-constructed object makes semantic sense (e.g., `Fraction` defaulting to `0/1` makes sense; an `Employee` with no name or ID does not).

## Code Examples

### Example 1: Explicitly Defaulted Constructor and Overloading
```cpp
#include <iostream>

class Fraction
{
private:
    int m_numerator{ 0 };
    int m_denominator{ 1 };

public:
    Fraction() = default; // explicitly defaulted default constructor

    Fraction(int numerator, int denominator)
        : m_numerator{ numerator }
        , m_denominator{ denominator }
    {
    }

    void print() const
    {
        std::cout << "Fraction(" << m_numerator << ", " << m_denominator << ")\n";
    }
};

int main()
{
    Fraction f1{ 3, 5 }; // calls Fraction(int, int)
    f1.print();

    Fraction f2{};       // calls defaulted Fraction()
    f2.print();

    return 0;
}
```

## Exercises

### Exercise 1
Why does the following program fail to compile?
```cpp
class Point
{
private:
    int m_x{};
    int m_y{};

public:
    Point() = default;
    Point(int x = 0, int y = 0) : m_x{ x }, m_y{ y } {}
};

int main()
{
    Point p{};
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** Both `Point()` and `Point(int x = 0, int y = 0)` can be called with zero arguments, giving `Point` two default constructors. Instantiating `Point p{};` fails with an ambiguous constructor call error. Remove `Point() = default;` (or remove the default arguments from the second constructor).
</details>

### Exercise 2
What happens if you define `class Book { std::string m_title{}; public: Book(std::string_view title) : m_title{ title } {} };` and then write `Book b{};` in `main()`? Why?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** It fails to compile (`no matching constructor for initialization of 'Book'`). Because `Book` has a user-declared constructor (`Book(std::string_view)`), the compiler does **not** generate an implicit default constructor.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 61.1% Complete (11/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 56.0% Complete (196/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.11 — Default constructors and default arguments**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **154 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.12 — Delegating constructors](14_12_delegating_constructors.md)
