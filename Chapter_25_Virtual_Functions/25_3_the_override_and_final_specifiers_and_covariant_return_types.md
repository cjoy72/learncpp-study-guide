# 25.3 — The override and final specifiers, and covariant return types

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.3 — The override and final specifiers, and covariant return types
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 3 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[█████████████████░░░]` **87.1%** (Lesson 305 of 350 | **45** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.2 — Virtual functions and polymorphism](25_2_virtual_functions_and_polymorphism.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.4 — Virtual destructors, virtual assignment, and overriding virtualization](25_4_virtual_destructors_virtual_assignment_and_overriding_virtualization.md)

---

Source: [LearnCPP 25.3](https://www.learncpp.com/cpp-tutorial/the-override-and-final-specifiers-and-covariant-return-types/)

---

## Key Points

- **The `override` Specifier (C++11)**:
  - Placed at the end of a member function declaration in a derived class.
  - Asks the compiler to **verify that this function actually overrides an inherited virtual function**.
  - Catches typos in function names, mismatched parameter types, or accidental missing `const` qualifiers at compile time!
  - **Best Practice**: Always add `override` to every overriding virtual function.
- **The `final` Specifier (C++11)**:
  - On a virtual function: Prevents further derived classes from overriding that function.
  - On a class (`class Base final { ... }`): Prohibits any class from inheriting from it.
- **Covariant Return Types**:
  - An overriding virtual function can return a pointer or reference to a **derived type** if the base virtual function returns a pointer or reference to the base type.

---

## Code Examples

### Example 1: `override` Preventing Bugs
```cpp
class Base
{
public:
    virtual void doSomething(int x) const {}
};

class Derived : public Base
{
public:
    // If we write: void doSomething(short x) override
    // The compiler will halt with an error: parameter mismatch!
    void doSomething(int x) const override {} // OK!
};
```

---

## Exercises

### Exercise 1: Why Always Use `override`?
Give an example of a subtle bug that the `override` specifier prevents.

<details>
<summary><b>Solution & Explanation</b></summary>

If the base function is `virtual void print() const`, and the derived class declares `void print()`, the missing `const` means the derived function has a different signature and does *not* override the base function. Without `override`, the compiler silently treats it as a new distinct function. With `override`, the compiler generates an error.
</details>

---

### Exercise 2: `final` Class Attempt
What happens if you declare `class Base final {};` and later write `class Derived : public Base {};`?

<details>
<summary><b>Solution & Explanation</b></summary>

The compiler issues an error: a class declared `final` cannot be used as a base class.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (3/12 Lessons in Chapter 25: Virtual Functions)
[█████████████████░░░] 87.1% Complete (305/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.3 — The override and final specifiers, and covariant return types**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **45 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.4 — Virtual destructors, virtual assignment, and overriding virtualization](25_4_virtual_destructors_virtual_assignment_and_overriding_virtualization.md)
