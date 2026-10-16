# 15.5 — Class templates with member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.5 — Class templates with member functions
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **45.5%** (Lesson 5 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **59.4%** (Lesson 208 of 350 | **142** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.4 — Introduction to destructors](15_4_introduction_to_destructors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.6 — Static member variables](15_6_static_member_variables.md)

---

Source: [LearnCPP 15.5](https://www.learncpp.com/cpp-tutorial/class-templates-with-member-functions/)

---

## Key Points

- **Member Functions in Class Templates**:
  - Can be defined inside the class template body (automatically inline).
  - Can be defined outside the class template body: Requires repeating the template parameter declaration (`template <typename T>`) and qualifying with `ClassName<T>::`.
- **Header Files Requirement**:
  - Because templates are compiled when instantiated, all member function definitions of a class template **must be visible in the header file** where the template is declared, not in a separate `.cpp` file.

---

## Code Examples

### Example 1: Defining Member Function Outside Class Template
```cpp
#include <iostream>

template <typename T>
class Storage
{
private:
    T m_value{};

public:
    Storage(T val) : m_value{ val } {}
    void print() const; // Declaration
};

// Out-of-class member definition:
template <typename T>
void Storage<T>::print() const
{
    std::cout << "Value: " << m_value << '
';
}

int main()
{
    Storage sInt{ 42 };
    Storage sDouble{ 3.14 };

    sInt.print();
    sDouble.print();

    return 0;
}
```

---

## Exercises

### Exercise 1: Out-of-Class Template Member Definition (Official LearnCPP Quiz)
Write a class template `Triad` with 3 private members `m_a`, `m_b`, `m_c` with independent type parameters `T`, `U`, `V`. Define constructor and out-of-class `print()` member function.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

template <typename T, typename U, typename V>
class Triad
{
private:
    T m_a{};
    U m_b{};
    V m_c{};

public:
    Triad(const T& a, const U& b, const V& c)
        : m_a{ a }, m_b{ b }, m_c{ c } {}

    void print() const;
};

template <typename T, typename U, typename V>
void Triad<T, U, V>::print() const
{
    std::cout << '[' << m_a << ", " << m_b << ", " << m_c << "]
";
}
```
</details>

---

### Exercise 2: Why Keep Template Member Definitions in Headers?
Why will placing member function definitions of a class template in a separate `.cpp` file cause linker errors?

<details>
<summary><b>Solution & Explanation</b></summary>

The compiler instantiates template code only when it encounters code that uses it with concrete types. If definitions are in a `.cpp` file, other translation units including only the header cannot see the template definition to instantiate the required member functions, leading to unresolved external symbol linker errors.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 45.5% Complete (5/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 59.4% Complete (208/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.5 — Class templates with member functions**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **142 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.6 — Static member variables](15_6_static_member_variables.md)
