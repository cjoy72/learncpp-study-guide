# 21.2 — Overloading the arithmetic operators using friend functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.2 — Overloading the arithmetic operators using friend functions
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 2 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **74.9%** (Lesson 262 of 350 | **88** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.1 — Introduction to operator overloading](21_1_introduction_to_operator_overloading.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.3 — Overloading operators using normal functions](21_3_overloading_operators_using_normal_functions.md)

---

Source: [LearnCPP 21.2](https://www.learncpp.com/cpp-tutorial/overloading-the-arithmetic-operators-using-friend-functions/)

---

## Key Points

- **Binary Arithmetic Overloading**:
  - Overloading `+`, `-`, `*`, `/` using friend functions allows direct access to private members of operands.
  - Return by **value** because arithmetic operators compute and yield a *new* result.
- **Commutativity with Mixed Types**:
  - If overloading an operator with a primitive (e.g. `Fraction * int`), you must write **two overloads** to support commutativity:
    1. `Fraction operator*(const Fraction& f, int value)`
    2. `Fraction operator*(int value, const Fraction& f)` (which can simply call the first: `return f * value;`).

---

## Code Examples

### Example 1: Overloading `operator+` as a Friend
```cpp
#include <iostream>

class Cents
{
private:
    int m_cents{};

public:
    explicit Cents(int cents) : m_cents{ cents } {}

    // Friend function declaration inside class
    friend Cents operator+(const Cents& c1, const Cents& c2);

    int getCents() const { return m_cents; }
};

// Definition outside class
Cents operator+(const Cents& c1, const Cents& c2)
{
    return Cents{ c1.m_cents + c2.m_cents };
}

int main()
{
    Cents c1{ 200 };
    Cents c2{ 150 };
    Cents total{ c1 + c2 };

    std::cout << "Total: " << total.getCents() << " cents
";
    return 0;
}
```

---

## Exercises

### Exercise 1: Fraction Multiplication (Official LearnCPP Quiz)
Write a class `Fraction` with `m_numerator` and `m_denominator`. Overload binary `operator*` to multiply two fractions, and overload it to multiply a `Fraction` and an `int` commutatively.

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

    void print() const { std::cout << m_numerator << '/' << m_denominator << '
'; }

    friend Fraction operator*(const Fraction& f1, const Fraction& f2)
    {
        return Fraction{ f1.m_numerator * f2.m_numerator, f1.m_denominator * f2.m_denominator };
    }

    friend Fraction operator*(const Fraction& f, int val)
    {
        return Fraction{ f.m_numerator * val, f.m_denominator };
    }

    friend Fraction operator*(int val, const Fraction& f)
    {
        return f * val; // Leverage existing overload
    }
};

int main()
{
    Fraction f1{ 2, 5 };
    Fraction f2{ 3, 8 };
    Fraction f3{ f1 * f2 };
    Fraction f4{ f1 * 2 };
    Fraction f5{ 2 * f1 };

    f3.print(); // 6/40
    f4.print(); // 4/5
    f5.print(); // 4/5
    return 0;
}
```
</details>

---

### Exercise 2: Return By Value vs Reference
Why do arithmetic operators return by value rather than by reference?

<details>
<summary><b>Solution & Explanation</b></summary>

The result of an arithmetic operation like `a + b` is a brand new value that did not exist before the operation. Returning a reference would mean either referencing a local temporary variable (which is destroyed upon function return, producing a dangling reference) or mutating an existing operand.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (2/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 74.9% Complete (262/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.2 — Overloading the arithmetic operators using friend functions**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **88 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.3 — Overloading operators using normal functions](21_3_overloading_operators_using_normal_functions.md)
