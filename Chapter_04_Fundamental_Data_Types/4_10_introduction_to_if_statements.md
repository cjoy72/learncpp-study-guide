# 4.10 — Introduction to if statements

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.10 — Introduction to if statements
> - **Chapter Progress:** `[███████████████░░░░░]` **76.9%** (Lesson 10 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **17.4%** (Lesson 61 of 350 | **289** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.9 — Boolean values](4_9_boolean_values.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.11 — Chars](4_11_chars.md)

---

Source: [LearnCPP 4.10](https://www.learncpp.com/cpp-tutorial/introduction-to-if-statements/)

---

## Key Points

- **`if` Statement**: Executes `true_statement` only if `condition` evaluates to `true`:
  ```cpp
  if (condition)
      true_statement;
  ```
- **`if-else` Statement**: Executes `true_statement` if `condition` is `true`, otherwise executes `false_statement`:
  ```cpp
  if (condition)
      true_statement;
  else
      false_statement;
  ```
- **Chaining `if-else` Statements**: Evaluates conditions in order until one is `true`:
  ```cpp
  if (x > 0)
      std::cout << "Positive\n";
  else if (x < 0)
      std::cout << "Negative\n";
  else
      std::cout << "Zero\n";
  ```
- **Non-Boolean Conditionals**: If the condition is a number (`if (x)`), `0` converts to `false` and **any non-zero value converts to `true`**.
- **Early Returns**: A `return` statement before the end of a function that exits immediately when a condition is met (e.g., `if (x < 0) return -x;`).
- **Anti-Pattern to Avoid**: Never write:
  ```cpp
  if (condition)
      return true;
  else
      return false;
  ```
  Instead, simply write **`return condition;`**!

---

## Code Examples

### Example 1: Chained `if-else` and Early Return (`abs`)
```cpp
#include <iostream>

int absValue(int x)
{
    if (x < 0)
        return -x; // Early return when x is negative

    return x;
}

int main()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;

    if (x > 0)
        std::cout << x << " is positive.\n";
    else if (x < 0)
        std::cout << x << " is negative (abs = " << absValue(x) << ").\n";
    else
        std::cout << "You entered zero.\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Single-Digit Prime Checker (Official LearnCPP Quiz)
A prime number is a whole number greater than 1 that can only be divided evenly by 1 and itself. Write a program that asks the user to enter a number `0` through `9` (inclusive). If the user enters a prime digit (`2`, `3`, `5`, or `7`), print `"The digit is prime"`. Otherwise, print `"The digit is not prime"`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

bool isPrime(int x)
{
    if (x == 2)
        return true;
    else if (x == 3)
        return true;
    else if (x == 5)
        return true;
    else if (x == 7)
        return true;

    return false;
}

int main()
{
    std::cout << "Enter a number 0 through 9: ";
    int x{};
    std::cin >> x;

    if (isPrime(x))
        std::cout << "The digit is prime\n";
    else
        std::cout << "The digit is not prime\n";

    return 0;
}
```
</details>

---

### Exercise 2: Simplify Redundant `if-else` Return (Official LearnCPP Quiz)
Simplify the `isAllowedToTakeFunRide()` function below without changing its behavior:
```cpp
bool isAllowedToTakeFunRide()
{
    std::cout << "How tall are you? (cm)\n";
    double height{};
    std::cin >> height;

    if (height >= 140.0)
        return true;
    else
        return false;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
bool isAllowedToTakeFunRide()
{
    std::cout << "How tall are you? (cm)\n";
    double height{};
    std::cin >> height;

    return height >= 140.0; // Directly returns the bool result of >=
}
```

**Explanation:**
Because `height >= 140.0` already evaluates to `true` or `false`, wrapping it in `if (...) return true; else return false;` is completely redundant.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 76.9% Complete (10/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 17.4% Complete (61/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.10 — Introduction to if statements**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **289 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.11 — Chars](4_11_chars.md)
