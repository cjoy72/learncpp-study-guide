# 6.3 — Remainder and Exponentiation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.3 — Remainder and Exponentiation
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 3 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **22.0%** (Lesson 77 of 350 | **273** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.2 — Arithmetic operators](6_2_arithmetic_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.4 — Increment/decrement operators, and side effects](6_4_increment_decrement_operators_and_side_effects.md)

---

Source: [LearnCPP 6.3](https://www.learncpp.com/cpp-tutorial/remainder-and-exponentiation/)

---

## Key Points

- **The Remainder Operator (`operator%`)**:
  - Returns the **remainder** after integer division (`7 / 4 = 1` remainder `3`, so `7 % 4 == 3`).
  - **Only works with integer operands!**
  - When the second number is larger than the first (`2 % 4`), integer division is `0`, so the remainder is the first number (`2`).
  - **Divisibility Check**: `x` is evenly divisible by `y` if **`(x % y) == 0`**.
- **Remainder with Negative Numbers**:
  - In C++, **`x % y` always takes the sign of the first operand `x`** (`-6 % 4 == -2`, whereas `6 % -4 == 2`).
  - **Critical Pitfall**: Testing odd numbers with `(x % 2) == 1` **fails for negative odd numbers** because `-5 % 2` is `-1`!
  - **Best Practice**: Always compare the result of `operator%` against **`0`** (`(x % 2) != 0` for odd, `(x % 2) == 0` for even).
- **Exponentiation in C++**:
  - C++ has **no exponent operator** (`^` is Bitwise XOR, **not** exponentiation!).
  - For floating-point exponentiation, `#include <cmath>` and use **`std::pow(base, exp)`** (takes and returns `double`; subject to floating-point rounding errors).
  - For exact **integer exponentiation**, write a custom `powint()` function (e.g., exponentiation by squaring) and beware that integer powers overflow very quickly!

---

## Code Examples

### Example 1: Safe Divisibility & Odd/Even Checks with `%`
```cpp
#include <iostream>

constexpr bool isOdd(int x)
{
    return (x % 2) != 0; // Works for BOTH positive (5 % 2 == 1) and negative (-5 % 2 == -1) odd ints!
}

int main()
{
    std::cout << std::boolalpha;
    std::cout << "-6 % 4 = " << (-6 % 4) << '\n'; // -2 (sign of left operand)
    std::cout << "6 % -4 = " << (6 % -4) << '\n'; // 2  (sign of left operand)
    std::cout << "isOdd(-5): " << isOdd(-5) << '\n'; // true

    return 0;
}
```

### Example 2: Floating-Point `std::pow` vs Integer `powint`
```cpp
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iostream>

constexpr std::int64_t powint(std::int64_t base, int exp)
{
    assert(exp >= 0 && "powint: exp parameter has negative value");
    if (base == 0)
        return (exp == 0) ? 1 : 0;

    std::int64_t result{ 1 };
    while (exp > 0)
    {
        if (exp & 1)
            result *= base;
        exp /= 2;
        base *= base;
    }
    return result;
}

int main()
{
    double d{ std::pow(3.0, 4.0) }; // 81.0 (double)
    constexpr std::int64_t i{ powint(7, 12) }; // 13841287201 (exact 64-bit integer at compile-time)

    std::cout << d << ' ' << i << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Expression Evaluation (Official LearnCPP Quiz #1)
What does the following expression evaluate to?
```cpp
6 + 5 * 4 % 3
```

<details>
<summary><b>Solution & Explanation</b></summary>

**`8`**
- `*` and `%` (Level 5, `L->R`) have higher precedence than `+` (Level 6).
- Grouping: `6 + ((5 * 4) % 3)` $\rightarrow$ `6 + (20 % 3)` $\rightarrow$ `6 + 2` $\rightarrow$ **`8`**.
</details>

---

### Exercise 2: Write `isEven()` (Official LearnCPP Quiz #2)
Write a program that asks the user to input an integer, and tells the user whether the number is even or odd. Write a `constexpr` function called `isEven()` that returns `true` if an integer passed to it is even, and `false` otherwise. Use the remainder operator to test whether the integer parameter is even. Make sure `isEven()` works with both positive and negative numbers.
Sample output:
```text
Enter an integer: 5
5 is odd
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

constexpr bool isEven(int x)
{
    // Return the boolean comparison directly (no redundant if/else needed!)
    return (x % 2) == 0;
}

int main()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;

    if (isEven(x))
        std::cout << x << " is even\n";
    else
        std::cout << x << " is odd\n";

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (3/9 Lessons in Chapter 6: Operators)
[████░░░░░░░░░░░░░░░░] 22.0% Complete (77/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.3 — Remainder and Exponentiation**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **273 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.4 — Increment/decrement operators, and side effects](6_4_increment_decrement_operators_and_side_effects.md)
