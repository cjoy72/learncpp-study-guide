# 26.x — Chapter 26 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.x — Chapter 26 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 7 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **91.7%** (Lesson 321 of 350 | **29** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.6 — Partial template specialization for pointers](26_6_partial_template_specialization_for_pointers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [27.1 — The need for exceptions](../Chapter_27_Exceptions/27_1_the_need_for_exceptions.md)

---

Source: [LearnCPP 26.x](https://www.learncpp.com/cpp-tutorial/chapter-26-summary-and-quiz/)

---

## Chapter Summary

- **Class Templates**: Parameterized blueprints for generating types. Must be defined in header files.
- **Non-Type Template Parameters**: Take compile-time constants (e.g. `int size`) instead of types.
- **Full Specialization**: Specializes an entire function or class for a specific concrete type (`template <>`).
- **Partial Specialization**: Specializes class templates for a subset of parameters or patterns (e.g. `T*`). Permitted for classes only.

---

## Comprehensive Chapter Quiz

### Question 1: Pair Class with Two Distinct Types (Official LearnCPP Quiz)
Write a `Pair` class template that allows specifying separate types for each value in the pair (`Pair<int, double>`).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

template <typename T, typename U>
class Pair
{
private:
    T m_x{};
    U m_y{};

public:
    Pair(const T& x, const U& y) : m_x{ x }, m_y{ y } {}

    T& first() { return m_x; }
    U& second() { return m_y; }
    const T& first() const { return m_x; }
    const U& second() const { return m_y; }
};

int main()
{
    Pair<int, double> p1{ 5, 6.7 };
    std::cout << "Pair: " << p1.first() << ' ' << p1.second() << '
';
    return 0;
}
```
</details>

---

### Question 2: String-Keyed Pair Specialization (Official LearnCPP Quiz)
Create a class template named `StringValuePair` that inherits from or partially specializes `Pair` so that the first type is always `std::string`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>

template <typename U>
class StringValuePair : public Pair<std::string, U>
{
public:
    StringValuePair(std::string_view key, const U& val)
        : Pair<std::string, U>{ std::string{ key }, val } {}
};

int main()
{
    StringValuePair<int> svp{ "Hello", 5 };
    std::cout << "Pair: " << svp.first() << ' ' << svp.second() << '
';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (7/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 91.7% Complete (321/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.x — Chapter 26 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **29 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [27.1 — The need for exceptions](../Chapter_27_Exceptions/27_1_the_need_for_exceptions.md)
