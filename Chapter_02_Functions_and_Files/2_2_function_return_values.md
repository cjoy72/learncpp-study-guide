# 2.2 — Function return values (value-returning functions)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.2 — Function return values (value-returning functions)
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 2 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **8.0%** (Lesson 28 of 350 | **322** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.1 — Introduction to functions](2_1_introduction_to_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.3 — Void functions (non-value returning functions)](2_3_void_functions.md)

---

Source: [LearnCPP 2.2](https://www.learncpp.com/cpp-tutorial/function-return-values-value-returning-functions/)

---

## Key Points

- **Return Type**: Placed before the function name in the header (`int getValue()`). Indicates the type of value sent back to the caller.
- **`return` Statement**: `return expression;` terminates the function immediately and copies the value back to the caller (**return by value**).
- **Return Value**: The specific value returned from a function call. Wherever the function call appears in an expression, it evaluates to this returned value.
- **Rules for `main()`**:
  1. Must return `int`.
  2. You **cannot** call `main()` explicitly in C++.
  3. Returns a **status code** (exit code) to the OS: `0` or `EXIT_SUCCESS` (from `<cstdlib>`) means success; `EXIT_FAILURE` means failure.
  4. If `main()` reaches the end without a `return`, it implicitly returns `0` (still best practice to write `return 0;` explicitly).
- **Critical Warning (Undefined Behavior)**: A non-`void` function (other than `main()`) **must** return a value on all execution paths. Reaching the end of a value-returning function without a `return` statement causes **Undefined Behavior (UB)**!
- **DRY ("Don't Repeat Yourself")**: Put repeated code into a function and call it whenever needed instead of copy-pasting code.
- **Single Return Limit**: A function can only return **one single value** per call.

---

## Code Examples

### Example 1: Returning a value and using it in expressions
```cpp
#include <iostream>

// int is the return type -> returns an integer value to the caller
int returnFive()
{
    return 5; // Returns 5 and exits the function
}

int main()
{
    std::cout << returnFive() << '\n';     // Prints 5
    std::cout << returnFive() + 2 << '\n'; // Evaluates 5 + 2 -> prints 7

    returnFive(); // Return value 5 is ignored/discarded

    return 0;
}
```

### Example 2: Eliminating duplicate code (DRY) with `getValueFromUser()`
```cpp
#include <iostream>

int getValueFromUser()
{
    std::cout << "Enter an integer: ";
    int input{};
    std::cin >> input;

    return input; // Return a copy of input back to the caller
}

int main()
{
    int x{ getValueFromUser() }; // First call
    int y{ getValueFromUser() }; // Second call (reuses the same logic!)

    std::cout << x << " + " << y << " = " << x + y << '\n';

    return 0;
}
```

### Example 3: Undefined Behavior — Missing `return` statement
```cpp
#include <iostream>

int getBadValue()
{
    std::cout << "Enter an integer: ";
    int input{};
    std::cin >> input;
    // ERROR / UNDEFINED BEHAVIOR: No return statement in a non-void function!
}

int main()
{
    int num{ getBadValue() }; // Garbage value or crash!
    std::cout << num << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Bugs
For each snippet below, explain what happens (prints output, compile error, or undefined behavior):

**Snippet A:**
```cpp
int returnSeven()
{
    return 7;
    return 9;
}
int main()
{
    std::cout << returnSeven() << '\n';
    return 0;
}
```

**Snippet B:**
```cpp
int getTen()
{
    int x{ 10 };
}
int main()
{
    std::cout << getTen() << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Snippet A**: Prints `7`. The first `return 7;` immediately exits `returnSeven()`. The second `return 9;` is **unreachable code** and never executes.
- **Snippet B**: **Undefined Behavior (UB)** (and a compiler warning/error). `getTen()` has return type `int`, so falling off the end without returning a value is undefined behavior.
</details>

---

### Exercise 2: Refactor to Follow DRY
Refactor the following repetitive program so the input prompt and extraction happen inside a single value-returning function `readAge()`:
```cpp
#include <iostream>

int main()
{
    std::cout << "Enter person 1's age: ";
    int age1{};
    std::cin >> age1;

    std::cout << "Enter person 2's age: ";
    int age2{};
    std::cin >> age2;

    std::cout << "Combined age: " << age1 + age2 << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int readAge()
{
    std::cout << "Enter a person's age: ";
    int age{};
    std::cin >> age;
    return age;
}

int main()
{
    int age1{ readAge() };
    int age2{ readAge() };

    std::cout << "Combined age: " << age1 + age2 << '\n';
    return 0;
}
```

**Explanation:**
By moving the prompt, `int age{}`, and `std::cin >> age` into `readAge()`, we avoid duplicating the input logic and initialize `age1` and `age2` directly with its return value.
</details>

---

### Exercise 3: Triple a User's Number
Write a program with a function `getNumber()` that asks the user for an integer and returns it. In `main()`, call `getNumber()` to initialize a variable, then print triple that value. Use `EXIT_SUCCESS` from `<cstdlib>` as `main()`'s return value.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cstdlib>
#include <iostream>

int getNumber()
{
    std::cout << "Enter an integer: ";
    int num{};
    std::cin >> num;
    return num;
}

int main()
{
    int value{ getNumber() };
    std::cout << value << " tripled is: " << value * 3 << '\n';

    return EXIT_SUCCESS;
}
```

**Explanation:**
`getNumber()` returns the user's integer by value to initialize `value`. `EXIT_SUCCESS` (defined in `<cstdlib>`) is a portable macro equivalent to `0` indicating successful program termination.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (2/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 8.0% Complete (28/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.2 — Function return values (value-returning functions)**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **322 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.3 — Void functions (non-value returning functions)](2_3_void_functions.md)
