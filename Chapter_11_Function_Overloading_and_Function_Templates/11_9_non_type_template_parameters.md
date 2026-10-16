# 11.9 — Non-type template parameters

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.9 — Non-type template parameters
> - **Chapter Progress:** `[████████████████░░░░]` **81.8%** (Lesson 9 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **41.4%** (Lesson 145 of 350 | **205** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.8 — Function templates with multiple template types](11_8_function_templates_with_multiple_template_types.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.10 — Using function templates in multiple files](11_10_using_function_templates_in_multiple_files.md)

---

Source: [LearnCPP 11.9](https://www.learncpp.com/cpp-tutorial/non-type-template-parameters/)

---

## Key Points

- **Non-Type Template Parameter (NTTP)**: A template parameter with a **fixed type** that acts as a placeholder for a **`constexpr` value** passed as a template argument (e.g., `std::bitset<8>`).
  ```cpp
  template <int N> // N is an int non-type template parameter
  void print()
  {
      std::cout << N << '\n';
  }
  ```
- **Allowed NTTP Types**:
  - Integral types (`int`, `std::size_t`, `char`, `bool`, etc.)
  - Enumeration types
  - `std::nullptr_t`
  - Pointers or references to objects, functions, or member functions
  - Floating-point types (since **C++20**) and literal class types (since **C++20**)
- **Naming Convention**: Use `N` for `int` non-type template parameters.
- **Why Use Non-Type Template Parameters?**
  - Function parameters **cannot be `constexpr`** (even in `constexpr` or `consteval` functions!).
  - When a function needs a compile-time constant expression inside its body (e.g., for `static_assert`, array sizes, or `if constexpr`), pass the value as a **non-type template parameter** (`getSqrt<5.0>()`).
- **`auto` Non-Type Template Parameters (C++17)**:
  - `template <auto N>` automatically deduces the type of the non-type template parameter from the argument (`print<5>()` deduces `int`, `print<'c'>()` deduces `char`).

---

## Code Examples

### Example 1: Compile-Time Validation with `static_assert` and `template <auto N>`
```cpp
#include <cmath>
#include <iostream>

template <double D> // C++20 floating-point non-type template parameter
double getSqrt()
{
    static_assert(D >= 0.0, "getSqrt(): D must be non-negative");

    if constexpr (D >= 0.0)
        return std::sqrt(D);

    return 0.0;
}

template <auto N> // C++17 deduced non-type template parameter
void printValue()
{
    std::cout << N << '\n';
}

int main()
{
    std::cout << getSqrt<9.0>() << '\n'; // 3
    // getSqrt<-5.0>();                  // Compile error: static_assert failed!

    printValue<42>();                    // N deduced as int (42)
    printValue<'x'>();                   // N deduced as char ('x')

    return 0;
}
```

---

## Exercises

### Exercise 1: Compile-Time Factorial with Non-Type Template Parameter (Official LearnCPP Quiz #1)
Write a `constexpr` function template with a non-type template parameter that returns the factorial of the template argument. The following program should fail to compile when it reaches `factorial<-3>()`.
```cpp
// define your factorial() function template here

int main()
{
    static_assert(factorial<0>() == 1);
    static_assert(factorial<3>() == 6);
    static_assert(factorial<5>() == 120);

    factorial<-3>(); // should fail to compile

    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
template <int N>
constexpr int factorial()
{
    static_assert(N >= 0);

    int product { 1 };
    for (int i { 2 }; i <= N; ++i)
        product *= i;

    return product;
}

int main()
{
    static_assert(factorial<0>() == 1);
    static_assert(factorial<3>() == 6);
    static_assert(factorial<5>() == 120);

    factorial<-3>(); // should fail to compile

    return 0;
}
```
**Explanation:** Because `N` is a non-type template parameter, it is a constant expression and can be checked at compile time with `static_assert(N >= 0);`. When `factorial<-3>()` is instantiated, the `static_assert` triggers a compile error.
</details>

---

### Exercise 2: Ambiguity with Overloaded Non-Type Template Parameters
Why do both calls in `main()` below fail to compile with an ambiguous match error, and how can you replace both overloads with a single C++17 template?
```cpp
#include <iostream>

template <int N>
void show() { std::cout << N << '\n'; }

template <char N>
void show() { std::cout << N << '\n'; }

int main()
{
    show<5>();
    show<'c'>();
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Why it fails:** Unlike normal function overload resolution, non-type template arguments allow integral promotions/conversions without prioritizing exact matches over conversions. Since `5` can convert to `char` and `'c'` can promote to `int`, both `show<int>` and `show<char>` match both calls!

**Fix with C++17 `template <auto N>`:**
```cpp
#include <iostream>

template <auto N>
void show()
{
    std::cout << N << '\n';
}

int main()
{
    show<5>();   // instantiates show<5>() with int
    show<'c'>(); // instantiates show<'c'>() with char
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.8% Complete (9/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 41.4% Complete (145/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.9 — Non-type template parameters**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **205 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.10 — Using function templates in multiple files](11_10_using_function_templates_in_multiple_files.md)
