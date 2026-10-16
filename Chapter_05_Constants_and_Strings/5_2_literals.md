# 5.2 — Literals

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.2 — Literals
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 2 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **18.9%** (Lesson 66 of 350 | **284** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.1 — Constant variables (named constants)](5_1_constant_variables_named_constants.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)](5_3_numeral_systems_decimal_binary_hexadecimal_and_octal.md)

---

Source: [LearnCPP 5.2](https://www.learncpp.com/cpp-tutorial/literals/)

---

## Key Points

- **Literals (Literal Constants)**: Unnamed values inserted directly into source code (`5`, `true`, `3.4`, `'a'`, `"Hello"`).
- **Default Literal Types & Common Suffixes**:

| Category | Examples | Default Type | Suffixes to Change Type |
| :--- | :--- | :--- | :--- |
| **Integral** | `5`, `0`, `-3` | `int` | `u`/`U` (`unsigned int`), `L` (`long`), `UL` (`unsigned long`), `LL` (`long long`), `ULL` (`unsigned long long`), `z`/`Z` (signed `size_t`, C++23), `uz`/`UZ` (`std::size_t`, C++23) |
| **Boolean** | `true`, `false` | `bool` | *(none)* |
| **Floating-Point** | `1.2`, `0.0`, `6.02e23` | `double` (**not** `float`!) | `f`/`F` (`float`), `L` (`long double`) |
| **Character** | `'a'`, `'\n'` | `char` | *(prefixes for wide/UTF chars)* |
| **C-style String** | `"Hello"` | `const char[N]` | `s` (`std::string`), `sv` (`std::string_view`) |

- **Suffix Rules & Best Practices**:
  - Most suffixes are case-insensitive, **except** `s` and `sv` (must be lowercase) and `ll`/`LL` (both letters must match case).
  - **Best Practice**: Prefer uppercase **`L`** over lowercase `l` (which looks like digit `1`).
  - You rarely need integer suffixes (`unsigned int b{ 6 };` implicitly converts `6`), but you **do** need **`f`** for `float` literals (`float f{ 4.1f };`) to avoid `double`-to-`float` narrowing warnings.
- **C-style String Literals**:
  - Include an implicit **null terminator (`'\0'`, ASCII 0)** at the end: `"hello"` has 6 chars (`'h'`, `'e'`, `'l'`, `'l'`, `'o'`, `'\0'`) and type `const char[6]`.
  - Unlike other literals, C-style string literals are **`const` objects guaranteed to exist for the entire program lifetime**.
- **Magic Numbers**:
  - A literal with unclear meaning or that may need to change later (e.g., `numClassrooms * 30`).
  - **Best Practice**: Avoid magic numbers; define named `constexpr` constants instead (`constexpr int maxStudentsPerClass{ 30 };`). Obvious values (`0`, `1`, `-1`, `0.0`, unit conversions like `1000` m/km) are not considered magic.

---

## Code Examples

### Example 1: Floating-Point and Integral Literal Suffixes
```cpp
#include <iostream>

int main()
{
    int a{ 5 };           // 5 is int
    long b{ 6 };          // int 6 implicitly converted to long
    auto c{ 7L };         // 7L has type long

    double d{ 4.1 };      // 4.1 is double by default
    float f{ 4.1f };      // 'f' suffix required so literal is float (avoids double -> float warning)
    double avogadro{ 6.02e23 }; // Scientific notation double literal

    std::cout << a << ' ' << b << ' ' << c << ' ' << d << ' ' << f << ' ' << avogadro << '\n';
    return 0;
}
```

### Example 2: Replacing Magic Numbers with Symbolic Constants
```cpp
#include <iostream>

int main()
{
    constexpr int numClassrooms{ 12 };
    constexpr int maxStudentsPerClass{ 30 }; // Clear context, easy to update in one place
    constexpr int totalStudents{ numClassrooms * maxStudentsPerClass };

    std::cout << "Total capacity: " << totalStudents << " students\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: Literal Types and Array Sizes
What is the exact type of each literal below, and how many elements does the C-style string literal `"C++"` have in memory?
1. `42`
2. `42u`
3. `3.14`
4. `3.14f`
5. `"C++"`

<details>
<summary><b>Solution & Explanation</b></summary>

1. `42` -> **`int`**
2. `42u` -> **`unsigned int`**
3. `3.14` -> **`double`** (floating-point literals default to `double`, not `float`!)
4. `3.14f` -> **`float`**
5. `"C++"` -> **`const char[4]`** (4 characters: `'C'`, `'+'`, `'+'`, and the hidden null terminator `'\0'`).
</details>

---

### Exercise 2: Refactor Magic Numbers
Refactor the following code to eliminate magic numbers while keeping non-magic literals intact:
```cpp
double calcFinalPrice(int items)
{
    double subtotal{ items * 19.99 };
    return subtotal + (subtotal * 0.0825);
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
double calcFinalPrice(int items)
{
    constexpr double itemPrice{ 19.99 };
    constexpr double salesTaxRate{ 0.0825 };

    double subtotal{ items * itemPrice };
    return subtotal + (subtotal * salesTaxRate);
}
```

**Explanation:**
`19.99` and `0.0825` lack context and may change in the future, making them magic numbers. Giving them descriptive `constexpr` names documents their meaning and centralizes updates.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (2/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 18.9% Complete (66/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.2 — Literals**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **284 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.3 — Numeral systems (decimal, binary, hexadecimal, and octal)](5_3_numeral_systems_decimal_binary_hexadecimal_and_octal.md)
