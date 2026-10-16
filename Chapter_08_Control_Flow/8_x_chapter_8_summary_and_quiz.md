# 8.x — Chapter 8 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 8.x — Chapter 8 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 16 of 16 in *Chapter 8: Control Flow*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **34.0%** (Lesson 119 of 350 | **231** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.15 — Global random numbers (Random.h)](8_15_global_random_numbers_random_h.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 8: Control Flow](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.1 — Introduction to testing your code](../Chapter_09_Error_Detection_and_Handling/9_1_introduction_to_testing_your_code.md)

---

Source: [LearnCPP 8.x](https://www.learncpp.com/cpp-tutorial/chapter-8-summary-and-quiz/)

---

## Chapter 8 Summary

- **Execution Path & Branching**: A **straight-line program** takes the same execution path every run. **Control flow statements** cause **branching** to non-sequential instructions.
- **Conditionals (`if`, `if constexpr`, `switch`)**:
  - Always use `{}` blocks around multi-statement branches and nested `if` statements (to prevent **dangling `else`** bugs).
  - Avoid accidental **null statements** (`;`) after `if (condition);` or `while (condition);`.
  - Use **`if constexpr`** when the condition is a compile-time constant expression.
  - Use **`switch`** for testing a single integral/enumerated expression for equality. Prevent **fallthrough** with `break` or `return`, or document intentional fallthrough with `[[fallthrough]];`. Wrap variable initializations inside a `case` in an explicit `{}` block.
- **Jumps (`goto`, `break`, `continue`)**:
  - Avoid `goto` (causes **spaghetti code**), except occasionally to exit deeply nested loops.
  - `break` exits a `switch` or loop; `continue` jumps to the end of the current loop body.
- **Loops (`while`, `do-while`, `for`)**:
  - Prefer **`for` loops** when there is an obvious counter variable; prefer **`while` loops** otherwise.
  - `do-while` loops always execute at least once.
  - Always use **signed integers** for loop counters, and prefer `<` or `<=` over `!=` to avoid infinite loops and **off-by-one errors**.
- **Halts (`std::exit`, `std::abort`)**:
  - `std::exit()` performs normal termination (cleaning up static objects and running `std::atexit()` handlers, but **not** local variables).
  - `std::abort()` performs abnormal termination without cleanup.
- **Random Number Generation (`<random>`)**:
  - A **PRNG** is a deterministic, stateful algorithm initialized with a **seed** (`std::seed_seq` with `std::random_device`).
  - Use `std::mt19937` with `std::uniform_int_distribution` (or `Random.h`) and seed it only once.

---

## Official LearnCPP Chapter 8 Quiz

### Quiz Question #1: Falling Ball Simulation with a Loop
In Lesson 4.x, we wrote a program to simulate a ball falling off of a tower for 5 seconds. Modify the program below so that the ball falls for as many seconds as needed until it reaches the ground. Update the program to use all covered best practices (namespaces, `constexpr`, etc.).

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
    const double gravity { 9.8 };
    const double fallDistance { gravity * (seconds * seconds) / 2.0 };
    const double ballHeight { towerHeight - fallDistance };

    if (ballHeight < 0.0)
        return 0.0;

    return ballHeight;
}

void printBallHeight(double ballHeight, int seconds)
{
    if (ballHeight > 0.0)
        std::cout << "At " << seconds << " seconds, the ball is at height: " << ballHeight << " meters\n";
    else
        std::cout << "At " << seconds << " seconds, the ball is on the ground.\n";
}

void calculateAndPrintBallHeight(double towerHeight, int seconds)
{
    const double ballHeight{ calculateBallHeight(towerHeight, seconds) };
    printBallHeight(ballHeight, seconds);
}

