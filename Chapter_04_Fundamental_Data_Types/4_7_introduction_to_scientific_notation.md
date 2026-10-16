# 4.7 — Introduction to scientific notation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.7 — Introduction to scientific notation
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **53.8%** (Lesson 7 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.6%** (Lesson 58 of 350 | **292** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.6 — Fixed-width integers and size_t](4_6_fixed_width_integers_and_size_t.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.8 — Floating point numbers](4_8_floating_point_numbers.md)

---

Source: [LearnCPP 4.7](https://www.learncpp.com/cpp-tutorial/introduction-to-scientific-notation/)

---

## Key Points

- **Scientific Notation Form**: $\text{significand} \times 10^{\text{exponent}}$
  - Convention: **1 non-zero digit** before the decimal point, and the remaining digits after it.
  - In C++, `e` (or `E`) means *"$\times 10$ to the power of"*:
    - `1.2e4` $= 1.2 \times 10^4 = 12,000$
    - `5.9722e24` $= 5.9722 \times 10^{24}$
    - `5e-2` $= 5 \times 10^{-2} = 0.05$
- **Significant Digits (Significant Figures)**:
  - The digits in the **significand** (the part before `e`).
  - **More significant digits = higher precision** (`3.14e0` has 3 significant digits; `3.14159e0` has 6 significant digits).
- **How to Convert Decimal to Scientific Notation**:
  1. Start with exponent $= 0$.
  2. Slide the decimal point so **1 non-zero digit** is to its left:
     - Sliding **left** by $k$ places -> **adds $+k$** to the exponent.
     - Sliding **right** by $k$ places -> **subtracts $-k$** from the exponent.
  3. Trim leading zeros (on the left).
  4. **Trailing zeros rule**:
     - If the original number **had a decimal point** (`87.0` or `34500.0`), **keep** trailing zeros (`8.70e1`, `3.45000e4`) because they indicate measurement precision!
     - If the original number **had NO decimal point** (`2100`), **drop** trailing zeros (`2.1e3`) unless told they are significant.

---

## Code Examples

### Example 1: Using Scientific Notation Literals in C++
```cpp
#include <iostream>

int main()
{
    double earthMassKg{ 5.9722e24 };      // 5.9722 * 10^24
    double electronMassKg{ 9.1093837e-31 }; // 9.1093837 * 10^-31
    double twelveThousand{ 1.2e4 };       // 12000

    std::cout << "Earth mass:      " << earthMassKg << " kg\n";
    std::cout << "Electron mass:   " << electronMassKg << " kg\n";
    std::cout << "Twelve thousand: " << twelveThousand << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Scientific Notation Conversion (Official LearnCPP Quiz)
Convert each number below to C++ `e` scientific notation and state how many **significant digits** it has:
1. `34.50`
2. `0.004000`
3. `123.005`
4. `146000` *(assume no extra knowledge about trailing zeros)*
5. `146000.001`
6. `0.0000000008`
7. `34500.0`
8. `146000` *(assuming you know the trailing zeros ARE significant)*

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`34.50`** -> **`3.450e1`** (**4** significant digits — keep trailing zero because there is a decimal point).
2. **`0.004000`** -> **`4.000e-3`** (**4** significant digits — trim leading zeros, keep trailing zeros after decimal point).
3. **`123.005`** -> **`1.23005e2`** (**6** significant digits).
4. **`146000`** -> **`1.46e5`** (**3** significant digits — drop trailing zeros when there is no decimal point).
5. **`146000.001`** -> **`1.46000001e5`** (**9** significant digits).
6. **`0.0000000008`** -> **`8e-10`** (**1** significant digit — do not add `.0`!).
7. **`34500.0`** -> **`3.45000e4`** (**6** significant digits — has a decimal point, so keep all trailing zeros!).
8. **`146000` (significant zeros)** -> **`1.46000e5`** (**6** significant digits).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 53.8% Complete (7/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 16.6% Complete (58/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.7 — Introduction to scientific notation**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **292 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.8 — Floating point numbers](4_8_floating_point_numbers.md)
