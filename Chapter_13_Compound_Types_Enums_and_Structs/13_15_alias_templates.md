# 13.15 — Alias templates

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.15 — Alias templates
> - **Chapter Progress:** `[██████████████████░░]` **88.2%** (Lesson 15 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **52.3%** (Lesson 183 of 350 | **167** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.14 — Class template argument deduction (CTAD) and deduction guides](13_14_class_template_argument_deduction_ctad_and_deduction_guides.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.x — Chapter 13 summary and quiz](13_x_chapter_13_summary_and_quiz.md)

---

Source: [LearnCPP 13.15](https://www.learncpp.com/cpp-tutorial/alias-templates/)

---

## Key Points

- **The Problem**:
  - Normal type aliases (`using Coord = Point<int>;`) can only alias a concrete, fully specified type.
  - What if you want to create an alias that still retains one or more template parameters?
- **Alias Templates**:
  - An alias template defines an alias that itself takes template arguments.
  - Syntax: `template <typename T> using Coord = Point<T>;`
- **Use Cases**:
  - Simplifying complex nested types or fixing one parameter of a multi-parameter template:
    - `template <typename T> using StringMap = std::map<std::string, T>;`

---

## Code Examples

### Example 1: Defining and Using an Alias Template
```cpp
#include <iostream>

template <typename T, typename U>
struct KeyValuePair
{
    T key{};
    U value{};
};

// Alias template that fixes the Key to std::string
template <typename ValueType>
using StringPair = KeyValuePair<std::string, ValueType>;

int main()
{
    StringPair<int> ageEntry{ "Alice", 30 };
    StringPair<double> scoreEntry{ "Exam", 98.5 };

    std::cout << ageEntry.key << ": " << ageEntry.value << '
';
    std::cout << scoreEntry.key << ": " << scoreEntry.value << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Define an Alias Template
Given `template <typename T, typename U> struct DualBuffer { T input{}; U output{}; };`, define an alias template `SymmetricBuffer<T>` where both input and output use the same type `T`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
template <typename T>
using SymmetricBuffer = DualBuffer<T, T>;
```
</details>

---

### Exercise 2: Can Typedef Create Alias Templates?
Can the legacy C-style `typedef` keyword create alias templates?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** `typedef` cannot be templated. The `using` alias syntax is strictly required to create alias templates.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 88.2% Complete (15/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 52.3% Complete (183/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.15 — Alias templates**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **167 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.x — Chapter 13 summary and quiz](13_x_chapter_13_summary_and_quiz.md)