int main()
{
    const double towerHeight{ getTowerHeight() };

    calculateAndPrintBallHeight(towerHeight, 0);
    calculateAndPrintBallHeight(towerHeight, 1);
    calculateAndPrintBallHeight(towerHeight, 2);
    calculateAndPrintBallHeight(towerHeight, 3);
    calculateAndPrintBallHeight(towerHeight, 4);
    calculateAndPrintBallHeight(towerHeight, 5);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

namespace Constants
{
    constexpr double gravity{ 9.8 };
}

double getTowerHeight()
{
    std::cout << "Enter the height of the tower in meters: ";
    double towerHeight{};
    std::cin >> towerHeight;
    return towerHeight;
}

double calculateBallHeight(double towerHeight, int seconds)
{
    const double fallDistance{ Constants::gravity * (seconds * seconds) / 2.0 };
    const double ballHeight{ towerHeight - fallDistance };

    if (ballHeight < 0.0)
        return 0.0;

    return ballHeight;
}

void printBallHeight(double ballHeight, int seconds)
{
    if (ballHeight > 0.0)
        std::cout << "At " << seconds << " seconds, the ball is at height: " << ballHeight << " meters\n";
    else
        std::cout << "At " << seconds << " seconds, the ball is on the ground.\n";
}

double calculateAndPrintBallHeight(double towerHeight, int seconds)
{
    const double ballHeight{ calculateBallHeight(towerHeight, seconds) };
    printBallHeight(ballHeight, seconds);

    return ballHeight;
}

int main()
{
    const double towerHeight{ getTowerHeight() };

    int seconds{ 0 };
    while (calculateAndPrintBallHeight(towerHeight, seconds) > 0.0)
    {
        ++seconds;
    }

    return 0;
}
```
</details>

---

### Quiz Question #2: Prime Number Checker (`isPrime`) + Extra Credit Optimization
A prime number is a natural number greater than 1 that is evenly divisible (with no remainder) only by 1 and itself. Complete the following program by writing the `isPrime()` function using a `for` loop.
**Extra credit:** Optimize the loop by skipping even divisors (after checking `2`) and only checking divisors up to $\sqrt{x}$ using `test * test <= x`.

```cpp
#undef NDEBUG
#include <cassert>
#include <iostream>

bool isPrime(int x)
{
    // write this function using a for loop
    return false;
}

int main()
{
    assert(!isPrime(0));
    assert(!isPrime(1));
    assert(isPrime(2));
    assert(isPrime(3));
    assert(!isPrime(4));
    assert(isPrime(5));
    assert(isPrime(7));
    assert(!isPrime(9));
    assert(isPrime(11));
    assert(isPrime(13));
    assert(!isPrime(15));
    assert(!isPrime(16));
    assert(isPrime(17));
    assert(isPrime(19));
    assert(isPrime(97));
    assert(!isPrime(99));
    assert(isPrime(13417));

    std::cout << "Success!\n";
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Basic Version:**
```cpp
bool isPrime(int x)
{
    if (x <= 1)
        return false;

    for (int test{ 2 }; test < x; ++test)
    {
        if (x % test == 0)
            return false;
    }

    return true;
}
```

**Optimized Extra Credit Version:**
```cpp
#undef NDEBUG
#include <cassert>
#include <iostream>

bool isPrime(int x)
{
    if (x <= 1)     // Negative, 0, or 1 are not prime
        return false;
    if (x == 2)     // 2 is the only even prime
        return true;
    if (x % 2 == 0) // Any other even number is not prime
        return false;

    // Test only odd divisors from 3 up to sqrt(x) (using test * test <= x)
    for (int test{ 3 }; test * test <= x; test += 2)
    {
        if (x % test == 0)
            return false;
    }

    return true;
}

int main()
{
    assert(!isPrime(0));
    assert(!isPrime(1));
    assert(isPrime(2));
    assert(isPrime(3));
    assert(!isPrime(4));
    assert(isPrime(5));
    assert(isPrime(7));
    assert(!isPrime(9));
    assert(isPrime(11));
    assert(isPrime(13));
    assert(!isPrime(15));
    assert(!isPrime(16));
    assert(isPrime(17));
    assert(isPrime(19));
    assert(isPrime(97));
    assert(!isPrime(99));
    assert(isPrime(13417));

    std::cout << "Success!\n";
    return 0;
}
```
</details>

---

### Quiz Question #3: Hi-Lo Game
Implement a game of Hi-Lo:
1. Pick a random integer between `1` and `100` (using `Random.h` from Lesson 8.15).
2. Give the user `7` tries to guess the number, printing whether each wrong guess is too high or too low.
3. Print `"Correct! You win!\n"` if guessed, or `"Sorry, you lose. The correct number was X\n"` after 7 failed tries.
4. At the end of the game, ask `"Would you like to play again (y/n)? "` and loop until the user enters `'y'` or `'n'`.
5. **Extra credit:** Make `guesses`, `min`, and `max` configurable parameters.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include "Random.h"
#include <iostream>

bool playHiLo(int guesses, int min, int max)
{
    std::cout << "Let's play a game. I'm thinking of a number between "
              << min << " and " << max << ". You have " << guesses
              << " tries to guess what it is.\n";
    const int number{ Random::get(min, max) };

    for (int count{ 1 }; count <= guesses; ++count)
    {
        std::cout << "Guess #" << count << ": ";
        int guess{};
        std::cin >> guess;

        if (guess > number)
            std::cout << "Your guess is too high.\n";
        else if (guess < number)
            std::cout << "Your guess is too low.\n";
        else
        {
            std::cout << "Correct! You win!\n";
            return true;
        }
    }

    std::cout << "Sorry, you lose. The correct number was " << number << '\n';
    return false;
}

bool playAgain()
{
    while (true)
    {
        char ch{};
        std::cout << "Would you like to play again (y/n)? ";
        std::cin >> ch;

        switch (ch)
        {
        case 'y': return true;
        case 'n': return false;
        }
    }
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

    std::cout << "Thank you for playing.\n";
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (16/16 Lessons in Chapter 8: Control Flow)
[███████░░░░░░░░░░░░░] 34.0% Complete (119/350 Total Lessons in Course)
```

- **What you just studied:** You completed **8.x — Chapter 8 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 8: Control Flow*.
- **Remaining in entire course:** **231 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [9.1 — Introduction to testing your code](../Chapter_09_Error_Detection_and_Handling/9_1_introduction_to_testing_your_code.md)
