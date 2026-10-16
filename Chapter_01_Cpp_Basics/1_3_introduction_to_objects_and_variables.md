# 1.3 — Introduction to objects and variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.3 — Introduction to objects and variables
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 3 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **4.9%** (Lesson 17 of 350 | **333** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.2 — Comments](1_2_comments.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.4 — Variable assignment and initialization](1_4_variable_assignment_and_initialization.md)

---

> **Source**: [LearnCPP 1.3 — Introduction to objects and variables](https://www.learncpp.com/cpp-tutorial/introduction-to-objects-and-variables/)

---

## Key Points (Short & Clear)

1. **Data, Values, and Literals**:
   - **Data**: Any information that can be moved, processed, or stored by a computer.
   - **Value**: A single piece of data:
     - **Numbers** (unquoted): `5`, `-6.7`
     - **Single Characters** (single quotes `' '`): `'H'`, `'$'`
     - **Text / Strings** (double quotes `" "`): `"Hello"`, `"H"`
   - **Literal**: A read-only fixed value written directly into source code.
2. **RAM, Objects, and Variables**:
   - **RAM (Random Access Memory)**: Main memory where running programs and their dynamic data live.
   - **Object**: A region of storage (usually in RAM or a CPU register) that holds a value.
   - **Variable**: An **object that has a name (identifier)**.
3. **Variable Definition vs. Creation (Allocation)**:
   - **Compile-time (`Definition`)**: `int x;` tells the compiler we want a variable named `x` of type `int`.
   - **Runtime (`Allocation / Creation`)**: When the program runs, actual storage in RAM is reserved (**allocated**) for `x`.
4. **Data Types**:
   - A **data type** (`type`) tells the compiler what kind of value an object stores and how much memory it needs (e.g., `int` for whole numbers/integers, `double` for fractional numbers).
   - In C++, an object's type **must be known at compile-time** and cannot change at runtime.
5. **Defining Multiple Variables (Best Practice)**:
   - You *can* write `int a, b;`, but `int a, int b;` and `int a, double b;` are **compile errors**.
   - **Best Practice**: Define **each variable on its own line** in a separate statement.

---

## Examples in Action

### Example 1: Printing Different Types of Literal Values

```cpp
#include <iostream>

int main()
{
    std::cout << 5 << '\n';       // Integer literal (no quotes)
    std::cout << -6.7 << '\n';    // Floating-point literal (no quotes)
    std::cout << 'H' << '\n';     // Single character literal (single quotes)
    std::cout << "Hello" << '\n'; // Text/string literal (double quotes)
    return 0;
}
```

---

### Example 2: Correct vs. Incorrect Variable Definitions

```cpp
int main()
{
    // BEST PRACTICE: One variable per line
    int apples;
    int oranges;
    double weight;

    // ALLOWED (but not recommended): Multiple variables of the SAME type
    int x, y;

    // COMPILER ERRORS (Uncommenting either line below breaks compilation):
    // int c, int d;    // Error: repeated 'int' keyword after comma
    // int e, double f; // Error: cannot mix types in one definition statement

    return 0;
}
```

---

## Exercises

### Exercise 1: Core Vocabulary Match
Match each term (**Data**, **Value**, **Literal**, **Object**, **Variable**, **Identifier**, **Data Type**, **Integer**) to its definition:
1. A region of storage (RAM/register) that can hold a value.
2. An object that has a name.
3. The name used to access a variable or function.
4. A fixed value written directly into source code (e.g., `5` or `"Hi"`).
5. Determines what kind of value an object holds (`int`, `double`).
6. A whole number with no fractional component (`-12`, `0`, `42`).
7. Any information moved, processed, or stored by a computer.
8. A single piece of data.

---

### Exercise 2: Single Quotes vs. Double Quotes vs. No Quotes
Identify whether each literal below is a **Number**, a **Character**, **Text (String)**, or a **Compiler Error**:
1. `-42`
2. `'A'`
3. `"A"`
4. `'Hello'`
5. `Hello` (assuming no variable named `Hello` exists)

---

### Exercise 3: Compile-Time vs. Runtime
Explain what happens with `int score;` at:
1. **Compile-time**
2. **Runtime**

---

### Exercise 4: Spot the Invalid Definitions
Which of the following lines will **fail to compile**, and which one follows **LearnCPP Best Practice**?
```cpp
int a;                  // Line 1
int b, c;               // Line 2
int d, int e;           // Line 3
int f, double g;        // Line 4
int h; double i;        // Line 5
```

---

## Solutions & Explanations

### Solution 1: Core Vocabulary Match
1. **Object**
2. **Variable**
3. **Identifier**
4. **Literal**
5. **Data Type**
6. **Integer**
7. **Data**
8. **Value**

---

### Solution 2: Single Quotes vs. Double Quotes vs. No Quotes
1. **`-42`**: **Number** (integer literal).
2. **`'A'`**: **Character** literal (single symbol inside single quotes).
3. **`"A"`**: **Text (String)** literal (double quotes always create text, even for 0 or 1 character).
4. **`'Hello'`**: **Invalid / Multi-character bug** (single quotes are only for a *single* character; text must use `"Hello"`).
5. **`Hello`**: **Compiler Error** (unquoted text is treated as a C++ identifier, which isn't defined).

---

### Solution 3: Compile-Time vs. Runtime
1. **Compile-time**: The compiler records that identifier `score` refers to a variable of type `int` and calculates how much memory it needs.
2. **Runtime**: When `main()` executes, actual storage in RAM is **allocated** (reserved) for `score`, creating the object.

---

### Solution 4: Spot the Invalid Definitions
- **Fails to compile**: **Line 3** (`int d, int e;` repeats the type keyword) and **Line 4** (`int f, double g;` mixes two different types in one statement).
- **Best Practice**: **Line 1** (`int a;` — one variable defined per line).

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (3/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 4.9% Complete (17/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.3 — Introduction to objects and variables**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **333 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.4 — Variable assignment and initialization](1_4_variable_assignment_and_initialization.md)
