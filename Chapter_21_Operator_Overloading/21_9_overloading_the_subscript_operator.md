# 21.9 — Overloading the subscript operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.9 — Overloading the subscript operator
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **56.2%** (Lesson 9 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **76.9%** (Lesson 269 of 350 | **81** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.8 — Overloading the increment and decrement operators](21_8_overloading_the_increment_and_decrement_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.10 — Overloading the parenthesis operator](21_10_overloading_the_parenthesis_operator.md)

---

Source: [LearnCPP 21.9](https://www.learncpp.com/cpp-tutorial/overloading-the-subscript-operator/)

---

## Key Points

- **Subscript Operator (`operator[]`)**:
  - Must be an overloaded **member function**.
  - Must provide two versions:
    1. **Non-const version**: Returns reference (`T&`) to allow modification: `arr[0] = 5;`.
    2. **Const version**: Returns const reference (`const T&`) or value for read-only access on `const` objects.
- **Index Types**:
  - Parameter does not have to be an integer! Can be `std::string_view` (like a dictionary/map lookup).

---

## Code Examples

### Example 1: Providing Const and Non-Const `operator[]`
```cpp
#include <iostream>

class IntList
{
private:
    int m_list[5]{ 1, 2, 3, 4, 5 };

public:
    // Non-const for lvalue modification
    int& operator[](int index) { return m_list[index]; }

    // Const for read-only access on const objects
    const int& operator[](int index) const { return m_list[index]; }
};

int main()
{
    IntList list{};
    list[2] = 10; // Calls non-const operator[]

    const IntList constList{};
    std::cout << constList[2] << '
'; // Calls const operator[]
    return 0;
}
```

---

## Exercises

### Exercise 1: String Map Lookup (Official LearnCPP Quiz)
Write a class `GradeMap` that maps student names (`std::string`) to letter grades (`char`) using an overloaded `operator[]`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <vector>

struct StudentGrade
{
    std::string name{};
    char grade{};
};

class GradeMap
{
private:
    std::vector<StudentGrade> m_map{};

public:
    char& operator[](std::string_view name)
    {
        for (auto& entry : m_map)
        {
            if (entry.name == name)
                return entry.grade;
        }
        m_map.push_back({ std::string{ name }, ' ' });
        return m_map.back().grade;
    }
};
```
</details>

---

### Exercise 2: Why Return a Reference?
Why must non-const `operator[]` return a reference?

<details>
<summary><b>Solution & Explanation</b></summary>

Returning by value returns a temporary copy of the element. Code like `list[0] = 42;` would attempt to assign to an rvalue temporary, which is either illegal or immediately discarded without modifying the array.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 56.2% Complete (9/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 76.9% Complete (269/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.9 — Overloading the subscript operator**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **81 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.10 — Overloading the parenthesis operator](21_10_overloading_the_parenthesis_operator.md)
