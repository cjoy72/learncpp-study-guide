# 17.6 — std::array and enumerations

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.6 — std::array and enumerations
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **42.9%** (Lesson 6 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **66.6%** (Lesson 233 of 350 | **117** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.5 — Arrays of references via std::reference_wrapper](17_5_arrays_of_references_via_std_reference_wrapper.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.7 — Introduction to C-style arrays](17_7_introduction_to_c_style_arrays.md)

---

Source: [LearnCPP 17.6](https://www.learncpp.com/cpp-tutorial/stdarray-and-enumerations/)

---

## Key Points

- **Enum-Based Array Indexing**:
  - Enumerators can provide meaningful names for array indices (e.g., `arr[Student::bob]`).
- **Counting Enumerators**:
  - Adding a trailing `max_items` enumerator allows specifying the array length automatically:
    - `enum Student { bob, alice, charlie, max_students };`
    - `std::array<int, max_students> grades;`
- **Scoped Enums (`enum class`)**:
  - `enum class` does not implicitly convert to integer, so direct subscripting requires `static_cast<std::size_t>(Student::bob)` or a custom conversion helper.
  - Unscoped enums inside a namespace avoid this cast while still avoiding global namespace pollution.

---

## Code Examples

### Example 1: Unscoped Enum Inside Namespace for Clean Indexing
```cpp
#include <array>
#include <iostream>
#include <string_view>

namespace Animal
{
    enum Type
    {
        chicken,
        dog,
        cat,
        max_animals,
    };
}

struct AnimalData
{
    std::string_view name{};
    int legs{};
};

int main()
{
    // Size determined automatically by max_animals!
    constexpr std::array<AnimalData, Animal::max_animals> animals{
        AnimalData{ "chicken", 2 },
        AnimalData{ "dog", 4 },
        AnimalData{ "cat", 4 },
    };

    std::cout << "A " << animals[Animal::chicken].name << " has " 
              << animals[Animal::chicken].legs << " legs.
";

    return 0;
}
```

---

## Exercises

### Exercise 1: Animal Data Table (Official LearnCPP Quiz)
Define an enum in namespace `Animal` containing `chicken`, `dog`, `cat`, `elephant`, `duck`, `snake`, `max_animals`. Create a struct `Data` for name, legs, sound. Populate a `std::array<Data, Animal::max_animals>` and print an elephant's info.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <array>
#include <iostream>
#include <string_view>

namespace Animal
{
    enum Type
    {
        chicken,
        dog,
        cat,
        elephant,
        duck,
        snake,
        max_animals,
    };
}

struct Data
{
    std::string_view name{};
    int legs{};
    std::string_view sound{};
};

int main()
{
    constexpr std::array<Data, Animal::max_animals> animals{
        Data{ "chicken", 2, "cluck" },
        Data{ "dog", 4, "woof" },
        Data{ "cat", 4, "meow" },
        Data{ "elephant", 4, "pawoo" },
        Data{ "duck", 2, "quack" },
        Data{ "snake", 0, "hisss" },
    };

    std::cout << "An " << animals[Animal::elephant].name 
              << " has " << animals[Animal::elephant].legs 
              << " legs and says " << animals[Animal::elephant].sound << ".
";

    return 0;
}
```
</details>

---

### Exercise 2: Why Unscoped Enum Inside Namespace?
Why is an unscoped `enum` inside a `namespace` often preferred over an `enum class` specifically for array indexing?

<details>
<summary><b>Solution & Explanation</b></summary>

Unscoped enumerations implicitly convert to integers, allowing direct array subscripting (`arr[Animal::dog]`) without repetitive, verbose `static_cast<std::size_t>(Animal::dog)` calls required by `enum class`, while the namespace prevents enumerator name collisions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 42.9% Complete (6/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 66.6% Complete (233/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.6 — std::array and enumerations**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **117 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.7 — Introduction to C-style arrays](17_7_introduction_to_c_style_arrays.md)
