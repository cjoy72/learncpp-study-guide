# 24.4 — Constructors and initialization of derived classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 24.4 — Constructors and initialization of derived classes
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 4 of 10 in *Chapter 24: Inheritance*)
> - **Overall Course Progress:** `[█████████████████░░░]` **84.6%** (Lesson 296 of 350 | **54** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [24.3 — Order of construction of derived classes](24_3_order_of_construction_of_derived_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 24: Inheritance](README.md) &nbsp;|&nbsp; ➡️ **Next:** [24.5 — Inheritance and access specifiers](24_5_inheritance_and_access_specifiers.md)

---

Source: [LearnCPP 24.4](https://www.learncpp.com/cpp-tutorial/constructors-and-initialization-of-derived-classes/)

---

## Key Points

- **Calling Base Constructors**:
  - A derived class constructor **must delegate initialization of base members to the base class constructor** via its member initializer list!
  - `Derived(int a, double b) : Base{ a }, m_b{ b } { }`
- **Private Base Members**:
  - A derived class **cannot directly initialize or access private members of its base class**.
  - It must pass the initialization arguments up to the base class constructor.

---

## Code Examples

### Example 1: Delegating to Base Constructor
```cpp
#include <iostream>
#include <string>

class Base
{
private:
    int m_id{};

public:
    Base(int id) : m_id{ id } {}
    int getId() const { return m_id; }
};

class Derived : public Base
{
private:
    double m_cost{};

public:
    Derived(int id, double cost)
        : Base{ id } // Call Base constructor to initialize m_id
        , m_cost{ cost }
    {
    }

    double getCost() const { return m_cost; }
};

int main()
{
    Derived d{ 42, 19.99 };
    std::cout << "ID: " << d.getId() << ", Cost: $" << d.getCost() << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Fruit Hierarchy (Official LearnCPP Quiz)
Write an `Apple` class and `Banana` class derived from `Fruit` (`m_name`, `m_color`). Default an apple to color `"red"` and banana to name `"banana"` and color `"yellow"`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

class Fruit
{
private:
    std::string m_name{};
    std::string m_color{};

public:
    Fruit(std::string_view name, std::string_view color)
        : m_name{ name }, m_color{ color } {}

    const std::string& getName() const { return m_name; }
    const std::string& getColor() const { return m_color; }
};

class Apple : public Fruit
{
public:
    Apple(std::string_view color = "red") : Fruit{ "apple", color } {}
};

class Banana : public Fruit
{
public:
    Banana() : Fruit{ "banana", "yellow" } {}
};
```
</details>

---

### Exercise 2: Common Initialization Error
Why will `Derived(int id) { m_id = id; }` fail to compile if `m_id` is private in `Base`?

<details>
<summary><b>Solution & Explanation</b></summary>

Private members of a base class are inaccessible from derived classes. Additionally, the base constructor runs *before* the derived constructor body; without `: Base{ id }`, the compiler attempts to call the default `Base()` constructor, which may not exist.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (4/10 Lessons in Chapter 24: Inheritance)
[█████████████████░░░] 84.6% Complete (296/350 Total Lessons in Course)
```

- **What you just studied:** You completed **24.4 — Constructors and initialization of derived classes**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 24: Inheritance*.
- **Remaining in entire course:** **54 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [24.5 — Inheritance and access specifiers](24_5_inheritance_and_access_specifiers.md)
