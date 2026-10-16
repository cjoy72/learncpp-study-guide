# 24.3 — Order of construction of derived classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.3 — Order of construction of derived classes
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **30.0%** (Lesson 3 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **84.3%** (Lesson 295 of 350 | **55** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.2 — Basic inheritance in C++](24_2_basic_inheritance_in_cpp.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.4 — Constructors and initialization of derived classes](24_4_constructors_and_initialization_of_derived_classes.md)

---

Source: [LearnCPP 24.3](https://www.learncpp.com/cpp-tutorial/order-of-construction-of-derived-classes/)

---

## Key Points

- **Order of Construction**:
  - Always constructed **from base to derived** (top-down, most-parent first):
    1. Base constructor executes first.
    2. Derived constructor executes second.
- **Order of Destruction**:
  - Always destructed in the **exact reverse order** (bottom-up, most-child first):
    1. Derived destructor executes first.
    2. Base destructor executes second.

---

## Code Examples

### Example 1: Tracing Construction and Destruction
```cpp
#include <iostream>

class Base
{
public:
    Base() { std::cout << "1. Base()
"; }
    ~Base() { std::cout << "4. ~Base()
"; }
};

class Derived : public Base
{
public:
    Derived() { std::cout << "2. Derived()
"; }
    ~Derived() { std::cout << "3. ~Derived()
"; }
};

int main()
{
    {
        Derived d;
    }
    return 0;
}
```

---

## Exercises

### Exercise 1: Multi-level Construction Order
If class `C` inherits from `B`, and `B` inherits from `A`, in what order do their constructors and destructors run?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Construction**: `A()` -> `B()` -> `C()`
- **Destruction**: `~C()` -> `~B()` -> `~A()`
</details>

---

### Exercise 2: Why Base First?
Why must the base class constructor execute before the derived class constructor body?

<details>
<summary><b>Solution & Explanation</b></summary>

The derived class may access or rely on base class members in its constructor body. Constructing the base class first guarantees that all inherited members are fully initialized and valid before the derived class runs.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 30.0% Complete (3/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 84.3% Complete (295/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.3 — Order of construction of derived classes**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **55 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.4 — Constructors and initialization of derived classes](24_4_constructors_and_initialization_of_derived_classes.md)
