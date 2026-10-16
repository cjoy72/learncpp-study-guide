# 7.4 — Introduction to global variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.4 — Introduction to global variables
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **26.7%** (Lesson 4 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **26.3%** (Lesson 92 of 350 | **258** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.3 — Local variables](7_3_local_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.5 — Variable shadowing (name hiding)](7_5_variable_shadowing_name_hiding.md)

---

> **Source**: [LearnCPP 7.4 — Introduction to global variables](https://www.learncpp.com/cpp-tutorial/introduction-to-global-variables/)

---

## Key Points

- **Global Variables**:
  - Variables declared **outside of a function** (conventionally at the top of a file, below `#include`s).
  - Variables declared inside a **user-defined namespace** are *also* global variables.
- **Scope & Duration of Global Variables**:
  - **Global namespace scope** (or **global scope** / **file scope**): Visible from the point of declaration until the end of the **file** in which they are declared.
  - **Static duration**: Created when the program starts (before `main()` executes) and destroyed when the program ends.
- **Initialization & Constants**:
  - Unlike local variables, variables with static duration are **zero-initialized by default** (`int g_x;` is zero-initialized).
  - `const` and `constexpr` global variables **must be explicitly initialized**.
- **Best Practices**:
  - **Prefer defining global variables inside a namespace** rather than in the global namespace.
  - Consider using a **`g` or `g_` prefix** for global variables (especially in the global namespace) to differentiate them from local variables, prevent naming collisions, and indicate that changes persist across function calls.
  - **Avoid non-constant global variables** altogether!

---

## Code Examples

### Example 1: Global Variables Inside a Namespace vs. Global Namespace

```cpp
#include <iostream>

int g_x{}; // non-constant global variable (zero-initialized by default)

namespace Foo
{
    constexpr int g_y{ 10 }; // constant global variable inside namespace Foo
}

void doSomething()
{
    g_x = 3;
    std::cout << "doSomething: g_x = " << g_x << ", Foo::g_y = " << Foo::g_y << '\n';
}

int main()
{
    doSomething();
    g_x = 5;
    std::cout << "main       : g_x = " << g_x << ", Foo::g_y = " << Foo::g_y << '\n';

    return 0;
}
```
**Output:**
```text
doSomething: g_x = 3, Foo::g_y = 10
main       : g_x = 5, Foo::g_y = 10
```

---

## Exercises

### Exercise 1: Valid vs. Invalid Global Variable Declarations
Which of the following global variable declarations will fail to compile, and what initial value do the valid ones have?
```cpp
int g_a;
int g_b{};
const int g_c;
constexpr int g_d{ 42 };
```

<details><summary><b>Solution & Explanation</b></summary>

- `int g_a;`: **Valid**. Zero-initialized to `0` by default (static duration).
- `int g_b{};`: **Valid**. Value-initialized (zero-initialized) to `0`.
- `const int g_c;`: **Compile error!** `const` (and `constexpr`) global variables must have an explicit initializer.
- `constexpr int g_d{ 42 };`: **Valid**. Initialized to `42`.

</details>

---

### Exercise 2: Why `g_` Prefix Is Not Bad Hungarian Notation
Why does LearnCPP recommend prefixing global variables with `g_` (and static locals with `s_`), even though type-encoding Hungarian notation (like `nAge` for `int`) is discouraged?

<details><summary><b>Solution & Explanation</b></summary>

Encoding a variable's *type* in its name is redundant in modern IDEs, but encoding a variable's **scope or duration** (`g_`, `s_`, `m_`) provides critical context at the point of use:
1. It avoids naming collisions in the global namespace.
2. It prevents accidental variable shadowing by local variables.
3. It warns the reader that modifying `g_var` has persistent side effects beyond the current function.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 26.7% Complete (4/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 26.3% Complete (92/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.4 — Introduction to global variables**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **258 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.5 — Variable shadowing (name hiding)](7_5_variable_shadowing_name_hiding.md)
