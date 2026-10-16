# 4.3 — Object sizes and the sizeof operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.3 — Object sizes and the sizeof operator
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **23.1%** (Lesson 3 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **15.4%** (Lesson 54 of 350 | **296** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.2 — Void](4_2_void.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.4 — Signed integers](4_4_signed_integers.md)

---

Source: [LearnCPP 4.3](https://www.learncpp.com/cpp-tutorial/object-sizes-and-the-sizeof-operator/)

---

## Key Points

- **Why Object Size Matters**:
  - An object with $n$ bits can hold **$2^n$ distinct values**:
    - 1 bit -> $2^1 = 2$ values
    - 8 bits (1 byte) -> $2^8 = 256$ values
    - 16 bits (2 bytes) -> $2^{16} = 65,536$ values
    - 32 bits (4 bytes) -> $2^{32} = 4,294,967,296$ values
  - Every object must occupy **at least 1 byte** so that every object has its own distinct memory address.
- **Guaranteed Minimum Sizes vs. Typical Modern Sizes**:
  - The C++ standard only guarantees *minimum* sizes for fundamental types (because hardware architectures vary):

| Category | Type | C++ Guaranteed Minimum Size | Typical 64-bit Size |
| :--- | :--- | :--- | :--- |
| **Boolean** | `bool` | 1 byte | 1 byte |
| **Character** | `char`, `char8_t` | **Exactly 1 byte** (at least 8 bits) | 1 byte |
| **Character** | `char16_t` / `char32_t` | 2 bytes / 4 bytes | 2 bytes / 4 bytes |
| **Integral** | `short` | 2 bytes (16 bits) | 2 bytes |
| **Integral** | `int` | **2 bytes (16 bits)** | **4 bytes (32 bits)** |
| **Integral** | `long` | 4 bytes (32 bits) | 4 bytes (Windows) or 8 bytes (Linux/macOS) |
| **Integral** | `long long` | 8 bytes (64 bits) | 8 bytes |
| **Floating Point** | `float` / `double` / `long double` | 4 / 8 / 8 bytes | 4 / 8 / 8, 12, or 16 bytes |

- **The `sizeof` Operator**:
  - Unary operator that returns the size of a **type** or **variable** in **bytes** (e.g., `sizeof(int)` or `sizeof(x)`).
  - Using `sizeof(void)` (an incomplete type) is a compile error in standard C++ (with `-pedantic-errors`).
- **Performance Note**: Smaller types are not always faster! A CPU optimized for 32-bit values may process a 4-byte `int` faster than a 2-byte `short` or 1-byte `char`.

---

## Code Examples

### Example 1: Printing Type Sizes with `sizeof`
```cpp
#include <climits> // for CHAR_BIT
#include <iomanip> // for std::setw
#include <iostream>

int main()
{
    std::cout << "1 byte = " << CHAR_BIT << " bits\n\n";
    std::cout << std::left;

    std::cout << std::setw(16) << "bool:" << sizeof(bool) << " bytes\n";
    std::cout << std::setw(16) << "char:" << sizeof(char) << " bytes\n";
    std::cout << std::setw(16) << "short:" << sizeof(short) << " bytes\n";
    std::cout << std::setw(16) << "int:" << sizeof(int) << " bytes\n";
    std::cout << std::setw(16) << "long:" << sizeof(long) << " bytes\n";
    std::cout << std::setw(16) << "long long:" << sizeof(long long) << " bytes\n";
    std::cout << std::setw(16) << "float:" << sizeof(float) << " bytes\n";
    std::cout << std::setw(16) << "double:" << sizeof(double) << " bytes\n";

    int x{ 42 };
    std::cout << std::setw(16) << "variable x:" << sizeof(x) << " bytes\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Unique Values Calculation
1. How many unique values can a **4-bit** object hold?
2. How many unique values can a **10-bit** object hold?
3. Why does a `bool` occupy 1 full byte (8 bits) in memory even though it only needs to store 2 values (`0` or `1`)?

<details>
<summary><b>Solution & Explanation</b></summary>

1. $2^4 = \mathbf{16}$ unique values.
2. $2^{10} = \mathbf{1,024}$ unique values.
3. Because memory is **byte-addressable**, and the C++ standard requires every distinct object to have a unique memory address, every object must occupy at least **1 byte**.
</details>

---

### Exercise 2: Portability Trap with `int`
A developer writes a program that stores the population of a city (`50,000`) in an `int`. Why is this potentially unsafe according to the C++ standard, even if it works on their laptop? Which standard integer type guarantees at least 32 bits?

<details>
<summary><b>Solution & Explanation</b></summary>

- The C++ standard only guarantees that `int` is at least **2 bytes (16 bits)**, which has a maximum signed value of `32,767`. On a 16-bit embedded architecture, `50,000` overflows a 16-bit `int`.
- `long` (or fixed-width `std::int32_t`, covered in 4.6) is guaranteed by the standard to be at least **4 bytes (32 bits)**.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 23.1% Complete (3/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 15.4% Complete (54/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.3 — Object sizes and the sizeof operator**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **296 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.4 — Signed integers](4_4_signed_integers.md)
