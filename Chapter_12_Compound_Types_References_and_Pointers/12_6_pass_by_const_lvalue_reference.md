# 12.6 — Pass by const lvalue reference

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.6 — Pass by const lvalue reference
> - **Chapter Progress:** `[████████░░░░░░░░░░░░]` **37.5%** (Lesson 6 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **45.1%** (Lesson 158 of 350 | **192** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.5 — Pass by lvalue reference](12_5_pass_by_lvalue_reference.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.7 — Introduction to pointers](12_7_introduction_to_pointers.md)

---

## Key Points
- **Pass by `const` reference** (`const T&`) avoids making a copy of the argument while guaranteeing the function cannot modify the referenced object.
- Unlike non-const references, a `const` reference parameter can accept **modifiable lvalues**, **non-modifiable lvalues**, and **rvalues**.
- **Warning**: Ensure the argument type matches the `const` reference parameter type; otherwise, an implicit conversion will create a temporary copy (which can be expensive for class types).
- **When to use pass by value vs. pass by `const` reference**:
  - **Pass by value**: Fundamental types, enumerated types, views/spans (`std::string_view`, `std::span`), and cheap-to-copy types (`sizeof(T) <= 2 * sizeof(void*)` with no setup costs).
  - **Pass by `const` reference**: Class types that are expensive to copy (e.g., `std::string`, `std::vector`).
- **Prefer `std::string_view` over `const std::string&`**: Pass strings by value using `std::string_view` unless the function needs a null-terminated C-style string or must pass a `std::string` to another function. Passing a C-style string literal or `std::string_view` to `const std::string&` requires an expensive `std::string` conversion!

## Code Examples

### Example 1: Pass by `const` Reference and `std::string_view` vs. `const std::string&`
```cpp
#include <iostream>
#include <string>
#include <string_view>

void printInt(const int& y) // accepts modifiable lvalues, const lvalues, and rvalues
{
    std::cout << y << '\n';
}

// Preferred way to accept read-only string arguments
void printSV(std::string_view sv)
{
    std::cout << sv << '\n';
}

int main()
{
    int x{ 5 };
    const int z{ 10 };
    printInt(x);  // modifiable lvalue
    printInt(z);  // non-modifiable lvalue
    printInt(15); // rvalue literal

    std::string s{ "Hello" };
    printSV(s);        // inexpensive conversion from std::string
    printSV("World");  // inexpensive conversion from C-style string literal

    return 0;
}
```

## Exercises

### Exercise 1: Choosing Parameter Types
For each parameter type below, state whether you should prefer **pass by value** or **pass by `const` reference** for a read-only parameter:
1. `double`
2. `std::string_view`
3. A custom `struct Matrix` containing 16 `double` values
4. `int`

<details><summary><b>Solution & Explanation</b></summary>

1. `double` — **Pass by value** (fundamental type, `sizeof(double) <= 2 * sizeof(void*)`).
2. `std::string_view` — **Pass by value** (cheap-to-copy view type with no setup costs).
3. `struct Matrix` (16 `double`s = 128 bytes) — **Pass by `const` reference** (`const Matrix&`, since `sizeof(Matrix) > 2 * sizeof(void*)`).
4. `int` — **Pass by value** (fundamental type).
</details>

### Exercise 2: Why `std::string_view` Beats `const std::string&`
What happens under the hood when you call `void greet(const std::string& name)` with the argument `"Alice"` vs. calling `void greet(std::string_view name)` with `"Alice"`?

<details><summary><b>Solution & Explanation</b></summary>

- With `const std::string& name`: `"Alice"` is a C-style string literal (`const char[6]`), which does not match `std::string`. The compiler must construct a temporary `std::string` object (an **expensive** copy/allocation) and bind `name` to that temporary.
- With `std::string_view name`: `"Alice"` is cheaply converted into a lightweight `std::string_view` (just a pointer and length, **no copy** of characters).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████░░░░░░░░░░░░] 37.5% Complete (6/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 45.1% Complete (158/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.6 — Pass by const lvalue reference**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **192 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.7 — Introduction to pointers](12_7_introduction_to_pointers.md)
