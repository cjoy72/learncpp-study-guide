# 7.x — Chapter 7 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.x — Chapter 7 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 15 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[██████░░░░░░░░░░░░░░]` **29.4%** (Lesson 103 of 350 | **247** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.14 — Unnamed and inline namespaces](7_14_unnamed_and_inline_namespaces.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.1 — Control flow introduction](../Chapter_08_Control_Flow/8_1_control_flow_introduction.md)

---

Source: [LearnCPP 7.x](https://www.learncpp.com/cpp-tutorial/chapter-7-summary-and-quiz/)

---

## Chapter Summary

- **Compound Statements (Blocks)**: Groups of statements enclosed in `{}`. Variables declared inside have block scope and automatic duration.
- **Namespaces**: Prevent naming collisions. Use the scope resolution operator `::` to access elements.
- **Linkage**:
  - **Internal**: Visible only within the current translation unit (`static` global, `const`/`constexpr` global, unnamed namespace).
  - **External**: Visible across multiple translation units (`extern`, regular functions, `inline` variables).
- **Inline Variables (C++17)**: `inline constexpr` allows defining global constants once in header files without duplicate definition errors.
- **Static Local Variables**: Retain their value across calls; initialized once; possess static duration with block scope.
- **Using Declarations vs. Directives**: Prefer explicit qualification or scoped using-declarations; never write `using namespace std;` in headers or at global scope.

---

## Comprehensive Chapter Quiz

### Question 1: Fixing a Compound Statement Bug (Official LearnCPP Quiz)
Fix the following program so that both statements inside the `if` execute when `num < 0`:
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter a positive number: ";
    int num{};
    std::cin >> num;

    if (num < 0)
        std::cout << "Negative number entered. Making positive.\n";
        num = -num;

    std::cout << "You entered: " << num << '\n';

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    std::cout << "Enter a positive number: ";
    int num{};
    std::cin >> num;

    if (num < 0)
    { // Block {} added so both statements are part of the if branch
        std::cout << "Negative number entered. Making positive.\n";
        num = -num;
    }

    std::cout << "You entered: " << num << '\n';

    return 0;
}
```

**Explanation**: Without `{ ... }`, only the first `std::cout` was conditional; `num = -num;` executed unconditionally every time!
</details>

---

### Question 2: Header-Based Global Constant (Official LearnCPP Quiz)
Write a file named `constants.h` that makes the following program run using C++17 `inline constexpr`. `maxClassSize` should have the value `35`:
```cpp
// main.cpp
#include "constants.h"
#include <iostream>

int main()
{
    std::cout << "How many students are in your class? ";
    int students{};
    std::cin >> students;

    if (students > Constants::maxClassSize)
        std::cout << "There are too many students in this class\n";
    else
        std::cout << "This class isn't too large\n";

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
// constants.h
#ifndef CONSTANTS_H
#define CONSTANTS_H

namespace Constants
{
    inline constexpr int maxClassSize{ 35 };
}

#endif
```

**Explanation**: Defining `maxClassSize` as `inline constexpr` inside namespace `Constants` allows any file including `constants.h` to use it as a compile-time constant while sharing a single entity across the executable.
</details>

---

### Question 3: Running Accumulator with Static Local (Official LearnCPP Quiz)
Write a function `int accumulate(int x)` that returns the running sum of all values passed to it:
```cpp
#include <iostream>

int main()
{
    std::cout << accumulate(4) << '\n'; // prints 4
    std::cout << accumulate(3) << '\n'; // prints 7
    std::cout << accumulate(2) << '\n'; // prints 9
    std::cout << accumulate(1) << '\n'; // prints 10

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int accumulate(int x)
{
    static int sum{ 0 }; // Initialized once at start
    sum += x;
    return sum;
}

int main()
{
    std::cout << accumulate(4) << '\n'; // prints 4
    std::cout << accumulate(3) << '\n'; // prints 7
    std::cout << accumulate(2) << '\n'; // prints 9
    std::cout << accumulate(1) << '\n'; // prints 10

    return 0;
}
```

**Explanation**: The `static` keyword gives `sum` static duration, meaning its value persists across invocations of `accumulate()`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (15/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[██████░░░░░░░░░░░░░░] 29.4% Complete (103/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.x — Chapter 7 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **247 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [8.1 — Control flow introduction](../Chapter_08_Control_Flow/8_1_control_flow_introduction.md)
