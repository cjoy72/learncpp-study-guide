# 1.2 — Comments

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.2 — Comments
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.7%** (Lesson 2 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **4.6%** (Lesson 16 of 350 | **334** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.1 — Statements and the structure of a program](1_1_statements_and_the_structure_of_a_program.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.3 — Introduction to objects and variables](1_3_introduction_to_objects_and_variables.md)

---

> **Source**: [LearnCPP 1.2 — Comments](https://www.learncpp.com/cpp-tutorial/comments/)

---

## Key Points (Short & Clear)

1. **What are Comments?**:
   - Notes written in code for humans; **completely ignored by the compiler**.
2. **Two Comment Styles in C++**:
   - **Single-line comment (`//`)**: Ignores everything from `//` to the end of that line. Put above long lines, or aligned on the right of short lines.
   - **Multi-line comment (`/* ... */`)**: Ignores everything between `/*` and `*/`.
   - **Warning**: Multi-line comments **cannot be nested**! `/* outer /* inner */ still outside! */` ends at the *first* `*/` and causes a compile error.
3. **The Golden Rule of Good Comments (What, How, Why)**:
   - **At the file / library / function level**: Describe **WHAT** it does.
   - **Inside a function (high-level steps)**: Describe **HOW** it accomplishes its goal.
   - **At the statement level**: Describe **WHY** the code is doing something—**NOT what** it is doing!
4. **Commenting Out Code**:
   - Temporarily turning code into comments (`//` or `/* ... */`) to isolate bugs, bypass unfinished code, or keep an old version while testing a replacement.
   - **Tip**: Use `//` for normal documentation comments so you can always wrap blocks with `/* ... */` to comment out code without nesting conflicts.

---

## Examples in Action

### Example 1: Bad ("What") vs. Good ("Why") Statement Comments

```cpp
#include <iostream>

int main()
{
    int sight = 100;

    // BAD COMMENT: Set sight to 0 (Useless! Anyone can see sight = 0)
    sight = 0;

    // GOOD COMMENT: Player drank a potion of blindness and cannot see anything
    sight = 0;

    int quantity = 3;
    int storePrice = 10;

    // BAD COMMENT: Calculate cost (Doesn't explain the mysterious * 2!)
    // GOOD COMMENT: Multiply quantity by 2 because items are sold in pairs
    int cost = quantity * 2 * storePrice;

    std::cout << sight << ' ' << cost << '\n';
    return 0;
}
```

---

### Example 2: Why Nesting `/* ... */` Fails to Compile

```cpp
int main()
{
    /* Outer comment starts here...
       /* Inner comment */
       This text is NO LONGER inside a comment because the first */ closed it!
    */ // <-- Compiler error here!
    return 0;
}
```

**Safe way (Single-line `//` inside `/* ... */`):**
```cpp
int main()
{
    /* We can safely comment out this block because it uses // comments:
    // Print player health
    std::cout << 100 << '\n';
    */
    return 0;
}
```

---

## Exercises

### Exercise 1: What, How, or Why?
Match the level of code to what its comment should explain (**What**, **How**, or **Why**):
1. A comment at the top of a function or file: __________
2. A comment inside a function outlining the algorithm steps: __________
3. A comment on a single statement: __________

---

### Exercise 2: Critique & Rewrite Bad Comments
Explain why each comment below is bad, and rewrite it into a good **"Why"** comment:
1.
   ```cpp
   // Add 5 to score
   score = score + 5;
   ```
2.
   ```cpp
   // Divide timeout by 1000
   timeout = timeout / 1000;
   ```

---

### Exercise 3: Spot the Nested Comment Bug
Will the following program compile? Explain exactly what the compiler sees:
```cpp
#include <iostream>

int main()
{
    /* Temporarily disable this section:
       std::cout << "Hello\n"; /* prints greeting */
       std::cout << "World\n";
    */
    return 0;
}
```

---

### Exercise 4: 4 Reasons to Comment Out Code
List **four practical reasons** why a programmer temporarily comments out lines of code during development.

---

## Solutions & Explanations

### Solution 1: What, How, or Why?
1. **What** (what the function/file accomplishes at a glance).
2. **How** (how the function's steps achieve the goal).
3. **Why** (why the statement is doing something non-obvious).

---

### Solution 2: Critique & Rewrite Bad Comments
1. **Why it's bad**: It just restates the code (`score + 5`).
   **Better ("Why")**:
   ```cpp
   // Award 5 bonus points for completing the level without taking damage
   score = score + 5;
   ```
2. **Why it's bad**: Restates the division by `1000` without explaining the units.
   **Better ("Why")**:
   ```cpp
   // Convert timeout from milliseconds to seconds for the network API
   timeout = timeout / 1000;
   ```

---

### Solution 3: Spot the Nested Comment Bug
**Answer:** **No, it will NOT compile!**
The multi-line comment starting at `/* Temporarily...` ends at the **very first `*/`** (after `prints greeting */`). Therefore, `std::cout << "World\n";` is compiled normally, and the trailing `*/` on the next line causes a syntax error!

---

### Solution 4: 4 Reasons to Comment Out Code
1. **Unfinished code won't compile yet**, and you need to build/run the rest of the program.
2. **New code compiles but is buggy**, and you want to disable it until you have time to fix it.
3. **Isolating a bug/crash**: Disabling sections one by one to see which section causes the problem.
4. **Testing a replacement**: Keeping the old working code commented out as a backup until the new implementation is verified.

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 16.7% Complete (2/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 4.6% Complete (16/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.2 — Comments**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **334 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.3 — Introduction to objects and variables](1_3_introduction_to_objects_and_variables.md)
