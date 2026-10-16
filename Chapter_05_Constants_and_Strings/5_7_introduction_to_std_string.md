# 5.7 — Introduction to std::string

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.7 — Introduction to std::string
> - **Chapter Progress:** `[██████████████░░░░░░]` **70.0%** (Lesson 7 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **20.3%** (Lesson 71 of 350 | **279** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.6 — Constexpr variables](5_6_constexpr_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.8 — Introduction to std::string_view](5_8_introduction_to_std_string_view.md)

---

Source: [LearnCPP 5.7](https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring/)

---

## Key Points

- **`std::string` (`<string>`)**:
  - Safe, flexible class type for working with modifiable text strings (prefer over C-style string variables).
  - Dynamically resizes at runtime (via dynamic memory allocation) to hold strings of any length.
- **String Input with `std::getline()` and `std::ws`**:
  - `std::cin >> str` stops at the **first non-leading whitespace** (so `"John Doe"` only extracts `"John"` and leaves `" Doe"` in the buffer).
  - Use **`std::getline(std::cin >> std::ws, str)`** to read a full line of text including spaces.
  - **`std::ws`** is an input manipulator that tells `std::cin` to ignore any **leading whitespace** (such as a leftover `'\n'` from a previous `std::cin >> choice`). It is **not sticky** — include `std::cin >> std::ws` in every `std::getline()` call!
- **String Length (`length()` and `std::ssize()`)**:
  - `str.length()` is a **member function** (`object.function()`) that returns the number of characters (excluding the implicit null-terminator) as an **unsigned** `std::size_t`.
  - To avoid signed/unsigned mixing warnings, cast to `int`: `static_cast<int>(str.length())`, or in C++20 use `std::ssize(str)` (returns a signed `std::ptrdiff_t`).
- **Performance, Parameters, and Return Values**:
  - Initializing or copying a `std::string` makes an **expensive memory copy**.
  - **Best Practice**: **Do NOT pass `std::string` by value** (use `std::string_view` instead).
  - **Returning `std::string` by value is OK** when returning a local `std::string` variable, a `std::string` temporary, or another function's by-value `std::string` return (thanks to move semantics / copy elision).
- **`std::string` Literals & `constexpr`**:
  - Suffix **`s`** creates a temporary `std::string` literal (`"goo\n"s`) after `using namespace std::string_literals;`.
  - `constexpr std::string` is generally **not supported** for variables (use `constexpr std::string_view` instead).

---

## Code Examples

### Example 1: Reading Full Lines Safely After `std::cin >>` Using `std::ws`
```cpp
#include <iostream>
#include <string>

int main()
{
    std::cout << "Pick 1 or 2: ";
    int choice{};
    std::cin >> choice; // Leaves trailing '\n' in std::cin buffer!

    std::cout << "Now enter your full name: ";
    std::string name{};
    // std::ws consumes the leftover '\n' so getline waits for the user's name
    std::getline(std::cin >> std::ws, name);

    std::cout << "Hello, " << name << ", you picked " << choice << '\n';
    return 0;
}
```

### Example 2: Getting `std::string` Length and Using `"..."s` Literals
```cpp
#include <iostream>
#include <string>

int main()
{
    using namespace std::string_literals; // Enables the 's' suffix

    std::string greeting{ "Hello"s };
    greeting = "Hello, C++!"; // Dynamically grows to fit longer string

    int len{ static_cast<int>(greeting.length()) }; // Cast unsigned size_t to int
    std::cout << '"' << greeting << "\" has " << len << " characters.\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Age Plus Name Length (Official LearnCPP Quiz)
Write a program that asks the user to enter their full name and their age. As output, tell the user the sum of their age and the number of characters in their name (use the `std::string::length()` member function to get the length of the string). For simplicity, count any spaces in the name as a character.
Sample output:
```text
Enter your full name: John Doe
Enter your age: 32
Your age + length of name is: 40
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>

int main()
{
    std::cout << "Enter your full name: ";
    std::string name{};
    std::getline(std::cin >> std::ws, name); // Read full line of text into name

    std::cout << "Enter your age: ";
    int age{};
    std::cin >> age;

    // Convert unsigned name.length() to signed int (or use std::ssize(name) in C++20)
    int nameLen{ static_cast<int>(name.length()) };
    std::cout << "Your age + length of name is: " << age + nameLen << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Why Did `std::getline()` Skip Input?
What happens in the following code if the user enters `25` and presses Enter, and how do you fix it?
```cpp
int age{};
std::cin >> age;

std::string bio{};
std::getline(std::cin, bio);
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Problem**: `std::cin >> age` extracts `25` but leaves the newline character `'\n'` in the input buffer. `std::getline(std::cin, bio)` immediately sees that `' \n'` and reads an empty string `""` into `bio` without waiting for user input.
- **Fix**: Pass `std::cin >> std::ws` as the first argument to ignore leading whitespace:
  ```cpp
  std::getline(std::cin >> std::ws, bio);
  ```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 70.0% Complete (7/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 20.3% Complete (71/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.7 — Introduction to std::string**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **279 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.8 — Introduction to std::string_view](5_8_introduction_to_std_string_view.md)
