# 11.1 — Introduction to function overloading

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.1 — Introduction to function overloading
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.1%** (Lesson 1 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **39.1%** (Lesson 137 of 350 | **213** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.x — Chapter 10 summary and quiz](../Chapter_10_Type_Conversion_Type_Aliases_and_Type_Deduction/10_x_chapter_10_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.2 — Function overload differentiation](11_2_function_overload_differentiation.md)

---

Source: [LearnCPP 11.1](https://www.learncpp.com/cpp-tutorial/introduction-to-function-overloading/)

---

## Key Points

- **Function Overloading**: Defining multiple functions with the **same name** in the same scope, as long as their parameter lists differ.
- **Overloaded Function (Overload)**: Each function sharing the same name in the same scope.
- **Overload Resolution**: The compile-time process of matching a function call to the best-matching overloaded function based on the arguments provided.
- **Two Requirements to Compile**:
  1. Each overloaded function must be **differentiated** from the others (Lesson 11.2).
  2. Each call to an overloaded function must **resolve** unambiguously to one overload (Lesson 11.3).
- **Best Practice**: Use function overloading liberally to reduce the number of distinct function names (`add(int, int)` and `add(double, double)` instead of `addInteger` and `addDouble`).

---

## Code Examples

### Example 1: Overloading `add()` for `int` and `double`
```cpp
#include <iostream>

int add(int x, int y)
{
    return x + y;
}

double add(double x, double y)
{
    return x + y;
}

int main()
{
    std::cout << add(1, 2) << '\n';     // calls add(int, int) -> 3
    std::cout << add(1.2, 3.4) << '\n'; // calls add(double, double) -> 4.6

    return 0;
}
```

---

## Exercises

### Exercise 1: Write Overloaded `area()` Functions
Write two overloaded functions named `area`:
1. One that takes a single `double` parameter (`side`) and returns the area of a square (`side * side`).
2. One that takes two `double` parameters (`width`, `height`) and returns the area of a rectangle (`width * height`).
Test both in `main()`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

double area(double side)
{
    return side * side;
}

double area(double width, double height)
{
    return width * height;
}

int main()
{
    std::cout << "Square (5.0): " << area(5.0) << '\n';
    std::cout << "Rectangle (4.0 x 6.0): " << area(4.0, 6.0) << '\n';
    return 0;
}
```
</details>

---

### Exercise 2: Why Overloading Beats Type-Suffixed Names
Refactor the following three functions so they all share the name `printValue`:
```cpp
void printInt(int x);
void printDouble(double d);
void printTwoInts(int x, int y);
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void printValue(int x) { std::cout << x << '\n'; }
void printValue(double d) { std::cout << d << '\n'; }
void printValue(int x, int y) { std::cout << x << ", " << y << '\n'; }

int main()
{
    printValue(10);
    printValue(3.14);
    printValue(1, 2);
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 9.1% Complete (1/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 39.1% Complete (137/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.1 — Introduction to function overloading**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **213 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.2 — Function overload differentiation](11_2_function_overload_differentiation.md)
