# 1.6 — Uninitialized variables and undefined behavior

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.6 — Uninitialized variables and undefined behavior
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 6 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **5.7%** (Lesson 20 of 350 | **330** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.5 — Introduction to iostream: cout, cin, and endl](1_5_introduction_to_iostream_cout_cin_and_endl.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.7 — Keywords and naming identifiers](1_7_keywords_and_naming_identifiers.md)

---

> **Source**: [LearnCPP 1.6 — Uninitialized variables and undefined behavior](https://www.learncpp.com/cpp-tutorial/uninitialized-variables-and-undefined-behavior/)

---

## Key Points (Short & Clear)

1. **Uninitialized Variables**:
   - C++ does **not** automatically zero out most variables upon creation (a historical performance decision from C).
   - A variable that has not been given a known value (via initialization or assignment) is **uninitialized** and holds whatever **garbage value** happened to sit at that memory address.
   - **Nomenclature**:
     - **Initialized**: Given a known value at the point of definition (`int x { 5 };`).
     - **Assigned**: Given a known value *after* definition (`x = 5;`).
     - **Uninitialized**: Has *not* been given a known value yet (`int x;`).
2. **Undefined Behavior (UB)**:
   - Using the value of an uninitialized variable causes **Undefined Behavior (UB)**—executing code whose behavior is not defined by the C++ standard.
   - **Symptoms of UB**: Different outputs every run, crashes, working on one compiler/mode (e.g., Debug) and breaking on another (e.g., Release), or *appearing to work today and breaking tomorrow*.
   - **Rule**: Never write code that triggers Undefined Behavior. Always initialize your variables!
3. **Implementation-Defined vs. Unspecified Behavior**:
   - **Implementation**: A specific compiler + standard library combo (e.g., GCC, Clang, MSVC).
   - **Implementation-Defined Behavior**: Left up to the compiler to choose, **must be documented and consistent** (e.g., `sizeof(int)` is `4` bytes on most modern PCs, `2` bytes on some 16-bit microcontrollers).
   - **Unspecified Behavior**: Left up to the compiler to choose, **not required to be documented**.
   - **Best Practice**: Avoid both whenever possible so your code stays portable across compilers.

---

## Examples in Action

### Example 1: Undefined Behavior from Reading an Uninitialized Variable

```cpp
#include <iostream>

int main()
{
    int x; // UNINITIALIZED! Holds indeterminate garbage value in RAM.

    // UNDEFINED BEHAVIOR: Reading 'x' before giving it a known value!
    std::cout << x << '\n'; // Might print 7177728, 0, -858993460, or crash!
    return 0;
}
```

**Safe Version (Always Initialize!):**
```cpp
#include <iostream>

int main()
{
    int x {}; // Value-initialized to 0: 100% predictable and safe!
    std::cout << x << '\n'; // Always prints 0
    return 0;
}
```

---

### Example 2: Implementation-Defined Behavior (`sizeof(int)`)

```cpp
#include <iostream>

int main()
{
    // Prints how many bytes of memory an 'int' uses on this specific compiler/platform
    std::cout << sizeof(int) << '\n'; // Prints 4 on almost all 64-bit desktop compilers
    return 0;
}
```

---

## Exercises

### Exercise 1: Initialized, Assigned, or Uninitialized?
Trace the state of variable `x` at points **(A)**, **(B)**, and **(C)**:
```cpp
int main()
{
    int x;      // Point (A): Is x initialized or uninitialized?
    x = 10;     // Point (B): Is x now initialized, or assigned (and no longer uninitialized)?
    int y { 5 };// Point (C): Is y initialized or assigned?
    return 0;
}
```

---

### Exercise 2: Why Does C++ Allow Uninitialized Variables?
Why didn't Dennis Ritchie and Bjarne Stroustrup make C/C++ automatically initialize every variable to `0` by default?

---

### Exercise 3: The "It Works on My Machine!" Trap
A friend writes a program that reads an uninitialized variable `int total;` and adds numbers to it. They run it in Visual Studio Debug mode or on their laptop, get the right answer once, and tell you: *"See? My program works fine!"*
Give **two reasons** why their program might appear to work right now while still being completely broken.

---

### Exercise 4: Compare the 3 Behaviors
Match each term (**Undefined Behavior**, **Implementation-Defined Behavior**, **Unspecified Behavior**) to its rule:
1. The compiler chooses how it behaves and **must document** that choice (e.g., `sizeof(int)`).
2. The compiler chooses how it behaves and **does not have to document** it.
3. The C++ standard makes **zero guarantees**; anything can happen (crashes, garbage output, or working by coincidence).

---

## Solutions & Explanations

### Solution 1: Initialized, Assigned, or Uninitialized?
- **Point (A)**: **Uninitialized** (default-initialization on an `int` does nothing, leaving garbage).
- **Point (B)**: **Assigned** (it is *no longer uninitialized* because it now holds a known value `10`, even though it wasn't *initialized* at creation).
- **Point (C)**: **Initialized** (given a known initial value at the point of definition).

---

### Solution 2: Why Does C++ Allow Uninitialized Variables?
**Answer:** As a **performance optimization** (e.g., if creating an array of 100,000 variables that will immediately be filled from a file, skipping 100,000 redundant zero-writes saved time on older hardware). For normal variables today, always initialize upon creation!

---

### Solution 3: The "It Works on My Machine!" Trap
1. **Coincidental memory contents**: In Undefined Behavior, the memory address assigned to `total` might happen to contain `0` on that run, but hold `847291` on the next run or in Release mode.
2. **Debug mode memory patterns / Compiler laxness**: Compilers behave differently between Debug and Release builds, and optimizing compilers actively assume UB never happens, often breaking the code when optimizations (`-O2`) are turned on.

---

### Solution 4: Compare the 3 Behaviors
1. **Implementation-Defined Behavior**
2. **Unspecified Behavior**
3. **Undefined Behavior (UB)**

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (6/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 5.7% Complete (20/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.6 — Uninitialized variables and undefined behavior**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **330 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.7 — Keywords and naming identifiers](1_7_keywords_and_naming_identifiers.md)
