# 25.10 — Dynamic casting

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.10 — Dynamic casting
> - **Chapter Progress:** `[█████████████████░░░]` **83.3%** (Lesson 10 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **89.1%** (Lesson 312 of 350 | **38** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.9 — Object slicing](25_9_object_slicing.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.11 — Printing inherited classes using operator<<](25_11_printing_inherited_classes_using_operator_left_shift.md)

---

Source: [LearnCPP 25.10](https://www.learncpp.com/cpp-tutorial/dynamic-casting/)

---

## Key Points

- **Downcasting with `dynamic_cast`**:
  - Safely converts a pointer or reference to a base class into a pointer or reference to a derived class at runtime.
  - Syntax: `Derived* d = dynamic_cast<Derived*>(basePtr);`
  - Only works on **polymorphic types** (classes with at least one virtual function)!
- **Failure Behavior**:
  - On pointers: Returns `nullptr` if the object is not an instance of the target derived class.
  - On references: Throws a `std::bad_cast` exception on failure.

---

## Code Examples

### Example 1: Safe Downcasting
```cpp
#include <iostream>

class Base { public: virtual ~Base() = default; };
class Derived : public Base { public: void special() { std::cout << "Derived special!
"; } };

void test(Base* b)
{
    // Attempt safe downcast:
    if (Derived* d = dynamic_cast<Derived*>(b))
        d->special();
    else
        std::cout << "Not a Derived object
";
}

int main()
{
    Derived d;
    Base b;
    test(&d); // "Derived special!"
    test(&b); // "Not a Derived object"
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Prefer Virtual Functions Over `dynamic_cast`?
Why should `dynamic_cast` be used sparingly compared to virtual functions?

<details>
<summary><b>Solution & Explanation</b></summary>

Relying on `dynamic_cast` to inspect types manually and branch with `if-else` leads to fragile code that must be updated every time a new derived class is created. Virtual functions handle dynamic dispatch automatically and cleanly.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 83.3% Complete (10/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 89.1% Complete (312/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.10 — Dynamic casting**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **38 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.11 — Printing inherited classes using operator<<](25_11_printing_inherited_classes_using_operator_left_shift.md)
