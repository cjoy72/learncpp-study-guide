# 8.5 — Switch statement basics

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.5 — Switch statement basics
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **31.2%** (Lesson 5 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **30.9%** (Lesson 108 of 350 | **242** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.4 — Constexpr if statements](8_4_constexpr_if_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.6 — Switch fallthrough and scoping](8_6_switch_fallthrough_and_scoping.md)

---

Source: [LearnCPP 8.5](https://www.learncpp.com/cpp-tutorial/switch-statement-basics/)

---

## Key Points

- **Purpose of `switch`**: Evaluates a single expression once and tests it for equality against a set of constant values (`case` labels). More readable and often faster (via compiler jump tables) than a long `if-else` chain.
- **Integral/Enumerated Condition Only**: The `switch (condition)` expression **must** evaluate to an **integral type** (`int`, `char`, `short`, `long`, etc.) or an **enumerated type** (or be convertible to one). Floating-point types (`double`) and strings (`std::string`) are **not** allowed.
- **`case` Labels**: Declared as `case constant_expr:`. All case values within a `switch` must be unique compile-time constant expressions (e.g., `case 54:` and `case '6':` collide because `'6'` has ASCII value `54`).
- **`default` Label**: Optional catch-all label executed if no `case` matches. By convention, place `default:` **last** in the `switch` block.
- **Exiting a `switch`**: End every `case` and `default` section with a **`break;`** (exits the `switch` block) or **`return;`** (exits the entire function).
- **Formatting Best Practice**: Do **not** indent `case` or `default` labels relative to the `switch` block, as labels do not define a nested scope.
- **Best Practice**: Prefer `switch` over `if-else` when testing a single non-boolean integral or enumerated expression for equality against a small set of values.

---

## Code Examples

### Example 1: `switch` with `break` and `default`
```cpp
#include <iostream>

void printDigitName(int x)
{
    switch (x)
    {
    case 1:
        std::cout << "One";
        break;
    case 2:
        std::cout << "Two";
        break;
    case 3:
        std::cout << "Three";
        break;
    default:
        std::cout << "Unknown";
        break;
    }

    std::cout << " Ah-Ah-Ah!\n";
}

int main()
{
    printDigitName(3); // Prints: Three Ah-Ah-Ah!
    printDigitName(7); // Prints: Unknown Ah-Ah-Ah!
    return 0;
}
```

---

## Exercises

### Exercise 1: Valid and Invalid `switch` Conditions
Which of the following `switch` conditions or `case` labels are illegal in C++, and why?
```cpp
void testSwitch(int x, double d, int runtimeVal)
{
    switch (d) // (A)
    {
    case 1.0: break;
    }

    switch (x)
    {
    case 65:       break;
    case 'A':      break; // (B)
    case runtimeVal: break; // (C)
    }
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **(A) Illegal**: `d` is a `double`. `switch` conditions only allow integral or enumerated types.
- **(B) Illegal**: Duplicate case value! `'A'` has ASCII integral value `65`, which collides with `case 65:`.
- **(C) Illegal**: `case` labels require compile-time **constant expressions**, and `runtimeVal` is a non-`constexpr` parameter.
</details>

---

### Exercise 2: HTTP Status Code Printer
Write a function `printStatus(int code)` using a `switch` statement that prints `"OK"` for `200`, `"Not Found"` for `404`, `"Server Error"` for `500`, and `"Unknown Status"` for any other integer.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void printStatus(int code)
{
    switch (code)
    {
    case 200:
        std::cout << "OK\n";
        break;
    case 404:
        std::cout << "Not Found\n";
        break;
    case 500:
        std::cout << "Server Error\n";
        break;
    default:
        std::cout << "Unknown Status\n";
        break;
    }
}

int main()
{
    printStatus(200);
    printStatus(404);
    printStatus(301);
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 31.2% Complete (5/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 30.9% Complete (108/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.5 — Switch statement basics**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **242 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.6 — Switch fallthrough and scoping](8_6_switch_fallthrough_and_scoping.md)
