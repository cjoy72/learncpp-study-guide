# 9.1 — Introduction to testing your code

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.1 — Introduction to testing your code
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 1 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **34.3%** (Lesson 120 of 350 | **230** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [8.x — Chapter 8 Summary and Comprehensive Quiz](../Chapter_08_Control_Flow/8_x_chapter_8_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.2 — Code coverage](9_2_code_coverage.md)

---

Source: [LearnCPP 9.1](https://www.learncpp.com/cpp-tutorial/introduction-to-testing-your-code/)

---

## Key Points

- **Software Testing (Software Validation)**: The process of determining whether software actually works as expected across a variety of conditions.
- **Scope Creep**: When a project's capabilities grow beyond what was originally planned.
- **Unit Testing**: Testing a small, isolated unit of code (such as a single function or class) to ensure its behavior is correct before integrating it into the rest of the program.
  - **Best Practice**: Write your program in small, well-defined units (functions or classes), compile often, and test your code as you go.
- **Preserving & Automating Tests**:
  - Instead of deleting temporary `std::cout` tests, preserve them inside dedicated test functions (e.g., `testVowel()`) and automate verification using `if` checks or `assert()`.
- **Unit Testing Frameworks**: Third-party libraries (e.g., GoogleTest, Catch2, doctest) that simplify writing, organizing, and running automated unit tests.
- **Integration Testing**: Testing that separately tested units work properly once combined together.

---

## Code Examples

### Example 1: Automated Unit Test Function with `assert`
```cpp
#undef NDEBUG // Ensure asserts are active even in release mode for this test
#include <cassert>
#include <iostream>

bool isLowerVowel(char c)
{
    switch (c)
    {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        return true;
    default:
        return false;
    }
}

void testVowel()
{
    assert(isLowerVowel('a'));
    assert(isLowerVowel('e'));
    assert(isLowerVowel('i'));
    assert(isLowerVowel('o'));
    assert(isLowerVowel('u'));
    assert(!isLowerVowel('b'));
    assert(!isLowerVowel('q'));
    assert(!isLowerVowel('y'));
    assert(!isLowerVowel('z'));
}

int main()
{
    testVowel();
    std::cout << "All tests succeeded\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: When to Start Testing (Official LearnCPP Quiz #1)
When should you start testing your code?

<details>
<summary><b>Solution & Explanation</b></summary>

**As soon as you've written a non-trivial function.** Writing and testing small units as you go makes bugs immediately localizable to the code you just wrote.
</details>

---

### Exercise 2: Write an Automated Test Function
Write a function `int clampToZero(int x)` that returns `0` if `x < 0` and `x` otherwise, along with an automated `testClampToZero()` function that verifies negative, zero, and positive inputs using `assert`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#undef NDEBUG
#include <cassert>
#include <iostream>

int clampToZero(int x)
{
    return (x < 0) ? 0 : x;
}

void testClampToZero()
{
    assert(clampToZero(-10) == 0);
    assert(clampToZero(-1) == 0);
    assert(clampToZero(0) == 0);
    assert(clampToZero(1) == 1);
    assert(clampToZero(42) == 42);
}

int main()
{
    testClampToZero();
    std::cout << "clampToZero tests passed!\n";
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (1/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 34.3% Complete (120/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.1 — Introduction to testing your code**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **230 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.2 — Code coverage](9_2_code_coverage.md)
