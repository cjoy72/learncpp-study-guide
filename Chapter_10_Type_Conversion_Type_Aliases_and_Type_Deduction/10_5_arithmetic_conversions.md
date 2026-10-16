# 10.5 — Arithmetic conversions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.5 — Arithmetic conversions
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 5 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **37.4%** (Lesson 131 of 350 | **219** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.4 — Narrowing conversions, list initialization, and constexpr initializers](10_4_narrowing_conversions_list_initialization_and_constexpr_initializers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.6 — Explicit type conversion (casting) and static_cast](10_6_explicit_type_conversion_casting_and_static_cast.md)

---

Source: [LearnCPP 10.5](https://www.learncpp.com/cpp-tutorial/arithmetic-conversions/)

---

## Key Points

- **Usual Arithmetic Conversions**: When binary operators require operands of the same type, C++ implicitly converts one or both operands to a matching **common type**.
- **Operators Requiring Matching Operand Types**:
  - Binary arithmetic: `+`, `-`, `*`, `/`, `%`
  - Binary relational: `<`, `>`, `<=`, `>=`, `==`, `!=`
  - Binary bitwise: `&`, `^`, `|`
  - Conditional operator `?:` (second and third operands)
- **Type Rank Hierarchy (Highest to Lowest)**:
  1. `long double`
  2. `double`
  3. `float`
  4. `long long`
  5. `long`
  6. `int`
- **Conversion Rules**:
  - **Step 1**: If one operand is floating-point and the other is integral, convert the integral operand to the floating-point type. Otherwise, apply **integral promotions** to both integral operands (so `bool`, `char`, `short` become `int`).
  - **Step 2**:
    - If both operands have the same signedness, convert the lower-rank operand to the higher-rank operand's type.
    - **Signed/Unsigned Mixing Rules**:
      1. If the unsigned operand's rank $\ge$ the signed operand's rank, convert the signed operand to the **unsigned** operand's type! (e.g., `int` + `unsigned int` $\to$ `unsigned int`).
      2. Else if the signed type can represent all values of the unsigned type, convert unsigned to signed.
      3. Else convert both to the unsigned version of the signed operand's type.
- **Danger of Mixing Signed and Unsigned**: `5u - 10` converts `-10` to `unsigned int`, wrapping around to `4294967291`! Similarly, `(-3 < 5u)` evaluates to `false`!
- **`std::common_type_t<T, U>`** (in `<type_traits>`): Evaluates to the common type of `T` and `U`.

---

## Code Examples

### Example 1: Integral Promotion and Signed/Unsigned Pitfalls in Expressions
```cpp
#include <iostream>
#include <type_traits>
#include <typeinfo>

int main()
{
    // 1. int + double -> double
    int i{ 2 };
    double d{ 3.5 };
    std::cout << typeid(i + d).name() << ": " << (i + d) << '\n'; // double: 5.5

    // 2. short + short -> promoted to int!
    short a{ 4 };
    short b{ 5 };
    static_assert(std::is_same_v<decltype(a + b), int>);
    std::cout << "short + short has type int: " << (a + b) << '\n'; // 9

    // 3. Dangerous signed/unsigned mixing!
    std::cout << "5u - 10 = " << (5u - 10) << '\n'; // Wraps to 4294967291 (32-bit)
    std::cout << std::boolalpha << "(-3 < 5u) = " << (-3 < 5u) << '\n'; // false!

    return 0;
}
```

---

## Exercises

### Exercise 1: Determine the Common Type and Value
For each expression below (assuming 32-bit `int` and `unsigned int`), determine the **resulting type** and **value**:
1. `2 + 3.5f`
2. `short{ 10 } + short{ 20 }`
3. `10u - 15`
4. `-1 > 1u`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Type**: `float`, **Value**: `5.5f` (`int 2` is converted to `float 2.0f`).
2. **Type**: `int`, **Value**: `30` (both `short` operands undergo integral promotion to `int` before addition).
3. **Type**: `unsigned int`, **Value**: `4294967291` (`int 15` converts to `unsigned int`, and `-5` wraps modulo $2^{32}$).
4. **Type**: `bool`, **Value**: `true` (`-1` converts to `unsigned int` `4294967295u`, which is greater than `1u`!).
</details>

---

### Exercise 2: Using `std::common_type_t`
Write a `static_assert` program using `<type_traits>` (`std::common_type_t` and `std::is_same_v`) to verify the common type of `(char, short)` and `(int, unsigned int)`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <type_traits>

int main()
{
    // Both char and short promote to int
    static_assert(std::is_same_v<std::common_type_t<char, short>, int>);

    // Same rank, different sign -> unsigned int wins
    static_assert(std::is_same_v<std::common_type_t<int, unsigned int>, unsigned int>);

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (5/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[███████░░░░░░░░░░░░░] 37.4% Complete (131/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.5 — Arithmetic conversions**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **219 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.6 — Explicit type conversion (casting) and static_cast](10_6_explicit_type_conversion_casting_and_static_cast.md)
