# 25.11 — Printing inherited classes using operator<<

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.11 — Printing inherited classes using operator<<
> - **Chapter Progress:** `[██████████████████░░]` **91.7%** (Lesson 11 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **89.4%** (Lesson 313 of 350 | **37** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.10 — Dynamic casting](25_10_dynamic_casting.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.x — Chapter 25 summary and quiz](25_x_chapter_25_summary_and_quiz.md)

---

Source: [LearnCPP 25.11](https://www.learncpp.com/cpp-tutorial/printing-inherited-classes-using-operator/)

---

## Key Points

- **The Problem**:
  - `operator<<` cannot be made a virtual member function because the left-hand operand is `std::ostream`.
- **The Solution (Virtual Print Idiom)**:
  - Overload `operator<<` once for the `Base` class reference.
  - Inside `operator<<`, delegate printing to a **virtual member function** (e.g. `virtual void print(std::ostream& out) const`):
    - `out << obj;` calls `operator<<`, which calls `obj.print(out)`, which dynamically resolves to the derived override!

---

## Code Examples

### Example 1: The Virtual Print Idiom
```cpp
#include <iostream>

class Base
{
public:
    virtual ~Base() = default;
    virtual void print(std::ostream& out) const { out << "Base"; }

    friend std::ostream& operator<<(std::ostream& out, const Base& b)
    {
        b.print(out); // Delegates to virtual print!
        return out;
    }
};

class Derived : public Base
{
public:
    void print(std::ostream& out) const override { out << "Derived"; }
};

int main()
{
    Derived d;
    Base& ref{ d };
    std::cout << ref << '
'; // Prints "Derived" via polymorphism!
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Virtual Print?
Why can we not simply declare `virtual friend std::ostream& operator<<(...)`?

<details>
<summary><b>Solution & Explanation</b></summary>

Friend functions are non-member functions. The `virtual` keyword in C++ can only be applied to non-static member functions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 91.7% Complete (11/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 89.4% Complete (313/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.11 — Printing inherited classes using operator<<**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **37 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.x — Chapter 25 summary and quiz](25_x_chapter_25_summary_and_quiz.md)
