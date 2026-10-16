# 8.10 — For statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.10 — For statements
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 10 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **32.3%** (Lesson 113 of 350 | **237** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.9 — Do while statements](8_9_do_while_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.11 — Break and continue](8_11_break_and_continue.md)

---

Source: [LearnCPP 8.10](https://www.learncpp.com/cpp-tutorial/for-statements/)

---

## Key Points

- **`for` Statement Syntax**: Preferred when there is an obvious loop variable:
  ```cpp
  for (init-statement; condition; end-expression)
      statement;
  ```
- **Order of Execution**:
  1. **`init-statement`**: Executes **once** when the loop starts. Variables defined here have **loop scope** (destroyed when the loop ends).
  2. **`condition`**: Evaluated before each iteration. If `false`, the loop terminates immediately.
  3. **Loop body (`statement`)**: Executes if `condition` was `true`.
  4. **`end-expression`**: Executes **after** the loop body (typically increments/decrements the counter), then jumps back to step 2 (`condition`).
- **Avoid `operator!=` in Numeric Loop Conditions**: Prefer `<` or `<=` over `!=` so the loop still terminates if the counter jumps over the boundary value.
- **Off-by-One Errors**: Occur when a loop iterates one too many or one too few times (usually due to mixing up `<` and `<=` or starting at `0` vs. `1`).
- **Omitted Expressions**: Any part of `for ( ; ; )` can be omitted. An omitted `condition` is treated as `true` (`for (;;)` is an infinite loop, though `while (true)` is preferred).
- **Multiple Counters**: Defining multiple variables in `init-statement` and using the comma operator in `end-expression` (`for (int x{ 0 }, y{ 9 }; x < 10; ++x, --y)`) is acceptable inside a `for` statement.
- **Best Practices**:
  - Define variables used only inside a loop inside the scope of the loop.
  - Prefer `for` loops when there is an obvious loop variable; prefer `while` loops when there is not.

---

## Code Examples

### Example 1: Integer Exponentiation and Multiple Counters
```cpp
#include <cstdint>
#include <iostream>

// Returns base ^ exponent
std::int64_t pow(int base, int exponent)
{
    std::int64_t total{ 1 };

    for (int i{ 0 }; i < exponent; ++i)
        total *= base;

    return total;
}

int main()
{
    std::cout << "2^10 = " << pow(2, 10) << '\n';

    // Multiple counters in a for-loop
    for (int x{ 0 }, y{ 9 }; x < 3; ++x, --y)
        std::cout << x << ' ' << y << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Print Even Numbers 0 to 20 (Official LearnCPP Quiz #1)
Write a `for` loop that prints every even number from `0` to `20`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    for (int i{ 0 }; i <= 20; i += 2)
        std::cout << i << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: `sumTo()` Function (Official LearnCPP Quiz #2)
Write a function named `sumTo()` that takes an integer parameter named `value`, and returns the sum of all the numbers from `1` to `value`.
For example, `sumTo(5)` should return `15`, which is `1 + 2 + 3 + 4 + 5`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int sumTo(int value)
{
    int total{ 0 };
    for (int i{ 1 }; i <= value; ++i)
        total += i;

    return total;
}

int main()
{
    std::cout << sumTo(5) << '\n'; // 15
    return 0;
}
```
</details>

---

### Exercise 3: Unsigned Loop Variable Bug (Official LearnCPP Quiz #3)
What's wrong with the following `for` loop?
```cpp
// Print all numbers from 9 to 0
for (unsigned int i{ 9 }; i >= 0; --i)
    std::cout << i << ' ';
```

<details>
<summary><b>Solution & Explanation</b></summary>

This `for` loop executes as long as `i >= 0`. However, because `i` is `unsigned`, `i` can never be negative (`--i` when `i == 0` wraps around to `4294967295`). Consequently, this loop runs forever! Always use signed integers (`int`) for countdown loop variables.
</details>

---

### Exercise 4: FizzBuzz and FizzBuzzPop (Official LearnCPP Quiz #4 & #5)
1. **Part A (Quiz #4)**: Implement `fizzbuzz(int count)` starting at `1` up to `count`, replacing numbers divisible only by 3 with `"fizz"`, only by 5 with `"buzz"`, and by both 3 and 5 with `"fizzbuzz"`.
2. **Part B (Quiz #5)**: Modify `fizzbuzz()` to also replace multiples of 7 with `"pop"` (e.g., `21` prints `"fizzpop"`, `105` prints `"fizzbuzzpop"`), using only **4 `if` statements** total. Run for `150` iterations.

<details>
<summary><b>Solution & Explanation</b></summary>

**Part A Solution (Quiz #4):**
```cpp
#include <iostream>

void fizzbuzz(int count)
{
    for (int i{ 1 }; i <= count; ++i)
    {
        if (i % 3 == 0 && i % 5 == 0)
            std::cout << "fizzbuzz\n";
        else if (i % 3 == 0)
            std::cout << "fizz\n";
        else if (i % 5 == 0)
            std::cout << "buzz\n";
        else
            std::cout << i << '\n';
    }
}
```

**Part B Solution (Quiz #5 — Optimized with `bool printed`):**
```cpp
#include <iostream>

void fizzbuzz(int count)
{
    for (int i{ 1 }; i <= count; ++i)
    {
        bool printed{ false };
        if (i % 3 == 0)
        {
            std::cout << "fizz";
            printed = true;
        }
        if (i % 5 == 0)
        {
            std::cout << "buzz";
            printed = true;
        }
        if (i % 7 == 0)
        {
            std::cout << "pop";
            printed = true;
        }

        if (!printed)
            std::cout << i;

        std::cout << '\n';
    }
}

int main()
{
    fizzbuzz(150);
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (10/16 Lessons in Chapter 8: Control Flow)
[██████░░░░░░░░░░░░░░] 32.3% Complete (113/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.10 — For statements**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **237 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.11 — Break and continue](8_11_break_and_continue.md)
