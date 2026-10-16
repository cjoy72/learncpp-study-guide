# 10.3 — Numeric conversions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.3 — Numeric conversions
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **30.0%** (Lesson 3 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **36.9%** (Lesson 129 of 350 | **221** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.2 — Floating-point and integral promotion](10_2_floating_point_and_integral_promotion.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.4 — Narrowing conversions, list initialization, and constexpr initializers](10_4_narrowing_conversions_list_initialization_and_constexpr_initializers.md)

---

Source: [LearnCPP 10.3](https://www.learncpp.com/cpp-tutorial/numeric-conversions/)

---

## Key Points

- **Numeric Conversions**: Any conversion between fundamental numeric types (`int`, `short`, `long`, `float`, `double`, `bool`, `char`) that is **not** a numeric promotion.
- **5 Categories of Numeric Conversions**:
  1. Integral $\to$ another integral type (excluding promotions, e.g., `int` $\to$ `short`, `int` $\to$ `long`, `int` $\to$ `unsigned int`).
  2. Floating-point $\to$ another floating-point type (excluding `float` $\to$ `double`, e.g., `double` $\to$ `float`, `double` $\to$ `long double`).
  3. Floating-point $\to$ integral type (e.g., `double` $\to$ `int`, truncates fraction).
  4. Integral $\to$ floating-point type (e.g., `int` $\to$ `double`).
  5. Integral or floating-point $\to$ `bool` (`0` / `0.0` $\to$ `false`, anything else $\to$ `true`).
- **3 Safety Categories**:
  1. **Value-preserving (Safe)**: Destination can represent *all* source values exactly (e.g., `int` $\to$ `long`, `short` $\to$ `double`). Round-tripping back to source restores the exact original value. No compiler warnings.
  2. **Reinterpretive (Unsafe, No Data Loss)**: Converted value may differ (modulo wrap), but round-tripping back to the source type recovers the original value (e.g., `int -5` $\to$ `unsigned int` $\to$ `int -5`). Well-defined in C++20 (two's complement). Warnings are often off by default!
  3. **Lossy (Unsafe, Data Lost)**: Precision or fractional/high bits can be permanently lost (e.g., `double 3.5` $\to$ `int 3`, `double 1.23456789` $\to$ `float 1.23457`, `long long` $\to$ `double`). Compilers usually warn on implicit lossy conversions.
- **Overflow Warning**: Converting an out-of-range value into a signed integer causes **undefined behavior** (or implementation-defined prior to C++20 / arithmetic overflow).

---

## Code Examples

### Example 1: Value-Preserving vs Reinterpretive vs Lossy Round-Trips
```cpp
#include <iostream>

int main()
{
    // 1. Value-preserving: int -> long -> int
    int v1{ static_cast<int>(static_cast<long>(42)) };
    std::cout << "Value-preserving round-trip: " << v1 << '\n'; // 42

    // 2. Reinterpretive: int (-5) -> unsigned int (huge) -> int (-5)
    unsigned int u{ static_cast<unsigned int>(-5) };
    int v2{ static_cast<int>(u) };
    std::cout << "Reinterpretive unsigned: " << u << ", round-trip: " << v2 << '\n'; // -5

    // 3. Lossy: double (3.5) -> int (3) -> double (3.0)
    double d1{ static_cast<double>(static_cast<int>(3.5)) };
    std::cout << "Lossy fraction round-trip: " << d1 << '\n'; // 3

    // 4. Lossy precision: long long -> double -> long long
    long long big{ 10000000000000001LL };
    long long bigRoundTrip{ static_cast<long long>(static_cast<double>(big)) };
    std::cout << "Lossy precision round-trip: " << bigRoundTrip << '\n'; // 10000000000000000

    return 0;
}
```

---

## Exercises

### Exercise 1: Classify Numeric Conversion Safety
Classify each numeric conversion (assuming 32-bit `int`, 64-bit `long long`, 32-bit `float`, 64-bit `double`) as **Value-preserving**, **Reinterpretive**, or **Lossy**:
1. `int` $\to$ `double`
2. `long long` $\to$ `double`
3. `int` $\to$ `unsigned int`
4. `double` $\to$ `int`
5. `double` $\to$ `float`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Value-preserving**: A 64-bit `double` has 53 bits of significand precision, which can represent every 32-bit `int` value exactly.
2. **Lossy**: A 64-bit `long long` requires 63 value bits, exceeding `double`'s 53-bit significand precision (e.g., `10000000000000001LL` loses its last digit).
3. **Reinterpretive**: Negative `int` values wrap modulo $2^{32}$, changing their value, though no bits/information are permanently lost if cast back to `int`.
4. **Lossy**: Fractional parts are truncated (`3.9` $\to$ `3`), and large `double` values can overflow `int`.
5. **Lossy**: `double` (~16 significant digits) loses precision when converted to `float` (~7 significant digits).
</details>

---

### Exercise 2: Predict the Output
What does the following code output, and why?
```cpp
#include <iomanip>
#include <iostream>

int main()
{
    int a = 7.9;
    bool b = -0.5;
    float f = 0.123456789;

    std::cout << a << ' ' << std::boolalpha << b << ' '
              << std::setprecision(9) << f << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:** `7 true 0.123456791`

**Explanation:**
- `int a = 7.9;` truncates the `.9` fraction, storing `7`.
- `bool b = -0.5;` converts any non-zero floating-point value to `true`.
- `float f = 0.123456789;` loses precision because `float` only guarantees ~7 significant digits, rounding the 9th digit to `0.123456791`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 30.0% Complete (3/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[███████░░░░░░░░░░░░░] 36.9% Complete (129/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.3 — Numeric conversions**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **221 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.4 — Narrowing conversions, list initialization, and constexpr initializers](10_4_narrowing_conversions_list_initialization_and_constexpr_initializers.md)
