# O.3 — Bit manipulation with bitwise operators and bit masks

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** O.3 — Bit manipulation with bitwise operators and bit masks
> - **Chapter Progress:** `[████████████░░░░░░░░]` **60.0%** (Lesson 3 of 5 in *Chapter O: Bit Manipulation*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **24.6%** (Lesson 86 of 350 | **264** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [O.2 — Bitwise operators](O_2_bitwise_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter O: Bit Manipulation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [O.4 — Converting integers between binary and decimal representation](O_4_converting_integers_between_binary_and_decimal_representation.md)

---

> **Source**: [LearnCPP O.3 — Bit manipulation with bitwise operators and bit masks](https://www.learncpp.com/cpp-tutorial/bit-manipulation-with-bitwise-operators-and-bit-masks/)

---

## Key Points

- **What is a Bit Mask?**:
  - A predefined set of bits used to select which specific bits will be modified or queried by subsequent bitwise operations (`1` = target bit, `0` = masked/ignored bit).
- **3 Ways to Define Single-Bit Masks**:
  - **Binary literals (C++14)**: `constexpr std::uint8_t mask0{ 0b0000'0001 };`
  - **Hexadecimal literals**: `constexpr std::uint8_t mask0{ 0x01 };` (`0x01`, `0x02`, `0x04`, `0x08`, `0x10`, `0x20`, `0x40`, `0x80`)
  - **Bit-shift (easiest to read)**: `constexpr std::uint8_t mask0{ 1 << 0 };`, `mask1{ 1 << 1 };`, ..., `mask7{ 1 << 7 };`
- **4 Core Bit Mask Operations**:
  | Operation | Syntax (Single Bit) | Syntax (Multiple Bits) |
  | :--- | :--- | :--- |
  | **Query / Test** | `static_cast<bool>(flags & mask)` | `(flags & mask)` |
  | **Set (Turn On)** | `flags \|= mask;` | `flags \|= (mask4 \| mask5);` |
  | **Reset (Turn Off)** | `flags &= ~mask;` *(or `static_cast<uint8_t>(~mask)`)* | `flags &= ~(mask4 \| mask5);` |
  | **Flip (Toggle)** | `flags ^= mask;` | `flags ^= (mask4 \| mask5);` |
- **When Bit Flags Are Most Useful**:
  - Saving memory across **thousands/millions of identical flag objects** (e.g., 100 objects $\times$ 1 byte instead of 800 bytes).
  - Passing combinations of boolean options to a function in a single parameter (e.g., `glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT)`).
- **Multi-Bit Masks**:
  - Used to extract multi-bit channels (e.g., 8-bit Red, Green, Blue, Alpha channels from a 32-bit `0xRRGGBBAA` pixel using `&` followed by `>>`).

---

## Code Examples

### Example 1: Querying, Setting, Resetting, and Flipping Named Bit Flags

```cpp
#include <cstdint>
#include <iostream>

int main()
{
    [[maybe_unused]] constexpr std::uint8_t isHungry   { 1 << 0 }; // 0000'0001
    [[maybe_unused]] constexpr std::uint8_t isSad      { 1 << 1 }; // 0000'0010
    [[maybe_unused]] constexpr std::uint8_t isMad      { 1 << 2 }; // 0000'0100
    [[maybe_unused]] constexpr std::uint8_t isHappy    { 1 << 3 }; // 0000'1000
    [[maybe_unused]] constexpr std::uint8_t isLaughing { 1 << 4 }; // 0001'0000

    std::uint8_t me{}; // all flags off (0)
    me |= (isHappy | isLaughing);                   // turn on both isHappy and isLaughing
    me &= static_cast<std::uint8_t>(~isLaughing);   // turn off isLaughing
    me ^= isHungry;                                 // toggle isHungry on

    std::cout << std::boolalpha;
    std::cout << "I am happy?    " << static_cast<bool>(me & isHappy) << '\n';
    std::cout << "I am laughing? " << static_cast<bool>(me & isLaughing) << '\n';
    std::cout << "I am hungry?   " << static_cast<bool>(me & isHungry) << '\n';

    return 0;
}
```
**Output:**
```text
I am happy?    true
I am laughing? false
I am hungry?   true
```

### Example 2: Extracting 8-Bit RGBA Channels from a 32-Bit Color Value

```cpp
#include <cstdint>
#include <iostream>

int main()
{
    constexpr std::uint32_t redBits   { 0xFF000000 };
    constexpr std::uint32_t greenBits { 0x00FF0000 };
    constexpr std::uint32_t blueBits  { 0x0000FF00 };
    constexpr std::uint32_t alphaBits { 0x000000FF };

    std::uint32_t pixel{ 0xFF7F3300 };

    const std::uint8_t red   { static_cast<std::uint8_t>((pixel & redBits)   >> 24) };
    const std::uint8_t green { static_cast<std::uint8_t>((pixel & greenBits) >> 16) };
    const std::uint8_t blue  { static_cast<std::uint8_t>((pixel & blueBits)  >> 8) };
    const std::uint8_t alpha { static_cast<std::uint8_t>(pixel & alphaBits) };

    std::cout << std::hex;
    std::cout << static_cast<int>(red)   << " red\n";
    std::cout << static_cast<int>(green) << " green\n";
    std::cout << static_cast<int>(blue)  << " blue\n";
    std::cout << static_cast<int>(alpha) << " alpha\n";

    return 0;
}
```
**Output:**
```text
ff red
7f green
33 blue
0 alpha
```

---

## Exercises

### Exercise 1: Article Flags Manipulation (Official LearnCPP Quiz #1a–1c)
Do not use `std::bitset` methods in this quiz (only use `std::bitset` for printing). Given:
```cpp
#include <bitset>
#include <cstdint>
#include <iostream>

int main()
{
    [[maybe_unused]] constexpr std::uint8_t option_viewed{ 0x01 };
    [[maybe_unused]] constexpr std::uint8_t option_edited{ 0x02 };
    [[maybe_unused]] constexpr std::uint8_t option_favorited{ 0x04 };
    [[maybe_unused]] constexpr std::uint8_t option_shared{ 0x08 };
    [[maybe_unused]] constexpr std::uint8_t option_deleted{ 0x10 };

    std::uint8_t myArticleFlags{ option_favorited };

    // Place all lines of code for the following quiz here

    std::cout << std::bitset<8>{ myArticleFlags } << '\n';

    return 0;
}
```
1. **(a)** Add a line of code to set the article as viewed. (Expected output: `00000101`)
2. **(b)** Add a line of code to check if the article was deleted.
3. **(c)** Add a line of code to clear the article as a favorite. (Expected output assuming you did (a): `00000001`)

<details><summary><b>Solution & Explanation</b></summary>

```cpp
// a) Set the article as viewed:
myArticleFlags |= option_viewed;

// b) Check if the article was deleted:
if (myArticleFlags & option_deleted) { /* ... */ }

// c) Clear the article as a favorite:
myArticleFlags &= static_cast<std::uint8_t>(~option_favorited);
```

</details>

---

### Exercise 2: De Morgan's Law on Bit Masks (Official LearnCPP Quiz #1d)
Why are the following two lines identical?
```cpp
myflags &= ~(option4 | option5); // turn options 4 and 5 off
myflags &= ~option4 & ~option5;  // turn options 4 and 5 off
```

<details><summary><b>Solution & Explanation</b></summary>

**De Morgan's laws** state that when distributing a NOT (`~`) across an expression, ORs (`|`) flip to ANDs (`&`) and vice versa. Therefore, `~(option4 | option5)` is logically equivalent to `~option4 & ~option5`.

</details>

---

### Exercise 3: Packing Four 8-Bit Channels into a 32-Bit RGBA Pixel
Write a function `std::uint32_t packRGBA(std::uint8_t r, std::uint8_t g, std::uint8_t b, std::uint8_t a)` that shifts and combines four 8-bit color values into a single 32-bit `0xRRGGBBAA` integer using bitwise `<<` and `|`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <cstdint>
#include <iostream>

std::uint32_t packRGBA(std::uint8_t r, std::uint8_t g, std::uint8_t b, std::uint8_t a)
{
    return (static_cast<std::uint32_t>(r) << 24) |
           (static_cast<std::uint32_t>(g) << 16) |
           (static_cast<std::uint32_t>(b) << 8)  |
           static_cast<std::uint32_t>(a);
}

int main()
{
    std::cout << std::hex << packRGBA(0xFF, 0x7F, 0x33, 0x00) << '\n'; // ff7f3300
    return 0;
}
```

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 60.0% Complete (3/5 Lessons in Chapter O: Bit Manipulation)
[█████░░░░░░░░░░░░░░░] 24.6% Complete (86/350 Total Lessons in Course)
```

- **What you just studied:** You completed **O.3 — Bit manipulation with bitwise operators and bit masks**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter O: Bit Manipulation*.
- **Remaining in entire course:** **264 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [O.4 — Converting integers between binary and decimal representation](O_4_converting_integers_between_binary_and_decimal_representation.md)
