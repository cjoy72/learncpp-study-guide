# 8.9 — Do while statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.9 — Do while statements
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **56.2%** (Lesson 9 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **32.0%** (Lesson 112 of 350 | **238** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.8 — Introduction to loops and while statements](8_8_introduction_to_loops_and_while_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.10 — For statements](8_10_for_statements.md)

---

Source: [LearnCPP 8.9](https://www.learncpp.com/cpp-tutorial/do-while-statements/)

---

## Key Points

- **`do-while` Statement**: Works like a `while` loop, except the loop body **always executes at least once** before the condition is checked at the bottom:
  ```cpp
  do
      statement;
  while (condition); // Note the required trailing semicolon!
  ```
- **Variable Scope**: Any variable tested in the `while (condition);` clause **must be declared outside (before) the `do` block**, because variables declared inside the `do` block are destroyed before the `while` condition is evaluated.
- **Best Practice**: Favor regular `while` loops over `do-while` loops when given an equal choice, as having the condition at the bottom can obscure the loop condition.

---

## Code Examples

### Example 1: Menu Selection Validation with `do-while`
```cpp
#include <iostream>

int main()
{
    // Must be declared outside the do block to be visible in while condition
    int selection{};

    do
    {
        std::cout << "Please make a selection:\n";
        std::cout << "1) Addition\n";
        std::cout << "2) Subtraction\n";
        std::cout << "3) Multiplication\n";
        std::cout << "4) Division\n";
        std::cin >> selection;
    }
    while (selection < 1 || selection > 4);

    std::cout << "You selected option #" << selection << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Scope Error in `do-while`
Why does the following code fail to compile?
```cpp
#include <iostream>

int main()
{
    do
    {
        std::cout << "Enter a positive number: ";
        int num{};
        std::cin >> num;
    } while (num <= 0);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

`num` is declared inside the `do` block, so it goes out of scope and is destroyed at the closing brace `}` before `while (num <= 0);` is evaluated. Declare `int num{};` before the `do` keyword.
</details>

---

### Exercise 2: `while` vs. `do-while` Execution Count
How many times does each loop print `"Hello"`?
```cpp
int x{ 10 };
while (x < 5)
    std::cout << "Hello 1\n";

do
    std::cout << "Hello 2\n";
while (x < 5);
```

<details>
<summary><b>Solution & Explanation</b></summary>

- The `while` loop prints `"Hello 1"` **0 times** because `x < 5` is checked before the body runs.
- The `do-while` loop prints `"Hello 2"` **1 time** because the body executes once before `x < 5` is checked.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 56.2% Complete (9/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 32.0% Complete (112/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.9 — Do while statements**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **238 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.10 — For statements](8_10_for_statements.md)
