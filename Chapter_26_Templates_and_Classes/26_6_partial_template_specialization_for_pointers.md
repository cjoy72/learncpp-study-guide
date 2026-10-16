# 26.6 — Partial template specialization for pointers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.6 — Partial template specialization for pointers
> - **Chapter Progress:** `[█████████████████░░░]` **85.7%** (Lesson 6 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **91.4%** (Lesson 320 of 350 | **30** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.5 — Partial template specialization](26_5_partial_template_specialization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.x — Chapter 26 summary and quiz](26_x_chapter_26_summary_and_quiz.md)

---

Source: [LearnCPP 26.6](https://www.learncpp.com/cpp-tutorial/partial-template-specialization-for-pointers/)

---

## Key Points

- **Pointer Specialization**:
  - A special case of partial specialization where the template parameter is matched when it is a pointer:
    - Primary: `template <typename T> class Storage { T m_val; };`
    - Pointer Partial Specialization: `template <typename T> class Storage<T*> { T* m_val; };`
- **Benefit**:
  - Allows handling pointer types uniquely (e.g. performing deep copies or printing `*m_val` instead of raw hex pointer addresses).

---

## Code Examples

### Example 1: Custom Behavior for Pointer Types
```cpp
#include <iostream>

template <typename T>
class Storage
{
private:
    T m_value{};
public:
    Storage(T val) : m_value{ val } {}
    void print() const { std::cout << m_value << '
'; }
};

// Partial specialization for pointer types T*:
template <typename T>
class Storage<T*>
{
private:
    T* m_value{};
public:
    Storage(T* val) : m_value{ val } {}
    // Dereferences pointer when printing!
    void print() const
    {
        if (m_value)
            std::cout << *m_value << '
';
    }
};

int main()
{
    int x{ 5 };
    Storage<int> s1{ x };
    Storage<int*> s2{ &x };

    s1.print(); // 5
    s2.print(); // 5 (prints dereferenced value, not hex address!)
    return 0;
}
```

---

## Exercises

### Exercise 1: Destructor Responsibility
If `Storage<T*>` allocates memory or takes ownership, what must its destructor do that `Storage<T>` does not?

<details>
<summary><b>Solution & Explanation</b></summary>

If `Storage<T*>` owns dynamically allocated memory passed to it, its destructor must call `delete m_value;` to free the memory.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████████░░░] 85.7% Complete (6/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 91.4% Complete (320/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.6 — Partial template specialization for pointers**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **30 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.x — Chapter 26 summary and quiz](26_x_chapter_26_summary_and_quiz.md)
