# 15.x — Chapter 15 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.x — Chapter 15 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 11 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **61.1%** (Lesson 214 of 350 | **136** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.10 — Ref-qualifiers](15_10_ref_qualifiers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.1 — Introduction to containers and arrays](../Chapter_16_Dynamic_Arrays_std_vector/16_1_introduction_to_containers_and_arrays.md)

---

Source: [LearnCPP 15.x](https://www.learncpp.com/cpp-tutorial/chapter-15-summary-and-quiz/)

---

## Chapter Summary

- **The `this` Pointer**: Hidden pointer to the invoking object. Allows member disambiguation and chaining by returning `*this`.
- **Classes and Headers**: Place declarations in `.h` and non-inline member definitions in `.cpp`.
- **Nested Types**: Clean scoping and access control for enums, structs, and aliases used by a class.
- **Destructors (`~Class()`)**: Automatically called when object lifetime ends to release resources (RAII).
- **Static Members**: Shared by all objects. Initialized via `inline static` (C++17). Static member functions have no `this` pointer.
- **Friends**: Grant non-member functions or other classes access to private members. Friendship is non-symmetric, non-transitive, and non-inherited.
- **Ref-qualifiers**: Overload member functions based on whether the invoking object is an lvalue (`&`) or rvalue (`&&`).

---

## Comprehensive Chapter Quiz

### Question 1: Monster Generator Class with Nested Enum (Official LearnCPP Quiz)
Implement a `Monster` class with:
- Nested unscoped enum `Type`: `dragon`, `goblin`, `ogre`, `orc`, `skeleton`, `troll`, `vampire`, `zombie`, `maxMonsterTypes`.
- Member variables: `Type m_type`, `std::string m_name`, `std::string m_roar`, `int m_hitPoints`.
- Constructor initializing all members.
- `getTypeString()` returning string name of type.
- `print()` printing stats (or `"<name> the <type> is dead."` if `m_hitPoints <= 0`).
- A `MonsterGenerator` namespace with a `generate()` function.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

class Monster
{
public:
    enum Type
    {
        dragon,
        goblin,
        ogre,
        orc,
        skeleton,
        troll,
        vampire,
        zombie,
        maxMonsterTypes,
    };

private:
    Type m_type{};
    std::string m_name{ "???" };
    std::string m_roar{ "???" };
    int m_hitPoints{};

public:
    Monster(Type type, std::string_view name, std::string_view roar, int hitPoints)
        : m_type{ type }, m_name{ name }, m_roar{ roar }, m_hitPoints{ hitPoints }
    {
    }

    constexpr std::string_view getTypeString() const
    {
        switch (m_type)
        {
        case dragon:   return "dragon";
        case goblin:   return "goblin";
        case ogre:     return "ogre";
        case orc:      return "orc";
        case skeleton: return "skeleton";
        case troll:    return "troll";
        case vampire:  return "vampire";
        case zombie:   return "zombie";
        default:       return "???";
        }
    }

    void print() const
    {
        std::cout << m_name << " the " << getTypeString();
        if (m_hitPoints <= 0)
            std::cout << " is dead.
";
        else
            std::cout << " has " << m_hitPoints << " hit points and says " << m_roar << ".
";
    }
};

namespace MonsterGenerator
{
    Monster generate()
    {
        return Monster{ Monster::skeleton, "Bones", "*rattle*", 4 };
    }
}

int main()
{
    Monster skeleton{ Monster::skeleton, "Bones", "*rattle*", 4 };
    skeleton.print();

    Monster vampire{ Monster::vampire, "Nibblez", "*hiss*", 0 };
    vampire.print();

    Monster randomMonster{ MonsterGenerator::generate() };
    randomMonster.print();

    return 0;
}
```
</details>

---

### Question 2: Static Member Method Invocation
Explain why the following code compiles and works without instantiating any `MathUtility` object:
```cpp
class MathUtility
{
public:
    static double square(double x) { return x * x; }
};

int main()
{
    std::cout << MathUtility::square(4.0) << '
';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

Static member functions are scoped to the class but do not belong to an object instance and require no `this` pointer. They can be invoked directly through the class type via the scope resolution operator `::`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (11/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 61.1% Complete (214/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.x — Chapter 15 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **136 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [16.1 — Introduction to containers and arrays](../Chapter_16_Dynamic_Arrays_std_vector/16_1_introduction_to_containers_and_arrays.md)
