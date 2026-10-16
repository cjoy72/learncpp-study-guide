# 5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **30.0%** (Lesson 3 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **19.1%** (Lesson 67 of 350 | **283** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.2 — Literals](5_2_literals.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.4 — The as-if rule and compile-time optimization](5_4_the_as_if_rule_and_compile_time_optimization.md)

---

Source: [LearnCPP 5.3](https://www.learncpp.com/cpp-tutorial/numeral-systems-decimal-binary-hexadecimal-and-octal/)

---

## Key Points

- **Four Numeral Systems in C++**:

| System | Base | Digits | C++ Literal Prefix | Example (`= 15` dec) | I/O Manipulator / Output |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Decimal** | 10 | `0–9` | *(none)* | `15` | `std::dec` (default) |
| **Binary** | 2 | `0–1` | `0b` or `0B` (C++14) | `0b1111` | `std::bitset<N>` or `std::format("{:b}", x)` |
| **Octal** | 8 | `0–7` | `0` *(avoid!)* | `017` | `std::oct` |
| **Hexadecimal** | 16 | `0–9`, `A–F` | `0x` or `0X` | `0xF` | `std::hex` |

- **Hexadecimal & Binary Mapping**:
  - 1 hex digit = **4 bits** (a nibble); **2 hex digits = 1 byte (8 bits)**.
  - Quick reference: `0`=`0000`, `1`=`0001`, `2`=`0010`, `4`=`0100`, `8`=`1000`, `A`(10)=`1010`, `C`(12)=`1100`, `F`(15)=`1111`.
- **Digit Separator (`'`) (C++14)**:
  - Use single quotation marks to make long numbers readable: `0b1011'0010`, `2'132'673'462`.
  - Cannot be placed right after the prefix (`0b'1010` is a compile error).
- **Printing in Different Bases**:
  - `std::dec`, `std::hex`, and `std::oct` are **sticky** I/O manipulators (they stay active until changed).
  - `std::cout` has no built-in binary manipulator; use **`std::bitset<N>`** (from `<bitset>`, where `N` is a compile-time constant bit count) or C++20 `std::format("{:b}", x)` / `{:#b}` / C++23 `std::println`.

---

## Code Examples

### Example 1: Binary, Octal, and Hexadecimal Literals & I/O Manipulators
```cpp
#include <iostream>

int main()
{
    int decVal{ 15 };
    int octVal{ 017 };         // Leading 0 = octal (1*8 + 7 = 15) -> avoid in practice!
    int hexVal{ 0xF };         // 0x = hexadecimal (15)
    int binVal{ 0b0000'1111 }; // 0b = binary (C++14), with ' digit separator

    std::cout << decVal << ' ' << octVal << ' ' << hexVal << ' ' << binVal << '\n'; // All print 15

    std::cout << std::hex << 255 << '\n'; // Prints ff (sticky!)
    std::cout << std::oct << 255 << '\n'; // Prints 377
    std::cout << std::dec << 255 << '\n'; // Reset back to decimal: prints 255

    return 0;
}
```

### Example 2: Printing Binary with `std::bitset` (and C++20 `std::format`)
```cpp
#include <bitset>
#include <iostream>

int main()
{
    std::bitset<8> bin1{ 0b1100'0101 }; // 8-bit bitset from binary literal
    std::bitset<8> bin2{ 0xC5 };        // 0xC (1100) + 0x5 (0101) = 11000101

    std::cout << bin1 << '\n';                      // Prints 11000101
    std::cout << bin2 << '\n';                      // Prints 11000101
    std::cout << std::bitset<4>{ 0b1010 } << '\n';  // Temporary 4-bit bitset -> prints 1010

    return 0;
}
```

---

## Exercises

### Exercise 1: Number Base Conversion (Official LearnCPP Quiz)
What is decimal **`32`** in **binary** and **hexadecimal**?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Binary**: **`10 0000`** (`0b10'0000`, since $32 = 2^5$)
- **Hexadecimal**: **`20`** (`0x20`, since $2 \times 16^1 + 0 \times 16^0 = 32$)
</details>

---

### Exercise 2: Predict the Output
What does the following program print?
```cpp
#include <bitset>
#include <iostream>

int main()
{
    int x{ 012 };
    int y{ 0x1A };
    std::cout << x << ' ' << y << '\n';
    std::cout << std::hex << x << ' ' << std::bitset<8>{ static_cast<unsigned long>(y) } << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
10 26
a 00011010
```

**Explanation:**
- `012` is **octal**: $1 \times 8 + 2 = 10$ in decimal.
- `0x1A` is **hexadecimal**: $1 \times 16 + 10 = 26$ in decimal.
- On the second line, `std::hex` prints decimal `10` as hex **`a`**, and `std::bitset<8>` prints `0x1A` (`0001` for `1`, `1010` for `A`) as **`00011010`**.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 30.0% Complete (3/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 19.1% Complete (67/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **283 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.4 — The as-if rule and compile-time optimization](5_4_the_as_if_rule_and_compile_time_optimization.md)
