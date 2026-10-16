# 2.5 — Introduction to local scope

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.5 — Introduction to local scope
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **35.7%** (Lesson 5 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.9%** (Lesson 31 of 350 | **319** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.4 — Introduction to function parameters and arguments](2_4_introduction_to_function_parameters_and_arguments.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.6 — Why functions are useful, and how to use them effectively](2_6_why_functions_are_useful.md)

---

Source: [LearnCPP 2.5](https://www.learncpp.com/cpp-tutorial/introduction-to-local-scope/)

---

## Key Points

- **Local Variables**: Variables defined inside the body of a function **and** function parameters.
- **Object Lifetime (Runtime Property)**: The time between an object's creation and its destruction.
  - Local variables are created at the point of definition (or function entry for parameters).
  - Local variables are destroyed in opposite order of creation when the function block `{}` ends.
- **Scope (Compile-Time Property)**: Determines where an identifier can be seen and used in source code.
  - Local variables have **block scope** (local scope): they are usable from their point of definition until the end of the `{}` block in which they are defined.
  - **Out of scope**: Trying to use an identifier where it is not visible causes a **compile error**.
  - **Going out of scope**: Informally refers to the end of the enclosing curly braces `}` where a local variable's scope ends and it is destroyed.
- **Functional Separation**: Each function's local variables are completely independent. Two functions can both have a local variable named `x` without any conflict or shared state.
- **Best Practice**: Define local variables as close to their first use as reasonable.
- **Parameter vs. Local Variable**:
  - Use a **function parameter** when the caller will pass in the initial value.
  - Use a **local variable** otherwise.
- **Temporary Object (Anonymous Object)**: An unnamed object created by the compiler to hold a temporary value (such as the return value of a function or the result of `2 + 3`). Destroyed at the end of the full expression containing it.

---

## Code Examples

### Example 1: Independent Local Scopes (`x` and `y` in `main` vs `add`)
```cpp
#include <iostream>

int add(int x, int y) // add's x and y are created and initialized here
{
    int z{ x + y };   // z is created here
    return z;
} // z, y, and x are destroyed here (go out of scope)

int main()
{
    int x{ 5 }; // main's x is created here (completely separate from add's x!)
    int y{ 6 }; // main's y is created here

    std::cout << add(x, y) << '\n'; // Copies values of main's x and y into add's x and y

    return 0;
} // main's y and x are destroyed here
```

### Example 2: Pass-by-Value Does Not Modify the Caller's Variable
```cpp
#include <iostream>

void changeNumber(int x)
{
    x = 99; // Only modifies changeNumber's local copy of x!
    std::cout << "Inside changeNumber, x = " << x << '\n';
}

int main()
{
    int x{ 10 };
    changeNumber(x);
    std::cout << "Inside main, x = " << x << '\n'; // Still 10!
    return 0;
}
```
**Output:**
```text
Inside changeNumber, x = 99
Inside main, x = 10
```

---

## Exercises

### Exercise 1: What Does This Program Print? (Official LearnCPP Quiz)
```cpp
#include <iostream>

void doIt(int x)
{
    int y{ 4 };
    std::cout << "doIt: x = " << x << " y = " << y << '\n';

    x = 3;
    std::cout << "doIt: x = " << x << " y = " << y << '\n';
}

int main()
{
    int x{ 1 };
    int y{ 2 };

    std::cout << "main: x = " << x << " y = " << y << '\n';
    doIt(x);
    std::cout << "main: x = " << x << " y = " << y << '\n';

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:**
```text
main: x = 1 y = 2
doIt: x = 1 y = 4
doIt: x = 3 y = 4
main: x = 1 y = 2
```

**Explanation:**
1. `main` defines its own `x = 1` and `y = 2`, printing `main: x = 1 y = 2`.
2. `doIt(x)` receives a copy of `1` in `doIt`'s parameter `x`, defines its own local `y = 4`, and prints `doIt: x = 1 y = 4`.
3. `doIt` changes its local `x` to `3` and prints `doIt: x = 3 y = 4`.
4. `doIt`'s `y` and `x` are destroyed. Back in `main`, `main`'s `x` and `y` were never touched, so it prints `main: x = 1 y = 2`.
</details>

---

### Exercise 2: Scope vs. Lifetime Error Identification
Why does the following program fail to compile? Identify both scope errors.
```cpp
#include <iostream>

void printSecret()
{
    std::cout << secret << '\n'; // Error 1
}

int main()
{
    std::cout << number << '\n'; // Error 2
    int number{ 42 };
    int secret{ 100 };
    printSecret();
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Error 1 (`secret` in `printSecret()`)**: `secret` is defined inside `main()`, so its scope is limited to `main()`. It is out of scope inside `printSecret()`. Fix: pass `secret` as an argument to `printSecret(int secret)`.
2. **Error 2 (`number` in `main()`)**: `number`'s scope begins at its point of definition (`int number{ 42 };`). Using `number` on the line *before* its definition is out of scope. Fix: move `int number{ 42 };` above `std::cout << number << '\n';`.
</details>

---

### Exercise 3: Parameter vs. Local Variable
Rewrite the broken function below so that it properly takes the base price from the caller and calculates a local tax of `5` before returning the total:
```cpp
int computeTotal(int basePrice, int tax) // Caller shouldn't have to pass tax!
{
    tax = 5;
    return basePrice + tax;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
int computeTotal(int basePrice)
{
    int tax{ 5 }; // Local variable: caller does not supply this value
    return basePrice + tax;
}
```

**Explanation:**
Because the caller supplies `basePrice`, it should be a **function parameter**. Because `tax` is created and set entirely inside `computeTotal`, it should be a **local variable**, not a parameter.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 35.7% Complete (5/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 8.9% Complete (31/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.5 — Introduction to local scope**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **319 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.6 — Why functions are useful, and how to use them effectively](2_6_why_functions_are_useful.md)
