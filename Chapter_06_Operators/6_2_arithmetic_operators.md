# 6.2 — Arithmetic operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.2 — Arithmetic operators
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **22.2%** (Lesson 2 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **21.7%** (Lesson 76 of 350 | **274** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.1 — Operator precedence and associativity](6_1_operator_precedence_and_associativity.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.3 — Remainder and Exponentiation](6_3_remainder_and_exponentiation.md)

---

Source: [LearnCPP 6.2](https://www.learncpp.com/cpp-tutorial/arithmetic-operators/)

---

## Key Points

- **Unary Arithmetic Operators**:
  - **Unary minus (`-x`)**: Returns `x` multiplied by `-1`. Place immediately before operand (`-x`, not `- x`).
  - **Unary plus (`+x`)**: Returns value of `x` (redundant, rarely used).
- **Binary Arithmetic Operators**: `+` (addition), `-` (subtraction), `*` (multiplication), `/` (division), `%` (remainder).
- **Two Modes of Division (`/`)**:
  1. **Integer Division**: If **both** operands are integers, `/` drops (truncates) any fractional part (`7 / 4 == 1`, `-7 / 4 == -1`).
  2. **Floating-Point Division**: If **either or both** operands are floating-point types, `/` keeps the fraction (`7.0 / 4 == 1.75`).
  - **Tip**: To perform floating-point division with two `int` variables `x` and `y`, cast at least one operand using `static_cast<double>(x) / y`.
- **Division by Zero (`0` vs `0.0`)**:
  - **Integer division by `0`**: Causes **Undefined Behavior** (typically crashes the program).
  - **Floating-point division by `0.0`**: Implementation-defined; on IEEE 754 architectures it produces **`Inf`**, **`-Inf`**, or **`NaN`**.
- **Arithmetic Assignment Operators (Modifying Operators)**:
  - `x += y` (`x = x + y`), `x -= y`, `x *= y`, `x /= y`, `x %= y`.
  - Unlike normal arithmetic operators (which do not modify their operands), assignment (`=`, `+=`, etc.) and increment/decrement (`++`, `--`) **modify their left operand**.

---

## Code Examples

### Example 1: Integer vs Floating-Point Division with `static_cast<double>`
```cpp
#include <iostream>

int main()
{
    constexpr int x{ 7 };
    constexpr int y{ 4 };

    std::cout << "int / int       = " << x / y << '\n';                         // 1 (fraction truncated)
    std::cout << "double / int    = " << static_cast<double>(x) / y << '\n';    // 1.75
    std::cout << "int / double    = " << x / static_cast<double>(y) << '\n';    // 1.75
    std::cout << "double / double = " << static_cast<double>(x) / static_cast<double>(y) << '\n'; // 1.75

    return 0;
}
```

### Example 2: Arithmetic Assignment Operators
```cpp
#include <iostream>

int main()
{
    int score{ 10 };
    score += 5; // 15
    score *= 2; // 30
    score /= 4; // 7 (integer division!)

    std::cout << "Final score: " << score << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Division Results
What does each expression evaluate to?
1. `15 / 4`
2. `-15 / 4`
3. `static_cast<double>(15 / 4)`
4. `static_cast<double>(15) / 4`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`3`** (integer division truncates `.75`).
2. **`-3`** (integer division truncates `-.75` toward zero).
3. **`3.0`** (trap! `15 / 4` is evaluated *first* using integer division to `3`, and then `3` is cast to `double` `3.0`).
4. **`3.75`** (`15` is cast to `double` `15.0` first, triggering floating-point division `15.0 / 4`).
</details>

---

### Exercise 2: Simplify Using Arithmetic Assignment Operators
Rewrite the following statements using compound arithmetic assignment operators, and determine the final value of `x`:
```cpp
int x{ 20 };
x = x - (3 + 2);
x = x * 3;
x = x / 6;
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
int x{ 20 };
x -= 3 + 2; // x = 20 - 5 = 15 (note: -= has lower precedence than +, so 3 + 2 evaluates first!)
x *= 3;     // x = 15 * 3 = 45
x /= 6;     // x = 45 / 6 = 7
```
Final value of `x` is **`7`**.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 22.2% Complete (2/9 Lessons in Chapter 6: Operators)
[████░░░░░░░░░░░░░░░░] 21.7% Complete (76/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.2 — Arithmetic operators**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **274 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.3 — Remainder and Exponentiation](6_3_remainder_and_exponentiation.md)
