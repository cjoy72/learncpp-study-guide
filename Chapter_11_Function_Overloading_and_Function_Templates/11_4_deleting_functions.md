# 11.4 — Deleting functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.4 — Deleting functions
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **36.4%** (Lesson 4 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 140 of 350 | **210** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.3 — Function overload resolution and ambiguous matches](11_3_function_overload_resolution_and_ambiguous_matches.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.5 — Default arguments](11_5_default_arguments.md)

---

Source: [LearnCPP 11.4](https://www.learncpp.com/cpp-tutorial/deleting-functions/)

---

## Key Points

- **`= delete` Specifier**: Marks a function as **deleted** ("I forbid calling this!").
  ```cpp
  void printInt(int x);
  void printInt(char) = delete;
  void printInt(bool) = delete;
  ```
- **Compile Error When Matched**: If overload resolution selects a deleted function, compilation halts with a clear error (`use of deleted function`).
- **Participates in All Overload Resolution Steps**:
  - `= delete` does **not** remove the function from existence—it participates in all stages of overload resolution!
  - Example: If `printInt(int)` is defined and `printInt(char)` / `printInt(bool)` are deleted, calling `printInt(5.0)` (`double`) causes an **ambiguous match** error in Step 3 (`double` can convert to `int`, `char`, or `bool`).
- **Deleting All Non-Exact Matches Using a Function Template**:
  ```cpp
  void printInt(int x);

  template <typename T>
  void printInt(T x) = delete;
  ```
  Any call with a non-`int` argument (`char`, `bool`, `double`, `short`) will match the template exact-match specialization `printInt<T>(T)` and fail to compile!

---

## Code Examples

### Example 1: Forbidding Specific Promotions vs Forbidding All Conversions
```cpp
#include <iostream>

// Only allow exact int arguments!
void printExactInt(int x)
{
    std::cout << x << '\n';
}

template <typename T>
void printExactInt(T x) = delete;

int main()
{
    printExactInt(42);     // OK: calls non-template printExactInt(int)
    // printExactInt('a'); // Compile error: calls deleted printExactInt<char>(char)
    // printExactInt(5.0); // Compile error: calls deleted printExactInt<double>(double)

    return 0;
}
```

---

## Exercises

### Exercise 1: Why Does `printInt(5.0)` Fail with Ambiguity?
Given the following declarations, explain why `printInt('a')` gives a "deleted function" error whereas `printInt(5.0)` gives an "ambiguous call" error:
```cpp
void printInt(int x);
void printInt(char) = delete;
void printInt(bool) = delete;
```

<details>
<summary><b>Solution & Explanation</b></summary>

- `printInt('a')` finds an **exact match** (Step 1) with `printInt(char)`. Since that overload is marked `= delete`, the compiler reports that a deleted function was called.
- `printInt(5.0)` (`double`) has no exact match (Step 1) and no promotion (Step 2). In Step 3 (numeric conversions), deleted functions still participate as candidates! Since `double` can convert via numeric conversion to `int`, `char`, or `bool`, all three overloads match in Step 3, producing an **ambiguous call** error.
</details>

---

### Exercise 2: Restrict `setAge` to `int` Only
Write a function `void setAge(int age)` that prints the age, and use a deleted function template so that calling `setAge` with any type other than `int` fails to compile.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void setAge(int age)
{
    std::cout << "Age set to: " << age << '\n';
}

template <typename T>
void setAge(T) = delete;

int main()
{
    setAge(25);       // OK
    // setAge(25.5);  // Error: deleted
    // setAge('2');   // Error: deleted
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 36.4% Complete (4/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 40.0% Complete (140/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.4 — Deleting functions**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **210 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.5 — Default arguments](11_5_default_arguments.md)
