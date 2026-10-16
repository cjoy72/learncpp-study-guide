# 11.x — Chapter 11 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.x — Chapter 11 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 11 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **42.0%** (Lesson 147 of 350 | **203** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.10 — Using function templates in multiple files](11_10_using_function_templates_in_multiple_files.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [F.1 — Constexpr functions](../Chapter_F_Constexpr_Functions/F_1_constexpr_functions.md)

---

Source: [LearnCPP 11.x](https://www.learncpp.com/cpp-tutorial/chapter-11-summary-and-quiz/)

---

## Chapter 11 Quick Reference Summary

| Topic | Key Takeaway |
| :--- | :--- |
| **Function Overloading** | Multiple functions with the same name in the same scope, differentiated by **number** or **types** of parameters. Return type, type aliases, and top-level `const` on value parameters do **not** differentiate overloads. |
| **Overload Resolution** | Step 1: Exact match / trivial conversions $\to$ Step 2: Numeric promotions $\to$ Step 3: Numeric conversions $\to$ Step 4: User-defined conversions $\to$ Step 5: Ellipsis. Multiple matches in the same step = **ambiguous match** error. |
| **Deleting Functions** | `void foo(char) = delete;` forbids calling an overload. Participates in all overload resolution steps. `template <typename T> void foo(T) = delete;` blocks all non-exact types. |
| **Default Arguments** | `void fn(int x, int y = 10);`. Must be rightmost parameters. Put in the **forward declaration (header)**, never in both declaration and definition. Not part of signature, but can cause ambiguous calls. |
| **Function Templates** | `template <typename T> T max(T x, T y)`. Generates instantiated functions on demand. Normal call `max(1, 2)` prefers non-template exact matches; `max<>(1, 2)` or `max<int>(1, 2)` only considers templates. Each specialization gets its own `static` local variables. |
| **Multiple Template Types** | `template <typename T, typename U> auto max(T x, U y)` or C++20 abbreviated template `auto max(auto x, auto y)`. Template argument deduction does *not* do implicit type conversions. |
| **Non-Type Template Params** | `template <int N>` or C++17 `template <auto N>`. Placeholder for a `constexpr` value so it can be used in compile-time contexts (`static_assert`, array sizes). |
| **Templates in Headers** | Define function templates in header (`.h`) files. Template definitions and implicitly `inline` template instantiations are exempt from single-file ODR limits. |

---

## Official LearnCPP Chapter 11 Quiz

### Quiz Question 1: Overload Resolution & Ambiguity

#### 1a) What is the output of this program and why?
```cpp
#include <iostream>

void print(int x)
{
    std::cout << "int " << x << '\n';
}

void print(double x)
{
    std::cout << "double " << x << '\n';
}

int main()
{
    short s { 5 };
    print(s);

    return 0;
}
```

#### 1b) Why won’t the following compile?
```cpp
#include <iostream>

void print()
{
    std::cout << "void\n";
}

void print(int x=0)
{
    std::cout << "int " << x << '\n';
}

void print(double x)
{
    std::cout << "double " << x << '\n';
}

int main()
{
    print(5.0f);
    print();

    return 0;
}
```

#### 1c) Why won’t the following compile?
```cpp
#include <iostream>

void print(long x)
{
    std::cout << "long " << x << '\n';
}

void print(double x)
{
    std::cout << "double " << x << '\n';
}

int main()
{
    print(5);

    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 1a, 1b, 1c)</b></summary>

- **1a)** Output: **`int 5`**. Converting a `short` to an `int` is a **numeric promotion** (Step 2), whereas converting a `short` to a `double` is a **numeric conversion** (Step 3). The compiler favors numeric promotions over numeric conversions.
- **1b)** Because parameters with default arguments aren’t counted when resolving a zero-argument call, the compiler can’t tell whether `print()` should resolve to `print()` or `print(int x = 0)` (**ambiguous function call**).
- **1c)** The literal `5` is an `int`. Converting an `int` to a `long` or to a `double` are both **numeric conversions** (Step 3), so the compiler cannot determine which overload is a better match (**ambiguous function call**).
</details>

---

### Quiz Question 2: Writing `add()`, `mult()`, and `sub()` Function Templates

#### Step #1: Write a function template named `add()` that allows the users to add 2 values of the same type so the following program prints `5` and `4.6`:
```cpp
#include <iostream>

// write your add function template here

int main()
{
	std::cout << add(2, 3) << '\n';
	std::cout << add(1.2, 3.4) << '\n';

	return 0;
}
```

#### Step #2: Write a function template named `mult()` that allows the user to multiply one value of any type (first parameter) and an integer (second parameter). The second parameter should not be a template type. The function should return the same type as the first parameter (`6` and `3.6`):
```cpp
#include <iostream>

// write your mult function template here

int main()
{
	std::cout << mult(2, 3) << '\n';
	std::cout << mult(1.2, 3) << '\n';

	return 0;
}
```

#### Step #3: Write a function template named `sub()` that allows the user to subtract two values of different types (`1`, `1.5`, and `2.5`):
```cpp
#include <iostream>

// write your sub function template here

int main()
{
	std::cout << sub(3, 2) << '\n';
	std::cout << sub(3.5, 2) << '\n';
	std::cout << sub(4, 1.5) << '\n';

	return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 2 — Steps 1, 2, 3)</b></summary>

**Step #1 Solution:**
```cpp
#include <iostream>

template <typename T>
T add(T x, T y)
{
	return x + y;
}

int main()
{
	std::cout << add(2, 3) << '\n';
	std::cout << add(1.2, 3.4) << '\n';

	return 0;
}
```

**Step #2 Solution:**
```cpp
#include <iostream>

template <typename T>
T mult(T x, int y)
{
	return x * y;
}

int main()
{
	std::cout << mult(2, 3) << '\n';
	std::cout << mult(1.2, 3) << '\n';

	return 0;
}
```

**Step #3 Solution:**
```cpp
#include <iostream>

template <typename T, typename U>
auto sub(T x, U y)
{
	return x - y;
}

// Or in C++20 using an abbreviated function template:
// auto sub(auto x, auto y) { return x - y; }

int main()
{
	std::cout << sub(3, 2) << '\n';
	std::cout << sub(3.5, 2) << '\n';
	std::cout << sub(4, 1.5) << '\n';

	return 0;
}
```
</details>

---

### Quiz Question 3: Function Template Instantiation & `static` Locals
What is the output of this program and why?
```cpp
#include <iostream>

template <typename T>
int count(T)
{
    static int c { 0 };
    return ++c;
}

int main()
{
    std::cout << count(1) << '\n';
    std::cout << count(1) << '\n';
    std::cout << count(2.3) << '\n';
    std::cout << count<double>(1) << '\n';
    
    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 3)</b></summary>

**Output:**
```text
1
2
1
2
```

**Explanation:**
- `count(1)` instantiates `count<int>(int)` and calls it, incrementing its `static int c` to `1`.
- The second `count(1)` calls the existing `count<int>(int)` instance, incrementing its `c` to `2`.
- `count(2.3)` instantiates a separate function `count<double>(double)` with its own independent `static int c`, returning `1`.
- `count<double>(1)` explicitly calls `count<double>(double)` (implicitly converting `1` to `1.0`), incrementing `count<double>`'s `c` to `2`.
</details>

---

### Quiz Question 4: Template vs Non-Template Call Resolution
What is the output of this program?
```cpp
#include <iostream>

int foo(int n)
{
    return n + 10;
}

template <typename T>
int foo(T n)
{
    return n;
}

int main()
{
    std::cout << foo(1) << '\n';      // #1

    short s { 2 };
    std::cout << foo(s) << '\n';      // #2
    
    std::cout << foo<int>(4) << '\n'; // #3

    std::cout << foo<int>(s) << '\n'; // #4

    std::cout << foo<>(6) << '\n';    // #5
    
    return 0;
}
```

<details>
<summary><b>Solution & Explanation (Question 4)</b></summary>

**Output:**
```text
11
2
4
2
6
```

**Explanation:**
- **#1 (`foo(1)`)**: Both `foo(int)` and `foo<int>(int)` are exact matches, and normal call syntax prefers the non-template function `foo(int)` (`1 + 10 = 11`).
- **#2 (`foo(s)`)**: `foo(int)` requires a numeric promotion (`short` $\to$ `int`), whereas the template can instantiate an **exact match** `foo<short>(short)`. Exact match wins (`2`).
- **#3 (`foo<int>(4)`)**: Explicit `<int>` only considers the template `foo<int>(int)` (`4`).
- **#4 (`foo<int>(s)`)**: Explicit `<int>` calls `foo<int>(int)` and promotes `s` to `int` (`2`).
- **#5 (`foo<>(6)`)**: Empty angled brackets `<>` only consider template overloads, calling `foo<int>(int)` (`6`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (11/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 42.0% Complete (147/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.x — Chapter 11 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **203 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [F.1 — Constexpr functions](../Chapter_F_Constexpr_Functions/F_1_constexpr_functions.md)
