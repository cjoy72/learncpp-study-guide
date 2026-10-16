# 20.7 — Lambda captures

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.7 — Lambda captures
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 7 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **74.0%** (Lesson 259 of 350 | **91** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.6 — Introduction to lambdas (anonymous functions)](20_6_introduction_to_lambdas_anonymous_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.x — Chapter 20 summary and quiz](20_x_chapter_20_summary_and_quiz.md)

---

By default, lambdas can only access outer variables that have **static storage duration** (globals, `static` locals) or are **usable in a constant expression** (`constexpr`, or `const` ints initialized with constant expressions). To access automatic local variables, use the **capture clause** `[]`.

## Key Points

- **Capture by Value (`[x]`)**:
  - Clones `x` into a member variable of the lambda object when the lambda is defined.
  - Treated as **`const` by default** inside the lambda.
  - Add **`mutable`** (`[x]() mutable { ++x; }`) to modify the lambda's internal copy (does *not* modify the outer variable, and persists across calls to the same lambda).
- **Capture by Reference (`[&x]`)**:
  - Binds to the outer variable by reference (non-const unless the outer variable is `const`). Modifying `x` inside the lambda modifies the outer variable directly.
  - **Dangling Warning**: Captured variables must outlive the lambda! Returning a lambda that captures a local variable/parameter by reference causes undefined behavior.
- **Default Captures**:
  - `[=]`: Captures all mentioned outer variables by value.
  - `[&]`: Captures all mentioned outer variables by reference.
  - Can be mixed if the default is first: `[=, &enemies]` or `[&, armor]`.
- **Init-Captures**: `[userArea{ width * height }](int a)` defines a new variable scoped to the lambda, evaluated once at lambda creation.
- **Avoiding Unintended Copies of `mutable` Lambdas**: Passing a `auto` lambda to `std::function` creates a temporary copy. Wrap mutable lambdas with **`std::ref(lambda)`** (from `<functional>`) so callers invoke the original instance.

---

## Code Examples

### Example 1: Value, Mutable, Reference, and `std::ref` Captures

```cpp
#include <functional>
#include <iostream>

void invoke(const std::function<void()>& fn)
{
    fn();
}

int main()
{
    int score{ 100 };

    // Capture by reference: modifies main's `score` directly
    auto addBonus{ [&score](int bonus) { score += bonus; } };
    addBonus(25);
    std::cout << "Score: " << score << '\n'; // 125

    // Mutable capture by value + std::ref to prevent copying state
    int calls{ 0 };
    auto counter{ [calls]() mutable {
        std::cout << "Call #" << ++calls << '\n';
    } };

    invoke(std::ref(counter)); // Call #1
    invoke(std::ref(counter)); // Call #2

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Which of the following variables can be used by the lambda in `main` without explicitly capturing them?
```cpp
int i{};
static int j{};
int getValue() { return 0; }

int main()
{
    int a{};
    constexpr int b{};
    static int c{};
    static constexpr int d{};
    const int e{};
    const int f{ getValue() };
    static const int g{};
    static const int h{ getValue() };

    [](){
        // Which of a, b, c, d, e, f, g, h, i, j can be used here without capturing?
    }();
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

A lambda can access variables without capturing them only if they have **static storage duration** or are **usable in a constant expression**:
- **`a`**: **No** (automatic storage duration, non-constexpr).
- **`b`**: **Yes** (`constexpr`).
- **`c`**: **Yes** (`static` storage duration).
- **`d`**: **Yes** (`static` and `constexpr`).
- **`e`**: **Yes** (`const int` initialized with a constant expression `0` is usable in a constant expression).
- **`f`**: **No** (automatic storage duration, and `getValue()` is not `constexpr`).
- **`g`**: **Yes** (`static` storage duration and constant expression).
- **`h`**: **Yes** (`static` storage duration).
- **`i`**: **Yes** (global variable $\rightarrow$ static storage duration).
- **`j`**: **Yes** (`static` global variable $\rightarrow$ static storage duration).
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2)
What does the following code print?
```cpp
#include <iostream>
#include <string>

int main()
{
    std::string favoriteFruit{ "grapes" };

    auto printFavoriteFruit{
        [=]() {
            std::cout << "I like " << favoriteFruit << '\n';
        }
    };

    favoriteFruit = "bananas with chocolate";

    printFavoriteFruit();
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**: `I like grapes`
`printFavoriteFruit` captured `favoriteFruit` **by value** (`[=]`) when the lambda was defined (when its value was `"grapes"`). Modifying `main`'s `favoriteFruit` afterward does not affect the lambda's cloned copy.
</details>

---

### Exercise 3 (Official LearnCPP Quiz #3: Square Numbers Guessing Game)
Write the square numbers game:
1. Ask the user for a starting integer and how many values to generate.
2. Pick a random multiplier between 2 and 4 (or use `<random>`).
3. Generate `count` square numbers starting at `start * start`, each multiplied by the multiplier.
4. Loop asking the user for a guess:
   - Use `std::find` and `erase` to remove a matching guess. If all numbers are found, the user wins!
   - If the guess is wrong, use `std::min_element` with a lambda capturing `guess` and `std::abs` to print the closest unguessed number and end the game.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <cstddef>
#include <iostream>
#include <random>
#include <vector>

using Numbers = std::vector<int>;

Numbers generateNumbers(int start, int count, int multiplier)
{
    Numbers numbers(static_cast<std::size_t>(count));
    for (int i{ 0 }; i < count; ++i)
    {
        int sq{ (start + i) * (start + i) };
        numbers[static_cast<std::size_t>(i)] = sq * multiplier;
    }
    return numbers;
}

bool findAndRemove(Numbers& numbers, int guess)
{
    auto found{ std::find(numbers.begin(), numbers.end(), guess) };
    if (found == numbers.end())
        return false;

    numbers.erase(found);
    return true;
}

int findClosestNumber(const Numbers& numbers, int guess)
{
    return *std::min_element(numbers.begin(), numbers.end(),
        [=](int a, int b) {
            return std::abs(a - guess) < std::abs(b - guess);
        });
}

int main()
{
    int start{};
    std::cout << "Start where? ";
    std::cin >> start;

    int count{};
    std::cout << "How many? ";
    std::cin >> count;

    std::mt19937 mt{ std::random_device{}() };
    int multiplier{ std::uniform_int_distribution{ 2, 4 }(mt) };

    std::cout << "I generated " << count
              << " square numbers. Do you know what each number is after multiplying it by "
              << multiplier << "?\n";

    Numbers numbers{ generateNumbers(start, count, multiplier) };

    while (true)
    {
        std::cout << "> ";
        int guess{};
        std::cin >> guess;

        if (!findAndRemove(numbers, guess))
        {
            int closest{ findClosestNumber(numbers, guess) };
            std::cout << guess << " is wrong! Try " << closest << " next time.\n";
            break;
        }

        if (numbers.empty())
        {
            std::cout << "Nice! You found all numbers, good job!\n";
            break;
        }
        std::cout << "Nice! " << numbers.size() << " number(s) left.\n";
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (7/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 74.0% Complete (259/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.7 — Lambda captures**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **91 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.x — Chapter 20 summary and quiz](20_x_chapter_20_summary_and_quiz.md)
