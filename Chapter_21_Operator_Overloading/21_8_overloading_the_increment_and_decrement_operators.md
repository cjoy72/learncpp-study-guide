# 21.8 — Overloading the increment and decrement operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.8 — Overloading the increment and decrement operators
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 8 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **76.6%** (Lesson 268 of 350 | **82** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.7 — Overloading the comparison operators](21_7_overloading_the_comparison_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.9 — Overloading the subscript operator](21_9_overloading_the_subscript_operator.md)

---

Source: [LearnCPP 21.8](https://www.learncpp.com/cpp-tutorial/overloading-the-increment-and-decrement-operators/)

---

## Key Points

- **Prefix vs. Postfix Signatures**:
  - **Prefix (`++x`, `--x`)**: Takes no parameters. Increments state and returns `*this` by reference (`Type&`).
  - **Postfix (`x++`, `x--`)**: Takes a dummy `int` parameter to distinguish signature! Saves a copy of current state, increments state, and returns the copy by value (`Type`).
- **Best Practice**:
  - Implement postfix in terms of prefix:
    `Type temp{ *this };`
    `++(*this);`
    `return temp;`

---

## Code Examples

### Example 1: Overloading Prefix and Postfix `++`
```cpp
#include <iostream>

class Digit
{
private:
    int m_digit{};

public:
    Digit(int digit = 0) : m_digit{ digit } {}

    // Prefix ++: increments and returns *this by reference
    Digit& operator++()
    {
        if (m_digit == 9)
            m_digit = 0;
        else
            ++m_digit;
        return *this;
    }

    // Postfix ++: dummy int parameter, returns copy by value
    Digit operator++(int)
    {
        Digit temp{ *this };
        ++(*this); // Call prefix overload
        return temp;
    }

    int get() const { return m_digit; }
};

int main()
{
    Digit d{ 8 };
    std::cout << (++d).get() << '
'; // 9 (prefix)
    std::cout << (d++).get() << '
'; // 9 (postfix returns old value)
    std::cout << d.get() << '
';     // 0
    return 0;
}
```

---

## Exercises

### Exercise 1: The Dummy Int Parameter
What is the purpose of the `int` parameter in `Digit operator++(int)`?

<details>
<summary><b>Solution & Explanation</b></summary>

The `int` parameter is an unused dummy parameter specified by the C++ standard solely to give postfix `++` a distinct function signature from prefix `++`.
</details>

---

### Exercise 2: Return Types of `++`
Why does prefix `++` return `Type&` while postfix `++` returns `Type`?

<details>
<summary><b>Solution & Explanation</b></summary>

Prefix modifies the object and returns the updated object directly by reference. Postfix must return the state of the object *before* it was modified, necessitating returning a temporary copy by value.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (8/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 76.6% Complete (268/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.8 — Overloading the increment and decrement operators**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **82 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.9 — Overloading the subscript operator](21_9_overloading_the_subscript_operator.md)
