# O.2 — Bitwise operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** O.2 — Bitwise operators
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 2 of 5 in *Chapter O: Bit Manipulation*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **24.3%** (Lesson 85 of 350 | **265** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [O.1 — Bit flags and bit manipulation via std::bitset](O_1_bit_flags_and_bit_manipulation_via_std_bitset.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter O: Bit Manipulation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [O.3 — Bit manipulation with bitwise operators and bit masks](O_3_bit_manipulation_with_bitwise_operators_and_bit_masks.md)

---

> **Source**: [LearnCPP O.2 — Bitwise operators](https://www.learncpp.com/cpp-tutorial/bitwise-operators/)

---

## Key Points

- **6 Bitwise Operators** (do not modify their operands):
  | Operator | Symbol | Form | Result |
  | :--- | :---: | :--- | :--- |
  | Left shift | `<<` | `x << n` | Bits of `x` shifted left by `n` positions; new bits on right are `0`. |
  | Right shift | `>>` | `x >> n` | Bits of `x` shifted right by `n` positions; new bits on left are `0`. |
  | Bitwise NOT | `~` | `~x` | Every bit of `x` is flipped (`0` $\leftrightarrow$ `1`). |
  | Bitwise AND | `&` | `x & y` | Each bit is `1` if **both** corresponding bits in `x` and `y` are `1`. |
  | Bitwise OR | `\|` | `x \| y` | Each bit is `1` if **either** (any) corresponding bit in `x` or `y` is `1`. |
  | Bitwise XOR | `^` | `x ^ y` | Each bit is `1` if corresponding bits differ (or an **odd** number of `1`s in a column). |
- **5 Bitwise Assignment Operators** (modify the left operand):
  - `<<=`, `>>=`, `&=`, `|=`, `^=` (e.g., `x >>= 1` is `x = x >> 1`).
  - There is **no `~=`** because `~` is unary (`x = ~x;`).
- **Best Practices & Warnings**:
  - **Always use unsigned integral operands or `std::bitset`** with bitwise operators to avoid implementation-defined or unexpected signed behavior.
  - **Parenthesize `<<` when printing**: `std::cout << (x << 1) << '\n';` (otherwise `std::cout << x << 1` prints `x` followed by `1`).
  - **Integral Promotion**: Operands narrower than `int` (like `std::uint8_t` or `unsigned short`) are promoted to `int` or `unsigned int`. Because `~` and `<<` are **width-sensitive**, cast their results back using `static_cast<std::uint8_t>(~c)` or avoid shifting types smaller than `int`.

---

## Code Examples

### Example 1: Bitwise Shift, NOT, OR, AND, and XOR

```cpp
#include <bitset>
#include <iostream>

int main()
{
    std::bitset<4> x{ 0b1100 };
    std::bitset<4> y{ 0b0101 };

    std::cout << "x << 1 : " << (x << 1) << '\n'; // 1000
    std::cout << "x >> 1 : " << (x >> 1) << '\n'; // 0110
    std::cout << "~x     : " << (~x)     << '\n'; // 0011
    std::cout << "x | y  : " << (x | y)  << '\n'; // 1101
    std::cout << "x & y  : " << (x & y)  << '\n'; // 0100
    std::cout << "x ^ y  : " << (x ^ y)  << '\n'; // 1001

    return 0;
}
```
**Output:**
```text
x << 1 : 1000
x >> 1 : 0110
~x     : 0011
x | y  : 1101
x & y  : 0100
x ^ y  : 1001
```

### Example 2: Integral Promotion Gotcha with Narrow Types (`std::uint8_t`)

```cpp
#include <bitset>
#include <cstdint>
#include <iostream>

int main()
{
    std::uint8_t c{ 0b00001111 };

    // ~c promotes c to 32-bit int first, flipping all 24 leading zeros to 1s!
    std::cout << "Promoted ~c : " << std::bitset<32>(~c) << '\n';

    // static_cast back to std::uint8_t keeps only the lower 8 bits:
    std::cout << "Cast ~c     : " << std::bitset<32>(static_cast<std::uint8_t>(~c)) << '\n';

    return 0;
}
```
**Output:**
```text
Promoted ~c : 11111111111111111111111111110000
Cast ~c     : 00000000000000000000000011110000
```

---

## Exercises

### Exercise 1: Evaluating Bitwise Expressions (Official LearnCPP Quiz #1)
Evaluate each expression in 4-bit binary:
1. What does `0110 >> 2` evaluate to in binary?
2. What does `0011 | 0101` evaluate to in binary?
3. What does `0011 & 0101` evaluate to in binary?
4. What does `(0011 | 0101) & 1001` evaluate to in binary?

<details><summary><b>Solution & Explanation</b></summary>

1. `0110 >> 2` evaluates to **`0001`** (shifted right by 2 positions; right-most `10` shifted off).
2. `0011 | 0101` evaluates to **`0111`**:
   ```text
   0 0 1 1 OR
   0 1 0 1
   -------
   0 1 1 1
   ```
3. `0011 & 0101` evaluates to **`0001`**:
   ```text
   0 0 1 1 AND
   0 1 0 1
   -------
   0 0 0 1
   ```
4. `(0011 | 0101) & 1001` evaluates to **`0001`**:
   - First, `0011 | 0101` = `0111`.
   - Then `0111 & 1001` = `0001`.

</details>

---

### Exercise 2: Bitwise Left Rotate Using `test()` and `set()` (Official LearnCPP Quiz #2)
A bitwise rotation is like a bitwise shift, except that any bits shifted off one end are added back to the other end. For example, `0b1001 << 1` would be `0b0010`, but a left rotate by 1 results in `0b0011` instead.
Implement a function `std::bitset<4> rotl(std::bitset<4> bits)` that does a left rotate on a `std::bitset<4>`. For this one, it's okay to use `test()` and `set()`.

```cpp
#include <bitset>
#include <iostream>

// "rotl" stands for "rotate left"
std::bitset<4> rotl(std::bitset<4> bits)
{
    // Your code here
}

int main()
{
    std::bitset<4> bits1{ 0b0001 };
    std::cout << rotl(bits1) << '\n';

    std::bitset<4> bits2{ 0b1001 };
    std::cout << rotl(bits2) << '\n';

    return 0;
}
```
Expected output:
```text
0010
0011
```

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <bitset>
#include <iostream>

std::bitset<4> rotl(std::bitset<4> bits)
{
    // keep track of whether the leftmost bit (bit 3) was a 1
    const bool leftbit{ bits.test(3) };

    bits <<= 1; // do left shift (shifts leftmost bit off the end)

    // if the left bit was a 1, set the rightmost bit (bit 0) to 1
    if (leftbit)
        bits.set(0);

    return bits;
}

int main()
{
    std::bitset<4> bits1{ 0b0001 };
    std::cout << rotl(bits1) << '\n';

    std::bitset<4> bits2{ 0b1001 };
    std::cout << rotl(bits2) << '\n';

    return 0;
}
```

</details>

---

### Exercise 3: Bitwise Left Rotate Using Only Bitwise Operators (Official LearnCPP Quiz #3)
Extra credit: Redo Exercise 2 (`rotl`), but **don't** use the `test` and `set` functions (use only bitwise operators).

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <bitset>
#include <iostream>

std::bitset<4> rotl(std::bitset<4> bits)
{
    // bits << 1 does the left shift
    // bits >> 3 shifts the old bit 3 into position 0 (with 0s elsewhere)
    return (bits << 1) | (bits >> 3);
}

int main()
{
    std::bitset<4> bits1{ 0b0001 };
    std::cout << rotl(bits1) << '\n';

    std::bitset<4> bits2{ 0b1001 };
    std::cout << rotl(bits2) << '\n';

    return 0;
}
```

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (2/5 Lessons in Chapter O: Bit Manipulation)
[█████░░░░░░░░░░░░░░░] 24.3% Complete (85/350 Total Lessons in Course)
```

- **What you just studied:** You completed **O.2 — Bitwise operators**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter O: Bit Manipulation*.
- **Remaining in entire course:** **265 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [O.3 — Bit manipulation with bitwise operators and bit masks](O_3_bit_manipulation_with_bitwise_operators_and_bit_masks.md)
