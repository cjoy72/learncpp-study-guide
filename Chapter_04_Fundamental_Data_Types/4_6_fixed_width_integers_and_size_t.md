# 4.6 — Fixed-width integers and size_t

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.6 — Fixed-width integers and size_t
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **46.2%** (Lesson 6 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.3%** (Lesson 57 of 350 | **293** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.5 — Unsigned integers, and why to avoid them](4_5_unsigned_integers_and_why_to_avoid_them.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.7 — Introduction to scientific notation](4_7_introduction_to_scientific_notation.md)

---

Source: [LearnCPP 4.6](https://www.learncpp.com/cpp-tutorial/fixed-width-integers-and-size-t/)

---

## Key Points

- **Why Fixed-Width Integers Exist**: Standard types like `int` only guarantee a *minimum* size (`16` bits), which can cause overflow on 16-bit systems or waste memory when allocating millions of `int`s.
- **Fixed-Width Integers (`#include <cstdint>`)**: Guaranteed to have the exact same bit width on every architecture where they exist:

| Type | Size | Fixed Range |
| :--- | :--- | :--- |
| `std::int8_t` / `std::uint8_t` | 1 byte (8 bits) | `-128` to `127` / `0` to `255` *(Warning: treated like `char`!)* |
| `std::int16_t` / `std::uint16_t` | 2 bytes (16 bits) | `-32,768` to `32,767` / `0` to `65,535` |
| `std::int32_t` / `std::uint32_t` | 4 bytes (32 bits) | `-2,147,483,648` to `2,147,483,647` / `0` to `4,294,967,295` |
| `std::int64_t` / `std::uint64_t` | 8 bytes (64 bits) | $\approx \pm 9.22 \times 10^{18}$ / $0$ to $\approx 1.84 \times 10^{19}$ |

- **Critical Warning on `std::int8_t` and `std::uint8_t`**:
  - Most compilers alias `std::int8_t` to `signed char` and `std::uint8_t` to `unsigned char`.
  - As a result, `std::cout << myInt8` prints an **ASCII character** (`65` prints `'A'`), not a number! **Avoid 8-bit fixed-width types** — use `std::int16_t` instead.
- **Fast and Least Types (`std::int_fast#_t`, `std::int_least#_t`)**:
  - `fast`: Fastest integer type with at least `#` bits.
  - `least`: Smallest integer type with at least `#` bits.
  - **Best Practice**: **Avoid `fast` and `least` types** because their actual size varies across machines, defeating predictable fixed-width behavior.
- **Master Best Practices for Integers**:
  - **Prefer `int`** when the size doesn't matter (values always fit in a 2-byte signed range `[-32768, 32767]`).
  - **Prefer `std::int#_t`** (`std::int16_t`, `std::int32_t`, `std::int64_t`) when storing a quantity that needs a guaranteed range.
  - **Prefer `std::uint#_t`** when doing bit manipulation or intentional modulo wrap-around.
  - **Avoid**: `short`, `long`, `fast`/`least` types, `std::int8_t`/`std::uint8_t`, and unsigned types for quantities.
- **What is `std::size_t`? (`#include <cstddef>`)**:
  - The return type of the `sizeof` operator!
  - An alias for an implementation-defined **unsigned** integral type used across the Standard Library to represent byte-sizes and lengths of objects (typically 32-bit on 32-bit builds, 64-bit on 64-bit builds).

---

## Code Examples

### Example 1: Using Fixed-Width Integers and `std::size_t`
```cpp
#include <cstddef> // for std::size_t
#include <cstdint> // for std::int32_t, std::int64_t
#include <iostream>

int main()
{
    std::int32_t population{ 2'000'000 }; // Guaranteed 32-bit signed integer everywhere
    std::int64_t worldPop{ 8'000'000'000 }; // Guaranteed 64-bit signed integer

    std::size_t byteSize{ sizeof(population) }; // sizeof returns std::size_t
    std::cout << "population is " << population << " (" << byteSize << " bytes)\n";
    std::cout << "worldPop is   " << worldPop << " (" << sizeof(worldPop) << " bytes)\n";

    return 0;
}
```

### Example 2: The `std::int8_t` Character Trap
```cpp
#include <cstdint>
#include <iostream>

int main()
{
    std::int8_t score{ 65 };
    std::cout << score << '\n'; // TRAP: Prints 'A' (ASCII 65) instead of 65 on most compilers!

    std::int16_t safeScore{ 65 };
    std::cout << safeScore << '\n'; // Prints 65 reliably!
    return 0;
}
```

---

## Exercises

### Exercise 1: Choose the Best Integer Type
Following LearnCPP best practices, choose the best integer type (`int`, `std::int16_t`, `std::int32_t`, `std::int64_t`, `std::uint32_t`, or `std::size_t`) for each case:
1. A variable holding the number of days in a week (`1` to `7`), where memory size does not matter.
2. A variable holding the distance from Earth to the Sun in meters (`149,597,870,700` meters — exceeds 2 billion!).
3. A variable holding the return value of `sizeof(double)`.
4. A small counter (`0` to `100`) in an array of 50 million elements where saving memory is critical (and why shouldn't you pick `std::int8_t` without care?).

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`int`**: Size doesn't matter and `1..7` easily fits in 16 bits.
2. **`std::int64_t`**: `149,597,870,700` exceeds the 32-bit signed max (`2,147,483,647`), so a guaranteed 64-bit signed integer is required.
3. **`std::size_t`** (from `<cstddef>`): `sizeof` always returns `std::size_t`.
4. **`std::int16_t`**: `std::int8_t` is avoided by default because `std::cin` and `std::cout` treat it as a `char` rather than an integer.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 46.2% Complete (6/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 16.3% Complete (57/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.6 — Fixed-width integers and size_t**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **293 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.7 — Introduction to scientific notation](4_7_introduction_to_scientific_notation.md)
