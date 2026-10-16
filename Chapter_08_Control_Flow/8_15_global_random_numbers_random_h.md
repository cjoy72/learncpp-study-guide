# 8.15 — Global random numbers (Random.h)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.15 — Global random numbers (Random.h)
> - **Chapter Progress:** `[███████████████████░]` **93.8%** (Lesson 15 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **33.7%** (Lesson 118 of 350 | **232** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.14 — Generating random numbers using Mersenne Twister](8_14_generating_random_numbers_using_mersenne_twister.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.x — Chapter 8 Summary and Comprehensive Quiz](8_x_chapter_8_summary_and_quiz.md)

---

Source: [LearnCPP 8.15](https://www.learncpp.com/cpp-tutorial/global-random-numbers-random-h/)

---

## Key Points

- **Sharing a PRNG Across Functions and Files**:
  - Passing a `std::mt19937` parameter everywhere clutters function signatures.
  - Creating local `static` generators in every function duplicates state and reduces call volume per generator.
  - **Best Exception to the Global Variable Rule**: A single global `std::mt19937` object inside a `Random` namespace (`Random::mt`) shared across the entire program.
- **How `Random.h` Works**:
  - Uses `inline` functions and an `inline` variable (`inline std::mt19937 mt{ generate() };`, C++17) so `Random.h` can be `#include`d in multiple `.cpp` files without violating the One-Definition Rule (ODR).
  - `Random::generate()` seeds `std::seed_seq` with 1 `steady_clock` tick and 7 `std::random_device` values.
  - `Random::get(min, max)` generates a uniform random value in `[min, max]` (inclusive), supporting same-type arguments or an explicit return type via `Random::get<Type>(min, max)`.

---

## Code Examples

### Example 1: Complete `Random.h` Header and Usage
```cpp
#ifndef RANDOM_MT_H
#define RANDOM_MT_H

#include <chrono>
#include <random>

namespace Random
{
    inline std::mt19937 generate()
    {
        std::random_device rd{};

        std::seed_seq ss{
            static_cast<std::seed_seq::result_type>(
                std::chrono::steady_clock::now().time_since_epoch().count()),
            rd(), rd(), rd(), rd(), rd(), rd(), rd()
        };

        return std::mt19937{ ss };
    }

    // Global inline std::mt19937 object (single instance across all files)
    inline std::mt19937 mt{ generate() };

    // Generate a random int between [min, max] (inclusive)
    inline int get(int min, int max)
    {
        return std::uniform_int_distribution{ min, max }(mt);
    }

    // Generate a random value between [min, max] when min and max have the same type T
    template <typename T>
    T get(T min, T max)
    {
        return std::uniform_int_distribution<T>{ min, max }(mt);
    }

    // Generate a random value converted to explicit return type R
    template <typename R, typename S, typename T>
    R get(S min, T max)
    {
        return get<R>(static_cast<R>(min), static_cast<R>(max));
    }
}

#endif
```

```cpp
// main.cpp
#include "Random.h"
#include <cstddef>
#include <iostream>

int main()
{
    std::cout << Random::get(1, 6) << '\n';                 // int in [1, 6]
    std::cout << Random::get(1u, 6u) << '\n';               // unsigned int in [1, 6]
    std::cout << Random::get<std::size_t>(1, 6u) << '\n';   // std::size_t in [1, 6]

    return 0;
}
```

---

## Exercises

### Exercise 1: Why Use `inline` and `generate()` in `Random.h`?
1. Why is `Random::mt` marked `inline` in `Random.h`?
2. Why do we use a helper function `Random::generate()` to initialize `Random::mt` instead of initializing `std::seed_seq` directly outside a function?

<details>
<summary><b>Solution & Explanation</b></summary>

1. Marking `Random::mt` and the helper functions `inline` allows `Random.h` to be `#include`d into multiple `.cpp` files without violating the **One-Definition Rule (ODR)**—the linker deduplicates them into a single global `Random::mt` instance.
2. Initializing `std::mt19937` properly requires defining `std::random_device` and `std::seed_seq` statements (and `std::seed_seq` cannot be copied). Wrapping those statements inside `generate()` lets us initialize `Random::mt` with a single function-call expression (`generate()`).
</details>

---

### Exercise 2: Using `Random::get` with Different Argument Types
Write three calls to `Random::get`:
1. Returning an `int` between `-10` and `10`.
2. Returning a `long` between `100L` and `200L`.
3. Returning an `int` when `min` is `1` (`int`) and `max` is `10u` (`unsigned int`).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
int a{ Random::get(-10, 10) };
long b{ Random::get(100L, 200L) };
int c{ Random::get<int>(1, 10u) };
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 93.8% Complete (15/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 33.7% Complete (118/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.15 — Global random numbers (Random.h)**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **232 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.x — Chapter 8 Summary and Comprehensive Quiz](8_x_chapter_8_summary_and_quiz.md)
