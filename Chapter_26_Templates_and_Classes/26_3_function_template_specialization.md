# 26.3 — Function template specialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.3 — Function template specialization
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 3 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **90.6%** (Lesson 317 of 350 | **33** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.2 — Template non-type parameters](26_2_template_non_type_parameters.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.4 — Class template specialization](26_4_class_template_specialization.md)

---

Source: [LearnCPP 26.3](https://www.learncpp.com/cpp-tutorial/function-template-specialization/)

---

## Key Points

- **Full Specialization (Explicit Specialization)**:
  - Providing a specialized implementation of a function template for a specific concrete type.
  - Syntax: `template <> void print(const double& val) { ... }`
- **When to Use**:
  - When the generic template implementation doesn't work correctly or efficiently for a specific type (e.g. printing `double` with scientific notation).

---

## Code Examples

### Example 1: Specialized Print Function
```cpp
#include <iostream>

// Primary template:
template <typename T>
void printValue(const T& t)
{
    std::cout << t << '
';
}

// Full specialization for double:
template <>
void printValue(const double& d)
{
    std::cout << std::scientific << d << '
';
}

int main()
{
    printValue(5);     // 5 (primary template)
    printValue(67.89); // 6.789000e+01 (specialized for double!)
    return 0;
}
```

---

## Exercises

### Exercise 1: Specialization Syntax
What does `template <>` indicate at the beginning of a function declaration?

<details>
<summary><b>Solution & Explanation</b></summary>

`template <>` signifies that this is a **full (explicit) template specialization**: all template type parameters have been replaced with concrete types, leaving zero generic parameters in the angle brackets.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 42.9% Complete (3/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 90.6% Complete (317/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.3 — Function template specialization**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **33 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.4 — Class template specialization](26_4_class_template_specialization.md)
