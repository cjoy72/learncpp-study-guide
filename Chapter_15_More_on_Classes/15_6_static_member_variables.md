# 15.6 — Static member variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.6 — Static member variables
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **54.5%** (Lesson 6 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **59.7%** (Lesson 209 of 350 | **141** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.5 — Class templates with member functions](15_5_class_templates_with_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.7 — Static member functions](15_7_static_member_functions.md)

---

Source: [LearnCPP 15.6](https://www.learncpp.com/cpp-tutorial/static-member-variables/)

---

## Key Points

- **Static Member Variables**:
  - Member variables shared by **all objects of the class**.
  - Created when the program starts and destroyed when the program ends (static duration).
  - Only one copy exists in memory, regardless of how many class objects are instantiated.
- **Accessing Static Members**:
  - Can be accessed through an object (`object.s_var`), but **best practice** is to access via the class name and scope resolution operator: `ClassName::s_var`.
- **Defining Static Members**:
  - Prior to C++17, non-const static members had to be defined in a `.cpp` file outside the class.
  - In C++17, static member variables can be declared **`inline static`** inside the class definition in a header file!

---

## Code Examples

### Example 1: `inline static` Member Variables (C++17)
```cpp
#include <iostream>

class Something
{
public:
    // C++17 inline static allows definition directly inside class
    inline static int s_value{ 1 };
};

int main()
{
    // Access directly through class without creating an object:
    std::cout << Something::s_value << '
'; // 1

    Something::s_value = 5;
    std::cout << Something::s_value << '
'; // 5

    return 0;
}
```

---

## Exercises

### Exercise 1: Instance vs Static Member
If class `Car` has a static member `s_totalCars` and two instances `c1` and `c2` are created, how many `s_totalCars` integers exist in memory?

<details>
<summary><b>Solution & Explanation</b></summary>

**Exactly one.** Static member variables belong to the class type itself, not to individual instances.
</details>

---

### Exercise 2: Best Practice Syntax
Why is `ClassName::s_var` preferred over `instance.s_var` when accessing static member variables?

<details>
<summary><b>Solution & Explanation</b></summary>

Accessing static members via `instance.s_var` misleads readers into thinking `s_var` is an instance-specific variable. Using `ClassName::s_var` makes it immediately obvious that `s_var` is shared by the entire class.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 54.5% Complete (6/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 59.7% Complete (209/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.6 — Static member variables**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **141 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.7 — Static member functions](15_7_static_member_functions.md)
