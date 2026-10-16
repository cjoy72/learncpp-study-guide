# 24.1 — Introduction to inheritance

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.1 — Introduction to inheritance
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.0%** (Lesson 1 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **83.7%** (Lesson 293 of 350 | **57** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.x — Chapter 23 summary and quiz](../Chapter_23_Object_Relationships/23_x_chapter_23_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.2 — Basic inheritance in C++](24_2_basic_inheritance_in_cpp.md)

---

Source: [LearnCPP 24.1](https://www.learncpp.com/cpp-tutorial/introduction-to-inheritance/)

---

## Key Points

- **What is Inheritance?**:
  - A mechanism where a new class (derived/child class) inherits the properties and behaviors (data members and member functions) of an existing class (base/parent class).
- **The "Is-A" Relationship**:
  - Inheritance models an "is-a" relationship: An `Apple` is-a `Fruit`, a `Dog` is-a `Mammal`, a `Manager` is-an `Employee`.
- **Benefits**:
  - Eliminates code duplication by placing common properties in a shared base class.
  - Allows code reuse and polymorphic behavior.

---

## Exercises

### Exercise 1: Identify "Is-A" vs "Has-A"
Which of the following represents an "is-a" (inheritance) relationship?
1. A House and a Door
2. A Square and a Shape
3. A Player and an Inventory

<details>
<summary><b>Solution & Explanation</b></summary>

**2. A Square and a Shape**. A Square is-a Shape.
Options 1 and 3 are "has-a" relationships (Composition/Aggregation: a House has a Door, a Player has an Inventory).
</details>

---

### Exercise 2: Base vs Derived
In the relationship `class Dog : public Animal`, which is the base class and which is the derived class?

<details>
<summary><b>Solution & Explanation</b></summary>

`Animal` is the base (parent) class, and `Dog` is the derived (child) class.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 10.0% Complete (1/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 83.7% Complete (293/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.1 — Introduction to inheritance**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **57 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.2 — Basic inheritance in C++](24_2_basic_inheritance_in_cpp.md)
