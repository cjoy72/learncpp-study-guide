# 10.7 — Typedefs and type aliases

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 10.7 — Typedefs and type aliases
> - **Chapter Progress:** `[██████████████░░░░░░]` **70.0%** (Lesson 7 of 10 in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **38.0%** (Lesson 133 of 350 | **217** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [10.6 — Explicit type conversion (casting) and static_cast](10_6_explicit_type_conversion_casting_and_static_cast.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 10: Type Conversion, Type Aliases, and Type Deduction](README.md) &nbsp;|&nbsp; ➡️ **Next:** [10.8 — Type deduction for objects using the auto keyword](10_8_type_deduction_for_objects_using_the_auto_keyword.md)

---

Source: [LearnCPP 10.7](https://www.learncpp.com/cpp-tutorial/typedefs-and-type-aliases/)

---

## Key Points

- **Type Alias (`using`)**: Creates a new identifier for an existing type:
  ```cpp
  using Distance = double;
  Distance miles{ 3.4 }; // miles has type double
  ```
- **Naming Convention**: Start your type aliases with a **capital letter** and **no suffix** (e.g., `Distance`, `PrintError`). Avoid `_t` (reserved by POSIX) or `_type`.
- **Not a Distinct Type (Not Type-Safe!)**: A type alias is 100% interchangeable with its underlying type and other aliases of the same type (`using Miles = long; using Speed = long; miles = speed;` compiles without error).
- **Scoping**: Follows normal identifier scope rules (block scope if defined inside a function; global file scope if defined in a header or global namespace).
- **`typedef` (Legacy)**: Older C syntax (`typedef double Distance;`). **Prefer `using` type aliases over `typedef`**, especially for complex types like function pointers (`using FcnType = int(*)(double, char);` vs `typedef int (*FcnType)(double, char);`).
- **When to Use Type Aliases**:
  1. **Platform-independent coding** (e.g., `<cstdint>`'s `std::int8_t`, `std::int32_t`; note `std::int8_t` aliases `signed char`, so `std::cout` prints it as a character!).
  2. **Simplifying complex types** (e.g., `using VectPairSI = std::vector<std::pair<std::string, int>>;`).
  3. **Documenting meaning** (e.g., `using TestScore = int;` used across many functions).
  4. **Easier maintenance** when an underlying type might change later.

---

## Code Examples

### Example 1: Using Type Aliases for Readability and Complex Types
```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

using Distance = double;
using VectPairSI = std::vector<std::pair<std::string, int>>;

void printDistance(Distance distance)
{
    std::cout << distance << " miles\n";
}

int main()
{
    Distance d{ 26.2 };
    printDistance(d);

    VectPairSI scores{ { "Alice", 95 }, { "Bob", 88 } };
    std::cout << scores[0].first << ": " << scores[0].second << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Convert Return Type to Type Alias (Official LearnCPP Quiz #1)
Given the following function prototype:
```cpp
int printData();
```
Convert the `int` return value to a type alias named `PrintError`. Include both the type alias statement and the updated function prototype.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
using PrintError = int;

PrintError printData();
```
**Explanation:** `using PrintError = int;` defines `PrintError` as a type alias for `int`, which can then be used as the return type of `printData()` to document what the returned integer represents.
</details>

---

### Exercise 2: Convert Legacy `typedef`s to Modern Type Aliases
Rewrite the following `typedef` declarations as `using` type aliases:
```cpp
typedef unsigned long ulong;
typedef int (*Comparator)(int, int);
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
using Ulong = unsigned long; // Or: using ulong = unsigned long;
using Comparator = int(*)(int, int);
```
**Explanation:** With `using`, the alias name always appears clearly on the left side of `=`, and the underlying type appears on the right.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 70.0% Complete (7/10 Lessons in Chapter 10: Type Conversion, Type Aliases, and Type Deduction)
[████████░░░░░░░░░░░░] 38.0% Complete (133/350 Total Lessons in Course)
```

- **What you just studied:** You completed **10.7 — Typedefs and type aliases**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 10: Type Conversion, Type Aliases, and Type Deduction*.
- **Remaining in entire course:** **217 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [10.8 — Type deduction for objects using the auto keyword](10_8_type_deduction_for_objects_using_the_auto_keyword.md)
