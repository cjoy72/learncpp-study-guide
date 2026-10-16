# 23.6 — Container classes

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.6 — Container classes
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 6 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[█████████████████░░░]` **82.9%** (Lesson 290 of 350 | **60** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.5 — Dependencies](23_5_dependencies.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.7 — std::initializer_list](23_7_std_initializer_list.md)

---

Source: [LearnCPP 23.6](https://www.learncpp.com/cpp-tutorial/container-classes/)

---

## Key Points

- **Container Classes**:
  - Classes designed to hold and organize a collection of other elements (e.g. `IntArray`, `std::vector`, `std::list`).
- **Value vs. Reference Containers**:
  - Value containers store copies of elements (composition).
  - Reference containers store pointers/references to elements (aggregation/association).
- **Core Operations**:
  - Creation, destruction, resizing, inserting elements, removing elements, indexing (`operator[]`), querying length (`getLength()`).

---

## Code Examples

### Example 1: Custom Dynamic Integer Array Container
```cpp
#include <cassert>
#include <iostream>

class IntArray
{
private:
    int m_length{};
    int* m_data{};

public:
    IntArray(int length = 0) : m_length{ length }
    {
        assert(length >= 0);
        if (length > 0)
            m_data = new int[length]{};
    }

    ~IntArray() { delete[] m_data; }

    int& operator[](int index)
    {
        assert(index >= 0 && index < m_length);
        return m_data[index];
    }

    int getLength() const { return m_length; }
};

int main()
{
    IntArray array{ 5 };
    for (int i{ 0 }; i < array.getLength(); ++i)
        array[i] = i * 10;

    std::cout << "array[3] = " << array[3] << '
'; // 30
    return 0;
}
```

---

## Exercises

### Exercise 1: Resizing Invariant
When resizing an existing dynamic array container to a larger size, what steps must be taken to avoid leaking memory?

<details>
<summary><b>Solution & Explanation</b></summary>

1. Allocate a new larger memory block.
2. Copy/move elements from the old array into the new block.
3. Delete the old memory block.
4. Update the internal pointer and length member variables.
</details>

---

### Exercise 2: Self-Assignment in Containers
Why must a container's `operator=` protect against assigning an array to itself?

<details>
<summary><b>Solution & Explanation</b></summary>

If an array deletes its existing data buffer before checking `this == &other`, it will delete its own memory before copying, leaving it filled with deleted garbage.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (6/8 Lessons in Chapter 23: Object Relationships)
[█████████████████░░░] 82.9% Complete (290/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.6 — Container classes**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **60 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.7 — std::initializer_list](23_7_std_initializer_list.md)
