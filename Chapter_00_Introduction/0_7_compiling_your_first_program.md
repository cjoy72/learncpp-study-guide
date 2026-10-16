# 0.7 — Compiling your first program

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.7 — Compiling your first program
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 7 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **2.0%** (Lesson 7 of 350 | **343** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.6 — Installing an Integrated Development Environment (IDE)](0_6_installing_an_ide.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.8 — A few common C++ problems](0_8_a_few_common_cpp_problems.md)

---

> **Source**: [LearnCPP 0.7 — Compiling your first program](https://www.learncpp.com/cpp-tutorial/compiling-your-first-program/)

---

## Key Points (Short & Clear)

1. **Projects & Workspaces**:
   - **Project**: Container holding all `.cpp` files, assets, and compiler/linker settings for **one program**.
   - **Best Practice**: Create a **new project** for each new program you write.
   - **Workspace / Solution**: Container that can hold one or more related projects.
2. **Console Projects**:
   - All LearnCPP programs are **console applications** (text input/output via keyboard and terminal, no complex GUI).
3. **Precompiled Headers**:
   - Speed up compilation in massive projects, but add unnecessary complexity in small programs. **Turn precompiled headers OFF** when creating Visual Studio projects.
4. **Keeping the Console Open (Portable Way)**:
   - Avoid `system("pause")` (Windows-only, non-portable).
   - If an older IDE closes the console immediately, use standard `<limits>` and `std::cin.get()` at the end of `main()`.
5. **IDE Build Commands (Crucial Distinction)**:
   - **Compile**: Compiles **one single `.cpp` file** into an object file (no linking, no executable).
   - **Build**: Compiles only **modified** `.cpp` files (reusing cached `.o` files for unchanged ones) and links them into an executable.
   - **Clean**: Deletes all cached object files and executables.
   - **Rebuild**: Runs **Clean** + **Build** (recompiles every file from scratch).
   - **Run / Start**: Launches the built executable.

---

## Examples in Action

### Example 1: Your First C++ Program (`HelloWorld.cpp` / `main.cpp`)

```cpp
#include <iostream>

int main()
{
    std::cout << "Hello, world!";
    return 0;
}
```

**Compiling and running from the Linux command line:**
```bash
g++ -o HelloWorld main.cpp
./HelloWorld
```
**Output:**
```text
Hello, world!
```

---

### Example 2: Keeping the Console Open Portably (Without `system("pause")`)

If your console closes before you can read the output, add this portable code before `return 0;`:

```cpp
#include <iostream>
#include <limits> // Required for std::numeric_limits

int main()
{
    std::cout << "Hello, world!\n";

    // Portable console pause:
    std::cin.clear(); // Reset any error flags
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n'); // Clear input buffer up to newline
    std::cin.get(); // Wait for user to press Enter

    return 0;
}
```

---

## Exercises

### Exercise 1: Match the IDE Action
Match each IDE action (**Build**, **Clean**, **Rebuild**, **Compile**, **Run**) to its exact behavior:
1. Deletes all cached `.o`/`.obj` files and executables.
2. Recompiles a single `.cpp` file without invoking the linker.
3. Compiles only modified `.cpp` files (reusing cached object files) and links them into an executable.
4. Deletes all cached files, then compiles every `.cpp` file from scratch and links them.
5. Executes the resulting program.

---

### Exercise 2: Object File Caching Scenario
Your project has 10 `.cpp` files. You just ran **Build**, which took 10 seconds (1 second per file).
Now you edit **only `main.cpp`** and click **Build** again.
1. How many `.cpp` files will be recompiled?
2. Why doesn't the IDE recompile the other 9 files?
3. What button would you press if you wanted to force all 10 files to recompile from scratch?

---

### Exercise 3: Why Not `system("pause")`?
Many online forums suggest putting `system("pause");` at the end of `main()` to keep the console window open.
1. Why does LearnCPP advise **against** `system("pause")`?
2. What 3 lines of standard C++ code (plus which `#include` header) should you use instead if your IDE closes the console?

---

### Exercise 4: Visual Studio Precompiled Header Trap
You create a new Visual Studio project, delete the starter code, paste the 7-line `Hello, world!` program, and get:
`fatal error C1010: unexpected end of file while looking for precompiled header. Did you forget to add '#include "stdafx.h"' to your source?`
Why did this happen, and what is the recommended way to prevent it when creating a project?

---

### Exercise 5: Write & Modify `Hello, world!`
Write a complete, compilable C++ program that prints:
```text
Hello, C++ Learner!
Welcome to Chapter 0.
```

---

## Solutions & Explanations

### Solution 1: Match the IDE Action
1. **Clean**
2. **Compile**
3. **Build**
4. **Rebuild** (Clean + Build)
5. **Run**

---

### Solution 2: Object File Caching Scenario
1. **Only 1 file (`main.cpp`)**.
2. The IDE **caches** (saves) the `.o`/`.obj` object files on disk from the previous build and reuses the 9 unmodified object files during linking.
3. **Rebuild** (which performs a Clean followed by a Build).

---

### Solution 3: Why Not `system("pause")`?
1. `system("pause")` calls a Windows-specific shell command, making your program **non-portable** (it fails on Linux and macOS).
2. Include `<limits>` (along with `<iostream>`) and add before `return 0;`:
```cpp
std::cin.clear();
std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
std::cin.get();
```

---

### Solution 4: Visual Studio Precompiled Header Trap
**Explanation:** The project was created with **Precompiled Headers** enabled, so Visual Studio expects `#include "pch.h"` or `#include "stdafx.h"` on line 1. For small projects, you should **uncheck "Precompiled Header"** when creating the Console Application project.

---

### Solution 5: Write & Modify `Hello, world!`
```cpp
#include <iostream>

int main()
{
    std::cout << "Hello, C++ Learner!\n";
    std::cout << "Welcome to Chapter 0.\n";
    return 0;
}
```
*Explanation*: `#include <iostream>` gives access to `std::cout`, and `\n` moves the cursor to the next line.

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (7/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 2.0% Complete (7/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.7 — Compiling your first program**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **343 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.8 — A few common C++ problems](0_8_a_few_common_cpp_problems.md)
