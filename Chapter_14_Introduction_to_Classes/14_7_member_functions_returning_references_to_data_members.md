# 14.7 — Member functions returning references to data members

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.7 — Member functions returning references to data members
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **38.9%** (Lesson 7 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **54.9%** (Lesson 192 of 350 | **158** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.6 — Access functions](14_6_access_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.8 — The benefits of data hiding (encapsulation)](14_8_the_benefits_of_data_hiding_encapsulation.md)

---

## Key Points
- Returning expensive-to-copy data members (like `std::string`) by value in a getter makes a copy every call.
- **Return by `const` lvalue reference**: Safe because data members have the same lifetime as the implicit object containing them.
- **Match the member's type**: A getter returning a reference should return the exact same type as the data member (e.g., `const std::string&` for a `std::string` member, not `std::string_view`) to avoid unnecessary temporary conversions. Prefer explicit return types over `const auto&` for better documentation.
- **Rvalue implicit objects warning**: An rvalue object (e.g., returned by value from a function) is destroyed at the end of the full expression. Storing a reference to its member (`const std::string& ref { createEmployee("Garbo").getName() };`) leaves `ref` **dangling**!
- **Safe usage**:
  1. Use the returned reference immediately in the same expression, OR
  2. Copy it into a non-reference variable (`std::string val { createEmployee("Hans").getName() };`).
- **Never return non-const references** to private data members, as that lets callers modify private state directly and bypass access controls. `const` member functions cannot return non-const references to members.

## Code Examples

### Example 1: Safe vs. Dangling Reference from Rvalue Implicit Objects
```cpp
#include <iostream>
#include <string>
#include <string_view>

class Employee
{
    std::string m_name{};

public:
    void setName(std::string_view name) { m_name = name; }
    const std::string& getName() const { return m_name; } // returns by const reference
};

Employee createEmployee(std::string_view name)
{
    Employee e{};
    e.setName(name);
    return e; // returns rvalue Employee by value
}

int main()
{
    // Case 1: Okay — use returned reference immediately in the same full expression
    std::cout << createEmployee("Frank").getName() << '\n';

    // Case 2: BAD — reference becomes dangling when temporary Employee is destroyed!
    // const std::string& ref{ createEmployee("Garbo").getName() };
    // std::cout << ref << '\n'; // undefined behavior!

    // Case 3: Okay — copies referenced member into a standalone std::string
    std::string val{ createEmployee("Hans").getName() };
    std::cout << val << '\n';

    return 0;
}
```

## Exercises

### Exercise 1
What is wrong with the following `Counter` class, and how does it violate encapsulation?
```cpp
#include <iostream>

class Counter
{
private:
    int m_count{ 0 };

public:
    int& count() { return m_count; }
};

int main()
{
    Counter c{};
    c.count() = -999;
    std::cout << c.count() << '\n';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** `count()` returns a non-const reference (`int&`) to private member `m_count`. This allows the caller to assign `c.count() = -999;` directly, completely bypassing `private` access controls. It should return `int` by value (or `const int&`) and be marked `const`: `int count() const { return m_count; }`.
</details>

### Exercise 2
Identify whether each line in `main()` is safe or causes undefined behavior:
```cpp
Employee joe{};
joe.setName("Joe");
const std::string& r1{ joe.getName() };               // Line A
const std::string& r2{ createEmployee("Bob").getName() }; // Line B
std::cout << r1 << ' ' << r2 << '\n';                 // Line C
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Line A is safe:** `joe` is an lvalue that lives until the end of `main()`, so `r1` remains valid.
- **Line B & C cause undefined behavior:** `createEmployee("Bob")` returns a temporary (rvalue) `Employee` that is destroyed at the end of Line B. `r2` is left dangling, and printing `r2` on Line C is undefined behavior.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 38.9% Complete (7/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 54.9% Complete (192/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.7 — Member functions returning references to data members**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **158 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.8 — The benefits of data hiding (encapsulation)](14_8_the_benefits_of_data_hiding_encapsulation.md)
