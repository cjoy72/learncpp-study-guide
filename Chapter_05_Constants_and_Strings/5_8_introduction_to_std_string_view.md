# 5.8 — Introduction to std::string_view

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.8 — Introduction to std::string_view
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 8 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **20.6%** (Lesson 72 of 350 | **278** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.7 — Introduction to std::string](5_7_introduction_to_std_string.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.9 — std::string_view (part 2)](5_9_std_string_view_part_2.md)

---

Source: [LearnCPP 5.8](https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring_view/)

---

## Key Points

- **`std::string_view` (`<string_view>`, C++17)**:
  - Provides **fast, lightweight, read-only access** to an existing string **without making a copy**.
  - **Best Practice**: Prefer `std::string_view` over `std::string` whenever you need a read-only string, **especially for function parameters** (`void printSV(std::string_view str)`).
- **Flexible Initialization & Implicit Conversions**:
  - A `std::string_view` can be initialized with — and a `std::string_view` parameter will accept — a **C-style string literal**, a **`std::string`**, or another **`std::string_view`**.
  - **No Implicit Conversion Back to `std::string`**: Because copying a string is expensive, `std::string_view` will **not** implicitly convert to `std::string`. If you need a `std::string`, explicitly construct one (`std::string s{ sv };`) or cast (`static_cast<std::string>(sv)`).
- **Assignment Changes What Is Viewed**:
  - Assigning a new value to a `std::string_view` (`sv = "John";`) only redirects `sv` to view the new string; it does **not** modify the original underlying string.
- **Literals & `constexpr` Support**:
  - Suffix **`sv`** creates a `std::string_view` literal (`"moo\n"sv`) after `using namespace std::string_view_literals;`.
  - Unlike `std::string`, **`constexpr std::string_view` is fully supported** (`constexpr std::string_view s{ "Hello!" };`), making it the go-to type for string symbolic constants!

---

## Code Examples

### Example 1: Zero-Copy Function Parameters with `std::string_view`
```cpp
#include <iostream>
#include <string>
#include <string_view>

void printSV(std::string_view str) // Cheaply views any string argument without copying!
{
    std::cout << str << '\n';
}

int main()
{
    printSV("Hello, C-style literal!"); // C-style string literal

    std::string s{ "Hello, std::string!" };
    printSV(s);                         // Implicitly converts std::string -> std::string_view

    constexpr std::string_view sv{ "Hello, constexpr string_view!" };
    printSV(sv);                        // Passes std::string_view directly

    return 0;
}
```

### Example 2: Reassigning a `std::string_view` and Converting to `std::string`
```cpp
#include <iostream>
#include <string>
#include <string_view>

void printString(std::string str)
{
    std::cout << str << '\n';
}

int main()
{
    std::string name{ "Alex" };
    std::string_view sv{ name }; // sv views name ("Alex")

    sv = "John";                 // sv now views "John"; name is still "Alex"!
    std::cout << "sv: " << sv << ", name: " << name << '\n';

    // printString(sv);          // Compile error: no implicit conversion from string_view to string
    printString(static_cast<std::string>(sv)); // OK: explicit conversion

    return 0;
}
```

---

## Exercises

### Exercise 1: Count the String Copies
How many times is the character data `"Hello, world!"` copied in Snippet A versus Snippet B?
```cpp
// Snippet A
void printA(std::string str) { std::cout << str << '\n'; }
int main() {
    std::string s{ "Hello, world!" };
    printA(s);
}

// Snippet B
void printB(std::string_view str) { std::cout << str << '\n'; }
int main() {
    constexpr std::string_view s{ "Hello, world!" };
    printB(s);
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet A**: **2 expensive copies** — once when initializing `std::string s` from the C-style string literal, and a second time when passing `s` by value into `std::string str`.
- **Snippet B**: **0 copies** — `"Hello, world!"` lives in static read-only memory for the entire program, and both `s` and `str` cheaply view it without copying characters.
</details>

---

### Exercise 2: Fix the `constexpr` String Constant and Function Call
Fix the two compilation errors in the code below:
```cpp
#include <iostream>
#include <string>
#include <string_view>

void logTitle(std::string title)
{
    std::cout << "[TITLE] " << title << '\n';
}

int main()
{
    constexpr std::string appName{ "SuperApp" };
    std::string_view sv{ "Main Menu" };
    logTitle(sv);
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

void logTitle(std::string_view title) // Changed parameter to std::string_view
{
    std::cout << "[TITLE] " << title << '\n';
}

int main()
{
    constexpr std::string_view appName{ "SuperApp" }; // Use constexpr std::string_view for string constants
    std::string_view sv{ "Main Menu" };
    logTitle(appName);
    logTitle(sv); // Now works without any copy or cast!
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (8/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 20.6% Complete (72/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.8 — Introduction to std::string_view**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **278 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.9 — std::string_view (part 2)](5_9_std_string_view_part_2.md)
