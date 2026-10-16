# 20.5 — Ellipsis (and why to avoid them)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.5 — Ellipsis (and why to avoid them)
> - **Chapter Progress:** `[████████████░░░░░░░░]` **62.5%** (Lesson 5 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **73.4%** (Lesson 257 of 350 | **93** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.4 — Command line arguments](20_4_command_line_arguments.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.6 — Introduction to lambdas (anonymous functions)](20_6_introduction_to_lambdas_anonymous_functions.md)

---

**Ellipsis** (`...`) allow a function to accept a variable number of arguments (`return_type fn(fixed_params, ...)`), inherited from C (`<cstdarg>`).

## Key Points

- **How Ellipsis Work (`<cstdarg>`)**:
  - Must have at least one named non-ellipsis parameter first; `...` must be the last parameter.
  - Declare `std::va_list list;`.
  - Call `va_start(list, last_named_param);` to point `list` to the first variadic argument.
  - Extract values sequentially via `va_arg(list, ExpectedType);`.
  - Clean up via `va_end(list);`.
- **Why to Avoid Ellipsis**:
  1. **Type checking is completely suspended**: Passing a `double` (`8` bytes) when `va_arg` expects `int` (`4` bytes) silently reads garbage memory.
  2. **Argument count is unknown**: Requires error-prone workarounds:
     - *Method 1*: Pass an explicit `count` parameter.
     - *Method 2*: Pass a trailing sentinel value (e.g., `-1`).
     - *Method 3*: Pass a decoder/format string (e.g., `"iiddi"` or `printf`).
- **Modern C++ Alternative**: Use `std::span` / `std::vector`, initializer lists, or type-safe **variadic templates** (parameter packs + C++17 fold expressions).

---

## Code Examples

### Example 1: Ellipsis with a Decoder String

```cpp
#include <cstdarg>
#include <iostream>
#include <string_view>

double findAverage(std::string_view decoder, ...)
{
    double sum{ 0.0 };

    std::va_list list;
    va_start(list, decoder);

    for (char code : decoder)
    {
        switch (code)
        {
        case 'i':
            sum += va_arg(list, int);
            break;
        case 'd':
            sum += va_arg(list, double);
            break;
        }
    }

    va_end(list);
    return sum / static_cast<double>(decoder.size());
}

int main()
{
    std::cout << findAverage("iiiii", 1, 2, 3, 4, 5) << '\n';       // 3
    std::cout << findAverage("iiddi", 1, 2, 3.5, 4.5, 5) << '\n';   // 3.2

    return 0;
}
```

---

## Exercises

### Exercise 1: Spot the Ellipsis Bug
What happens when `findAverage(int count, ...)` (which calls `va_arg(list, int)`) is invoked as `findAverage(3, 1.0, 2, 3)`?

<details>
<summary><b>Solution & Explanation</b></summary>

`1.0` is a `double` (8 bytes), not an `int` (4 bytes). Because ellipsis suspend type checking, the compiler allows the call without converting `1.0` to `int`. Inside `findAverage`, the first `va_arg(list, int)` reads the first 4 bytes of `1.0` as an `int`, and the second `va_arg(list, int)` reads the remaining 4 bytes of `1.0` as an `int`, producing complete garbage.
</details>

---

### Exercise 2: Replacing Ellipsis with `std::initializer_list`
Rewrite `findAverage` safely in modern C++ using `std::initializer_list<double>` so that `findAverage({ 1, 2, 3.5, 4.5, 5 })` is 100% type-safe and knows its own size.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <initializer_list>
#include <iostream>

double findAverage(std::initializer_list<double> values)
{
    if (values.size() == 0)
        return 0.0;

    double sum{ 0.0 };
    for (double v : values)
        sum += v;

    return sum / static_cast<double>(values.size());
}

int main()
{
    std::cout << findAverage({ 1, 2, 3.5, 4.5, 5 }) << '\n'; // 3.2
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████░░░░░░░░] 62.5% Complete (5/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 73.4% Complete (257/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.5 — Ellipsis (and why to avoid them)**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **93 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.6 — Introduction to lambdas (anonymous functions)](20_6_introduction_to_lambdas_anonymous_functions.md)
