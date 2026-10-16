# 8.3 — Common if statement problems

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.3 — Common if statement problems
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.8%** (Lesson 3 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **30.3%** (Lesson 106 of 350 | **244** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.2 — If statements and blocks](8_2_if_statements_and_blocks.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.4 — Constexpr if statements](8_4_constexpr_if_statements.md)

---

Source: [LearnCPP 8.3](https://www.learncpp.com/cpp-tutorial/common-if-statement-problems/)

---

## Key Points

- **Dangling `else` Problem**: When `if` statements are nested without blocks, an `else` statement pairs with the **last unmatched `if` statement in the same block**, regardless of indentation.
  - **Fix**: Always enclose nested `if` statements in explicit `{}` blocks, or **flatten** the logic using `else if` and logical operators (`&&`, `||`).
- **Null Statement (`;`)**: A statement consisting of just a semicolon (`;`) that does nothing.
  - **Pitfall**: Accidentally placing a semicolon right after `if (condition);` terminates the `if` statement with a null statement, causing the body following it to execute **unconditionally**!
- **`operator==` vs. `operator=`**: Using `=` (assignment) instead of `==` (equality) inside `if (x = 0)` assigns `0` to `x` and evaluates to `false` (`0`), whereas `if (x = 5)` assigns `5` to `x` and always evaluates to `true`.

---

## Code Examples

### Example 1: Resolving and Flattening Nested `if` Statements
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter a number: ";
    int x{};
    std::cin >> x;

    // Flattened logic avoids dangling else ambiguity completely
    if (x < 0)
        std::cout << x << " is negative\n";
    else if (x <= 20) // only executes if x >= 0
        std::cout << x << " is between 0 and 20\n";
    else              // only executes if x > 20
        std::cout << x << " is greater than 20\n";

    return 0;
}
```

### Example 2: Accidental Null Statement Pitfall
```cpp
#include <iostream>

int main()
{
    int x{ 5 };

    // BAD: Trailing semicolon acts as a null statement!
    // if (x > 10);
    //     std::cout << "x is greater than 10\n"; // Would ALWAYS execute!

    // GOOD: No semicolon after condition
    if (x > 10)
    {
        std::cout << "x is greater than 10\n";
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Diagnose the Dangling `else`
What does the following program output when the user enters `25`? Why?
```cpp
#include <iostream>

int main()
{
    int x{ 25 };

    if (x >= 0)
        if (x <= 20)
            std::cout << x << " is between 0 and 20\n";
    else
        std::cout << x << " is negative\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
25 is negative
```
**Why:** An `else` attaches to the nearest unmatched `if` in the same block (`if (x <= 20)`). Since `x >= 0` is `true` and `x <= 20` is `false`, the `else` branch executes! Wrap the inner `if` in `{}` braces so the `else` pairs with the outer `if (x >= 0)`.
</details>

---

### Exercise 2: Find Three `if`-Statement Bugs
Identify all three bugs in the snippet below and rewrite it cleanly:
```cpp
#include <iostream>

int main()
{
    int code{ 0 };
    std::cout << "Enter 1 to launch: ";
    std::cin >> code;

    if (code = 1);
        std::cout << "Launching!\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `code = 1` uses assignment (`=`) instead of equality (`==`), overwriting `code` with `1` and always evaluating to `true`.
2. The trailing semicolon in `if (code = 1);` creates a **null statement**, so `std::cout << "Launching!\n";` executes unconditionally even if the condition is fixed.
3. Missing `{}` block around the body (best practice).

**Corrected code:**
```cpp
#include <iostream>

int main()
{
    int code{ 0 };
    std::cout << "Enter 1 to launch: ";
    std::cin >> code;

    if (code == 1)
    {
        std::cout << "Launching!\n";
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.8% Complete (3/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 30.3% Complete (106/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.3 — Common if statement problems**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **244 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.4 — Constexpr if statements](8_4_constexpr_if_statements.md)
