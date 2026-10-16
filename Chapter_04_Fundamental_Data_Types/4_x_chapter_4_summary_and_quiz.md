# 4.x — Chapter 4 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.x — Chapter 4 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 13 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **18.3%** (Lesson 64 of 350 | **286** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.12 — Introduction to type conversion and static_cast](4_12_introduction_to_type_conversion_and_static_cast.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.1 — Constant variables (named constants)](../Chapter_05_Constants_and_Strings/5_1_constant_variables_named_constants.md)

---

Source: [LearnCPP 4.x](https://www.learncpp.com/cpp-tutorial/chapter-4-summary-and-quiz/)

---

## Chapter 4 Quick Reference Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **Bit & Byte** | **Bit**: `0` or `1`. **Byte**: smallest addressable memory unit (8 bits). $n$ bits hold $2^n$ distinct values. |
| **`void`** | Incomplete type meaning "no type". Used for non-value returning functions (`void func()`). Don't use `(void)` for empty parameter lists. |
| **`sizeof` & `std::size_t`** | `sizeof(type)` or `sizeof(var)` returns size in bytes as `std::size_t` (unsigned integral type in `<cstddef>`). |
| **Signed Integers** | `short` (min 16b), `int` (min 16b, usually 32b), `long` (min 32b), `long long` (min 64b). Range: $-2^{n-1}$ to $2^{n-1}-1$. **Signed overflow is Undefined Behavior!** Integer division drops fractions (`8 / 5 == 1`). |
| **Unsigned Integers** | Range $0$ to $2^n-1$. Overflow wraps modulo $2^n$. **Avoid for quantities** and never mix signed & unsigned! |
| **Fixed-Width Integers** | `<cstdint>`: `std::int16_t`, `std::int32_t`, `std::int64_t`. Avoid `std::int8_t`/`std::uint8_t` (behave like `char`) and `fast`/`least` types. |
| **Scientific Notation** | $\text{significand} \times 10^{\text{exponent}}$ (`1.2e4`, `5e-2`). Digits in significand = **significant digits** (precision). |
| **Floating Point** | `float` (4B, ~7 digits, `f` suffix) and `double` (8B, ~16 digits, default). **Favor `double`**. Beware binary rounding errors (`0.1` is not exact!). |
| **`bool`** | `true` (`1`) or `false` (`0`). Use `std::boolalpha` to print/input `"true"`/`"false"`. Non-zero numbers convert to `true`. |
| **`if` / `else`** | Conditional execution (`if (cond) ... else if (cond2) ... else ...`). Return boolean conditions directly (`return a >= b;`). |
| **`char`** | 1 byte, holds single ASCII character (`'a'` = 97, `'0'` = 48). Escape sequences use `\` (`'\n'`, `'\t'`). Never use multicharacter literals (`'/n'`). Use `std::cin.get(ch)` to read whitespace. |
| **`static_cast<T>(expr)`** | Explicit type conversion (`static_cast<int>(5.5)` -> `5`; `static_cast<int>('a')` -> `97`). Does not modify the original variable. |

---

## Official LearnCPP Chapter 4 Quiz

### Quiz Question 1: Choose the Appropriate Data Type
Pick the best data type for each scenario (if integer, pick `int` when size doesn't matter, or a specific fixed-width `std::int#_t` when size/range matters):
1. The age of the user in years (size not important)
2. Whether the user wants the application to check for updates
3. $\pi$ (`3.14159265`)
4. The number of pages in a textbook (size not important)
5. The length of a couch in feet, to 2 decimal places (assume size IS important)
6. How many times you've blinked since you were born (in the millions)
7. A user selecting an option from a menu by letter
8. The year someone was born (assume size IS important)

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

1. **`int`** (size isn't important, fits easily in 16 bits).
2. **`bool`** (`true` or `false`).
3. **`double`** (default floating-point type with ~16 digits of precision).
4. **`int`** (fewer than 32,767 pages, size isn't important).
5. **`float`** (only needs ~3–4 significant digits, and size is important so 4-byte `float` saves half the space of 8-byte `double`).
6. **`std::int32_t`** (millions exceed the 16-bit guaranteed minimum of `int` (`32,767`), so we need a guaranteed 32-bit signed integer).
7. **`char`** (single character).
8. **`std::int16_t`** (years like `2026` or `-500` BC fit in `[-32768, 32767]` and size is important).
</details>

---

### Quiz Question 2: Floating-Point Four-Function Calculator
Write a program where:
- The user is asked to enter 2 floating-point numbers (use `double`).
- The user is then asked to enter one mathematical symbol: `+`, `-`, `*`, or `/`.
- The program computes and prints the answer (`6.2 * 5 is 31`). If the user enters an invalid symbol, the program should print nothing (use an early return!).

<details>
<summary><b>Solution & Explanation (Question 2)</b></summary>

```cpp
#include <iostream>

double getDouble()
{
    std::cout << "Enter a double value: ";
    double x{};
    std::cin >> x;
    return x;
}

char getOperator()
{
    std::cout << "Enter +, -, *, or /: ";
    char operation{};
    std::cin >> operation;
    return operation;
}

void printResult(double x, char operation, double y)
{
    double result{};

    if (operation == '+')
        result = x + y;
    else if (operation == '-')
        result = x - y;
    else if (operation == '*')
        result = x * y;
    else if (operation == '/')
        result = x / y;
    else
        return; // Early return on invalid operator: prints nothing!

    std::cout << x << ' ' << operation << ' ' << y << " is " << result << '\n';
}

int main()
{
    double x{ getDouble() };
    double y{ getDouble() };
    char operation{ getOperator() };

    printResult(x, operation, y);

    return 0;
}
```
</details>

---

### Quiz Question 3 (Extra Credit): Falling Ball Simulation
Write a program to simulate a ball dropped off a tower:
- Ask the user for the height of the tower in meters (`double`).
- Assume gravity is `9.8` $\text{m/s}^2$ and initial velocity is `0`.
- Output the height of the ball above the ground after `0`, `1`, `2`, `3`, `4`, and `5` seconds using:
  $$\text{distance fallen} = \frac{\text{gravity} \times \text{seconds}^2}{2.0}$$
- The ball should not go underneath the ground (if height $\le 0.0$, report that the ball is on the ground).

<details>
<summary><b>Solution & Explanation (Question 3)</b></summary>

```cpp
#include <iostream>

double getTowerHeight()
{
    std::cout << "Enter the height of the tower in meters: ";
    double towerHeight{};
    std::cin >> towerHeight;
    return towerHeight;
}

double calculateBallHeight(double towerHeight, int seconds)
{
    double gravity{ 9.8 };
    double fallDistance{ gravity * (seconds * seconds) / 2.0 };
    double ballHeight{ towerHeight - fallDistance };

    if (ballHeight < 0.0)
        return 0.0;

    return ballHeight;
}

void printBallHeight(double ballHeight, int seconds)
{
    if (ballHeight > 0.0)
        std::cout << "At " << seconds << " seconds, the ball is at height: " << ballHeight << " meters\n";
    else
        std::cout << "At " << seconds << " seconds, the ball is on the ground.\n";
}

void calculateAndPrintBallHeight(double towerHeight, int seconds)
{
    double ballHeight{ calculateBallHeight(towerHeight, seconds) };
    printBallHeight(ballHeight, seconds);
}

int main()
{
    double towerHeight{ getTowerHeight() };

    calculateAndPrintBallHeight(towerHeight, 0);
    calculateAndPrintBallHeight(towerHeight, 1);
    calculateAndPrintBallHeight(towerHeight, 2);
    calculateAndPrintBallHeight(towerHeight, 3);
    calculateAndPrintBallHeight(towerHeight, 4);
    calculateAndPrintBallHeight(towerHeight, 5);

    return 0;
}
```

**Explanation:**
- Separating `getTowerHeight()`, `calculateBallHeight()`, `printBallHeight()`, and `calculateAndPrintBallHeight()` keeps each function focused on a single job.
- Notice we use `2.0` (a `double` literal) and `0.0` so all floating-point expressions match types without unnecessary implicit conversions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (13/13 Lessons in Chapter 4: Fundamental Data Types)
[████░░░░░░░░░░░░░░░░] 18.3% Complete (64/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.x — Chapter 4 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **286 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [5.1 — Constant variables (named constants)](../Chapter_05_Constants_and_Strings/5_1_constant_variables_named_constants.md)
