# 11.6 — Function templates

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.6 — Function templates
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **54.5%** (Lesson 6 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **40.6%** (Lesson 142 of 350 | **208** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.5 — Default arguments](11_5_default_arguments.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.7 — Function template instantiation](11_7_function_template_instantiation.md)

---

Source: [LearnCPP 11.6](https://www.learncpp.com/cpp-tutorial/function-templates/)

---

## Key Points

- **Why Templates?** Writing identical overloaded functions for `int`, `double`, `long`, etc., violates DRY (Don't Repeat Yourself) and can't anticipate future user-defined types.
- **Function Template (Primary Template)**: A stencil/pattern used by the compiler to generate overloaded functions (**instantiated functions**) for any actual types needed.
- **Creating a Function Template**:
  1. Replace specific types with **type template parameters** (placeholder types like `T`).
  2. Precede the function with a **template parameter declaration**: `template <typename T>` (prefer `typename` over `class`, though they mean the same thing here).
  ```cpp
  template <typename T>
  T max(T x, T y)
  {
      return (x < y) ? y : x;
  }
  ```
- **Scope of `template <typename T>`**: Strictly limited to the single function template (or class template) that immediately follows it.
- **Naming Template Parameters**:
  - Use single capital letters (`T`, `U`, `V`) for trivial placeholder types representing "any reasonable type".
  - Use descriptive capitalized names (`Allocator` or `TAllocator`) when the type must satisfy specific requirements.

---

## Code Examples

### Example 1: Defining Generic `max` and `swapValues` Function Templates
```cpp
#include <iostream>

template <typename T>
T max(T x, T y)
{
    return (x < y) ? y : x;
}

template <typename T>
T square(T x)
{
    return x * x;
}

int main()
{
    std::cout << max(3, 7) << '\n';       // 7
    std::cout << max(4.2, 1.9) << '\n';   // 4.2
    std::cout << square(5) << '\n';       // 25
    std::cout << square(2.5) << '\n';     // 6.25

    return 0;
}
```

---

## Exercises

### Exercise 1: Blueprints as Templates (Official LearnCPP Quiz #1)
Describe why construction blueprints are a type of template.

<details>
<summary><b>Solution & Explanation</b></summary>

A construction blueprint is a document that describes the structure of a building. Using a single blueprint, construction crews can erect many buildings with an identical structure, while varying the specific material types used for each building (such as brick vs vinyl siding) at the time each building is actually constructed.
</details>

---

### Exercise 2: Convert a Normal Function into a Function Template
Convert the following `clampMin` function into a function template using a type template parameter `T`:
```cpp
int clampMin(int value, int minVal)
{
    return (value < minVal) ? minVal : value;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
template <typename T>
T clampMin(T value, T minVal)
{
    return (value < minVal) ? minVal : value;
}
```
**Explanation:** Every occurrence of `int` is replaced with placeholder type `T`, preceded by the template parameter declaration `template <typename T>`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 54.5% Complete (6/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 40.6% Complete (142/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.6 — Function templates**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **208 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.7 — Function template instantiation](11_7_function_template_instantiation.md)
