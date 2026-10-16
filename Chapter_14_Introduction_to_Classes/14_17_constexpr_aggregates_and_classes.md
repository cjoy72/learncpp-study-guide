# 14.17 — Constexpr aggregates and classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.17 — Constexpr aggregates and classes
> - **Chapter Progress:** `[███████████████████░]` **94.4%** (Lesson 17 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **57.7%** (Lesson 202 of 350 | **148** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.16 — Converting constructors and the explicit keyword](14_16_converting_constructors_and_the_explicit_keyword.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.x — Chapter 14 summary and quiz](14_x_chapter_14_summary_and_quiz.md)

---

## Key Points
- **Constexpr member functions**: Marking a member function `constexpr` allows it to be evaluated at either compile-time or runtime.
- **Literal type**: A type that can be used for a `constexpr` object (includes scalar types, references, most aggregates, and classes with at least one `constexpr` constructor).
- **Aggregates** implicitly support `constexpr`, so `constexpr Pair p{ 5, 6 };` works out of the box if `Pair` is an aggregate struct.
- **Non-aggregate classes** must have a **`constexpr` constructor** to be literal types and be instantiated as `constexpr` objects.
- Implicitly defined constructors are `constexpr` if possible; explicitly defaulted constructors must be explicitly marked `constexpr` (`constexpr Foo() = default;`).
- **C++14 note**: `constexpr` member functions are **not** implicitly `const` in C++14+. If a `constexpr` member function does not modify the object, you must mark it both `constexpr` and `const` (e.g., `constexpr int greater() const`).
- A `constexpr` non-const member function can modify members of a non-const local object inside a `constexpr` function executing at compile-time!

## Code Examples

### Example 1: Constexpr Class with Constexpr Constructor and Member Functions
```cpp
#include <iostream>

class Pair
{
private:
    int m_x{};
    int m_y{};

public:
    constexpr Pair(int x, int y)
        : m_x{ x }, m_y{ y }
    {
    }

    constexpr int greater() const // both constexpr and const
    {
        return (m_x > m_y ? m_x : m_y);
    }

    constexpr const int& getX() const { return m_x; }
};

int main()
{
    constexpr Pair p{ 5, 6 };        // requires constexpr constructor
    std::cout << p.greater() << '\n';

    constexpr int g{ p.greater() };  // evaluated at compile-time
    std::cout << g << '\n';

    return 0;
}
```

## Exercises

### Exercise 1
Why does the following code fail to compile, and what two changes are needed to fix it?
```cpp
class Rectangle
{
private:
    int m_w{};
    int m_h{};
public:
    Rectangle(int w, int h) : m_w{ w }, m_h{ h } {}
    int area() const { return m_w * m_h; }
};

int main()
{
    constexpr Rectangle r{ 4, 5 };
    constexpr int a{ r.area() };
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:**
1. `Rectangle(int w, int h)` must be marked `constexpr` so `Rectangle` is a literal type and `r` can be `constexpr`.
2. `area() const` must be marked `constexpr` (`constexpr int area() const`) so `r.area()` can be evaluated at compile-time to initialize `constexpr int a`.
</details>

### Exercise 2
In the signature `constexpr const int& getX() const`, explain what each of the three `const`/`constexpr` keywords means.

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:**
1. `constexpr`: The member function can be evaluated at compile-time (or runtime).
2. `const int&`: The return type is a reference to a `const int` (caller cannot modify `m_x` through the reference).
3. Rightmost `const`: The member function itself is `const` (does not modify the implicit object and can be called on `const` objects).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 94.4% Complete (17/18 Lessons in Chapter 14: Introduction to Classes)
[████████████░░░░░░░░] 57.7% Complete (202/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.17 — Constexpr aggregates and classes**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **148 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.x — Chapter 14 summary and quiz](14_x_chapter_14_summary_and_quiz.md)
