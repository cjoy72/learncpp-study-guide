# 28.7 — Random file I/O

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.7 — Random file I/O
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 7 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **96.9%** (Lesson 339 of 350 | **11** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.6 — Basic file I/O](28_6_basic_file_io.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.x — Chapter 28 summary and comprehensive exercises](28_x_chapter_28_summary_and_comprehensive_exercises.md)

---

Source: [LearnCPP 28.7](https://www.learncpp.com/cpp-tutorial/random-file-io/)

---

## Key Points

- **File Pointers**:
  - Streams maintain internal read and write position pointers:
    - **`g` (get pointer)**: Tracks current read position.
    - **`p` (put pointer)**: Tracks current write position.
- **Querying Position**:
  - `inf.tellg()`: Returns current read position (`std::streampos`).
  - `outf.tellp()`: Returns current write position (`std::streampos`).
- **Moving Position (Seeking)**:
  - `inf.seekg(offset, direction)`: Moves read position.
  - `outf.seekp(offset, direction)`: Moves write position.
  - **Directions (`std::ios::seekdir`)**:
    - `std::ios::beg`: Offset relative to beginning of file.
    - `std::ios::cur`: Offset relative to current position.
    - `std::ios::end`: Offset relative to end of file (usually negative offset).

---

## Code Examples

### Example 1: Seeking in a File
```cpp
#include <fstream>
#include <iostream>

int main()
{
    std::ofstream out{ "test.txt" };
    out << "Hello World!";
    out.close();

    std::ifstream in{ "test.txt" };

    // Move read pointer 6 bytes from beginning:
    in.seekg(6, std::ios::beg);

    char ch{};
    in >> ch; // Reads 'W'
    std::cout << "Character at offset 6: " << ch << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Finding File Size via Seek
How do you determine the byte size of a file using `seekg` and `tellg`?

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
inf.seekg(0, std::ios::end); // Seek to end of file
std::streampos fileSize = inf.tellg(); // Query position at end
inf.seekg(0, std::ios::beg); // Return to beginning
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (7/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 96.9% Complete (339/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.7 — Random file I/O**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **11 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.x — Chapter 28 summary and comprehensive exercises](28_x_chapter_28_summary_and_comprehensive_exercises.md)
