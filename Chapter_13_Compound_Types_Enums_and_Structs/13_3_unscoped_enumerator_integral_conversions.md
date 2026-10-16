# 13.3 — Unscoped enumerator integral conversions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.3 — Unscoped enumerator integral conversions
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **17.6%** (Lesson 3 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **48.9%** (Lesson 171 of 350 | **179** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.2 — Unscoped enumerations](13_2_unscoped_enumerations.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.4 — Converting an enumeration to and from a string](13_4_converting_an_enumeration_to_and_from_a_string.md)

---

Source: [LearnCPP 13.3](https://www.learncpp.com/cpp-tutorial/unscoped-enumerator-integral-conversions/)

---

## Key Points

- **Implicit Conversion to Integer**:
  - Unscoped enumerators implicitly convert to an integer value.
  - By default, the first enumerator is assigned integer value `0`, the next `1`, and so on.
- **Explicit Assignment of Values**:
  - Enumerators can be assigned specific integer values: `enum State { off = 0, on = 1, error = -1 };`.
  - Unassigned enumerators automatically take the value of the previous enumerator + 1.
- **Integer to Enumeration Conversion**:
  - C++ does **NOT** implicitly convert integers to enumerations!
  - You must use `static_cast<EnumType>(integer_value)`.
  - As of C++17, if an enum has a specified underlying type, direct list initialization from an integer is allowed: `Color c{ 2 };`.

---

## Code Examples

### Example 1: Implicit vs. Explicit Casting
```cpp
#include <iostream>

enum Color
{
    black, // 0
    red,   // 1
    blue,  // 2
    green, // 3
};

int main()
{
    Color c{ blue };

    // Implicit conversion to int:
    int id = c; // OK: id = 2
    std::cout << "Color int value: " << id << '
';

    // Integer to enum requires static_cast:
    // Color c2 = 1; // COMPILE ERROR!
    Color c2{ static_cast<Color>(1) }; // OK: red

    return 0;
}
```

---

## Exercises

### Exercise 1: Enumerator Values (Official LearnCPP Quiz)
Given the following enum definition:
```cpp
enum Animal
{
    cat = 2,
    dog,
    horse = 5,
    cow,
};
```
What are the integer values of `dog` and `cow`?

<details>
<summary><b>Solution & Explanation</b></summary>

- `dog = 3` (previous enumerator `cat` is 2, so 2 + 1 = 3).
- `cow = 6` (previous enumerator `horse` is 5, so 5 + 1 = 6).
</details>

---

### Exercise 2: Integer to Enum
Given `enum Direction { north, south, east, west };`, write the code to convert an `int input = 2;` into a `Direction` variable.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
Direction dir{ static_cast<Direction>(input) };
```

**Explanation**: Integers do not implicitly convert to enumeration types, so explicit `static_cast` is required.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 17.6% Complete (3/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 48.9% Complete (171/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.3 — Unscoped enumerator integral conversions**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **179 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.4 — Converting an enumeration to and from a string](13_4_converting_an_enumeration_to_and_from_a_string.md)
