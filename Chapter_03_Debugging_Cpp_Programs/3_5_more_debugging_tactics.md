# 3.5 — More debugging tactics

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 3.5 — More debugging tactics
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **45.5%** (Lesson 5 of 11 in *Chapter 3: Debugging C++ Programs*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **12.9%** (Lesson 45 of 350 | **305** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [3.4 — Basic debugging tactics](3_4_basic_debugging_tactics.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 3: Debugging C++ Programs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [3.6 — Using an integrated debugger: Stepping](3_6_using_an_integrated_debugger_stepping.md)

---

Source: [LearnCPP 3.5](https://www.learncpp.com/cpp-tutorial/more-debugging-tactics/)

---

## Key Points

- **Mitigating Print-Debugging Downsides**:
  1. **Conditionalizing Debug Code via `#ifdef`**:
     - Define `#define ENABLE_DEBUG` at the top of the file (or in a shared header) and wrap debug prints in `#ifdef ENABLE_DEBUG ... #endif`.
     - **Pros**: You can leave debug statements in the code and toggle them all on/off by commenting out a single `#define ENABLE_DEBUG` line.
     - **Cons**: Increases code clutter and risks typos in macro names (`#ifdef ENABLE_DEBG`).
  2. **Using a Logger**:
     - **Log**: A sequential, usually timestamped record of events written to a **log file** on disk.
     - **Pros**:
       - Separates diagnostic output from normal console output (`std::cout`).
       - Log files can be saved and sent by users to help you diagnose bugs on their machines.
       - Logging libraries (`plog`, `spdlog`) let you change the log level (e.g., `plog::debug` vs `plog::none`) in one line without `#ifdef` clutter!
     - *Note*: C++ has a built-in `std::clog` stream (writes to standard error by default), but in real projects, third-party loggers like **`spdlog`** or **`plog`** are preferred.

---

## Code Examples

### Example 1: Conditional Debug Statements with `#ifdef ENABLE_DEBUG`
```cpp
#include <iostream>

#define ENABLE_DEBUG // Comment out this single line to disable all debug output!

int getUserInput()
{
#ifdef ENABLE_DEBUG
std::cerr << "getUserInput() called\n";
#endif
    std::cout << "Enter a number: ";
    int x{};
    std::cin >> x;
    return x;
}

int main()
{
#ifdef ENABLE_DEBUG
std::cerr << "main() called\n";
#endif
    int x{ getUserInput() };
    std::cout << "You entered: " << x << '\n';

    return 0;
}
```

### Example 2: What Third-Party Logging Looks Like (`plog` illustration)
```cpp
#include <plog/Log.h>
#include <plog/Initializers/RollingFileInitializer.h>
#include <iostream>

int getUserInput()
{
    PLOGD << "getUserInput() called"; // Written to Logfile.txt, not the console!

    std::cout << "Enter a number: ";
    int x{};
    std::cin >> x;
    return x;
}

int main()
{
    // Use plog::debug to enable logging, or plog::none to disable it cleanly:
    plog::init(plog::debug, "Logfile.txt");

    PLOGD << "main() called";

    int x{ getUserInput() };
    std::cout << "You entered: " << x << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Add Conditional Debugging Across Multiple Functions
Wrap the `std::cerr` debug statements in the program below using `#ifdef ENABLE_DEBUG` so they can be disabled by commenting out a single line at the top:
```cpp
#include <iostream>

int square(int x)
{
    std::cerr << "square(" << x << ") called\n";
    return x * x;
}

int main()
{
    std::cerr << "main() started\n";
    std::cout << square(5) << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

#define ENABLE_DEBUG // Comment out to disable all debug prints

int square(int x)
{
#ifdef ENABLE_DEBUG
std::cerr << "square(" << x << ") called\n";
#endif
    return x * x;
}

int main()
{
#ifdef ENABLE_DEBUG
std::cerr << "main() started\n";
#endif
    std::cout << square(5) << '\n';
    return 0;
}
```
</details>

---

### Exercise 2: `#ifdef` vs. Logger Trade-offs
Give 3 advantages of using a logging library (writing to `Logfile.txt`) over `#ifdef ENABLE_DEBUG` with `std::cerr`.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Uncluttered Console Output**: Log messages go to a file on disk (`Logfile.txt`) instead of mixing with the user's normal console output.
2. **Cleaner Source Code**: You don't have to wrap every single log statement in `#ifdef` / `#endif` blocks; you can turn logging on/off via a single initialization call.
3. **Shareable Diagnostics**: If a crash or bug happens on a user's computer, they can email you `Logfile.txt` with timestamps, thread IDs, and line numbers.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 45.5% Complete (5/11 Lessons in Chapter 3: Debugging C++ Programs)
[███░░░░░░░░░░░░░░░░░] 12.9% Complete (45/350 Total Lessons in Course)
```

- **What you just studied:** You completed **3.5 — More debugging tactics**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 3: Debugging C++ Programs*.
- **Remaining in entire course:** **305 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [3.6 — Using an integrated debugger: Stepping](3_6_using_an_integrated_debugger_stepping.md)
