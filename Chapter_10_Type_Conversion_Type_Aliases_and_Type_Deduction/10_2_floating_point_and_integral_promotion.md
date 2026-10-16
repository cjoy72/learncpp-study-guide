# 10.2 — Floating-point and integral promotion

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.2 — Floating-point and integral promotion
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 2 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **36.6%** (Lesson 128 of 350 | **222** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.1 — Implicit type conversion](10_1_implicit_type_conversion.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.3 — Numeric conversions](10_3_numeric_conversions.md)

---

Source: [LearnCPP 10.2](https://www.learncpp.com/cpp-tutorial/floating-point-and-integral-promotion/)

---

## Key Points

- **Numeric Promotion**: Converting narrower numeric types into wider types (`int`, `unsigned int`, or `double`) that match the CPU's natural word size for fast processing.
- **Always Value-Preserving (Safe)**: Every source value is guaranteed to convert into an exact equal value in the destination type. Compilers perform promotions freely without warnings.
- **Reduces Redundancy**: Functions taking `int` or `double` automatically accept narrower types (`bool`, `char`, `short`, `float`) via promotion.
- **Two Promotion Categories**:
  1. **Floating-point promotion**:
     - `float` $\to$ `double`.
  2. **Integral promotion**:
     - `signed char` or `signed short` $\to$ `int`.
     - `unsigned char`, `char8_t`, `unsigned short` $\to$ `int` (if `int` can hold the entire range, which is true on 32-bit/64-bit systems) or `unsigned int` otherwise.
     - `char` follows `signed char` or `unsigned char` rules depending on default signedness.
     - `bool` $\to$ `int` (`false` $\to$ `0`, `true` $\to$ `1`).
- **Important Nuances**:
  - Integral promotion preserves **value**, not necessarily **signedness** (e.g., `unsigned short` promotes to signed `int` on typical 4-byte `int` systems).
  - **Not all widening conversions are promotions**: e.g., `char` $\to$ `short` and `int` $\to$ `long` are *numeric conversions*, not numeric promotions. The compiler favors promotions over conversions during function overload resolution.

---

## Code Examples

### Example 1: Floating-Point and Integral Promotions in Function Calls
```cpp
#include <iostream>

void printInt(int x)
{
    std::cout << "int: " << x << '\n';
}

void printDouble(double d)
{
    std::cout << "double: " << d << '\n';
}

int main()
{
    short s{ 3 };
    printInt(s);      // short promoted to int (3)
    printInt('a');    // char promoted to int (97)
    printInt(true);   // bool promoted to int (1)

    printDouble(4.5f); // float promoted to double (4.5)

    return 0;
}
```

---

## Exercises

### Exercise 1: Promotion vs Widening Conversion
Assuming a 32-bit `int` (4 bytes) and 64-bit `long` (8 bytes), classify each conversion below as either a **numeric promotion** or **not a numeric promotion**:
1. `float` $\to$ `double`
2. `char` $\to$ `short`
3. `unsigned short` $\to$ `int`
4. `int` $\to$ `long`
5. `bool` $\to$ `int`
6. `double` $\to$ `long double`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Numeric promotion** (floating-point promotion).
2. **Not a numeric promotion** (widening numeric conversion; target is `short`, not `int`).
3. **Numeric promotion** (integral promotion; 4-byte `int` holds all values of 2-byte `unsigned short`).
4. **Not a numeric promotion** (widening numeric conversion; `int` is already at least word-sized).
5. **Numeric promotion** (integral promotion).
6. **Not a numeric promotion** (numeric conversion; only `float` $\to$ `double` is a floating-point promotion).
</details>

---

### Exercise 2: Signedness Change During Integral Promotion
What does the following program print on a standard system with 2-byte `unsigned short` and 4-byte `int`? Why?
```cpp
#include <iostream>
#include <type_traits>

int main()
{
    unsigned short us{ 10 };
    auto promoted{ +us }; // unary + triggers integral promotion
    std::cout << std::boolalpha << std::is_signed_v<decltype(promoted)> << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:** `true`

**Explanation:** Because a 4-byte signed `int` can represent the entire range of a 2-byte `unsigned short` (`0` to `65535`), integral promotion converts `unsigned short` to signed `int`. Thus `promoted` has type `int`, which is signed (`true`), showing that integral promotion preserves value but not necessarily signedness.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (2/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[███████░░░░░░░░░░░░░] 36.6% Complete (128/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.2 — Floating-point and integral promotion**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **222 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.3 — Numeric conversions](10_3_numeric_conversions.md)
