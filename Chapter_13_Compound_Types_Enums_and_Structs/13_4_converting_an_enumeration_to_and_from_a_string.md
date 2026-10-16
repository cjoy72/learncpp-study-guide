# 13.4 — Converting an enumeration to and from a string

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.4 — Converting an enumeration to and from a string
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **23.5%** (Lesson 4 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **49.1%** (Lesson 172 of 350 | **178** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.3 — Unscoped enumerator integral conversions](13_3_unscoped_enumerator_integral_conversions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.5 — Introduction to overloading the I/O operators](13_5_introduction_to_overloading_the_io_operators.md)

---

Source: [LearnCPP 13.4](https://www.learncpp.com/cpp-tutorial/converting-an-enumeration-to-and-from-a-string/)

---

## Key Points

- **The Problem**:
  - Outputting an unscoped enum via `std::cout << color;` prints its underlying integer (e.g., `1`), not its symbolic name (`"red"`).
  - C++ does not support built-in reflection for enums to string yet.
- **Enum to String Conversion**:
  - Best implemented using a `constexpr` function that takes the enum and returns a `std::string_view` using a `switch` statement.
  - Return `"???"` or `"Unknown"` in the `default` case.
- **String to Enum Conversion**:
  - Use an `if-else` chain comparing `std::string_view` to string literals and return `std::optional<EnumType>`.

---

## Code Examples

### Example 1: `constexpr` Enum to String Function
```cpp
#include <iostream>
#include <string_view>

enum Color
{
    black,
    red,
    blue,
};

constexpr std::string_view getColorName(Color color)
{
    switch (color)
    {
    case black: return "black";
    case red:   return "red";
    case blue:  return "blue";
    default:    return "unknown";
    }
}

int main()
{
    Color c{ red };
    std::cout << "Selected color: " << getColorName(c) << '
'; // Prints "red"
    return 0;
}
```

---

## Exercises

### Exercise 1: Pet Name Switch
Write a `constexpr std::string_view getPetName(Pet pet)` function for `enum Pet { dog, cat, bird };`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <string_view>

enum Pet
{
    dog,
    cat,
    bird,
};

constexpr std::string_view getPetName(Pet pet)
{
    switch (pet)
    {
    case dog:  return "dog";
    case cat:  return "cat";
    case bird: return "bird";
    default:   return "unknown";
    }
}
```
</details>

---

### Exercise 2: Why Return `std::string_view`?
Why should enum-to-string functions return `std::string_view` instead of `std::string`?

<details>
<summary><b>Solution & Explanation</b></summary>

String literals (like `"cat"`) have static storage duration and exist for the life of the entire program. Returning `std::string_view` creates a cheap, non-allocating view of the literal without needing any dynamic heap allocation or memory copying that `std::string` would incur.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 23.5% Complete (4/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 49.1% Complete (172/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.4 — Converting an enumeration to and from a string**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **178 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.5 — Introduction to overloading the I/O operators](13_5_introduction_to_overloading_the_io_operators.md)
