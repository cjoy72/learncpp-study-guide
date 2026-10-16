# 13.y — Using a language reference

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 13.y — Using a language reference
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 17 of 17 in *Chapter 13: Compound Types: Enums and Structs*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **52.9%** (Lesson 185 of 350 | **165** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [13.x — Chapter 13 summary and quiz](13_x_chapter_13_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 13: Compound Types: Enums and Structs](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.1 — Introduction to object-oriented programming](../Chapter_14_Introduction_to_Classes/14_1_introduction_to_object_oriented_programming.md)

---

Source: [LearnCPP 13.y](https://www.learncpp.com/cpp-tutorial/using-a-language-reference/)

---

## Key Points

- **Language References**:
  - The standard library contains thousands of functions, algorithms, and classes. Programmers rely on references like **[cppreference.com](https://en.cppreference.com/)**.
- **How to Read Cppreference**:
  - Look at the **Declaration**: Check parameters, return type, and whether it is `constexpr` or `noexcept`.
  - Read **Parameters**: Understand preconditions, index bounds, and valid inputs.
  - Read **Return Value**: Understand what the function produces or error conditions.
  - Review **Complexity**: Check Big-O performance guarantees.
  - Look at the **Example**: Fast way to see real-world usage syntax.

---

## Code Examples

### Example 1: Looking Up `std::string::erase`
```cpp
#include <iostream>
#include <string>

int main()
{
    std::string str{ "The rice is cooking" };

    // cppreference: basic_string& erase(size_type index = 0, size_type count = npos);
    // Erases 11 characters starting at index 4 ("rice is ")
    str.erase(4, 8);

    std::cout << str << '
'; // "The cooking"
    return 0;
}
```

---

## Exercises

### Exercise 1: Cppreference Lookup (Official LearnCPP Quiz)
What does the following program print?
```cpp
#include <iostream>
#include <string>

int main()
{
    std::string str{ "The rice is cooking" };
    str.erase(4, 11);
    std::cout << str << '
';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**: `The oking`

**Explanation**: 
`str.erase(4, 11)` erases 11 characters starting from index 4:
Characters at index 4 through 14 are `"rice is co"`.
Remaining string is `"The "` + `"oking"` = `"The oking"`.
</details>

---

### Exercise 2: Header Reference Check
Where is `std::clamp` defined in the standard library according to cppreference?

<details>
<summary><b>Solution & Explanation</b></summary>

`<algorithm>` (since C++17).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (17/17 Lessons in Chapter 13: Compound Types: Enums and Structs)
[███████████░░░░░░░░░] 52.9% Complete (185/350 Total Lessons in Course)
```

- **What you just studied:** You completed **13.y — Using a language reference**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 13: Compound Types: Enums and Structs*.
- **Remaining in entire course:** **165 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [14.1 — Introduction to object-oriented programming](../Chapter_14_Introduction_to_Classes/14_1_introduction_to_object_oriented_programming.md)
