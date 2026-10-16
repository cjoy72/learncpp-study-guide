# 9.x — Chapter 9 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.x — Chapter 9 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 7 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **36.0%** (Lesson 126 of 350 | **224** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.6 — Assert and static_assert](9_6_assert_and_static_assert.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.1 — Implicit type conversion](../Chapter_10_Type_Conversion_Type_Aliases_and_Type_Deduction/10_1_implicit_type_conversion.md)

---

Source: [LearnCPP 9.x](https://www.learncpp.com/cpp-tutorial/chapter-9-summary-and-quiz/)

---

## Chapter Summary

- **Testing Strategy**: Unit testing tests small units in isolation; integration testing tests interactions. Aim for comprehensive branch coverage.
- **Common Semantic Errors**: Off-by-one errors, infinite loops, precision issues, order-of-evaluation surprises.
- **Error Detection & Handling**:
  - Handle locally, return status/`std::optional` to caller, or halt program if corrupted.
- **Robust Input Handling**:
  - Detect failure with `if (!std::cin)`.
  - Restore stream with `std::cin.clear()`.
  - Flush junk characters with `std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n')`.
- **Assertions**:
  - `assert` from `<cassert>` validates runtime preconditions and assumptions in debug builds (disabled by `NDEBUG`).
  - `static_assert` validates compile-time constants and invariants during compilation.

---

## Comprehensive Chapter Quiz

### Question 1: Robust Hi-Lo Game Input (Official LearnCPP Quiz)
Implement a robust Hi-Lo guessing game where user input is validated against invalid characters, out-of-bounds numbers, and extraneous input characters:

```cpp
#include <iostream>
#include <limits>
#include <random>

int getRandomNumber(int min, int max)
{
    static std::mt19937 mt{ std::random_device{}() };
    std::uniform_int_distribution die{ min, max };
    return die(mt);
}

int getGuess(int count, int min, int max)
{
    while (true)
    {
        std::cout << "Guess #" << count << ": ";
        int guess{};
        std::cin >> guess;

        bool success{ std::cin.good() };
        std::cin.clear();
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');

        if (!success || guess < min || guess > max)
        {
            std::cout << "Invalid guess. Please enter an integer between " << min << " and " << max << ".\n";
            continue;
        }

        return guess;
    }
}

bool playAgain()
{
    while (true)
    {
        std::cout << "Would you like to play again (y/n)? ";
        char ch{};
        std::cin >> ch;
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');

        if (ch == 'y' || ch == 'Y')
            return true;
        if (ch == 'n' || ch == 'N')
            return false;
    }
}

void playHiLo(int guesses, int min, int max)
{
    std::cout << "Let's play a game. I'm thinking of a number between " << min << " and " << max 
              << ". You have " << guesses << " tries to guess what it is.\n";
    int target{ getRandomNumber(min, max) };

    for (int count{ 1 }; count <= guesses; ++count)
    {
        int guess{ getGuess(count, min, max) };

        if (guess > target)
            std::cout << "Your guess is too high.\n";
        else if (guess < target)
            std::cout << "Your guess is too low.\n";
        else
        {
            std::cout << "Correct! You win!\n";
            return;
        }
    }

    std::cout << "Sorry, you lose. The correct number was " << target << ".\n";
}

int main()
{
    constexpr int guesses{ 7 };
    constexpr int min{ 1 };
    constexpr int max{ 100 };

    do
    {
        playHiLo(guesses, min, max);
    } while (playAgain());

    std::cout << "Thank you for playing!\n";
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Explanation**:
- `getGuess()` loops until a valid integer is extracted. It checks `std::cin.good()`, resets the stream flags with `std::cin.clear()`, and cleans up all unread or extraneous trailing characters on the line with `std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n')`.
- Bounds checking ensures `guess` falls strictly between `min` and `max`.
- `playAgain()` cleans trailing characters after reading `ch`, ensuring that typing multiple characters like `yes` or `no` doesn't corrupt subsequent game loops.
</details>

---

### Question 2: Static Assert Verification
Write a compile-time check using `static_assert` that ensures the architecture's pointer size is 8 bytes (64-bit systems).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
static_assert(sizeof(void*) == 8, "This program requires a 64-bit architecture!");
```

**Explanation**: `sizeof(void*)` returns the size of a pointer in bytes. On 64-bit platforms, this evaluates to 8. If compiled on a 32-bit platform, compilation fails immediately with the specified error message.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (7/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 36.0% Complete (126/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.x — Chapter 9 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **224 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [10.1 — Implicit type conversion](../Chapter_10_Type_Conversion_Type_Aliases_and_Type_Deduction/10_1_implicit_type_conversion.md)
