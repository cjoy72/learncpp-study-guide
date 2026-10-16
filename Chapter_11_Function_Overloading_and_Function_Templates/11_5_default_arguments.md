# 11.5 — Default arguments

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.5 — Default arguments
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **45.5%** (Lesson 5 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **40.3%** (Lesson 141 of 350 | **209** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.4 — Deleting functions](11_4_deleting_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.6 — Function templates](11_6_function_templates.md)

---

Source: [LearnCPP 11.5](https://www.learncpp.com/cpp-tutorial/default-arguments/)

---

## Key Points

- **Default Argument**: A default value specified for a function parameter using `=`:
  ```cpp
  void print(int x, int y = 4); // must use = (not () or {})
  ```
- **Inserted at the Call Site**: If the caller omits an argument with a default value (`print(3)`), the compiler rewrites the call at the call site (`print(3, 4)`).
- **Rightmost Parameters Only**:
  - If a parameter has a default argument, **all parameters to its right** must also have default arguments (`void print(int x = 10, int y);` is illegal).
  - Callers cannot skip arguments in the middle (`print(,,3)` is illegal); explicit arguments fill parameters left-to-right.
- **Declare Once (Preferably in the Header / Forward Declaration)**:
  - A default argument **cannot be redeclared** in the same translation unit (do not put it in *both* the forward declaration and the function definition!).
  - **Best Practice**: Put default arguments in the **forward declaration** (in the `.h` header file), not in the `.cpp` definition.
- **Interaction with Function Overloading**:
  - Default arguments are **not** part of a function's signature.
  - However, they allow a function to be called with fewer arguments, which can easily cause **ambiguous matches** (e.g., `void foo();` and `void foo(int x = 0);` are distinct signatures, but calling `foo()` is ambiguous!).

---

## Code Examples

### Example 1: Default Arguments in Forward Declaration vs Definition
```cpp
#include <iostream>

// Put default arguments in the forward declaration (or header):
void printValues(int x = 10, int y = 20, int z = 30);

int main()
{
    printValues(1, 2, 3); // 1 2 3
    printValues(1, 2);    // 1 2 30
    printValues(1);       // 1 20 30
    printValues();        // 10 20 30

    return 0;
}

// Do NOT repeat default arguments in the definition!
void printValues(int x, int y, int z)
{
    std::cout << x << ' ' << y << ' ' << z << '\n';
}
```

---

## Exercises

### Exercise 1: Spot the 3 Default Argument Bugs
Identify the three compile errors in the code below and fix them:
```cpp
void configure(int width = 800, int height); // (1)

void logMsg(int code = 0);
void logMsg(int code = 0) {}                 // (2)

void reset(int x);
void reset(int x, int y = 0);

int main()
{
    reset(5);                                // (3)
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`configure`**: `width` has a default argument, so every parameter to its right (`height`) must also have a default argument (or reorder to `void configure(int height, int width = 800);`).
2. **`logMsg`**: Default arguments cannot be specified in both the forward declaration and the definition. Keep `= 0` only in the forward declaration: `void logMsg(int code) {}`.
3. **`reset(5)`**: Ambiguous call! Both `reset(int)` and `reset(int, int = 0)` can be called with a single `int` argument. Remove one of the overloads or remove the default argument.
</details>

---

### Exercise 2: Write a `rollDie` Function with a Default Argument
Write a function declaration and definition for `int calculateScore(int base, int bonus = 10, int multiplier = 1)` that returns `(base + bonus) * multiplier`. Test it with 1, 2, and 3 arguments.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int calculateScore(int base, int bonus = 10, int multiplier = 1);

int main()
{
    std::cout << calculateScore(50) << '\n';         // (50 + 10) * 1 = 60
    std::cout << calculateScore(50, 25) << '\n';     // (50 + 25) * 1 = 75
    std::cout << calculateScore(50, 25, 2) << '\n';  // (50 + 25) * 2 = 150
    return 0;
}

int calculateScore(int base, int bonus, int multiplier)
{
    return (base + bonus) * multiplier;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 45.5% Complete (5/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 40.3% Complete (141/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.5 — Default arguments**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **209 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.6 — Function templates](11_6_function_templates.md)
