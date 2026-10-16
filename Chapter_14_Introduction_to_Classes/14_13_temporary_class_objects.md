# 14.13 — Temporary class objects

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.13 — Temporary class objects
> - **Chapter Progress:** `[██████████████░░░░░░]` **72.2%** (Lesson 13 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **56.6%** (Lesson 198 of 350 | **152** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.12 — Delegating constructors](14_12_delegating_constructors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.14 — Introduction to the copy constructor](14_14_introduction_to_the_copy_constructor.md)

---

## Key Points
- A **temporary object** (anonymous / unnamed object) has no name and exists only for the duration of the full expression in which it is created.
- Temporary objects are **rvalues** and can only be used where rvalues are accepted.
- **Ways to create temporary class objects**:
  1. Explicit list initialization: `IntPair{ 5, 6 }` (creates temporary `IntPair`).
  2. Implicit conversion from brace-enclosed list: `{ 7, 8 }` when passed to a function or returned by value where the expected type is known.
  3. Returning by value from a function always produces a temporary object.
- Avoid creating temporaries with parentheses (e.g., `Foo(bar);` actually defines a variable named `bar`, and `Foo bar();` declares a function!). Stick to curly braces `{}`.
- **`static_cast` vs. explicit temporary**:
  - Prefer `static_cast<int>(c)` when converting to a fundamental type, performing a narrowing conversion, or using direct-initialization.
  - Prefer list-initialized temporary `std::string{ sv }` when converting to a class type (protects against narrowing conversions and supports multi-argument constructors).

## Code Examples

### Example 1: Passing and Returning Temporary Class Objects
```cpp
#include <iostream>

class IntPair
{
private:
    int m_x{};
    int m_y{};

public:
    IntPair(int x, int y)
        : m_x{ x }, m_y{ y }
    {}

    int x() const { return m_x; }
    int y() const { return m_y; }
};

void print(IntPair p)
{
    std::cout << "(" << p.x() << ", " << p.y() << ")\n";
}

IntPair makePair()
{
    return { 7, 8 }; // implicitly converts { 7, 8 } to temporary IntPair
}

int main()
{
    // Pass explicitly constructed temporary IntPair
    print(IntPair{ 5, 6 });

    // Pass implicitly converted temporary IntPair
    print({ 1, 2 });

    // Print temporary returned by value
    print(makePair());

    return 0;
}
```

## Exercises

### Exercise 1
Simplify the following code by eliminating unnecessary named variables using temporary objects:
```cpp
IntPair createOrigin()
{
    IntPair origin{ 0, 0 };
    return origin;
}

int main()
{
    IntPair temp{ 10, 20 };
    print(temp);
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
IntPair createOrigin()
{
    return { 0, 0 }; // or return IntPair{ 0, 0 };
}

int main()
{
    print(IntPair{ 10, 20 }); // or print({ 10, 20 });
    return 0;
}
```
**Explanation:** Since `origin` and `temp` were only used once as rvalue arguments/returns, replacing them with temporary objects makes the code cleaner and more concise.
</details>

### Exercise 2
Suppose a function `void logMessage(const std::string& msg)` takes a `const std::string&`, and you have `std::string_view sv{ "System ready" };`. Why does `logMessage(sv)` fail to compile, and what is the preferred way to pass `sv` to `logMessage`?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** `std::string_view` will not implicitly convert to `std::string` (because constructing a `std::string` is expensive). The preferred way to convert to a class type is to explicitly list-initialize a temporary `std::string`:
```cpp
logMessage(std::string{ sv });
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 72.2% Complete (13/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 56.6% Complete (198/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.13 — Temporary class objects**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **152 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.14 — Introduction to the copy constructor](14_14_introduction_to_the_copy_constructor.md)
