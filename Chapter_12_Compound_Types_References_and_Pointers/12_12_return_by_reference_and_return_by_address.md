# 12.12 — Return by reference and return by address

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.12 — Return by reference and return by address
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 12 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **46.9%** (Lesson 164 of 350 | **186** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.11 — Pass by address (part 2)](12_11_pass_by_address_part_2.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.13 — In and out parameters](12_13_in_and_out_parameters.md)

---

## Key Points
- **Return by reference** (`T&` or `const T&`) returns a reference bound to the returned object, avoiding making an expensive copy.
- **Crucial caveat**: The object returned by reference **must outlive the function returning the reference**! Never return a non-static local variable or temporary by reference, or the caller will receive a **dangling reference** (undefined behavior).
- **Lifetime extension does NOT work across function boundaries**: Returning a temporary (or a `const` reference bound to a temporary) by reference leaves the returned reference dangling before the caller can extend its lifetime.
- **Avoid returning non-const `static` local variables by reference**: Multiple calls bind to the exact same `static` object, so subsequent calls overwrite the value seen by earlier references.
- **Initializing a normal variable with a returned reference makes a copy**: `int id{ getNextId() };` copies the referenced value.
- **Returning reference parameters by reference is safe**: Because the argument exists in the caller's scope, returning a reference parameter back to the caller is safe (even if an rvalue was passed to a `const` reference parameter, provided it is used within the same full expression).
- **Return by address** (`T*` or `const T*`): Works like return by reference, except it can return `nullptr` when there is "no object" to return. Prefer return by reference unless returning `nullptr` is needed.

## Code Examples

### Example 1: Returning Reference Parameters by `const` and Non-`const` Reference
```cpp
#include <iostream>
#include <string>

// Safe: a and b exist in the caller's scope
const std::string& firstAlphabetical(const std::string& a, const std::string& b)
{
    return (a < b) ? a : b;
}

// Returning non-const reference allows the caller to modify the returned object
int& max(int& x, int& y)
{
    return (x > y) ? x : y;
}

int main()
{
    std::string s1{ "Apple" };
    std::string s2{ "Banana" };
    std::cout << firstAlphabetical(s1, s2) << '\n'; // prints Apple

    int a{ 5 }, b{ 6 };
    max(a, b) = 7; // resolves to b = 7
    std::cout << a << ' ' << b << '\n'; // prints 5 7

    return 0;
}
```

## Exercises

### Exercise 1: Spot the Dangling Reference & Static Trap
What is wrong with `funcA()` and `funcB()` in the code below?
```cpp
const int& funcA(int x)
{
    int result{ x * 2 };
    return result;
}

const int& funcB()
{
    static int s_id{ 0 };
    ++s_id;
    return s_id;
}
```

<details><summary><b>Solution & Explanation</b></summary>

- **`funcA()`**: Returns a reference to non-static local variable `result`, which is destroyed when `funcA()` returns, leaving the caller with a **dangling reference** (undefined behavior).
- **`funcB()`**: Returns a reference to a non-const `static` local variable. If the caller binds two references `const int& id1{ funcB() }; const int& id2{ funcB() };`, both `id1` and `id2` alias the same `s_id` variable and will both evaluate to `2`!
</details>

### Exercise 2: Modify Through Returned Reference
What does the following program print?
```cpp
#include <iostream>

int& select(bool first, int& a, int& b)
{
    return first ? a : b;
}

int main()
{
    int x{ 10 }, y{ 20 };
    select(true, x, y) += 5;
    select(false, x, y) *= 2;
    std::cout << x << ' ' << y << '\n';
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
15 40
```
**Explanation:** `select(true, x, y)` returns a reference to `x`, so `+= 5` changes `x` to `15`. `select(false, x, y)` returns a reference to `y`, so `*= 2` changes `y` to `40`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (12/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 46.9% Complete (164/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.12 — Return by reference and return by address**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **186 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.13 — In and out parameters](12_13_in_and_out_parameters.md)
