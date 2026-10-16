# 14.5 — Public and private members and access specifiers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.5 — Public and private members and access specifiers
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **27.8%** (Lesson 5 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **54.3%** (Lesson 190 of 350 | **160** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.4 — Const class objects and const member functions](14_4_const_class_objects_and_const_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.6 — Access functions](14_6_access_functions.md)

---

## Key Points
- **Access levels** determine who can access a class member: `public`, `private`, and `protected`.
- **Public members** can be accessed by other members of the class and by **the public** (code outside the class, such as `main()` or other classes). `struct` members are `public` by default.
- **Private members** can only be accessed by other members of the same class. `class` members are `private` by default.
- A class with private/protected data members is **no longer an aggregate** and cannot use aggregate initialization.
- **Naming convention**: Prefix private data members with `m_` (e.g., `m_year`) to distinguish them from parameters/locals and avoid naming collisions with member functions.
- **Access specifiers** (`public:`, `private:`, `protected:`) set the access level for all following members.
- **Per-class access**: Access controls work on a **per-class basis**, not per-object! A member function of `Person` can directly access private members of *any* `Person` object in scope (e.g., `p.m_name`).
- **Struct vs. Class**: The only technical difference (aside from inheritance defaults) is that `struct` defaults to `public` and `class` defaults to `private`. Use a `struct` for simple aggregate data bundles with no invariants; use a `class` otherwise.

## Code Examples

### Example 1: Access Specifiers and Per-Class Access
```cpp
#include <iostream>
#include <string>
#include <string_view>

class Person
{
private:
    std::string m_name{};

public:
    void kisses(const Person& p) const
    {
        // Per-class access: can access private p.m_name directly!
        std::cout << m_name << " kisses " << p.m_name << '\n';
    }

    void setName(std::string_view name)
    {
        m_name = name;
    }
};

int main()
{
    Person joe{};
    joe.setName("Joe");

    Person kate{};
    kate.setName("Kate");

    joe.kisses(kate);

    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
a) What is a public member?
b) What is a private member?
c) What is an access specifier?
d) How many access specifiers are there, and what are they?

<details>
<summary><b>Solution & Explanation</b></summary>

- **a)** A public member is a member of a class that can be accessed by anyone, including other members of the same class and the public.
- **b)** A private member is a member of a class that can only be accessed by other members of the class.
- **c)** An access specifier determines who has access to the members that follow the specifier.
- **d)** Three: `public`, `private`, and `protected`.
</details>

### Exercise 2 (Official LearnCPP Quiz #2a & #2b)
a) Write a class named `Point3d` with three private `int` member variables (`m_x`, `m_y`, `m_z`), a public `setValues(int, int, int)` function, and a public `print()` function that prints `<m_x, m_y, m_z>`.
b) Add a member function `isEqual(const Point3d& p) const` that checks if two `Point3d` objects are equal.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

class Point3d
{
private:
    int m_x{};
    int m_y{};
    int m_z{};

public:
    void setValues(int x, int y, int z)
    {
        m_x = x;
        m_y = y;
        m_z = z;
    }

    void print() const
    {
        std::cout << '<' << m_x << ", " << m_y << ", " << m_z << '>';
    }

    // Access controls work on a per-class basis, so we can access p.m_x directly
    bool isEqual(const Point3d& p) const
    {
        return (m_x == p.m_x) && (m_y == p.m_y) && (m_z == p.m_z);
    }
};

int main()
{
    Point3d point1{};
    point1.setValues(1, 2, 3);
    point1.print();
    std::cout << '\n';

    Point3d point2{};
    point2.setValues(1, 2, 3);

    std::cout << "point 1 and point 2 are" << (point1.isEqual(point2) ? "" : " not") << " equal\n";

    Point3d point3{};
    point3.setValues(3, 4, 5);

    std::cout << "point 1 and point 3 are" << (point1.isEqual(point3) ? "" : " not") << " equal\n";

    return 0;
}
```
**Explanation:** `m_x`, `m_y`, and `m_z` are private, while `setValues()`, `print()`, and `isEqual()` are public. `isEqual()` uses per-class access to inspect `p.m_x`, `p.m_y`, and `p.m_z` directly.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 27.8% Complete (5/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 54.3% Complete (190/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.5 — Public and private members and access specifiers**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **160 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.6 — Access functions](14_6_access_functions.md)
