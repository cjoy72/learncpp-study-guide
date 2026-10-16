# 7.11 — Static local variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.11 — Static local variables
> - **Chapter Progress:** `[███████████████░░░░░]` **73.3%** (Lesson 11 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **28.3%** (Lesson 99 of 350 | **251** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.10 — Sharing global constants across multiple files using inline variables](7_10_sharing_global_constants_across_multiple_files_using_inline_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.12 — Scope, duration, and linkage summary](7_12_scope_duration_and_linkage_summary.md)

---

Source: [LearnCPP 7.11](https://www.learncpp.com/cpp-tutorial/static-local-variables/)

---

## Key Points

- **Dual Meaning of `static`**:
  - When applied to a **global variable or function**: Changes linkage from external to **internal linkage** (limits visibility to that translation unit).
  - When applied to a **local variable**: Changes storage duration from automatic to **static duration** (lifetime lasts for the entire execution of the program).
- **Static Local Variables**:
  - Scope: **Block scope** (only accessible inside the function or block where defined).
  - Duration: **Static duration** (created once before or at the first time execution passes through the declaration; persists until program termination).
  - Initialization: Initialized **only once**! Subsequent calls to the enclosing function skip the initialization.
  - Zero-initialization: Static local variables without an explicit initializer are default-initialized to zero (unlike automatic variables which contain garbage).
- **Use Cases & Drawbacks**:
  - Ideal for unique ID generators, caching/memoization, or simple invocation counters.
  - **Drawbacks**: Hard to reset/test, makes functions stateful and **not thread-safe**, and cannot support multiple independent instances.

---

## Code Examples

### Example 1: Static Local Variable as a Unique ID Generator
```cpp
#include <iostream>

int generateID()
{
    static int s_id{ 0 }; // Initialized only once
    return ++s_id;        // Value is retained across function calls
}

int main()
{
    std::cout << generateID() << '\n'; // 1
    std::cout << generateID() << '\n'; // 2
    std::cout << generateID() << '\n'; // 3

    return 0;
}
```

---

## Exercises

### Exercise 1: What Does `static` Mean on Globals vs. Locals? (Official LearnCPP Quiz)
What effect does using keyword `static` have on a global variable? What effect does it have on a local variable?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Global Variable**: `static` gives it **internal linkage**, meaning it can only be accessed within the single file (`.cpp`) where it is declared and cannot be linked from other files.
- **Local Variable**: `static` gives it **static duration**, meaning it is allocated once at program startup / first execution and retains its value between function calls until the program exits (while keeping block scope).
</details>

---

### Exercise 2: Tracing Static Locals
What does the following program print?
```cpp
#include <iostream>

void incrementAndPrint()
{
    static int s_value{ 1 };
    int value{ 1 };

    ++s_value;
    ++value;

    std::cout << s_value << ' ' << value << '\n';
}

int main()
{
    incrementAndPrint();
    incrementAndPrint();
    incrementAndPrint();
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**:
```text
2 2
3 2
4 2
```

**Explanation**:
- `s_value` has static duration; it increments to 2, 3, and 4 on successive calls.
- `value` has automatic duration; it is re-created with value 1 on every invocation and incremented to 2, then destroyed when the function returns.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 73.3% Complete (11/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 28.3% Complete (99/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.11 — Static local variables**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **251 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.12 — Scope, duration, and linkage summary](7_12_scope_duration_and_linkage_summary.md)
