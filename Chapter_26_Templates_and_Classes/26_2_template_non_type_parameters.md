# 26.2 — Template non-type parameters

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.2 — Template non-type parameters
> - **Chapter Progress:** `[██████░░░░░░░░░░░░░░]` **28.6%** (Lesson 2 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **90.3%** (Lesson 316 of 350 | **34** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.1 — Template classes](26_1_template_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.3 — Function template specialization](26_3_function_template_specialization.md)

---

Source: [LearnCPP 26.2](https://www.learncpp.com/cpp-tutorial/template-non-type-parameters/)

---

## Key Points

- **Non-Type Template Parameter (NTTP)**:
  - A template parameter that represents a **value** rather than a type:
    - `template <typename T, std::size_t N> class StaticArray { T m_data[N]; };`
- **Permitted Types**:
  - Integral types (`int`, `size_t`, `char`, `bool`), pointers, references, and literal class types (C++20). Floating-point allowed in C++20.
  - Arguments passed must be **compile-time constant expressions**!

---

## Code Examples

### Example 1: Static Fixed-Size Array Template
```cpp
#include <iostream>

template <typename T, int size>
class StaticArray
{
private:
    T m_array[size]{};

public:
    T* getArray() { return m_array; }
    T& operator[](int index) { return m_array[index]; }
};

int main()
{
    StaticArray<int, 4> intArray;
    intArray[0] = 10;
    std::cout << intArray[0] << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Runtime Arguments to NTTP
Can you pass a runtime variable `int length` from `std::cin >> length;` as the `size` template parameter to `StaticArray<int, size>`?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Non-type template arguments are evaluated during compilation and must be compile-time constant expressions.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████░░░░░░░░░░░░░░] 28.6% Complete (2/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 90.3% Complete (316/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.2 — Template non-type parameters**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **34 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.3 — Function template specialization](26_3_function_template_specialization.md)
