# 12.11 — Pass by address (part 2)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.11 — Pass by address (part 2)
> - **Chapter Progress:** `[██████████████░░░░░░]` **68.8%** (Lesson 11 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **46.6%** (Lesson 163 of 350 | **187** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.10 — Pass by address](12_10_pass_by_address.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.12 — Return by reference and return by address](12_12_return_by_reference_and_return_by_address.md)

---

## Key Points
- **Pass by address for "optional" arguments**: A pointer parameter defaulted to `nullptr` (e.g., `void printID(const int* id = nullptr)`) lets callers omit the argument or pass an object's address. However, **function overloading** is often a better alternative because it avoids null checks and accepts rvalues.
- **Changing what a pointer parameter points at**:
  - Passing a pointer by value copies the address into the parameter; reassigning the parameter (`ptr2 = nullptr;`) only modifies the local copy.
  - To modify the caller's pointer itself, pass the pointer **by reference** (`int*& refptr`). Note: `int&*` is illegal because you cannot have a pointer to a reference.
- **Why `0` and `NULL` are avoided**: `0` is an `int` literal and `NULL` is an implementation-defined macro (often `0` or `0L`), causing ambiguous or unintended overload resolution between `print(int)` and `print(int*)`. `nullptr` has type `std::nullptr_t` (in `<cstddef>`) and only matches pointer (or `std::nullptr_t`) parameters.
- **"There is only pass by value"**: Under the hood, pass by address copies an address by value, and compilers typically implement references using pointers.

## Code Examples

### Example 1: Passing a Pointer by Reference (`int*&`)
```cpp
#include <iostream>

void nullify(int*& refptr) // refptr is a reference to a pointer
{
    refptr = nullptr; // modifies the caller's pointer directly
}

int main()
{
    int x{ 5 };
    int* ptr{ &x };

    std::cout << "ptr is " << (ptr ? "non-null\n" : "null\n"); // non-null
    nullify(ptr);
    std::cout << "ptr is " << (ptr ? "non-null\n" : "null\n"); // null

    return 0;
}
```

### Example 2: Overload Resolution with `nullptr` vs. `0`
```cpp
#include <iostream>

void print(int x)  { std::cout << "print(int): " << x << '\n'; }
void print(int* p) { std::cout << "print(int*): " << (p ? "non-null\n" : "null\n"); }

int main()
{
    print(0);       // calls print(int)
    print(nullptr); // always calls print(int*)
    return 0;
}
```

## Exercises

### Exercise 1: Pointer Passed by Value vs. by Reference
What does the following program print?
```cpp
#include <iostream>

void switchTarget1(int* p, int& target)  { p = &target; }
void switchTarget2(int*& p, int& target) { p = &target; }

int main()
{
    int a{ 10 }, b{ 20 };
    int* ptr{ &a };

    switchTarget1(ptr, b);
    std::cout << *ptr << ' ';

    switchTarget2(ptr, b);
    std::cout << *ptr << '\n';
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
10 20
```
**Explanation:** `switchTarget1` receives a copy of `ptr`, so `p = &target` only changes the local parameter `p`. `switchTarget2` receives `ptr` by reference (`int*&`), so `p = &target` changes `ptr` in `main()` to point to `b`.
</details>

### Exercise 2: Refactoring Optional Pointer Parameter to Overloads
Refactor the following function into two overloaded functions that do not use pointers:
```cpp
void greetUser(const std::string* name = nullptr)
{
    if (name)
        std::cout << "Hello, " << *name << "!\n";
    else
        std::cout << "Hello, guest!\n";
}
```

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string_view>

void greetUser()
{
    std::cout << "Hello, guest!\n";
}

void greetUser(std::string_view name)
{
    std::cout << "Hello, " << name << "!\n";
}
```
Using overloads (and `std::string_view`) eliminates the risk of null pointer dereferences and allows passing string literals directly (`greetUser("Alice")`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 68.8% Complete (11/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 46.6% Complete (163/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.11 — Pass by address (part 2)**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **187 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.12 — Return by reference and return by address](12_12_return_by_reference_and_return_by_address.md)
