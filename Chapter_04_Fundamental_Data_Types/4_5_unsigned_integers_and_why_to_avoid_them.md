# 4.5 — Unsigned integers, and why to avoid them

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.5 — Unsigned integers, and why to avoid them
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **38.5%** (Lesson 5 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.0%** (Lesson 56 of 350 | **294** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.4 — Signed integers](4_4_signed_integers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.6 — Fixed-width integers and size_t](4_6_fixed_width_integers_and_size_t.md)

---

Source: [LearnCPP 4.5](https://www.learncpp.com/cpp-tutorial/unsigned-integers-and-why-to-avoid-them/)

---

## Key Points

- **Unsigned Integers**: Can only hold **non-negative** whole numbers (`0` and positive integers).
  - Defined with the `unsigned` keyword: `unsigned short`, `unsigned int`, `unsigned long`, `unsigned long long`.
- **Unsigned Integer Ranges ($n$-bit)**:
  - Formula: **$0$ to $2^n - 1$**

| Size | Range |
| :--- | :--- |
| **8-bit unsigned** | `0` to `255` |
| **16-bit unsigned** | `0` to `65,535` |
| **32-bit unsigned** | `0` to `4,294,967,295` |
| **64-bit unsigned** | `0` to `18,446,744,073,709,551,615` |

- **Unsigned Overflow (Modulo Wrapping)**:
  - Unlike signed overflow (which is Undefined Behavior), out-of-range unsigned values **wrap around modulo $2^n$** (divided by $2^n$, keeping only the remainder).
  - Example (16-bit `unsigned short`, max `65535`):
    - `65536` wraps around to `0`; `65537` wraps around to `1`.
    - `-1` wraps around to `65535`; `-2` wraps around to `65534`.
- **Why You Should Avoid Unsigned Integers for Quantities**:
  1. **Easy to underflow below `0`**: Subtracting `2u - 3u` doesn't give `-1` — it wraps around to `4,294,967,295`!
  2. **Dangerous mixing of signed and unsigned**: In C++, if a binary expression (like `u - s` or `s < u`) mixes one signed and one unsigned integer, **the signed integer is implicitly converted to unsigned**!
     - Example: Comparing `signed int s{ -1 }` and `unsigned int u{ 1 }` with `s < u` converts `-1` to `4294967295u`, making `-1 < 1` evaluate to **`false`**!
     - Passing `-1` to `void doSomething(unsigned int x)` silently converts `-1` to `4,294,967,295`.
- **Best Practice**:
  - **Favor signed integers** (`int`) for holding quantities (even quantities that can't logically be negative, like age or count) and for math.
  - **Never mix signed and unsigned integers**.
  - Only use unsigned integers when doing **bit manipulation** (Chapter O), when **modulo wrap-around** is explicitly needed (cryptography/RNG), or when required by unavoidable array/container indexing.

---

## Code Examples

### Example 1: Unsigned Modulo Wrap-Around (Top and Bottom)
```cpp
#include <iostream>

int main()
{
    unsigned short x{ 65535 }; // Largest 16-bit unsigned value
    std::cout << "x was: " << x << '\n';

    x = 65536; // Wraps around to 0!
    std::cout << "65536 wraps to: " << x << '\n';

    unsigned short y{ 0 }; // Smallest 16-bit unsigned value
    y = -1; // Wraps around to 65535!
    std::cout << "-1 wraps to:    " << y << '\n';

    return 0;
}
```

### Example 2: The Infamous Signed/Unsigned Comparison Trap
```cpp
#include <iostream>

int main()
{
    signed int s{ -1 };
    unsigned int u{ 1 };

    // TRAP: 's' (-1) is converted to unsigned int (4294967295)!
    // 4294967295 < 1 is FALSE!
    if (s < u)
        std::cout << "-1 is less than 1\n";
    else
        std::cout << "1 is less than -1 (BUG!)\n"; // THIS EXECUTES!

    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Wrap-Around Values
Assuming an **8-bit unsigned integer** (range `0` to `255`, so $2^8 = 256$):
1. What value is stored if you assign `256`?
2. What value is stored if you assign `280`?
3. What value is stored if you assign `-1`?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`0`** ($256 \bmod 256 = 0$).
2. **`24`** ($280 \bmod 256 = 24$).
3. **`255`** ($-1$ wraps around to the maximum value $256 - 1 = 255$).
</details>

---

### Exercise 2: Spot the Bug in Unsigned Subtraction
What does the following program print (assuming 32-bit `unsigned int` where max is `4294967295`), and how should you fix the variable types?
```cpp
#include <iostream>

int main()
{
    unsigned int apples{ 3 };
    int eaten{ 5 };

    std::cout << "Net change: " << apples - eaten << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Output**: `Net change: 4294967294`
- **Why**: Because `apples` is `unsigned int` and `eaten` is signed `int`, `eaten` is converted to `unsigned int`, and the result of `3u - 5u` (`-2`) wraps around modulo $2^{32}$ to $4294967296 - 2 = 4294967294$.
- **Fix**: Change `unsigned int apples{ 3 };` to signed `int apples{ 3 };` so `apples - eaten` evaluates to `-2`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 38.5% Complete (5/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 16.0% Complete (56/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.5 — Unsigned integers, and why to avoid them**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **294 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.6 — Fixed-width integers and size_t](4_6_fixed_width_integers_and_size_t.md)
