# 1.9 — Introduction to literals and operators

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 1.9 — Introduction to literals and operators
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 9 of 12 in *Chapter 1: C++ Basics*)
> - **Overall Course Progress:** `[█░░░░░░░░░░░░░░░░░░░]` **6.6%** (Lesson 23 of 350 | **327** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [1.8 — Whitespace and basic formatting](1_8_whitespace_and_basic_formatting.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 1: C++ Basics](README.md) &nbsp;|&nbsp; ➡️ **Next:** [1.10 — Introduction to expressions](1_10_introduction_to_expressions.md)

---

> **Source**: [LearnCPP 1.9 — Introduction to literals and operators](https://www.learncpp.com/cpp-tutorial/introduction-to-literals-and-operators/)

---

## Key Points (Short & Clear)

1. **Literals vs. Variables**:
   - **Literal (Literal Constant)**: A fixed value written directly into source code (`5`, `"Hello world!"`). Compiled directly into the executable; cannot be changed.
   - **Variable**: Represents a memory location whose value must be fetched from RAM and can be modified while running.
2. **Operations, Operands, and Operators**:
   - **Operation**: A calculation taking zero or more inputs (**operands**) and producing a new output value (called a **return value**).
   - **Operator**: The symbol or keyword specifying the operation (`+`, `-`, `*`, `/`, `=`, `<<`, `>>`, `==`, `new`, `delete`, `throw`). Often written in docs as `operator+`, `operator<<`, etc.
3. **Operator Arity (Number of Operands)**:
   - **Unary (1 operand)**: e.g., unary minus `-5` (flips sign of `5`).
   - **Binary (2 operands — left & right)**: e.g., `3 + 4`, `x = 5`, `std::cout << 5`, `std::cin >> x`.
   - **Ternary (3 operands)**: Only one in C++ (the conditional operator `?:`, covered later).
   - **Nullary (0 operands)**: Only one in C++ (`throw;`, covered later).
   - *Note*: The `-` symbol can be **unary** (`-5`) or **binary** (`4 - 3`) depending on context!
4. **Chaining & Precedence (PEMDAS)**:
   - Arithmetic operators follow standard math precedence (**PEMDAS**: Parentheses, Exponents, Multiplication/Division, Addition/Subtraction). E.g., `2 + 3 * 4` evaluates `3 * 4` first (`12`), then `2 + 12` = `14`.
5. **Return Values vs. Side Effects**:
   - **Side effect**: Any observable effect of an operator or function *beyond* producing a return value.
   - Examples:
     - `2 + 3`: Used for its **return value** (`5`); has **no side effects**.
     - `x = 5`: Used for its **side effect** (modifying `x` in memory); also returns `x` so `x = y = 5` can be chained!
     - `std::cout << 5`: Used for its **side effect** (printing `5` to console); also returns `std::cout` so `std::cout << "Hi " << 5` can be chained!

---

## Examples in Action

### Example 1: Precedence (PEMDAS) and Chaining

```cpp
#include <iostream>

int main()
{
    std::cout << 3 + 4 << '\n';     // Prints 7
    std::cout << 3 + 4 - 5 << '\n'; // Left-to-right: (3 + 4) - 5 = 2
    std::cout << 2 + 3 * 4 << '\n'; // Multiplication first: 2 + (3 * 4) = 14
    std::cout << (2 + 3) * 4 << '\n'; // Parentheses first: 5 * 4 = 20
    return 0;
}
```

---

### Example 2: Side Effects and Return Value of `operator=`

Because `x = 5` both modifies `x` (side effect) **and** returns `x` (return value), you can print or chain it:

```cpp
#include <iostream>

int main()
{
    int x { 2 };
    int y { 0 };

    // Chained assignment: (y = 5) sets y to 5 and returns y, which is then assigned to x!
    x = y = 5;
    std::cout << x << ' ' << y << '\n'; // Prints: 5 5

    // Printing the return value of (x = 99):
    std::cout << (x = 99) << '\n';      // Side effect: sets x to 99; prints 99!
    return 0;
}
```

---

## Exercises

### Exercise 1: Identify Operands, Operators, and Arity
For each expression below, state the **operator(s)**, the **operand(s)**, and the **arity** (**Unary** or **Binary**):
1. `-10`
2. `10 - 4`
3. `std::cout << 42`
4. `score = 100`

---

### Exercise 2: Predict the Output (LearnCPP Quiz)
Without compiling, determine what each line prints:
```cpp
#include <iostream>

int main()
{
    std::cout << 3 + 4 << '\n';       // a)
    std::cout << 3 + 4 - 5 << '\n';   // b)
    std::cout << 2 + 3 * 4 << '\n';   // c)

    int x { 2 };
    std::cout << (x = 5) << '\n';     // d)
    return 0;
}
```

---

### Exercise 3: Side Effects vs. Return Values
For each operation below, state:
- **(1)** What is its **return value**?
- **(2)** What is its **side effect** (if any)?
1. `4 * 5`
2. `x = 12`
3. `std::cout << "Hi"`

---

### Exercise 4: How Does `std::cout` Chaining Work?
When you write `std::cout << "Age: " << 25;`, it is evaluated as `(std::cout << "Age: ") << 25;`.
Why doesn't the second `<< 25` fail? What does `(std::cout << "Age: ")` return so that `<< 25` works?

---

## Solutions & Explanations

### Solution 1: Identify Operands, Operators, and Arity
1. **`-10`**: Operator `operator-`, operand `10`, **Unary** (1 operand).
2. **`10 - 4`**: Operator `operator-`, left operand `10`, right operand `4`, **Binary** (2 operands).
3. **`std::cout << 42`**: Operator `operator<<`, left operand `std::cout`, right operand `42`, **Binary** (2 operands).
4. **`score = 100`**: Operator `operator=`, left operand `score`, right operand `100`, **Binary** (2 operands).

---

### Solution 2: Predict the Output
- **a)** `7`
- **b)** `2`
- **c)** `14` (`3 * 4` evaluates to `12` first, then `2 + 12` = `14`).
- **d)** `5` (`x = 5` assigns `5` to `x` as a side effect and returns `x`, which has value `5`).

---

### Solution 3: Side Effects vs. Return Values
1. **`4 * 5`**: Return value = **`20`** | Side effect = **None**.
2. **`x = 12`**: Return value = **`x` (which now holds `12`)** | Side effect = **Overwrites `x` in memory with `12`**.
3. **`std::cout << "Hi"`**: Return value = **`std::cout`** | Side effect = **Prints `"Hi"` to the console**.

---

### Solution 4: How Does `std::cout` Chaining Work?
**Explanation:** `operator<<` returns its left-hand operand, **`std::cout`**! So after `(std::cout << "Age: ")` prints `"Age: "`, it evaluates to `std::cout`, turning the rest of the expression into `std::cout << 25;`.

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (9/12 Lessons in Chapter 1: C++ Basics)
[█░░░░░░░░░░░░░░░░░░░] 6.6% Complete (23/350 Total Lessons in Course)
```

- **What you just studied:** You completed **1.9 — Introduction to literals and operators**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 1: C++ Basics*.
- **Remaining in entire course:** **327 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [1.10 — Introduction to expressions](1_10_introduction_to_expressions.md)
