# 4.4 — Signed integers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.4 — Signed integers
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **30.8%** (Lesson 4 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **15.7%** (Lesson 55 of 350 | **295** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.3 — Object sizes and the sizeof operator](4_3_object_sizes_and_the_sizeof_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.5 — Unsigned integers, and why to avoid them](4_5_unsigned_integers_and_why_to_avoid_them.md)

---

Source: [LearnCPP 4.4](https://www.learncpp.com/cpp-tutorial/signed-integers/)

---

## Key Points

- **Signed Integers**: Hold negative whole numbers, `0`, and positive whole numbers.
  - Standard integer types are **signed by default**.
  - **Best Practice**: Write `short`, `int`, `long`, `long long`. Omit the redundant `signed` prefix and `int` suffix (don't write `signed short int`).
- **Signed Integer Ranges ($n$-bit Two's Complement)**:
  - Formula: **$-(2^{n-1})$ to $2^{n-1} - 1$** (negative side has 1 extra value because `0` uses one non-negative pattern).

| Size | Range |
| :--- | :--- |
| **8-bit signed** | `-128` to `127` |
| **16-bit signed** | `-32,768` to `32,767` |
| **32-bit signed** | `-2,147,483,648` to `2,147,483,647` (~$\pm 2.14$ billion) |
| **64-bit signed** | `-9,223,372,036,854,775,808` to `9,223,372,036,854,775,807` |

- **Signed Integer Overflow**:
  - Occurs when an operation or assignment produces a value outside the type's representable range.
  - **Critical Rule**: Signed integer overflow causes **Undefined Behavior (UB)** in C++!
- **Integer Division**:
  - Dividing two integers (`8 / 5`) **always** produces an integer quotient by **dropping (truncating) the fractional part** — it does **NOT** round!
  - Example: `8 / 5` evaluates to `1` (drops `.6`); `-8 / 5` evaluates to `-1`.

---

## Code Examples

### Example 1: Signed Integer Overflow (Undefined Behavior)
```cpp
#include <iostream>

int main()
{
    // Assuming 4-byte (32-bit) int:
    int x{ 2'147'483'647 }; // Maximum 32-bit signed int value (C++14 allows ' as digit separator)
    std::cout << "Max int: " << x << '\n';

    // x = x + 1; // WARNING: Signed integer overflow -> Undefined Behavior (often wraps to -2147483648)!

    return 0;
}
```

### Example 2: Integer Division Truncates Fractional Parts
```cpp
#include <iostream>

int main()
{
    std::cout << "20 / 4  = " << 20 / 4 << '\n';  // Prints 5
    std::cout << "8 / 5   = " << 8 / 5 << '\n';   // 1.6 -> drops .6 -> prints 1 (NOT rounded to 2!)
    std::cout << "-8 / 5  = " << -8 / 5 << '\n';  // -1.6 -> drops .6 -> prints -1

    return 0;
}
```

---

## Exercises

### Exercise 1: Range and Division Quiz (Official LearnCPP Quiz)
1. What is the range of a **5-bit signed integer**?
2. What is the result of `13 / 5`?
3. What is the result of `-13 / 5`?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Range of 5-bit signed integer**: **$-16$ to $15$**.
   - Formula: $-(2^{5-1}) = -16$ to $2^{5-1} - 1 = 15$ (32 total values: 16 negative `[-16..-1]`, plus `0`, plus 15 positive `[1..15]`).
2. **`13 / 5`**: **`2`** ($13 / 5 = 2.6$, fractional `.6` is dropped).
3. **`-13 / 5`**: **`-2`** ($-13 / 5 = -2.6$, fractional `.6` is dropped).
</details>

---

### Exercise 2: Spot the Overflow & Naming Issues
Rewrite the declarations below using C++ best-practice type names, and identify which initialization causes overflow (assuming `short` is 16 bits):
```cpp
signed short int a{ 30000 };
signed short int b{ 40000 };
signed long long int c{ 5000000000 };
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
short a{ 30000 };           // Valid: fits in 16-bit signed range (-32,768 to 32,767)
int b{ 40000 };             // Changed short -> int (or std::int32_t) because 40,000 overflows 16-bit short!
long long c{ 5000000000 };  // Valid: fits in 64-bit signed long long
```

**Explanation:**
- Omit redundant `signed` and `int` keywords on `short`, `long`, and `long long`.
- `40,000` exceeds `32,767` (the max value of a 16-bit signed `short`), causing a narrowing conversion error with `{}` brace initialization or overflow.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 30.8% Complete (4/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 15.7% Complete (55/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.4 — Signed integers**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **295 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.5 — Unsigned integers, and why to avoid them](4_5_unsigned_integers_and_why_to_avoid_them.md)
