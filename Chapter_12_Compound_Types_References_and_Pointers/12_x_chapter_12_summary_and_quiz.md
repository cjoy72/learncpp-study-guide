# 12.x — Chapter 12 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.x — Chapter 12 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 16 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **48.0%** (Lesson 168 of 350 | **182** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.15 — std::optional](12_15_std_optional.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.1 — Introduction to program-defined (user-defined) types](../Chapter_13_Compound_Types_Enums_and_Structs/13_1_introduction_to_program_defined_user_defined_types.md)

---

## Key Points
- **Value categories**: Every expression has a type and a value category. **Lvalues** evaluate to identifiable objects or functions (modifiable or non-modifiable). **Rvalues** evaluate to temporary values.
- **Lvalue references (`T&` and `const T&`)**:
  - Act as aliases for existing objects, must be initialized, and cannot be reseated.
  - Non-const references (`T&`) bind only to modifiable lvalues.
  - `const` references (`const T&`) bind to modifiable lvalues, non-modifiable lvalues, and rvalues (extending the lifetime of directly bound temporaries).
- **Pointers (`T*`, `const T*`, `T* const`, `const T* const`)**:
  - Hold memory addresses (`&` gets an address; `*` dereferences an address).
  - Always initialize pointers (use `nullptr` if not pointing to a valid object). Dereferencing a null, wild, or dangling pointer is undefined behavior.
- **Passing & Returning**:
  - Pass fundamental/cheap types by value, and expensive class types by `const` reference (`const T&`). Prefer `std::string_view` over `const std::string&`.
  - Prefer pass/return by reference over pass/return by address unless `nullptr` ("no object") is needed. Never return a local variable or temporary by reference or address!
  - Use `std::optional<T>` for optional return values.
- **Type deduction (`auto`)**: Drops references first, then drops top-level `const`. Does not drop pointers or low-level `const`.

## Code Examples

### Example 1: Sorting Two Integers via References
```cpp
#include <algorithm>
#include <iostream>

void sort2(int& lesser, int& greater)
{
    if (lesser > greater)
        std::swap(lesser, greater);
}

int main()
{
    int x{ 7 };
    int y{ 5 };

    sort2(x, y);
    std::cout << x << ' ' << y << '\n'; // prints 5 7
    return 0;
}
```

## Exercises

### Exercise 1: Official LearnCPP Quiz — Question #1
For each of the following expressions on the right side of `operator <<`, indicate whether the expression is an lvalue or rvalue:
- **a)** `std::cout << 5;`
- **b)** `int x { 5 }; std::cout << x;`
- **c)** `int x { 5 }; std::cout << x + 1;`
- **d)** `int foo() { return 5; } std::cout << foo();`
- **e)** `int& max(int &x, int &y) { return x > y ? x : y; } int x { 5 }; int y { 6 }; std::cout << max(x, y);`

<details><summary><b>Solution & Explanation</b></summary>

- **a)** **Rvalue** — Literals (except C-style string literals) are rvalues.
- **b)** **Lvalue** — The expression `x` identifies variable `x`.
- **c)** **Rvalue** — `x + 1` calculates a temporary value.
- **d)** **Rvalue** — The return value of a function returning by value is an rvalue.
- **e)** **Lvalue** — `max()` returns an lvalue reference, which is an lvalue.
</details>

### Exercise 2: Official LearnCPP Quiz — Question #2
What is the output of this program?
```cpp
#include <iostream>

int main()
{
	int x{ 4 };
	int y{ 6 };

	int& ref{ x };
	++ref;
	ref = y;
	++ref;

	std::cout << x << ' ' << y;

	return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
7 6
```
**Explanation:** References cannot be reseated, so `ref = y` does not make `ref` a reference to `y` — it assigns `y`'s value (`6`) to `x`. Thus `x` goes from `4` -> `5` (`++ref`) -> `6` (`ref = y`) -> `7` (`++ref`), while `y` remains `6`.
</details>

### Exercise 3: Official LearnCPP Quiz — Questions #3, #4, and #5
- **Q3:** Name two reasons why we prefer to pass arguments by `const` reference instead of by non-const reference whenever possible.
- **Q4:** What is the difference between a `const` pointer and a pointer-to-`const`?
- **Q5:** Write a function named `sort2` which allows the caller to pass 2 `int` variables as arguments. When the function returns, the first argument should hold the lesser of the two values, and the second argument should hold the greater of the two values.

<details><summary><b>Solution & Explanation</b></summary>

- **Q3:**
  1. A `const` reference parameter guarantees the function won't accidentally modify the argument.
  2. A non-const reference parameter only accepts modifiable lvalues, whereas a `const` reference parameter accepts modifiable lvalues, non-modifiable lvalues, and rvalues.
- **Q4:**
  - A **`const` pointer** (`int* const`) cannot have its address changed (cannot be reseated), though the pointed-to value can be modified.
  - A **pointer-to-`const`** (`const int*`) cannot modify the value of the pointed-to object through the pointer, though the pointer itself can be reseated to point at another object.
- **Q5 (`sort2` implementation):**
```cpp
#include <algorithm>
#include <iostream>

void sort2(int& lesser, int& greater)
{
    if (lesser > greater)
        std::swap(lesser, greater);
}

int main()
{
    int x { 7 };
    int y { 5 };

    std::cout << x << ' ' << y << '\n'; // 7 5

    sort2(x, y);
    std::cout << x << ' ' << y << '\n'; // 5 7

    sort2(x, y);
    std::cout << x << ' ' << y << '\n'; // 5 7

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (16/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[██████████░░░░░░░░░░] 48.0% Complete (168/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.x — Chapter 12 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **182 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [13.1 — Introduction to program-defined (user-defined) types](../Chapter_13_Compound_Types_Enums_and_Structs/13_1_introduction_to_program_defined_user_defined_types.md)
