# 26.4 — Class template specialization

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 26.4 — Class template specialization
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 4 of 7 in *Chapter 26: Templates and Classes*)
> - **Overall Course Progress:** `[██████████████████░░]` **90.9%** (Lesson 318 of 350 | **32** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [26.3 — Function template specialization](26_3_function_template_specialization.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 26: Templates and Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [26.5 — Partial template specialization](26_5_partial_template_specialization.md)

---

Source: [LearnCPP 26.4](https://www.learncpp.com/cpp-tutorial/class-template-specialization/)

---

## Key Points

- **Full Class Template Specialization**:
  - Overrides the entire class layout and implementation for a specific type:
    - `template <> class Storage<bool> { ... };`
  - Real-world example: `std::vector<bool>` is fully specialized to pack 8 booleans into a single byte of memory.
- **Independence**:
  - A specialized class template does **not inherit** any member variables or member functions from the primary template; its interface must be written entirely from scratch.

---

## Code Examples

### Example 1: Specializing a Storage Class for `bool`
```cpp
#include <iostream>
#include <cstdint>

// Primary class template:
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

// Full specialization for bool:
template <>
class Storage<bool>
{
private:
    std::uint8_t m_value{};
public:
    Storage(bool val) : m_value{ static_cast<std::uint8_t>(val ? 1 : 0) } {}
    void print() const { std::cout << (m_value ? "true" : "false") << '
'; }
};

int main()
{
    Storage<int> sInt{ 42 };
    Storage<bool> sBool{ true };

    sInt.print();  // 42
    sBool.print(); // true
    return 0;
}
```

---

## Exercises

### Exercise 1: Are Members Inherited in Specializations?
If the primary class template has a member function `void reset()`, does a full specialization `template <> class Storage<double>` automatically have `reset()`?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Specializing a class template replaces the entire class definition. Any member functions, types, or variables needed in the specialization must be explicitly defined inside the specialization.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 57.1% Complete (4/7 Lessons in Chapter 26: Templates and Classes)
[██████████████████░░] 90.9% Complete (318/350 Total Lessons in Course)
```

- **What you just studied:** You completed **26.4 — Class template specialization**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 26: Templates and Classes*.
- **Remaining in entire course:** **32 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [26.5 — Partial template specialization](26_5_partial_template_specialization.md)
