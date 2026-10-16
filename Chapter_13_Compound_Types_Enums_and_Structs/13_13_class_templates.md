# 13.13 — Class templates

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.13 — Class templates
> - **Chapter Progress:** `[███████████████░░░░░]` **76.5%** (Lesson 13 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[██████████░░░░░░░░░░]` **51.7%** (Lesson 181 of 350 | **169** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.12 — Member selection with pointers and references](13_12_member_selection_with_pointers_and_references.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [13.14 — Class template argument deduction (CTAD) and deduction guides](13_14_class_template_argument_deduction_ctad_and_deduction_guides.md)

---

Source: [LearnCPP 13.13](https://www.learncpp.com/cpp-tutorial/class-templates/)

---

## Key Points

- **Class Templates**:
  - A blueprint for creating class/struct types where one or more types are parameterized.
  - Syntax: `template <typename T> struct Pair { T first{}; T second{}; };`
- **Template Instantiation**:
  - A class template is not a type itself; it is a recipe used to generate types.
  - Instantiating with specific types creates a template specialization: `Pair<int> p1;` and `Pair<double> p2;` are two entirely different types.
- **Multiple Template Types**:
  - Can take multiple type parameters: `template <typename T, typename U> struct Pair { T first{}; U second{}; };`.

---

## Code Examples

### Example 1: Defining and Using a Class Template
```cpp
#include <iostream>

template <typename T>
struct Pair
{
    T first{};
    T second{};
};

template <typename T>
void printPair(const Pair<T>& p)
{
    std::cout << '(' << p.first << ", " << p.second << ")
";
}

int main()
{
    Pair<int> pInt{ 5, 10 };
    Pair<double> pDouble{ 3.14, 2.71 };

    printPair(pInt);
    printPair(pDouble);

    return 0;
}
```

---

## Exercises

### Exercise 1: Generic Triad Struct
Write a class template `Triad` with three members of template type `T`: `first`, `second`, and `third`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
template <typename T>
struct Triad
{
    T first{};
    T second{};
    T third{};
};
```
</details>

---

### Exercise 2: Type Independence
Are `Pair<int>` and `Pair<double>` instances of the same type?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Each distinct set of template arguments generates a completely separate and independent type with its own unique layout, compiled code, and memory footprint.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 76.5% Complete (13/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[██████████░░░░░░░░░░] 51.7% Complete (181/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.13 — Class templates**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **169 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [13.14 — Class template argument deduction (CTAD) and deduction guides](13_14_class_template_argument_deduction_ctad_and_deduction_guides.md)
