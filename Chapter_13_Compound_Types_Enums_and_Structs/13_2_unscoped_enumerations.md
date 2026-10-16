# 13.2 — Unscoped enumerations

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.2 — Unscoped enumerations
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.8%** (Lesson 2 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **48.6%** (Lesson 170 of 350 | **180** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.1 — Introduction to program-defined (user-defined) types](13_1_introduction_to_program_defined_user_defined_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.3 — Unscoped enumerator integral conversions](13_3_unscoped_enumerator_integral_conversions.md)

---

Source: [LearnCPP 13.2](https://www.learncpp.com/cpp-tutorial/unscoped-enumerations/)

---

## Key Points

- **Unscoped Enumeration (`enum`)**:
  - Distinct compound type whose value is restricted to a set of named symbolic constants called **enumerators**.
  - Syntax: `enum Color { red, green, blue };`
- **Scope Pollution**:
  - Enumerators of an unscoped enumeration are placed into the **same scope** as the enumeration definition itself!
  - If `enum Color { red, green, blue };` is defined in global scope, `red` is directly in the global scope.
  - Two different enums in the same scope cannot have enumerators with the same name.
- **Best Practice**:
  - Put unscoped enumerations inside a **namespace** (e.g., `namespace Color { enum Type { red, green, blue }; }`) or class to prevent namespace pollution and naming collisions.

---

## Code Examples

### Example 1: Unscoped Enum Inside a Namespace
```cpp
#include <iostream>

namespace Monster
{
    enum Type
    {
        orc,
        goblin,
        troll,
        ogre,
        skeleton,
    };
}

int main()
{
    Monster::Type monster{ Monster::troll };

    if (monster == Monster::troll)
        std::cout << "You encountered a Troll!
";

    return 0;
}
```

---

## Exercises

### Exercise 1: Define an Unscoped Enum (Official LearnCPP Quiz)
Define an unscoped enumerated type named `MonsterType` inside a namespace `Monster` with values: `orc`, `goblin`, `troll`, `ogre`, `skeleton`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
namespace Monster
{
    enum MonsterType
    {
        orc,
        goblin,
        troll,
        ogre,
        skeleton,
    };
}
```

**Explanation**: Placing the enum inside namespace `Monster` prevents names like `skeleton` or `goblin` from colliding with other entities in the global scope.
</details>

---

### Exercise 2: Scope Collision Trap
Why will the following code fail to compile?
```cpp
enum Color { red, green, blue };
enum Feeling { happy, sad, blue };
```

<details>
<summary><b>Solution & Explanation</b></summary>

Both `Color` and `Feeling` are unscoped enumerations defined in the same scope. Both export an enumerator named `blue` into that enclosing scope, causing a compile-time redeclaration collision.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 11.8% Complete (2/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 48.6% Complete (170/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.2 — Unscoped enumerations**.
- **Remaining in this chapter:** **15 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **180 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.3 — Unscoped enumerator integral conversions](13_3_unscoped_enumerator_integral_conversions.md)
