# 25.9 — Object slicing

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.9 — Object slicing
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 9 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **88.9%** (Lesson 311 of 350 | **39** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.8 — Virtual base classes](25_8_virtual_base_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.10 — Dynamic casting](25_10_dynamic_casting.md)

---

Source: [LearnCPP 25.9](https://www.learncpp.com/cpp-tutorial/object-slicing/)

---

## Key Points

- **What is Object Slicing?**:
  - Assigning or passing a `Derived` class object **by value** to a `Base` class variable:
    - `Base b = derivedObj;`
  - The derived portions (extra member variables and virtual overrides) are **sliced off**, leaving only the base subobject!
- **Prevention**:
  - **Always pass polymorphic classes by reference or pointer** (`const Base&` or `std::unique_ptr<Base>`), never by value!

---

## Code Examples

### Example 1: Object Slicing in Action
```cpp
#include <iostream>

class Base
{
public:
    virtual const char* getName() const { return "Base"; }
};

class Derived : public Base
{
public:
    const char* getName() const override { return "Derived"; }
};

int main()
{
    Derived d;

    // PASS/ASSIGN BY VALUE: OBJECT SLICING OCCURS!
    Base b = d;
    std::cout << b.getName() << '
'; // Prints "Base"!

    // PASS/ASSIGN BY REFERENCE: POLYMORPHISM PRESERVED!
    Base& ref = d;
    std::cout << ref.getName() << '
'; // Prints "Derived"!

    return 0;
}
```

---

## Exercises

### Exercise 1: Slicing in Containers
What happens if you store `Derived` objects in a `std::vector<Base>`?

<details>
<summary><b>Solution & Explanation</b></summary>

Every `Derived` object pushed into the vector is sliced down to a `Base` object by value copy. To store polymorphic objects in a vector without slicing, store smart pointers: `std::vector<std::unique_ptr<Base>>`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (9/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 88.9% Complete (311/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.9 — Object slicing**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **39 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.10 — Dynamic casting](25_10_dynamic_casting.md)
