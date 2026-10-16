# 14.4 — Const class objects and const member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.4 — Const class objects and const member functions
> - **Chapter Progress:** `[████░░░░░░░░░░░░░░░░]` **22.2%** (Lesson 4 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **54.0%** (Lesson 189 of 350 | **161** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.3 — Member functions](14_3_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.5 — Public and private members and access specifiers](14_5_public_and_private_members_and_access_specifiers.md)

---

## Key Points
- Class objects can be made `const` (or `constexpr`) and must be initialized at creation.
- Modifying data members of a `const` object or calling a **non-const member function** on a `const` object is a compile error.
- **Const member function**: Appending `const` after the parameter list (e.g., `void print() const`) guarantees the function will not modify the implicit object or call non-const member functions on it.
- Const member functions can still modify local variables, non-const parameters, and call non-member functions.
- **Best practice**: Make any member function that does not modify the object's state `const`, so it can be called on both `const` and non-const objects (especially objects passed by `const` reference!).
- Constructors cannot be made `const`.
- You can overload a member function on `const` vs. non-`const` (rarely needed, mostly when return values differ in constness).

## Code Examples

### Example 1: Const Member Functions and Pass by Const Reference
```cpp
#include <iostream>

struct Date
{
    int year{};
    int month{};
    int day{};

    void incrementDay()
    {
        ++day;
    }

    void print() const // const member function
    {
        std::cout << year << '/' << month << '/' << day << '\n';
    }
};

void doSomething(const Date& date)
{
    date.print(); // ok: date is const, and print() is a const member function
}

int main()
{
    Date today{ 2020, 10, 14 }; // non-const object
    today.incrementDay();
    today.print();              // ok: const member functions work on non-const objects

    const Date fixedDate{ 2025, 1, 1 };
    fixedDate.print();          // ok: const object calling const member function
    doSomething(today);

    return 0;
}
```

### Example 2: Overloading on Const
```cpp
#include <iostream>

struct Something
{
    void print()       { std::cout << "non-const\n"; }
    void print() const { std::cout << "const\n"; }
};

int main()
{
    Something s1{};
    s1.print(); // calls print()

    const Something s2{};
    s2.print(); // calls print() const

    return 0;
}
```

## Exercises

### Exercise 1
Why does the following code fail to compile, and how do you fix it?
```cpp
#include <iostream>

struct Point
{
    int x{};
    int y{};
    void print() { std::cout << x << ", " << y << '\n'; }
};

void render(const Point& p)
{
    p.print();
}

int main()
{
    Point pt{ 3, 4 };
    render(pt);
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct Point
{
    int x{};
    int y{};
    void print() const { std::cout << x << ", " << y << '\n'; } // added const
};

void render(const Point& p)
{
    p.print();
}

int main()
{
    Point pt{ 3, 4 };
    render(pt);
    return 0;
}
```
**Explanation:** In `render(const Point& p)`, `p` is a `const` reference, so the compiler disallows calling non-const member function `print()`. Adding `const` to `void print() const` fixes the error.
</details>

### Exercise 2
Update `IntPair` from Lesson 14.3 (`print()` and `isEqual()`) to follow `const` best practices for both member functions and parameters.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct IntPair
{
    int first{};
    int second{};

    void print() const
    {
        std::cout << "Pair(" << first << ", " << second << ")\n";
    }

    bool isEqual(const IntPair& a) const
    {
        return (first == a.first) && (second == a.second);
    }
};

int main()
{
    const IntPair p1{ 1, 2 };
    const IntPair p2{ 3, 4 };

    p1.print();
    std::cout << std::boolalpha << p1.isEqual(p2) << '\n';
    return 0;
}
```
**Explanation:** Both `print()` and `isEqual()` do not modify the implicit object, so they should be marked `const`. Passing `a` by `const IntPair&` avoids copying and accepts `const` arguments.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████░░░░░░░░░░░░░░░░] 22.2% Complete (4/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 54.0% Complete (189/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.4 — Const class objects and const member functions**.
- **Remaining in this chapter:** **14 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **161 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.5 — Public and private members and access specifiers](14_5_public_and_private_members_and_access_specifiers.md)
