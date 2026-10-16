# 20.1 — Function Pointers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 20.1 — Function Pointers
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 1 of 8 in *Chapter 20: Functions*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **72.3%** (Lesson 253 of 350 | **97** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.x — Chapter 19 Comprehensive Exercises](../Chapter_19_Dynamic_Allocation/19_x_chapter_19_comprehensive_exercises.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 20: Functions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [20.2 — The stack and the heap](20_2_the_stack_and_the_heap.md)

---

A **function pointer** holds the memory address of executable code (a function) rather than a data variable.

## Key Points

- **Raw Function Pointer Syntax**:
  - Non-const: `int (*fcnPtr)(int, double);` (parentheses around `*fcnPtr` are required!).
  - Const pointer: `int (*const fcnPtr)(int, double);`.
- **Assigning & Calling**:
  - Functions implicitly convert to function pointers (`int (*fp)(){ foo };` or `&foo`), and can be set to `nullptr`.
  - Call via implicit dereference `fp(5)` (preferred) or explicit dereference `(*fp)(5)`. Always check `if (fp)` before calling if it might be `nullptr`.
  - **Note**: Default arguments are resolved at compile time and **do not work** when calling through a function pointer (resolved at runtime).
- **Callback Functions**: Passing a function pointer as an argument to another function lets the caller customize behavior (e.g., passing `ascending` or `descending` to `selectionSort`).
- **Cleaner Syntax**:
  - **Type Alias**: `using ValidateFcn = bool(*)(int, int);`
  - **`std::function`** (in `<functional>`): `std::function<bool(int, int)>` stores any callable object matching the signature.

---

## Code Examples

### Example 1: Customizing Selection Sort with Function Pointers

```cpp
#include <iostream>
#include <utility>

bool ascending(int x, int y) { return x > y; }
bool descending(int x, int y) { return x < y; }

using ComparisonFcn = bool(*)(int, int);

void selectionSort(int* array, int size, ComparisonFcn compare = ascending)
{
    if (!array || !compare)
        return;

    for (int start{ 0 }; start < size - 1; ++start)
    {
        int best{ start };
        for (int curr{ start + 1 }; curr < size; ++curr)
        {
            if (compare(array[best], array[curr]))
                best = curr;
        }
        std::swap(array[start], array[best]);
    }
}

int main()
{
    int arr[]{ 3, 7, 9, 5, 6, 1, 8, 2, 4 };

    selectionSort(arr, 9, descending);
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\n';

    selectionSort(arr, 9); // uses default ascending
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1a–1e: Function Pointer Calculator)
Write a basic integer calculator using function pointers:
- **1a)** Ask the user for two `int` inputs and a mathematical operation (`'+'`, `'-'`, `'*'`, `'/'`), validating the operation in a loop.
- **1b)** Write `add()`, `subtract()`, `multiply()`, and `divide()` taking `(int, int)` and returning `int`.
- **1c)** Create a type alias `using ArithmeticFunction = std::function<int(int, int)>;` (include `<functional>`).
- **1d)** Write `ArithmeticFunction getArithmeticFunction(char op)` returning the matching function pointer.
- **1e)** Call `getArithmeticFunction(op)` in `main()`, invoke the returned function on the inputs, and print the result.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <functional>
#include <iostream>

int getInteger()
{
    std::cout << "Enter an integer: ";
    int x{};
    std::cin >> x;
    return x;
}

char getOperation()
{
    char op{};
    do
    {
        std::cout << "Enter an operation ('+', '-', '*', '/'): ";
        std::cin >> op;
    } while (op != '+' && op != '-' && op != '*' && op != '/');

    return op;
}

int add(int x, int y) { return x + y; }
int subtract(int x, int y) { return x - y; }
int multiply(int x, int y) { return x * y; }
int divide(int x, int y) { return x / y; }

using ArithmeticFunction = std::function<int(int, int)>;

ArithmeticFunction getArithmeticFunction(char op)
{
    switch (op)
    {
    case '+': return &add;
    case '-': return &subtract;
    case '*': return &multiply;
    case '/': return &divide;
    }
    return nullptr;
}

int main()
{
    int x{ getInteger() };
    char op{ getOperation() };
    int y{ getInteger() };

    ArithmeticFunction fcn{ getArithmeticFunction(op) };
    if (fcn)
        std::cout << x << ' ' << op << ' ' << y << " = " << fcn(x, y) << '\n';

    return 0;
}
```
</details>

---

### Exercise 2: Disambiguating Overloads with Function Pointers
Given `void log(int x)` and `void log(int x, int level = 1)`, calling `log(42)` directly is ambiguous. Show how to call the single-parameter `void log(int)` overload using a function pointer.

<details>
<summary><b>Solution & Explanation</b></summary>

Default arguments are ignored by function pointers, so casting or assigning to `void(*)(int)` selects the exact 1-parameter overload:

```cpp
#include <iostream>

void log(int x) { std::cout << "log(int): " << x << '\n'; }
void log(int x, int level = 1) { std::cout << "log(int, int): " << x << ", " << level << '\n'; }

int main()
{
    void (*logOne)(int){ log };
    logOne(42); // unambiguously calls log(int)

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (1/8 Lessons in Chapter 20: Functions)
[██████████████░░░░░░] 72.3% Complete (253/350 Total Lessons in Course)
```

- **What you just studied:** You completed **20.1 — Function Pointers**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 20: Functions*.
- **Remaining in entire course:** **97 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [20.2 — The stack and the heap](20_2_the_stack_and_the_heap.md)
