# 11.7 — Function template instantiation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.7 — Function template instantiation
> - **Chapter Progress:** `[█████████████░░░░░░░]` **63.6%** (Lesson 7 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **40.9%** (Lesson 143 of 350 | **207** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.6 — Function templates](11_6_function_templates.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.8 — Function templates with multiple template types](11_8_function_templates_with_multiple_template_types.md)

---

Source: [LearnCPP 11.7](https://www.learncpp.com/cpp-tutorial/function-template-instantiation/)

---

## Key Points

- **Function Template Instantiation**: The process where the compiler clones a primary function template and replaces template parameters (`T`) with actual types (`int`, `double`) to generate a callable **function instance** (or **specialization**).
  - **Implicit instantiation** happens automatically when a function template is called.
  - A template is instantiated at most once per unique type combination in each translation unit (and not at all if never called).
- **3 Ways to Call a Function Template**:
  1. `max<int>(1, 2)`: Explicit template argument (`int`); non-template overloads are ignored.
  2. `max<>(1, 2)`: **Template argument deduction** deduces `int`; non-template overloads are ignored.
  3. `max(1, 2)`: **Normal call syntax (Preferred!)**. Considers both template and non-template overloads, and **prefers an equally viable non-template function** over a template instance!
- **Mixing Template and Non-Template Parameters**:
  - `template <typename T> int someFcn(T x, double y)` allows `x` to be any type while `y` is always `double`.
- **Important Pitfalls**:
  - **Compile errors inside instantiated functions**: `addOne(std::string{"hi"})` instantiates `std::string + 1`, which fails to compile.
  - **Semantic nonsense that compiles**: `addOne("Hello")` (`const char* + 1`) compiles via pointer arithmetic and prints `"ello"`! Can forbid with `template <> const char* addOne(const char*) = delete;`.
  - **`static` local variables in function templates**: Each instantiated specialization (`fn<int>` vs `fn<double>`) gets its **own separate copy** of any `static` local variable!

---

## Code Examples

### Example 1: Template vs Non-Template Preference & Independent `static` Locals
```cpp
#include <iostream>

template <typename T>
void print(T x)
{
    static int callCount{ 0 };
    std::cout << "Template #" << ++callCount << ": " << x << '\n';
}

void print(bool x)
{
    std::cout << "Non-template bool: " << std::boolalpha << x << '\n';
}

int main()
{
    print(10);         // Template<int> #1: 10
    print(20);         // Template<int> #2: 20
    print(3.14);       // Template<double> #1: 3.14 (separate static callCount!)

    print(true);       // Calls non-template print(bool) -> true
    print<>(true);     // Forces template print<bool>(bool) #1: 1
    print<bool>(true); // Forces template print<bool>(bool) #2: 1

    return 0;
}
```

---

## Exercises

### Exercise 1: Predict the Output of Template vs Non-Template Calls
What does the following program print?
```cpp
#include <iostream>

template <typename T>
void show(T x)
{
    std::cout << "T: " << x << '\n';
}

void show(int x)
{
    std::cout << "int: " << x << '\n';
}

int main()
{
    show(5);
    show<>(5);
    show<int>(5);
    show('a');
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```text
int: 5
T: 5
T: 5
T: a
```
**Explanation:**
- `show(5)` uses normal call syntax; both `show(int)` and `show<int>(int)` are exact matches, so the non-template `show(int)` is preferred.
- `show<>(5)` and `show<int>(5)` use `<>`, which tells the compiler to consider only template overloads.
- `show('a')` prefers instantiating an exact match `show<char>(char)` from the template over promoting `'a'` to `int` for `show(int)`.
</details>

---

### Exercise 2: Static Local Variables Across Instantiations
How many distinct `static int counter` variables are created in the program below, and what is the final output?
```cpp
#include <iostream>

template <typename T>
int nextId(T)
{
    static int counter{ 0 };
    return ++counter;
}

int main()
{
    std::cout << nextId(1) << ' ' << nextId(2) << ' '
              << nextId(1.0) << ' ' << nextId('a') << '\n';
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**3 distinct `static int counter` variables** are created (one each for `nextId<int>`, `nextId<double>`, and `nextId<char>`).
**Output:** `1 2 1 1`
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 63.6% Complete (7/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 40.9% Complete (143/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.7 — Function template instantiation**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **207 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.8 — Function templates with multiple template types](11_8_function_templates_with_multiple_template_types.md)
