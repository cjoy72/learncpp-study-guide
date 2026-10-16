# Chapter 0 — Comprehensive Exercises & Final Review

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** Chapter 0 — Comprehensive Exercises & Final Review
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 14 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **4.0%** (Lesson 14 of 350 | **336** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.13 — What language standard is my compiler using?](0_13_what_language_standard_is_my_compiler_using.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.1 — Statements and the structure of a program](../Chapter_01_Cpp_Basics/1_1_statements_and_the_structure_of_a_program.md)

---

This file tests everything across **Chapter 0 (Lessons 0.1 – 0.13)** with practical scenarios, command-line drills, error diagnostics, and code exercises—followed by full explained solutions.

---

## Part 1: Concept & Pipeline Mastery

### Exercise 1: Trace the 7-Step Development Lifecycle
Put the 7 steps of C++ software development in the exact order (1 to 7) taught in Lessons 0.4 and 0.5:
- **A)** Link object files and libraries into an executable
- **B)** Write the C++ source code (`.cpp`)
- **C)** Define the problem ("What" to solve)
- **D)** Test the executable
- **E)** Compile `.cpp` files into `.o` / `.obj` object files
- **F)** Debug any defects found during testing
- **G)** Design the solution ("How" to solve it)

---

### Exercise 2: Who Does What? (Hardware & Toolchain Quiz)
Identify the exact component or tool (**CPU**, **RAM**, **Assembler**, **Compiler**, **Linker**, **IDE**, or **Interpreter**) described by each statement:
1. Translates assembly mnemonics (`mov al, 0x61`) into binary machine code.
2. Executes high-level code line-by-line on the fly without producing a standalone machine-code executable.
3. Checks `.cpp` files for syntax rules and translates each `.cpp` file into an `.o`/`.obj` object file.
4. Combines multiple `.o`/`.obj` files and the C++ Standard Library into a single runnable executable.
5. Bundles a file manager, code editor, build system, and debugger into one program.

---

### Exercise 3: Multi-File Incremental Build Scenario
You are building a game with 5 source files: `main.cpp`, `graphics.cpp`, `physics.cpp`, `audio.cpp`, and `input.cpp`.
1. When you run **Build** for the very first time, how many object files are created, and how many executables are created?
2. Next, you fix a typo in `physics.cpp` and click **Build**. Which specific file(s) get recompiled by the compiler, and why?
3. Does the **linker** still have to run after `physics.cpp` is recompiled? Why or why not?
4. If you click **Compile** (instead of **Build**) while editing `physics.cpp`, will a new executable be produced?

---

## Part 2: Error Diagnostics & Troubleshooting Lab

### Exercise 4: Name That Bug!
For each scenario below, identify **whether it is a Compiler Error, Linker Error, or Runtime Issue**, and explain **how to fix it**:

1. **Scenario A**:
   ```cpp
   #include <iostream>
   int main()
   {
       cout << "Hello!\n";
       return 0;
   }
   ```
2. **Scenario B**:
   You have `main.cpp` and `test.cpp` in the same IDE project, and both files contain `int main() { return 0; }`.
3. **Scenario C**:
   You press Build in Visual Studio and get `fatal error LNK1168: cannot open Debug\App.exe for writing`.
4. **Scenario D**:
   ```cpp
   #include <iostream>
   int main()
   {
       std::cout << "Done!" << std::end1;
       return 0;
   }
   ```
5. **Scenario E**:
   You misspell `int main()` as `int mian()` in your only `.cpp` file.

---

## Part 3: Compiler Configuration & Command-Line Drills

### Exercise 5: Craft the Ultimate `g++` Build Commands
You are compiling `main.cpp` into an executable named `program` using `g++` on Linux.
Write the exact command-line invocation for:
1. **A strict, safe Debug build using C++20**:
   - C++20 standard
   - Disable compiler extensions
   - Include GDB debugging symbols and disable optimization
   - Enable all 5 LearnCPP warning flags (`-Wall`, `-Weffc++`, `-Wextra`, `-Wconversion`, `-Wsign-conversion`)
   - Treat all warnings as errors
2. **A strict, optimized Release build using C++20**:
   - Same standard, extensions disabled, and warnings-as-errors, but with **Release optimization** (`-O2`) and debug macros disabled (`-DNDEBUG`).

---

### Exercise 6: Visual Studio Configuration Checklist
Fill in the exact Visual Studio setting value for each best practice below:
1. Which **Configuration** dropdown item should you select first before changing any project properties?
2. Disable compiler extensions (*C/C++ -> Language -> Conformance mode*): __________
3. Set warning level (*C/C++ -> General -> Warning level*): __________
4. Treat warnings as errors (*C/C++ -> General -> Treat Warnings As Errors*): __________
5. Select the newest C++ standard (*C/C++ -> Language -> C++ Language Standard*): __________

---

### Exercise 7: Predict the Output & Catch the Warning
Suppose you configured your compiler with all recommended settings from Lessons 0.10–0.12 (`C++20`, `-pedantic-errors`, `-Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror`).
What happens when you try to compile this program, and why?

