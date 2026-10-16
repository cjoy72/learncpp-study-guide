# 8.14 — Generating random numbers using Mersenne Twister

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.14 — Generating random numbers using Mersenne Twister
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 14 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **33.4%** (Lesson 117 of 350 | **233** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.13 — Introduction to random number generation](8_13_introduction_to_random_number_generation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.15 — Global random numbers (Random.h)](8_15_global_random_numbers_random_h.md)

---

Source: [LearnCPP 8.14](https://www.learncpp.com/cpp-tutorial/generating-random-numbers-using-mersenne-twister/)

---

## Key Points

- **Mersenne Twister in `<random>`**:
  - `std::mt19937`: Generates 32-bit unsigned integers (`mt()` calls `mt.operator()`).
  - `std::mt19937_64`: Generates 64-bit unsigned integers.
- **Uniform Distribution (`std::uniform_int_distribution`)**: Converts the full-range output of a PRNG into uniformly distributed integers between `min` and `max` (inclusive):
  ```cpp
  std::uniform_int_distribution die6{ 1, 6 };
  int roll{ die6(mt) };
  ```
- **Seeding Methods**:
  1. **System Clock (`<chrono>`)**: `std::chrono::steady_clock::now().time_since_epoch().count()`. Guaranteed monotonic (users cannot roll it back).
  2. **System Random Device (`std::random_device`)**: `std::random_device{}()` asks the OS for entropy. **Best practice** for seeding.
- **Mitigating Mersenne Twister Underseeding with `std::seed_seq`**:
  - `std::mt19937` has a huge 624-integer (19,937-bit) internal state. Seeding it with a single 32-bit integer leaves it severely underseeded (e.g., it can never produce `42` as its first output).
  - Pass **8 random values** from `std::random_device` (or 1 clock tick + 7 `rd()` calls) into `std::seed_seq`, which expands them to initialize all 624 state integers and warms up the PRNG.
- **Critical Best Practice**: **Only seed a PRNG once**, and **do not reseed it** (never recreate/reseed `std::mt19937` inside a function called repeatedly!).
- **Debugging Tip**: Temporarily seed your PRNG with a fixed constant (e.g., `std::mt19937 mt{ 5 };`) to reproduce a bug deterministically across runs.

---

## Code Examples

### Example 1: Rolling a 6-Sided Die with `std::seed_seq` and `std::mt19937`
```cpp
#include <iostream>
#include <random> // for std::mt19937, std::random_device, std::seed_seq, std::uniform_int_distribution

int main()
{
    std::random_device rd{};
    // Feed 8 random integers from std::random_device into std::seed_seq
    std::seed_seq ss{ rd(), rd(), rd(), rd(), rd(), rd(), rd(), rd() };
    std::mt19937 mt{ ss }; // Initialize Mersenne Twister with seed_seq

    // Uniform distribution between 1 and 6 (inclusive)
    std::uniform_int_distribution die6{ 1, 6 };

    for (int count{ 1 }; count <= 20; ++count)
    {
        std::cout << die6(mt) << '\t';
        if (count % 5 == 0)
            std::cout << '\n';
    }

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Reseeding Bug
What is wrong with the following `getCard()` function, and what symptom will it exhibit if called in a tight loop?
```cpp
#include <chrono>
#include <random>

int getCard()
{
    std::mt19937 mt{ static_cast<std::mt19937::result_type>(
        std::chrono::steady_clock::now().time_since_epoch().count()
    ) };
    std::uniform_int_distribution card{ 1, 52 };
    return card(mt);
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

`mt` is recreated and reseeded **every time `getCard()` is called**. This is very slow (initializing 624 state integers every call), degrades statistical randomness (only using the very first output of each seed), and if called multiple times within the same clock tick, will return the **exact same card** repeatedly! Instead, seed `mt` once (e.g., using `Random.h` in Lesson 8.15 or `static`).
</details>

---

### Exercise 2: Simulated 20-Sided Die (D20)
Write a program that seeds a `std::mt19937` using `std::seed_seq` (with 1 `steady_clock` tick and 7 `std::random_device` calls) and simulates rolling a 20-sided die (`1` to `20`) 10 times.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <chrono>
#include <iostream>
#include <random>

int main()
{
    std::random_device rd{};
    std::seed_seq ss{
        static_cast<std::seed_seq::result_type>(
            std::chrono::steady_clock::now().time_since_epoch().count()
        ),
        rd(), rd(), rd(), rd(), rd(), rd(), rd()
    };
    std::mt19937 mt{ ss };

    std::uniform_int_distribution d20{ 1, 20 };

    for (int i{ 1 }; i <= 10; ++i)
        std::cout << "Roll #" << i << ": " << d20(mt) << '\n';

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (14/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 33.4% Complete (117/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.14 — Generating random numbers using Mersenne Twister**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **233 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.15 — Global random numbers (Random.h)](8_15_global_random_numbers_random_h.md)
