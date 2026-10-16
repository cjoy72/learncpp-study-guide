# 26.5 — Partial template specialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.5 — Partial template specialization
> - **Chapter Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 5 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **91.1%** (Lesson 319 of 350 | **31** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.4 — Class template specialization](26_4_class_template_specialization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.6 — Partial template specialization for pointers](26_6_partial_template_specialization_for_pointers.md)

---

Source: [LearnCPP 26.5](https://www.learncpp.com/cpp-tutorial/partial-template-specialization/)

---

## Key Points

- **Partial Specialization**:
  - Specializing a template where **only some** of the template parameters are specified, leaving others generic:
    - Primary: `template <typename T, typename U> class Pair;`
    - Partial: `template <typename U> class Pair<int, U>;` (fixes T to int, U remains generic).
- **Classes Only**:
  - In C++, **only class templates can be partially specialized**!
  - Function templates cannot be partially specialized (overload normal functions instead).

---

## Code Examples

### Example 1: Partial Class Specialization
```cpp
#include <iostream>

// Primary template:
template <typename T, typename U>
class Pair
{
public:
    void print() const { std::cout << "Primary Pair
"; }
};

// Partial specialization: first type is fixed to int
template <typename U>
class Pair<int, U>
{
public:
    void print() const { std::cout << "Partial: first is int!
"; }
};

int main()
{
    Pair<double, double> p1;
    p1.print(); // "Primary Pair"

    Pair<int, double> p2;
    p2.print(); // "Partial: first is int!"

    return 0;
}
```

---

## Exercises

### Exercise 1: Can Function Templates be Partially Specialized?
Can you partially specialize a function template in C++?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** The C++ language standard strictly disallows partial specialization of function templates. To achieve similar effects with functions, programmers rely on function overloading.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 71.4% Complete (5/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 91.1% Complete (319/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.5 — Partial template specialization**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **31 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.6 — Partial template specialization for pointers](26_6_partial_template_specialization_for_pointers.md)
