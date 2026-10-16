# 2.11 — Header files

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.11 — Header files
> - **Chapter Progress:** `[████████████████░░░░]` **78.6%** (Lesson 11 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.6%** (Lesson 37 of 350 | **313** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.10 — Introduction to the preprocessor](2_10_introduction_to_the_preprocessor.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.12 — Header guards](2_12_header_guards.md)

---

Source: [LearnCPP 2.11](https://www.learncpp.com/cpp-tutorial/header-files/)

---

## Key Points

- **Header Files (`.h` or `.hpp`)**: Used to propagate a bunch of related **forward declarations** into any `.cpp` file that needs them via `#include`.
  - Write the forward declaration once in `add.h`, then `#include "add.h"` in any `.cpp` file that calls `add()`.
- **Golden Rules of Header Files**:
  1. **Put only declarations (function prototypes) in header files** — **DO NOT put function or variable definitions in header files!** Putting a function definition in a header that is `#include`d by two `.cpp` files violates the One Definition Rule (ODR) and causes a linker error.
  2. **Source files should `#include` their paired header file** (e.g., `add.cpp` should `#include "add.h"`). This lets the compiler catch any mismatch between the prototype and the implementation at compile time.
  3. **Do NOT `#include` `.cpp` files**.
- **Angled Brackets `<>` vs. Double Quotes `""`**:
  - `#include <iostream>`: Preprocessor searches **only** system/compiler include directories (use for standard library & installed 3rd-party headers).
  - `#include "add.h"`: Preprocessor searches the **current directory first**, then falls back to include directories (use for your own project headers).
- **Why `<iostream>` Has No `.h`**: Modern C++ standard library headers (`<iostream>`, `<cstdlib>`) lack `.h` and put all declarations inside `namespace std` to distinguish them from old pre-standard headers.
- **Don't Rely on Transitive Includes**: Even if `"a.h"` includes `<iostream>`, your `main.cpp` should explicitly `#include <iostream>` if `main.cpp` uses `std::cout`.
- **Recommended `#include` Order** (alphabetize within each group):
  1. The paired header file for this `.cpp` file (e.g., `#include "add.h"` in `add.cpp`)
  2. Other headers from the same project
  3. 3rd-party library headers
  4. Standard library headers (`<...>`)

---

## Code Examples

### Example 1: Proper Multi-File Project with a Header File

**`add.h`:**
```cpp
// (We'll add header guards here in Lesson 2.12!)

// Function prototype (pure declaration ONLY):
int add(int x, int y);
```

**`add.cpp`:**
```cpp
#include "add.h" // Paired header first!

int add(int x, int y)
{
    return x + y;
}
```

**`main.cpp`:**
```cpp
#include "add.h" // Project header
#include <iostream> // Standard library header

int main()
{
    std::cout << "The sum of 3 and 4 is " << add(3, 4) << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Why Include the Paired Header in `add.cpp`?
Suppose `add.h` has:
```cpp
int add(int x, int y);
```
And in `add.cpp` (without `#include "add.h"`), a programmer accidentally types the wrong return type:
```cpp
void add(int x, int y)
{
    std::cout << x + y;
}
```
What happens if `add.cpp` does `#include "add.h"` vs. if it doesn't?

<details>
<summary><b>Solution & Explanation</b></summary>

- **With `#include "add.h"` in `add.cpp`**: The compiler immediately catches the mismatch (`void add(int, int)` vs `int add(int, int)`) at **compile time** with a clear error message.
- **Without `#include "add.h"` in `add.cpp`**: `add.cpp` compiles without knowing about the mismatch, and you get a harder-to-debug error later or unexpected behavior. Always `#include` the paired header in its `.cpp` file!
</details>

---

### Exercise 2: Create a Header File for Math Helpers
Given `math_helpers.cpp` below, write the corresponding `math_helpers.h` and a `main.cpp` that calls both functions:
```cpp
// math_helpers.cpp
int square(int x)
{
    return x * x;
}

int cube(int x)
{
    return x * x * x;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**`math_helpers.h`:**
```cpp
int square(int x);
int cube(int x);
```

**`math_helpers.cpp`:**
```cpp
#include "math_helpers.h"

int square(int x)
{
    return x * x;
}

int cube(int x)
{
    return x * x * x;
}
```

**`main.cpp`:**
```cpp
#include "math_helpers.h"
#include <iostream>

int main()
{
    std::cout << "4 squared: " << square(4) << '\n';
    std::cout << "4 cubed:   " << cube(4) << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 78.6% Complete (11/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 10.6% Complete (37/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.11 — Header files**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **313 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.12 — Header guards](2_12_header_guards.md)
