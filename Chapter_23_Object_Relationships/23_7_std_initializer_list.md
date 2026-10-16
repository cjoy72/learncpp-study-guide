# 23.7 — std::initializer_list

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.7 — std::initializer_list
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 7 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[█████████████████░░░]` **83.1%** (Lesson 291 of 350 | **59** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.6 — Container classes](23_6_container_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.x — Chapter 23 summary and quiz](23_x_chapter_23_summary_and_quiz.md)

---

Source: [LearnCPP 23.7](https://www.learncpp.com/cpp-tutorial/stdinitializer_list/)

---

## Key Points

- **`std::initializer_list<T>` (`<initializer_list>`)**:
  - A lightweight proxy object that provides access to an array of `const T` objects.
  - Automatically constructed when an initializer list `{ val1, val2, ... }` is passed to a constructor or function accepting it.
- **Constructor Priority**:
  - If a class defines an initializer_list constructor (`Class(std::initializer_list<T>)`), the compiler **strongly prefers** it over all other constructors when uniform brace-initialization `{}` is used!
- **Container Support**:
  - Adding an initializer list constructor allows custom container classes to be initialized with natural list syntax:
    - `IntArray arr{ 5, 4, 3, 2, 1 };`

---

## Code Examples

### Example 1: Adding Initializer List Constructor
```cpp
#include <cassert>
#include <initializer_list>
#include <iostream>

class IntArray
{
private:
    int m_length{};
    int* m_data{};

public:
    IntArray(std::initializer_list<int> list)
        : m_length{ static_cast<int>(list.size()) }, m_data{ new int[list.size()] }
    {
        int count{ 0 };
        for (int element : list)
        {
            m_data[count++] = element;
        }
    }

    ~IntArray() { delete[] m_data; }

    int operator[](int index) const { return m_data[index]; }
};

int main()
{
    IntArray arr{ 11, 22, 33, 44 };
    std::cout << arr[2] << '
'; // 33
    return 0;
}
```

---

## Exercises

### Exercise 1: Constructor Preference Trap
Given `std::vector<int> v1(5);` and `std::vector<int> v2{5};`, what are the sizes and contents of each?

<details>
<summary><b>Solution & Explanation</b></summary>

- `v1(5)`: Invokes `explicit vector(size_type count)`, creating a vector with **5 elements all initialized to 0**.
- `v2{5}`: Invokes `vector(std::initializer_list<int>)`, creating a vector with **1 element containing the value 5**.
</details>

---

### Exercise 2: Immutability of Elements
Can you modify elements inside a `std::initializer_list<int>` directly?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Elements in a `std::initializer_list` are always `const`. You can only read or copy them out into your container.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (7/8 Lessons in Chapter 23: Object Relationships)
[█████████████████░░░] 83.1% Complete (291/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.7 — std::initializer_list**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **59 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.x — Chapter 23 summary and quiz](23_x_chapter_23_summary_and_quiz.md)
