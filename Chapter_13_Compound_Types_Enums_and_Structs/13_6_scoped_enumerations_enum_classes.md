# 13.6 — Scoped enumerations (enum classes)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.6 — Scoped enumerations (enum classes)
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **35.3%** (Lesson 6 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **49.7%** (Lesson 174 of 350 | **176** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.5 — Introduction to overloading the I/O operators](13_5_introduction_to_overloading_the_io_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.7 — Introduction to structs, members, and member selection](13_7_introduction_to_structs_members_and_member_selection.md)

---

Source: [LearnCPP 13.6](https://www.learncpp.com/cpp-tutorial/scoped-enumerations-enum-classes/)

---

## Key Points

- **Scoped Enumerations (`enum class`)**:
  - Syntax: `enum class Color { red, green, blue };`
  - Strongly scoped: Enumerators are **only accessible inside the enum's scope** using the scope resolution operator (`Color::red`).
  - Strongly typed: **No implicit conversion to integers**! `int x = Color::red;` is a compile-time error.
- **Why `enum class` is Preferred**:
  - Completely solves scope pollution and naming collisions.
  - Eliminates accidental mathematical comparisons between different enum types.
- **Conversion**:
  - To convert an `enum class` enumerator to an integer, explicit `static_cast<int>(Color::red)` is required (or `std::to_underlying` in C++23).
- **Best Practice**:
  - **Favor scoped enumerations (`enum class`)** over unscoped enumerations (`enum`).

---

## Code Examples

### Example 1: `enum class` Safety
```cpp
#include <iostream>

enum class Color
{
    red,
    blue,
};

enum class Fruit
{
    banana,
    apple,
};

int main()
{
    Color c{ Color::red };
    Fruit f{ Fruit::banana };

    // if (c == f) // COMPILE ERROR! Cannot compare Color and Fruit!
    // int x = c;  // COMPILE ERROR! No implicit conversion to int!

    // Explicit cast works if needed:
    std::cout << static_cast<int>(c) << '
'; // 0

    return 0;
}
```

---

## Exercises

### Exercise 1: Enum Class and Switch (Official LearnCPP Quiz)
Define an `enum class Animal` containing `pig`, `chicken`, `goat`, `cat`, `dog`, `duck`. Write a function `getAnimalName(Animal animal)` that returns the animal's name as a `std::string_view` via `switch`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

enum class Animal
{
    pig,
    chicken,
    goat,
    cat,
    dog,
    duck,
};

constexpr std::string_view getAnimalName(Animal animal)
{
    switch (animal)
    {
    case Animal::pig:     return "pig";
    case Animal::chicken: return "chicken";
    case Animal::goat:    return "goat";
    case Animal::cat:     return "cat";
    case Animal::dog:     return "dog";
    case Animal::duck:    return "duck";
    default:              return "unknown";
    }
}
```
</details>

---

### Exercise 2: Why Unscoped Enums Are Risky
Why is comparing `Color::red == Fruit::apple` a major risk when using traditional unscoped `enum`?

<details>
<summary><b>Solution & Explanation</b></summary>

Unscoped enumerations implicitly convert to integers. If `red` has integer value `0` and `apple` has integer value `0`, `red == apple` silently evaluates to `true`, creating subtle logical bugs comparing unrelated concepts. `enum class` prevents this by refusing implicit conversions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 35.3% Complete (6/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 49.7% Complete (174/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.6 — Scoped enumerations (enum classes)**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **176 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.7 — Introduction to structs, members, and member selection](13_7_introduction_to_structs_members_and_member_selection.md)
