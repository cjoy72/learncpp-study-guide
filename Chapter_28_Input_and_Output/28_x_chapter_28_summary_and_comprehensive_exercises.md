# 28.x — Chapter 28 summary and comprehensive exercises

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.x — Chapter 28 summary and comprehensive exercises
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 8 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **97.1%** (Lesson 340 of 350 | **10** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.7 — Random file I/O](28_7_random_file_io.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [A.1 — Static and dynamic libraries](../Appendix_A_Miscellaneous/A_1_static_and_dynamic_libraries.md)

---

Source: [LearnCPP 28.x](https://www.learncpp.com/cpp-tutorial/)

---

## Chapter Summary

- **Stream Hierarchy**: `ios_base` -> `ios` -> `istream` / `ostream` -> `iostream`.
- **Formatting**: Use `<iomanip>` manipulators (`setw`, `setprecision`, `boolalpha`, `hex`).
- **String Streams**: `std::stringstream` enables easy string tokenization and in-memory formatting.
- **Stream State Flags**: `good()`, `fail()`, `eof()`, `bad()`. Reset flags with `.clear()`.
- **File I/O**: `std::ifstream` and `std::ofstream` provide automatic RAII file open/close management.
- **Random Access**: Use `seekg`/`seekp` with `beg`, `cur`, `end` offsets, and `tellg`/`tellp` to query position.

---

## Comprehensive Chapter Exercises

### Exercise 1: Word Count Utility
Write a function `int countWordsInFile(std::string_view filename)` that opens a text file, counts all words separated by whitespace using `std::ifstream`, and returns the total word count. If the file cannot be opened, return `-1`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <fstream>
#include <string>
#include <string_view>

int countWordsInFile(std::string_view filename)
{
    std::ifstream file{ std::string{ filename } };
    if (!file)
        return -1;

    int wordCount{ 0 };
    std::string word{};
    while (file >> word) // >> automatically skips whitespace
    {
        ++wordCount;
    }

    return wordCount;
}
```
</details>

---

### Exercise 2: Structured Log Parser
Given lines of comma-separated log entries (e.g., `"2026-10-16,ERROR,404"`), write a function using `std::stringstream` to parse and extract the date, severity, and status code.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <sstream>
#include <string>

struct LogEntry
{
    std::string date{};
    std::string severity{};
    int code{};
};

LogEntry parseLog(const std::string& line)
{
    std::stringstream ss{ line };
    LogEntry entry{};
    char comma{};

    std::getline(ss, entry.date, ',');
    std::getline(ss, entry.severity, ',');
    ss >> entry.code;

    return entry;
}

int main()
{
    LogEntry log = parseLog("2026-10-16,ERROR,404");
    std::cout << "Date: " << log.date << " | Severity: " << log.severity << " | Code: " << log.code << '
';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (8/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 97.1% Complete (340/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.x — Chapter 28 summary and comprehensive exercises**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **10 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [A.1 — Static and dynamic libraries](../Appendix_A_Miscellaneous/A_1_static_and_dynamic_libraries.md)
