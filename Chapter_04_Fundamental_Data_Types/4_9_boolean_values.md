# 4.9 — Boolean values

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.9 — Boolean values
> - **Chapter Progress:** `[██████████████░░░░░░]` **69.2%** (Lesson 9 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **17.1%** (Lesson 60 of 350 | **290** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.8 — Floating point numbers](4_8_floating_point_numbers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.10 — Introduction to if statements](4_10_introduction_to_if_statements.md)

---

Source: [LearnCPP 4.9](https://www.learncpp.com/cpp-tutorial/boolean-values/)

---

## Key Points

- **Boolean (`bool`)**: An integral type with only two possible values: `true` and `false`.
  - Stored in memory as an integer: **`false` is `0`**, and **`true` is `1`**.
  - Default value-initialization `bool b{};` initializes `b` to `false` (`0`).
- **Logical NOT Operator (`!`)**: Flips `true` to `false`, and `false` to `true` (`!true` is `false`; `!false` is `true`).
- **Printing Booleans (`std::boolalpha`)**:
  - By default, `std::cout` prints `0` for `false` and `1` for `true`.
  - Send `std::cout << std::boolalpha;` to print `"true"` and `"false"` as words (turn off with `std::noboolalpha`).
- **Integer-to-Boolean Conversion**:
  - In brace initialization `bool b{ ... };`, only `0` and `1` are allowed (`bool b{ 2 };` is a compile error: narrowing conversion).
  - In other contexts where an integer converts to `bool` (like copy initialization `bool b = 4;` or `if (4)`), **`0` converts to `false`**, and **any non-zero integer converts to `true`**.
- **Inputting Booleans (`std::cin >> b`)**:
  - **By default, `std::cin` ONLY accepts numeric `0` or `1`!** Typing `"true"` at the console without `std::boolalpha` causes `std::cin` to fail and set `b` to `false` (`0`)!
  - Using `std::cin >> std::boolalpha;` makes `std::cin` accept only lowercase `"true"` or `"false"` (and rejects `0` and `1`).
- **Boolean-Returning Functions**: Functions that return `bool` are conventionally named starting with **`is`** (`isEqual`, `isValid`) or **`has`** (`hasPermission`).

---

## Code Examples

### Example 1: Printing Booleans with `std::boolalpha` and Returning `bool`
```cpp
#include <iostream>

bool isEqual(int x, int y)
{
    return x == y; // operator== returns true if equal, false otherwise
}

int main()
{
    bool flag{ true };
    std::cout << "Default:   " << flag << ' ' << !flag << '\n'; // Prints: 1 0

    std::cout << std::boolalpha; // Enable word output ("true" / "false")
    std::cout << "Boolalpha: " << flag << ' ' << !flag << '\n'; // Prints: true false

    std::cout << "5 == 5? " << isEqual(5, 5) << '\n'; // Prints: true
    std::cout << "5 == 3? " << isEqual(5, 3) << '\n'; // Prints: false

    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Output and Input Behavior
1. What does the following code output?
   ```cpp
   bool a = -5;
   bool b = 0;
   std::cout << std::boolalpha << a << ' ' << !b << '\n';
   ```
2. If a program runs `bool flag{}; std::cin >> flag;` (without `std::cin >> std::boolalpha`) and the user types `true`, what value does `flag` hold afterward, and why?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Output**: `true true`
   - Any non-zero integer (`-5`) converts to `true`. `0` converts to `false`, and `!b` flips `false` to `true`.
2. **`flag` holds `false` (`0`)**: By default, `std::cin` expects `0` or `1` for a `bool`. Entering the text `"true"` puts `std::cin` into failure mode and assigns `false` (`0`) to `flag`.
</details>

---

### Exercise 2: Write `isEven(int n)`
Write a program with a function `bool isEven(int n)` that returns `true` if `n` is divisible by 2 (`(n / 2) * 2 == n`) and `false` otherwise. Read an integer in `main()` and print the result as `"true"` or `"false"` using `std::boolalpha`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

bool isEven(int n)
{
    return (n / 2) * 2 == n; // Using integer division truncation!
}

int main()
{
    std::cout << "Enter an integer: ";
    int num{};
    std::cin >> num;

    std::cout << std::boolalpha;
    std::cout << "Is " << num << " even? " << isEven(num) << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 69.2% Complete (9/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 17.1% Complete (60/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.9 — Boolean values**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **290 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.10 — Introduction to if statements](4_10_introduction_to_if_statements.md)
