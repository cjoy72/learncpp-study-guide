# 12.10 — Pass by address

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.10 — Pass by address
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 10 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **46.3%** (Lesson 162 of 350 | **188** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.9 — Pointers and const](12_9_pointers_and_const.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.11 — Pass by address (part 2)](12_11_pass_by_address_part_2.md)

---

## Key Points
- **Pass by address**: The caller passes the **address** of an object (via `&obj` or a pointer variable) into a pointer parameter of the called function.
- **Efficiency**: Like pass by reference, pass by address does **not** copy the pointed-to object — it only copies the pointer (4 or 8 bytes), which is fast.
- **Modifying arguments**: If the parameter is a pointer to non-const (`int*`), the function can modify the caller's object by dereferencing the pointer (`*ptr = 6`).
- **Best practice for `const`**:
  - Prefer **pointer-to-const** parameters (`const T*`) over pointer-to-non-const (`T*`) unless the function needs to modify the pointed-to object.
  - Do **not** make function parameters `const` pointers (`T* const`) unless there is a specific reason, as it clutters the signature and obscures meaningful low-level `const`s.
- **Null checking**: Always check if a pointer parameter is null (using an early return `if (!ptr) return;` or `assert(ptr);`) before dereferencing it!
- **Maxim**: *"Pass by reference when you can, pass by address when you must."* Pass by `const` reference is safer (no null dereference risk) and more flexible (accepts rvalues as well as lvalues).

## Code Examples

### Example 1: Pass by Address with Precondition Null Check
```cpp
#include <cassert>
#include <iostream>
#include <string>

void printByAddress(const std::string* ptr)
{
    assert(ptr); // fail in debug mode if nullptr is passed
    if (!ptr)    // early return in production mode
        return;

    std::cout << *ptr << '\n';
}

void changeValue(int* ptr)
{
    if (!ptr)
        return;
    *ptr = 42;
}

int main()
{
    std::string str{ "Hello, world!" };
    printByAddress(&str);

    int x{ 5 };
    changeValue(&x);
    std::cout << "x = " << x << '\n'; // prints x = 42

    return 0;
}
```

## Exercises

### Exercise 1: Safe Pass-by-Address Function
Write a function `void resetIfValid(int* ptr)` that sets the integer pointed to by `ptr` to `0` if `ptr` is non-null, and does nothing if `ptr` is `nullptr`. Test it in `main()` with both a valid variable and `nullptr`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void resetIfValid(int* ptr)
{
    if (!ptr)
        return;
    *ptr = 0;
}

int main()
{
    int score{ 100 };
    resetIfValid(&score);
    resetIfValid(nullptr); // safely ignored
    std::cout << score << '\n'; // prints 0
    return 0;
}
```
</details>

### Exercise 2: Why Pass by Reference is Preferred Over Pass by Address
Give two concrete advantages of `void print(const int& x)` over `void print(const int* x)`.

<details><summary><b>Solution & Explanation</b></summary>

1. **No null pointer risk**: A reference cannot be null, so `print(const int&)` never has to check for `nullptr` or risk crashing on a null dereference.
2. **Accepts rvalues**: `print(const int&)` can be called with rvalues like `print(5)`, whereas `print(const int*)` requires an lvalue with a memory address (`print(&5)` is a compile error).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (10/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 46.3% Complete (162/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.10 — Pass by address**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **188 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.11 — Pass by address (part 2)](12_11_pass_by_address_part_2.md)
