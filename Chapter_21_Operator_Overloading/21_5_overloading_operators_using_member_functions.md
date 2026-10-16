# 21.5 — Overloading operators using member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.5 — Overloading operators using member functions
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **31.2%** (Lesson 5 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **75.7%** (Lesson 265 of 350 | **85** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.4 — Overloading the I/O operators](21_4_overloading_the_io_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.6 — Overloading unary operators +, -, and !](21_6_overloading_unary_operators_plus_minus_and_not.md)

---

Source: [LearnCPP 21.5](https://www.learncpp.com/cpp-tutorial/overloading-operators-using-member-functions/)

---

## Key Points

- **Member Function Overloads**:
  - The left-hand operand is implicitly the `*this` object!
  - Unary operators take **zero explicit parameters** (`operator-()`).
  - Binary operators take **one explicit parameter** (`operator+(const Type& right)`).
- **Operators that MUST be Member Functions**:
  1. Assignment `=`
  2. Subscript `[]`
  3. Function call `()`
  4. Member access arrow `->`
- **When to Use Member vs. Friend/Normal**:
  - If modifying left operand (e.g. `+=`, `-=`, `*=`), use a member function.
  - If binary operator treats both operands symmetrically (e.g. `+`, `-`, `==`), use a friend or normal function so implicit conversions work on both left and right operands!

---

## Code Examples

### Example 1: Member `operator+=`
```cpp
#include <iostream>

class Cents
{
private:
    int m_cents{};

public:
    explicit Cents(int cents) : m_cents{ cents } {}

    // Member operator modifies *this and returns *this by reference
    Cents& operator+=(const Cents& other)
    {
        m_cents += other.m_cents;
        return *this;
    }

    int getCents() const { return m_cents; }
};

int main()
{
    Cents c1{ 100 };
    c1 += Cents{ 50 };
    std::cout << c1.getCents() << '
'; // 150
    return 0;
}
```

---

## Exercises

### Exercise 1: Parameter Count in Member Operators
Why does a binary operator overloaded as a member function take only one explicit parameter instead of two?

<details>
<summary><b>Solution & Explanation</b></summary>

Because the left operand is implicitly passed as the calling object (`*this`). The single explicit parameter represents the right-hand operand.
</details>

---

### Exercise 2: Mandatory Member Operators
List the four operators that C++ requires to be implemented as member functions.

<details>
<summary><b>Solution & Explanation</b></summary>

1. Assignment operator `=`
2. Subscript operator `[]`
3. Function call operator `()`
4. Member selection pointer operator `->`
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 31.2% Complete (5/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 75.7% Complete (265/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.5 — Overloading operators using member functions**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **85 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.6 — Overloading unary operators +, -, and !](21_6_overloading_unary_operators_plus_minus_and_not.md)
