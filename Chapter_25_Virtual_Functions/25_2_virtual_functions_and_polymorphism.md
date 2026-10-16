# 25.2 — Virtual functions and polymorphism

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.2 — Virtual functions and polymorphism
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.7%** (Lesson 2 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[█████████████████░░░]` **86.9%** (Lesson 304 of 350 | **46** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.1 — Pointers and references to the base class of derived objects](25_1_pointers_and_references_to_the_base_class_of_derived_objects.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.3 — The override and final specifiers, and covariant return types](25_3_the_override_and_final_specifiers_and_covariant_return_types.md)

---

Source: [LearnCPP 25.2](https://www.learncpp.com/cpp-tutorial/virtual-functions/)

---

## Key Points

- **Virtual Functions**:
  - Declared with the `virtual` keyword in the base class.
  - When called through a base pointer/reference, the call resolves dynamically at runtime to the **most-derived override** of that function matching the actual object!
- **Polymorphism**:
  - "Many forms". Allows different derived classes to provide their own custom behavior for the same base interface.
- **Inherited Virtualness**:
  - If a function is marked `virtual` in the base class, it remains automatically `virtual` in all derived classes (even if the `virtual` keyword is omitted in derived classes).

---

## Code Examples

### Example 1: Dynamic Polymorphism with `virtual`
```cpp
#include <iostream>

class Animal
{
public:
    virtual const char* speak() const { return "???"; }
};

class Dog : public Animal
{
public:
    const char* speak() const override { return "Woof"; }
};

class Cat : public Animal
{
public:
    const char* speak() const override { return "Meow"; }
};

void report(const Animal& animal)
{
    // Resolves dynamically at runtime to actual object's speak()!
    std::cout << animal.speak() << '
';
}

int main()
{
    Dog dog;
    Cat cat;

    report(dog); // "Woof"
    report(cat); // "Meow"

    return 0;
}
```

---

## Exercises

### Exercise 1: Virtual Resolution
What does the program in Example 1 print if `virtual` is removed from `Animal::speak()`?

<details>
<summary><b>Solution & Explanation</b></summary>

Without `virtual`, `animal.speak()` binds statically at compile-time to the parameter type `Animal&`, printing `"???"` for both calls.
</details>

---

### Exercise 2: Lifetime of Virtual Status
If class A marks `virtual void f()`, class B overrides `void f()`, and class C inherits from B and overrides `void f()`, is C's version virtual?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** Once a function is declared `virtual` in a base class, it remains virtual throughout the entire downward inheritance hierarchy.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 16.7% Complete (2/12 Lessons in Chapter 25: Virtual Functions)
[█████████████████░░░] 86.9% Complete (304/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.2 — Virtual functions and polymorphism**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **46 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.3 — The override and final specifiers, and covariant return types](25_3_the_override_and_final_specifiers_and_covariant_return_types.md)
