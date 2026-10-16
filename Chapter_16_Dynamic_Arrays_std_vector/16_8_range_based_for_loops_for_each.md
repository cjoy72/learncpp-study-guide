# 16.8 — Range-based for loops (for-each)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.8 — Range-based for loops (for-each)
> - **Chapter Progress:** `[████████████░░░░░░░░]` **61.5%** (Lesson 8 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **63.4%** (Lesson 222 of 350 | **128** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.7 — Arrays, loops, and sign challenge solutions](16_7_arrays_loops_and_sign_challenge_solutions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.9 — Array indexing and length using enumerators](16_9_array_indexing_and_length_using_enumerators.md)

---

Source: [LearnCPP 16.8](https://www.learncpp.com/cpp-tutorial/range-based-for-loops-for-each/)

---

## Key Points

- **Range-Based `for` Loop (for-each)**: Traverses all elements of a container forwards without explicit indexing or length calculations:
  ```cpp
  for (element_declaration : array_object)
      statement;
  ```
- **How It Works**:
  - On each iteration, the declared variable is assigned/bound to the current element (not the index!).
  - If the container is empty, the loop body simply does not execute.
  - Favor range-based `for` loops over indexed `for` loops whenever you don't need element indices.
- **Choosing the Element Declaration Type (`auto` vs. `auto&` vs. `const auto&`)**:
  - **`auto`**: Makes a copy of each element. Use when you intentionally want to modify local copies, or for cheap-to-copy types when copies are fine.
  - **`auto&`**: Binds a non-const reference to each element. Use when you want to **modify the original elements** in the array.
  - **`const auto&`**: Binds a `const` reference to each element without copying. **Best default for read-only traversal** (even if the current element type is cheap to copy, it prevents silent expensive copies if the container's element type is later changed to something like `std::string`).
- **Reverse Traversal in C++20 (`std::views::reverse`)**:
  - Include `<ranges>` and iterate over `std::views::reverse(arr)` to traverse backwards in a range-based `for` loop.

---

## Code Examples

### Example 1: Range-Based `for` Loop with `const auto&` and `std::views::reverse`
```cpp
#include <iostream>
#include <ranges> // C++20 for std::views::reverse
#include <string_view>
#include <vector>

int main()
{
    std::vector<std::string_view> words{ "Alex", "Bobby", "Chad", "Dave" };

    // Forward traversal using const reference
    for (const auto& word : words)
        std::cout << word << ' ';
    std::cout << '\n';

    // Reverse traversal in C++20
    for (const auto& word : std::views::reverse(words))
        std::cout << word << ' ';
    std::cout << '\n';

    return 0;
}
```
**Output:**
```text
Alex Bobby Chad Dave 
Dave Chad Bobby Alex 
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Search Names with a Range-Based `for` Loop
Define a `std::vector` with the following names: `"Alex"`, `"Betty"`, `"Caroline"`, `"Dave"`, `"Emily"`, `"Fred"`, `"Greg"`, and `"Holly"`. Ask the user to enter a name. Use a range-based `for` loop to see if the name the user entered is in the array.
Sample output:
```text
Enter a name: Betty
Betty was found.
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>
#include <vector>

int main()
{
    std::vector<std::string_view> names{ "Alex", "Betty", "Caroline", "Dave",
        "Emily", "Fred", "Greg", "Holly" };

    std::cout << "Enter a name: ";
    std::string username{};
    std::cin >> username;

    bool found{ false };
    for (std::string_view name : names)
    {
        if (name == username)
        {
            found = true;
            break;
        }
    }

    if (found)
        std::cout << username << " was found.\n";
    else
        std::cout << username << " was not found.\n";

    return 0;
}
```
</details>

---

### Exercise 2 (Official LearnCPP Quiz #2): Generic `isValueInArray()` Function Template
Modify your solution to Quiz 1 to create a function template `isValueInArray()` taking `const std::vector<T>& arr` and `const T& value`. Return `true` if `value` is in `arr`, and `false` otherwise. Call it from `main()` with `names` (`std::vector<std::string_view>`) and `username` (`std::string`).

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>
#include <vector>

template <typename T>
bool isValueInArray(const std::vector<T>& arr, const T& value)
{
    for (const auto& a : arr)
    {
        if (a == value)
            return true;
    }

    return false;
}

int main()
{
    std::vector<std::string_view> names{ "Alex", "Betty", "Caroline", "Dave",
        "Emily", "Fred", "Greg", "Holly" };

    std::cout << "Enter a name: ";
    std::string username{};
    std::cin >> username;

    // Explicitly specify <std::string_view> (or static_cast username) because template argument
    // deduction won't implicitly convert std::string to std::string_view when deducing T!
    bool found{ isValueInArray<std::string_view>(names, username) };

    if (found)
        std::cout << username << " was found.\n";
    else
        std::cout << username << " was not found.\n";

    return 0;
}
```
**Explanation:** Template argument deduction requires an exact type match for `T` (`names` has `T = std::string_view`, while `username` is `std::string`). Specifying `isValueInArray<std::string_view>(names, username)` fixes `T` to `std::string_view` and allows `username` to implicitly convert to `std::string_view`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 61.5% Complete (8/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 63.4% Complete (222/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.8 — Range-based for loops (for-each)**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **128 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.9 — Array indexing and length using enumerators](16_9_array_indexing_and_length_using_enumerators.md)
