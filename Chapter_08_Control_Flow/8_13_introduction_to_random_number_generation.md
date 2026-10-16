# 8.13 — Introduction to random number generation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.13 — Introduction to random number generation
> - **Chapter Progress:** `[████████████████░░░░]` **81.2%** (Lesson 13 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **33.1%** (Lesson 116 of 350 | **234** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.12 — Halts (exiting your program early)](8_12_halts_exiting_your_program_early.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [8.14 — Generating random numbers using Mersenne Twister](8_14_generating_random_numbers_using_mersenne_twister.md)

---

Source: [LearnCPP 8.13](https://www.learncpp.com/cpp-tutorial/introduction-to-random-number-generation/)

---

## Key Points

- **Algorithms & State**:
  - **Algorithm**: A finite sequence of instructions to solve a problem or produce a result.
  - **Stateful vs. Stateless**: A **stateful** algorithm retains information (**state**) across calls (e.g., via static/member variables); a **stateless** algorithm retains none.
  - **Deterministic**: Given the same starting input, the algorithm always produces the exact same output sequence.
- **Pseudo-Random Number Generator (PRNG)**: A deterministic, stateful algorithm that generates a sequence of numbers whose properties simulate randomness.
- **Seeding a PRNG**:
  - **Random Seed (Seed)**: The initial value(s) used to set the initial state of a PRNG. Same seed $\rightarrow$ exact same sequence of numbers!
  - **Underseeded**: When a PRNG is initialized with fewer bits of quality seed data than its internal state size, compromising the randomness quality (e.g., certain first outputs become impossible, or consecutive runs correlate).
- **5 Properties of a Good PRNG**:
  1. **Distribution uniformity** (every number generated with equal probability).
  2. **Unpredictability** (hard to predict the next number).
  3. **Good dimensional distribution** (low/middle/high/even/odd mixed randomly).
  4. **Long period** for all seeds (**period** = how many numbers before the sequence repeats).
  5. **Efficiency** (fast state mixing, reasonable state size).
- **PRNGs in C++ (`<random>`)**:
  - Avoid `rand()`, `minstd_rand`, `ranlux24`/`48`, `knuth_b`, and `default_random_engine`.
  - Use **Mersenne Twister** (`std::mt19937` or `std::mt19937_64`) for general built-in C++ needs (or 3rd-party `Xoshiro`/`Wyrand` for speed/stats, `Chacha` for cryptography).

---

## Code Examples

### Example 1: Simple Stateful Deterministic PRNG (Illustrative Only)
```cpp
#include <iostream>

unsigned int g_state{ 0 };

void seedPRNG(unsigned int seed)
{
    g_state = seed;
}

// Linear Congruential Generator (for illustration only; do not use in production)
unsigned int LCG16()
{
    g_state = 8253729 * g_state + 2396403; // Modify internal state
    return g_state % 32768;                // Generate output from new state
}

int main()
{
    seedPRNG(7);
    for (int count{ 1 }; count <= 5; ++count)
        std::cout << LCG16() << ' ';
    std::cout << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: PRNG Terminology Check
Define the following terms:
1. **PRNG**
2. **Random seed**
3. **Underseeding**
4. **Period**

<details>
<summary><b>Solution & Explanation</b></summary>

1. **PRNG (Pseudo-Random Number Generator)**: A deterministic algorithm that uses internal state to generate a sequence of numbers whose properties simulate true randomness.
2. **Random seed**: An initial value (or set of values) provided to initialize the starting state of a PRNG.
3. **Underseeding**: Initializing a PRNG with fewer bits of quality seed data than the size of its internal state, reducing the number of possible output sequences and degrading statistical quality.
4. **Period**: The length of the generated sequence before a PRNG's state repeats and begins cycling through the exact same numbers again.
</details>

---

### Exercise 2: Why Same Seed = Same Sequence?
If a player saves a game before opening a chest and gets the exact same loot every time they reload the save, what is happening in the game's PRNG?

<details>
<summary><b>Solution & Explanation</b></summary>

Because a PRNG is completely **deterministic**, saving and reloading the PRNG's internal state (or re-seeding with the same saved seed) guarantees it will produce the exact same next number every time the chest is opened.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.2% Complete (13/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 33.1% Complete (116/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.13 — Introduction to random number generation**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **234 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [8.14 — Generating random numbers using Mersenne Twister](8_14_generating_random_numbers_using_mersenne_twister.md)
