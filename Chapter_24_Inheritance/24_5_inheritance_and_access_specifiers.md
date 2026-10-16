# 24.5 — Inheritance and access specifiers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.5 — Inheritance and access specifiers
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 5 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **84.9%** (Lesson 297 of 350 | **53** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.4 — Constructors and initialization of derived classes](24_4_constructors_and_initialization_of_derived_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.6 — Adding new functionality to a derived class](24_6_adding_new_functionality_to_a_derived_class.md)

---

Source: [LearnCPP 24.5](https://www.learncpp.com/cpp-tutorial/inheritance-and-access-specifiers/)

---

## Key Points

- **The `protected` Access Specifier**:
  - `public`: Accessible by everyone.
  - `private`: Accessible only by member functions and friends of *this* class.
  - `protected`: Accessible by member functions and friends of *this* class **and any derived classes**!
- **Inheritance Types**:
  - `public inheritance` (most common): Public base members remain public; protected base members remain protected.
  - `protected inheritance`: Public and protected base members become protected in derived class.
  - `private inheritance`: All base members become private in derived class.

---

## Exercises

### Exercise 1: Access Permissions
Can an external function `main()` access a `protected` member variable of an object? Can a derived class member function access it?

<details>
<summary><b>Solution & Explanation</b></summary>

- `main()`: **No**, protected members are private to external callers.
- Derived class: **Yes**, derived classes have access to protected members of their base class.
</details>

---

### Exercise 2: Why Keep Member Variables Private Instead of Protected?
Why do C++ guidelines recommend keeping data members `private` and providing `protected` getters rather than making data members `protected` directly?

<details>
<summary><b>Solution & Explanation</b></summary>

Making variables `protected` breaks encapsulation: any derived class anywhere can directly mutate or rely on internal implementation details, preventing you from safely changing base member representations in the future without breaking derived code.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (5/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 84.9% Complete (297/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.5 — Inheritance and access specifiers**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **53 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.6 — Adding new functionality to a derived class](24_6_adding_new_functionality_to_a_derived_class.md)
