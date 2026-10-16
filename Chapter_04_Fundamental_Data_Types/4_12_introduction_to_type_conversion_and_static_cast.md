# 4.12 — Introduction to type conversion and static_cast

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.12 — Introduction to type conversion and static_cast
> - **Chapter Progress:** `[██████████████████░░]` **92.3%** (Lesson 12 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **18.0%** (Lesson 63 of 350 | **287** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.11 — Chars](4_11_chars.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.x — Chapter 4 Summary and Comprehensive Quiz](4_x_chapter_4_summary_and_quiz.md)

---

Source: [LearnCPP 4.12](https://www.learncpp.com/cpp-tutorial/introduction-to-type-conversion-and-static_cast/)

---

## Key Points

- **Type Conversion**: Converting a value from one type to another.
  - Type conversion **never modifies the original variable** — it produces a **new temporary value** of the target type!
- **Implicit Type Conversion**: Performed automatically by the compiler when one type is expected and another is provided (e.g., passing `int 5` to `void print(double x)` converts `5` -> `5.0`).
  - **Unsafe (Narrowing) Conversions**: Converting `double` -> `int` drops the fractional part (`5.5` -> `5`). Compiler warns on `print(5.5)` and **errors on brace initialization** `int x{ 5.5 };`.
- **Explicit Type Conversion via `static_cast<new_type>(expression)`**:
  - Tells the compiler you intentionally want to convert a value to `new_type`, suppressing narrowing warnings:
    ```cpp
    print(static_cast<int>(5.5)); // Explicitly converts 5.5 -> 5 without warnings
    ```
- **Common Uses of `static_cast`**:
  1. **Dropping fractional parts intentionally**: `static_cast<int>(5.5)` -> `5`.
  2. **Printing a `char` (or `std::int8_t`) as its integer ASCII code**:
     ```cpp
     char ch{ 'a' };
     std::cout << static_cast<int>(ch) << '\n'; // Prints 97 instead of 'a'
     ```
  3. **Converting between signed and unsigned integers**: `static_cast<int>(u)` (as of C++20, out-of-range values modulo-wrap in both directions).

---

## Code Examples

### Example 1: Using `static_cast` for `double -> int`, `char -> int`, and `std::int8_t -> int`
```cpp
#include <cstdint>
#include <iostream>

void printInt(int x)
{
    std::cout << "Int value: " << x << '\n';
}

int main()
{
    // 1. Intentional double -> int conversion (drops .5 without compiler warning):
    double price{ 19.99 };
    printInt(static_cast<int>(price)); // Prints 19

    // 2. Printing a char's ASCII code:
    char ch{ 'a' };
    std::cout << ch << " has ASCII code " << static_cast<int>(ch) << '\n'; // Prints: a has ASCII code 97

    // 3. Ensuring std::int8_t prints as a number, not a char:
    std::int8_t smallNum{ 65 };
    std::cout << "smallNum = " << static_cast<int>(smallNum) << '\n'; // Always prints 65 (not 'A')

    return 0;
}
```

---

## Exercises

### Exercise 1: Print Character and Its ASCII Code with `static_cast` (Official LearnCPP Quiz #1)
Write a short program where the user is asked to enter a single character. Print the value of the character and its ASCII code using `static_cast`.
Expected output:
```text
Enter a single character: a
You entered 'a', which has ASCII code 97.
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    std::cout << "Enter a single character: ";
    char c{};
    std::cin >> c;

    std::cout << "You entered '" << c << "', which has ASCII code " << static_cast<int>(c) << ".\n";

    return 0;
}
```

**Explanation:**
`c` itself prints as a character (`'a'`), while `static_cast<int>(c)` produces a temporary `int` holding `97`, which `std::cout` prints as an integer.
</details>

---

### Exercise 2: Print ASCII Code Using Implicit Conversion (Official LearnCPP Quiz #2)
Modify the program from Exercise 1 to print the ASCII code using **implicit type conversion** instead of `static_cast` (show at least 2 ways). *(Note: Prefer `static_cast` in real code!)*

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Way 2 helper: implicit conversion when passing char to int parameter (or returning char as int)
int charToInt(int x)
{
    return x;
}

int main()
{
    std::cout << "Enter a single character: ";
    char c{};
    std::cin >> c;

    // Way 1: Initialize an int variable with the char (safe widening conversion)
    int ascii{ c };
    std::cout << "Way 1: '" << c << "' has ASCII code " << ascii << ".\n";

    // Way 2: Pass char to a function expecting int
    std::cout << "Way 2: '" << c << "' has ASCII code " << charToInt(c) << ".\n";

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 92.3% Complete (12/13 Lessons in Chapter 4: Fundamental Data Types)
[████░░░░░░░░░░░░░░░░] 18.0% Complete (63/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.12 — Introduction to type conversion and static_cast**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **287 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.x — Chapter 4 Summary and Comprehensive Quiz](4_x_chapter_4_summary_and_quiz.md)
