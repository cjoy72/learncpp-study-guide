# 28.3 — Output with ostream and ios

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.3 — Output with ostream and ios
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 3 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **95.7%** (Lesson 335 of 350 | **15** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.2 — Input with istream](28_2_input_with_istream.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.4 — Stream classes for strings](28_4_stream_classes_for_strings.md)

---

Source: [LearnCPP 28.3](https://www.learncpp.com/cpp-tutorial/output-with-ostream-and-ios/)

---

## Key Points

- **I/O Manipulators (`<iomanip>`)**:
  - Modify how output is formatted in the stream:
    - `std::boolalpha`: Prints `true`/`false` instead of `1`/`0`.
    - `std::setprecision(n)`: Sets floating-point precision digits.
    - `std::setw(n)`: Sets field width for the *next* output operation (non-sticky!).
    - `std::left` / `std::right`: Text alignment within width.
    - `std::hex` / `std::dec` / `std::oct`: Number base formatting.
- **Sticky vs. Non-Sticky**:
  - Most manipulators (like `std::boolalpha`, `std::hex`, `std::setprecision`) are **sticky** (remain in effect for all future outputs until explicitly changed).
  - `std::setw` is **non-sticky** (applies only to the immediate next output item).

---

## Code Examples

### Example 1: Formatting Columns with `std::setw`
```cpp
#include <iomanip>
#include <iostream>

int main()
{
    std::cout << std::left << std::setw(15) << "Item" << std::setw(10) << "Price" << '
';
    std::cout << std::string(25, '-') << '
';
    std::cout << std::left << std::setw(15) << "Apple" << "$" << std::setw(9) << 1.25 << '
';
    std::cout << std::left << std::setw(15) << "Watermelon" << "$" << std::setw(9) << 4.50 << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Sticky Manipulator
Which of the following formatting manipulators is non-sticky?
1. `std::hex`
2. `std::setw`
3. `std::setprecision`
4. `std::boolalpha`

<details>
<summary><b>Solution & Explanation</b></summary>

**2. `std::setw`**. It resets back to default (0) after a single output operation.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (3/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 95.7% Complete (335/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.3 — Output with ostream and ios**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **15 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.4 — Stream classes for strings](28_4_stream_classes_for_strings.md)
