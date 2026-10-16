# 2.12 — Header guards

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.12 — Header guards
> - **Chapter Progress:** `[█████████████████░░░]` **85.7%** (Lesson 12 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **10.9%** (Lesson 38 of 350 | **312** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.11 — Header files](2_11_header_files.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.13 — How to design your first programs](2_13_how_to_design_your_first_programs.md)

---

Source: [LearnCPP 2.12](https://www.learncpp.com/cpp-tutorial/header-guards/)

---

## Key Points

- **The Duplicate Inclusion Problem**: When header files `#include` other header files, a single `.cpp` file can easily end up `#include`-ing the same header file **multiple times**. If that header contains anything that can't be duplicated in a single file (like type definitions or inline functions), compilation fails!
- **Header Guards (Include Guards)**: Conditional compilation directives placed at the very top and bottom of **every** header file to ensure its contents are included **at most once per translation unit (`.cpp` file)**:
  ```cpp
  #ifndef UNIQUE_HEADER_NAME_H
  #define UNIQUE_HEADER_NAME_H

  // All declarations go here

  #endif
  ```
- **How Header Guards Work**:
  - **1st time `#include`d in a `.cpp` file**: `UNIQUE_HEADER_NAME_H` is not defined -> `#ifndef` is true -> defines `UNIQUE_HEADER_NAME_H` and includes the body.
  - **2nd time `#include`d in the SAME `.cpp` file**: `UNIQUE_HEADER_NAME_H` is already defined -> `#ifndef` is false -> preprocessor skips the entire body!
- **Why Header Guards Don't Stop Inclusion Across Different `.cpp` Files**:
  - Remember that `#define` directives only last until the end of the `.cpp` file being preprocessed.
  - Therefore, header guards prevent duplicate inclusion **within a single `.cpp` file**, NOT across different `.cpp` files! (This is why you still cannot put non-inline function definitions in headers—if both `main.cpp` and `a.cpp` include the header, both will get a copy of the definition and the linker will fail!).
- **`#pragma once`**:
  - A modern, single-line alternative to traditional header guards supported by almost all compilers.
  - *Caveat*: Not officially part of the C++ standard, and can fail if identical copies of a header exist in multiple directories. LearnCPP recommends traditional `#ifndef` header guards for maximum portability.

---

## Code Examples

### Example 1: Preventing Duplicate Inclusion with Header Guards

**`square.h`:**
```cpp
#ifndef SQUARE_H
#define SQUARE_H

int getSquareSides(); // Forward declaration
int getSquarePerimeter(int sideLength);

#endif
```

**`wave.h`:**
```cpp
#ifndef WAVE_H
#define WAVE_H

#include "square.h" // wave.h includes square.h

#endif
```

**`main.cpp`:**
```cpp
#include "square.h" // 1st inclusion of square.h: SQUARE_H is defined, contents included
#include "wave.h"   // 2nd inclusion of square.h (via wave.h): SQUARE_H already defined, skipped!
#include <iostream>

int main()
{
    std::cout << "A square has " << getSquareSides() << " sides.\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: Add Header Guards & Fix the ODR Violation
What is wrong with the following header file `geometry.h` if it is included in both `main.cpp` and `shapes.cpp`? Fix all issues and add proper header guards.
```cpp
// geometry.h
int getTriangleSides()
{
    return 3;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**What was wrong:**
1. Missing header guards (`#ifndef GEOMETRY_H` / `#define GEOMETRY_H` / `#endif`).
2. `getTriangleSides()` is a **function definition** inside a header file! Even with header guards, including `geometry.h` in both `main.cpp` and `shapes.cpp` will compile `getTriangleSides()` into both translation units and cause a **linker error (multiple definition)**.

**Fixed `geometry.h`:**
```cpp
#ifndef GEOMETRY_H
#define GEOMETRY_H

int getTriangleSides(); // Pure declaration ONLY!

#endif
```

**Fixed `geometry.cpp`:**
```cpp
#include "geometry.h"

int getTriangleSides() // Definition belongs in the .cpp file!
{
    return 3;
}
```
</details>

---

### Exercise 2: Trace the Preprocessor With Header Guards
Given the three files below, write out the exact C++ code that remains in `main.cpp`'s translation unit after the preprocessor finishes:

**`a.h`:**
```cpp
#ifndef A_H
#define A_H
int funcA();
#endif
```

**`b.h`:**
```cpp
#ifndef B_H
#define B_H
#include "a.h"
int funcB();
#endif
```

**`main.cpp`:**
```cpp
#include "b.h"
#include "a.h"

int main()
{
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Resulting translation unit for `main.cpp`:**
```cpp
int funcA();
int funcB();

int main()
{
    return 0;
}
```

**Explanation:**
1. `#include "b.h"` defines `B_H`, then processes `#include "a.h"`, which defines `A_H` and emits `int funcA();`, followed by `int funcB();`.
2. Next, `#include "a.h"` in `main.cpp` sees that `A_H` is already defined, so `#ifndef A_H` is false and nothing is emitted a second time.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 85.7% Complete (12/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 10.9% Complete (38/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.12 — Header guards**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **312 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.13 — How to design your first programs](2_13_how_to_design_your_first_programs.md)
