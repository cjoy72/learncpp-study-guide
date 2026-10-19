# 0.1 — Introduction to these tutorials

> ### 🧭 Study & Progress Tracker:
> - **What you are studying:** 0.1 — Introduction to these tutorials
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **7.1%** (Lesson 1 of 14 in *Chapter 0: Introduction / Getting Started*)
> - **Overall Course Progress:** `[░░░░░░░░░░░░░░░░░░░░]` **0.3%** (Lesson 1 of 350 | **349** lessons remaining)
> - **Study Status:** [ X ] Read & Understood &nbsp;|&nbsp; [ X ] Code Verified &nbsp;|&nbsp; [ X ] Exercises Completed
>
> ⬅️ **Previous:** *Course Start* &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 0: Introduction / Getting Started](README.md) &nbsp;|&nbsp; ➡️ **Next:** [0.2 — Introduction to programs and programming languages](0_2_introduction_to_programs_and_programming_languages.md)

---

> **Source**: [LearnCPP 0.1 — Introduction to these tutorials](https://www.learncpp.com/cpp-tutorial/introduction-to-these-tutorials/)

---

## Key Points (Short & Clear)

1. **No prior experience needed**: LearnCPP teaches C++ from zero, step by step.
2. **How and How NOT to code**: You will learn C++ syntax *plus* good style, common traps, testing, and debugging. Avoiding bad habits is just as important as writing working code.
3. **Avoid the "Twin Evils" of bad tutorials**:
   - **The Ellipsis (`...`)**: Hiding required code lines to save space, leaving beginners stuck.
   - **Unexplained New Concepts**: Using a brand-new feature in an example without explaining what it does first.
4. **How to learn best**:
   - **Type code by hand** (don't copy-paste): Trains muscle memory and teaches you to read compiler error messages from typos.
   - **Fix your own bugs first**: Debugging is a core programming skill.
   - **Experiment & break things**: Change numbers, add steps, or type wrong inputs (like a letter instead of a number) to see how C++ reacts.
   - **Do the exercises & write small programs**: Practice locks concepts into memory.
   - **Sleep on hard bugs**: Tired programmers make mistakes; a fresh mind solves bugs much faster.
5. **When you get stuck**:
   - Check the next 1–2 lessons, search the exact error message, test in a small isolated file, or skip and return later with more context.

---

## Examples in Action

### Example 1: Why the "Ellipsis (`...`)" Evil Hurts vs. Complete Code

**Bad Tutorial Style (Uses `...` — Won't Compile!):**
```cpp
// BAD: Missing headers and main() wrapper
...
std::cout << "Hello, C++!";
...
```
*Why it's bad*: If you type this into a file, the compiler fails immediately because `std::cout` is unknown and code must live inside `main()`.

**Good LearnCPP Style (Complete, Compilable Code):**
```cpp
#include <iostream>

int main()
{
    std::cout << "Hello, C++!\n";
    return 0;
}
```
*Why it's good*: Every line is shown so you can type and run it right away.

---

### Example 2: Experimenting by Modifying an Example

Suppose a tutorial gives you a program that adds two numbers:
```cpp
#include <iostream>

int main()
{
    std::cout << 2 + 3 << '\n'; // Prints 5
    return 0;
}
```

**How to experiment (Active Learning):**
```cpp
#include <iostream>

int main()
{
    // Experiment 1: Add three numbers instead of two
    std::cout << 2 + 3 + 10 << '\n'; // Prints 15

    // Experiment 2: Multiply instead of add
    std::cout << 2 * 3 << '\n';      // Prints 6

    return 0;
}
```

---

### Example 3: Why Typing by Hand Teaches You Compiler Errors

If you copy-paste, you never see what happens when a tiny symbol is missing. If you type by hand and accidentally forget a semicolon `;`:

```cpp
#include <iostream>

int main()
{
    std::cout << "Testing typos\n" // <-- Missing semicolon here!
    return 0;
}
```
**What you learn**: Your compiler will say `error: expected ';' before 'return'`. Next time you see that error in a real project, you will instantly know how to fix it!

---

## Exercises

### Exercise 1: Spot the "Twin Evils"
Look at the following tutorial snippet given to a total beginner who has only learned how to print text:
```cpp
...
std::vector<int> v = {1, 2, 3};
std::ranges::for_each(v, [](int x){ std::cout << x; });
...
```
Identify the **two** tutorial mistakes ("twin evils") in this snippet.

---

### Exercise 2: Copy-Paste vs. Typing by Hand
You are short on time and considering copy-pasting all code examples from the tutorial into your editor. List **two concrete reasons** why typing them by hand is better.

---

### Exercise 3: Active Experimentation Design
Suppose a lesson gives you a program that asks the user for their age (a whole number) and prints it back:
```cpp
#include <iostream>

int main()
{
    int age{};
    std::cout << "Enter your age: ";
    std::cin >> age;
    std::cout << "You are " << age << " years old.\n";
    return 0;
}
```
List **three specific experiments** you could try with this program to test your understanding and see how C++ behaves (or breaks).

---

### Exercise 4: Unstuck Strategy
Put the following actions in a sensible order when you encounter a compiler error or concept you don't understand:
- **A)** Give up on learning C++ permanently.
- **B)** Read the error message carefully, check for typos, and scan the next lesson or search the error online.
- **C)** Spend 4 hours staring at the screen at 2:00 AM while exhausted.
- **D)** Take a break / get sleep, or temporarily skip the minor detail and come back after reading the next lesson.

