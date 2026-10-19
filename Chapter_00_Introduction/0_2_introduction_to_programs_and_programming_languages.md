# 0.2 — Introduction to programs and programming languages

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.2 — Introduction to programs and programming languages
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 2 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **0.6%** (Lesson 2 of 350 | **348** lessons remaining)
> - **Study Status:** [ X ] Read & Understood &nbsp;|&nbsp; [ X ] Code Verified &nbsp;|&nbsp; [ X ] Exercises Completed
>
> ⬅️ **Previous:** [0.1 — Introduction to these tutorials](0_1_introduction_to_these_tutorials.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.3 — Introduction to C/C++](0_3_introduction_to_c_cplusplus.md)

---

> **Source**: [LearnCPP 0.2 — Introduction to programs and programming languages](https://www.learncpp.com/cpp-tutorial/introduction-to-programming-languages/)

---

## Key Points (Short & Clear)

1. **Core Terms**:
   - **Computer Program**: A sequence of instructions telling the computer what to do in order.
   - **Hardware**: Physical parts (CPU executes instructions, Memory/RAM holds running programs, Storage/SSD saves files when powered off).
   - **Software**: Programs that run on hardware.
   - **Platform**: Hardware + Software environment (e.g., Windows on an x86 CPU).
   - **Portable / Cross-platform**: Code that can easily run on multiple platforms without major rewrites (**porting**).
2. **Machine Language (Low-Level)**:
   - Raw `0`s and `1`s (**bits**) understood directly by a CPU.
   - Every CPU family (**ISA**, like x86 or ARM64) has its own incompatible **instruction set**.
3. **Assembly Language (Low-Level)**:
   - Human-readable short names (**mnemonics**, like `mov`) mapped 1-to-1 to machine instructions.
   - Translated into machine code by an **assembler**. Fast, but not portable and hard to write.
4. **High-Level Languages (C, C++, Java, Python)**:
   - Abstract away hardware details so one line of code works across different CPUs.
   - Two ways to run high-level code:
     - **Compiler** (used by C++): Translates all source code into a standalone machine-code **executable** ahead of time. Fast execution; users don't need the compiler installed.
     - **Interpreter**: Reads and executes source code line-by-line each time the program runs. Slower; requires the interpreter on the user's machine.
   - C++ is often called a **mid-level** language because it offers both high-level convenience and low-level memory performance.
5. **LearnCPP Categories**:
   - **Rule**: Must do (required by C++).
   - **Best Practice**: Should do (standard convention / safer).
   - **Warning**: Should *not* do (causes bugs).

---

## Examples in Action

### Example 1: Same Instruction Across 3 Language Levels

Goal: Store the number `97` (`0x61` in hex) into storage `a`.

```text
1. Machine Language (x86 binary):
   10110000 01100001
   (CPU understands directly; humans cannot read easily; tied to x86 CPU)

2. Assembly Language (x86):
   mov al, 0x61
   (Needs an Assembler; tied to x86 register 'al')

3. High-Level Language (C++):
   a = 97;
   (Needs a Compiler; works on any CPU—x86, ARM, etc.)
```

---

### Example 2: Conciseness of High-Level C++ vs. Assembly

Calculating `a = b * 2 + 5;`:

**In C++ (1 clear line):**
```cpp
#include <iostream>

int main()
{
    int b = 10;
    int a = b * 2 + 5; // 1 line does multiply, add, and store!
    std::cout << a << '\n'; // Prints 25
    return 0;
}
```

**In x86 Assembly (Multiple hardware-specific steps):**
```nasm
mov eax, [b]      ; Load b into register eax
imul eax, 2       ; Multiply eax by 2
add eax, 5        ; Add 5 to eax
mov [a], eax      ; Store result into a
```

---

### Example 3: Portable vs. Non-Portable Code

**Non-Portable (Windows-only API):**
```cpp
#include <windows.h> // Fails to compile on Linux or macOS!

int main()
{
    Sleep(1000);
    return 0;
}
```

**Portable (Standard C++ — Works Everywhere):**
```cpp
#include <iostream>

int main()
{
    std::cout << "This compiles on Windows, Linux, and macOS!\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: Match the Translation Tool
Match each language/method to how it gets executed:
1. Machine Code (`10110000...`)
2. Assembly (`mov al, 0x61`)
3. Compiled C++ (`a = 97;`)
4. Interpreted Script

- **A)** Translated ahead-of-time into a standalone executable by a **Compiler**.
- **B)** Executed directly by the **CPU** with no translation.
- **C)** Translated into machine code by an **Assembler**.
- **D)** Executed line-by-line on the fly by an **Interpreter** every time it runs.

---

### Exercise 2: Compiler vs. Interpreter Trade-offs
You build a commercial C++ video game and compile it into `Game.exe` for Windows (x86_64).
1. Does your customer need a C++ compiler installed to play `Game.exe`? Why or why not?
2. Does distributing `Game.exe` expose your raw C++ source code to the public?
3. Can a friend on an ARM64 Mac run `Game.exe` directly without recompiling/porting? Why?

---

### Exercise 3: Identify the Portability Traps
List **three things** mentioned in the lesson that can make a C++ program **non-portable** (unable to compile/run on another platform without changes).

---

### Exercise 4: Classify LearnCPP Advice (Rule, Best Practice, or Warning)
Classify each statement below as a **Rule**, **Best Practice**, or **Warning**:
1. *"Every C++ statement must end with a semicolon (`;`), or compilation fails."*
2. *"Do not use compiler-specific tricks when standard C++ works, or your code may break on other compilers."*
3. *"Name your primary source file `main.cpp` so other developers immediately recognize it."*

---

### Exercise 5: Hardware Roles
Which hardware component (**CPU**, **Memory/RAM**, or **Storage/SSD**) performs each role?
1. Retains your saved `.cpp` files and installed programs when the PC is unplugged.
2. Holds the running program while it is actively executing.
3. Actually executes the binary machine instructions.

---

## Solutions & Explanations

### Solution 1: Match the Translation Tool
- **1 -> B**: Machine code is native to the CPU.
- **2 -> C**: Assembly uses an **assembler** to turn mnemonics into machine code.
- **3 -> A**: C++ uses a **compiler** to produce a standalone executable.
- **4 -> D**: Interpreted languages use an **interpreter** every time the program runs.

---

### Solution 2: Compiler vs. Interpreter Trade-offs
1. **No**: `Game.exe` already contains translated machine code; the OS and CPU can run it directly.
2. **No**: Compiling translates source code into binary machine instructions, protecting your intellectual property (IP).
3. **No**: Machine code inside `Game.exe` is compiled for a specific platform (Windows + x86_64 ISA). An ARM64 Mac has both a different OS and a different CPU instruction set, so you must recompile the C++ source for macOS/ARM64.

---

### Solution 3: Identify the Portability Traps
1. **OS-specific APIs**: Calling Windows-only or macOS-only system functions.
2. **Platform-locked third-party libraries**: Using an external library that only supports one OS.
3. **Compiler extensions**: Using non-standard features that only work in GCC or only work in MSVC.
4. **Implementation-defined / undefined behavior**: Relying on behaviors where the C++ standard lets each compiler decide what happens.

---

### Solution 4: Classify LearnCPP Advice
1. **Rule** — Required by the language grammar; violating it prevents compilation.
2. **Warning** — Something you *should not* do because it leads to bad/unexpected results.
3. **Best Practice** — Recommended convention that everyone follows for clarity.

---

### Solution 5: Hardware Roles
1. **Storage / SSD (or Hard Drive)** — Non-volatile storage keeps files when power is off.
2. **Memory (RAM)** — Programs are loaded into fast memory before execution.
3. **CPU (Central Processing Unit)** — The "brain" that runs machine instructions.

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (2/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 0.6% Complete (2/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.2 — Introduction to programs and programming languages**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **348 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.3 — Introduction to C/C++](0_3_introduction_to_c_cplusplus.md)
