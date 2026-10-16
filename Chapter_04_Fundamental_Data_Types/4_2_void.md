# 4.2 — Void

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 4.2 — Void
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **15.4%** (Lesson 2 of 13 in *Chapter 4: Fundamental Data Types*)
> - **Overall Course Progress:** `[███░░░░░░░░░░░░░░░░░]` **15.1%** (Lesson 53 of 350 | **297** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [4.1 — Introduction to fundamental data types](4_1_introduction_to_fundamental_data_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 4: Fundamental Data Types](README.md) &nbsp;|&nbsp; ➡️ **Next:** [4.3 — Object sizes and the sizeof operator](4_3_object_sizes_and_the_sizeof_operator.md)

---

Source: [LearnCPP 4.2](https://www.learncpp.com/cpp-tutorial/void/)

---

## Key Points

- **`void` Means "No Type"**:
  - `void` is an **incomplete type**: a type that has been declared, but cannot be defined or instantiated because it has no size.
  - You **cannot** declare a variable of type `void` (`void value;` is a compile error).
- **Uses of `void` in C++**:
  1. **Functions that do not return a value**: `void writeValue(int x)` (most common use).
  2. **Deprecated C-style empty parameter list**: `int getValue(void)` compiles in C++ for C backwards compatibility, but is **deprecated**.
     - **Best Practice**: Always use empty parentheses `int getValue()` instead of `int getValue(void)`.
  3. **Void pointers (`void*`)**: Advanced feature covered in Chapter 19.

---

## Code Examples

### Example 1: Valid and Invalid Uses of `void`
```cpp
#include <iostream>

// 1. Valid & Preferred: void return type means function returns no value
void printHello()
{
    std::cout << "Hello!\n";
}

// 2. Deprecated C-style: avoid putting 'void' in the parameter list!
int getFiveDeprecated(void)
{
    return 5;
}

// 3. Preferred C++ style: empty parameter list ()
int getFive()
{
    return 5;
}

int main()
{
    // void x; // COMPILE ERROR: incomplete type 'void' is not allowed for variables!
    printHello();
    std::cout << getFive() << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Modernize and Fix the Code
Fix the compile errors and modernize the deprecated C-style syntax in the following snippet:
```cpp
#include <iostream>

void getNumber(void)
{
    return 10;
}

int main(void)
{
    void result;
    std::cout << getNumber() << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

// Fix 1: Return type must be int (not void) since it returns 10.
// Fix 2: Replace (void) parameter list with ().
int getNumber()
{
    return 10;
}

// Fix 3: Replace (void) with ().
int main()
{
    // Fix 4: Remove 'void result;' (or change to 'int result{ getNumber() };')
    int result{ getNumber() };
    std::cout << result << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 15.4% Complete (2/13 Lessons in Chapter 4: Fundamental Data Types)
[███░░░░░░░░░░░░░░░░░] 15.1% Complete (53/350 Total Lessons in Course)
```

- **What you just studied:** You completed **4.2 — Void**.
- **Remaining in this chapter:** **11 lessons** remaining in *Chapter 4: Fundamental Data Types*.
- **Remaining in entire course:** **297 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [4.3 — Object sizes and the sizeof operator](4_3_object_sizes_and_the_sizeof_operator.md)
