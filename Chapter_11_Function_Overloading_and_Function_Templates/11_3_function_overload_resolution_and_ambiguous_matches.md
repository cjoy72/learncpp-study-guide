# 11.3 — Function overload resolution and ambiguous matches

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.3 — Function overload resolution and ambiguous matches
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **27.3%** (Lesson 3 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **39.7%** (Lesson 139 of 350 | **211** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.2 — Function overload differentiation](11_2_function_overload_differentiation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.4 — Deleting functions](11_4_deleting_functions.md)

---

Source: [LearnCPP 11.3](https://www.learncpp.com/cpp-tutorial/function-overload-resolution-and-ambiguous-matches/)

---

## Key Points

- **Overload Resolution Sequence**: The compiler steps through rules in strict order. At each step, if **exactly one** match is found, resolution succeeds and stops. If **zero** matches are found, it advances to the next step. If **two or more** matches are found in the *same* step, compilation fails with an **ambiguous match** error!
  - **Step 1: Exact Match (and Trivial Conversions)**:
    - Exact parameter types, or trivial conversions: lvalue-to-rvalue, non-`const` to `const`, non-reference to reference (`foo(int)` and `foo(const int&)` are both exact matches $\to$ ambiguous if both exist!).
  - **Step 2: Numeric Promotions**:
    - `bool`/`char`/`short` $\to$ `int`, `float` $\to$ `double`.
  - **Step 3: Numeric Conversions**:
    - Any other standard numeric conversion (e.g., `int` $\to$ `double`, `int` $\to$ `unsigned int`, `long` $\to$ `int`, `char` $\to$ `double`).
  - **Step 4: User-Defined Conversions** (class constructors / conversion operators).
  - **Step 5: Ellipsis (`...`)**.
  - **Step 6: Compile Error (No Matching Function)**.
- **How Ambiguous Matches Happen**:
  - Calling `foo(5L)` (`long`) when only `foo(int)` and `foo(double)` exist: no exact match (Step 1), `long` cannot be promoted (Step 2), and in Step 3 `long` can convert to *both* `int` and `double` equally well $\to$ **ambiguous!**
- **How to Resolve Ambiguous Matches**:
  1. Define an overload with the exact parameter types.
  2. Explicitly cast the argument (`foo(static_cast<int>(5L))`).
  3. Use a literal suffix (`foo(0u)` for `unsigned int`).
- **Multiple Arguments**: A candidate wins only if it matches *at least as well* as all other candidates on every argument, and *strictly better* on at least one argument.

---

## Code Examples

### Example 1: Promotion Beats Conversion, and Resolving Ambiguity
```cpp
#include <iostream>

void print(int x)
{
    std::cout << "int: " << x << '\n';
}

void print(double d)
{
    std::cout << "double: " << d << '\n';
}

int main()
{
    print('a');  // Step 2: char -> int is a promotion (beats char -> double conversion!)
    print(4.5f); // Step 2: float -> double is a promotion

    // print(5L); // COMPILE ERROR: Step 3 ambiguous (long -> int vs long -> double)
    print(static_cast<int>(5L)); // Resolved with explicit static_cast

    return 0;
}
```

---

## Exercises

### Exercise 1: Trace the Overload Resolution Step
Given the overloads `void bar(int);` and `void bar(double);`, state which overload is called (and at which Step), or whether the call is **ambiguous**:
1. `bar(10)`
2. `bar(true)`
3. `bar(3.14f)`
4. `bar(10u)`
5. `bar(10LL)`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`bar(int)` (Step 1: Exact match)**.
2. **`bar(int)` (Step 2: Numeric promotion** of `bool` to `int`).
3. **`bar(double)` (Step 2: Numeric promotion** of `float` to `double`).
4. **Ambiguous (Step 3: Numeric conversion)**: `unsigned int` cannot be promoted, and converts to both `int` and `double` in Step 3.
5. **Ambiguous (Step 3: Numeric conversion)**: `long long` cannot be promoted, and converts to both `int` and `double` in Step 3.
</details>

---

### Exercise 2: Multi-Argument Overload Resolution
Which overload is called by `compute('x', 'a')` in the program below, and why?
```cpp
#include <iostream>

void compute(char, int)    { std::cout << "1\n"; }
void compute(char, double) { std::cout << "2\n"; }
void compute(char, float)  { std::cout << "3\n"; }

int main()
{
    compute('x', 'a');
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:** `1` (`compute(char, int)`)

**Explanation:** All three overloads match the first argument (`'x'`) exactly (Step 1). For the second argument (`'a'`), `compute(char, int)` matches via **numeric promotion** (Step 2: `char` $\to$ `int`), whereas the other two require **numeric conversions** (Step 3: `char` $\to$ `double` or `float`). Thus `compute(char, int)` is unambiguously the best match.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 27.3% Complete (3/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 39.7% Complete (139/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.3 — Function overload resolution and ambiguous matches**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **211 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.4 — Deleting functions](11_4_deleting_functions.md)
