# 17.11 — C-style string symbolic constants

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.11 — C-style string symbolic constants
> - **Chapter Progress:** `[████████████████░░░░]` **78.6%** (Lesson 11 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **68.0%** (Lesson 238 of 350 | **112** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.10 — C-style strings](17_10_c_style_strings.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.12 — Multidimensional C-style Arrays](17_12_multidimensional_c_style_arrays.md)

---

Source: [LearnCPP 17.11](https://www.learncpp.com/cpp-tutorial/c-style-string-symbolic-constants/)

---

## Key Points

- **String Literals in Memory**:
  - String literals (like `"Alex"`) are placed into read-only static storage duration memory (often the `.rodata` section).
  - Their type is `const char[N]`.
- **`const char*` vs `char[]`**:
  - `const char* name = "Alex";`: Pointer points directly to the read-only string literal in static memory. No copy is made.
  - `char name[] = "Alex";`: Allocates local stack memory of 5 bytes and copies `"Alex\0"` into it.
- **Printing Pointers to `char`**:
  - `std::cout` overloads `operator<<` for `char*` and `const char*` to assume it is a null-terminated C-style string and print its text contents.
  - To print the actual pointer address, cast it: `static_cast<const void*>(ptr)`.

---

## Code Examples

### Example 1: Printing C-Style String vs. Address
```cpp
#include <iostream>

int main()
{
    const char* str{ "Hello" };

    // Prints string content:
    std::cout << "Content: " << str << '
'; // "Hello"

    // Prints pointer memory address:
    std::cout << "Address: " << static_cast<const void*>(str) << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Why `const char*` Instead of `char*`?
Why does modern C++ prohibit assigning a string literal to non-const `char* str = "Hello";`?

<details>
<summary><b>Solution & Explanation</b></summary>

String literals reside in read-only memory. Allowing a non-const `char*` would permit attempting to write to `str[0] = 'h';`, which triggers an immediate hardware write-protection crash (access violation / segmentation fault) at runtime.
</details>

---

### Exercise 2: Printing Pointer Address
How do you print the address of a `const char* name` to `std::cout` instead of its string contents?

<details>
<summary><b>Solution & Explanation</b></summary>

Cast the pointer to `const void*`:
```cpp
std::cout << static_cast<const void*>(name) << '
';
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 78.6% Complete (11/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[██████████████░░░░░░] 68.0% Complete (238/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.11 — C-style string symbolic constants**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **112 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.12 — Multidimensional C-style Arrays](17_12_multidimensional_c_style_arrays.md)
