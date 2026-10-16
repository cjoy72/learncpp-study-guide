# 9.3 — Common semantic errors in C++

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.3 — Common semantic errors in C++
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 3 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **34.9%** (Lesson 122 of 350 | **228** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.2 — Code coverage](9_2_code_coverage.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.4 — Detecting and handling errors](9_4_detecting_and_handling_errors.md)

---

Source: [LearnCPP 9.3](https://www.learncpp.com/cpp-tutorial/common-semantic-errors-in-c/)

---

## Key Points

- **Syntax vs. Semantic Errors**: **Syntax errors** violate C++ grammar rules and are caught by the compiler. **Semantic errors** are valid C++ that does not do what the programmer intended.
- **9 Most Common Semantic Errors in C++**:
  1. **Conditional logic errors**: Using the wrong relational operator (e.g., `>=` instead of `>` or `>` instead of `<` in a loop condition).
  2. **Infinite loops**: Forgetting to update the loop counter, or using an `unsigned int` counter with `count >= 0`.
  3. **Off-by-one errors**: Iterating one too many or one too few times (`<` vs. `<=`).
  4. **Incorrect operator precedence**: e.g., `if (!x > y)` evaluates as `(!x) > y` because `!` has higher precedence than `>`. Always parenthesize `!(x > y)` or mixed `&&` / `||`.
  5. **Floating-point precision issues**: Using `==` or `!=` on computed floating-point numbers (e.g., `0.1 + ... + 0.1 == 1.0` is `false` due to rounding).
  6. **Accidental integer division**: `5 / 3` produces `1` instead of `1.66667` when both operands are integers. Use `static_cast<double>(x) / y`.
  7. **Accidental null statements**: `if (c == 'y');` detaches the body so it runs unconditionally.
  8. **Missing compound statement `{}`**: Indenting multiple lines under `if`, `else`, or a loop without `{}` braces.
  9. **Assignment (`=`) instead of equality (`==`) in a conditional**: `if (c = 'y')` assigns `'y'` to `c` and evaluates to `true`.
  10. **Forgetting `()` on a function call**: `std::cout << getValue;` converts the function address to `bool` (`1`) instead of calling `getValue()`.

---

## Code Examples

### Example 1: Precedence, Integer Division, and Function Call Pitfalls Fixed
```cpp
#include <iostream>

int getValue()
{
    return 5;
}

int main()
{
    int x{ 5 };
    int y{ 7 };

    // 1. Parenthesize !(x > y) so ! doesn't bind to x alone
    if (!(x > y))
        std::cout << x << " is not greater than " << y << '\n';

    // 2. Cast to double to avoid integer division truncation
    std::cout << x << " / " << y << " = " << static_cast<double>(x) / y << '\n';

    // 3. Include () to call getValue() instead of printing function pointer as bool (1)
    std::cout << "getValue() = " << getValue() << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Semantic Errors
Identify the semantic error in each snippet below and state what it actually prints:
```cpp
// Snippet A
int a{ 5 }, b{ 7 };
if (!a > b)
    std::cout << "A1\n";
else
    std::cout << "A2\n";

// Snippet B
int getTen() { return 10; }
// inside main():
std::cout << getTen << '\n';
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet A**: Prints **`A2`**. Logical NOT (`!`) has higher precedence than `>`, so `!a > b` evaluates as `(!5) > 7` $\rightarrow$ `0 > 7` (`false`). Fix: `if (!(a > b))` or `if (a <= b)`.
- **Snippet B**: Prints **`1`** (or a hex address). Missing parentheses on `getTen` yields a function pointer, which implicitly converts to non-null `bool` `true` (`1`). Fix: `getTen()`.
</details>

---

### Exercise 2: Floating-Point Accumulation Pitfall
Why does the following code print `"not equal"`?
```cpp
double d{ 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1 };
if (d == 1.0)
    std::cout << "equal\n";
else
    std::cout << "not equal\n";
```

<details>
<summary><b>Solution & Explanation</b></summary>

`0.1` cannot be represented exactly in binary floating-point, so adding `0.1` ten times accumulates tiny binary rounding errors, producing a number slightly less than `1.0` (`0.99999999999999989`), causing exact equality `d == 1.0` to evaluate to `false`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 42.9% Complete (3/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 34.9% Complete (122/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.3 — Common semantic errors in C++**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **228 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.4 — Detecting and handling errors](9_4_detecting_and_handling_errors.md)
