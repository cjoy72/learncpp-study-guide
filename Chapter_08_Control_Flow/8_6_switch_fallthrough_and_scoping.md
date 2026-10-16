# 8.6 — Switch fallthrough and scoping

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.6 — Switch fallthrough and scoping
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 6 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **31.1%** (Lesson 109 of 350 | **241** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.5 — Switch statement basics](8_5_switch_statement_basics.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.7 — Goto statements](8_7_goto_statements.md)

---

Source: [LearnCPP 8.6](https://www.learncpp.com/cpp-tutorial/switch-fallthrough-and-scoping/)

---

## Key Points

- **Fallthrough**: Once execution begins at a matching `case` or `default` label, it continues sequentially through subsequent `case` labels until it hits `break`, `return`, or the end of the `switch` block.
- **`[[fallthrough]]` Attribute (C++17)**: Placed on a null statement (`[[fallthrough]];`) to explicitly tell the compiler and other developers that fallthrough into the next `case` is intentional (suppressing compiler warnings).
- **Stacking Sequential `case` Labels**: Placing multiple `case` labels directly in sequence without statements in between shares the same handler code and is **not** considered fallthrough (no `[[fallthrough]];` needed).
- **`switch` Scoping & Variable Initialization**:
  - `case` labels do **not** create implicit blocks; all statements inside `switch { ... }` share the same scope.
  - Initializing a variable directly inside a `case` (without an explicit `{}` block) is **illegal** if subsequent `case` labels exist, because the `switch` could jump over the initialization!
  - **Best Practice**: If defining/initializing variables inside a `case` statement, wrap the `case` body in an explicit `{}` block.

---

## Code Examples

### Example 1: Intentional Fallthrough (`[[fallthrough]]`) and Stacked Cases
```cpp
#include <iostream>

bool isVowel(char c)
{
    switch (c)
    {
    case 'a': case 'e': case 'i': case 'o': case 'u':
    case 'A': case 'E': case 'I': case 'O': case 'U':
        return true; // Stacked labels share this return (no fallthrough warning)
    default:
        return false;
    }
}

int main()
{
    switch (2)
    {
    case 1:
        std::cout << 1 << '\n';
        break;
    case 2:
        std::cout << 2 << '\n';
        [[fallthrough]]; // Intentional fallthrough documented for compiler
    case 3:
        std::cout << 3 << '\n';
        break;
    }

    std::cout << "'e' is vowel? " << std::boolalpha << isVowel('e') << '\n';
    return 0;
}
```

### Example 2: Explicit Block for Variable Initialization in a `case`
```cpp
#include <iostream>

int main()
{
    switch (1)
    {
    case 1:
    { // Explicit block allows local variable initialization
        int x{ 4 };
        std::cout << x << '\n';
        break;
    }
    default:
        std::cout << "default case\n";
        break;
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: `calculate()` with `switch` (Official LearnCPP Quiz #1)
Write a function called `calculate()` that takes two integers and a `char` representing one of the following mathematical operations: `+`, `-`, `*`, `/`, or `%` (remainder). Use a `switch` statement to perform the appropriate mathematical operation on the integers, and return the result. If an invalid operator is passed into the function, the function should print an error message. For the division operator, do an integer division, and don't worry about divide by zero.

*Hint: `operator` is a keyword, variables can't be named `operator`.*

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int calculate(int x, int y, char op)
{
    switch (op)
    {
    case '+':
        return x + y;
    case '-':
        return x - y;
    case '*':
        return x * y;
    case '/':
        return x / y;
    case '%':
        return x % y;
    default:
        std::cout << "calculate(): Unhandled case\n";
        return 0;
    }
}

int main()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;

    std::cout << "Enter another integer: ";
    int y{};
    std::cin >> y;

    std::cout << "Enter a mathematical operator (+, -, *, /, or %): ";
    char op{};
    std::cin >> op;

    int result{ calculate(x, y, op) };
    std::cout << x << ' ' << op << ' ' << y << " is " << result << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Why Does Variable Initialization Fail in `switch`?
Explain why `int z{ 4 };` fails to compile in `case 1:` below, and show how to fix it:
```cpp
switch (x)
{
case 1:
    int z{ 4 };
    std::cout << z << '\n';
    break;
case 2:
    break;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

All `case` labels share the same `switch` block scope. Because `case 2:` follows `case 1:`, `z` is still in scope at `case 2:`. If `x == 2`, execution would jump directly to `case 2:`, bypassing the initialization of `z` (which C++ forbids). Wrapping `case 1:` in `{ int z{ 4 }; ... break; }` restricts `z`'s scope to `case 1:` so it cannot be accessed uninitialized in `case 2:`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (6/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 31.1% Complete (109/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.6 — Switch fallthrough and scoping**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **241 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.7 — Goto statements](8_7_goto_statements.md)
