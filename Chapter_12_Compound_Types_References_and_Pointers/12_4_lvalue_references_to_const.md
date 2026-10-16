# 12.4 — Lvalue references to const

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.4 — Lvalue references to const
> - **Chapter Progress:** `[█████░░░░░░░░░░░░░░░]` **25.0%** (Lesson 4 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **44.6%** (Lesson 156 of 350 | **194** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.3 — Lvalue references](12_3_lvalue_references.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.5 — Pass by lvalue reference](12_5_pass_by_lvalue_reference.md)

---

## Key Points
- An **lvalue reference to const** (`const int&`) treats the object it references as `const` (read-only through the reference).
- **What `const` lvalue references can bind to**:
  1. **Non-modifiable (`const`) lvalues** of the same type.
  2. **Modifiable lvalues** of the same type (the underlying variable can still be modified directly via its own identifier, just not via the `const` reference).
  3. **Rvalues** of the same type (a temporary object is created and bound).
  4. **Values of a different convertible type** (a temporary object of the reference's type is created, initialized with the converted value, and bound).
- **Lifetime extension**: When a `const` lvalue reference is **directly** bound to a temporary object, the temporary's lifetime is extended to match the lifetime of the reference.
- **Warning**: If a `const` reference binds to a different type (e.g., `const int&` initialized with a `short`), it binds to a **temporary copy**, so later modifications to the original `short` variable will **not** be reflected in the `const int&`!
- **Best practice**: Favor `const` lvalue references over non-const lvalue references unless you need to modify the object being referenced.
- **`constexpr` references**: Can only bind to objects with static duration (globals or `static` locals). Defining a `constexpr` reference to a `const` object requires both keywords (`constexpr const int&`).

## Code Examples

### Example 1: Binding `const` References to Lvalues, Rvalues, and Different Types
```cpp
#include <iostream>

int main()
{
    const int x{ 5 };
    const int& r1{ x };   // binds to non-modifiable lvalue

    int y{ 10 };
    const int& r2{ y };   // binds to modifiable lvalue
    y = 11;               // y modified directly; r2 now sees 11

    const int& r3{ 42 };  // binds to rvalue; temporary lifetime extended to match r3

    char c{ 'a' };
    const int& r4{ c };   // binds to temporary int (97); modifying c won't change r4!
    c = 'b';

    std::cout << r1 << ' ' << r2 << ' ' << r3 << ' ' << r4 << '\n'; // prints 5 11 42 97
    return 0;
}
```

## Exercises

### Exercise 1: Type Conversion Trap with `const` References
What does the following program print, and why?
```cpp
#include <iostream>

int main()
{
    short count{ 1 };
    const int& ref{ count };
    --count;

    std::cout << count << ' ' << ref << '\n';
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
0 1
```
**Explanation:** Because `count` is a `short` and `ref` is a `const int&`, the compiler implicitly converts `count` to a temporary `int` with value `1` and binds `ref` to that temporary `int` (extending its lifetime). Decrementing `count` modifies `count` (`0`), but `ref` still refers to the separate temporary `int` (`1`).
</details>

### Exercise 2: `constexpr` Reference Binding
Which of the following `constexpr` references will compile?
```cpp
int g_val{ 10 };

int main()
{
    int localVal{ 20 };
    static const int s_val{ 30 };

    constexpr int& ref1{ g_val };
    constexpr int& ref2{ localVal };
    constexpr int& ref3{ s_val };
    constexpr const int& ref4{ s_val };
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

- `ref1`: **Compiles** (`g_val` is a global with static duration).
- `ref2`: **Error** (`localVal` does not have static duration; its memory address isn't a compile-time constant).
- `ref3`: **Error** (`s_val` is `const`, so the reference must also have low-level `const`).
- `ref4`: **Compiles** (`constexpr` applies to the reference, `const` applies to the referenced `int`, and `s_val` has static duration).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████░░░░░░░░░░░░░░░] 25.0% Complete (4/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 44.6% Complete (156/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.4 — Lvalue references to const**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **194 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.5 — Pass by lvalue reference](12_5_pass_by_lvalue_reference.md)
