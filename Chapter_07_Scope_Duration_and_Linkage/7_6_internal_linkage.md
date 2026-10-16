# 7.6 — Internal linkage

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.6 — Internal linkage
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **40.0%** (Lesson 6 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **26.9%** (Lesson 94 of 350 | **256** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.5 — Variable shadowing (name hiding)](7_5_variable_shadowing_name_hiding.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.7 — External linkage and variable forward declarations](7_7_external_linkage_and_variable_forward_declarations.md)

---

> **Source**: [LearnCPP 7.6 — Internal linkage](https://www.learncpp.com/cpp-tutorial/internal-linkage/)

---

## Key Points

- **What is Internal Linkage?**:
  - An identifier’s **linkage** determines whether declarations of that same name in different scopes/files refer to the same entity.
  - An identifier with **internal linkage** can be seen and used within a **single translation unit** (`.cpp` file), but is **not accessible from other translation units**.
  - If two `.cpp` files define identically named identifiers with internal linkage, they are completely independent entities (no One-Definition Rule / ODR violation).
- **Global Variables with Internal Linkage (Internal Variables)**:
  - **Non-const globals** have external linkage by default; make them internal using the **`static`** keyword: `static int g_x{};`.
  - **`const` and `constexpr` globals** have **internal linkage by default** (no `static` keyword needed!). This allows `const`/`constexpr` objects to be placed in headers and `#include`d across multiple `.cpp` files without ODR linker errors.
- **Functions with Internal Linkage**:
  - Functions default to external linkage; use **`static`** to give a function internal linkage: `static int add(int x, int y) { ... }`.
- **`static` vs. Unnamed Namespaces**:
  - In modern C++, **unnamed namespaces** (`namespace { ... }`) are preferred over `static` for giving internal linkage to multiple identifiers (and program-defined types).
- **Best Practice**:
  - Give identifiers internal linkage when you have an explicit reason to disallow access from other files (or put all file-local helpers/variables in an unnamed namespace).

---

## Code Examples

### Example 1: Defining Internal Global Variables and Functions

```cpp
#include <iostream>

static int g_x{};       // non-const global given internal linkage via 'static'
const int g_y{ 1 };     // const global has internal linkage by default
constexpr int g_z{ 2 }; // constexpr global has internal linkage by default

// Internal helper function: only callable within this translation unit
static int helper(int a)
{
    return a + g_x + g_y + g_z;
}

int main()
{
    std::cout << helper(10) << '\n'; // prints 13
    return 0;
}
```
**Output:**
```text
13
```

---

## Exercises

### Exercise 1: Identifying Default Linkage
For each declaration at global scope below, state whether it has **internal** or **external** linkage:
1. `int g_a { 1 };`
2. `static int g_b { 2 };`
3. `const int g_c { 3 };`
4. `constexpr int g_d { 4 };`
5. `void foo() {}`
6. `static void bar() {}`

<details><summary><b>Solution & Explanation</b></summary>

1. `int g_a { 1 };` $\rightarrow$ **External linkage** (non-const globals default to external).
2. `static int g_b { 2 };` $\rightarrow$ **Internal linkage** (`static` makes it internal).
3. `const int g_c { 3 };` $\rightarrow$ **Internal linkage** (`const` globals default to internal).
4. `constexpr int g_d { 4 };` $\rightarrow$ **Internal linkage** (`constexpr` globals default to internal).
5. `void foo() {}` $\rightarrow$ **External linkage** (functions default to external).
6. `static void bar() {}` $\rightarrow$ **Internal linkage** (`static` makes the function internal).

</details>

---

### Exercise 2: Multi-File Linker Behavior with `static`
Suppose `a.cpp` contains `static int calculate() { return 42; }` and `main.cpp` contains a forward declaration `int calculate();` and calls `calculate()`. What happens when you compile and link the project? What if both `a.cpp` and `main.cpp` define `static int g_val{ 10 };`?

<details><summary><b>Solution & Explanation</b></summary>

1. **Calling `calculate()` from `main.cpp` causes a linker error**: Because `calculate()` in `a.cpp` has internal linkage (`static`), it is invisible outside `a.cpp`, so the linker cannot resolve `main.cpp`'s call.
2. **Defining `static int g_val{ 10 };` in both files compiles and links cleanly**: Because both have internal linkage, each translation unit gets its own independent `g_val` with no ODR violation.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 40.0% Complete (6/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 26.9% Complete (94/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.6 — Internal linkage**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **256 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.7 — External linkage and variable forward declarations](7_7_external_linkage_and_variable_forward_declarations.md)
