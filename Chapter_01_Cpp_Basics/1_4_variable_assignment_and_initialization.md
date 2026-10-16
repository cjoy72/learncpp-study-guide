# 1.4 — Variable assignment and initialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.4 — Variable assignment and initialization
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 4 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **5.1%** (Lesson 18 of 350 | **332** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.3 — Introduction to objects and variables](1_3_introduction_to_objects_and_variables.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.5 — Introduction to iostream: cout, cin, and endl](1_5_introduction_to_iostream_cout_cin_and_endl.md)

---

> **Source**: [LearnCPP 1.4 — Variable assignment and initialization](https://www.learncpp.com/cpp-tutorial/variable-assignment-and-initialization/)

---

## Key Points (Short & Clear)

1. **Initialization vs. Assignment**:
   - **Initialization**: Giving a variable an initial value **at the exact point it is defined** (happens at most **once**).
   - **Assignment (`=`)**: Giving a variable a new value **after** it has already been defined (can happen **many times**; overwrites the old value).
   - **Warning**: `=` is **copy-assignment** (puts right value into left variable). `==` tests **equality**.
2. **The 6 Forms of Initialization in C++**:
   | Form | Syntax | Behavior / Notes |
   | :--- | :--- | :--- |
   | **Default-initialization** | `int a;` | No initializer; leaves `a` with an **indeterminate (garbage) value**! |
   | **Copy-initialization** | `int b = 5;` | Copies `5` after `=`. Allows narrowing conversions. |
   | **Direct-initialization** | `int c ( 6 );` | Uses parentheses `()`. Allows narrowing conversions. |
   | **Direct-list-initialization** | `int d { 7 };` | **Preferred!** Uses braces `{}`. **Disallows narrowing conversions!** |
   | **Copy-list-initialization** | `int d = { 7 };` | Uses `= {}`. Disallows narrowing conversions (rarely used). |
   | **Value-initialization** | `int e {};` | **Preferred!** Empty braces `{}`; **zero-initializes** `int` to `0`. |
3. **Why Prefer Brace / List-Initialization (`{}`)?**:
   - **Disallows narrowing conversions**: `int w1 { 4.5 };` is a **compile error** (prevents accidentally losing `.5`), whereas `int w2 = 4.5;` and `int w3(4.5);` silently drop `.5`!
4. **When to Use `{ 0 }` vs `{}`**:
   - Use **`int x { 0 };`** when you actually use that initial `0` value.
   - Use **`int x {};`** when `x`'s value is temporary and will be immediately overwritten (e.g., by `std::cin >> x;`).
5. **Multiple Variables & `[[maybe_unused]]` (C++17)**:
   - **Trap**: `int a, b = 5;` leaves **`a` uninitialized**! Every variable needs its own initializer (`int a { 5 }, b { 5 };`), or better yet, put each on its own line.
   - **`[[maybe_unused]]`**: Placed before a variable definition (`[[maybe_unused]] double pi { 3.14159 };`) to silence unused-variable compiler warnings when intentionally keeping a constant around.

---

## Examples in Action

### Example 1: Initialization vs. Copy-Assignment Overwriting Values

```cpp
#include <iostream>

int main()
{
    int width { 5 };          // Direct-list-initialization (width starts at 5)
    std::cout << width << '\n'; // Prints 5

    width = 7;                // Copy-assignment (overwrites 5 with 7)
    std::cout << width << '\n'; // Prints 7
    return 0;
}
```

---

### Example 2: Brace Initialization Stopping a Narrowing Conversion Bug

```cpp
int main()
{
    int a = 4.5;   // Compiles in standard C++ (without -Wconversion), silently loses .5 -> a becomes 4!
    int b ( 4.5 ); // Compiles in standard C++ (without -Wconversion), silently loses .5 -> b becomes 4!

    // int c { 4.5 }; // COMPILER ERROR! Direct-list-initialization forbids narrowing 4.5 into an int!
    return 0;
}
```

---

### Example 3: Using `[[maybe_unused]]` (C++17)

```cpp
#include <iostream>

int main()
{
    [[maybe_unused]] double pi { 3.14159 };
    [[maybe_unused]] double gravity { 9.8 }; // Compiler won't warn that gravity is unused!

    std::cout << "Pi is: " << pi << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Name All 5 Initialization Statements
Identify the exact name of the initialization form used on each line:
```cpp
int a;          // 1.
int b = 10;     // 2.
int c ( 20 );   // 3.
int d { 30 };   // 4.
int e {};       // 5.
```
Which **two** forms should you prefer in modern C++?

---

### Exercise 2: `{ 0 }` vs `{}` Decision
In each snippet below, choose whether `int x { 0 };` or `int x {};` follows LearnCPP best practice, and explain why:
1. **Snippet A**:
   ```cpp
   int sum ___;
   std::cout << "Starting sum is: " << sum << '\n';
   ```
2. **Snippet B**:
   ```cpp
   int age ___;
   std::cin >> age;
   ```

---

### Exercise 3: Spot the Multi-Variable Initialization Trap
A programmer writes:
```cpp
int width, height = 10;
```
What is the value of `height`, and what is the value of `width`? How should you rewrite this following best practices?

---

### Exercise 4: Narrowing Conversion Check
Look at these two lines:
```cpp
int x { 0 };
x = 3.9;
```
1. Why doesn't `x = 3.9;` trigger the list-initialization narrowing-conversion rule?
2. What would happen if you wrote `int x { 3.9 };` instead?

---

### Exercise 5: Fix the Unused Variable Error
You have `-Wall -Werror` enabled and are writing a physics test file with three constants, but today you only print `speedOfLight`:
```cpp
#include <iostream>

int main()
{
    double speedOfLight { 299792458.0 };
    double gravity { 9.8 };
    double planck { 6.626e-34 };

    std::cout << speedOfLight << '\n';
    return 0;
}
```
Without deleting `gravity` or `planck`, modify the code so it compiles with zero warnings/errors.

---

## Solutions & Explanations

### Solution 1: Name All 5 Initialization Statements
1. `int a;` $\rightarrow$ **Default-initialization** (leaves `a` with an indeterminate garbage value).
2. `int b = 10;` $\rightarrow$ **Copy-initialization**.
3. `int c ( 20 );` $\rightarrow$ **Direct-initialization**.
4. `int d { 30 };` $\rightarrow$ **Direct-list-initialization**.
5. `int e {};` $\rightarrow$ **Value-initialization** (zero-initializes `e` to `0`).
- **Preferred**: **Direct-list-initialization (`{ 30 }`)** and **Value-initialization (`{}`)**.

---

### Solution 2: `{ 0 }` vs `{}` Decision
1. **Snippet A**: Use **`int sum { 0 };`** because the initial value `0` is actually read and printed on the next line.
2. **Snippet B**: Use **`int age {};`** because the initial value is temporary and immediately overwritten by `std::cin >> age;`.

---

### Solution 3: Spot the Multi-Variable Initialization Trap
- `height` is initialized to **`10`**, but `width` is left **uninitialized (garbage value)**!
- **Best Practice Rewrite** (one variable per line with brace initialization):
  ```cpp
  int width { 10 };
  int height { 10 };
  ```

---

### Solution 4: Narrowing Conversion Check
1. The ban on narrowing conversions only applies during **list-initialization** (`{}`), not during subsequent copy-assignments (`=`). (Though `-Wconversion` will still warn you!)
2. `int x { 3.9 };` is a guaranteed **compile error** in standard C++ because list-initialization forbids narrowing `3.9` to `int`.

---

### Solution 5: Fix the Unused Variable Error
Apply the C++17 `[[maybe_unused]]` attribute:
```cpp
#include <iostream>

int main()
{
    [[maybe_unused]] double speedOfLight { 299792458.0 };
    [[maybe_unused]] double gravity { 9.8 };
    [[maybe_unused]] double planck { 6.626e-34 };

    std::cout << speedOfLight << '\n';
    return 0;
}
```

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (4/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 5.1% Complete (18/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.4 — Variable assignment and initialization**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **332 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.5 — Introduction to iostream: cout, cin, and endl](1_5_introduction_to_iostream_cout_cin_and_endl.md)
