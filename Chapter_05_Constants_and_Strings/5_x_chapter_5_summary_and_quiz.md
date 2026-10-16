# 5.x — Chapter 5 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.x — Chapter 5 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 10 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **21.1%** (Lesson 74 of 350 | **276** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.9 — std::string_view (part 2)](5_9_std_string_view_part_2.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [6.1 — Operator precedence and associativity](../Chapter_06_Operators/6_1_operator_precedence_and_associativity.md)

---

Source: [LearnCPP 5.x](https://www.learncpp.com/cpp-tutorial/chapter-5-summary-and-quiz/)

---

## Chapter 5 Quick Reference Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **`const` Variables** | Value cannot change after initialization. Place `const` before type (`const int x{ 5 };`). Do **not** use `const` on value parameters or by-value return types. Prefer over `#define` macros. |
| **Type Qualifiers** | Keywords modifying a type's behavior (`const` and `volatile`, known as cv-qualifiers). |
| **Literals & Suffixes** | Unnamed values in code. Default types: `5` (`int`), `5.0` (`double`), `'a'` (`char`), `"hi"` (`const char[3]`). Use `f` for `float` (`4.1f`), `L` for `long`, `s` for `std::string`, `sv` for `std::string_view`. Avoid **magic numbers**. |
| **Numeral Systems** | Decimal (base 10), Binary (`0b1010`, base 2), Octal (`012`, base 8 — avoid!), Hexadecimal (`0xF`, base 16, 2 hex digits = 1 byte). Use `'` as a digit separator (`1'000'000`). Print binary with `std::bitset<N>` or `std::format("{:b}", x)`. |
| **As-If Rule & Optimization** | Compilers can transform code freely as long as observable behavior is unchanged. Key techniques: **constant folding** (`3+4` $\rightarrow$ `7`), **constant propagation**, and **dead code elimination**. |
| **Constant Expressions** | Expressions where every part is evaluatable at compile-time. Only `constexpr` variables and `const` *integral* variables with constant expression initializers are usable in constant expressions (`const double` is NOT!). |
| **`constexpr` Variables** | Must be initialized with a constant expression (compile error otherwise). Use `constexpr` for compile-time constants and `const` for runtime constants. Function parameters cannot be `constexpr`. |
| **`std::string`** | Owner string in `<string>`. Expensive to copy (do not pass by value!). Read full lines with `std::getline(std::cin >> std::ws, str)`. Get length via `static_cast<int>(str.length())` or `std::ssize(str)` (C++20). |
| **`std::string_view`** | Lightweight read-only viewer in `<string_view>` (C++17). Best for read-only function parameters, `constexpr` string constants, and returning C-style string literals. Beware **dangling/invalidated views**! |

---

## Official LearnCPP Chapter 5 Quiz

### Quiz Question 1: Constants Concepts
1. Why are named constants often a better choice than literal constants?
2. Why are `const`/`constexpr` variables usually a better choice than `#define`d symbolic constants?

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

1. Using literal constants (**magic numbers**) makes your program harder to understand and harder to modify. Named symbolic constants document what the values represent, and changing a symbolic constant at its definition updates it everywhere it is used.
2. `#define` macros do not obey C++ scoping rules (causing accidental text replacements and naming conflicts) and are stripped by the preprocessor so they do not show up in the debugger.
</details>

---

### Quiz Question 2: Find the 3 Issues
Find 3 issues in the following code:
```cpp
#include <cstdint> // for std::uint8_t
#include <iostream>

int main()
{
  std::cout << "How old are you?\n";

  std::uint8_t age{};
  std::cin >> age;

  std::cout << "Allowed to drive a car in Texas: ";

  if (age >= 16)
      std::cout << "Yes";
  else
      std::cout << "No";

  std::cout << '.\n';

  return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 2)</b></summary>

1. **`std::uint8_t age{};` (Line 8)**: `std::uint8_t` is typically aliased to `unsigned char`, so `std::cin >> age` reads a single character (`'1'` = ASCII `49` when the user types `18`) instead of an integer! Use a normal **`int age{};`** (and remove `#include <cstdint>`).
2. **Magic number `16` (Line 13)**: Replace `16` with a descriptive `constexpr int minDrivingAge{ 16 };`.
3. **Multicharacter literal `'.\n'` (Line 18)**: Single quotes can only hold a single char; `'.\n'` is a multicharacter literal that prints an implementation-defined integer! Use double quotes **`".\n"`**.
</details>

---

### Quiz Question 3: `std::string` vs `std::string_view`
1. What are the primary differences between `std::string` and `std::string_view`?
2. What can go wrong when using a `std::string_view`?

<details>
<summary><b>Solution & Explanation (Question 3)</b></summary>

1. **`std::string`** is an owning, modifiable string type that is expensive to initialize and copy. **`std::string_view`** provides a lightweight, read-only view of an existing string without copying and is cheap to initialize and copy.
2. If the underlying string being viewed is **destroyed** or **modified** before the `std::string_view` is finished being used, the `std::string_view` becomes **dangling / invalidated**, and using it causes **Undefined Behavior**.
</details>

---

### Quiz Question 4 & 5: Compare Two People's Ages
**Question 4:** Write a program that asks for the name and age of two people, then prints which person is older.
Sample output:
```text
Enter the name of person #1: John Bacon
Enter the age of John Bacon: 37
Enter the name of person #2: David Jenkins
Enter the age of David Jenkins: 44
David Jenkins (age 44) is older than John Bacon (age 37).
```
**Question 5:** In the solution to Question 4, why can't variable `age1` in `main` be `constexpr`?

<details>
<summary><b>Solution & Explanation (Questions 4 & 5)</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

std::string getName(int num)
{
    std::cout << "Enter the name of person #" << num << ": ";
    std::string name{};
    std::getline(std::cin >> std::ws, name); // read a full line of text into name

    return name;
}

int getAge(std::string_view sv)
{
    std::cout << "Enter the age of " << sv << ": ";
    int age{};
    std::cin >> age;

    return age;
}

void printOlder(std::string_view name1, int age1, std::string_view name2, int age2)
{
    if (age1 > age2)
        std::cout << name1 << " (age " << age1 << ") is older than " << name2 << " (age " << age2 << ").\n";
    else
        std::cout << name2 << " (age " << age2 << ") is older than " << name1 << " (age " << age1 << ").\n";
}

int main()
{
    const std::string name1{ getName(1) };
    const int age1{ getAge(name1) };

    const std::string name2{ getName(2) };
    const int age2{ getAge(name2) };

    printOlder(name1, age1, name2, age2);

    return 0;
}
```

**Answer to Question 5:**
A `constexpr` variable requires a **constant expression initializer** known at compile-time. Because `getAge()` reads user input at runtime (and is not a `constexpr` function), `getAge(name1)` is a runtime expression, so `age1` can only be `const`, not `constexpr`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (10/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 21.1% Complete (74/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.x — Chapter 5 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **276 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [6.1 — Operator precedence and associativity](../Chapter_06_Operators/6_1_operator_precedence_and_associativity.md)
