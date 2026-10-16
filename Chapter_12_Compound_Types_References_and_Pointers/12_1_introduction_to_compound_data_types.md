# 12.1 — Introduction to compound data types

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.1 — Introduction to compound data types
> - **Chapter Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.2%** (Lesson 1 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **43.7%** (Lesson 153 of 350 | **197** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [F.x — Chapter F summary and quiz](../Chapter_F_Constexpr_Functions/F_x_chapter_f_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.2 — Value categories (lvalues and rvalues)](12_2_value_categories_lvalues_and_rvalues.md)

---

## Key Points
- **Fundamental data types** (`int`, `double`, `char`, etc.) don't scale well when grouping related data (like fractions) or managing large collections of values.
- **Compound data types** (or **composite data types**) are types defined in terms of other existing data types.
- Every data type in C++ is either a **fundamental type** or a **compound type**.
- C++ compound types include:
  - **Functions** (e.g., `void(int, double)`)
  - **C-style Arrays**
  - **Pointer types** (pointer to object, pointer to function)
  - **Pointer to member types** (pointer to data member, pointer to member function)
  - **Reference types** (lvalue references, rvalue references)
  - **Enumerated types** (unscoped enumerations, scoped enumerations)
  - **Class types** (`struct`, `class`, `union` — including `std::string`)

## Code Examples

### Example 1: Limitations of fundamental types & function compound types
```cpp
#include <iostream>

// Function with compound type: int(int, int)
int multiply(int a, int b)
{
    return a * b;
}

int main()
{
    // Representing two fractions with separate ints is loosely linked
    int num1{ 1 }, den1{ 2 };
    int num2{ 3 }, den2{ 4 };

    std::cout << "Product: " << multiply(num1, num2) << '/'
              << multiply(den1, den2) << '\n';

    return 0;
}
```

## Exercises

### Exercise 1: Identify Compound vs. Fundamental Types
Classify each of the following types as either **fundamental** or **compound**:
1. `double`
2. `std::string`
3. `bool(int)`
4. `char`

<details><summary><b>Solution & Explanation</b></summary>

1. `double` — **Fundamental**
2. `std::string` — **Compound** (it is a class type defined in the standard library)
3. `bool(int)` — **Compound** (a function type taking an `int` and returning a `bool`)
4. `char` — **Fundamental**
</details>

### Exercise 2: Function Type Signature
What is the compound type of the following function?
```cpp
double calculateArea(double width, double height, bool isTriangle);
```

<details><summary><b>Solution & Explanation</b></summary>

The type of the function is `double(double, double, bool)`. It is a compound type composed of fundamental types (`double` and `bool`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█░░░░░░░░░░░░░░░░░░░] 6.2% Complete (1/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 43.7% Complete (153/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.1 — Introduction to compound data types**.
- **Remaining in this chapter:** **15 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **197 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.2 — Value categories (lvalues and rvalues)](12_2_value_categories_lvalues_and_rvalues.md)