---

### Exercise 5: Spot the Typos (Hand-Typing Practice)
A student typed the following program by hand, and it has **3 common beginner typos**. Find all 3:
```cpp
#include <iostream>

int main()
{
    std::cot << "Learning C++ is fun!\n"
    retrun 0;
}
```

---

### Exercise 6: True or False (Fast Check)
Mark each statement as **True** or **False**:
1. Knowing how *not* to program in C++ (avoiding bad practices) is just as important as knowing syntax.
2. You should finish every LearnCPP chapter in exactly 1 hour.
3. If you get a quiz question wrong the first time, it means you aren't cut out for programming.
4. Writing your own tiny programs after a lesson helps you remember what you learned.

---

## Solutions & Explanations

### Solution 1: Spot the "Twin Evils"
**Answer:**
1. **The Ellipsis (`...`)**: It hides `#include` headers and `int main()`, so the beginner cannot compile the code.
2. **Unexplained New Concepts**: It uses `std::vector`, `std::ranges::for_each`, and lambda functions (`[](int x){...}`) without explaining them first.

---

### Solution 2: Copy-Paste vs. Typing by Hand
**Answer:**
1. **Builds error-reading skills**: Typing by hand causes natural typos (like missing `;` or misspelled keywords), teaching you what compiler error messages look like and how to fix them.
2. **Forces active thinking**: Typing line-by-line forces your brain to slow down and ask *"What does this specific part do?"* instead of skimming past a block of pasted text.

---

### Solution 3: Active Experimentation Design
**Answer (any 3 of these):**
1. **Break the input with letters**: Type `"hello"` instead of a number when asked for age to see what `std::cin` does when input fails.
2. **Test negative or huge numbers**: Type `-50` or `999999999999999` to see how `int` handles negative or overflowing values.
3. **Test decimal numbers**: Type `20.5` to see what happens to the `.5` part.
4. **Extend the program**: Add a second variable (like `birthYear`) or calculate `age + 10` to print how old the user will be in 10 years.

*Why this matters*: Breaking small programs on purpose teaches you C++ edge cases before they surprise you in large projects.

---

### Solution 4: Unstuck Strategy
**Answer:**
1. **First: B** — Inspect the exact line and error message, check your code against the example, and search/read ahead slightly.
2. **Second: D** — If still stuck or tired, rest and return with fresh eyes, or move ahead one lesson to gain context.
3. **Never: C or A** — Coding while exhausted creates more bugs than it fixes, and getting stuck is a normal part of every programmer's day.

---

### Solution 5: Spot the Typos
**Answer:**
1. `std::cot` should be `std::cout` (missing `u`).
2. Missing semicolon `;` at the end of `std::cout << "Learning C++ is fun!\n";`.
3. `retrun 0;` is misspelled — it must be `return 0;`.

**Corrected Code:**
```cpp
#include <iostream>

int main()
{
    std::cout << "Learning C++ is fun!\n";
    return 0;
}
```

---

### Solution 6: True or False
1. **True** — Bad habits in C++ lead to hard-to-find bugs (like memory errors or undefined behavior).
2. **False** — There is no time limit; go at your own comfortable pace.
3. **False** — Struggling with quizzes is normal as your brain adapts to algorithmic thinking.
4. **True** — Active creation cements knowledge much better than passive reading.

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 7.1% Complete (1/14 Lessons in Chapter 0: Introduction / Getting Started)
[░░░░░░░░░░░░░░░░░░░░] 0.3% Complete (1/350 Total Lessons in Course)
```

- **What you just studied:** You completed **0.1 — Introduction to these tutorials**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 0: Introduction / Getting Started*.
- **Remaining in entire course:** **349 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [0.2 — Introduction to programs and programming languages](0_2_introduction_to_programs_and_programming_languages.md)
