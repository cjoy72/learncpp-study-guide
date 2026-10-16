# 15.7 — Static member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.7 — Static member functions
> - **Chapter Progress:** `[█████████████░░░░░░░]` **63.6%** (Lesson 7 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 210 of 350 | **140** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.6 — Static member variables](15_6_static_member_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.8 — Friend non-member functions](15_8_friend_non_member_functions.md)

---

Source: [LearnCPP 15.7](https://www.learncpp.com/cpp-tutorial/static-member-functions/)

---

## Key Points

- **Static Member Functions**:
  - Member functions that can be called directly on the class without instantiating an object: `ClassName::func()`.
  - Declared with the `static` keyword in the class definition.
- **No `this` Pointer**:
  - Static member functions do **not** receive a hidden `this` pointer!
  - Therefore, they **cannot access non-static member variables or non-static member functions** directly.
  - They can only access static member variables and other static member functions.
- **Pure Utility Classes**:
  - Useful for creating utility or math classes containing only static methods and static data (e.g., `Math::sqrt()`).

---

## Code Examples

### Example 1: Static Member Function Accessing Static Data
```cpp
#include <iostream>

class IDGenerator
{
private:
    inline static int s_nextID{ 1 };

public:
    // Static member function: no this pointer
    static int getNextID()
    {
        return s_nextID++;
    }
};

int main()
{
    // Called without creating any IDGenerator object!
    std::cout << "ID 1: " << IDGenerator::getNextID() << '
';
    std::cout << "ID 2: " << IDGenerator::getNextID() << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Why No `this` Pointer?
Why can a static member function not access non-static member variable `m_name`?

<details>
<summary><b>Solution & Explanation</b></summary>

Static member functions are invoked on the class itself (`Class::func()`), not on an object instance. Because there is no object instance, there is no `this` pointer to indicate which object's `m_name` should be accessed.
</details>

---

### Exercise 2: Static Math Utility
Write a class `Math` with a static method `int cube(int x)` that returns $x^3$. Demonstrate how to call it.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
class Math
{
public:
    static int cube(int x)
    {
        return x * x * x;
    }
};

int main()
{
    int c = Math::cube(4); // 64
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 63.6% Complete (7/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 60.0% Complete (210/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.7 — Static member functions**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **140 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.8 — Friend non-member functions](15_8_friend_non_member_functions.md)
