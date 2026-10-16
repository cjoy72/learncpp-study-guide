# 5.9 — std::string_view (part 2)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 5.9 — std::string_view (part 2)
> - **Chapter Progress:** `[██████████████████░░]` **90.0%** (Lesson 9 of 10 in *Chapter 5: Constants and Strings*)
> - **Overall Course Progress:** `[████░░░░░░░░░░░░░░░░]` **20.9%** (Lesson 73 of 350 | **277** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [5.8 — Introduction to std::string_view](5_8_introduction_to_std_string_view.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 5: Constants and Strings](README.md) &nbsp;|&nbsp; ➡️ **Next:** [5.x — Chapter 5 Summary and Comprehensive Quiz](5_x_chapter_5_summary_and_quiz.md)

---

Source: [LearnCPP 5.9](https://www.learncpp.com/cpp-tutorial/stdstring_view-part-2/)

---

## Key Points

- **Owners vs Viewers**:
  - **`std::string` is an Owner**: Allocates its own memory, copies its initializer, and manages/destroys that memory independently. Expensive to copy, safe from initializer changes.
  - **`std::string_view` is a Viewer**: Cheaply views an existing string without copying. **Remains dependent on the viewed object for its entire lifetime!**
- **Dangling & Invalidated Views (Undefined Behavior)**:
  - **Dangling View**: Occurs when the viewed string is **destroyed** before the `std::string_view` is done using it:
    1. Viewing a `std::string` defined in a narrower block scope that has already exited.
    2. Initializing a `std::string_view` variable with a function's **`std::string` return value** (temporary is destroyed at the end of the full expression).
    3. Initializing a `std::string_view` with a **`std::string` literal (`"Alex"s`)** (creates a temporary `std::string` that immediately dies). *Note: C-style string literals `"Alex"` and `"Alex"sv` are completely safe!*
    4. Returning a `std::string_view` that views a **local `std::string` variable** inside a function.
  - **Invalidated View**: Modifying a `std::string` (`s = "New";`) **invalidates** all `std::string_view`s viewing `s`. Reassigning `sv = s;` **revalidates** the view.
- **When Returning `std::string_view` Is Safe**:
  1. Returning a **C-style string literal** (since C-style string literals exist for the entire program).
  2. Returning a **`std::string_view` function parameter** (as long as the caller's argument outlives the expression).
- **Modifying the View ("Closing the Curtains")**:
  - `sv.remove_prefix(n)` trims `n` chars from the **left** of the view; `sv.remove_suffix(n)` trims `n` chars from the **right** (does not alter the underlying string).
  - Because `std::string_view` can view a **substring**, it **may or may not be null-terminated** (`std::string` and C-style string literals are *always* null-terminated).

---

## Code Examples

### Example 1: Safe vs Dangling `std::string_view` Usage
```cpp
#include <iostream>
#include <string>
#include <string_view>

std::string_view getBoolName(bool b)
{
    // SAFE: C-style string literals exist for the entire program!
    if (b)
        return "true";
    return "false";
}

int main()
{
    std::cout << getBoolName(true) << ' ' << getBoolName(false) << '\n';

    std::string s{ "Hello, world!" };
    std::string_view sv{ s };

    s = "Hello, universe!"; // Modifies s -> INVALIDATES sv!
    // std::cout << sv;     // WARNING: Undefined Behavior if used before revalidation!

    sv = s;                 // Revalidates sv to view the updated s
    std::cout << sv << '\n';

    return 0;
}
```

### Example 2: Trimming Views with `remove_prefix()` and `remove_suffix()`
```cpp
#include <iostream>
#include <string_view>

int main()
{
    std::string_view str{ "Peach" };
    std::cout << str << '\n'; // Peach

    str.remove_prefix(1);     // Trims 1 char from left
    std::cout << str << '\n'; // each

    str.remove_suffix(2);     // Trims 2 chars from right ("ea" is NOT null-terminated!)
    std::cout << str << '\n'; // ea

    str = "Peach";            // Reassign to reset the view
    std::cout << str << '\n'; // Peach

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Dangling / Invalidated Views
Identify which of the following snippets cause **Undefined Behavior (UB)** and explain why:
```cpp
// Snippet 1
using namespace std::string_literals;
std::string_view sv1{ "Hello"s };
std::cout << sv1 << '\n';

// Snippet 2
using namespace std::string_view_literals;
std::string_view sv2{ "Hello"sv };
std::cout << sv2 << '\n';

// Snippet 3
std::string_view getGreeting() {
    std::string s{ "Welcome" };
    return s;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet 1: Undefined Behavior (Dangling View)!** `"Hello"s` creates a temporary `std::string` object that is destroyed at the end of the initialization statement, leaving `sv1` dangling.
- **Snippet 2: Safe!** `"Hello"sv` is a view over a C-style string literal, which lives for the entire duration of the program.
- **Snippet 3: Undefined Behavior (Dangling View)!** `s` is a local `std::string` destroyed when `getGreeting()` returns. Either return `std::string` by value, or return the C-style string literal `"Welcome"` as `std::string_view`.
</details>

---

### Exercise 2: `std::string` vs `std::string_view` Decision Quiz
Choose whether to use `std::string` or `std::string_view` in each scenario:
1. A function parameter that only reads and prints a name.
2. A local variable that stores a line of text entered by the user via `std::getline()`.
3. A function return type for a function that returns `"Error: File not found"` or `"Success"`.
4. A variable storing the result of a function that returns `std::string` by value.

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`std::string_view`**: Read-only function parameter; avoids copying C-style strings or `std::string` arguments.
2. **`std::string`**: Must own and dynamically allocate memory to store user-inputted text.
3. **`std::string_view`**: C-style string literals exist for the entire program, so returning a `std::string_view` is completely safe and avoids constructing a `std::string`.
4. **`std::string`**: A by-value `std::string` return is a temporary object destroyed at the end of the expression, so we must store it in an owning `std::string` variable.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.0% Complete (9/10 Lessons in Chapter 5: Constants and Strings)
[████░░░░░░░░░░░░░░░░] 20.9% Complete (73/350 Total Lessons in Course)
```

- **What you just studied:** You completed **5.9 — std::string_view (part 2)**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 5: Constants and Strings*.
- **Remaining in entire course:** **277 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [5.x — Chapter 5 Summary and Comprehensive Quiz](5_x_chapter_5_summary_and_quiz.md)
