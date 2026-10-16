# 8.7 — Goto statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.7 — Goto statements
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **43.8%** (Lesson 7 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **31.4%** (Lesson 110 of 350 | **240** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.6 — Switch fallthrough and scoping](8_6_switch_fallthrough_and_scoping.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.8 — Introduction to loops and while statements](8_8_introduction_to_loops_and_while_statements.md)

---

Source: [LearnCPP 8.7](https://www.learncpp.com/cpp-tutorial/goto-statements/)

---

## Key Points

- **Unconditional Jump (`goto`)**: Causes execution to jump immediately to another spot in the same function marked by a **statement label** (`labelName:`).
- **Function Scope**: Statement labels have **function scope**, meaning they are visible throughout the entire function (even before their point of declaration).
- **Statement Label Rules**:
  - A statement label must be associated with a statement (use a null statement `;` if placed at the very end of a function).
  - You **cannot jump across functions**.
  - You **cannot jump forward over the initialization of a variable** that is still in scope at the target label.
- **Spaghetti Code**: Arbitrary jumps make program logic tangled and hard to follow.
- **Best Practice**: **Avoid `goto` statements** (unless the alternatives are significantly worse for readability, such as breaking out of deeply nested loops without exiting the function).

---

## Code Examples

### Example 1: Backward Jump with `goto` (Input Retry)
```cpp
#include <cmath> // for std::sqrt()
#include <iostream>

int main()
{
    double x{};
tryAgain: // Statement label (not indented by convention)
    std::cout << "Enter a non-negative number: ";
    std::cin >> x;

    if (x < 0.0)
        goto tryAgain; // Backward jump

    std::cout << "The square root of " << x << " is " << std::sqrt(x) << '\n';
    return 0;
}
```

### Example 2: Exiting a Nested Loop Cleanly with `goto`
```cpp
#include <iostream>

int main()
{
    for (int i{ 1 }; i < 5; ++i)
    {
        for (int j{ 1 }; j < 5; ++j)
        {
            std::cout << i << " * " << j << " is " << i * j << '\n';
            if (i * j % 9 == 0)
            {
                std::cout << "Found product divisible by 9. Ending early.\n";
                goto end; // Exits both loops at once without exiting main()
            }
        }
    }

end:
    std::cout << "And we're done.\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: Illegal Forward Jump
Why does the following code fail to compile?
```cpp
int main()
{
    goto skip;
    int x{ 5 };
skip:
    x += 3;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

C++ forbids jumping forward over the initialization of a variable (`int x{ 5 };`) that is still in scope at the destination label (`skip:`). If allowed, `x` would be in scope at `x += 3;` without ever having been initialized, causing undefined behavior.
</details>

---

### Exercise 2: Refactor `goto` into a `while` Loop
Rewrite Example 1 (asking for a non-negative number until valid) without using `goto`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cmath>
#include <iostream>

int main()
{
    double x{};
    do
    {
        std::cout << "Enter a non-negative number: ";
        std::cin >> x;
    } while (x < 0.0);

    std::cout << "The square root of " << x << " is " << std::sqrt(x) << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 43.8% Complete (7/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 31.4% Complete (110/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.7 — Goto statements**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **240 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.8 — Introduction to loops and while statements](8_8_introduction_to_loops_and_while_statements.md)
