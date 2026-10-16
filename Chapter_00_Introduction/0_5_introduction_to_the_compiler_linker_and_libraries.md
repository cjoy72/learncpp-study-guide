# 0.5 — Introduction to the compiler, linker, and libraries

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.5 — Introduction to the compiler, linker, and libraries
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **35.7%** (Lesson 5 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **1.4%** (Lesson 5 of 350 | **345** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.4 — Introduction to C++ development](0_4_introduction_to_cpp_development.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.6 — Installing an Integrated Development Environment (IDE)](0_6_installing_an_ide.md)

---

> **Source**: [LearnCPP 0.5 — Introduction to the compiler, linker, and libraries](https://www.learncpp.com/cpp-tutorial/introduction-to-the-compiler-linker-and-libraries/)

---

## Key Points (Short & Clear)

1. **Step 4: Compiling (`Source .cpp` $\rightarrow$ `Object .o / .obj`)**:
   - The **compiler** processes each `.cpp` file individually and does two jobs:
     1. **Checks language rules**: If violated, emits a compiler error with a line number and stops.
     2. **Translates to machine code**: Outputs an intermediate **object file** (`name.o` on Linux/macOS, `name.obj` on Windows).
   - If your project has 3 `.cpp` files, the compiler creates 3 separate object files.
2. **Step 5: Linking (`Object files + Libraries` $\rightarrow$ `Executable`)**:
   - The **linker** combines all `.o`/`.obj` files and libraries into one runnable **executable**:
     1. Validates object files.
     2. **Resolves cross-file dependencies**: Connects a function used in `main.cpp` to its definition in `math.cpp`. If missing, emits a **linker error**.
     3. Links **library files** (precompiled reusable code packages).
3. **Libraries**:
   - **C++ Standard Library**: Built-in library shipped with C++ (includes `iostream` for `std::cout`/`std::cin`). Linked automatically by default.
   - **Third-Party Libraries**: External libraries written by others (e.g., for audio, 3D graphics, networking).
4. **Building**:
   - **Building** = The complete process of compiling *and* linking source files into an executable (a **build**).
5. **Steps 6 & 7: Testing & Debugging**:
   - **Testing**: Running the executable with various inputs to verify it works as expected.
   - **Debugging**: Finding and fixing defects when testing reveals wrong behavior.

---

## Examples in Action

### Example 1: Visual Build Pipeline (2 Source Files)

```mermaid
flowchart LR
    A["main.cpp"] -->|Compiler| C["main.o"]
    B["helper.cpp"] -->|Compiler| D["helper.o"]
    C --> F["Linker"]
    D --> F
    E["C++ Standard Library"] --> F
    F --> G["Executable (main / main.exe)"]
```

---

### Example 2: Compiler Error vs. Linker Error in Real Code

**Case A — Compiler Error (Violates C++ syntax rules in Step 4):**
```cpp
#include <iostream>

int main()
{
    std::cout << "Missing semicolon" // COMPILER ERROR: stops before making main.o!
    return 0;
}
```

**Case B — Linker Error (Syntax is valid, but definition is missing in Step 5):**
```cpp
#include <iostream>

// We promise the compiler that a function named add(int, int) exists somewhere:
int add(int x, int y);

int main()
{
    // Compiler is happy! Syntax is 100% legal, so main.o is created.
    // LINKER ERROR: Linker searches all .o files for add(int, int), can't find it, and aborts!
    std::cout << add(3, 4) << '\n';
    return 0;
}
```

---

### Example 3: Seeing Compiling and Linking Separately on Linux (`g++`)

```bash
# Step 4 (Compile only: -c creates main.o without linking)
g++ -c main.cpp -o main.o

# Step 5 (Link main.o + standard library into executable 'app')
g++ main.o -o app
```

---

## Exercises

### Exercise 1: Object File Math
Your C++ project has 4 source files: `main.cpp`, `player.cpp`, `enemy.cpp`, and `audio.cpp`.
1. How many object files (`.o` / `.obj`) will the compiler generate?
2. What will their filenames be on Linux?
3. How many executable files will the linker produce at the end?

---

### Exercise 2: Compiler vs. Linker Responsibility
For each task below, state whether it is done by the **Compiler** or the **Linker**:
1. Checking that your C++ statements obey C++ syntax rules.
2. Combining `main.o` and `player.o` into a single executable.
3. Connecting a function call in `main.o` to the function's body in `player.o`.
4. Translating `player.cpp` into machine code instructions inside `player.o`.
5. Attaching the precompiled C++ Standard Library to your program.

---

### Exercise 3: Standard Library vs. Third-Party Library
Classify each scenario as using the **C++ Standard Library** or a **Third-Party Library**:
1. Using `<iostream>` and `std::cout` to print text to the console.
2. Using the SDL2 or SFML library to play `.mp3` music files and open a 2D game window.

---

### Exercise 4: Diagnose the Failure Stage
Determine whether each error happens during **Step 4 (Compilation)**, **Step 5 (Linking)**, or **Step 6 (Testing/Runtime)**:
1. You misspell `return` as `retrun` on line 8 of `main.cpp`.
2. Your program compiles and links cleanly, runs, asks for two numbers to add, and prints `2 + 2 = 5` because you accidentally typed `*` instead of `+`.
3. `main.cpp` calls a function `playSound()`, which you declared at the top of `main.cpp`, but you forgot to write the body of `playSound()` in any `.cpp` file.

---

### Exercise 5: Terminology Check
What single word describes the **entire end-to-end process** of converting `.cpp` source code files into a runnable executable file (including both compiling and linking)?

---

## Solutions & Explanations

### Solution 1: Object File Math
1. **4 object files** (one per `.cpp` file).
2. `main.o`, `player.o`, `enemy.o`, and `audio.o`.
3. **1 executable file** (combined by the linker).

---

### Solution 2: Compiler vs. Linker Responsibility
1. **Compiler**
2. **Linker**
3. **Linker**
4. **Compiler**
5. **Linker**

---

### Solution 3: Standard Library vs. Third-Party Library
1. **C++ Standard Library** — Comes built into every C++ installation (`iostream`).
2. **Third-Party Library** — Standard C++ has no built-in audio/windowing library, so independent external libraries are used.

---

### Solution 4: Diagnose the Failure Stage
1. **Step 4 (Compilation)** — Syntax error caught by the compiler while checking C++ rules.
2. **Step 6 (Testing/Runtime)** — The code is valid C++ and links fine, so you only discover the logic bug when testing the running program.
3. **Step 5 (Linking)** — The compiler trusts your promise that `playSound()` exists elsewhere, but the linker fails when trying to connect the call to an actual compiled definition.

---

### Solution 5: Terminology Check
**Building** (and the resulting executable is often called a **build**).

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 35.7% Complete (5/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 1.4% Complete (5/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.5 — Introduction to the compiler, linker, and libraries**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **345 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.6 — Installing an Integrated Development Environment (IDE)](0_6_installing_an_ide.md)
