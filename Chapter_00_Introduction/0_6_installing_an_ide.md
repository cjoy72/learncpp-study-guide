# 0.6 — Installing an Integrated Development Environment (IDE)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.6 — Installing an Integrated Development Environment (IDE)
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 6 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **1.7%** (Lesson 6 of 350 | **344** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.5 — Introduction to the compiler, linker, and libraries](0_5_introduction_to_the_compiler_linker_and_libraries.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.7 — Compiling your first program](0_7_compiling_your_first_program.md)

---

> **Source**: [LearnCPP 0.6 — Installing an Integrated Development Environment (IDE)](https://www.learncpp.com/cpp-tutorial/installing-an-integrated-development-environment-ide/)

---

## Key Points (Short & Clear)

1. **What is an IDE?**:
   - An **Integrated Development Environment** bundles 4 tools in one interface:
     1. **Project/File Manager** (loads/saves files)
     2. **Code Editor** (line numbers, syntax highlighting, auto-completion, formatting)
     3. **Build System** (invokes compiler & linker with one click)
     4. **Integrated Debugger** (steps through code to fix bugs)
2. **Compiler Version Requirements**:
   - **Absolute minimum**: Must support **C++11** (modern C++ baseline).
   - **Recommended for LearnCPP**: At least **C++17** (GCC/G++ 7+, Clang++ 8+, or Visual Studio 2017 15.7+), ideally the newest version supporting C++20/C++23.
3. **Recommended IDEs by OS**:
   - **Windows**: **Visual Studio Community** (choose the *"Desktop development with C++"* workload).
   - **Linux / Cross-platform Windows**: **Code::Blocks** (on Windows, get `mingw-setup.exe`; on Debian/Ubuntu Linux, install `build-essential`; on Arch Linux, install `base-devel`).
   - **macOS**: **Xcode**.
   - **VS Code**: Great for experienced developers, **not recommended for total C++ beginners** because manual configuration (`tasks.json`, `launch.json`, compiler paths) is error-prone.
4. **Web-Based Compilers (Temporary / Quick Tests)**:
   - **Wandbox**, **Godbolt (Compiler Explorer)**, **TutorialsPoint**.
   - Good for quick 1-file experiments, but lack multi-file project management, interactive input, or full local debugging.
5. **IDEs to Avoid**:
   - **Borland Turbo C++** (ancient, pre-C++11), **Dev-C++** (unmaintained), **Visual Studio for Mac** (retired / didn't support C++).

---

## Examples in Action

### Example 1: Verifying Your Linux Compiler Installation

Since you are on Linux, you can check that your C++ compiler (`g++` or `clang++`) is installed and supports modern C++ (GCC 7+ or Clang 8+):

```bash
# Check GCC C++ compiler version
g++ --version

# Check Clang C++ compiler version (if installed)
clang++ --version
```

---

### Example 2: What an IDE Automates Behind One Button

When you press **Build & Run** in an IDE, it automatically runs the editor save, compiler, linker, and terminal launch for you:

```text
Without an IDE (4 manual steps):
  1. Edit main.cpp in a text editor and save
  2. Run: g++ -g -c main.cpp -o main.o
  3. Run: g++ main.o -o main
  4. Run: ./main (and attach gdb manually if it crashes)

With an IDE (1 shortcut):
  Press Ctrl+F5 (Visual Studio) or F9 (Code::Blocks) -> Saves, compiles, links, and runs!
```

---

## Exercises

### Exercise 1: The 4 Pillars of an IDE
List the **4 main components** that a modern C++ IDE bundles together into a single application.

---

### Exercise 2: Compiler Minimums
1. What is the **absolute minimum** C++ standard any compiler you use today must support?
2. What C++ standard does LearnCPP recommend as a minimum to follow almost all lessons without workarounds?
3. What are the minimum versions of **GCC/G++** and **Clang++** that support C++17?

---

### Exercise 3: Visual Studio vs. Visual Studio Code
A beginner on Windows wants an out-of-the-box C++ setup with zero manual JSON configuration.
1. Should they install **Visual Studio Community** or **Visual Studio Code**?
2. During Visual Studio Community installation, which specific **workload** checkbox must they select so C++ works?

---

### Exercise 4: Web Compiler Limitations
Why can't you rely solely on a web-based compiler (like Godbolt or Wandbox) for your entire C++ career? List **three limitations** mentioned in Lesson 0.6.

---

### Exercise 5: Which IDEs Should Be Avoided?
Why does LearnCPP warn against using **Borland Turbo C++** or **Dev-C++**?

---

## Solutions & Explanations

### Solution 1: The 4 Pillars of an IDE
1. **File/Project management** (loading and saving code files).
2. **Code editor** (syntax highlighting, line numbers, auto-formatting, code completion).
3. **Basic build system** (compiling and linking into an executable).
4. **Integrated debugger** (inspecting and stepping through running code).

---

### Solution 2: Compiler Minimums
1. **C++11** (the minimum baseline for modern C++).
2. **C++17** (and C++20/C++23 when possible).
3. **GCC/G++ 7** and **Clang++ 8** (and Visual Studio 2017 15.7).

---

### Solution 3: Visual Studio vs. Visual Studio Code
1. **Visual Studio Community** — It is a full IDE that works out-of-the-box, whereas VS Code is a lightweight editor requiring manual C++ toolchain configuration.
2. **"Desktop development with C++"** (along with the Windows 10/11 SDK).

---

### Solution 4: Web Compiler Limitations
1. Usually cannot easily manage **multi-file projects**.
2. Limited or no **integrated interactive debugger**.
3. Many do not support **interactive keyboard input** (`std::cin`) well.

---

### Solution 5: Which IDEs Should Be Avoided?
Because they are either **no longer actively maintained** (Dev-C++) or **do not support modern C++ standards** like C++11/C++17 (Borland Turbo C++), forcing you to write obsolete, non-standard code.

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 42.9% Complete (6/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 1.7% Complete (6/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.6 — Installing an Integrated Development Environment (IDE)**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **344 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.7 — Compiling your first program](0_7_compiling_your_first_program.md)
