# 25.4 — Virtual destructors, virtual assignment, and overriding virtualization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.4 — Virtual destructors, virtual assignment, and overriding virtualization
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 4 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[█████████████████░░░]` **87.4%** (Lesson 306 of 350 | **44** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.3 — The override and final specifiers, and covariant return types](25_3_the_override_and_final_specifiers_and_covariant_return_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.5 — Early binding and late binding](25_5_early_binding_and_late_binding.md)

---

Source: [LearnCPP 25.4](https://www.learncpp.com/cpp-tutorial/virtual-destructors-virtual-assignment-and-overriding-virtualization/)

---

## Key Points

- **Virtual Destructors**:
  - If a class has any virtual functions, **its destructor must be declared `virtual`**!
  - Without a virtual destructor, deleting a derived object through a base class pointer (`Base* ptr = new Derived(); delete ptr;`) invokes only `~Base()`, leaking any resources allocated by `Derived` (undefined behavior)!
  - With a virtual destructor, `~Derived()` runs first, followed by `~Base()`.
- **Ignoring Virtualization**:
  - To bypass virtual resolution and force calling the base class implementation explicitly on a derived object, use the scope resolution operator:
    - `ptr->Base::speak();`

---

## Code Examples

### Example 1: Deleting Derived via Base Pointer
```cpp
#include <iostream>

class Base
{
public:
    virtual ~Base() // VIRTUAL DESTRUCTOR IS ESSENTIAL!
    {
        std::cout << "~Base()
";
    }
};

class Derived : public Base
{
private:
    int* m_array{};

public:
    Derived() : m_array{ new int[100] } {}
    ~Derived() override
    {
        std::cout << "~Derived()
";
        delete[] m_array; // Properly freed!
    }
};

int main()
{
    Base* ptr = new Derived();
    delete ptr; // Calls ~Derived(), then ~Base() cleanly!
    return 0;
}
```

---

## Exercises

### Exercise 1: Missing Virtual Destructor
What happens if `delete ptr;` is called on `Base* ptr = new Derived();` when `Base` does NOT have a virtual destructor?

<details>
<summary><b>Solution & Explanation</b></summary>

The compiler statically binds the deletion to `~Base()`. `~Derived()` is never called, leaking all dynamic memory and resources owned exclusively by `Derived`, causing undefined behavior.
</details>

---

### Exercise 2: Golden Rule of Virtual Destructors
State the golden rule regarding when a class should have a virtual destructor.

<details>
<summary><b>Solution & Explanation</b></summary>

Whenever a class is intended to be used as a base class (i.e. has at least one virtual function), its destructor should be declared `public virtual` (or `protected non-virtual`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (4/12 Lessons in Chapter 25: Virtual Functions)
[█████████████████░░░] 87.4% Complete (306/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.4 — Virtual destructors, virtual assignment, and overriding virtualization**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **44 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.5 — Early binding and late binding](25_5_early_binding_and_late_binding.md)
