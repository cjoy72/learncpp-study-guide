# 14.15 — Class initialization and copy elision

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.15 — Class initialization and copy elision
> - **Chapter Progress:** `[█████████████████░░░]` **83.3%** (Lesson 15 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 200 of 350 | **150** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.14 — Introduction to the copy constructor](14_14_introduction_to_the_copy_constructor.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.16 — Converting constructors and the explicit keyword](14_16_converting_constructors_and_the_explicit_keyword.md)

---

## Key Points
- All 6 initialization forms work on classes: default (`Foo f1;`), value (`Foo f2{};`), copy (`Foo f3 = 3;`), direct (`Foo f4(4);`), direct-list (`Foo f5{ 5 };`), and copy-list (`Foo f6 = { 6 };`).
- **Three key differences between initialization forms**:
  1. List initialization (`{}`) disallows narrowing conversions.
  2. Copy initialization (`=` and `= {}`) only considers non-explicit constructors.
  3. List initialization prioritizes matching list constructors (`std::initializer_list`) over other constructors.
- **Copy elision**: A compiler optimization that removes unnecessary copying of objects (e.g., rewriting `Something s{ Something{ 5 } };` into `Something s{ 5 };`).
- Copy elision is **exempt from the "as-if" rule**: the compiler can elide copy constructor calls even if the copy constructor has side effects (like printing)! Never put side effects in a copy constructor.
- **Mandatory copy elision (C++17)**: In C++17+, elision is mandatory when initializing an object from a temporary of the same type or returning a temporary by value (RVO). Mandatory elision works even if the copy constructor is `= delete`d! Optional elision (like NRVO, returning a named local variable) still requires an accessible copy/move constructor.

## Code Examples

### Example 1: Mandatory and Optional Copy Elision (RVO vs. NRVO)
```cpp
#include <iostream>

class Something
{
public:
    Something() = default;
    Something(const Something&)
    {
        std::cout << "Copy constructor called\n";
    }
};

Something rvo()
{
    return Something{}; // C++17 mandatory copy elision (RVO)
}

Something nrvo()
{
    Something s{};
    return s;           // optional copy elision (NRVO)
}

int main()
{
    std::cout << "Initializing s1\n";
    Something s1{ rvo() };  // mandatory elision: 0 copies guaranteed in C++17+

    std::cout << "Initializing s2\n";
    Something s2{ nrvo() }; // optional elision: usually 0 copies on modern compilers

    return 0;
}
```

## Exercises

### Exercise 1
Why is it dangerous to increment a global counter (e.g., `++g_totalObjects;`) inside a copy constructor to track how many objects exist?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** Because copy elision is exempt from the as-if rule, the compiler may elide calls to the copy constructor depending on the C++ standard version, compiler, and optimization flags. Thus `++g_totalObjects;` may or may not execute, changing the observable behavior of the program.
</details>

### Exercise 2
In C++17 or newer, will `Something s{ Something{} };` compile if `Something(const Something&) = delete;`? What about `Something s1{}; Something s2{ s1 };`?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:**
- `Something s{ Something{} };` **will compile** in C++17+ because initializing from a temporary of the same type undergoes **mandatory copy elision**, which does not require an accessible copy constructor.
- `Something s2{ s1 };` **will fail to compile** because `s1` is an lvalue, requiring an actual call to the deleted copy constructor.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 83.3% Complete (15/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 57.1% Complete (200/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.15 — Class initialization and copy elision**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **150 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.16 — Converting constructors and the explicit keyword](14_16_converting_constructors_and_the_explicit_keyword.md)
