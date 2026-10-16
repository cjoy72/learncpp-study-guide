# 13.5 — Introduction to overloading the I/O operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.5 — Introduction to overloading the I/O operators
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **29.4%** (Lesson 5 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **49.4%** (Lesson 173 of 350 | **177** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.4 — Converting an enumeration to and from a string](13_4_converting_an_enumeration_to_and_from_a_string.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.6 — Scoped enumerations (enum classes)](13_6_scoped_enumerations_enum_classes.md)

---

Source: [LearnCPP 13.5](https://www.learncpp.com/cpp-tutorial/introduction-to-overloading-the-io-operators/)

---

## Key Points

- **Operator Overloading**:
  - Allows custom types to work seamlessly with existing C++ operators (e.g., `<<`, `>>`, `+`, `==`).
- **Overloading `operator<<` for Output**:
  - Signature: `std::ostream& operator<<(std::ostream& out, EnumType value)`
  - Parameter 1: Reference to `std::ostream` (`out`).
  - Parameter 2: The value or const reference of the custom type.
  - Return: The same `std::ostream&` reference to allow operator chaining (`std::cout << a << b`).
- **Overloading `operator>>` for Input**:
  - Signature: `std::istream& operator>>(std::istream& in, EnumType& value)`
  - Takes input, parses it, updates `value`, or sets `in.setstate(std::ios_base::failbit)` on invalid input.

---

## Code Examples

### Example 1: Overloading `operator<<` for an Enum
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

// Teach std::cout how to print Color!
std::ostream& operator<<(std::ostream& out, Color color)
{
    out << getColorName(color);
    return out; // Return out so operator calls can be chained
}

int main()
{
    Color c{ red };
    std::cout << "Color: " << c << '
'; // Prints: "Color: red"
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Return `std::ostream&`?
Why must `operator<<` return `std::ostream&` rather than `void`?

<details>
<summary><b>Solution & Explanation</b></summary>

To support chaining. In `std::cout << color << '
';`, `(std::cout << color)` evaluates first and returns `std::cout`, which then becomes the left operand for `<< '
'`. If it returned `void`, chaining would cause a compilation error.
</details>

---

### Exercise 2: Implementing `operator<<`
Write the signature and body of `operator<<` for `enum Status { ok, warning, error };`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
std::ostream& operator<<(std::ostream& out, Status status)
{
    switch (status)
    {
    case ok:      out << "ok"; break;
    case warning: out << "warning"; break;
    case error:   out << "error"; break;
    default:      out << "unknown"; break;
    }
    return out;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 29.4% Complete (5/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 49.4% Complete (173/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.5 — Introduction to overloading the I/O operators**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **177 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.6 — Scoped enumerations (enum classes)](13_6_scoped_enumerations_enum_classes.md)
