# O.4 — Converting integers between binary and decimal representation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** O.4 — Converting integers between binary and decimal representation
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 4 of 5 in *Chapter O: Bit Manipulation*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **24.9%** (Lesson 87 of 350 | **263** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [O.3 — Bit manipulation with bitwise operators and bit masks](O_3_bit_manipulation_with_bitwise_operators_and_bit_masks.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter O: Bit Manipulation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [O.x — Chapter O Comprehensive Exercises](O_x_chapter_o_comprehensive_exercises.md)

---

> **Source**: [LearnCPP O.4 — Converting integers between binary and decimal representation](https://www.learncpp.com/cpp-tutorial/converting-integers-between-binary-and-decimal-representation/)

---

## Key Points

- **Unsigned Binary $\rightarrow$ Decimal**:
  - Multiply each bit by its positional power of 2 ($128, 64, 32, 16, 8, 4, 2, 1$ for 8 bits) and sum them.
  - Example: `0101 1110` = $64 + 16 + 8 + 4 + 2 = 94$.
- **Unsigned Decimal $\rightarrow$ Binary (3 Methods)**:
  - **Method 1 (Repeated division by 2)**: Divide by 2 repeatedly and record remainders (`0` or `1`); read remainders **from bottom to top**. Best for humans on arbitrary sizes.
  - **Method 2 (Subtracting powers of 2)**: Compare against largest power of 2 ($128, 64, \dots, 1$). If $\ge$ power, write `1` and subtract that power; else write `0`.
  - **Method 3 (Integer division by powers of 2)**: For each power of 2, compute `(x / power) % 2` (`1` if odd, `0` if even). Easy to write without `if` statements.
- **Adding in Binary**:
  - Column-by-column right to left: `0 + 0 = 0`, `0 + 1 = 1`, `1 + 0 = 1`, `1 + 1 = 0` (carry `1`), `1 + 1 + 1 = 1` (carry `1`).
- **Signed Integers & Two's Complement (Guaranteed in C++20)**:
  - **Sign bit** (leftmost / most significant bit): `0` = positive or zero, `1` = negative.
  - **Negative Decimal $\rightarrow$ Two's Complement Binary**:
    1. Write positive value in binary.
    2. **Invert** all bits (`~`).
    3. **Add 1** (prevents `-0` / two representations of `0`).
  - **Two's Complement Binary $\rightarrow$ Decimal** (when sign bit is `1`):
    - *Method A*: Invert all bits, add 1, convert to decimal, and add a minus sign.
    - *Method B*: Treat the leftmost bit as **$-128$** (for 8-bit) and add the remaining positive bit values.
  - **Why Types Matter**: The exact same bits `1011 0100` mean `180` if stored in an `unsigned` type, or `-76` if stored in a `signed` type!

---

## Code Examples

### Example 1: Same Bit Pattern as Signed vs. Unsigned (`1011'0100`)

```cpp
#include <cstdint>
#include <iostream>

int main()
{
    std::uint8_t u{ 0b1011'0100 }; // 128 + 32 + 16 + 4 = 180
    std::int8_t  s{ static_cast<std::int8_t>(u) }; // -128 + 32 + 16 + 4 = -76

    std::cout << "Unsigned interpretation: " << static_cast<int>(u) << '\n';
    std::cout << "Signed interpretation  : " << static_cast<int>(s) << '\n';

    return 0;
}
```
**Output:**
```text
Unsigned interpretation: 180
Signed interpretation  : -76
```

### Example 2: Printing an 8-Bit Binary Number Without Bitwise Operators or `std::bitset`

```cpp
#include <iostream>

void printBit(int x, int pow)
{
    std::cout << ((x / pow) % 2);
}

void print8BitBinary(int x)
{
    printBit(x, 128);
    printBit(x, 64);
    printBit(x, 32);
    printBit(x, 16);

    std::cout << ' ';

    printBit(x, 8);
    printBit(x, 4);
    printBit(x, 2);
    printBit(x, 1);
    std::cout << '\n';
}

int main()
{
    print8BitBinary(148); // prints 1001 0100
    return 0;
}
```
**Output:**
```text
1001 0100
```

---

## Exercises

### Exercise 1: Unsigned Binary & Decimal Conversions (Official LearnCPP Quiz #1 & #2)
1. **(Quiz #1)** Convert `0100 1101` to decimal.
2. **(Quiz #2)** Convert `93` to an 8-bit unsigned binary number using both Method 1 (division by 2) and Method 2 (subtracting powers of 2).

<details><summary><b>Solution & Explanation</b></summary>

1. **`0100 1101` to decimal**:
   - $(0 \times 128) + (1 \times 64) + (0 \times 32) + (0 \times 16) + (1 \times 8) + (1 \times 4) + (0 \times 2) + (1 \times 1) = 64 + 8 + 4 + 1 =$ **`77`**.
2. **`93` to 8-bit unsigned binary**:
   - **Method 1**:
     - `93 / 2 = 46 r1`
     - `46 / 2 = 23 r0`
     - `23 / 2 = 11 r1`
     - `11 / 2 = 5 r1`
     - `5 / 2 = 2 r1`
     - `2 / 2 = 1 r0`
     - `1 / 2 = 0 r1`
     - Bottom-up remainders (padded to 8 bits): **`0101 1101`**.
   - **Method 2**:
     - $93 \ge 64$ (`1`, rem $29$), $< 32$ (`0`), $\ge 16$ (`1`, rem $13$), $\ge 8$ (`1`, rem $5$), $\ge 4$ (`1`, rem $1$), $< 2$ (`0`), $\ge 1$ (`1`, rem $0$) $\rightarrow$ **`0101 1101`**.

</details>

---

### Exercise 2: Two's Complement Conversions (Official LearnCPP Quiz #3, #4, #5)
1. **(Quiz #3)** Convert `-93` to an 8-bit signed binary number (using two's complement).
2. **(Quiz #4)** Convert `1010 0010` to an **unsigned** decimal number.
3. **(Quiz #5)** Convert `1010 0010` to a **signed** decimal number (assume two's complement).

<details><summary><b>Solution & Explanation</b></summary>

1. **`-93` in 8-bit two's complement**:
   - `+93` in binary = `0101 1101`
   - Invert bits = `1010 0010`
   - Add 1 = **`1010 0011`**
2. **`1010 0010` as unsigned decimal**:
   - $128 + 32 + 2 =$ **`162`**.
3. **`1010 0010` as signed decimal (two's complement)**:
   - Sign bit is `1` (negative).
   - Invert bits: `0101 1101`
   - Add 1: `0101 1110` $= 64 + 16 + 8 + 4 + 2 = 94$
   - Apply negative sign: **`-94`** (or $-128 + 32 + 2 = -94$).

</details>

---

### Exercise 3: Decimal to 8-Bit Binary Printer (Official LearnCPP Quiz #6)
Write a program that asks the user to input a number between 0 and 255. Print this number as an 8-bit binary number (of the form `#### ####`). Don't use any bitwise operators. Don't use `std::bitset`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void printBit(int x, int pow)
{
    std::cout << ((x / pow) % 2);
}

void print8BitBinary(int x)
{
    printBit(x, 128);
    printBit(x, 64);
    printBit(x, 32);
    printBit(x, 16);

    std::cout << ' ';

    printBit(x, 8);
    printBit(x, 4);
    printBit(x, 2);
    printBit(x, 1);
}

int main()
{
    std::cout << "Enter an integer between 0 and 255: ";
    int x{};
    std::cin >> x;

    print8BitBinary(x);
    std::cout << '\n';

    return 0;
}
```

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (4/5 Lessons in Chapter O: Bit Manipulation)
[█████░░░░░░░░░░░░░░░] 24.9% Complete (87/350 Total Lessons in Course)
```

- **What you just studied:** You completed **O.4 — Converting integers between binary and decimal representation**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter O: Bit Manipulation*.
- **Remaining in entire course:** **263 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [O.x — Chapter O Comprehensive Exercises](O_x_chapter_o_comprehensive_exercises.md)
