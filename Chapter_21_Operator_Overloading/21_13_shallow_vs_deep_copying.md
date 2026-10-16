# 21.13 — Shallow vs. deep copying

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.13 — Shallow vs. deep copying
> - **Chapter Progress:** `[████████████████░░░░]` **81.2%** (Lesson 13 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[████████████████░░░░]` **78.0%** (Lesson 273 of 350 | **77** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.12 — Overloading the assignment operator](21_12_overloading_the_assignment_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.14 — Overloading operators and function templates](21_14_overloading_operators_and_function_templates.md)

---

Source: [LearnCPP 21.13](https://www.learncpp.com/cpp-tutorial/shallow-vs-deep-copying/)

---

## Key Points

- **Shallow Copy (Default)**:
  - Default copy constructor and default `operator=` copy each member variable byte-for-byte.
  - If a member is a raw pointer, only the pointer address is copied, **not** the underlying memory!
  - Both objects now point to the **same memory location**. When both objects are destroyed, a **double-free crash** occurs!
- **Deep Copy**:
  - Dynamically allocates a new memory block for the copy and duplicates the actual data values.
  - Requires writing a custom copy constructor and custom assignment operator.
- **Rule of Three**:
  - If a class requires a user-defined destructor, copy constructor, or copy assignment operator, it almost certainly requires **all three**!

---

## Code Examples

### Example 1: Implementing a Deep Copy
```cpp
#include <iostream>
#include <cstring>

class MyString
{
private:
    char* m_data{};
    int m_length{};

public:
    MyString(const char* source = "")
    {
        m_length = std::strlen(source) + 1;
        m_data = new char[m_length];
        std::strcpy(m_data, source);
    }

    // Deep copy constructor:
    MyString(const MyString& other) : m_length{ other.m_length }
    {
        m_data = new char[m_length]; // Allocate separate memory!
        std::strcpy(m_data, other.m_data);
    }

    ~MyString() { delete[] m_data; }

    const char* getString() const { return m_data; }
};

int main()
{
    MyString str1{ "LearnCPP" };
    MyString str2{ str1 }; // Safe deep copy!

    std::cout << str1.getString() << " & " << str2.getString() << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Consequences of Shallow Copy
What happens when two objects that share dynamically allocated memory via a shallow copy go out of scope?

<details>
<summary><b>Solution & Explanation</b></summary>

When the first object is destroyed, its destructor deletes the dynamically allocated memory. When the second object is destroyed, its destructor attempts to delete the exact same address a second time, resulting in a **double free** crash and heap corruption.
</details>

---

### Exercise 2: The Rule of Three
State the Rule of Three in C++.

<details>
<summary><b>Solution & Explanation</b></summary>

If a class requires a user-defined Destructor, Copy Constructor, or Copy Assignment Operator, it almost certainly requires all three to correctly manage its resources.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.2% Complete (13/16 Lessons in Chapter 21: Operator Overloading)
[████████████████░░░░] 78.0% Complete (273/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.13 — Shallow vs. deep copying**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **77 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.14 — Overloading operators and function templates](21_14_overloading_operators_and_function_templates.md)
