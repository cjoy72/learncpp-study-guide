# 6.4 — Increment/decrement operators, and side effects

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 6.4 — Increment/decrement operators, and side effects
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **44.4%** (Lesson 4 of 9 in *Chapter 6: Operators*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **22.3%** (Lesson 78 of 350 | **272** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [6.3 — Remainder and Exponentiation](6_3_remainder_and_exponentiation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 6: Operators](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.5 — The comma operator](6_5_the_comma_operator.md)

---

Source: [LearnCPP 6.4](https://www.learncpp.com/cpp-tutorial/increment-decrement-operators-and-side-effects/)

---

## Key Points

- **Prefix vs. Postfix**:
  - **Prefix (`++x`, `--x`)**: Increments/decrements the operand first, then evaluates to the *new* value. Returns an lvalue.
  - **Postfix (`x++`, `x--`)**: Makes a copy of the operand, increments/decrements the operand, then evaluates to the *old* (copied) value. Returns an rvalue.
- **Best Practice**:
  - **Strongly prefer prefix (`++x`, `--x`)** over postfix (`x++`, `x--`).
  - Prefix operators are more intuitive, perform fewer unnecessary copies (especially critical with custom iterator/class types), and avoid subtle side-effect bugs.
- **Side Effects and Sequencing**:
  - A **side effect** is any state change that outlives the evaluation of an expression (e.g., modifying a variable with `++`, assigning via `=`, or console I/O).
  - C++ does **not** specify operand evaluation order.
  - **Critical Rule**: Do not use a variable that has a side effect applied to it more than once in a single expression/statement (e.g., `add(x, ++x)` is undefined behavior!).

---

## Code Examples

### Example 1: Prefix vs. Postfix Behavior
```cpp
#include <iostream>

int main()
{
    int x{ 5 };
    int y{ 5 };

    std::cout << ++x << '\n'; // Increments x to 6, then prints 6
    std::cout << x << '\n';   // Prints 6

    std::cout << y++ << '\n'; // Evaluates to old value (5) and prints 5, y becomes 6
    std::cout << y << '\n';   // Prints 6

    return 0;
}
```

### Example 2: Avoiding Undefined Side Effects
```cpp
#include <iostream>

void printBoth(int a, int b)
{
    std::cout << a << ' ' << b << '\n';
}

int main()
{
    int x{ 1 };

    // BAD: printBoth(x, ++x); // Undefined behavior: argument evaluation order is unspecified!

    // GOOD: Separate statements guarantee clear order
    int first{ x };
    ++x;
    printBoth(first, x); // Unambiguously prints "1 2"

    return 0;
}
```

---

## Exercises

### Exercise 1: Prefix vs Postfix Evaluation
What does the following snippet print?
```cpp
int a{ 4 };
int b{ ++a };
int c{ a++ };
std::cout << a << ' ' << b << ' ' << c << '\n';
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**: `6 5 5`

**Explanation**:
1. `b{ ++a }`: `a` is pre-incremented from 4 to 5, and `b` receives the new value `5`.
2. `c{ a++ }`: `c` receives the original value of `a` (`5`), and `a` is then post-incremented from 5 to 6.
3. At the end, `a == 6`, `b == 5`, and `c == 5`.
</details>

---

### Exercise 2: Identify the Dangerous Statement
Which of the following lines produces undefined behavior or unspecified results, and why?
```cpp
int x{ 10 };
// Line A:
int y{ ++x + 5 };
// Line B:
int z{ x + ++x };
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Line B (`int z{ x + ++x };`)** produces undefined behavior.

**Explanation**: The variable `x` is modified by `++x` (a side effect) and also accessed by `x` in the same full expression without a sequence point. Because C++ does not dictate which side of `+` is evaluated first, compilers may produce different, unexpected results.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 44.4% Complete (4/9 Lessons in Chapter 6: Operators)
[████░░░░░░░░░░░░░░░░] 22.3% Complete (78/350 Total Lessons in Course)
```

- **What you just studied:** You completed **6.4 — Increment/decrement operators, and side effects**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 6: Operators*.
- **Remaining in entire course:** **272 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [6.5 — The comma operator](6_5_the_comma_operator.md)
