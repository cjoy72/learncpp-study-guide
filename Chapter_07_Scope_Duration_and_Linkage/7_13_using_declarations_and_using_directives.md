# 7.13 — Using declarations and using directives

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.13 — Using declarations and using directives
> - **Chapter Progress:** `[█████████████████░░░]` **86.7%** (Lesson 13 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **28.9%** (Lesson 101 of 350 | **249** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.12 — Scope, duration, and linkage summary](7_12_scope_duration_and_linkage_summary.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.14 — Unnamed and inline namespaces](7_14_unnamed_and_inline_namespaces.md)

---

Source: [LearnCPP 7.13](https://www.learncpp.com/cpp-tutorial/using-declarations-and-using-directives/)

---

## Key Points

- **Qualified Names vs. Unqualified Names**:
  - `std::cout`: Qualified name (includes namespace prefix `std::`).
  - `cout`: Unqualified name.
- **Using-Declaration**:
  - Syntax: `using std::cout;`
  - Introduces a single specific identifier into the current scope.
  - Safe and granular.
- **Using-Directive**:
  - Syntax: `using namespace std;`
  - Imports **all** names from the specified namespace into the current scope.
  - Highly error-prone due to name collisions with custom functions (e.g., collision with `std::min`, `std::max`, `std::count`, `std::distance`).
- **Best Practices**:
  - **Never use `using namespace std;`** at global scope or in header files!
  - Prefer explicit prefixing (`std::cout`, `std::cin`).
  - If typing becomes burdensome in a local block, use targeted using-declarations (`using std::cout;`) or local scope using-directives within a small function.

---

## Code Examples

### Example 1: Name Collisions Caused by `using namespace std;`
```cpp
#include <iostream>

// User defines custom function
int count()
{
    return 42;
}

int main()
{
    // BAD PRACTICE:
    // using namespace std;
    // std::cout << count() << '\n'; // ERROR: Call to 'count' is ambiguous (collides with std::count)!

    // GOOD: Explicit qualification avoids collisions
    std::cout << count() << '\n'; // Calls our local count() without issue!
    return 0;
}
```

---

## Exercises

### Exercise 1: Using-Declaration vs. Using-Directive
Distinguish between a using-declaration and a using-directive. Give an example syntax of each.

<details>
<summary><b>Solution & Explanation</b></summary>

- **Using-Declaration**: Imports a single specific name into the current scope.
  - Syntax: `using std::cout;`
- **Using-Directive**: Imports all symbols from a namespace into the current scope.
  - Syntax: `using namespace std;`
</details>

---

### Exercise 2: Why Never in Headers?
Why is writing `using namespace std;` in a header file considered catastrophic practice?

<details>
<summary><b>Solution & Explanation</b></summary>

Headers are pasted via `#include` into every source file that includes them. Placing `using namespace std;` at the global level in a header forcibly pollutes the global namespace of every translation unit that includes that header (directly or transitively), without the consumer's knowledge or consent, causing unpredictable name collisions across the entire codebase.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 86.7% Complete (13/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 28.9% Complete (101/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.13 — Using declarations and using directives**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **249 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.14 — Unnamed and inline namespaces](7_14_unnamed_and_inline_namespaces.md)
