# 14.9 — Introduction to constructors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.9 — Introduction to constructors
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 9 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **55.4%** (Lesson 194 of 350 | **156** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.8 — The benefits of data hiding (encapsulation)](14_8_the_benefits_of_data_hiding_encapsulation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.10 — Constructor member initializer lists](14_10_constructor_member_initializer_lists.md)

---

## Key Points
- Classes with private members are non-aggregates and cannot use aggregate initialization.
- A **constructor** is a special member function automatically called after a non-aggregate class object is allocated to initialize its members and perform setup tasks.
- **Key insight**: Constructors do *not* allocate memory/create the object; the compiler allocates memory first and then calls the constructor on the uninitialized object. However, if no matching accessible constructor is found, compilation fails.
- **Constructor naming rules**:
  1. Must have the **exact same name** as the class.
  2. Has **no return type** (not even `void`).
- Constructors perform implicit conversions of arguments just like normal functions (e.g., passing `'a'` and `true` to `Foo(int, int)`).
- **Constructors must not be `const`** because they need to initialize the object's members. (`const` on a `const` object only takes effect *after* its constructor finishes executing).
- Adding a constructor to an aggregate makes it a non-aggregate.

## Code Examples

### Example 1: Basic Constructor Execution
```cpp
#include <iostream>

class Foo
{
private:
    int m_x{};
    int m_y{};

public:
    Foo(int x, int y) // constructor: same name as class, no return type
    {
        std::cout << "Foo(" << x << ", " << y << ") constructed\n";
    }

    void print() const
    {
        std::cout << "Foo(" << m_x << ", " << m_y << ")\n";
    }
};

int main()
{
    Foo foo{ 6, 7 }; // matches Foo(int, int)
    foo.print();

    return 0;
}
```

### Example 2: Constructing a Const Object
```cpp
#include <iostream>

class Something
{
private:
    int m_x{};

public:
    Something() // constructors must be non-const
    {
        m_x = 5; // allowed even when constructing a const Something!
    }

    int getX() const { return m_x; }
};

int main()
{
    const Something s{}; // invokes non-const constructor; becomes const after construction
    std::cout << s.getX() << '\n';
    return 0;
}
```

## Exercises

### Exercise 1
Why does the following code fail to compile? Identify two distinct errors in the constructor declaration.
```cpp
class Widget
{
private:
    int m_id{};

public:
    void widget(int id) const
    {
    }
};
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:**
1. It has a return type (`void`) and wrong capitalization (`widget` instead of `Widget`).
2. It is marked `const`—constructors cannot be `const`.
Correct signature: `Widget(int id)`.
</details>

### Exercise 2
What is the difference in purpose between a **constructor** and a **setter**?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** A constructor initializes an entire object at the moment of instantiation, whereas a setter assigns a new value to a single member of an already-existing object.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (9/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 55.4% Complete (194/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.9 — Introduction to constructors**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **156 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.10 — Constructor member initializer lists](14_10_constructor_member_initializer_lists.md)
