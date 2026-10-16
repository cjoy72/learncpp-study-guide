# 8.11 — Break and continue

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.11 — Break and continue
> - **Chapter Progress:** `[██████████████░░░░░░]` **68.8%** (Lesson 11 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **32.6%** (Lesson 114 of 350 | **236** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.10 — For statements](8_10_for_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.12 — Halts (exiting your program early)](8_12_halts_exiting_your_program_early.md)

---

Source: [LearnCPP 8.11](https://www.learncpp.com/cpp-tutorial/break-and-continue/)

---

## Key Points

- **`break` Statement**: Terminates the enclosing `switch`, `while`, `do-while`, or `for` loop immediately. Execution resumes at the first statement **after** the loop or `switch`.
- **`break` vs. `return`**:
  - `break` exits only the innermost loop or `switch`.
  - `return` exits the **entire function** immediately.
- **`continue` Statement**: Ends the **current iteration** of a loop early by jumping to the bottom of the loop body.
  - In a `for` loop, the **`end-expression` (e.g. `++count`) still executes** after `continue`!
  - **Warning**: In a `while` or `do-while` loop, be careful that `continue` doesn't jump over the statement that increments your loop counter, or you will create an infinite loop!
- **Best Practices**:
  - Use `break` and `continue` judiciously when they simplify loop logic and reduce nesting.
  - Use early `return` statements when they simplify function logic.

---

## Code Examples

### Example 1: `break` vs. `return`
```cpp
#include <iostream>

int breakOrReturn()
{
    while (true)
    {
        std::cout << "Enter 'b' to break or 'r' to return: ";
        char ch{};
        std::cin >> ch;

        if (ch == 'b')
            break; // Exits the while loop, continues below

        if (ch == 'r')
            return 1; // Exits breakOrReturn() immediately
    }

    std::cout << "We broke out of the loop\n";
    return 0;
}

int main()
{
    int returnValue{ breakOrReturn() };
    std::cout << "Function breakOrReturn returned " << returnValue << '\n';
    return 0;
}
```

### Example 2: Skipping Iterations with `continue`
```cpp
#include <iostream>

int main()
{
    for (int count{ 0 }; count < 10; ++count)
    {
        // Skip numbers divisible by 4
        if ((count % 4) == 0)
            continue; // Jumps to bottom of loop body (then ++count runs)

        std::cout << count << '\n';
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Infinite `continue` Loop
Why does the following program get stuck in an infinite loop when `count` reaches `5`, and how would you fix it?
```cpp
#include <iostream>

int main()
{
    int count{ 0 };
    while (count < 10)
    {
        if (count == 5)
            continue;

        std::cout << count << '\n';
        ++count;
    }
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

When `count == 5`, `continue;` jumps to the end of the `while` body, skipping `++count;`. On the next iteration, `count` is still `5`, so it loops forever!
**Fix:** Use a `for` loop (`for (int count{ 0 }; count < 10; ++count)`), where `++count` is in the `end-expression` and always executes even after `continue`.
</details>

---

### Exercise 2: Running Sum Until Zero or 10 Numbers
Write a program that asks the user to enter up to 10 integers and accumulates their sum, but exits the loop early using `break` if the user enters `0`. Print the final sum.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    int sum{ 0 };

    for (int count{ 0 }; count < 10; ++count)
    {
        std::cout << "Enter a number to add, or 0 to exit: ";
        int num{};
        std::cin >> num;

        if (num == 0)
            break;

        sum += num;
    }

    std::cout << "The sum of all the numbers you entered is: " << sum << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 68.8% Complete (11/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 32.6% Complete (114/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.11 — Break and continue**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **236 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.12 — Halts (exiting your program early)](8_12_halts_exiting_your_program_early.md)
