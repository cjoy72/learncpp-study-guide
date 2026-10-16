# 21.10 — Overloading the parenthesis operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.10 — Overloading the parenthesis operator
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 10 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **77.1%** (Lesson 270 of 350 | **80** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.9 — Overloading the subscript operator](21_9_overloading_the_subscript_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.11 — Overloading typecasts](21_11_overloading_typecasts.md)

---

Source: [LearnCPP 21.10](https://www.learncpp.com/cpp-tutorial/overloading-the-parenthesis-operator/)

---

## Key Points

- **Function Call Operator (`operator()`)**:
  - Must be a member function.
  - Can take **any number of arguments** (0, 1, 2, or more) and default arguments.
- **Functors (Function Objects)**:
  - An object of a class that overloads `operator()`.
  - Can be called using function call syntax: `myObject(arg1, arg2)`.
  - Advantage over normal functions: Functors can store persistent state across calls via member variables.

---

## Code Examples

### Example 1: Functor Accumulator
```cpp
#include <iostream>

class Accumulator
{
private:
    int m_counter{ 0 };

public:
    // Overloaded parenthesis operator
    int operator()(int i)
    {
        m_counter += i;
        return m_counter;
    }
};

int main()
{
    Accumulator acc{};
    std::cout << acc(10) << '
'; // 10
    std::cout << acc(20) << '
'; // 30
    return 0;
}
```

---

## Exercises

### Exercise 1: String Substring Functor (Official LearnCPP Quiz)
Write a class `MyString` wrapping a `std::string`. Overload `operator()(int start, int length)` to return a substring starting at `start` of length `length`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>

class MyString
{
private:
    std::string m_str{};

public:
    MyString(std::string_view str) : m_str{ str } {}

    std::string operator()(int start, int length) const
    {
        return m_str.substr(start, length);
    }
};

int main()
{
    MyString s{ "Hello, world!" };
    std::cout << s(7, 5) << '
'; // "world"
    return 0;
}
```
</details>

---

### Exercise 2: Multidimensional Indexing
Why is `operator()` often overloaded to index 2D matrices (`matrix(row, col)`) instead of `operator[]` in C++ prior to C++23?

<details>
<summary><b>Solution & Explanation</b></summary>

Prior to C++23, `operator[]` could only accept exactly one argument. `operator()` has always supported multiple arguments, making `matrix(r, c)` the standard idiom for multidimensional indexing.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (10/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 77.1% Complete (270/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.10 — Overloading the parenthesis operator**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **80 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.11 — Overloading typecasts](21_11_overloading_typecasts.md)
