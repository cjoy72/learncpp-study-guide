# 24.2 — Basic inheritance in C++

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.2 — Basic inheritance in C++
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 2 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **84.0%** (Lesson 294 of 350 | **56** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.1 — Introduction to inheritance](24_1_introduction_to_inheritance.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.3 — Order of construction of derived classes](24_3_order_of_construction_of_derived_classes.md)

---

Source: [LearnCPP 24.2](https://www.learncpp.com/cpp-tutorial/basic-inheritance-in-c/)

---

## Key Points

- **Inheritance Syntax**:
  - `class Derived : public Base { ... };`
- **Inherited Members**:
  - A derived class inherits all non-static data members and member functions of the base class.
  - An object of the derived class contains an internal subobject of the base class.

---

## Code Examples

### Example 1: Basic Inheritance
```cpp
#include <iostream>
#include <string>

class Person
{
public:
    std::string m_name{};
    int m_age{};
};

// Employee inherits from Person
class Employee : public Person
{
public:
    double m_wage{};
    long m_employeeID{};
};

int main()
{
    Employee joe{};
    joe.m_name = "Joe"; // Inherited from Person!
    joe.m_age = 30;     // Inherited from Person!
    joe.m_wage = 55000.0;

    std::cout << joe.m_name << " is " << joe.m_age << " and makes $" << joe.m_wage << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Memory Layout
Does an `Employee` object contain separate memory for `m_name` and `m_age`, or does it reference them externally?

<details>
<summary><b>Solution & Explanation</b></summary>

An `Employee` object contains the base `Person` subobject directly inside its memory layout. The memory for `m_name`, `m_age`, `m_wage`, and `m_employeeID` is contiguous within the single `Employee` instance.
</details>

---

### Exercise 2: Direction of Access
Can an instance of `Person` access `m_wage` from `Employee`?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Inheritance is unidirectional. The derived class inherits from the base class; the base class has no knowledge of any classes derived from it.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (2/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 84.0% Complete (294/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.2 — Basic inheritance in C++**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **56 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.3 — Order of construction of derived classes](24_3_order_of_construction_of_derived_classes.md)
