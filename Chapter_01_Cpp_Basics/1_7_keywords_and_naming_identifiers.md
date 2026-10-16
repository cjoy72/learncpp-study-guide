# 1.7 — Keywords and naming identifiers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.7 — Keywords and naming identifiers
> - **Chapter Progress:** `[████████████░░░░░░░░]` **58.3%** (Lesson 7 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.0%** (Lesson 21 of 350 | **329** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.6 — Uninitialized variables and undefined behavior](1_6_uninitialized_variables_and_undefined_behavior.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.8 — Whitespace and basic formatting](1_8_whitespace_and_basic_formatting.md)

---

> **Source**: [LearnCPP 1.7 — Keywords and naming identifiers](https://www.learncpp.com/cpp-tutorial/keywords-and-naming-identifiers/)

---

## Key Points (Short & Clear)

1. **Keywords & Special Identifiers**:
   - **Keywords**: **92 reserved words** (as of C++23) with special meaning in C++ (`int`, `return`, `double`, `void`, `if`, `class`, `constexpr`, etc.).
   - **Special Identifiers**: `override`, `final`, `import`, `module` (only have special meaning in specific contexts).
2. **4 Hard Rules for Naming Identifiers (Enforced by Compiler)**:
   1. **Cannot** be a C++ keyword.
   2. Can **only** contain **letters** (`a–z`, `A–Z`), **numbers** (`0–9`), and the **underscore** (`_`). No spaces or symbols like `$` or `-`!
   3. **Must start** with a letter or an underscore—**cannot start with a number** (`3some` is invalid).
   4. **Case-sensitive**: `nvalue`, `nValue`, and `NVALUE` are three completely different identifiers.
3. **Identifier Naming Best Practices (Conventions)**:
   - **Start variable and function names with a lowercase letter** (`value`, `main`). Capital first letters are reserved for user-defined types (structs/classes).
   - **Multi-word names**: Use either **`camelCase`** (`myVariableName`, preferred in LearnCPP) or **`snake_case`** (`my_variable_name`, used by the C++ Standard Library).
   - **Never start identifiers with an underscore (`_apples`)**: Leading underscores are reserved for the OS, standard library, and compiler.
   - **Make names meaningful & proportional to scope**:
     - Short-lived / generic local variables can have short names (`x`, `i`).
     - Specific or widely used variables should have clear, descriptive names (`customerCount`, `minutesElapsed`, `numApples`).
   - Add a **declaration comment** above a variable when nuances (like units or what is included in a count) would make the variable name too long.

---

## Examples in Action

### Example 1: Valid, Unconventional, and Invalid Identifiers

```cpp
int main()
{
    // CONVENTIONAL (Follows all rules + best practices):
    [[maybe_unused]] int customerCount {}; // camelCase
    [[maybe_unused]] int meters_of_pipe {}; // snake_case

    // UNCONVENTIONAL (Compiles, but violates C++ best practices):
    [[maybe_unused]] int _apples {};        // Bad: starts with underscore (reserved for compiler/OS)
    [[maybe_unused]] int TotalCustomers {}; // Bad: starts with capital letter (looks like a class/struct)
    [[maybe_unused]] int VALUE {};          // Bad: all caps (historically used for preprocessor macros)

    // INVALID (Compiler errors if uncommented):
    // int 3some {};            // Error: starts with a digit
    // int my variable name {}; // Error: contains spaces
    // int void {};             // Error: 'void' is a reserved keyword

    return 0;
}
```

---

### Example 2: Using a Declaration Comment Instead of an Overly Long Name

```cpp
int main()
{
    // BAD: Name is way too long to read comfortably
    [[maybe_unused]] int numCharsIncludingWhitespaceAndPunctuation {};

    // GOOD: Concise, clear name + comment explaining exact rules/units
    // Count of characters in the text, including whitespace and punctuation
    [[maybe_unused]] int numChars {};

    return 0;
}
```

---

## Exercises

### Exercise 1: Classify the Identifier (LearnCPP Quiz)
Classify each variable declaration below as **Conventional** (good), **Unconventional** (compiles, but bad style), or **Invalid** (won't compile), and state why:
1. `int sum {};`
2. `int _apples {};`
3. `int VALUE {};`
4. `int my variable name {};`
5. `int TotalCustomers {};`
6. `int void {};`
7. `int numFruit {};`
8. `int 3some {};`
9. `int meters_of_pipe {};`

---

### Exercise 2: Improve Vague Variable Names
Each variable name below is vague or ambiguous. Suggest a better, conventional `camelCase` name for each:
1. `int time {};` *(stores how many seconds have passed since the game started)*
2. `int ccount {};` *(stores the number of customers in the store)*
3. `int d {};` *(stores the distance to the target in meters)*

---

### Exercise 3: Working in Existing Codebases
Suppose you join a team whose existing 50,000-line C++ project names all variables in `snake_case` (`player_health`), even though you personally prefer `camelCase` (`playerHealth`). What does LearnCPP's best practice say you should do?

---

## Solutions & Explanations

### Solution 1: Classify the Identifier
1. `int sum {};` $\rightarrow$ **Conventional** (lowercase single word).
2. `int _apples {};` $\rightarrow$ **Unconventional** (never start names with `_`; reserved for compiler/OS).
3. `int VALUE {};` $\rightarrow$ **Unconventional** (single-word variables should be all lowercase).
4. `int my variable name {};` $\rightarrow$ **Invalid** (spaces are not allowed in identifiers).
5. `int TotalCustomers {};` $\rightarrow$ **Unconventional** (variables should start with a lowercase letter).
6. `int void {};` $\rightarrow$ **Invalid** (`void` is a reserved C++ keyword).
7. `int numFruit {};` $\rightarrow$ **Conventional** (clean `camelCase`).
8. `int 3some {};` $\rightarrow$ **Invalid** (identifiers cannot start with a number).
9. `int meters_of_pipe {};` $\rightarrow$ **Conventional** (clean `snake_case`).

---

### Solution 2: Improve Vague Variable Names
1. `int secondsElapsed {};` (includes the unit—seconds—so nobody confuses it with minutes or milliseconds).
2. `int customerCount {};` (spells out `customer` instead of cryptic `c`).
3. `int distanceInMeters {};` or `int targetDistanceMeters {};`.

---

### Solution 3: Working in Existing Codebases
**Answer:** Match the existing project's conventions (`snake_case`). Consistency across a codebase is more important than personal preference.

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 58.3% Complete (7/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 6.0% Complete (21/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.7 — Keywords and naming identifiers**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **329 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.8 — Whitespace and basic formatting](1_8_whitespace_and_basic_formatting.md)
