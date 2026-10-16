# 8.8 — Introduction to loops and while statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.8 — Introduction to loops and while statements
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 8 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **31.7%** (Lesson 111 of 350 | **239** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.7 — Goto statements](8_7_goto_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.9 — Do while statements](8_9_do_while_statements.md)

---

Source: [LearnCPP 8.8](https://www.learncpp.com/cpp-tutorial/introduction-to-loops-and-while-statements/)

---

## Key Points

- **`while` Loop**: Evaluates `condition` before each **iteration**. As long as `condition` is `true`, the body executes repeatedly:
  ```cpp
  while (condition)
      statement;
  ```
- **Zero Iterations**: If `condition` evaluates to `false` initially, the loop body never executes.
- **Infinite Loops**: Occur when `condition` never becomes `false`.
  - **Best Practice**: Favor `while (true)` for **intentional** infinite loops (exited via `return`, `break`, etc.).
  - **Warning**: Never accidentally place a semicolon right after `while (condition);`, or the loop body becomes a null statement and hangs forever!
- **Loop Variables (Counters)**: Variables used to count iterations.
  - **Best Practice**: Integral loop variables should **almost always be signed** (`int`), because unsigned integers wrap around when decremented past `0` (making `count >= 0` an infinite loop!).
- **Every $N$ Iterations**: Use the remainder operator (`count % N == 0`) inside a loop to perform an action every $N$th iteration.
- **Nested Loops**: A loop inside another loop. For every **single** iteration of the outer loop, the inner loop runs **in its entirety**.

---

## Code Examples

### Example 1: Counting and Acting Every 10th Iteration
```cpp
#include <iostream>

int main()
{
    int count{ 1 };
    while (count <= 50)
    {
        if (count < 10)
            std::cout << '0';

        std::cout << count << ' ';

        if (count % 10 == 0)
            std::cout << '\n'; // Newline every 10 numbers

        ++count;
    }

    return 0;
}
```

### Example 2: Nested `while` Loops
```cpp
#include <iostream>

int main()
{
    int outer{ 1 };
    while (outer <= 5)
    {
        int inner{ 1 }; // Re-created and initialized to 1 on each outer iteration
        while (inner <= outer)
        {
            std::cout << inner << ' ';
            ++inner;
        }

        std::cout << '\n';
        ++outer;
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Scope of `inner` Loop Variable (Official LearnCPP Quiz #1)
In Example 2 above, why is variable `inner` declared inside the outer `while` block instead of immediately following the declaration of `outer`?

<details>
<summary><b>Solution & Explanation</b></summary>

Variable `inner` is declared inside the outer `while` block so that it is recreated (and reinitialized to `1`) each time the outer loop executes. If `inner` were declared before the outer `while` loop, its value would never be reset to `1` (or we'd have to reset it manually with an assignment statement). Furthermore, declaring variables in the smallest scope possible is best practice.
</details>

---

### Exercise 2: Print `a` through `z` with ASCII Codes (Official LearnCPP Quiz #2)
Write a program that prints out the letters `'a'` through `'z'` along with their ASCII codes. Use a loop variable of type `char`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    char myChar{ 'a' };
    while (myChar <= 'z')
    {
        std::cout << myChar << ' ' << static_cast<int>(myChar) << '\n';
        ++myChar;
    }

    return 0;
}
```
</details>

---

### Exercise 3: Inverted Nested Loops (Official LearnCPP Quiz #3)
Invert the nested loops example so it prints the following:
```text
5 4 3 2 1
4 3 2 1
3 2 1
2 1
1
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    int outer{ 5 };
    while (outer >= 1)
    {
        int inner{ outer };
        while (inner >= 1)
        {
            std::cout << inner-- << ' ';
        }

        std::cout << '\n';
        --outer;
    }

    return 0;
}
```
</details>

---

### Exercise 4: Right-Aligned Number Triangle (Official LearnCPP Quiz #4)
Now make the numbers print like this:
```text
        1
      2 1
    3 2 1
  4 3 2 1
5 4 3 2 1
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    int outer{ 1 };
    while (outer <= 5)
    {
        int inner{ 5 };
        while (inner >= 1)
        {
            if (inner <= outer)
                std::cout << inner << ' ';
            else
                std::cout << "  "; // Two spaces when inner > outer

            --inner;
        }

        std::cout << '\n';
        ++outer;
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (8/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 31.7% Complete (111/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.8 — Introduction to loops and while statements**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **239 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.9 — Do while statements](8_9_do_while_statements.md)
