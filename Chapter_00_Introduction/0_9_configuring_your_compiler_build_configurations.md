# 0.9 — Configuring your compiler: Build configurations

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.9 — Configuring your compiler: Build configurations
> - **Chapter Progress:** `[█████████████░░░░░░░]` **64.3%** (Lesson 9 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **2.6%** (Lesson 9 of 350 | **341** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.8 — A few common C++ problems](0_8_a_few_common_cpp_problems.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.10 — Configuring your compiler: Compiler extensions](0_10_configuring_your_compiler_compiler_extensions.md)

---

> **Source**: [LearnCPP 0.9 — Configuring your compiler: Build configurations](https://www.learncpp.com/cpp-tutorial/configuring-your-compiler-build-configurations/)

---

## Key Points (Short & Clear)

1. **What is a Build Configuration (Build Target)?**:
   - A bundle of project settings controlling *how* the IDE builds your program (executable name, include directories, debug info, optimization level).
2. **Debug vs. Release Configurations**:
   - **Debug Configuration** (Default while coding):
     - **Optimizations OFF** (`-O0` in GCC/Clang).
     - **Debugging info INCLUDED** (`-ggdb` in GCC/Clang).
     - Produces a **larger, slower** executable (e.g., 65 KB for Hello World), but allows accurate step-by-step debugging.
   - **Release Configuration** (For public release or benchmarking):
     - **Optimizations ON** (`-O2` or `-O3`, plus `-DNDEBUG` in GCC/Clang).
     - **Debugging info STRIPPED**.
     - Produces a **smaller, much faster** executable (e.g., 12 KB for Hello World).
3. **Best Practices**:
   - Use **Debug** while writing and debugging your code.
   - Switch to **Release** when distributing your program to others or measuring code performance/speed.
   - Whenever you change project settings (like language standard or warning flags), apply the change to **All Configurations** so Debug and Release stay in sync.

---

## Examples in Action

### Example 1: Command-Line Debug vs. Release Builds (`g++` / `clang++`)

**Debug Build (No optimization, full debug symbols for GDB):**
```bash
g++ -O0 -ggdb main.cpp -o app_debug
```

**Release Build (Level 2 optimization, debug assertions disabled):**
```bash
g++ -O2 -DNDEBUG main.cpp -o app_release
```

---

### Example 2: Why Optimization Changes Debugging Behavior

Consider this code with unused math steps:
```cpp
#include <iostream>

int main()
{
    int a = 10;
    int b = 20;
    int c = a + b; // In Debug (-O0): CPU actually computes 10 + 20 at runtime.
                   // In Release (-O2): Compiler pre-calculates 30 at compile time!
    std::cout << c << '\n';
    return 0;
}
```
*Why Debug disables optimization*: If you try to use a debugger on a **Release** build, variables `a` and `b` might not even exist anymore because the compiler optimized them away into a constant `30`!

---

## Exercises

### Exercise 1: Debug vs. Release Comparison Table
Fill in each cell with **Debug** or **Release**:
1. Turns off all compiler optimizations: __________
2. Strips out extra debugging symbols to reduce file size: __________
3. Best configuration for everyday coding and bug-hunting: __________
4. Best configuration for measuring how fast your algorithm runs: __________
5. Best configuration when sending your `.exe` to a friend: __________

---

### Exercise 2: GCC / Clang Optimization Flags
Match each GCC/Clang flag to its meaning:
1. `-O0`
2. `-O2`
3. `-O3`
4. `-ggdb`
5. `-DNDEBUG`

- **A)** Recommended optimization level for release builds (safe, fast optimizations).
- **B)** Disables all optimizations (default, best for debug builds).
- **C)** Includes debugging information for the GDB debugger.
- **D)** Aggressive optimizations that may or may not be faster than `-O2`.
- **E)** Disables debug macros/assertions for release builds.

---

### Exercise 3: Project Settings Trap
You are in Visual Studio with the **Debug** configuration active. You open Project Properties, leave the Configuration dropdown set to *Active (Debug)*, and enable C++20. Two weeks later, you switch the toolbar dropdown to **Release** to build your final program, and compilation suddenly fails on C++20 features!
Why did this happen, and what setting should you always select in the Properties dialog to prevent it?

---

## Solutions & Explanations

### Solution 1: Debug vs. Release Comparison Table
1. **Debug**
2. **Release**
3. **Debug**
4. **Release** (Never benchmark performance in Debug mode, because all optimizations are turned off!)
5. **Release**

---

### Solution 2: GCC / Clang Optimization Flags
- **1 (`-O0`) -> B**
- **2 (`-O2`) -> A**
- **3 (`-O3`) -> D**
- **4 (`-ggdb`) -> C**
- **5 (`-DNDEBUG`) -> E**

---

### Solution 3: Project Settings Trap
**Explanation:** You only updated the setting for the **Debug** configuration, leaving **Release** on the old default (C++14). Whenever modifying project settings, always select **"All Configurations"** in the Configuration dropdown first so changes apply to both Debug and Release.

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 64.3% Complete (9/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 2.6% Complete (9/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.9 — Configuring your compiler: Build configurations**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **341 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.10 — Configuring your compiler: Compiler extensions](0_10_configuring_your_compiler_compiler_extensions.md)
