# 6.x — Chapter 6 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.x — Chapter 6 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 9 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **23.7%** (Lesson 83 of 350 | **267** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.8 — Logical operators](6_8_logical_operators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [O.1 — Bit flags and bit manipulation via std::bitset](../Chapter_O_Bit_Manipulation/O_1_bit_flags_and_bit_manipulation_via_std_bitset.md)

---

Source: [LearnCPP 6.x](https://www.learncpp.com/cpp-tutorial/chapter-6-summary-and-quiz/)

---

## Chapter Summary

- **Precedence & Associativity**: Dictates grouping of operators and operands. Parenthesize whenever precedence might be ambiguous, except for obvious arithmetic and direct assignments.
- **Order of Evaluation**: Is generally unspecified in C++! Never depend on function argument evaluation order or modify a variable multiple times in the same expression.
- **Arithmetic Operators**: `+`, `-`, `*`, `/`, `%`. Remainder `%` works only on integers.
- **Increment/Decrement**: Strongly prefer prefix `++x` and `--x` over postfix.
- **Comma Operator**: Evaluates left operand, then right operand, returning the right. Avoid in regular code.
- **Conditional Operator (`?:`)**: Ternary operator yielding a value. Always parenthesize inside `<<` output.
- **Relational & Floating-Point**: Never use direct `==` or `!=` on floating-point numbers; use epsilon comparisons.
- **Logical Operators**: `!`, `&&`, `||`. Short-circuiting guarantees skipped evaluation of right operand when the outcome is already determined.

---

## Comprehensive Chapter Quiz

### Question 1 (Official LearnCPP Quiz)
Complete the program below by implementing:
1. `std::string_view getQuantityPhrase(int quantity)`:
   - `< 0` => `"negative"`
   - `0` => `"no"`
   - `1` => `"a single"`
   - `2` => `"a couple of"`
   - `3` => `"a few"`
   - `> 3` => `"many"`
2. `std::string_view getApplesPluralized(int quantity)`:
   - `1` => `"apple"`
   - otherwise => `"apples"` (Use the conditional operator `?:`)

```cpp
#include <iostream>
#include <string_view>

// Write getQuantityPhrase() here

// Write getApplesPluralized() here

int main()
{
    constexpr int maryApples { 3 };
    std::cout << "Mary has " << getQuantityPhrase(maryApples) << ' ' << getApplesPluralized(maryApples) << ".\n";

    std::cout << "How many apples do you have? ";
    int numApples{};
    std::cin >> numApples;

    std::cout << "You have " << getQuantityPhrase(numApples) << ' ' << getApplesPluralized(numApples) << ".\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

constexpr std::string_view getQuantityPhrase(int quantity)
{
    if (quantity < 0)
        return "negative";
    if (quantity == 0)
        return "no";
    if (quantity == 1)
        return "a single";
    if (quantity == 2)
        return "a couple of";
    if (quantity == 3)
        return "a few";

    return "many";
}

constexpr std::string_view getApplesPluralized(int quantity)
{
    return (quantity == 1) ? "apple" : "apples";
}

int main()
{
    constexpr int maryApples { 3 };
    std::cout << "Mary has " << getQuantityPhrase(maryApples) << ' ' << getApplesPluralized(maryApples) << ".\n";

    std::cout << "How many apples do you have? ";
    int numApples{};
    std::cin >> numApples;

    std::cout << "You have " << getQuantityPhrase(numApples) << ' ' << getApplesPluralized(numApples) << ".\n";

    return 0;
}
```

**Explanation**:
- `getQuantityPhrase` checks boundary conditions and returns clean string literals as `std::string_view`.
- `getApplesPluralized` uses the conditional operator `?:` to concisely return singular or plural forms depending on whether `quantity == 1`.
</details>

---

### Question 2: Precedence & Side Effects
What is the output of the following code snippet?
```cpp
int x{ 2 };
int y{ (x++ > 2) ? 10 : 20 };
std::cout << x << ' ' << y << '\n';
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**: `3 20`

**Explanation**:
1. `x++ > 2`: Postfix `x++` evaluates to the current value of `x` (`2`).
2. The condition `2 > 2` is `false`.
3. After evaluating `x++`, `x` becomes `3`.
4. Because the condition is `false`, the false branch (`20`) is evaluated and assigned to `y`.
5. Therefore, `x` is `3` and `y` is `20`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (9/9 Lessons in Chapter 6: Operators)
[█████░░░░░░░░░░░░░░░] 23.7% Complete (83/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.x — Chapter 6 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **267 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [O.1 — Bit flags and bit manipulation via std::bitset](../Chapter_O_Bit_Manipulation/O_1_bit_flags_and_bit_manipulation_via_std_bitset.md)
