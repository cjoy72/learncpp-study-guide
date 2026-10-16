# 20.4 — Command line arguments

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.4 — Command line arguments
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 4 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **73.1%** (Lesson 256 of 350 | **94** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [20.3 — Recursion](20_3_recursion.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.5 — Ellipsis (and why to avoid them)](20_5_ellipsis_and_why_to_avoid_them.md)

---

**Command line arguments** are optional C-style strings passed by the operating system to `main()` when a program is launched, allowing scripts, other programs, or users to supply inputs at startup.

## Key Points

- **Signature**: `int main(int argc, char* argv[])` (or `int main(int argc, char** argv)`).
  - **`argc` (argument count)**: Number of arguments passed. Always $\ge 1$ because `argv[0]` is the program's own invocation path/name.
  - **`argv` (argument values/vectors)**: Array of `char*` C-style strings of length `argc`. (Cannot use range-based `for` because `argv` is a decayed pointer).
- **Converting Numeric Arguments**: Command line arguments are always strings (`char*`). Use `std::stringstream` (in `<sstream>`) to safely parse numbers:
  ```cpp
  std::stringstream convert{ argv[1] };
  int val{};
  if (!(convert >> val)) val = 0; // handle parse failure
  ```
- **OS Quoting Rules**: Spaces separate arguments unless enclosed in double quotes (`"Hello world!"` becomes a single argument). Literal double quotes can be escaped as `\"`.

---

## Code Examples

### Example 1: Listing Arguments & Parsing an Integer with `std::stringstream`

```cpp
#include <iostream>
#include <sstream>

int main(int argc, char* argv[])
{
    std::cout << "There are " << argc << " arguments:\n";
    for (int i{ 0 }; i < argc; ++i)
        std::cout << i << ": " << argv[i] << '\n';

    if (argc <= 1)
    {
        std::cout << "Usage: " << (argv[0] ? argv[0] : "<program>") << " <number>\n";
        return 0;
    }

    std::stringstream convert{ argv[1] };
    int myInt{};
    if (!(convert >> myInt))
        myInt = 0;

    std::cout << "Parsed integer doubled: " << myInt * 2 << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1: Command Line Adder
Write a program `int main(int argc, char* argv[])` that sums all numeric command-line arguments passed after the program name (e.g., `./adder 10 25 -5` prints `Sum: 30`). Ignore or report any non-numeric arguments.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <sstream>

int main(int argc, char* argv[])
{
    int sum{ 0 };

    for (int i{ 1 }; i < argc; ++i)
    {
        std::stringstream ss{ argv[i] };
        int val{};
        if (ss >> val)
            sum += val;
        else
            std::cerr << "Skipping invalid number: " << argv[i] << '\n';
    }

    std::cout << "Sum: " << sum << '\n';
    return 0;
}
```
</details>

---

### Exercise 2: OS Argument Parsing Quiz
If you run `MyProg "New York" \"Boston\"` from the terminal, what is `argc`, and what are `argv[1]`, `argv[2]`, and `argv[3]`?

<details>
<summary><b>Solution & Explanation</b></summary>

- `argc` is `3` (program name + 2 arguments).
- `argv[0]`: `"MyProg"` (or full path)
- `argv[1]`: `"New York"` (double quotes group the space-separated words into one argument)
- `argv[2]`: `"\"Boston\""` (escaped quotes are passed as literal characters)
- `argv[3]`: `nullptr` (out of bounds for valid arguments)
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (4/8 Lessons in Chapter 20: Functions)
[███████████████░░░░░] 73.1% Complete (256/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.4 — Command line arguments**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **94 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.5 — Ellipsis (and why to avoid them)](20_5_ellipsis_and_why_to_avoid_them.md)
