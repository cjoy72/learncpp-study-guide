# 25.1 — Pointers and references to the base class of derived objects

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.1 — Pointers and references to the base class of derived objects
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.3%** (Lesson 1 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[█████████████████░░░]` **86.6%** (Lesson 303 of 350 | **47** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.x — Chapter 24 summary and quiz](../Chapter_24_Inheritance/24_x_chapter_24_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.2 — Virtual functions and polymorphism](25_2_virtual_functions_and_polymorphism.md)

---

Source: [LearnCPP 25.1](https://www.learncpp.com/cpp-tutorial/pointers-and-references-to-the-base-class-of-derived-objects/)

---

## Key Points

- **Upcasting**:
  - A base pointer or reference (`Base*` or `Base&`) can point or bind directly to a derived object:
    - `Derived d; Base& ref{ d }; Base* ptr{ &d };`
- **Compile-Time Static Binding (Non-Virtual)**:
  - Without the `virtual` keyword, calling a member function through `ref.getName()` or `ptr->getName()` always invokes the **Base** version, because the compiler matches the declared type of the pointer/reference (`Base`), not the actual underlying object!

---

## Code Examples

### Example 1: Non-Virtual Base Pointer Binding
```cpp
#include <iostream>

class Base
{
public:
    const char* getName() const { return "Base"; }
};

class Derived : public Base
{
public:
    const char* getName() const { return "Derived"; }
};

int main()
{
    Derived d;
    Base& ref{ d };

    // Without virtual, calls Base::getName()!
    std::cout << ref.getName() << '
'; // "Base"

    return 0;
}
```

---

## Exercises

### Exercise 1: Why Use Base Pointers?
What is the primary motivation for binding base pointers or references to derived objects?

<details>
<summary><b>Solution & Explanation</b></summary>

It enables writing generic, reusable functions and container collections that operate uniformly on an entire hierarchy of derived objects (e.g. `std::vector<std::unique_ptr<Shape>>`) without needing separate code for each derived type.
</details>

---

### Exercise 2: Static Type vs Dynamic Type
In `Base* ptr = new Derived();`, what is the static type of `ptr` and what is the dynamic type of the object pointed to?

<details>
<summary><b>Solution & Explanation</b></summary>

- Static type (compile-time): `Base*`
- Dynamic type (runtime): `Derived`
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 8.3% Complete (1/12 Lessons in Chapter 25: Virtual Functions)
[█████████████████░░░] 86.6% Complete (303/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.1 — Pointers and references to the base class of derived objects**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **47 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.2 — Virtual functions and polymorphism](25_2_virtual_functions_and_polymorphism.md)
