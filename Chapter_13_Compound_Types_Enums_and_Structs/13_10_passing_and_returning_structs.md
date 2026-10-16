# 13.10 — Passing and returning structs

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.10 — Passing and returning structs
> - **Chapter Progress:** `[████████████░░░░░░░░]` **58.8%** (Lesson 10 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **50.9%** (Lesson 178 of 350 | **172** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.9 — Default member initialization](13_9_default_member_initialization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.11 — Struct miscellany](13_11_struct_miscellany.md)

---

Source: [LearnCPP 13.10](https://www.learncpp.com/cpp-tutorial/passing-and-returning-structs/)

---

## Key Points

- **Passing Structs**:
  - Structs can be large. Passing by value creates a full copy of every member variable, which can be computationally expensive.
  - **Best Practice**: Pass structs by **const reference** (`const Type&`) if the function only reads them.
  - Pass by non-const reference (`Type&`) only if the function needs to modify the caller's struct.
- **Returning Structs**:
  - Structs are typically returned **by value** from functions (`Type func()`).
  - Return-by-value allows returning newly created local structs safely without dangling references.
  - Modern C++ compilers optimize struct returns using **Copy Elision (RVO/NRVO)**, eliminating copy overhead.

---

## Code Examples

### Example 1: Passing by Const Ref and Returning by Value
```cpp
#include <iostream>

struct Point2d
{
    double x{ 0.0 };
    double y{ 0.0 };
};

// Passed by const reference to avoid expensive copying
void printPoint(const Point2d& p)
{
    std::cout << '(' << p.x << ", " << p.y << ")
";
}

// Returned by value safely
Point2d getZeroPoint()
{
    return Point2d{ 0.0, 0.0 };
}

int main()
{
    Point2d origin{ getZeroPoint() };
    printPoint(origin);

    return 0;
}
```

---

## Exercises

### Exercise 1: Ad Revenue Calculator (Official LearnCPP Quiz)
Write a program that takes 3 pieces of data:
1. Number of ads watched (`int`).
2. Percentage of users who clicked an ad (`double`).
3. Average earnings per clicked ad (`double`).

Store them in a struct `Advertising`. Pass the struct to a function `printAdvertising(const Advertising& ad)` that calculates and prints total earnings (`adsWatched * (clickRate / 100.0) * earningsPerClick`).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct Advertising
{
    int adsWatched{};
    double clickRate{};
    double earningsPerClick{};
};

void printAdvertising(const Advertising& ad)
{
    std::cout << "Ads watched: " << ad.adsWatched << '
';
    std::cout << "Click rate: " << ad.clickRate << "%
";
    std::cout << "Avg earnings per click: $" << ad.earningsPerClick << '
';

    double total{ ad.adsWatched * (ad.clickRate / 100.0) * ad.earningsPerClick };
    std::cout << "Total earnings: $" << total << '
';
}

int main()
{
    Advertising ad{ 1000, 2.5, 0.50 };
    printAdvertising(ad);
    return 0;
}
```
</details>

---

### Exercise 2: Why Return by Value Instead of Reference?
Why should a function that generates a new local struct return it by value rather than by reference?

<details>
<summary><b>Solution & Explanation</b></summary>

Local variables inside a function are destroyed when the function exits. Returning a reference to a local variable returns a dangling reference to destroyed memory, which leads to immediate undefined behavior when accessed.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 58.8% Complete (10/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 50.9% Complete (178/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.10 — Passing and returning structs**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **172 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.11 — Struct miscellany](13_11_struct_miscellany.md)
