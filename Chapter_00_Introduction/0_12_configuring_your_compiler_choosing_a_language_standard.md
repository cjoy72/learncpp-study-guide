# 0.12 — Configuring your compiler: Choosing a language standard

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.12 — Configuring your compiler: Choosing a language standard
> - **Chapter Progress:** `[█████████████████░░░]` **85.7%** (Lesson 12 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **3.4%** (Lesson 12 of 350 | **338** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.11 — Configuring your compiler: Warning and error levels](0_11_configuring_your_compiler_warning_and_error_levels.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.13 — What language standard is my compiler using?](0_13_what_language_standard_is_my_compiler_using.md)

---

> **Source**: [LearnCPP 0.12 — Configuring your compiler: Choosing a language standard](https://www.learncpp.com/cpp-tutorial/configuring-your-compiler-choosing-a-language-standard/)

---

## Key Points (Short & Clear)

1. **Why Configure the Language Standard?**:
   - Many compilers default to an older standard like **C++14** (or even pre-C++11), disabling newer features from C++17, C++20, and C++23.
2. **Standard Names vs. Development Code Names**:
   - Before a standard's publication year is finalized, it uses a **development name**:
     - `C++0x` $\rightarrow$ **C++11** (`ISO/IEC 14882:2011`)
     - `C++1y` $\rightarrow$ **C++14** (`ISO/IEC 14882:2014`)
     - `C++1z` $\rightarrow$ **C++17** (`ISO/IEC 14882:2017`)
     - `C++2a` $\rightarrow$ **C++20** (`ISO/IEC 14882:2020`)
     - `C++2b` $\rightarrow$ **C++23** (`ISO/IEC 14882:2024`)
     - `C++2c` $\rightarrow$ **C++26** (Upcoming)
3. **Which Standard Should You Choose?**:
   - **Professional teams**: Often pick 1–2 versions back (e.g., C++17 or C++20) for mature compiler support and cross-platform stability.
   - **Personal projects & Learning**: Pick the **latest finalized standard** your compiler supports (**C++20** or **C++23**; minimum **C++17** for LearnCPP).
4. **How to Set the Standard**:
   - **GCC / Clang / VS Code**: Pass `-std=c++17`, `-std=c++20`, or `-std=c++23` (and set `"C_Cpp.default.cppStandard": "c++20"` in VS Code `settings.json` for IntelliSense).
   - **Visual Studio**: *Project Properties* (*All Configurations*) $\rightarrow$ *C/C++* $\rightarrow$ *Language* $\rightarrow$ *C++ Language Standard* $\rightarrow$ **`/std:c++20`** or **`/std:c++latest`**. (Must be set per project, or saved via *Project -> Export Template*).
   - **Code::Blocks**: *Settings* $\rightarrow$ *Compiler* (sets globally!).
5. **The C++ Standards Document & Compiler Support**:
   - Official ISO standards documents cost money, but **draft standards** are free online and nearly identical.
   - Even when a standard is finalized, compilers implement features gradually—check **cppreference.com Compiler Support tables** if a brand-new feature fails to compile.

---

## Examples in Action

### Example 1: Feature Requiring C++17/C++20 (`std::string_view`)

`std::string_view` was introduced in **C++17**. If your compiler defaults to C++14, it will fail unless you pass `-std=c++17` or newer:

```cpp
#include <iostream>
#include <string_view> // Introduced in C++17

int main()
{
    std::string_view message { "Modern C++ is awesome!\n" };
    std::cout << message;
    return 0;
}
```

**Compiling with C++14 vs. C++20:**
```bash
# Fails on C++14:
g++ -std=c++14 main.cpp
# error: ‘string_view’ is not a member of ‘std’ (note: ‘std::string_view’ is only available from C++17 onwards)

# Succeeds on C++20:
g++ -std=c++20 main.cpp -o main
```

---

## Exercises

### Exercise 1: Match the Development Code Name
Match each development code name to its finalized C++ standard:
1. `C++0x`
2. `C++1z`
3. `C++2a`
4. `C++2b`

- **A)** C++20
- **B)** C++11
- **C)** C++23
- **D)** C++17

---

### Exercise 2: Professional vs. Learner Standard Choice
1. Why do large companies often use a C++ standard that is 1 or 2 versions behind the newest release?
2. Which C++ standard should you choose when learning C++ on your own machine?

---

### Exercise 3: Exporting Project Templates
In Visual Studio, language standard, warning levels (`/W4`, `/WX`), and conformance mode (`/permissive-`) must be configured for every single new project. What built-in Visual Studio feature lets you save a pre-configured project so you never have to repeat those steps?

---

### Exercise 4: Why Won't a Valid C++23 Feature Compile?
You copy a valid C++23 example from a textbook, but your compiler rejects it with an error. List the **two most likely reasons** mentioned in Lesson 0.12, and where you can check if your compiler supports that specific feature.

---

## Solutions & Explanations

### Solution 1: Match the Development Code Name
- **1 (`C++0x`) -> B (C++11)** (originally hoped to release before 2010!)
- **2 (`C++1z`) -> D (C++17)**
- **3 (`C++2a`) -> A (C++20)**
- **4 (`C++2b`) -> C (C++23)**

---

### Solution 2: Professional vs. Learner Standard Choice
1. **Companies wait** so compiler bugs in new features get ironed out, best practices mature, and all target platforms/compilers fully support the standard.
2. **Learners** should choose the **latest finalized standard** their compiler supports (e.g., C++20 or C++23; at least C++17 for LearnCPP).

---

### Solution 3: Exporting Project Templates
**Answer:** **Project -> Export Template** (in Code::Blocks: **File -> Save project as template**). This creates a reusable template with all your settings pre-applied.

---

### Solution 4: Why Won't a Valid C++23 Feature Compile?
1. **Reason 1**: Your compiler is currently configured to use an **older language standard** (e.g., C++14 or C++17) instead of `-std=c++23`.
2. **Reason 2**: Your compiler version has **incomplete or missing support** for that specific C++23 feature.
3. **Where to check**: The **Compiler Support** tables on **CPPReference** (`cppreference.com`).

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 85.7% Complete (12/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 3.4% Complete (12/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.12 — Configuring your compiler: Choosing a language standard**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **338 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.13 — What language standard is my compiler using?](0_13_what_language_standard_is_my_compiler_using.md)
