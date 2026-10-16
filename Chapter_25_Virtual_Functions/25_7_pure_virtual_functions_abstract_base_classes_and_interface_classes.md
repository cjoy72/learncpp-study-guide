# 25.7 — Pure virtual functions, abstract base classes, and interface classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 25.7 — Pure virtual functions, abstract base classes, and interface classes
> - **Chapter Progress:** `[████████████░░░░░░░░]` **58.3%** (Lesson 7 of 12 in *Chapter 25: Virtual Functions*)
> - **Overall Course Progress:** `[██████████████████░░]` **88.3%** (Lesson 309 of 350 | **41** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.6 — The virtual table](25_6_the_virtual_table.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 25: Virtual Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [25.8 — Virtual base classes](25_8_virtual_base_classes.md)

---

Source: [LearnCPP 25.7](https://www.learncpp.com/cpp-tutorial/pure-virtual-functions-abstract-base-classes-and-interface-classes/)

---

## Key Points

- **Pure Virtual Function**:
  - A virtual function that has no default implementation and ends with `= 0`:
    - `virtual void draw() = 0;`
  - Forces any non-abstract derived class to provide an override!
- **Abstract Base Class**:
  - Any class containing at least **one pure virtual function**.
  - **Cannot be instantiated** directly (`Shape s;` is a compile error!).
  - Can only be used as a base class pointer or reference (`Shape* s = new Circle();`).
- **Interface Class**:
  - An abstract base class that has **no member variables** and whose member functions are **all pure virtual** (except a virtual destructor).
  - Defines a pure behavioral contract. Conventionally prefixed with `I` (e.g. `ISerializable`).

---

## Code Examples

### Example 1: Abstract Base Class and Pure Virtual Function
```cpp
#include <iostream>

class Shape // Abstract Base Class
{
public:
    virtual ~Shape() = default;
    virtual double getArea() const = 0; // Pure virtual function
};

class Circle : public Shape
{
private:
    double m_radius{};

public:
    Circle(double radius) : m_radius{ radius } {}
    double getArea() const override { return 3.14159 * m_radius * m_radius; }
};

int main()
{
    // Shape s; // ERROR: Cannot instantiate abstract class!
    Circle c{ 5.0 };
    Shape& ref{ c };
    std::cout << "Area: " << ref.getArea() << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Instantiating Abstract Class
Why does the compiler prevent instantiating an abstract base class?

<details>
<summary><b>Solution & Explanation</b></summary>

Because pure virtual functions have no defined body. Allowing instantiation could result in calling a function with no executable code, causing a crash.
</details>

---

### Exercise 2: Pure Virtual Function Definition
Can a pure virtual function have a definition body in C++?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** A pure virtual function can be provided a definition outside the class body (`void Shape::draw() { ... }`). Derived classes are still required to provide an override, but they can explicitly invoke `Shape::draw()` as default fallback behavior.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 58.3% Complete (7/12 Lessons in Chapter 25: Virtual Functions)
[██████████████████░░] 88.3% Complete (309/350 Total Lessons in Course)
```

- **What you just studied:** You completed **25.7 — Pure virtual functions, abstract base classes, and interface classes**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 25: Virtual Functions*.
- **Remaining in entire course:** **41 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [25.8 — Virtual base classes](25_8_virtual_base_classes.md)
