# 0.3 — Introduction to C/C++

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 0.3 — Introduction to C/C++
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **21.4%** (Lesson 3 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **0.9%** (Lesson 3 of 350 | **347** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [0.2 — Introduction to programs and programming languages](0_2_introduction_to_programs_and_programming_languages.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.4 — Introduction to C++ development](0_4_introduction_to_cpp_development.md)

---

> **Source**: [LearnCPP 0.3 — Introduction to C/C++](https://www.learncpp.com/cpp-tutorial/introduction-to-cplusplus/)

---

## Key Points (Short & Clear)

1. **History of C**:
   - Created in **1972** by **Dennis Ritchie** at Bell Labs as a fast, minimal, portable systems language.
   - Used to rewrite the **Unix** operating system in 1973 (previously written in assembly), allowing Unix to run on many different CPUs.
   - Standardized as **C89 / ANSI C** (1989), **C90** (ISO), and **C99** (1999).
2. **History of C++**:
   - Started in **1979** by **Bjarne Stroustrup** at Bell Labs as an extension to C (adding **object-oriented programming** and more).
   - Thought of as a superset of C (mostly true, though C99 added a few C-only features).
   - Standardized by ISO in **1998 (C++98)**, then **C++03**, **C++11** (huge modernization baseline), **C++14**, **C++17**, **C++20**, and **C++23** (updates every ~3 years).
   - The number in `C++XX` is the publication year (e.g., `C++20` = 2020).
3. **Design Philosophy — "Trust the Programmer"**:
   - C++ gives you maximum freedom and performance.
   - **Danger**: C++ will not stop you from doing something nonsensical—it assumes you know what you are doing! That is why learning *pitfalls to avoid* is essential.
4. **Where C++ Excels**:
   - Video games, real-time systems, high-frequency finance, graphics/simulations, embedded systems, audio/video processing, and AI/neural networks.
5. **Do you need to learn C first?**:
   - **No!** Start directly with modern C++.

---

## Examples in Action

### Example 1: C Style vs. Modern C++ Style

You do **not** need C before C++. In fact, learning C first often teaches habits that are outdated in C++:

```cpp
// Old C-style printing (stdio.h)
#include <stdio.h>

int main()
{
    printf("Score: %d\n", 100); // Must manually specify %d type format
    return 0;
}
```

```cpp
// Modern C++ style printing (iostream)
#include <iostream>

int main()
{
    std::cout << "Score: " << 100 << '\n'; // Automatically knows 100 is an int!
    return 0;
}
```

---

### Example 2: What "Trust the Programmer" Looks Like

C++ lets you read a variable even if you forgot to give it a starting value (because initializing takes a tiny fraction of a nanosecond, and C++ trusts you):

```cpp
#include <iostream>

int main()
{
    int x; // BAD: Uninitialized! C++ trusts you, so it doesn't zero this out automatically.
    // Printing x here would produce garbage/undefined behavior!

    int safeX = 0; // GOOD: Explicitly initialized!
    std::cout << safeX << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Timeline & Creators Check
Fill in the blanks:
1. **C** was created in 1972 by __________ at Bell Labs to build the __________ operating system.
2. **C++** was started in 1979 by __________ as an extension to C.
3. The C++ standard considered the modern baseline of the language is **C++__** (published in 2011).
4. New C++ standards are released roughly every ____ years.

---

### Exercise 2: Explain "Trust the Programmer"
In 1–2 sentences, explain why C++'s philosophy of *"trust the programmer"* is both a **strength** and a **danger**.

---

### Exercise 3: Use-Case Selection
Which of the following projects are strong fits for C++'s strengths (high performance + low-level memory control)?
- **A)** A 3D AAA video game engine running at 120 FPS.
- **B)** A high-frequency stock trading system where microseconds matter.
- **C)** A simple 10-line one-off text script to rename 5 files on your desktop.
- **D)** An autonomous vehicle real-time sensor processing system.

---

### Exercise 4: True or False
1. You must learn C before you can learn C++.
2. `C++17` means the 17th version of C++.
3. C++ is strictly 100% a superset of every version of C with zero exceptions.

---

## Solutions & Explanations

### Solution 1: Timeline & Creators Check
1. **Dennis Ritchie**; **Unix**
2. **Bjarne Stroustrup**
3. **C++11**
4. **3** years (C++11, C++14, C++17, C++20, C++23, C++26...).

---

### Solution 2: Explain "Trust the Programmer"
**Answer:**
It is a **strength** because it gives programmers complete control and high performance without forced safety overhead, but a **danger** because the language won't stop you from making severe mistakes (like reading uninitialized memory) if you aren't careful.

---

### Solution 3: Use-Case Selection
**Answer:** **A, B, and D** are ideal for C++ because they require high speed, predictable real-time performance, and tight hardware/memory control. (While C++ *can* do **C**, a shell or Python script is usually faster to write for a trivial 5-file rename).

---

### Solution 4: True or False
1. **False** — You can (and should) start directly with C++.
2. **False** — The `17` stands for the year **2017** (`ISO/IEC 14882:2017`).
3. **False** — While C++ is mostly a superset of C, `C99` added a few features that do not exist in standard C++.

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 21.4% Complete (3/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 0.9% Complete (3/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.3 — Introduction to C/C++**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **347 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.4 — Introduction to C++ development](0_4_introduction_to_cpp_development.md)
