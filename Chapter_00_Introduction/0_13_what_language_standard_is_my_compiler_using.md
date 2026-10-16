# 0.13 — What language standard is my compiler using?

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.13 — What language standard is my compiler using?
> - **Chapter Progress:** `[███████████████████░]` **92.9%** (Lesson 13 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **3.7%** (Lesson 13 of 350 | **337** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.12 — Configuring your compiler: Choosing a language standard](0_12_configuring_your_compiler_choosing_a_language_standard.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [Chapter 0 — Comprehensive Exercises & Final Review](0_x_chapter_0_comprehensive_exercises.md)

---

> **Source**: [LearnCPP 0.13 — What language standard is my compiler using?](https://www.learncpp.com/cpp-tutorial/what-language-standard-is-my-compiler-using/)

---

## Key Points (Short & Clear)

1. **How C++ Reports Its Active Standard**:
   - Standard-conforming compilers define a built-in preprocessor macro named **`__cplusplus`** that holds a `long` integer representing the active standard's publication year and month (e.g., `202002L` for C++20).
2. **The Visual Studio (`MSVC`) Quirk**:
   - By default, older/unconfigured Visual Studio reports `199711L` in `__cplusplus` for legacy compatibility, and stores the *real* standard code in **`_MSVC_LANG`** instead (unless `/Zc:__cplusplus` is set).
3. **Standard Code Values**:
   - `199711L` $\rightarrow$ **Pre-C++11** (C++98/C++03)
   - `201103L` $\rightarrow$ **C++11**
   - `201402L` $\rightarrow$ **C++14**
   - `201703L` $\rightarrow$ **C++17**
   - `202002L` $\rightarrow$ **C++20**
   - `202302L` $\rightarrow$ **C++23**
   - If the value falls *between* two finalized codes (e.g., `202100L`), the compiler is using an **experimental/preview** version of the next standard (like `-std=c++2b` before C++23 was finalized).

---

## Examples in Action

### Example 1: LearnCPP's `PrintStandard.cpp` Verification Program

Compile and run this program whenever you set up a new IDE or project to verify your active language standard:

```cpp
// This program prints the C++ language standard your compiler is currently using
// Courtesy of learncpp.com
#include <iostream>

const int numStandards = 7;
const long stdCode[numStandards] = { 199711L, 201103L, 201402L, 201703L, 202002L, 202302L, 202612L };
const char* stdName[numStandards] = { "Pre-C++11", "C++11", "C++14", "C++17", "C++20", "C++23", "C++26" };

long getCPPStandard()
{
#if defined (_MSVC_LANG)
    return _MSVC_LANG;
#elif defined (_MSC_VER)
    return -1;
#else
    return __cplusplus;
#endif
}

int main()
{
    long standard = getCPPStandard();

    if (standard == -1)
    {
        std::cout << "Error: Unable to determine your language standard. Sorry.\n";
        return 0;
    }

    for (int i = 0; i < numStandards; ++i)
    {
        if (standard == stdCode[i])
        {
            std::cout << "Your compiler is using " << stdName[i]
                << " (language standard code " << standard << "L)\n";
            break;
        }

        if (standard < stdCode[i])
        {
            std::cout << "Your compiler is using a preview/pre-release of " << stdName[i]
                << " (language standard code " << standard << "L)\n";
            break;
        }
    }

    return 0;
}
```

**Sample Outputs with Different `-std=` Flags:**
```bash
$ g++ -std=c++17 PrintStandard.cpp -o PrintStandard && ./PrintStandard
Your compiler is using C++17 (language standard code 201703L)

$ g++ -std=c++20 PrintStandard.cpp -o PrintStandard && ./PrintStandard
Your compiler is using C++20 (language standard code 202002L)

$ g++ -std=c++23 PrintStandard.cpp -o PrintStandard && ./PrintStandard
Your compiler is using C++23 (language standard code 202302L)
```

---

## Exercises

### Exercise 1: Decode the Standard Code
Match each standard code to the C++ version it represents:
1. `199711L`
2. `201103L`
3. `201703L`
4. `202002L`
5. `202302L`

---

### Exercise 2: Why Check `_MSVC_LANG`?
Why does `getCPPStandard()` check `#if defined (_MSVC_LANG)` before falling back to `return __cplusplus;`?

---

### Exercise 3: Preview / Pre-Release Detection
Suppose `getCPPStandard()` returns `202101L`.
1. Look at the `stdCode` array (`202002L` for C++20, `202302L` for C++23). What will `PrintStandard.cpp` print for `202101L`?
2. If you are just learning C++, do you need to downgrade if your compiler reports a preview version?

---

### Exercise 4: Troubleshooting Wrong Standard Output
You edited `tasks.json` in VS Code to add `"-std=c++20"`, but when you run `PrintStandard.cpp`, it still prints `Your compiler is using C++14 (language standard code 201402L)`. What are **two possible reasons** why your change didn't take effect?

---

## Solutions & Explanations

### Solution 1: Decode the Standard Code
1. `199711L` $\rightarrow$ **Pre-C++11 (C++98 / C++03)** (November 1997)
2. `201103L` $\rightarrow$ **C++11** (March 2011)
3. `201703L` $\rightarrow$ **C++17** (March 2017)
4. `202002L` $\rightarrow$ **C++20** (February 2020)
5. `202302L` $\rightarrow$ **C++23** (February 2023)

---

### Solution 2: Why Check `_MSVC_LANG`?
**Answer:** Microsoft Visual Studio historically kept `__cplusplus` stuck at `199711L` by default (unless a special compiler flag is enabled) and instead exposes the actual selected C++ standard in `_MSVC_LANG`.

---

### Solution 3: Preview / Pre-Release Detection
1. Because `202101L` is greater than `202002L` (C++20) and less than `202302L` (C++23), it triggers `if (standard < stdCode[i])` for `C++23` and prints:
   `Your compiler is using a preview/pre-release of C++23 (language standard code 202101L)`
2. **No**, downgrading is not necessary while learning—just be aware that bleeding-edge features from the upcoming standard might be incomplete or change slightly.

---

### Solution 4: Troubleshooting Wrong Standard Output
1. **Per-project / wrong configuration**: You may have edited the wrong build configuration (e.g., Release instead of Debug) or created a new project without re-applying per-project settings.
2. **IDE ignoring the config file**: Your IDE/extension (common in VS Code when using the Code Runner extension or wrong launch button) may be invoking `g++` directly with default flags instead of reading `tasks.json`.

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 92.9% Complete (13/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 3.7% Complete (13/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.13 — What language standard is my compiler using?**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **337 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [Chapter 0 — Comprehensive Exercises & Final Review](0_x_chapter_0_comprehensive_exercises.md)
