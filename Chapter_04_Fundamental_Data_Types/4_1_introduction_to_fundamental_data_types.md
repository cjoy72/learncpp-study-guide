# 4.1 — Introduction to fundamental data types

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.1 — Introduction to fundamental data types
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **7.7%** (Lesson 1 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.9%** (Lesson 52 of 350 | **298** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.x — Chapter 3 Summary and Comprehensive Quiz](../Chapter_03_Debugging_Cpp_Programs/3_x_chapter_3_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.2 — Void](4_2_void.md)

---

Source: [LearnCPP 4.1](https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/)

---

## Key Points

- **Bits, Bytes, and Memory Addresses**:
  - **Bit** (*binary digit*): Smallest unit of memory; holds `0` or `1`.
  - **Byte**: A group of bits operated on as a unit. On modern machines, **1 byte = 8 bits**.
  - **Memory Address**: Each byte (not each bit!) in RAM has its own unique sequential memory address.
- **Data Type**: Tells the compiler how to interpret the bits stored in an object's memory (e.g., as an integer, floating-point number, or character).
- **C++ Fundamental Data Types (Primitive Types)**:

| Category | Types | Meaning | Example |
| :--- | :--- | :--- | :--- |
| **Floating Point** | `float`, `double`, `long double` | Numbers with fractional parts | `3.14159` |
| **Integral (Boolean)** | `bool` | `true` or `false` | `true` |
| **Integral (Character)** | `char`, `wchar_t`, `char8_t`, `char16_t`, `char32_t` | Single character of text | `'c'` |
| **Integral (Integer)** | `short`, `int`, `long`, `long long` | Positive/negative whole numbers & `0` | `64` |
| **Null Pointer** | `std::nullptr_t` | Null pointer | `nullptr` |
| **Void** | `void` | No type | *n/a* |

- **Standard Integer Types vs. Integral Types**:
  - **Standard integer types**: `short`, `int`, `long`, `long long` (including signed/unsigned). Display as numbers when printed.
  - **Integral types**: `bool` + character types (`char`, etc.) + standard integer types. All are stored in memory as integers!
- **Three Sets of Types in C++**:
  1. **Fundamental data types** (built into the core language).
  2. **Compound data types** (built into the core language: pointers, references, arrays, structs, classes, enums).
  3. **Standard Library types** (require `#include`, such as `std::string`).
- **The `_t` Suffix**: Modern C++ types (`std::nullptr_t`, `std::size_t`, `std::int32_t`, `char8_t`) often end with `_t`, meaning *"type"*.

---

## Code Examples

### Example 1: Declaring Variables of Different Fundamental Data Types
```cpp
#include <iostream>

int main()
{
    int wholeNumber{ 65 };        // Standard integer type
    double pi{ 3.14159 };         // Floating-point type
    char letter{ 'A' };           // Character type (stored as integer 65 in memory!)
    bool isReady{ true };         // Boolean type (stored as integer 1 in memory!)

    std::cout << "Integer: " << wholeNumber << '\n';
    std::cout << "Double:  " << pi << '\n';
    std::cout << "Char:    " << letter << '\n';
    std::cout << "Bool:    " << isReady << '\n';

    return 0;
}
```
**Output:**
```text
Integer: 65
Double:  3.14159
Char:    A
Bool:    1
```

---

## Exercises

### Exercise 1: Integral vs. Standard Integer Types
Which of the following types are **integral types**, and which of those are **standard integer types**?
`int`, `double`, `bool`, `char`, `long long`, `float`, `void`

<details>
<summary><b>Solution & Explanation</b></summary>

- **Integral types**: `int`, `bool`, `char`, `long long` (all 4 are stored as integers in memory).
- **Standard integer types**: `int`, `long long` (only these display as integer numbers by default).
- `double` and `float` are floating-point types; `void` is the void/incomplete type.
</details>

---

### Exercise 2: Bits and Bytes Calculation
If a variable occupies `4` consecutive memory addresses on a standard modern computer:
1. How many **bytes** does the variable occupy?
2. How many **bits** does the variable occupy?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **4 bytes** (because each memory address holds 1 byte of data).
2. **32 bits** (since $4\text{ bytes} \times 8\text{ bits/byte} = 32\text{ bits}$).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 7.7% Complete (1/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 14.9% Complete (52/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.1 — Introduction to fundamental data types**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **298 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.2 — Void](4_2_void.md)
