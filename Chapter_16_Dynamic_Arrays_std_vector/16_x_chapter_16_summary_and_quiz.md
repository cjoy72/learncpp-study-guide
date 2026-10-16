# 16.x — Chapter 16 Summary and Comprehensive Quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.x — Chapter 16 Summary and Comprehensive Quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 13 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **64.9%** (Lesson 227 of 350 | **123** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.12 — std::vector\<bool\>](16_12_std_vector_bool.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.1 — Introduction to std::array](../Chapter_17_Fixed_Size_Arrays_std_array_and_C_Style_Arrays/17_1_introduction_to_std_array.md)

---

Source: [LearnCPP 16.x](https://www.learncpp.com/cpp-tutorial/chapter-16-summary-and-quiz/)

---

## Chapter 16 Quick Reference Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **Containers & Arrays** | **Container**: stores unnamed homogeneous elements. **Array**: contiguous memory, O(1) random access (`std::vector`, `std::array`, C-style arrays). |
| **`std::vector` Init** | `std::vector v{ 1, 2, 3 };` (list constructor + CTAD). `std::vector<int> v(5);` (5 value-initialized `0`s — must use `()`!). Cannot be `constexpr`. |
| **Length & `size_type`** | `size_type` aliases unsigned `std::size_t`. Length via `v.size()`, `std::size(v)` (unsigned), or C++20 `std::ssize(v)` (signed `std::ptrdiff_t`). |
| **`operator[]` vs. `at()`** | `v[i]` does no bounds checking (UB if out of bounds). `v.at(i)` does runtime bounds checking (throws `std::out_of_range`). `v.data()[i]` accepts signed indices. |
| **Passing & Returning** | **Pass by `const` reference** (`const std::vector<T>&`). **Return by value** (`std::vector` uses fast **move semantics** / copy elision!). |
| **Loops & Traversal** | Prefer **range-based `for` loops** (`for (const auto& e : v)`). Use `auto&` to modify elements, `const auto&` to view, `auto` to copy. |
| **Enumerator Indexing** | Unscoped `enum` inside a `namespace` documents indices (`scores[Students::stan]`). Add a `max_...` count enumerator and `assert(std::size(v) == max_...)`. |
| **Length vs. Capacity** | **Length (`size()`)**: active elements (determines valid indices!). **Capacity (`capacity()`)**: allocated storage. `shrink_to_fit()` requests capacity reduction. |
| **Stack Operations** | `push_back()`, `emplace_back()` (prefer for new temporaries/explicit constructors), `pop_back()`, `back()`. Use `reserve(N)` (not `resize(N)`) before pushing! |
| **`std::vector<bool>`** | Avoid `std::vector<bool>` (bit-packed pseudo-container, no `bool&`). Prefer `std::bitset`, `std::vector<char>`, or `boost::dynamic_bitset`. |

---

## Official LearnCPP Chapter 16 Quiz

### Quiz Question 1: `std::vector` Definitions with CTAD
Write definitions for the following using CTAD where possible:
1. A `std::vector` initialized with the first 6 even numbers (`2, 4, 6, 8, 10, 12`).
2. A constant `std::vector` initialized with the values `1.2`, `3.4`, `5.6`, and `7.8`.
3. A constant `std::vector` of `std::string_view` initialized with the names `"Alex"`, `"Brad"`, `"Charles"`, and `"Dave"`.
4. A `std::vector` with the single element value `12`.
5. A `std::vector` with 12 `int` elements, initialized to the default values.

<details>
<summary><b>Solution & Explanation (Question 1)</b></summary>

```cpp
#include <string_view>
#include <vector>

int main()
{
    // a) First 6 even numbers
    std::vector evens{ 2, 4, 6, 8, 10, 12 };

    // b) Constant vector of doubles (std::vector cannot be constexpr)
    const std::vector d{ 1.2, 3.4, 5.6, 7.8 };

    // c) Constant vector of std::string_view using sv literal suffix for CTAD
    using namespace std::literals::string_view_literals;
    const std::vector names{ "Alex"sv, "Brad"sv, "Charles"sv, "Dave"sv };

    // d) Single element with value 12 (use list initialization {})
    std::vector v1{ 12 };

    // e) 12 value-initialized int elements (must use direct initialization () and explicit <int>)
    std::vector<int> v2(12);

    return 0;
}
```
</details>

---

### Quiz Question 2: Player Item Inventory with Enumerators
You are writing a game where the player can hold 3 types of items: health potions, torches, and arrows.
- **Step 1**: Define an unscoped `enum` in a `namespace Items` to identify the item types (plus `max_items`). Define a `std::vector` starting with `1` health potion, `5` torches, and `10` arrows. Assert the array length matches `Items::max_items`.
- **Step 2**: Print each inventory item's count and properly pluralized name using a loop, followed by the total item count:
```text
You have 1 health potion
You have 5 torches
You have 10 arrows
You have 16 total items
```

<details>
<summary><b>Solution & Explanation (Question 2)</b></summary>

```cpp
#include <cassert>
#include <iostream>
#include <string_view>
#include <type_traits>
#include <vector>

namespace Items
{
    enum Type : int
    {
        health_potion,
        torch,
        arrow,
        max_items
    };
}

std::string_view getItemNamePlural(Items::Type type)
{
    switch (type)
    {
        case Items::health_potion: return "health potions";
        case Items::torch:         return "torches";
        case Items::arrow:         return "arrows";
        default:                   return "???";
    }
}

std::string_view getItemNameSingular(Items::Type type)
{
    switch (type)
    {
        case Items::health_potion: return "health potion";
        case Items::torch:         return "torch";
        case Items::arrow:         return "arrow";
        default:                   return "???";
    }
}

template <typename T>
constexpr std::size_t toUZ(T value)
{
    static_assert(std::is_integral<T>() || std::is_enum<T>());
    return static_cast<std::size_t>(value);
}

void printInventoryItem(const std::vector<int>& inventory, Items::Type type)
{
    bool plural{ inventory[toUZ(type)] != 1 };
    std::cout << "You have " << inventory[toUZ(type)] << ' ';
    std::cout << (plural ? getItemNamePlural(type) : getItemNameSingular(type)) << '\n';
}

int countTotalItems(const std::vector<int>& inventory)
{
    int sum{ 0 };
    for (auto e : inventory)
        sum += e;
    return sum;
}

int main()
{
    std::vector inventory{ 1, 5, 10 };
    assert(std::size(inventory) == Items::max_items);

    for (int i{ 0 }; i < Items::max_items; ++i)
    {
        auto item{ static_cast<Items::Type>(i) };
        printInventoryItem(inventory, item);
    }

    std::cout << "You have " << countTotalItems(inventory) << " total items\n";

    return 0;
}
```
</details>

---

### Quiz Question 3 & 4: Min/Max Indices with `std::pair` and User Input Loop
1. (**Question 3**): Write a function template `findMinMaxIndices()` that takes a `std::vector` and returns a `std::pair<std::size_t, std::size_t>` containing the indices of the min and max elements. Test on `std::vector v1{ 3, 8, 2, 5, 7, 8, 3 };` and `std::vector v2{ 5.5, 2.7, 3.3, 7.6, 1.2, 8.8, 6.6 };`.
2. (**Question 4**): Modify the program so the user can enter as many integers as they like until entering `-1`, then print the vector and its min/max indices and values (handle empty input if `-1` is entered first).

<details>
<summary><b>Solution & Explanation (Questions 3 & 4)</b></summary>

```cpp
#include <iostream>
#include <limits>
#include <utility> // for std::pair
#include <vector>

template <typename T>
std::pair<std::size_t, std::size_t> findMinMaxIndices(const std::vector<T>& v)
{
    std::size_t minIndex{ 0 };
    std::size_t maxIndex{ 0 };

    for (std::size_t index{ 1 }; index < v.size(); ++index)
    {
        if (v[index] < v[minIndex])
            minIndex = index;
        if (v[index] > v[maxIndex])
            maxIndex = index;
    }

    return { minIndex, maxIndex };
}

template <typename T>
void printArray(const std::vector<T>& v)
{
    bool comma{ false };
    std::cout << "With array ( ";
    for (const auto& e : v)
    {
        if (comma)
            std::cout << ", ";
        std::cout << e;
        comma = true;
    }
    std::cout << " ):\n";
}

int main()
{
    std::vector<int> v1{};
    std::cout << "Enter numbers to add (use -1 to stop): ";

    while (true)
    {
        int input{};
        std::cin >> input;
        if (input == -1)
            break;

        if (!std::cin)
        {
            std::cin.clear();
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
            continue;
        }

        v1.push_back(input);
    }

    if (v1.empty())
    {
        std::cout << "The array has no elements\n";
    }
    else
    {
        printArray(v1);
        auto m1{ findMinMaxIndices(v1) };
        std::cout << "The min element has index " << m1.first << " and value " << v1[m1.first] << '\n';
        std::cout << "The max element has index " << m1.second << " and value " << v1[m1.second] << '\n';
    }

    return 0;
}
```
</details>

---

### Quiz Question 5: C++man (Hangman Game)
Implement the game **C++man**:
- Pick a random word from `WordList::words` (`"mystery"`, `"broccoli"`, `"account"`, `"almost"`, `"spaghetti"`, `"opinion"`, `"beautiful"`, `"distance"`, `"luggage"`).
- Track guessed letters (`a`–`z`) and remaining wrong guesses (start with `6`, displayed as `+` symbols followed by wrong letters in alphabetical order).
- Prompt the player for a valid, unguessed lowercase letter each turn until they guess all letters in the word or run out of wrong guesses.

<details>
<summary><b>Solution & Explanation (Question 5)</b></summary>

```cpp
#include <iostream>
#include <limits>
#include <random>
#include <string_view>
#include <vector>

namespace Settings
{
    constexpr int wrongGuessesAllowed{ 6 };
}

namespace WordList
{
    std::vector<std::string_view> words{
        "mystery", "broccoli", "account", "almost", "spaghetti",
        "opinion", "beautiful", "distance", "luggage"
    };

    std::string_view getRandomWord()
    {
        static std::mt19937 mt{ std::random_device{}() };
        std::uniform_int_distribution<std::size_t> dist{ 0, words.size() - 1 };
        return words[dist(mt)];
    }
}

class Session
{
private:
    std::string_view m_word{ WordList::getRandomWord() };
    int m_wrongGuessesLeft{ Settings::wrongGuessesAllowed };
    std::vector<bool> m_letterGuessed{ std::vector<bool>(26) };

    std::size_t toIndex(char c) const { return static_cast<std::size_t>((c % 32) - 1); }

public:
    std::string_view getWord() const { return m_word; }

    int wrongGuessesLeft() const { return m_wrongGuessesLeft; }
    void removeGuess() { --m_wrongGuessesLeft; }

    bool isLetterGuessed(char c) const { return m_letterGuessed[toIndex(c)]; }
    void setLetterGuessed(char c) { m_letterGuessed[toIndex(c)] = true; }

    bool isLetterInWord(char c) const
    {
        for (auto ch : m_word)
        {
            if (ch == c)
                return true;
        }
        return false;
    }

    bool won() const
    {
        for (auto c : m_word)
        {
            if (!isLetterGuessed(c))
                return false;
        }
        return true;
    }
};

void draw(const Session& s)
{
    std::cout << '\n';
    std::cout << "The word: ";
    for (auto c : s.getWord())
    {
        if (s.isLetterGuessed(c))
            std::cout << c;
        else
            std::cout << '_';
    }

    std::cout << "   Wrong guesses: ";
    for (int i{ 0 }; i < s.wrongGuessesLeft(); ++i)
        std::cout << '+';

    for (char c{ 'a' }; c <= 'z'; ++c)
    {
        if (s.isLetterGuessed(c) && !s.isLetterInWord(c))
            std::cout << c;
    }

    std::cout << '\n';
}

char getGuess(const Session& s)
{
    while (true)
    {
        std::cout << "Enter your next letter: ";
        char c{};
        std::cin >> c;

        if (!std::cin)
        {
            std::cin.clear();
            std::cout << "That wasn't a valid input.  Try again.\n";
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
            continue;
        }

        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');

        if (c < 'a' || c > 'z')
        {
            std::cout << "That wasn't a valid input.  Try again.\n";
            continue;
        }

        if (s.isLetterGuessed(c))
        {
            std::cout << "You already guessed that.  Try again.\n";
            continue;
        }

        return c;
    }
}

void handleGuess(Session& s, char c)
{
    s.setLetterGuessed(c);

    if (s.isLetterInWord(c))
    {
        std::cout << "Yes, '" << c << "' is in the word!\n";
        return;
    }

    std::cout << "No, '" << c << "' is not in the word!\n";
    s.removeGuess();
}

int main()
{
    std::cout << "Welcome to C++man (a variant of Hangman)\n";
    std::cout << "To win: guess the word.  To lose: run out of pluses.\n";

    Session s{};

    while (s.wrongGuessesLeft() && !s.won())
    {
        draw(s);
        char c{ getGuess(s) };
        handleGuess(s, c);
    }

    draw(s);

    if (!s.wrongGuessesLeft())
        std::cout << "You lost!  The word was: " << s.getWord() << '\n';
    else
        std::cout << "You won!\n";

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (13/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 64.9% Complete (227/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.x — Chapter 16 Summary and Comprehensive Quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **123 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [17.1 — Introduction to std::array](../Chapter_17_Fixed_Size_Arrays_std_array_and_C_Style_Arrays/17_1_introduction_to_std_array.md)
