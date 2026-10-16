# 9.2 — Code coverage

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.2 — Code coverage
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 2 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **34.6%** (Lesson 121 of 350 | **229** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.1 — Introduction to testing your code](9_1_introduction_to_testing_your_code.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.3 — Common semantic errors in C++](9_3_common_semantic_errors_in_cpp.md)

---

Source: [LearnCPP 9.2](https://www.learncpp.com/cpp-tutorial/code-coverage/)

---

## Key Points

- **Code Coverage**: How much of the source code is executed while testing.
- **Statement Coverage**: The percentage of statements in your code exercised by tests. Necessary, but 100% statement coverage alone does not guarantee correctness!
- **Branch Coverage**: The percentage of conditional branches executed (counting the `true` and `false` path of every `if` statement separately, even if there is no `else`).
  - **Best Practice**: Aim for **100% branch coverage** of your code.
- **Loop Coverage (The 0, 1, 2 Test)**: Ensure every loop works properly when it iterates **0 times, 1 time, and 2 times** (if 2 works, $n > 2$ should work).
- **Category Testing (Equivalence Partitioning)**: Test different categories of inputs:
  - **Integers**: Negative values, `0`, positive values, and overflow boundaries.
  - **Floating-point**: Precision edge cases like `0.1`, `-0.1` (slightly larger than exact) and `0.7`, `-0.7` (slightly smaller than exact).
  - **Strings**: Empty string, alphanumeric, whitespace (leading/trailing/inner), and all-whitespace.
  - **Pointers**: `nullptr` vs. valid pointer.

---

## Code Examples

### Example 1: Statement Coverage vs. Branch Coverage
```cpp
#include <cassert>
#include <iostream>

int maxOrSecond(int x, int y)
{
    int z{ y };
    if (x > y)
    {
        z = x;
    }
    return z;
}

int main()
{
    // Call 1: maxOrSecond(1, 0) -> 100% statement coverage, but only 50% branch coverage!
    assert(maxOrSecond(1, 0) == 1);

    // Call 2: maxOrSecond(0, 1) -> Exercises the false branch of (x > y) for 100% branch coverage!
    assert(maxOrSecond(0, 1) == 1);

    std::cout << "100% branch coverage achieved.\n";
    return 0;
}
```

---

## Exercises

### Exercise 1: Define Branch Coverage (Official LearnCPP Quiz #1)
What is branch coverage?

<details>
<summary><b>Solution & Explanation</b></summary>

**Branch coverage** is the percentage of branches that have been executed during testing, with the affirmative (`true`) case and negative (`false`) case of conditionals counted separately.
</details>

---

### Exercise 2: Minimum Tests for `isLowerVowel` (Official LearnCPP Quiz #2)
How many tests would the following function need to minimally validate that it works?
```cpp
bool isLowerVowel(char c, bool yIsVowel)
{
    switch (c)
    {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        return true;
    case 'y':
        return yIsVowel;
    default:
        return false;
    }
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**4 tests**:
1. One to test the `a`/`e`/`i`/`o`/`u` stacked case (e.g., `isLowerVowel('a', false)`).
2. One to test the `default` case (e.g., `isLowerVowel('q', false)`).
3. One to test `isLowerVowel('y', true)`.
4. One to test `isLowerVowel('y', false)`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 28.6% Complete (2/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 34.6% Complete (121/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.2 — Code coverage**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **229 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.3 — Common semantic errors in C++](9_3_common_semantic_errors_in_cpp.md)
