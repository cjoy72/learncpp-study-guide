# 12.3 — Lvalue references

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.3 — Lvalue references
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.8%** (Lesson 3 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **44.3%** (Lesson 155 of 350 | **195** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.2 — Value categories (lvalues and rvalues)](12_2_value_categories_lvalues_and_rvalues.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.4 — Lvalue references to const](12_4_lvalue_references_to_const.md)

---

## Key Points
- A **reference** is an alias for an existing object (called the **referent**). Any operation on the reference applies directly to the referent.
- An **lvalue reference** (written with `&`, e.g., `int&`) binds to an existing lvalue.
- **Best practice**: Place the `&` next to the type name (`int& ref`), not the variable name.
- **Reference initialization (binding)**:
  - All references **must be initialized** when defined.
  - Non-const lvalue references can **only bind to modifiable lvalues** of the exact same type (not `const` lvalues, rvalues, or different types requiring conversion).
- **References cannot be reseated**: Once bound, a reference cannot be changed to refer to another object. Assigning to a reference (`ref = y`) assigns `y`'s value to the original referent!
- **Independent lifetimes**: A reference and its referent have independent lifetimes. If the referent is destroyed before the reference, the reference becomes a **dangling reference**, and accessing it causes undefined behavior.
- **References are not objects**: They aren't required to occupy storage, and you cannot create a reference to a reference (`int& ref2{ ref1 }` just binds `ref2` to `ref1`'s referent).

## Code Examples

### Example 1: Binding, Modifying, and Attempting to Reseat a Reference
```cpp
#include <iostream>

int main()
{
    int x{ 5 };
    int y{ 6 };

    int& ref{ x }; // ref is now an alias for x
    std::cout << x << ref << '\n'; // prints 55

    ref = 7; // modifies x to 7
    std::cout << x << ref << '\n'; // prints 77

    ref = y; // DOES NOT reseat ref to y! Assigns y's value (6) to x
    std::cout << x << ref << '\n'; // prints 66

    return 0;
}
```

## Exercises

### Exercise 1: Official LearnCPP Quiz — Question #1
Determine what values the following program prints by yourself (do not compile the program).
```cpp
#include <iostream>

int main()
{
    int x{ 1 };
    int& ref{ x };

    std::cout << x << ref << '\n';

    int y{ 2 };
    ref = y;
    y = 3;

    std::cout << x << ref << '\n';

    x = 4;

    std::cout << x << ref << '\n';

    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
11
22
44
```
**Explanation:** Because `ref` is bound to `x`, `x` and `ref` are synonymous, so they always print the same value. The line `ref = y` assigns the value of `y` (`2`) to `ref` (which is `x`) — it does **not** change `ref` to reference `y`. The subsequent line `y = 3` only changes `y`.
</details>

### Exercise 2: Valid vs. Invalid Reference Initializations
Which of the following lines fail to compile, and why?
```cpp
int a{ 10 };
const int b{ 20 };
double c{ 3.5 };

int& r1;
int& r2{ a };
int& r3{ b };
int& r4{ 5 };
double& r5{ a };
```

<details><summary><b>Solution & Explanation</b></summary>

- `int& r1;` — **Error**: References must be initialized upon definition.
- `int& r2{ a };` — **Valid**: Binds to modifiable `int` lvalue `a`.
- `int& r3{ b };` — **Error**: Non-const lvalue reference cannot bind to non-modifiable (`const`) lvalue `b`.
- `int& r4{ 5 };` — **Error**: Non-const lvalue reference cannot bind to rvalue `5`.
- `double& r5{ a };` — **Error**: Converting `int` to `double` creates a temporary rvalue `double`, and a non-const lvalue reference cannot bind to an rvalue.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.8% Complete (3/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 44.3% Complete (155/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.3 — Lvalue references**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **195 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.4 — Lvalue references to const](12_4_lvalue_references_to_const.md)
