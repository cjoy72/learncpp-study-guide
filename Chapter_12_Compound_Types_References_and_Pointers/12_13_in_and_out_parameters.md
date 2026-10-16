# 12.13 — In and out parameters

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.13 — In and out parameters
> - **Chapter Progress:** `[████████████████░░░░]` **81.2%** (Lesson 13 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **47.1%** (Lesson 165 of 350 | **185** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.12 — Return by reference and return by address](12_12_return_by_reference_and_return_by_address.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.14 — Type deduction with pointers, references, and const](12_14_type_deduction_with_pointers_references_and_const.md)

---

## Key Points
- **In parameters**: Used only to receive input from the caller; typically passed by value or by `const` reference.
- **Out parameters**: Non-const reference (or pointer-to-non-const) parameters used solely to return data back to the caller (e.g., when returning multiple values). By convention, named with an `Out` suffix and placed rightmost.
- **Downsides of out parameters**:
  - Unnatural usage syntax: caller must first instantiate modifiable variables and pass them in, preventing single-expression or temporary use.
  - Not obvious at the call site that arguments will be modified when passed by reference.
- **In-out parameters**: Parameters whose initial value is read by the function and then overwritten before returning.
- **Best practice**:
  - Avoid out parameters unless no better option exists.
  - Prefer pass by non-const reference (over pass by address) for non-optional out/in-out parameters, or when returning an object by value is **extremely** expensive in a performance-critical section.

## Code Examples

### Example 1: Using Out Parameters to Return Multiple Values
```cpp
#include <cmath>
#include <iostream>

void getSinCos(double degrees, double& sinOut, double& cosOut)
{
    constexpr double pi{ 3.14159265358979323846 };
    double radians{ degrees * pi / 180.0 };
    sinOut = std::sin(radians);
    cosOut = std::cos(radians);
}

int main()
{
    double sin{ 0.0 };
    double cos{ 0.0 };

    getSinCos(90.0, sin, cos);
    std::cout << "sin(90) = " << sin << ", cos(90) = " << cos << '\n';
    return 0;
}
```

## Exercises

### Exercise 1: Write a `minMax` Function with Out Parameters
Write a function `void getMinMax(int a, int b, int& minOut, int& maxOut)` that takes two integers `a` and `b` as in-parameters and writes the smaller value to `minOut` and the larger value to `maxOut`.

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

void getMinMax(int a, int b, int& minOut, int& maxOut)
{
    if (a < b)
    {
        minOut = a;
        maxOut = b;
    }
    else
    {
        minOut = b;
        maxOut = a;
    }
}

int main()
{
    int min{}, max{};
    getMinMax(15, 7, min, max);
    std::cout << "Min: " << min << ", Max: " << max << '\n';
    return 0;
}
```
</details>

### Exercise 2: When to Use Pass by Non-Const Reference
Name the two primary situations where passing an argument by non-const reference (`T&`) is preferred over passing by `const` reference and returning by value.

<details><summary><b>Solution & Explanation</b></summary>

1. When the parameter is an **in-out parameter** (the function reads and modifies an existing object in-place, avoiding two extra copies).
2. When returning a newly generated object by value is **extremely expensive** to copy (e.g., filling a large array of expensive-to-copy elements in a performance-critical loop).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.2% Complete (13/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 47.1% Complete (165/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.13 — In and out parameters**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **185 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.14 — Type deduction with pointers, references, and const](12_14_type_deduction_with_pointers_references_and_const.md)
