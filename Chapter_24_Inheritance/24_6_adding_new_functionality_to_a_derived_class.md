# 24.6 — Adding new functionality to a derived class

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.6 — Adding new functionality to a derived class
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 6 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **85.1%** (Lesson 298 of 350 | **52** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.5 — Inheritance and access specifiers](24_5_inheritance_and_access_specifiers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.7 — Calling inherited functions and overriding behavior](24_7_calling_inherited_functions_and_overriding_behavior.md)

---

Source: [LearnCPP 24.6](https://www.learncpp.com/cpp-tutorial/adding-new-functionality-to-a-derived-class/)

---

## Key Points

- **Extending Base Classes**:
  - A derived class can add its own new member variables and new member functions that do not exist in the base class.
  - Callers holding a derived class object can use both inherited base functions and newly added derived functions.

---

## Code Examples

```cpp
#include <iostream>

class Base
{
public:
    void identify() const { std::cout << "I am Base
"; }
};

class Derived : public Base
{
public:
    // New functionality added to Derived only:
    void doSomethingSpecific() const { std::cout << "Doing derived task
"; }
};

int main()
{
    Derived d;
    d.identify();           // Inherited
    d.doSomethingSpecific(); // Newly added
    return 0;
}
```

---

## Exercises

### Exercise 1: Object Slicing Preview
If you pass a `Derived` object to a function taking `Base` by value (`void func(Base b)`), can `func` call `b.doSomethingSpecific()`?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Passing by value slices off the derived portion of the object. Inside `func`, `b` is purely a `Base` subobject and knows nothing about derived members.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (6/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 85.1% Complete (298/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.6 — Adding new functionality to a derived class**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **52 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.7 — Calling inherited functions and overriding behavior](24_7_calling_inherited_functions_and_overriding_behavior.md)
