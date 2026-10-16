# 0.10 — Configuring your compiler: Compiler extensions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.10 — Configuring your compiler: Compiler extensions
> - **Chapter Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 10 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **2.9%** (Lesson 10 of 350 | **340** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.9 — Configuring your compiler: Build configurations](0_9_configuring_your_compiler_build_configurations.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.11 — Configuring your compiler: Warning and error levels](0_11_configuring_your_compiler_warning_and_error_levels.md)

---

> **Source**: [LearnCPP 0.10 — Configuring your compiler: Compiler extensions](https://www.learncpp.com/cpp-tutorial/configuring-your-compiler-compiler-extensions/)

---

## Key Points (Short & Clear)

1. **What are Compiler Extensions?**:
   - Custom, non-standard language features added by a specific compiler vendor (e.g., GCC or MSVC) for historical reasons or C99 compatibility.
2. **Why Compiler Extensions Are Dangerous**:
   - **Breaks portability**: Code using GCC extensions often won't compile on Visual Studio (MSVC), and vice versa.
   - **Confuses beginners**: Because extensions are often **enabled by default**, beginners accidentally write non-standard code thinking it is official C++.
3. **Best Practice**:
   - **Always disable compiler extensions** so your code strictly obeys the official ISO C++ standard and compiles on every system.
4. **How to Disable Compiler Extensions**:
   - **GCC / Clang / Code::Blocks / VS Code**: Add the flag **`-pedantic-errors`**.
   - **Visual Studio**: In Project Properties (*All Configurations* $\rightarrow$ *C/C++* $\rightarrow$ *Language*), set **Conformance mode** to **`Yes (/permissive-)`**.
   - **VS Code Extra Tip**: Enable `Files: Insert Final Newline` in settings (the C++ standard pedantically requires files to end with a newline).

---

## Examples in Action

### Example 1: Non-Standard Variable-Length Array (VLA) Extension Caught by `-pedantic-errors`

In standard C++, a raw C-style array size must be known at compile time. However, GCC enables a C99 extension by default that lets you use a runtime variable:

```cpp
#include <iostream>

int main()
{
    int n = 5;
    std::cin >> n;

    // NON-STANDARD GCC EXTENSION: Variable-Length Array (VLA)!
    // Compiles by default in GCC, but FAILS in Visual Studio and FAILS with -pedantic-errors!
    int arr[n]; 

    arr[0] = 42;
    std::cout << arr[0] << '\n';
    return 0;
}
```

**Compiling WITHOUT `-pedantic-errors` (Dangerous—silently accepts non-standard C++):**
```bash
g++ main.cpp
# Succeeds silently in GCC, but breaks when shared with a Windows MSVC developer!
```

**Compiling WITH `-pedantic-errors` (Safe—enforces strict ISO C++):**
```bash
g++ -pedantic-errors main.cpp
# error: ISO C++ forbids variable length array ‘arr’ [-Wvla]
```

---

## Exercises

### Exercise 1: Why Disable Extensions?
Give **two reasons** why LearnCPP recommends disabling compiler extensions on every project.

---

### Exercise 2: Know Your Compiler Flag
1. What command-line flag disables compiler extensions and enforces strict ISO C++ in **GCC** and **Clang**?
2. What setting and flag disables compiler extensions in **Microsoft Visual Studio**?

---

### Exercise 3: Per-Project Reminder
If you configure `/permissive-` in Visual Studio Project Properties for `ProjectA`, and tomorrow you create a brand-new `ProjectB`, do you need to check/configure settings again for `ProjectB`? How can you avoid repeating settings manually for every new project?

---

## Solutions & Explanations

### Solution 1: Why Disable Extensions?
1. **Portability**: Programs using compiler extensions may fail to compile or run properly on other compilers/platforms.
2. **Learning true C++**: With extensions enabled, beginners can write non-standard code without realizing it isn't actually legal C++.

---

### Solution 2: Know Your Compiler Flag
1. **`-pedantic-errors`** (in GCC, Clang, Code::Blocks, and VS Code `tasks.json`).
2. **Conformance mode**: **`Yes (/permissive-)`** (under *Project Properties* $\rightarrow$ *C/C++* $\rightarrow$ *Language* for *All Configurations*).

---

### Solution 3: Per-Project Reminder
**Answer:** Yes, project settings apply per-project by default. To avoid repeating this setup every time, you can export your configured project as a **Project Template** (covered in Lesson 0.12) or set global compiler flags in IDEs that support global settings (like Code::Blocks).

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 71.4% Complete (10/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 2.9% Complete (10/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.10 — Configuring your compiler: Compiler extensions**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **340 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.11 — Configuring your compiler: Warning and error levels](0_11_configuring_your_compiler_warning_and_error_levels.md)