```cpp
#include <iostream>

void printAge(int age)
{
    std::cout << "Age: " << age << '\n';
}

int main()
{
    unsigned int myAge { 25 };
    printAge(myAge);
    return 0;
}
```
Rewrite the program so it compiles cleanly with zero warnings/errors.

---

### Exercise 8: Write a Complete Diagnostic Self-Test Program
Write a complete, standalone C++ program (`chapter0_check.cpp`) that:
1. Prints `"=== Chapter 0 Environment Check ==="`.
2. Prints the raw value of `__cplusplus`.
3. Checks if `__cplusplus >= 201703L` and prints `"Status: Modern C++17 or newer is active!"` if true.
4. Returns `0`.

---

## Solutions & Explanations

### Solution 1: Trace the 7-Step Development Lifecycle
1. **C** — Define the problem ("What")
2. **G** — Design the solution ("How")
3. **B** — Write the C++ source code (`.cpp`)
4. **E** — Compile `.cpp` files into `.o` / `.obj` object files
5. **A** — Link object files and libraries into an executable
6. **D** — Test the executable
7. **F** — Debug any defects found during testing

---

### Solution 2: Who Does What?
1. **Assembler**
2. **Interpreter**
3. **Compiler**
4. **Linker**
5. **IDE (Integrated Development Environment)**

---

### Solution 3: Multi-File Incremental Build Scenario
1. **5 object files** (`main.o`, `graphics.o`, `physics.o`, `audio.o`, `input.o`) and **1 executable**.
2. **Only `physics.cpp`** is recompiled, because the IDE caches the `.o` object files from the previous build and sees that the other 4 `.cpp` files haven't changed.
3. **Yes, the linker must run**: It must combine the newly compiled `physics.o` with the 4 cached `.o` files to produce the updated executable.
4. **No**: **Compile** only translates `physics.cpp` into `physics.o` without running the linker.

---

### Solution 4: Name That Bug!
1. **Scenario A — Compiler Error**: `cout` is undeclared because `std::` is missing. **Fix**: Change `cout` to `std::cout`.
2. **Scenario B — Linker Error**: Every C++ program can have only one `main()` entry point across all files. **Fix**: Remove `test.cpp` from the project or delete its `main()`.
3. **Scenario C — Linker Error**: `App.exe` is still running in the background, locking the file. **Fix**: Close the running `App.exe` console window and rebuild.
4. **Scenario D — Compiler Error**: `std::end1` uses the number `1` instead of lowercase `l`. **Fix**: Change `std::end1` to `std::endl`.
5. **Scenario E — Linker Error**: `int mian()` is valid C++ syntax for a regular function named `mian`, so the compiler compiles it without error! Then the **linker** fails with `unresolved external symbol main` because no `main()` entry point exists. **Fix**: Rename `mian` to `main`.

---

### Solution 5: Craft the Ultimate `g++` Build Commands

**1. Debug Build (`C++20`):**
```bash
g++ -std=c++20 -O0 -ggdb -pedantic-errors -Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror main.cpp -o program
```

**2. Release Build (`C++20`):**
```bash
g++ -std=c++20 -O2 -DNDEBUG -pedantic-errors -Wall -Weffc++ -Wextra -Wconversion -Wsign-conversion -Werror main.cpp -o program
```

---

### Solution 6: Visual Studio Configuration Checklist
1. **All Configurations**
2. **Yes (`/permissive-`)**
3. **Level4 (`/W4`)** (plus `/w44365` and `/external:W3`)
4. **Yes (`/WX`)**
5. **ISO C++20 Standard (`/std:c++20`)** or **ISO C++ Latest (`/std:c++latest`)**

---

### Solution 7: Predict the Output & Catch the Warning
**What happens:** Compilation **fails and halts**! Passing `unsigned int myAge` to `void printAge(int age)` triggers the `-Wsign-conversion` warning, and `-Werror` turns that warning into a hard compilation error.

**Fixed Program (Use matching `int` types):**
```cpp
#include <iostream>

void printAge(int age)
{
    std::cout << "Age: " << age << '\n';
}

int main()
{
    int myAge { 25 }; // Matches parameter type 'int'
    printAge(myAge);
    return 0;
}
```

---

### Solution 8: Write a Complete Diagnostic Self-Test Program
```cpp
#include <iostream>

int main()
{
    std::cout << "=== Chapter 0 Environment Check ===\n";
    std::cout << "Standard code (__cplusplus): " << __cplusplus << "L\n";

    if (__cplusplus >= 201703L)
    {
        std::cout << "Status: Modern C++17 or newer is active!\n";
    }
    else
    {
        std::cout << "Status: Older standard detected. Please enable -std=c++20!\n";
    }

    return 0;
}
```

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (14/14 Lessons in Chapter 0: Introduction / Getting Started)
[█░░░░░░░░░░░░░░░░░░░] 4.0% Complete (14/350 Total Lessons in Course)
```

- **What you just studied:** You completed **Chapter 0 — Comprehensive Exercises & Final Review**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **336 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [1.1 — Statements and the structure of a program](../Chapter_01_Cpp_Basics/1_1_statements_and_the_structure_of_a_program.md)
