# 7.3 — Local variables

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.3 — Local variables
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **20.0%** (Lesson 3 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **26.0%** (Lesson 91 of 350 | **259** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.2 — User-defined namespaces and the scope resolution operator](7_2_user_defined_namespaces_and_the_scope_resolution_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.4 — Introduction to global variables](7_4_introduction_to_global_variables.md)

---

> **Source**: [LearnCPP 7.3 — Local variables](https://www.learncpp.com/cpp-tutorial/local-variables/)

---

## Key Points

- **Properties of Local Variables** (variables defined inside a function, including parameters):
  1. **Block Scope**: In scope from their point of definition to the end of the block `{ ... }` in which they are defined (compile-time property).
  2. **Automatic Storage Duration**: Created at the point of definition and destroyed when the block they are defined in is exited (hence also called **automatic variables**).
  3. **No Linkage**: Each declaration of an identifier with no linkage refers to a unique object.
- **Uniqueness Within a Scope**:
  - All variable names within the *same* block scope must be unique (note: function parameters share the function body's block scope).
- **Nested Blocks**:
  - Variables defined in an **outer block** *can* be seen inside a nested inner block.
  - Variables defined in a **nested inner block** are destroyed when the inner block ends and *cannot* be seen in the outer block.
- **Best Practice**:
  - Define variables in the **most limited existing scope**. Avoid creating new blocks whose *only* purpose is to limit a variable's scope (consider a separate function instead if needed).

---

## Code Examples

### Example 1: Scope and Lifetime in Outer vs. Nested Blocks

```cpp
#include <iostream>

int main() // outer block
{
    int x{ 5 }; // x enters scope and is created here

    { // nested block
        int y{ 7 }; // y enters scope and is created here

        // Both x (from outer block) and y (from inner block) are in scope here
        std::cout << x << " + " << y << " = " << x + y << '\n';
    } // y goes out of scope and is destroyed here

    // y cannot be used here!
    return 0;
} // x goes out of scope and is destroyed here
```
**Output:**
```text
5 + 7 = 12
```

---

## Exercises

### Exercise 1: Swapping `smaller` and `larger` Inside a Block (Official LearnCPP Quiz #1)
Write a program that asks the user to enter two integers, one named `smaller`, the other named `larger`. If the user enters a smaller value for the second integer, use a block and a temporary variable to swap the smaller and larger values. Then print the values of the `smaller` and `larger` variables. Add comments to your code indicating where each variable dies.
Expected output:
```text
Enter an integer: 4
Enter a larger integer: 2
Swapping the values
The smaller value is 2
The larger value is 4
```

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

int main()
{
    std::cout << "Enter an integer: ";
    int smaller{};
    std::cin >> smaller;

    std::cout << "Enter a larger integer: ";
    int larger{};
    std::cin >> larger;

    // if user did it wrong
    if (smaller > larger)
    {
        // swap values of smaller and larger
        std::cout << "Swapping the values\n";

        int temp{ larger };
        larger = smaller;
        smaller = temp;
    } // temp dies here

    std::cout << "The smaller value is " << smaller << '\n';
    std::cout << "The larger value is " << larger << '\n';

    return 0;
} // smaller and larger die here
```
*(Note: In real code, you can use `std::swap(larger, smaller)` from `<utility>`.)*

</details>

---

### Exercise 2: Scope vs. Duration vs. Lifetime (Official LearnCPP Quiz #2)
What's the difference between a variable's **scope**, **duration**, and **lifetime**? By default, what kind of scope and duration do local variables have (and what do those mean)?

<details><summary><b>Solution & Explanation</b></summary>

- **Scope**: Determines *where* the variable is accessible within the source code (compile-time property).
- **Duration**: Defines the rules that govern *when* a variable is created and destroyed.
- **Lifetime**: The actual runtime time between a variable's creation and destruction.
- **Local variables** have:
  - **Block scope**: Accessible from their point of definition to the end of the block they are defined within.
  - **Automatic duration**: Created at the point of definition and destroyed at the end of the block in which they are defined.

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 20.0% Complete (3/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 26.0% Complete (91/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.3 — Local variables**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **259 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.4 — Introduction to global variables](7_4_introduction_to_global_variables.md)
