# 0.8 — A few common C++ problems

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.8 — A few common C++ problems
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 8 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **2.3%** (Lesson 8 of 350 | **342** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.7 — Compiling your first program](0_7_compiling_your_first_program.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.9 — Configuring your compiler: Build configurations](0_9_configuring_your_compiler_build_configurations.md)

---

> **Source**: [LearnCPP 0.8 — A few common C++ problems](https://www.learncpp.com/cpp-tutorial/a-few-common-cpp-problems/)

---

## Key Points (Short & Clear)

1. **Common Runtime Issues**:
   - **Console blinks and closes immediately**: Run with `Ctrl+F5` (*Start Without Debugging* in Visual Studio) or add the portable `std::cin.get()` pause code before `return 0;`.
   - **Window opens with zero output**: Antivirus / anti-malware may be blocking the new `.exe`. Exclude your project folder or temporarily disable the scanner.
   - **Compiles fine, gives wrong answer**: That's a logic bug—use debugging (covered in Chapter 3).
2. **Common Compile-Time / Linker Issues**:
   - **`unresolved external symbol _main` or `_WinMain@16`**:
     - Your program has no `main()` function, `main` is misspelled (e.g., `Main` or `mian`), the file with `main()` isn't part of the project, or you created a Windows GUI project instead of a **Console** project (`_WinMain@16`).
   - **`main is already defined` / `multiple definitions of main`**:
     - Every C++ program can have **only ONE `main()` function** across all `.cpp` files in the project. Delete or remove extra `main()` files from the project.
   - **`cannot open .exe for writing` (Visual Studio `LNK1168`)**:
     - Your previous program is **still running** in the background! Close the running console window so the linker can overwrite the executable.
   - **`cout`, `cin`, or `endl` is an `'undeclared identifier'`**:
     - You forgot `#include <iostream>` at the top, or you forgot the `std::` prefix (`std::cout`, `std::cin`, `std::endl`).
   - **`end1` is an `'undeclared identifier'`**:
     - You typed the number `1` (`end1`) instead of lowercase letter `L` (`endl`).

---

## Examples in Action

### Example 1: Fixing `'cout' was not declared in this scope`

**Broken Code (2 Mistakes):**
```cpp
// Mistake 1: Missing #include <iostream>

int main()
{
    cout << "Broccoli" << endl; // Mistake 2: Missing std:: prefix
    return 0;
}
```

**Fixed Code:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Broccoli" << std::endl;
    return 0;
}
```

---

### Example 2: Fixing `end1` vs `endl` Typo

**Broken Code:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Hello" << std::end1; // ERROR: 'end1' (number one) does not exist!
    return 0;
}
```

**Fixed Code:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Hello" << std::endl; // 'endl' ends with lowercase letter L
    return 0;
}
```

---

### Example 3: Fixing `multiple definition of 'main'`

If your project contains both `file1.cpp` and `file2.cpp` and both define `int main()`, the linker aborts:
```cpp
// file1.cpp
int main() { return 0; }

// file2.cpp (inside the same project!)
int main() { return 0; } // LINKER ERROR: multiple definition of `main`
```
*Fix*: Keep only **one** `main()` per project (create a separate project for each separate program).

---

## Exercises

### Exercise 1: Diagnose the Compiler/Linker Error
For each error message below, state the **exact cause** and **how to fix it**:
1. `error: 'cout' was not declared in this scope; did you mean 'std::cout'?`
2. `error: 'end1' is not a member of 'std'`
3. `fatal error LNK1168: cannot open Debug\HelloWorld.exe for writing` (or `Permission denied` when writing executable)
4. `error LNK2019: unresolved external symbol _WinMain@16`
5. `multiple definition of 'main'`

---

### Exercise 2: Spot All 3 Bugs
The following program fails to compile. Identify all **3 mistakes** and write the corrected program:
```cpp
int Main()
{
    std::cout << "Testing errors" << std::end1;
    return 0;
}
```

---

### Exercise 3: How to Search for Unknown Errors
If you hit an error message not listed in Lesson 0.8 (for example: `main.cpp:14:5: error: expected '}' at end of input`), what should you **remove** from the error string before pasting it into a search engine inside quotes?

---

## Solutions & Explanations

### Solution 1: Diagnose the Compiler/Linker Error
1. **Cause**: Missing `std::` prefix before `cout` (or missing `#include <iostream>`). **Fix**: Include `<iostream>` and write `std::cout`.
2. **Cause**: Typed number `1` instead of lowercase letter `l` in `std::endl`. **Fix**: Change `std::end1` to `std::endl`.
3. **Cause**: The executable is currently running in the background (or locked by antivirus), so the linker cannot overwrite it. **Fix**: Close the running console window and rebuild.
4. **Cause**: Created a Windows GUI application instead of a Console application (so the linker looks for `WinMain` instead of `main`). **Fix**: Recreate the project as a **Console Application**.
5. **Cause**: More than one `.cpp` file in your project has an `int main()` function. **Fix**: Remove the extra `main()` so the project has only one `main()`.

---

### Solution 2: Spot All 3 Bugs
1. Missing `#include <iostream>` at the top of the file.
2. `int Main()` has a capital `M` — C++ is case-sensitive, so it must be `int main()` (otherwise the linker complains that `main` is missing).
3. `std::end1` ends with the digit `1` instead of lowercase letter `l` (`std::endl`).

**Corrected Program:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Testing errors" << std::endl;
    return 0;
}
```

---

### Solution 3: How to Search for Unknown Errors
**Answer:** Remove **filenames and line/column numbers** (like `main.cpp:14:5:`) and search only the core message in quotes: `"error: expected '}' at end of input"`. Filenames and line numbers are specific to your file and will ruin search engine matches.

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 57.1% Complete (8/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 2.3% Complete (8/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.8 — A few common C++ problems**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **342 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.9 — Configuring your compiler: Build configurations](0_9_configuring_your_compiler_build_configurations.md)
