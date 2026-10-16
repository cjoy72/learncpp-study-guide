# O.1 — Bit flags and bit manipulation via std::bitset

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** O.1 — Bit flags and bit manipulation via std::bitset
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 1 of 5 in *Chapter O: Bit Manipulation*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **24.0%** (Lesson 84 of 350 | **266** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.x — Chapter 6 summary and quiz](../Chapter_06_Operators/6_x_chapter_6_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter O: Bit Manipulation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [O.2 — Bitwise operators](O_2_bitwise_operators.md)

---

> **Source**: [LearnCPP O.1 — Bit flags and bit manipulation via std::bitset](https://www.learncpp.com/cpp-tutorial/bit-flags-and-bit-manipulation-via-stdbitset/)

---

## Key Points

- **Why Bit Manipulation?**:
  - The smallest addressable unit of memory is 1 byte (8 bits). A `bool` uses 1 bit and leaves 7 bits unused.
  - Modifying individual bits within an object is called **bit manipulation**.
  - When individual bits of an object are used as Boolean values, they are called **bit flags**.
- **Nomenclature**:
  - `0`: "false", "off", or "not set".
  - `1`: "true", "on", or "set".
  - Changing `0` $\leftrightarrow$ `1`: "flipped" or "inverted".
- **Bit Numbering**:
  - Bits are numbered **right to left**, starting at position **0** (least significant bit):
    ```text
    76543210  Bit position
    00000101  Bit sequence (positions 0 and 2 are set)
    ```
- **`std::bitset<N>` (`<bitset>`)**:
  - **Best Practice**: Bit manipulation is one of the few times you should unambiguously use **unsigned integers** or `std::bitset`.
  - **4 Manipulation Member Functions** (each takes the bit position):
    - `test(pos)`: Returns whether the bit at `pos` is `0` or `1`.
    - `set(pos)`: Turns bit on (`1`). Does nothing if already on.
    - `reset(pos)`: Turns bit off (`0`). Does nothing if already off.
    - `flip(pos)`: Flips bit (`0` $\leftrightarrow$ `1`).
  - **5 Query Member Functions**:
    - `size()`: Total number of bits in the bitset.
    - `count()`: Number of bits set to `true` (`1`).
    - `all()`: `true` if **all** bits are set to `true`.
    - `any()`: `true` if **any** bit is set to `true`.
    - `none()`: `true` if **no** bits are set to `true`.
- **Size of `std::bitset`**:
  - Optimized for **speed**, not memory savings. Rounded up to the nearest `sizeof(size_t)` (4 bytes on 32-bit machines, 8 bytes on 64-bit machines).

---

## Code Examples

### Example 1: Manipulating Named Bit Flags with `std::bitset`

```cpp
#include <bitset>
#include <iostream>

int main()
{
    [[maybe_unused]] constexpr int isHungry   { 0 };
    [[maybe_unused]] constexpr int isSad      { 1 };
    [[maybe_unused]] constexpr int isMad      { 2 };
    [[maybe_unused]] constexpr int isHappy    { 3 };
    [[maybe_unused]] constexpr int isLaughing { 4 };
    [[maybe_unused]] constexpr int isAsleep   { 5 };
    [[maybe_unused]] constexpr int isDead     { 6 };
    [[maybe_unused]] constexpr int isCrying   { 7 };

    std::bitset<8> me{ 0b0000'0101 }; // bits 0 and 2 are initially set
    me.set(isHappy);      // set bit 3 to 1 (now 0000'1101)
    me.flip(isLaughing);  // flip bit 4 to 1 (now 0001'1101)
    me.reset(isLaughing); // reset bit 4 to 0 (now 0000'1101)

    std::cout << "All the bits: " << me << '\n';
    std::cout << "I am happy: " << me.test(isHappy) << '\n';
    std::cout << "I am laughing: " << me.test(isLaughing) << '\n';

    return 0;
}
```
**Output:**
```text
All the bits: 00001101
I am happy: 1
I am laughing: 0
```

### Example 2: Querying `std::bitset` (`size`, `count`, `all`, `any`, `none`)

```cpp
#include <bitset>
#include <iostream>

int main()
{
    std::bitset<8> bits{ 0b0000'1101 };
    std::cout << bits.size() << " bits are in the bitset\n";
    std::cout << bits.count() << " bits are set to true\n";

    std::cout << std::boolalpha;
    std::cout << "All bits are true: " << bits.all() << '\n';
    std::cout << "Some bits are true: " << bits.any() << '\n';
    std::cout << "No bits are true: " << bits.none() << '\n';

    return 0;
}
```
**Output:**
```text
8 bits are in the bitset
3 bits are set to true
All bits are true: false
Some bits are true: true
No bits are true: false
```

---

## Exercises

### Exercise 1: Bit Positions and `std::bitset` Operations
Given `std::bitset<8> flags{ 0b0010'0101 };`:
1. Which bit positions are initially set (`1`)?
2. After calling `flags.set(1); flags.flip(2); flags.reset(5);`, what is the binary sequence in `flags` and what does `flags.count()` return?

<details><summary><b>Solution & Explanation</b></summary>

1. Bits are numbered right to left starting at 0. In `0010'0101`, bit positions **0**, **2**, and **5** are set (`1`).
2. Step-by-step:
   - `flags.set(1)` sets bit 1 $\rightarrow$ `0010'0111`
   - `flags.flip(2)` flips bit 2 from `1` to `0` $\rightarrow$ `0010'0011`
   - `flags.reset(5)` clears bit 5 to `0` $\rightarrow$ `0000'0011`
   - `flags.count()` returns **`2`** (bits 0 and 1 remain set).

</details>

---

### Exercise 2: Managing Permissions with `std::bitset`
Write a short program that defines named bit positions `canRead{0}`, `canWrite{1}`, `canExecute{2}`, and `isAdmin{3}` on a `std::bitset<4> perms{}`. Turn on `canRead` and `canWrite`, toggle `canExecute`, and print the bitset along with `perms.all()` and `perms.any()`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <bitset>
#include <iostream>

int main()
{
    constexpr int canRead    { 0 };
    constexpr int canWrite   { 1 };
    constexpr int canExecute { 2 };
    [[maybe_unused]] constexpr int isAdmin { 3 };

    std::bitset<4> perms{};
    perms.set(canRead);
    perms.set(canWrite);
    perms.flip(canExecute);

    std::cout << std::boolalpha;
    std::cout << "Permissions: " << perms << '\n';
    std::cout << "All permissions? " << perms.all() << '\n';
    std::cout << "Any permissions? " << perms.any() << '\n';

    return 0;
}
```
**Output:**
```text
Permissions: 0111
All permissions? false
Any permissions? true
```

</details>

---

### Exercise 3: Memory Footprint of `std::bitset<8>`
Why does `sizeof(std::bitset<8>)` typically evaluate to 4 or 8 bytes instead of 1 byte?

<details><summary><b>Solution & Explanation</b></summary>

`std::bitset` is optimized for **speed**, not memory savings. Its size is rounded up to the nearest `sizeof(size_t)` (4 bytes on 32-bit architectures, 8 bytes on 64-bit architectures).

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (1/5 Lessons in Chapter O: Bit Manipulation)
[█████░░░░░░░░░░░░░░░] 24.0% Complete (84/350 Total Lessons in Course)
```

- **What you just studied:** You completed **O.1 — Bit flags and bit manipulation via std::bitset**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter O: Bit Manipulation*.
- **Remaining in entire course:** **266 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [O.2 — Bitwise operators](O_2_bitwise_operators.md)
