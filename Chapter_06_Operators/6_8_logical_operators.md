# 6.8 — Logical operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.8 — Logical operators
> - **Chapter Progress:** `[██████████████████░░]` **88.9%** (Lesson 8 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **23.4%** (Lesson 82 of 350 | **268** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.7 — Relational operators and floating point comparisons](6_7_relational_operators_and_floating_point_comparisons.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.x — Chapter 6 summary and quiz](6_x_chapter_6_summary_and_quiz.md)

---

Source: [LearnCPP 6.8](https://www.learncpp.com/cpp-tutorial/logical-operators/)

---

## Key Points

- **The Three Logical Operators**:
  - `!` (Logical NOT): Level 3, Right-to-Left. Flips `true` to `false` and vice versa.
  - `&&` (Logical AND): Level 14, Left-to-Right. Returns `true` only if both operands are `true`.
  - `||` (Logical OR): Level 15, Left-to-Right. Returns `true` if at least one operand is `true`.
- **Precedence Note**:
  - `&&` has higher precedence than `||`! Just like multiplication before addition, `a || b && c` is evaluated as `a || (b && c)`.
- **Short-Circuit Evaluation**:
  - For `&&`: If the left operand is `false`, the right operand is **skipped entirely** because the result is guaranteed to be `false`.
  - For `||`: If the left operand is `true`, the right operand is **skipped entirely** because the result is guaranteed to be `true`.
  - **Side-effect hazard**: Never put expressions with side effects (like `++x` or function calls that mutate state) inside right operands of `&&` or `||`!
- **De Morgan's Laws**:
  - `!(A && B)` is logically equivalent to `!A || !B`.
  - `!(A || B)` is logically equivalent to `!A && !B`.

---

## Code Examples

### Example 1: Short-Circuiting and Guard Conditions
```cpp
#include <iostream>

bool printTrue()
{
    std::cout << "printTrue called\n";
    return true;
}

int main()
{
    // The right operand is NEVER evaluated because the left operand is false!
    if (false && printTrue())
    {
        // Not reached
    }

    // Safe null/zero check using short-circuiting:
    int divisor{ 0 };
    int num{ 10 };

    if (divisor != 0 && (num / divisor > 2)) // Division by zero is avoided!
    {
        std::cout << "Condition met\n";
    }
    else
    {
        std::cout << "Safe: division by zero prevented by short-circuit.\n";
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Short-Circuit Evaluation Tracing (Official LearnCPP Quiz)
Evaluate each expression step-by-step. Put skipped operands in square brackets `[...]`:
1. `(true && true) || false`
2. `(false && true) || true`
3. `(false && false) || false || true`
4. `(5 > 6 || 4 > 3) && (7 > 8)`

<details>
<summary><b>Solution & Explanation</b></summary>

1. `(true && true) || false` => `true || [false]` => **`true`**
2. `(false && [true]) || true` => `false || true` => **`true`**
3. `(false && [false]) || false || true` => `false || false || true` => `false || true` => **`true`**
4. `(false || true) && (7 > 8)` => `true && false` => **`false`**
</details>

---

### Exercise 2: Applying De Morgan's Law
Simplify the following condition using De Morgan's Laws:
```cpp
if (!(x > 0 && y > 0))
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
if (x <= 0 || y <= 0)
```

**Explanation**: By De Morgan's Law, `!(A && B)` becomes `!A || !B`. The negation of `x > 0` is `x <= 0`, and the negation of `y > 0` is `y <= 0`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 88.9% Complete (8/9 Lessons in Chapter 6: Operators)
[█████░░░░░░░░░░░░░░░] 23.4% Complete (82/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.8 — Logical operators**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **268 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.x — Chapter 6 summary and quiz](6_x_chapter_6_summary_and_quiz.md)
