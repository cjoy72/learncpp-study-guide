# 17.4 — std::array of class types, and brace elision

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.4 — std::array of class types, and brace elision
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 4 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **66.0%** (Lesson 231 of 350 | **119** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.3 — Passing and returning std::array](17_3_passing_and_returning_std_array.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.5 — Arrays of references via std::reference_wrapper](17_5_arrays_of_references_via_std_reference_wrapper.md)

---

Source: [LearnCPP 17.4](https://www.learncpp.com/cpp-tutorial/stdarray-of-class-types-and-brace-elision/)

---

## Key Points

- **`std::array` of Structs / Classes**:
  - `std::array` can store elements of any object or struct type: `std::array<House, 3> street;`.
- **Brace Elision**:
  - Internally, `std::array` contains a sub-aggregate C-style array (`T _elements[N]`).
  - Strictly speaking, full aggregate initialization requires double braces: `std::array<int, 3> arr{{ 1, 2, 3 }};`.
  - C++ allows **brace elision**, omitting the inner set of braces for convenience.
- **CTAD with Custom Structs**:
  - When initializing a `std::array` of custom struct objects using CTAD, explicitly provide the struct type in the element initializers:
    - `std::array items{ Item{ "Sword", 15 }, Item{ "Shield", 20 } };`

---

## Code Examples

### Example 1: `std::array` of Structs with CTAD
```cpp
#include <array>
#include <iostream>
#include <string_view>

struct Item
{
    std::string_view name{};
    int gold{};
};

int main()
{
    // CTAD deduces std::array<Item, 3>
    constexpr std::array items{
        Item{ "Sword", 15 },
        Item{ "Shield", 20 },
        Item{ "Potion", 5 },
    };

    for (const auto& item : items)
    {
        std::cout << item.name << " costs " << item.gold << " gold.
";
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Define an Array of Structs (Official LearnCPP Quiz)
Define a struct named `Item` with `std::string_view name` and `int gold`. Define a `std::array` initialized with 4 `Item` objects using CTAD.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <array>
#include <string_view>

struct Item
{
    std::string_view name{};
    int gold{};
};

int main()
{
    constexpr std::array items{
        Item{ "Sword", 15 },
        Item{ "Bow", 25 },
        Item{ "Arrow", 2 },
        Item{ "Armor", 50 },
    };
    return 0;
}
```
</details>

---

### Exercise 2: Why Specify `Item` in CTAD?
Why does `std::array items{ {"Sword", 15}, {"Bow", 25} };` fail to compile with CTAD?

<details>
<summary><b>Solution & Explanation</b></summary>

Braced-init-lists `{"Sword", 15}` have no type of their own; they are typeless until used in a typed context. CTAD needs to inspect the type of the argument expressions to deduce the array element type. Explicitly writing `Item{ "Sword", 15 }` gives the compiler the concrete type needed for deduction.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 28.6% Complete (4/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 66.0% Complete (231/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.4 — std::array of class types, and brace elision**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **119 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.5 — Arrays of references via std::reference_wrapper](17_5_arrays_of_references_via_std_reference_wrapper.md)
