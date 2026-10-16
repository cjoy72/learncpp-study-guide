# 21.3 — Overloading operators using normal functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.3 — Overloading operators using normal functions
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.8%** (Lesson 3 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **75.1%** (Lesson 263 of 350 | **87** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.2 — Overloading the arithmetic operators using friend functions](21_2_overloading_the_arithmetic_operators_using_friend_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.4 — Overloading the I/O operators](21_4_overloading_the_io_operators.md)

---

Source: [LearnCPP 21.3](https://www.learncpp.com/cpp-tutorial/overloading-operators-using-normal-functions/)

---

## Key Points

- **Normal vs. Friend Functions**:
  - If a class already provides public getter functions for its member data, operators can be implemented as **normal non-friend functions**.
  - Enhances encapsulation by decoupling the operator from the class internals.
- **Rule of Thumb**:
  - Prefer normal functions if public access functions exist and no performance penalty is incurred.
  - Use friend functions when direct access to private members is necessary or cleaner.

---

## Code Examples

### Example 1: Normal Function Operator Overload
```cpp
#include <iostream>

class Cents
{
private:
    int m_cents{};

public:
    explicit Cents(int cents) : m_cents{ cents } {}
    int getCents() const { return m_cents; } // Public getter
};

// Normal non-member, non-friend function
Cents operator+(const Cents& c1, const Cents& c2)
{
    return Cents{ c1.getCents() + c2.getCents() };
}

int main()
{
    Cents a{ 50 };
    Cents b{ 75 };
    Cents c{ a + b };
    std::cout << c.getCents() << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Prefer Normal Functions?
Why do software design principles recommend overloading operators as normal non-friend functions whenever public getters are already available?

<details>
<summary><b>Solution & Explanation</b></summary>

Using normal functions minimizes the number of functions granted private access privileges, reducing coupling to internal private implementation details and preserving encapsulation.
</details>

---

### Exercise 2: Operator Chaining
Does implementing `operator+` as a normal non-member function prevent chaining expressions like `a + b + c`?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Binary `+` associates left-to-right: `(a + b)` evaluates first, returning a temporary `Cents` object by value, which is then passed as the first operand to `+ c`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.8% Complete (3/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 75.1% Complete (263/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.3 — Overloading operators using normal functions**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **87 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.4 — Overloading the I/O operators](21_4_overloading_the_io_operators.md)
