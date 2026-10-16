# 4.8 — Floating point numbers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.8 — Floating point numbers
> - **Chapter Progress:** `[████████████░░░░░░░░]` **61.5%** (Lesson 8 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.9%** (Lesson 59 of 350 | **291** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.7 — Introduction to scientific notation](4_7_introduction_to_scientific_notation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.9 — Boolean values](4_9_boolean_values.md)

---

Source: [LearnCPP 4.8](https://www.learncpp.com/cpp-tutorial/floating-point-numbers/)

---

## Key Points

- **Floating-Point Types**: Hold real numbers with fractional parts (`3.14`, `-0.005`) or very large/small magnitudes. **Always signed**.

| Type | Typical Size (IEEE 754) | Precision (Significant Digits) | Notes |
| :--- | :--- | :--- | :--- |
| **`float`** | 4 bytes | **6–9** digits (typically 7) | Single-precision; use `f` suffix on literals (`5.0f`). |
| **`double`** | 8 bytes | **15–18** digits (typically 16) | Double-precision; **default for floating-point literals (`5.0`)**. |
| **`long double`** | 8, 12, or 16 bytes | 15, 18, or 33+ digits | Platform-dependent; **avoid `long double`**. |

- **Best Practices**:
  1. **Favor `double` over `float`** unless memory is extremely tight (`float` only has ~7 digits of precision and suffers from rapid rounding errors).
  2. **Always include a decimal point in floating-point literals** (`5.0`, not `5`), and use the `f` suffix for `float` (`5.0f`).
- **Printing & Precision (`std::cout` and `std::setprecision`)**:
  - By default, `std::cout` prints floating-point numbers with up to **6 significant digits** (and drops `.0` on whole numbers like `5.0` -> `5`).
  - Override output precision using `std::setprecision(n)` from `<iomanip>` (it is *sticky* and stays active until changed).
- **Rounding Errors**:
  - Because computers store numbers in binary (base 2), simple decimal fractions like **`0.1`** are infinite repeating fractions in binary (`0.0001100110011...`)!
  - In a `double` (16 digits of precision), `0.1` is stored as approximately `0.10000000000000001`.
  - Adding `0.1` ten times yields `0.99999999999999989`, **NOT** `1.0`!
  - **Key Insight**: Never assume floating-point numbers are exact, avoid direct `==` comparisons on computed floats/doubles, and avoid using floating-point types for currency/financial math (store cents as integers instead!).
- **Special IEEE 754 Values (`Inf`, `-Inf`, `NaN`, `-0.0`)**:
  - `5.0 / 0.0` -> `+inf` (positive infinity)
  - `-5.0 / 0.0` -> `-inf` (negative infinity)
  - `0.0 / 0.0` -> `nan` (*Not a Number*)

---

## Code Examples

### Example 1: Demonstrating `float` vs `double` Precision and `0.1` Rounding Error
```cpp
#include <iomanip> // for std::setprecision()
#include <iostream>

int main()
{
    std::cout << std::setprecision(17); // Show 17 significant digits

    // 1. float (approx 7 digits accurate) vs double (approx 16 digits accurate):
    std::cout << "float:  " << 3.333333333333333333f << '\n';
    std::cout << "double: " << 3.333333333333333333 << '\n';

    // 2. The 0.1 binary rounding error:
    double d1{ 1.0 };
    double d2{ 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 };
    std::cout << "d1 =    " << d1 << '\n';
    std::cout << "d2 =    " << d2 << '\n'; // 0.99999999999999989 (NOT 1.0!)

    return 0;
}
```

### Example 2: Special IEEE 754 Values (`inf`, `-inf`, `nan`)
```cpp
#include <iostream>

int main()
{
    double zero{ 0.0 };

    std::cout << "5.0 / 0.0  = " << 5.0 / zero << '\n';  // inf
    std::cout << "-5.0 / 0.0 = " << -5.0 / zero << '\n'; // -inf
    std::cout << "0.0 / 0.0  = " << zero / zero << '\n'; // nan

    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Precision Loss
What happens in the following program, and why doesn't it print `123456789`? How do you fix it?
```cpp
#include <iomanip>
#include <iostream>

int main()
{
    float f{ 123456789.0f };
    std::cout << std::setprecision(9);
    std::cout << f << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Output**: Prints `123456792` instead of `123456789`!
- **Why**: `123456789.0f` has **9** significant digits, but a 4-byte `float` only has ~7 significant digits of precision, resulting in a rounding error on the last digits.
- **Fix**: Change `float f{ 123456789.0f };` to `double f{ 123456789.0 };` (since `double` has 15–18 significant digits of precision).
</details>

---

### Exercise 2: Default `std::cout` Formatting
Without `std::setprecision`, what does `std::cout` print for each line below?
1. `std::cout << 7.0 << '\n';`
2. `std::cout << 123.456789 << '\n';`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`7`** (by default, `std::cout` drops `.0` if the fractional part is zero).
2. **`123.457`** (by default, `std::cout` displays at most **6 significant digits**, rounding `123.456789` to 6 significant figures).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 61.5% Complete (8/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 16.9% Complete (59/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.8 — Floating point numbers**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **291 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.9 — Boolean values](4_9_boolean_values.md)
