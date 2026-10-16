# 7.1 — Compound statements (blocks)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.1 — Compound statements (blocks)
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.7%** (Lesson 1 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **25.4%** (Lesson 89 of 350 | **261** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [O.x — Chapter O Comprehensive Exercises](../Chapter_O_Bit_Manipulation/O_x_chapter_o_comprehensive_exercises.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.2 — User-defined namespaces and the scope resolution operator](7_2_user_defined_namespaces_and_the_scope_resolution_operator.md)

---

> **Source**: [LearnCPP 7.1 — Compound statements (blocks)](https://www.learncpp.com/cpp-tutorial/compound-statements-blocks/)

---

## Key Points

- **Compound Statement (Block)**:
  - A group of **zero or more statements** enclosed in curly braces `{ ... }` that the compiler treats as a **single statement**.
  - Can be used anywhere a single statement is allowed (e.g., function bodies, `if`/`else` branches).
  - **No semicolon** is needed after the closing `}` of a block.
- **Nested Blocks**:
  - Functions **cannot** be nested inside other functions, but blocks **can** be nested inside other blocks.
  - The enclosing block is the **outer block**; the enclosed block is the **inner block** (or **nested block**).
- **Block Nesting Level (Depth)**:
  - The maximum number of nested blocks you can be inside at any point in the function (including the outer function block).
  - The C++ standard recommends compilers support up to 256 levels of nesting.
  - **Best Practice**: Keep the nesting level of your functions to **3 or less**. Refactor deeply nested blocks into separate helper functions.

---

## Code Examples

### Example 1: Using Blocks with `if`/`else` and Counting Nesting Levels

```cpp
#include <iostream>

int main()
{ // block 1, nesting level 1
    int value{ 4 };

    if (value > 0)
    { // block 2, nesting level 2
        if ((value % 2) == 0)
        { // block 3, nesting level 3
            std::cout << value << " is positive and even\n";
        }
        else
        { // block 4, also nesting level 3
            std::cout << value << " is positive and odd\n";
        }
    }

    return 0;
} // total blocks = 4, maximum nesting level = 3
```
**Output:**
```text
4 is positive and even
```

---

## Exercises

### Exercise 1: Total Blocks vs. Nesting Level
In Example 1 above, why is the function's **nesting level** `3` even though there are `4` blocks in `main()`?

<details><summary><b>Solution & Explanation</b></summary>

The **nesting level** (depth) is the *maximum* number of blocks you can be inside at any single point in the function. Because the `if` block (block 3) and `else` block (block 4) are siblings inside block 2, you can never be inside more than **3** blocks at once (`main` $\rightarrow$ outer `if` $\rightarrow$ inner `if` or `else`).

</details>

---

### Exercise 2: Fixing Missing Block Braces
What is the bug in the following snippet when `x` is `5`, and how do you fix it?
```cpp
if (x < 0)
    std::cout << "Negative!\n";
    x = -x;
```

<details><summary><b>Solution & Explanation</b></summary>

By default, an `if` statement only conditionally executes a **single** statement. Without `{ ... }`, `x = -x;` executes unconditionally even when `x` is positive (`5` becomes `-5`). Wrap both statements in a block:
```cpp
if (x < 0)
{
    std::cout << "Negative!\n";
    x = -x;
}
```

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 6.7% Complete (1/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 25.4% Complete (89/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.1 — Compound statements (blocks)**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **261 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.2 — User-defined namespaces and the scope resolution operator](7_2_user_defined_namespaces_and_the_scope_resolution_operator.md)
