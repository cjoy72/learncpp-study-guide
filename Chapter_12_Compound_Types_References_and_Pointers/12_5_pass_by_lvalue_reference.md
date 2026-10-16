# 12.5 — Pass by lvalue reference

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.5 — Pass by lvalue reference
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **31.2%** (Lesson 5 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **44.9%** (Lesson 157 of 350 | **193** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.4 — Lvalue references to const](12_4_lvalue_references_to_const.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.6 — Pass by const lvalue reference](12_6_pass_by_const_lvalue_reference.md)

---

## Key Points
- **Pass by value** copies the argument into the function parameter. While fine for fundamental types, copying class types (like `std::string`) is often expensive.
- **Pass by reference** declares the function parameter as a reference (e.g., `std::string&` or `int&`). The parameter binds directly to the argument without making a copy.
- **Modifying arguments**: Passing by non-const lvalue reference allows the function to directly modify the caller's argument.
- **Limitation**: A non-const lvalue reference parameter can **only** accept modifiable lvalue arguments (it cannot accept `const` variables or rvalue literals).

## Code Examples

### Example 1: Avoiding Copies and Modifying Arguments via Pass by Reference
```cpp
#include <iostream>
#include <string>

void addOne(int& y) // y binds to the caller's variable
{
    ++y; // modifies the caller's variable directly
}

void printString(std::string& s) // avoids expensive copy of std::string
{
    std::cout << s << '\n';
}

int main()
{
    int x{ 5 };
    addOne(x);
    std::cout << "x = " << x << '\n'; // prints x = 6

    std::string msg{ "Hello, world!" };
    printString(msg); // no copy made

    return 0;
}
```

## Exercises

### Exercise 1: Pass by Value vs. Pass by Reference Output
What does the following program output?
```cpp
#include <iostream>

void modify(int a, int& b)
{
    a *= 2;
    b *= 2;
}

int main()
{
    int x{ 3 };
    int y{ 4 };
    modify(x, y);
    std::cout << x << ' ' << y << '\n';
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
3 8
```
**Explanation:** `a` is passed by value, so `a *= 2` only modifies the local copy of `x`. `b` is passed by reference, so `b *= 2` directly modifies `y` in `main()`.
</details>

### Exercise 2: Write a `triple` Function
Write a void function named `triple` that takes an `int` by reference and triples its value in-place. Why does `triple(5)` fail to compile?

<details><summary><b>Solution & Explanation</b></summary>

```cpp
void triple(int& n)
{
    n *= 3;
}
```
`triple(5)` fails to compile because `n` is a non-const lvalue reference (`int&`), which can only bind to a modifiable lvalue, whereas `5` is an rvalue literal.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 31.2% Complete (5/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 44.9% Complete (157/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.5 — Pass by lvalue reference**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **193 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.6 — Pass by const lvalue reference](12_6_pass_by_const_lvalue_reference.md)
