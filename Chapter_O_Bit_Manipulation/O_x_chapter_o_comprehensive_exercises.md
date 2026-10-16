# O.x — Chapter O Comprehensive Exercises

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** O.x — Chapter O Comprehensive Exercises
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 5 of 5 in *Chapter O: Bit Manipulation*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **25.1%** (Lesson 88 of 350 | **262** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [O.4 — Converting integers between binary and decimal representation](O_4_converting_integers_between_binary_and_decimal_representation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter O: Bit Manipulation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.1 — Compound statements (blocks)](../Chapter_07_Scope_Duration_and_Linkage/7_1_compound_statements_blocks.md)

---

> **Summary & Review of Chapter O**: Bit flags (`std::bitset`), bitwise operators (`<<`, `>>`, `~`, `&`, `|`, `^`), bit masks, and binary/decimal/two's complement conversions.

---

## Chapter O Summary Table

| Concept / Task | `std::bitset<N>` Approach | Bit Mask + Unsigned Integer Approach |
| :--- | :--- | :--- |
| **Define 8 flags** | `std::bitset<8> flags{};` | `std::uint8_t flags{};` |
| **Define bit $k$ mask** | `std::bitset<8> mask{ 1 << k };` | `constexpr std::uint8_t mask{ 1 << k };` |
| **Query bit $k$** | `flags.test(k)` | `static_cast<bool>(flags & mask)` |
| **Set bit $k$ (turn on)** | `flags.set(k);` | `flags \|= mask;` |
| **Reset bit $k$ (turn off)** | `flags.reset(k);` | `flags &= static_cast<std::uint8_t>(~mask);` |
| **Flip bit $k$ (toggle)** | `flags.flip(k);` | `flags ^= mask;` |
| **Modify multiple bits** | `flags \|= (mask1 \| mask2);` | `flags \|= (mask1 \| mask2);` |
| **Count set bits** | `flags.count()` | *(Use `std::popcount(flags)` in `<bit>` C++20)* |

---

## Comprehensive Reference Example

```cpp
#include <bitset>
#include <cstdint>
#include <iostream>

int main()
{
    constexpr std::uint8_t flagA{ 1 << 0 }; // 0000'0001
    constexpr std::uint8_t flagB{ 1 << 1 }; // 0000'0010
    constexpr std::uint8_t flagC{ 1 << 2 }; // 0000'0100

    std::uint8_t state{};
    state |= (flagA | flagC);                     // set A and C (0000'0101)
    state ^= (flagB | flagC);                     // flip B and C (0000'0011)
    state &= static_cast<std::uint8_t>(~flagA);   // clear A (0000'0010)

    std::cout << "Final state bits: " << std::bitset<8>{ state } << '\n';
    return 0;
}
```
**Output:**
```text
Final state bits: 00000010
```

---

## Comprehensive Exercises

### Exercise 1: Bitwise Right Rotate (`rotr`)
Implement a function `std::bitset<8> rotr(std::bitset<8> bits, int count)` that rotates an 8-bit bitset to the **right** by `count` positions (where `0 <= count < 8`) using only bitwise operators. Test it on `0b1000'0011` rotated right by `2` (expected: `0b1110'0000`).

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <bitset>
#include <iostream>

std::bitset<8> rotr(std::bitset<8> bits, int count)
{
    return (bits >> count) | (bits << (8 - count));
}

int main()
{
    std::bitset<8> b{ 0b1000'0011 };
    std::cout << rotr(b, 2) << '\n'; // 11100000
    return 0;
}
```

</details>

---

### Exercise 2: Complete Binary & Two's Complement Drill
Fill in all missing values for an **8-bit** integer representation:
1. Decimal `+105` $\rightarrow$ 8-bit binary = `?`
2. Decimal `-105` $\rightarrow$ 8-bit two's complement binary = `?`
3. 8-bit binary `1110 0110` $\rightarrow$ Unsigned decimal = `?`, Signed two's complement decimal = `?`

<details><summary><b>Solution & Explanation</b></summary>

1. **`+105` in 8-bit binary**:
   - $64 + 32 + 8 + 1 = 105 \rightarrow$ **`0110 1001`**.
2. **`-105` in 8-bit two's complement**:
   - Invert `0110 1001` $\rightarrow$ `1001 0110`
   - Add 1 $\rightarrow$ **`1001 0111`** ($-128 + 16 + 4 + 2 + 1 = -105$).
3. **`1110 0110`**:
   - **Unsigned decimal**: $128 + 64 + 32 + 4 + 2 =$ **`230`**.
   - **Signed decimal**: $-128 + 64 + 32 + 4 + 2 =$ **`-26`** (or invert `0001 1001` + 1 = `0001 1010` = $26 \rightarrow -26$).

</details>

---

### Exercise 3: Checking Power of Two with Bit Manipulation
An unsigned integer $n > 0$ is a power of two ($1, 2, 4, 8, 16, \dots$) if and only if it has **exactly one bit set** in binary. Notice that subtracting 1 from a power of two flips its single `1` bit to `0` and all lower bits to `1` (e.g., `8` is `1000` and `7` is `0111`).
Write a `constexpr bool isPowerOfTwo(unsigned int n)` function using a single bitwise `&` operation (no loops or `std::bitset`).

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

constexpr bool isPowerOfTwo(unsigned int n)
{
    return (n != 0) && ((n & (n - 1)) == 0);
}

int main()
{
    std::cout << std::boolalpha;
    std::cout << "16 is power of 2: " << isPowerOfTwo(16) << '\n'; // true
    std::cout << "18 is power of 2: " << isPowerOfTwo(18) << '\n'; // false
    std::cout << "0  is power of 2: " << isPowerOfTwo(0)  << '\n'; // false
    return 0;
}
```
**Explanation:** When `n` has a single `1` bit, `n - 1` has `0` at that position and `1`s to the right, so `n & (n - 1)` is `0`.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (5/5 Lessons in Chapter O: Bit Manipulation)
[█████░░░░░░░░░░░░░░░] 25.1% Complete (88/350 Total Lessons in Course)
```

- **What you just studied:** You completed **O.x — Chapter O Comprehensive Exercises**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter O: Bit Manipulation*.
- **Remaining in entire course:** **262 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [7.1 — Compound statements (blocks)](../Chapter_07_Scope_Duration_and_Linkage/7_1_compound_statements_blocks.md)
