# F.x — Chapter F summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** F.x — Chapter F summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 5 of 5 in *Chapter F: Constexpr Functions*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **43.4%** (Lesson 152 of 350 | **198** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [F.4 — Constexpr functions (part 4)](F_4_constexpr_functions_part_4.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter F: Constexpr Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.1 — Introduction to compound data types](../Chapter_12_Compound_Types_References_and_Pointers/12_1_introduction_to_compound_data_types.md)

---

Source: [LearnCPP F.x](https://www.learncpp.com/cpp-tutorial/chapter-f-summary-and-quiz/)

---

## Chapter Summary

- **Constexpr Functions**: May execute at compile time (if called in a constant expression context with constant arguments) or runtime (with runtime arguments). Implicitly inline.
- **Consteval Functions (C++20)**: Immediate functions that **must** evaluate at compile-time. Non-constant calls generate compilation errors.
- **Capabilities (C++14+)**: Loops, branching, and local variable mutation are fully supported inside constexpr functions.
- **Design Philosophy**: If a function can be made `constexpr` (i.e. does not perform I/O or require runtime-only OS facilities), it should be made `constexpr`.

---

## Comprehensive Chapter Quiz

### Question 1: Const and Constexpr Refactoring (Official LearnCPP Quiz)
Add `const` and/or `constexpr` to the following program wherever appropriate:

```cpp
#include <iostream>

double getTowerHeight()
{
    std::cout << "Enter the height of the tower in meters: ";
    double towerHeight{};
    std::cin >> towerHeight;
    return towerHeight;
}

double calculateBallHeight(double towerHeight, int seconds)
{
    double gravity{ 9.8 };
    double distanceFallen{ (gravity * (seconds * seconds)) / 2.0 };
    double currentHeight{ towerHeight - distanceFallen };
    return currentHeight;
}

void printBallHeight(double ballHeight, int seconds)
{
    if (ballHeight > 0.0)
        std::cout << "At " << seconds << " seconds, the ball is at height: " << ballHeight << " meters\n";
    else
        std::cout << "At " << seconds << " seconds, the ball is on the ground.\n";
}

void printCalculatedBallHeight(double towerHeight, int seconds)
{
    double ballHeight{ calculateBallHeight(towerHeight, seconds) };
    printBallHeight(ballHeight, seconds);
}

int main()
{
    double towerHeight{ getTowerHeight() };

    printCalculatedBallHeight(towerHeight, 0);
    printCalculatedBallHeight(towerHeight, 1);
    printCalculatedBallHeight(towerHeight, 2);
    printCalculatedBallHeight(towerHeight, 3);
    printCalculatedBallHeight(towerHeight, 4);
    printCalculatedBallHeight(towerHeight, 5);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Cannot be constexpr because I/O cannot occur at compile time
double getTowerHeight()
{
    std::cout << "Enter the height of the tower in meters: ";
    double towerHeight{};
    std::cin >> towerHeight;
    return towerHeight;
}

// Can be constexpr! Pure math calculation without I/O
constexpr double calculateBallHeight(double towerHeight, int seconds)
{
    constexpr double gravity{ 9.8 }; // Compile-time constant

    // const because towerHeight and seconds are not constant expressions
    const double distanceFallen{ (gravity * (seconds * seconds)) / 2.0 };
    const double currentHeight{ towerHeight - distanceFallen };

    return currentHeight;
}

// Cannot be constexpr because it prints to std::cout
void printBallHeight(double ballHeight, int seconds)
{
    if (ballHeight > 0.0)
        std::cout << "At " << seconds << " seconds, the ball is at height: " << ballHeight << " meters\n";
    else
        std::cout << "At " << seconds << " seconds, the ball is on the ground.\n";
}

// Cannot be constexpr because it calls printBallHeight()
void printCalculatedBallHeight(double towerHeight, int seconds)
{
    const double ballHeight{ calculateBallHeight(towerHeight, seconds) };
    printBallHeight(ballHeight, seconds);
}

int main()
{
    const double towerHeight{ getTowerHeight() };

    printCalculatedBallHeight(towerHeight, 0);
    printCalculatedBallHeight(towerHeight, 1);
    printCalculatedBallHeight(towerHeight, 2);
    printCalculatedBallHeight(towerHeight, 3);
    printCalculatedBallHeight(towerHeight, 4);
    printCalculatedBallHeight(towerHeight, 5);

    return 0;
}
```

**Explanation**:
- `calculateBallHeight` is made `constexpr` because it performs purely arithmetic operations without any I/O side effects.
- `gravity` is known at compile-time, so it is declared `constexpr double`.
- Variables whose values come from user input (`towerHeight`) or from runtime calls (`ballHeight`, `distanceFallen`) cannot be `constexpr`, but should be `const` if not modified.
- Functions doing I/O cannot be `constexpr`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (5/5 Lessons in Chapter F: Constexpr Functions)
[█████████░░░░░░░░░░░] 43.4% Complete (152/350 Total Lessons in Course)
```

- **What you just studied:** You completed **F.x — Chapter F summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter F: Constexpr Functions*.
- **Remaining in entire course:** **198 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [12.1 — Introduction to compound data types](../Chapter_12_Compound_Types_References_and_Pointers/12_1_introduction_to_compound_data_types.md)
