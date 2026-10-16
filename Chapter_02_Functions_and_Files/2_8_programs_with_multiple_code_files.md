# 2.8 — Programs with multiple code files

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.8 — Programs with multiple code files
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 8 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.7%** (Lesson 34 of 350 | **316** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.7 — Forward declarations and definitions](2_7_forward_declarations_and_definitions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.9 — Naming collisions and an introduction to namespaces](2_9_naming_collisions_and_namespaces.md)

---

Source: [LearnCPP 2.8](https://www.learncpp.com/cpp-tutorial/programs-with-multiple-code-files/)

---

## Key Points

- **Why Multiple Files?**: As programs grow large, keeping everything in a single `.cpp` file becomes hard to navigate and slow to recompile. Splitting code into logical `.cpp` files makes projects modular and maintainable.
- **How the Compiler Handles Multiple `.cpp` Files**:
  - **Crucial Rule**: The compiler compiles each `.cpp` file **independently**. It has **no memory** of what it saw in other `.cpp` files!
  - If `main.cpp` calls `add(3, 4)` which is defined in `add.cpp`, `main.cpp` **must** contain a forward declaration `int add(int x, int y);` so the compiler knows what `add` is while compiling `main.cpp`.
  - After each `.cpp` file is compiled into an object file (`.o` / `.obj`), the **linker** connects the call to `add(3, 4)` in `main.o` to the definition of `add` in `add.o`.
- **Compiling Multiple Files**:
  - **Command Line (`g++` / `clang++`)**: Pass all `.cpp` files together: `g++ main.cpp add.cpp -o main`
  - **IDE / Build System**: Add the new `.cpp` file to your project/CMake target so the build system compiles and links it.
- **Warning**: **NEVER `#include` a `.cpp` file!** Including `.cpp` files causes One Definition Rule (ODR) linker errors and breaks modular compilation.

---

## Code Examples

### Example 1: A Two-File Program (`add.cpp` + `main.cpp`)

**File 1: `add.cpp`**
```cpp
int add(int x, int y)
{
    return x + y;
}
```

**File 2: `main.cpp`**
```cpp
#include <iostream>

// Forward declaration needed so main.cpp knows add() exists in another file!
int add(int x, int y);

int main()
{
    std::cout << "The sum of 3 and 4 is: " << add(3, 4) << '\n';
    return 0;
}
```
**Compile & Run command:**
```bash
g++ main.cpp add.cpp -o program && ./program
```

---

## Exercises

### Exercise 1: Split a Single-File Program into `main.cpp` and `input.cpp` (Official LearnCPP Quiz)
Split the following single-file program into two files (`main.cpp` and `input.cpp`):
```cpp
#include <iostream>

int getInteger()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

int main()
{
    int x{ getInteger() };
    int y{ getInteger() };

    std::cout << x << " + " << y << " is " << x + y << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**`input.cpp`:**
```cpp
#include <iostream>

int getInteger()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}
```

**`main.cpp`:**
```cpp
#include <iostream>

int getInteger(); // Forward declaration for getInteger() defined in input.cpp

int main()
{
    int x{ getInteger() };
    int y{ getInteger() };

    std::cout << x << " + " << y << " is " << x + y << '\n';
    return 0;
}
```

**Explanation:**
- Both `input.cpp` and `main.cpp` use `std::cout` / `std::cin`, so **both** files must `#include <iostream>` independently.
- `main.cpp` needs the forward declaration `int getInteger();` so the compiler knows its return type and parameters when compiling `main.cpp`.
</details>

---

### Exercise 2: Diagnose Multi-File Build Errors
Suppose you have `main.cpp` and `math.cpp` (`int square(int x) { return x * x; }`). Explain what goes wrong in each scenario:
1. You put `int square(int x);` in `main.cpp`, and run `g++ main.cpp -o app` (forgetting `math.cpp`).
2. You omit `int square(int x);` from `main.cpp`, and run `g++ main.cpp math.cpp -o app`.
3. In `main.cpp`, you write `#include "math.cpp"`, and run `g++ main.cpp math.cpp -o app`.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Linker Error (`undefined reference to square(int)`)**: `main.cpp` compiles fine because of the forward declaration, but `math.cpp` was not compiled/linked, so the linker cannot find the definition of `square`.
2. **Compiler Error (`'square' was not declared in this scope`)**: Because the compiler compiles `main.cpp` independently without knowing what is inside `math.cpp`, it doesn't know `square` exists.
3. **Linker Error (`multiple definition of square(int)`)**: `#include "math.cpp"` pastes `square`'s definition into `main.cpp`, and `math.cpp` is also compiled separately, resulting in two definitions of `square(int)` (violating ODR Part 2).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 57.1% Complete (8/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 9.7% Complete (34/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.8 — Programs with multiple code files**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **316 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.9 — Naming collisions and an introduction to namespaces](2_9_naming_collisions_and_namespaces.md)
