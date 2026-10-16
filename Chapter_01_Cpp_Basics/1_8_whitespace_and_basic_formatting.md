# 1.8 — Whitespace and basic formatting

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.8 — Whitespace and basic formatting
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 8 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.3%** (Lesson 22 of 350 | **328** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.7 — Keywords and naming identifiers](1_7_keywords_and_naming_identifiers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.9 — Introduction to literals and operators](1_9_introduction_to_literals_and_operators.md)

---

> **Source**: [LearnCPP 1.8 — Whitespace and basic formatting](https://www.learncpp.com/cpp-tutorial/whitespace-and_basic_formatting/)

---

## Key Points (Short & Clear)

1. **What is Whitespace?**:
   - Spaces, tabs, and newlines.
   - C++ is largely **whitespace-independent** (extra spaces/newlines are ignored outside quotes), except in 3 places:
     1. **Separating adjacent keywords/identifiers**: `int x;` (writing `intx;` fails).
     2. **Ending single-line comments (`//`)** and **preprocessor directives (`#include <iostream>`)**: Both require a **newline** at the end.
     3. **Inside quoted text (`"..."`)**: Whitespace is taken literally, and raw literal newlines inside `"..."` are not allowed. (Note: adjacent string literals separated only by whitespace, like `"Hello " "world!"`, are automatically joined into `"Hello world!"`).
2. **LearnCPP Formatting Best Practices**:
   - **Indentation**: **4 spaces** (or 1 tab set to 4 spaces) inside curly braces `{ ... }`.
   - **Curly Braces**: Either place `{` on its own line (Allman style, used by LearnCPP so `{` and `}` align vertically) or at the end of the declaration line (K&R style)—just be consistent!
   - **Line Length**: Keep lines to **80 characters or fewer** so code is easy to read side-by-side.
   - **Splitting Long Lines**:
     - If splitting a long expression across lines at an operator (`<<`, `+`, `*`), place the **operator at the start of the next line**, not the end of the previous line!
   - **Visual Alignment**: Align related `=` assignments or right-hand `//` comments into neat columns, and use blank lines to separate logical code blocks.
   - **Auto-Formatters**: Use your IDE's auto-format shortcut or `clang-format` to keep formatting clean automatically.

---

## Examples in Action

### Example 1: Splitting Long Expressions & Strings Cleanly

```cpp
#include <iostream>

int main()
{
    // 1.Adjacent string literals separated by whitespace auto-concatenate!
    std::cout << "This is a really, really, really, really, "
                 "really long line split cleanly!\n";

    // 2. When splitting at operators, put the operator at the START of the new line:
    std::cout << 3 + 4
        + 5 + 6
        * 7 * 8
        << '\n';

    return 0;
}
```

---

### Example 2: Aligning Assignments and Comments for Readability

**Harder to Read (Jagged):**
```cpp
int cost = 57; // item cost
int pricePerItem = 24; // retail price
int value = 5; // bonus value
int numberOfItems = 17; // count in cart
```

**Easier to Read (Aligned Columns):**
```cpp
int cost          { 57 }; // item cost
int pricePerItem  { 24 }; // retail price
int value         { 5 };  // bonus value
int numberOfItems { 17 }; // count in cart
```

---

## Exercises

### Exercise 1: Where Is Whitespace Required?
List the **three places** in C++ where whitespace (spaces or newlines) is NOT ignored by the compiler.

---

### Exercise 2: Adjacent String Concatenation
What does the following statement print, and does it compile?
```cpp
std::cout << "C++ "
             "is "
             "fast!\n";
```

---

### Exercise 3: Operator Line-Splitting Rule
Which of the two ways of splitting a long calculation follows LearnCPP best practice, and why?

**Option A:**
```cpp
int total { 10 + 20 +
    30 + 40 };
```

**Option B:**
```cpp
int total { 10 + 20
    + 30 + 40 };
```

---

### Exercise 4: Reformat the Messy Program
Rewrite the following valid but terribly formatted C++ program so that it follows all LearnCPP formatting best practices:
```cpp
#include <iostream>
int main(){int a{10};int b{20};std::cout<<"Sum: "<<a+b<<'\n';return 0;}
```

---

## Solutions & Explanations

### Solution 1: Where Is Whitespace Required?
1. **Between two consecutive keywords or identifiers** (e.g., `int x;` or `int main()`).
2. **Newlines at the end of single-line comments (`//`) and preprocessor directives (`#include`)**.
3. **Inside double-quoted string literals (`"Hello   world"`)**, where spaces are preserved literally (and raw newlines are forbidden).

---

### Solution 2: Adjacent String Concatenation
**Answer:** Yes, it compiles and prints:
```text
C++ is fast!
```
Any double-quoted string literals separated only by whitespace (spaces, tabs, or newlines) are automatically combined into one string by the compiler.

---

### Solution 3: Operator Line-Splitting Rule
**Answer:** **Option B** is preferred. Placing `+` at the **beginning of the next line** makes it immediately obvious when scanning the left margin that the second line is a continuation of the previous line.

---

### Solution 4: Reformat the Messy Program
```cpp
#include <iostream>

int main()
{
    int a { 10 };
    int b { 20 };

    std::cout << "Sum: " << a + b << '\n';

    return 0;
}
```

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (8/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 6.3% Complete (22/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.8 — Whitespace and basic formatting**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **328 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.9 — Introduction to literals and operators](1_9_introduction_to_literals_and_operators.md)
