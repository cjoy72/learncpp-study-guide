# 14.1 — Introduction to object-oriented programming

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.1 — Introduction to object-oriented programming
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **5.6%** (Lesson 1 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **53.1%** (Lesson 186 of 350 | **164** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.y — Using a language reference](../Chapter_13_Compound_Types_Enums_and_Structs/13_y_using_a_language_reference.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.2 — Introduction to classes](14_2_introduction_to_classes.md)

---

## Key Points
- **Procedural programming** separates data (objects/variables) from behaviors (functions/procedures), e.g., `eat(you, apple);`. Adding new data variants often requires updating multiple functions across the codebase.
- **Object-oriented programming (OOP)** bundles properties (data) and behaviors (functions) together into program-defined types, e.g., `you.eat(apple);`.
- **Benefits of OOP**: Better modularity, easier maintenance, higher code reusability, and reduced risk of breaking existing code when extending types.
- **Core OOP concepts**: Inheritance, encapsulation, abstraction, and polymorphism.
- **Terminology**: In traditional C++, an "object" is a piece of memory storing a value. In OOP, a **class object** is an instance of a class type combining data and behaviors.

## Code Examples

### Example 1: Procedural vs. OOP-like Style
```cpp
#include <iostream>
#include <string_view>

// Procedural style: data and functions are separate
enum AnimalType { cat, dog, chicken };

constexpr std::string_view animalName(AnimalType type)
{
    switch (type)
    {
    case cat:     return "cat";
    case dog:     return "dog";
    case chicken: return "chicken";
    default:      return "";
    }
}

constexpr int numLegs(AnimalType type)
{
    switch (type)
    {
    case cat:     return 4;
    case dog:     return 4;
    case chicken: return 2;
    default:      return 0;
    }
}

// OOP-like style: each type bundles its own properties
struct Cat
{
    std::string_view name{ "cat" };
    int numLegs{ 4 };
};

int main()
{
    constexpr AnimalType procAnimal{ cat };
    std::cout << "A " << animalName(procAnimal) << " has " << numLegs(procAnimal) << " legs\n";

    constexpr Cat oopAnimal{};
    std::cout << "a " << oopAnimal.name << " has " << oopAnimal.numLegs << " legs\n";

    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Update the animal procedural example above and instantiate a `snake` (0 legs) instead of a `cat`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

enum AnimalType
{
    cat,
    dog,
    chicken,
    snake,
};

constexpr std::string_view animalName(AnimalType type)
{
    switch (type)
    {
    case cat: return "cat";
    case dog: return "dog";
    case chicken: return "chicken";
    case snake: return "snake";
    default:  return "";
    }
}

constexpr int numLegs(AnimalType type)
{
    switch (type)
    {
    case cat: return 4;
    case dog: return 4;
    case chicken: return 2;
    case snake: return 0;
    default:  return 0;
    }
}

int main()
{
    constexpr AnimalType animal{ snake };
    std::cout << "A " << animalName(animal) << " has " << numLegs(animal) << " legs\n";

    return 0;
}
```
**Explanation:** In procedural code, adding `snake` requires modifying `AnimalType`, `animalName()`, and `numLegs()`.
</details>

### Exercise 2 (Official LearnCPP Quiz #2)
Update the animal OOP-like example and instantiate a `Snake` instead of a `Cat`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

struct Cat
{
    std::string_view name{ "cat" };
    int numLegs{ 4 };
};

struct Dog
{
    std::string_view name{ "dog" };
    int numLegs{ 4 };
};

struct Chicken
{
    std::string_view name{ "chicken" };
    int numLegs{ 2 };
};

struct Snake
{
    std::string_view name{ "snake" };
    int numLegs{ 0 };
};

int main()
{
    constexpr Snake animal{};
    std::cout << "a " << animal.name << " has " << animal.numLegs << " legs\n";

    return 0;
}
```
**Explanation:** With an OOP mindset, adding `Snake` only requires defining a new `Snake` struct without touching existing types or functions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 5.6% Complete (1/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 53.1% Complete (186/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.1 — Introduction to object-oriented programming**.
- **Remaining in this chapter:** **17 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **164 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.2 — Introduction to classes](14_2_introduction_to_classes.md)
