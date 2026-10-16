# 24.7 — Calling inherited functions and overriding behavior

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.7 — Calling inherited functions and overriding behavior
> - **Chapter Progress:** `[██████████████░░░░░░]` **70.0%** (Lesson 7 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **85.4%** (Lesson 299 of 350 | **51** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.6 — Adding new functionality to a derived class](24_6_adding_new_functionality_to_a_derived_class.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.8 — Hiding inherited functionality](24_8_hiding_inherited_functionality.md)

---

Source: [LearnCPP 24.7](https://www.learncpp.com/cpp-tutorial/calling-inherited-functions-and-overriding-behavior/)

---

## Key Points

- **Function Overriding**:
  - When a derived class defines a member function with the exact same name and parameter types as an inherited base member function, it **overrides** the base function.
- **Calling the Base Version from Derived**:
  - To call the base class version from within the overriding derived function, use the scope resolution operator:
    - `Base::identify();`
  - Forgetting `Base::` causes infinite recursion!

---

## Code Examples

### Example 1: Overriding and Calling Base Function
```cpp
#include <iostream>

class Base
{
public:
    void print() const { std::cout << "Base
"; }
};

class Derived : public Base
{
public:
    // Override Base::print
    void print() const
    {
        Base::print(); // Call base implementation
        std::cout << "Derived extension
";
    }
};

int main()
{
    Derived d;
    d.print(); // Calls overriding Derived::print()
    return 0;
}
```

---

## Exercises

### Exercise 1: Infinite Recursion Trap
What happens if you write `print();` inside `Derived::print()` instead of `Base::print();`?

<details>
<summary><b>Solution & Explanation</b></summary>

It recursively calls `Derived::print()` in an infinite loop, rapidly causing a stack overflow crash.
</details>

---

### Exercise 2: Explicit Base Call on Derived Object
Given `Derived d;`, how can caller code in `main()` explicitly invoke the `Base` version of `print()`?

<details>
<summary><b>Solution & Explanation</b></summary>

Using the scope resolution operator on the object:
```cpp
d.Base::print();
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 70.0% Complete (7/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 85.4% Complete (299/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.7 — Calling inherited functions and overriding behavior**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **51 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.8 — Hiding inherited functionality](24_8_hiding_inherited_functionality.md)
