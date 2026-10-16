# 28.2 — Input with istream

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.2 — Input with istream
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 2 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **95.4%** (Lesson 334 of 350 | **16** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.1 — Input and output (I/O) streams](28_1_input_and_output_io_streams.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.3 — Output with ostream and ios](28_3_output_with_ostream_and_ios.md)

---

Source: [LearnCPP 28.2](https://www.learncpp.com/cpp-tutorial/input-with-istream/)

---

## Key Points

- **Extraction Operator (`>>`)**:
  - Skips leading whitespace (spaces, tabs, newlines) by default.
  - Extracts formatted data according to variable type. Stops at first non-matching character or trailing whitespace.
- **Unformatted Input Functions**:
  - `in.get()` / `in.get(ch)`: Reads single characters without skipping whitespace.
  - `in.getline(buffer, size)`: Reads a line into a C-string until newline.
  - `std::getline(in, str)`: Reads a full line of arbitrary length into a `std::string`.
  - `in.gcount()`: Returns the number of unformatted characters extracted by the last operation.
  - `in.ignore(count, delim)`: Discards characters up to delimiter.

---

## Code Examples

### Example 1: `std::getline` Reading Whitespace
```cpp
#include <iostream>
#include <string>

int main()
{
    std::cout << "Enter your full name: ";
    std::string fullName{};
    std::getline(std::cin, fullName); // Reads spaces without stopping!

    std::cout << "Hello, " << fullName << "!
";
    return 0;
}
```

---

## Exercises

### Exercise 1: `std::cin >> x` Followed by `std::getline`
Why does `std::getline` read an empty string if called immediately after `std::cin >> age;`?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::cin >> age;` extracts the number but leaves the trailing newline character (`'
'`) in the input buffer. When `std::getline` runs, it immediately encounters `'
'`, treats it as an empty line, and terminates. To fix this, call `std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '
');` after `>>`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (2/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 95.4% Complete (334/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.2 — Input with istream**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **16 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.3 — Output with ostream and ios](28_3_output_with_ostream_and_ios.md)
