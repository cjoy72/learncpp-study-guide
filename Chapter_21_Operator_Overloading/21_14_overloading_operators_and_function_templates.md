# 21.14 — Overloading operators and function templates

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.14 — Overloading operators and function templates
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 14 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[████████████████░░░░]` **78.3%** (Lesson 274 of 350 | **76** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.13 — Shallow vs. deep copying](21_13_shallow_vs_deep_copying.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.x — Chapter 21 summary and quiz](21_x_chapter_21_summary_and_quiz.md)

---

Source: [LearnCPP 21.14](https://www.learncpp.com/cpp-tutorial/overloading-operators-and-function-templates/)

---

## Key Points

- **Function Templates Rely on Overloaded Operators**:
  - Standard library algorithms and templates (like `std::max`, `std::sort`, `std::cout`) rely on types implementing expected operators (`<`, `==`, `<<`).
- **Templated Operators**:
  - Class templates can have templated or non-templated operator overloads to handle operations across various template parameters.

---

## Code Examples

### Example 1: Using Custom Class with Templated Functions
```cpp
#include <iostream>

class Cents
{
private:
    int m_cents{};

public:
    explicit Cents(int cents) : m_cents{ cents } {}

    friend bool operator<(const Cents& c1, const Cents& c2)
    {
        return c1.m_cents < c2.m_cents;
    }

    friend std::ostream& operator<<(std::ostream& out, const Cents& c)
    {
        out << c.m_cents << " cents";
        return out;
    }
};

// Generic template function requiring operator<
template <typename T>
const T& customMax(const T& a, const T& b)
{
    return (a < b) ? b : a;
}

int main()
{
    Cents c1{ 500 };
    Cents c2{ 750 };

    std::cout << "Max: " << customMax(c1, c2) << '
'; // 750 cents
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Overload Operators for Template Compatibility?
Why must a user-defined type overload `operator<` to be usable with `std::min` or `std::sort`?

<details>
<summary><b>Solution & Explanation</b></summary>

Templates like `std::min` and `std::sort` are generic and evaluate `a < b` on their elements. If a class does not overload `operator<`, the compiler cannot instantiate the template function, resulting in a compile-time error.
</details>

---

### Exercise 2: Symmetry in Templates
Why is overloading operators as non-member friends advantageous when interacting with function templates?

<details>
<summary><b>Solution & Explanation</b></summary>

It allows implicit conversions to work symmetrically on both left and right arguments of the template invocation.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (14/16 Lessons in Chapter 21: Operator Overloading)
[████████████████░░░░] 78.3% Complete (274/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.14 — Overloading operators and function templates**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **76 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.x — Chapter 21 summary and quiz](21_x_chapter_21_summary_and_quiz.md)
