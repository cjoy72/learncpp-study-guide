# 24.x — Chapter 24 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.x — Chapter 24 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 10 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **86.3%** (Lesson 302 of 350 | **48** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.9 — Multiple inheritance](24_9_multiple_inheritance.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.1 — Pointers and references to the base class of derived objects](../Chapter_25_Virtual_Functions/25_1_pointers_and_references_to_the_base_class_of_derived_objects.md)

---

Source: [LearnCPP 24.x](https://www.learncpp.com/cpp-tutorial/chapter-24-summary-and-quiz/)

---

## Chapter Summary

- **Inheritance**: Models "is-a" relationships. Derived classes inherit base members.
- **Construction/Destruction**: Construction proceeds Base -> Derived. Destruction proceeds Derived -> Base.
- **Initialization**: Derived constructors must call Base constructors in member initializer lists.
- **Access Specifiers**: `protected` grants derived classes access while keeping members private from outside.

---

## Comprehensive Chapter Quiz

### Question 1: Construction & Destruction Tracing (Official LearnCPP Quiz)
What does the following program output?
```cpp
#include <iostream>

class Base
{
public:
    Base() { std::cout << "Base()
"; }
    ~Base() { std::cout << "~Base()
"; }
};

class Derived : public Base
{
public:
    Derived() { std::cout << "Derived()
"; }
    ~Derived() { std::cout << "~Derived()
"; }
};

int main()
{
    Derived d;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**:
```text
Base()
Derived()
~Derived()
~Base()
```

**Explanation**: Base constructor executes before Derived constructor. Destructors execute in reverse order.
</details>

---

### Question 2: Granny Smith Apple Hierarchy (Official LearnCPP Quiz)
Add `GrannySmith` inheriting from `Apple` (from lesson 24.4), which sets color to `"green"`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
class GrannySmith : public Apple
{
public:
    GrannySmith() : Apple{ "green" } {}
};
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (10/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 86.3% Complete (302/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.x — Chapter 24 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **48 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [25.1 — Pointers and references to the base class of derived objects](../Chapter_25_Virtual_Functions/25_1_pointers_and_references_to_the_base_class_of_derived_objects.md)
