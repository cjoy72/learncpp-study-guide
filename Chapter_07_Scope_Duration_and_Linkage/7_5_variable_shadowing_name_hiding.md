# 7.5 — Variable shadowing (name hiding)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.5 — Variable shadowing (name hiding)
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 5 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **26.6%** (Lesson 93 of 350 | **257** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.4 — Introduction to global variables](7_4_introduction_to_global_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.6 — Internal linkage](7_6_internal_linkage.md)

---

> **Source**: [LearnCPP 7.5 — Variable shadowing (name hiding)](https://www.learncpp.com/cpp-tutorial/variable-shadowing-name-hiding/)

---

## Key Points

- **What is Variable Shadowing (Name Hiding)?**:
  - Occurs when a variable declared in an inner scope (nested block or local function scope) has the **same name** as a variable in an outer scope (outer block or global scope).
  - The inner variable temporarily **hides (shadows)** the outer variable wherever both are in scope.
- **Local vs. Global Shadowing**:
  - **Shadowed outer local variable**: When inside a nested block, there is **no way** to directly access a shadowed local variable from an outer block.
  - **Shadowed global variable**: Because global variables live in the global namespace, you *can* still access a shadowed global variable using the **scope resolution operator with no prefix (`::value`)**.
- **Best Practice**:
  - **Avoid variable shadowing** (both local and global), as it easily leads to bugs where the wrong variable is modified.
  - Enable compiler warnings (`-Wshadow` on GCC/Clang; enabled by default on MSVC) and use a `g_` prefix for globals.

---

## Code Examples

### Example 1: Local Variable Shadowing Inside a Nested Block

```cpp
#include <iostream>

int main()
{ // outer block
    int apples{ 5 }; // outer block apples

    { // nested block
        std::cout << apples << '\n'; // prints 5 (outer apples still visible here)

        int apples{ 0 }; // defines nested apples; outer apples is now shadowed!
        apples = 10;     // modifies nested apples, NOT outer apples

        std::cout << apples << '\n'; // prints 10 (nested apples)
    } // nested apples destroyed here

    std::cout << apples << '\n'; // prints 5 (outer apples was untouched)

    return 0;
}
```
**Output:**
```text
5
10
5
```

### Example 2: Global Variable Shadowing and `::` Disambiguation

```cpp
#include <iostream>

int value{ 5 }; // global variable

int main()
{
    int value{ 7 }; // shadows global value
    ++value;        // increments local value (7 -> 8)
    --(::value);    // decrements global value (5 -> 4) via ::

    std::cout << "local value : " << value << '\n';
    std::cout << "global value: " << ::value << '\n';

    return 0;
}
```
**Output:**
```text
local value : 8
global value: 4
```

---

## Exercises

### Exercise 1: Shadowing vs. Assignment
What is the difference in output between Program A and Program B?
```cpp
// Program A
int main() {
    int x{ 1 };
    {
        int x{ 2 };
        x = 3;
    }
    std::cout << x << '\n';
}

// Program B
int main() {
    int x{ 1 };
    {
        x = 3;
    }
    std::cout << x << '\n';
}
```

<details><summary><b>Solution & Explanation</b></summary>

- **Program A prints `1`**: `int x{ 2 };` defines a new inner variable that shadows the outer `x`. `x = 3;` modifies the inner `x`, which dies at `}`, leaving outer `x` as `1`.
- **Program B prints `3`**: No inner `x` is defined, so `x = 3;` modifies the outer `x` directly.

</details>

---

### Exercise 2: Accessing Shadowed Variables
Suppose `int count{ 100 };` is a global variable, `int count{ 10 };` is defined at the top of `main()`, and `int count{ 1 };` is defined inside an `if` block in `main()`. Inside that `if` block:
1. How do you access the `if` block's `count`?
2. How do you access the global `count`?
3. How do you access `main()`'s outer local `count`?

<details><summary><b>Solution & Explanation</b></summary>

1. `count` refers to the innermost `if` block's `count` (`1`).
2. `::count` refers to the global `count` (`100`).
3. **Impossible!** C++ provides no syntax to reach a shadowed local variable from an enclosing function block—which is why local shadowing should be avoided.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (5/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 26.6% Complete (93/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.5 — Variable shadowing (name hiding)**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **257 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.6 — Internal linkage](7_6_internal_linkage.md)
