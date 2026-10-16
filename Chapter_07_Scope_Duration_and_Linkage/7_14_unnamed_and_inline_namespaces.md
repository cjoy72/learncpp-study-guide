# 7.14 — Unnamed and inline namespaces

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.14 — Unnamed and inline namespaces
> - **Chapter Progress:** `[███████████████████░]` **93.3%** (Lesson 14 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **29.1%** (Lesson 102 of 350 | **248** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.13 — Using declarations and using directives](7_13_using_declarations_and_using_directives.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.x — Chapter 7 summary and quiz](7_x_chapter_7_summary_and_quiz.md)

---

Source: [LearnCPP 7.14](https://www.learncpp.com/cpp-tutorial/unnamed-and-inline-namespaces/)

---

## Key Points

- **Unnamed (Anonymous) Namespaces**:
  - Syntax: `namespace { ... }`
  - All identifiers inside an unnamed namespace are treated as having **internal linkage** (equivalent to giving every item inside the `static` keyword).
  - Also acts as if an invisible using-directive was applied to the parent namespace, allowing identifiers to be accessed unqualified inside the same translation unit.
  - Useful in `.cpp` files to keep helper functions, classes, and variables private to that translation unit.
- **Inline Namespaces**:
  - Syntax: `inline namespace V2 { ... }`
  - Members of an inline namespace are exposed directly to the enclosing parent namespace as if declared there, while still retaining their qualified name.
  - Primary use case: **API versioning**. New versions can be made `inline` (the default when calling unqualified), while legacy code can still explicitly qualify older versions (`V1::func()`).

---

## Code Examples

### Example 1: Unnamed Namespace in a `.cpp` File
```cpp
// math_helpers.cpp
#include <iostream>

namespace
{
    // These functions and variables have internal linkage!
    void helperInternalFunction()
    {
        std::cout << "Private to this .cpp file only\n";
    }
}

void publicAPI()
{
    helperInternalFunction(); // Accessible unqualified in this file
}
```

### Example 2: Inline Namespaces for API Versioning
```cpp
#include <iostream>

namespace MyLib
{
    namespace V1
    {
        void doSomething() { std::cout << "Version 1\n"; }
    }

    inline namespace V2 // Inline makes V2 the default
    {
        void doSomething() { std::cout << "Version 2 (modern)\n"; }
    }
}

int main()
{
    MyLib::V1::doSomething(); // Calls V1 explicitly
    MyLib::V2::doSomething(); // Calls V2 explicitly
    MyLib::doSomething();     // Calls V2 by default!

    return 0;
}
```

---

## Exercises

### Exercise 1: Anonymous Namespace vs. `static` Functions
What is the advantage of enclosing several helper functions in an unnamed namespace compared to marking each individual function with the `static` keyword?

<details>
<summary><b>Solution & Explanation</b></summary>

An unnamed namespace allows grouping multiple functions, classes, type definitions, and variables together under a single construct, automatically giving all of them internal linkage. In contrast, the `static` keyword must be applied to every individual function and variable, and `static` cannot be applied to user-defined types (such as `struct` or `class`) to give them internal linkage.
</details>

---

### Exercise 2: Inline Namespace Mechanism
If a library developer changes the `inline namespace` from `V1` to `V2`, what happens to existing user code calling `MyLib::doSomething()`?

<details>
<summary><b>Solution & Explanation</b></summary>

Unqualified calls like `MyLib::doSomething()` will automatically resolve to the new `V2` implementation without breaking caller code, while callers that specifically need the old behavior can still explicitly write `MyLib::V1::doSomething()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 93.3% Complete (14/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 29.1% Complete (102/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.14 — Unnamed and inline namespaces**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **248 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.x — Chapter 7 summary and quiz](7_x_chapter_7_summary_and_quiz.md)
