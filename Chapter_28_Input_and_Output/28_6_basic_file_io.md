# 28.6 — Basic file I/O

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.6 — Basic file I/O
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 6 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **96.6%** (Lesson 338 of 350 | **12** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.5 — Stream states and input validation](28_5_stream_states_and_input_validation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.7 — Random file I/O](28_7_random_file_io.md)

---

Source: [LearnCPP 28.6](https://www.learncpp.com/cpp-tutorial/basic-file-io/)

---

## Key Points

- **File Streams (`<fstream>`)**:
  - `std::ifstream`: Input file stream (reading files).
  - `std::ofstream`: Output file stream (writing files).
  - `std::fstream`: Bidirectional file stream.
- **RAII File Management**:
  - Opening a file: pass filename to constructor `std::ifstream inf{ "data.txt" };`.
  - Check if opened: `if (!inf) { /* error */ }`.
  - Destructor closes file automatically! Calling `.close()` manually is optional.
- **File Modes**:
  - `std::ios::app`: Append to end of file.
  - `std::ios::binary`: Binary mode (no CRLF translation).
  - `std::ios::trunc`: Overwrite existing file (default for `ofstream`).

---

## Code Examples

### Example 1: Writing and Reading a Text File
```cpp
#include <fstream>
#include <iostream>
#include <string>

int main()
{
    // Write
    {
        std::ofstream outf{ "sample.txt" };
        if (!outf)
        {
            std::cerr << "Failed to open sample.txt for writing!
";
            return 1;
        }
        outf << "Line 1: LearnCPP
";
        outf << "Line 2: Modern C++
";
    } // outf closed automatically here!

    // Read
    {
        std::ifstream inf{ "sample.txt" };
        if (!inf)
        {
            std::cerr << "Failed to open sample.txt for reading!
";
            return 1;
        }

        std::string line{};
        while (std::getline(inf, line))
        {
            std::cout << line << '
';
        }
    } // inf closed automatically here!

    return 0;
}
```

---

## Exercises

### Exercise 1: File Existence Verification
How do you check whether a file was successfully opened by `std::ifstream inf{ "config.ini" };`?

<details>
<summary><b>Solution & Explanation</b></summary>

Use `if (!inf)` or `if (inf.is_open())`. If the file does not exist or permissions fail, `inf` sets `failbit`, causing `!inf` to evaluate to `true`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (6/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 96.6% Complete (338/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.6 — Basic file I/O**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **12 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.7 — Random file I/O](28_7_random_file_io.md)
