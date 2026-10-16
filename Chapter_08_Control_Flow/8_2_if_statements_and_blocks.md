# 8.2 — If statements and blocks

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.2 — If statements and blocks
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 2 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **30.0%** (Lesson 105 of 350 | **245** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.1 — Control flow introduction](8_1_control_flow_introduction.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.3 — Common if statement problems](8_3_common_if_statement_problems.md)

---

Source: [LearnCPP 8.2](https://www.learncpp.com/cpp-tutorial/if-statements-and-blocks/)

---

## Key Points

- **Single-Statement Default**: By default, an `if` or `else` clause only controls a **single statement**. Indentation does not group multiple statements!
- **Compound Statements (Blocks `{}`)**: Use curly braces `{}` to execute multiple statements conditionally inside an `if` or `else` branch.
- **Implicit Blocks**: If you don't write `{}` after `if` or `else`, the compiler implicitly wraps the single statement in a block. Any variable declared inside a single-statement `if` branch has block scope and is destroyed immediately at the end of that statement.
- **Best Practice**: Consider putting single statements associated with an `if` or `else` in `{}` blocks (especially while learning) to avoid accidental unconditional execution or debugging pitfalls.
- **`if-else` vs. `if-if`**:
  - Use **`if-else`** when you only want to execute the code after the **first** `true` condition.
  - Use **`if-if`** when you want to evaluate and execute the code after **all** `true` conditions (or when every branch ends with a `return` statement, making `else` redundant).

---

## Code Examples

### Example 1: Using Blocks with `if-else`
```cpp
#include <iostream>

namespace constants
{
    constexpr int minRideHeightCM{ 140 };
}

int main()
{
    std::cout << "Enter your height (in cm): ";
    int x{};
    std::cin >> x;

    if (x >= constants::minRideHeightCM)
    {
        std::cout << "You are tall enough to ride.\n";
    }
    else
    {
        std::cout << "You are not tall enough to ride.\n";
        std::cout << "Too bad!\n"; // Inside block: only runs when x < 140
    }

    return 0;
}
```

### Example 2: `if-else` vs. `if-if`
```cpp
#include <iostream>

void ifelse(bool a, bool b, bool c)
{
    if (a)      std::cout << "a";
    else if (b) std::cout << "b"; // Only evaluates if 'a' is false
    else if (c) std::cout << "c"; // Only evaluates if 'a' and 'b' are false
    std::cout << '\n';
}

void ifif(bool a, bool b, bool c)
{
    if (a) std::cout << "a"; // Always evaluates
    if (b) std::cout << "b"; // Always evaluates
    if (c) std::cout << "c"; // Always evaluates
    std::cout << '\n';
}

int main()
{
    ifelse(false, true, true); // Prints: b
    ifif(false, true, true);   // Prints: bc
    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Implicit Block Bug
Why does the following program fail to compile, and how do you fix it?
```cpp
#include <iostream>

int main()
{
    if (true)
        int x{ 5 };
    else
        int x{ 6 };

    std::cout << x << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Why it fails:** The compiler creates an implicit block around each branch (`if (true) { int x{ 5 }; }`). Thus `x` has block scope and is destroyed before `std::cout << x` is reached.

**Fix:** Define `x` before the `if` statement (or initialize it with the conditional operator `?:`):
```cpp
#include <iostream>

int main()
{
    int x{};
    if (true)
        x = 5;
    else
        x = 6;

    std::cout << x << '\n';
    return 0;
}
```
</details>

---

### Exercise 2: Deceptive Indentation Bug
What does the following program print when the user enters `20`? Fix the code so both rejection lines only print when `age < 18`.
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter your age: ";
    int age{};
    std::cin >> age;

    if (age >= 18)
        std::cout << "Access granted.\n";
    else
        std::cout << "Access denied.\n";
        std::cout << "You must be at least 18 years old.\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

When the user enters `20`, it prints:
```text
Access granted.
You must be at least 18 years old.
```
Because there are no `{}` braces around the `else` body, the second `std::cout` is outside the `else` statement and executes unconditionally.

**Fixed version:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter your age: ";
    int age{};
    std::cin >> age;

    if (age >= 18)
    {
        std::cout << "Access granted.\n";
    }
    else
    {
        std::cout << "Access denied.\n";
        std::cout << "You must be at least 18 years old.\n";
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (2/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 30.0% Complete (105/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.2 — If statements and blocks**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **245 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.3 — Common if statement problems](8_3_common_if_statement_problems.md)
