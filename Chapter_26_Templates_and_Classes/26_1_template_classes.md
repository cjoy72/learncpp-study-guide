# 26.1 — Template classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.1 — Template classes
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **14.3%** (Lesson 1 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **90.0%** (Lesson 315 of 350 | **35** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [25.x — Chapter 25 summary and quiz](../Chapter_25_Virtual_Functions/25_x_chapter_25_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.2 — Template non-type parameters](26_2_template_non_type_parameters.md)

---

Source: [LearnCPP 26.1](https://www.learncpp.com/cpp-tutorial/template-classes/)

---

## Key Points

- **Class Templates**:
  - Blueprints used to generate class types parameterized with types: `template <typename T> class Array { ... };`.
  - Member functions defined outside the class template must repeat the template parameter declaration: `template <typename T> void Array<T>::print() const { ... }`.
- **Headers Requirement**:
  - Class templates and their member definitions must reside in **header files** because the compiler must see the full implementation to instantiate code when requested.

---

## Code Examples

### Example 1: Generic Array Class Template
```cpp
#include <iostream>

template <typename T>
class Array
{
private:
    int m_length{};
    T* m_data{};

public:
    Array(int length) : m_length{ length }, m_data{ new T[length]{} } {}
    ~Array() { delete[] m_data; }

    T& operator[](int index) { return m_data[index]; }
    int getLength() const { return m_length; }
};

int main()
{
    Array<int> intArray{ 5 };
    Array<double> doubleArray{ 5 };

    intArray[0] = 42;
    doubleArray[0] = 3.14;

    std::cout << intArray[0] << " and " << doubleArray[0] << '
';
    return 0;
}
```

---

## Exercises

### Exercise 1: Pair1 Class (Official LearnCPP Quiz)
Write a templated class `Pair1` that takes a single template parameter `T` used for both values in the pair. Provide `first()` and `second()` accessors with `const` and non-`const` overloads.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

template <typename T>
class Pair1
{
private:
    T m_x{};
    T m_y{};

public:
    Pair1(const T& x, const T& y) : m_x{ x }, m_y{ y } {}

    T& first() { return m_x; }
    T& second() { return m_y; }
    const T& first() const { return m_x; }
    const T& second() const { return m_y; }
};

int main()
{
    Pair1<int> p1{ 5, 8 };
    std::cout << "Pair: " << p1.first() << ' ' << p1.second() << '
';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 14.3% Complete (1/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 90.0% Complete (315/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.1 — Template classes**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **35 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.2 — Template non-type parameters](26_2_template_non_type_parameters.md)
