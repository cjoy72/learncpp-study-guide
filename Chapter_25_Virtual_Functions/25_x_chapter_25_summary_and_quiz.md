# 25.x — Chapter 25 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.x — Chapter 25 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 12 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **89.7%** (Lesson 314 of 350 | **36** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.11 — Printing inherited classes using operator<<](25_11_printing_inherited_classes_using_operator_left_shift.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.1 — Template classes](../Chapter_26_Templates_and_Classes/26_1_template_classes.md)

---

Source: [LearnCPP 25.x](https://www.learncpp.com/cpp-tutorial/chapter-25-summary-and-quiz/)

---

## Chapter Summary

- **Dynamic Polymorphism**: Base pointers and references resolve virtual calls to the most-derived override at runtime via the vtable.
- **`override` and `final`**: `override` ensures an inherited virtual function is correctly matched; `final` terminates inheritance/overriding.
- **Virtual Destructors**: Essential on any class serving as a polymorphic base to avoid memory leaks.
- **Abstract Classes & Interfaces**: Classes with pure virtual functions (`= 0`) cannot be instantiated; define pure contracts.
- **Avoid Object Slicing**: Always pass polymorphic objects by pointer or reference.

---

## Comprehensive Chapter Quiz

### Question 1: Finding Virtual Defects (Official LearnCPP Quiz)
What defect prevents each snippet from printing `"Derived"`?

**Snippet A:**
```cpp
class Base { public: const char* getName() const { return "Base"; } };
class Derived : public Base { public: const char* getName() const { return "Derived"; } };
Derived d{ 5 }; Base& b{ d }; std::cout << b.getName();
```

**Snippet B:**
```cpp
class Base { public: virtual const char* getName() { return "Base"; } };
class Derived : public Base { public: virtual const char* getName() const { return "Derived"; } };
Derived d{ 5 }; Base& b{ d }; std::cout << b.getName();
```

**Snippet C:**
```cpp
Derived d{ 5 }; Base b{ d }; std::cout << b.getName();
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet A**: `Base::getName()` is not declared `virtual`. Without `virtual`, early binding calls `Base::getName()`.
- **Snippet B**: `Base::getName()` is non-const, but `Derived::getName()` is `const`. Because parameter/const qualifications differ, `Derived` does not override `Base`!
- **Snippet C**: `Base b{ d };` passes by value, causing **object slicing**. `b` is purely a sliced `Base` copy.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (12/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 89.7% Complete (314/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.x — Chapter 25 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **36 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [26.1 — Template classes](../Chapter_26_Templates_and_Classes/26_1_template_classes.md)
