# 11.2 — Function overload differentiation

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 11.2 — Function overload differentiation
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **18.2%** (Lesson 2 of 11 in *Chapter 11: Function Overloading and Function Templates*)
> - **Overall Course Progress:** `[████████░░░░░░░░░░░░]` **39.4%** (Lesson 138 of 350 | **212** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [11.1 — Introduction to function overloading](11_1_introduction_to_function_overloading.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 11: Function Overloading and Function Templates](README.md) &nbsp;|&nbsp; ➡️ **Next:** [11.3 — Function overload resolution and ambiguous matches](11_3_function_overload_resolution_and_ambiguous_matches.md)

---

Source: [LearnCPP 11.2](https://www.learncpp.com/cpp-tutorial/function-overload-differentiation/)

---

## Key Points

- **How Overloaded Functions Are Differentiated**:
  - **Number of parameters**: **Yes** (`add(int, int)` vs `add(int, int, int)`).
  - **Type of parameters**: **Yes** (`add(int, int)` vs `add(int, double)` vs `add(double, int)`).
  - **Return type**: **NO!** Two functions with the same name and parameter types cannot differ only by return type (`int getRandomValue()` vs `double getRandomValue()` is a compile error).
- **What Does NOT Differentiate Parameter Types**:
  1. **Typedefs and Type Aliases**: Since `using Age = int;` is not a distinct type, `void print(int)` and `void print(Age)` are identical declarations and will fail to compile if both are defined.
  2. **`const` on Pass-by-Value Parameters**: `void print(int)` and `void print(const int)` have identical signatures (top-level `const` is ignored on value parameters).
- **Type Signature (Signature)**: The parts of a function header used for overload differentiation: function name, number of parameters, parameter types, and (for member functions) function-level qualifiers (`const`/`volatile`/ref-qualifiers). Does **not** include the return type.
- **Name Mangling**: Under the hood, the compiler alters ("mangles") each function's compiled symbol name to encode its parameter types (e.g., `__fcn_v` vs `__fcn_i`) so the linker sees unique names.

---

## Code Examples

### Example 1: Valid vs Invalid Overload Differentiation
```cpp
#include <iostream>

// VALID overloads: differentiated by parameter count and parameter types
int add(int x, int y) { return x + y; }
int add(int x, int y, int z) { return x + y + z; }
double add(int x, double y) { return x + y; }
double add(double x, int y) { return x + y; }

// INVALID overloads (commented out so program compiles):
using MyInt = int;
// int add(MyInt x, MyInt y) { return x + y; }      // Error: MyInt is just int
// int add(const int x, const int y) { return x+y; } // Error: top-level const ignored on value params
// double add(int x, int y) { return x + y; }       // Error: differs only by return type

int main()
{
    std::cout << add(1, 2) << '\n';
    std::cout << add(1, 2, 3) << '\n';
    std::cout << add(1, 2.5) << '\n';
    std::cout << add(2.5, 1) << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Which Overloads Are Differentiated?
Given `void process(int x);`, state whether each declaration below is a **valid differentiated overload** or a **redeclaration / compile error** if both are defined:
1. `void process(const int x);`
2. `int process(int x);`
3. `using Score = int; void process(Score x);`
4. `void process(int x, int y);`
5. `void process(double x);`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Not differentiated**: Top-level `const` on a pass-by-value parameter is ignored.
2. **Compile error**: Return type is not part of a function's signature and cannot differentiate overloads.
3. **Not differentiated**: `Score` is a type alias for `int`, not a distinct type.
4. **Valid overload**: Differentiated by number of parameters (2 vs 1).
5. **Valid overload**: Differentiated by parameter type (`double` vs `int`).
</details>

---

### Exercise 2: Why Return Type Is Excluded from Signatures
Explain in 1–2 sentences why C++ does not allow overloading based solely on return type (e.g., `int getVal();` and `double getVal();`).

<details>
<summary><b>Solution & Explanation</b></summary>

If you call `getVal();` as a standalone statement (discarding the return value) or inside a complex expression, the compiler cannot determine which overload you intended to call from the call site alone. Excluding the return type guarantees that overload resolution depends solely on the arguments passed at the call site.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 18.2% Complete (2/11 Lessons in Chapter 11: Function Overloading and Function Templates)
[████████░░░░░░░░░░░░] 39.4% Complete (138/350 Total Lessons in Course)
```

- **What you just studied:** You completed **11.2 — Function overload differentiation**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 11: Function Overloading and Function Templates*.
- **Remaining in entire course:** **212 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [11.3 — Function overload resolution and ambiguous matches](11_3_function_overload_resolution_and_ambiguous_matches.md)
