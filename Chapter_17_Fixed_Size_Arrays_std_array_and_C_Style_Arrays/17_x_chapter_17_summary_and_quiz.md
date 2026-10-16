# 17.x — Chapter 17 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.x — Chapter 17 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 14 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **68.9%** (Lesson 241 of 350 | **109** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.13 — Multidimensional std::array](17_13_multidimensional_std_array.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [18.1 — Sorting an array using selection sort](../Chapter_18_Iterators_and_Algorithms/18_1_sorting_an_array_using_selection_sort.md)

---

Source: [LearnCPP 17.x](https://www.learncpp.com/cpp-tutorial/chapter-17-summary-and-quiz/)

---

## Chapter Summary

- **`std::array`**: Modern replacement for C-style arrays. Fixed size, knows its length, does not decay, supports assignment and pass-by-reference.
- **Indexing**: `arr[i]` (unchecked, fastest), `arr.at(i)` (runtime checked), `std::get<i>(arr)` (compile-time checked).
- **C-style Arrays**: Inherited from C; decay into pointers to their first element upon evaluation; lose size information; avoid in modern C++.
- **Pointer Arithmetic**: `*(ptr + i)` is identical to `arr[i]`.
- **C-style Strings**: Null-terminated character arrays (`'\0'`). Vulnerable to buffer overflows; prefer `std::string` and `std::string_view`.

---

## Comprehensive Chapter Quiz

### Question 1: Fixing Common Array Bugs (Official LearnCPP Quiz)
What is wrong with each snippet and how do you fix it?

**Snippet A:**
```cpp
#include <array>
#include <iostream>

int main()
{
    std::array arr{ 0, 1, 2, 3 };

    for (std::size_t count{ 0 }; count <= std::size(arr); ++count)
    {
        std::cout << arr[count] << ' ';
    }
    return 0;
}
```

**Snippet B:**
```cpp
#include <iostream>

void printArray(int array[])
{
    for (int element : array)
        std::cout << element << ' ';
}
```

**Snippet C:**
```cpp
#include <array>
#include <iostream>

int main()
{
    std::size_t length{};
    std::cin >> length;
    std::array<int, length> scores;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet A Bug**: Off-by-one error. The condition `count <= std::size(arr)` accesses index 4, which is past the end of a 4-element array.
  - **Fix**: Change `<=` to `<`: `for (std::size_t count{ 0 }; count < std::size(arr); ++count)`.
- **Snippet B Bug**: Parameter `array[]` decays to a pointer (`int*`). Range-based for loops cannot operate on raw pointers because length is unknown.
  - **Fix**: Use `std::array` or `std::span` (C++20) instead.
- **Snippet C Bug**: `length` is a runtime variable, but `std::array` requires a compile-time constant size.
  - **Fix**: Use `std::vector<int> scores(length);` for dynamic runtime sizing.
</details>

---

### Question 2: Roscoe's Potion Emporium (Official LearnCPP Quiz)
Implement a potion shop program:
- Enum `Potion`: `healing`, `mana`, `speed`, `invisibility`, `max_potions`.
- Fixed costs for each potion: healing=20, mana=30, speed=12, invisibility=50 gold.
- Player starts with 80 gold. Display menu, handle potion purchases, update gold, and handle invalid inputs or quit command.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <array>
#include <iostream>
#include <limits>
#include <string_view>

namespace Potion
{
    enum Type
    {
        healing,
        mana,
        speed,
        invisibility,
        max_potions,
    };

    constexpr std::array<std::string_view, max_potions> names{
        "healing", "mana", "speed", "invisibility"
    };

    constexpr std::array<int, max_potions> costs{
        20, 30, 12, 50
    };
}

void shop()
{
    std::cout << "Welcome to Roscoe's potion emporium!
";
    int gold{ 80 };

    while (true)
    {
        std::cout << "
You have " << gold << " gold.
Here is our selection:
";
        for (std::size_t i{ 0 }; i < Potion::max_potions; ++i)
        {
            std::cout << i << ") " << Potion::names[i] << " costs " << Potion::costs[i] << " gold
";
        }

        std::cout << "Enter potion number to buy, or 'q' to quit: ";
        char choice{};
        std::cin >> choice;

        if (choice == 'q')
            break;

        int potionNum{ choice - '0' };
        if (potionNum < 0 || potionNum >= Potion::max_potions)
        {
            std::cout << "Invalid selection! Try again.
";
            continue;
        }

        if (gold < Potion::costs[potionNum])
        {
            std::cout << "You cannot afford that potion!
";
            continue;
        }

        gold -= Potion::costs[potionNum];
        std::cout << "You purchased a potion of " << Potion::names[potionNum] << ".
";
    }

    std::cout << "Thanks for visiting!
";
}

int main()
{
    shop();
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (14/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[██████████████░░░░░░] 68.9% Complete (241/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.x — Chapter 17 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **109 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [18.1 — Sorting an array using selection sort](../Chapter_18_Iterators_and_Algorithms/18_1_sorting_an_array_using_selection_sort.md)
