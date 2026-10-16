# 4.11 — Chars

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.11 — Chars
> - **Chapter Progress:** `[█████████████████░░░]` **84.6%** (Lesson 11 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **17.7%** (Lesson 62 of 350 | **288** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.10 — Introduction to if statements](4_10_introduction_to_if_statements.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.12 — Introduction to type conversion and static_cast](4_12_introduction_to_type_conversion_and_static_cast.md)

---

Source: [LearnCPP 4.11](https://www.learncpp.com/cpp-tutorial/chars/)

---

## Key Points

- **`char` Data Type**: An integral type (always **1 byte**) designed to hold a single character (letter, digit symbol, punctuation, or whitespace).
  - Stored in memory as an integer **ASCII code** (0 to 127):
    - `'0'`–`'9'` = ASCII **48–57**
    - `'A'`–`'Z'` = ASCII **65–90**
    - `'a'`–`'z'` = ASCII **97–122**
    - `' '` (space) = ASCII **32**
- **Initializing `char`s**:
  - Always use single-quoted character literals: `char ch{ 'a' };` (stored as `97`).
  - **Warning**: Do NOT confuse character digits with integers! `char c1{ '5' };` stores ASCII **53** (the symbol `'5'`), whereas `char c2{ 5 };` stores unprintable ASCII code **5**!
- **Inputting `char`s (`std::cin >> ch` vs. `std::cin.get(ch)`)**:
  - If the user types `"abcd"`, `std::cin >> ch` extracts only `'a'` and leaves `"bcd"` queued in the input buffer for future extractions!
  - `std::cin >> ch` **skips leading whitespace** (spaces, tabs, newlines).
  - To read whitespace characters too, use **`std::cin.get(ch)`**.
- **Escape Sequences** (start with a **backslash `\`**, never a forward slash `/`):
  - `'\n'` (newline), `'\t'` (horizontal tab), `'\''` (single quote), `'\"'` (double quote), `'\\'` (backslash), `'\x6F'` (hex char).
- **Single Quotes vs. Double Quotes & Multicharacter Literals**:
  - Put single characters in **single quotes** (`'a'`, `'\n'`).
  - **Never put multiple characters inside single quotes** (e.g., `'/n'` or `'!\n'`)! That creates a non-standard **multicharacter literal** which prints a bizarre integer like `12142` or `8458` instead of text!

---

## Code Examples

### Example 1: Printing `char`, Escape Sequences, and `std::cin.get()`
```cpp
#include <iostream>

int main()
{
    char ch1{ 'a' }; // Preferred: character literal
    char ch2{ 98 };  // Not preferred: ASCII code 98 is 'b'
    std::cout << ch1 << ch2 << '\n'; // Prints: ab

    // Escape sequences:
    std::cout << "Column1\tColumn2\n";
    std::cout << "He said, \"C++ is fast!\" and typed a backslash: \\\n";

    return 0;
}
```

### Example 2: The Multicharacter Literal Trap (`'/n'` vs `'\n'`)
```cpp
#include <iostream>

int main()
{
    int x{ 5 };
    std::cout << x << '\n';  // GOOD: prints 5 followed by a newline
    // std::cout << x << '/n';  // BUG: '/n' is a multicharacter literal -> prints "512142"!
    // std::cout << x << '!\n'; // BUG: '!\n' is a multicharacter literal -> prints "58458"!
    std::cout << x << "!\n"; // GOOD: 2 characters belong in DOUBLE quotes!

    return 0;
}
```

---

## Exercises

### Exercise 1: Trace `std::cin >> ch` vs `std::cin.get(ch)`
Suppose the user types `x y` (the letter `x`, a space, and the letter `y`, then Enter):
1. What do `ch1` and `ch2` hold after:
   ```cpp
   char ch1{}, ch2{};
   std::cin >> ch1;
   std::cin >> ch2;
   ```
2. What do `ch1` and `ch2` hold after:
   ```cpp
   char ch1{}, ch2{};
   std::cin.get(ch1);
   std::cin.get(ch2);
   ```

<details>
<summary><b>Solution & Explanation</b></summary>

1. `ch1` is `'x'` and `ch2` is `'y'` (because `std::cin >>` skips leading whitespace, so it skips the space between `x` and `y`).
2. `ch1` is `'x'` and `ch2` is `' '` (the space character, because `std::cin.get()` does **not** skip whitespace).
</details>

---

### Exercise 2: Spot 3 Character Bugs
Find and explain all 3 bugs in the following snippet:
```cpp
char digit{ 7 };
std::cout << "Digit: " << digit << '/n';
std::cout << "Done!' << '\n';
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`char digit{ 7 };`**: Initializes `digit` with unprintable ASCII code 7 (Bell) instead of the character `'7'` (ASCII 55). Fix: `char digit{ '7' };`.
2. **`'/n'`**: Uses a forward slash instead of a backslash, creating a multicharacter literal that prints an integer. Fix: `'\n'`.
3. **`"Done!'`**: Mismatched quotes (starts with `"` and ends with `'`). Fix: `"Done!"`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 84.6% Complete (11/13 Lessons in Chapter 4: Fundamental Data Types)
[████░░░░░░░░░░░░░░░░] 17.7% Complete (62/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.11 — Chars**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **288 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.12 — Introduction to type conversion and static_cast](4_12_introduction_to_type_conversion_and_static_cast.md)
