# 28.4 — Stream classes for strings

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 28.4 — Stream classes for strings
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 4 of 8 in *Chapter 28: Input and Output (I/O)*)
> - **Overall Course Progress:** `[███████████████████░]` **96.0%** (Lesson 336 of 350 | **14** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [28.3 — Output with ostream and ios](28_3_output_with_ostream_and_ios.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 28: Input and Output (I/O)](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.5 — Stream states and input validation](28_5_stream_states_and_input_validation.md)

---

Source: [LearnCPP 28.4](https://www.learncpp.com/cpp-tutorial/stream-classes-for-strings/)

---

## Key Points

- **String Streams (`<sstream>`)**:
  - Provide stream I/O interfaces operating entirely in-memory on strings:
    - `std::istringstream`: String input stream (extracting from string).
    - `std::ostringstream`: String output stream (building string via `<<`).
    - `std::stringstream`: Bidirectional string stream.
- **Conversion and Formatting**:
  - Easy way to convert numbers to strings or parse mixed data types out of string tokens.
  - Member function `.str()`: Retrieves the buffer as `std::string`.
  - Member function `.str(newStr)`: Sets the buffer contents.

---

## Code Examples

### Example 1: Parsing Data with `std::stringstream`
```cpp
#include <iostream>
#include <sstream>
#include <string>

int main()
{
    std::string data{ "Alice 28 92.5" };
    std::stringstream ss{ data };

    std::string name{};
    int age{};
    double score{};

    ss >> name >> age >> score;

    std::cout << name << " is " << age << " and scored " << score << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Number to Hex String
Write a function `std::string toHex(int value)` using `std::ostringstream` that returns an integer formatted in hexadecimal with a `0x` prefix.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <sstream>
#include <string>

std::string toHex(int value)
{
    std::ostringstream oss;
    oss << "0x" << std::hex << value;
    return oss.str();
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (4/8 Lessons in Chapter 28: Input and Output (I/O))
[███████████████████░] 96.0% Complete (336/350 Total Lessons in Course)
```

- **What you just studied:** You completed **28.4 — Stream classes for strings**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 28: Input and Output (I/O)*.
- **Remaining in entire course:** **14 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [28.5 — Stream states and input validation](28_5_stream_states_and_input_validation.md)
