# 17.10 — C-style strings

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.10 — C-style strings
> - **Chapter Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 10 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **67.7%** (Lesson 237 of 350 | **113** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.9 — Pointer arithmetic and subscripting](17_9_pointer_arithmetic_and_subscripting.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.11 — C-style string symbolic constants](17_11_c_style_string_symbolic_constants.md)

---

Source: [LearnCPP 17.10](https://www.learncpp.com/cpp-tutorial/c-style-strings/)

---

## Key Points

- **C-Style Strings**:
  - Simply a C-style array of characters (`char[]`) terminated by a **null-terminator character** (`'\0'`, ASCII value 0).
  - Example: `"hello"` occupies **6 bytes** in memory: `'h'`, `'e'`, `'l'`, `'l'`, `'o'`, `'\0'`.
- **String Manipulation Functions (`<cstring>`)**:
  - `std::strlen(s)`: Returns character count before `'\0'`.
  - `std::strcpy`, `std::strcat`: Vulnerable to buffer overflows; do not use in modern C++!
- **Best Practice**:
  - **Avoid C-style strings!** Use `std::string` for dynamic/owned strings and `std::string_view` for read-only strings.

---

## Code Examples

### Example 1: Iterating a C-style String via Pointer Arithmetic
```cpp
#include <iostream>

void printCString(const char* str)
{
    // Step pointer until null-terminator is reached
    while (*str != '\0')
    {
        std::cout << *str;
        ++str; // Advance to next character
    }
    std::cout << '
';
}

int main()
{
    const char greeting[]{ "Hello, world!" };
    printCString(greeting);

    return 0;
}
```

---

## Exercises

### Exercise 1: Null Terminator Requirement (Official LearnCPP Quiz)
What happens if a C-style string is created without a null terminator `'\0'`, and passed to `std::cout` or `std::strlen`?

<details>
<summary><b>Solution & Explanation</b></summary>

Functions like `std::cout` and `std::strlen` continuously read forward in memory until they encounter a byte equal to `0`. Without a null terminator, the function will read past the allocated buffer into neighboring memory (buffer over-read / undefined behavior) until it happens to hit a zero byte or triggers a memory segmentation fault.
</details>

---

### Exercise 2: Size vs Length
For `const char str[]{ "C++" };`, what is `sizeof(str)` and what is `std::strlen(str)`?

<details>
<summary><b>Solution & Explanation</b></summary>

- `sizeof(str) == 4` (3 characters `'C'`, `'+'`, `'+'` plus 1 null-terminator byte `'\0'`).
- `std::strlen(str) == 3` (counts only characters up to the null-terminator).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 71.4% Complete (10/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[██████████████░░░░░░] 67.7% Complete (237/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.10 — C-style strings**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **113 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.11 — C-style string symbolic constants](17_11_c_style_string_symbolic_constants.md)
