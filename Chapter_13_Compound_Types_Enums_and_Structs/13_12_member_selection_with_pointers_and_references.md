# 13.12 — Member selection with pointers and references

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.12 — Member selection with pointers and references
> - **Chapter Progress:** `[██████████████░░░░░░]` **70.6%** (Lesson 12 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **51.4%** (Lesson 180 of 350 | **170** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.11 — Struct miscellany](13_11_struct_miscellany.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.13 — Class templates](13_13_class_templates.md)

---

Source: [LearnCPP 13.12](https://www.learncpp.com/cpp-tutorial/member-selection-with-pointers-and-references/)

---

## Key Points

- **References to Structs**:
  - An lvalue reference acts as an alias. Member selection uses the standard **dot operator** (`.`):
    - `Employee& ref{ joe }; ref.wage = 70000.0;`
- **Pointers to Structs and the Arrow Operator (`->`)**:
  - When accessing members through a pointer, dereferencing requires parentheses due to operator precedence: `(*ptr).member` (since `.` has higher precedence than unary `*`).
  - To simplify this, C++ provides the **member selection through pointer operator (`->`)** (the arrow operator):
    - `ptr->member` is identical to `(*ptr).member`.

---

## Code Examples

### Example 1: Dot vs. Arrow Operator
```cpp
#include <iostream>

struct Person
{
    int age{};
    double height{};
};

int main()
{
    Person person{ 25, 175.5 };

    // Via reference: use dot (.)
    Person& ref{ person };
    ref.age = 26;

    // Via pointer: use arrow (->)
    Person* ptr{ &person };
    ptr->age = 27; // Clean shorthand for (*ptr).age = 27;

    std::cout << "Age: " << person.age << '
'; // 27
    return 0;
}
```

---

## Exercises

### Exercise 1: Rewriting Dereferenced Selection
Rewrite the following expression using the arrow operator:
```cpp
double val = (*sensorPtr).temperature;
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
double val = sensorPtr->temperature;
```
</details>

---

### Exercise 2: Precedence Trap
What happens if you omit the parentheses and write `*sensorPtr.temperature`?

<details>
<summary><b>Solution & Explanation</b></summary>

The dot operator (`.`, Level 2) has higher precedence than unary dereference (`*`, Level 3). The compiler evaluates this as `*(sensorPtr.temperature)`, attempting to select `.temperature` from the raw pointer itself, which causes a compilation error.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 70.6% Complete (12/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 51.4% Complete (180/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.12 — Member selection with pointers and references**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **170 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.13 — Class templates](13_13_class_templates.md)
