# 13.x — Chapter 13 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.x — Chapter 13 summary and quiz
> - **Chapter Progress:** `[███████████████████░]` **94.1%** (Lesson 16 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **52.6%** (Lesson 184 of 350 | **166** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.15 — Alias templates](13_15_alias_templates.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.y — Using a language reference](13_y_using_a_language_reference.md)

---

Source: [LearnCPP 13.x](https://www.learncpp.com/cpp-tutorial/chapter-13-summary-and-quiz/)

---

## Chapter Summary

- **Program-Defined Types**: `enum`, `struct`, `class`. Types act as blueprints; memory is only allocated on object instantiation.
- **Enumerations**:
  - Unscoped (`enum`): Injects enumerators into enclosing scope, implicitly converts to `int`.
  - Scoped (`enum class`): Scoped to the enum name, strongly typed, no implicit conversions.
- **I/O Operator Overloading**: Overload `std::ostream& operator<<(std::ostream&, Type)` for custom output.
- **Structs**: Bundle multiple members of varying types. Initialized via aggregate initialization `{}` or C++20 designated initializers (`.member = val`).
- **Templates**: `template <typename T> struct ClassTemplate` generates types on demand; CTAD automatically deduces types from initializers.

---

## Comprehensive Chapter Quiz

### Question 1: Monster Game RPG Struct (Official LearnCPP Quiz)
Declare a struct `Monster` with:
- An enum `Type`: `ogre`, `dragon`, `orc`, `giant_spider`, `slime`.
- A `name` (`std::string`).
- A `health` (`int`).

Write `getMonsterTypeString()` to return its type name, and `printMonster(const Monster&)` to print its stats. Instantiate an ogre ("Torg", 145 hp) and a slime ("Blurp", 23 hp) and print them.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

struct Monster
{
    enum Type
    {
        ogre,
        dragon,
        orc,
        giant_spider,
        slime,
    };

    Type type{};
    std::string name{};
    int health{};
};

constexpr std::string_view getMonsterTypeString(Monster::Type type)
{
    switch (type)
    {
    case Monster::ogre:         return "Ogre";
    case Monster::dragon:       return "Dragon";
    case Monster::orc:          return "Orc";
    case Monster::giant_spider: return "Giant Spider";
    case Monster::slime:        return "Slime";
    default:                    return "Unknown";
    }
}

void printMonster(const Monster& monster)
{
    std::cout << "This " << getMonsterTypeString(monster.type)
              << " is named " << monster.name
              << " and has " << monster.health << " health.
";
}

int main()
{
    Monster ogre{ Monster::ogre, "Torg", 145 };
    Monster slime{ Monster::slime, "Blurp", 23 };

    printMonster(ogre);
    printMonster(slime);

    return 0;
}
```
</details>

---

### Question 2: Pass By Value vs. Const Reference (Official LearnCPP Quiz)
Specify whether objects of each of the following types should be passed by value, const address, or const reference:
1. `char`
2. `std::string`
3. `unsigned long`
4. `Monster` (from Question 1)

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`char`**: Pass by **value** (fundamental type, 1 byte, very cheap to copy).
2. **`std::string`**: Pass by **const reference** (`const std::string&`) (copying may allocate dynamic heap memory).
3. **`unsigned long`**: Pass by **value** (fundamental integer type, 4-8 bytes, fits in a register).
4. **`Monster`**: Pass by **const reference** (`const Monster&`) (struct containing `std::string`, expensive to copy).
</details>

---

### Question 3: Generic Triad Template with CTAD (Official LearnCPP Quiz)
Create a class template named `Triad` with 3 members of the same template type. Create a function template `print` that prints a `Triad`. Demonstrate CTAD:
```cpp
int main()
{
    Triad t1{ 1, 2, 3 };
    print(t1);

    Triad t2{ 1.2, 3.4, 5.6 };
    print(t2);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

template <typename T>
struct Triad
{
    T first{};
    T second{};
    T third{};
};

// C++17 deduction guide:
template <typename T>
Triad(T, T, T) -> Triad<T>;

template <typename T>
void print(const Triad<T>& t)
{
    std::cout << '[' << t.first << ", " << t.second << ", " << t.third << ']';
}

int main()
{
    Triad t1{ 1, 2, 3 };
    print(t1);

    Triad t2{ 1.2, 3.4, 5.6 };
    print(t2);

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 94.1% Complete (16/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[███████████░░░░░░░░░] 52.6% Complete (184/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.x — Chapter 13 summary and quiz**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **166 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.y — Using a language reference](13_y_using_a_language_reference.md)
