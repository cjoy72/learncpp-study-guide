# 16.11 — std::vector and stack behavior

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.11 — std::vector and stack behavior
> - **Chapter Progress:** `[█████████████████░░░]` **84.6%** (Lesson 11 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **64.3%** (Lesson 225 of 350 | **125** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.10 — std::vector resizing and capacity](16_10_std_vector_resizing_and_capacity.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.12 — std::vector\<bool\>](16_12_std_vector_bool.md)

---

Source: [LearnCPP 16.11](https://www.learncpp.com/cpp-tutorial/stdvector-and-stack-behavior/)

---

## Key Points

- **Stacks (LIFO)**: A container where elements are inserted and removed in **Last-In, First-Out (LIFO)** order via **push** (add to top) and **pop** (remove from top).
- **`std::vector` Stack Member Functions**:

| Member Function | Stack Operation | Behavior |
| :--- | :--- | :--- |
| **`push_back(val)`** | Push | Appends `val` to the end of the vector (increments length; reallocates if needed). |
| **`emplace_back(args...)`** | Push | Constructs element in-place at the end of the vector by forwarding constructor arguments. |
| **`pop_back()`** | Pop | Removes the last element (decrements length; returns `void`). |
| **`back()`** | Top / Peek | Returns a reference to the last element without removing it. |
| **`empty()`** | Empty check | Returns `true` if `size() == 0`. |

- **Extra Capacity on Push**: When `push_back()`/`emplace_back()` exceeds capacity, `std::vector` reallocates with **extra capacity** (e.g., 2x on GCC/Clang, 1.5x on MSVC) so subsequent pushes are amortized O(1).
- **`resize()` vs. `reserve()`**:
  - **`v.resize(N)`**: Changes **length** to `N` (and increases capacity if needed), value-initializing new elements. **Do not use `resize(N)` (or `std::vector<T> v(N)`) before pushing**, or your pushes will append *after* `N` zero-initialized elements!
  - **`v.reserve(N)`**: Changes **only capacity** (if `N > capacity()`), leaving **length unchanged**.
  - **Rule of Thumb**: Use `resize()` when accessing via **indexing**; use `reserve()` when adding elements via **stack operations (`push_back` / `emplace_back`)**.
- **`push_back()` vs. `emplace_back()` Best Practice**:
  - Prefer **`emplace_back()`** when creating a new temporary object to add to the vector (avoids creating and moving/copying a temporary) or when invoking an `explicit` constructor.
  - Prefer **`push_back()`** when the object already exists or for simple values.

---

## Code Examples

### Example 1: Using `reserve()`, `push_back()`, `back()`, and `pop_back()`
```cpp
#include <iostream>
#include <vector>

void printStack(const std::vector<int>& stack)
{
    if (stack.empty())
        std::cout << "Empty";

    for (int element : stack)
        std::cout << element << ' ';

    std::cout << "\tCapacity: " << stack.capacity() << "  Length: " << stack.size() << '\n';
}

int main()
{
    std::vector<int> stack{};
    stack.reserve(4); // Pre-allocate capacity for 4 ints without changing length (0)

    stack.push_back(1);
    stack.push_back(2);
    stack.push_back(3);
    printStack(stack);

    std::cout << "Top: " << stack.back() << '\n';

    stack.pop_back();
    printStack(stack);

    return 0;
}
```
**Output:**
```text
1 2 3 	Capacity: 4  Length: 3
Top: 3
1 2 	Capacity: 4  Length: 2
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Push and Pop Sequence
Write a program that pushes and pops values on a `std::vector<int>`, outputting the following sequence:
```text
       (Stack: empty)
Push 1 (Stack: 1)
Push 2 (Stack: 1 2)
Push 3 (Stack: 1 2 3)
Pop    (Stack: 1 2)
Push 4 (Stack: 1 2 4)
Pop    (Stack: 1 2)
Pop    (Stack: 1)
Pop    (Stack: empty)
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <vector>

void printStackValues(const std::vector<int>& v)
{
    std::cout << "\t(Stack:";

    for (auto e : v)
        std::cout << ' ' << e;

    if (v.empty())
        std::cout << " empty";

    std::cout << ")\n";
}

void pushAndPrint(std::vector<int>& v, int val)
{
    v.push_back(val);
    std::cout << "Push " << val;
    printStackValues(v);
}

void popAndPrint(std::vector<int>& v)
{
    v.pop_back();
    std::cout << "Pop ";
    printStackValues(v);
}

int main()
{
    std::vector<int> v{};

    printStackValues(v);

    pushAndPrint(v, 1);
    pushAndPrint(v, 2);
    pushAndPrint(v, 3);
    popAndPrint(v);
    pushAndPrint(v, 4);
    popAndPrint(v);
    popAndPrint(v);
    popAndPrint(v);

    return 0;
}
```
</details>

---

### Exercise 2: `resize()` vs. `reserve()` Before `push_back()`
What is the length and contents of `v` after the following code runs, and how would you fix it if you only wanted `{ 42 }` with preallocated space for 5 elements?
```cpp
std::vector<int> v{};
v.resize(5);
v.push_back(42);
```

<details>
<summary><b>Solution & Explanation</b></summary>

- After `v.resize(5)` and `v.push_back(42)`, `v` has **length `6`** and contains `{ 0, 0, 0, 0, 0, 42 }`, because `resize(5)` created 5 active zero-initialized elements!
- **Fix**: Replace `v.resize(5);` with **`v.reserve(5);`**, which sets capacity to `5` while keeping length at `0`, resulting in length `1` with `{ 42 }`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 84.6% Complete (11/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 64.3% Complete (225/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.11 — std::vector and stack behavior**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **125 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.12 — std::vector\<bool\>](16_12_std_vector_bool.md)
