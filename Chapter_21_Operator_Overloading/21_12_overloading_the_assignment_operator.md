# 21.12 — Overloading the assignment operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.12 — Overloading the assignment operator
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 12 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[████████████████░░░░]` **77.7%** (Lesson 272 of 350 | **78** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.11 — Overloading typecasts](21_11_overloading_typecasts.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.13 — Shallow vs. deep copying](21_13_shallow_vs_deep_copying.md)

---

Source: [LearnCPP 21.12](https://www.learncpp.com/cpp-tutorial/overloading-the-assignment-operator/)

---

## Key Points

- **Assignment Operator (`operator=`)**:
  - Called when assigning an existing object to another existing object: `a = b;`.
  - Contrast with copy constructor: called when initializing a *new* object (`Type a = b;`).
- **Must Be a Member Function**:
  - `operator=` must be a member function.
  - Return type should be `Type&`, returning `*this` to support assignment chaining (`a = b = c;`).
- **Self-Assignment Guard**:
  - Always check for self-assignment (`if (this == &other) return *this;`) before releasing internal dynamic resources!

---

## Code Examples

### Example 1: Overloading `operator=` with Self-Assignment Check
```cpp
#include <iostream>

class DynamicInt
{
private:
    int* m_ptr{};

public:
    DynamicInt(int val = 0) : m_ptr{ new int{ val } } {}

    ~DynamicInt() { delete m_ptr; }

    // Overloaded assignment operator
    DynamicInt& operator=(const DynamicInt& other)
    {
        if (this == &other) // Self-assignment check!
            return *this;

        // Clean existing resource and copy new
        delete m_ptr;
        m_ptr = new int{ *other.m_ptr };

        return *this;
    }

    int get() const { return *m_ptr; }
};

int main()
{
    DynamicInt a{ 10 };
    DynamicInt b{ 20 };
    a = b;
    std::cout << a.get() << '
'; // 20
    return 0;
}
```

---

## Exercises

### Exercise 1: Copy Constructor vs. Assignment Operator
Which function is called in each line below?
```cpp
Fraction a{ 1, 2 };
Fraction b = a;  // Line 1
Fraction c;
c = a;           // Line 2
```

<details>
<summary><b>Solution & Explanation</b></summary>

- **Line 1 (`Fraction b = a;`)**: Calls the **copy constructor** because `b` is being created.
- **Line 2 (`c = a;`)**: Calls the **overloaded assignment operator** (`operator=`) because `c` already exists.
</details>

---

### Exercise 2: Danger of Missing Self-Assignment Check
What catastrophic error happens in `DynamicInt::operator=` if `a = a;` is executed without a self-assignment check?

<details>
<summary><b>Solution & Explanation</b></summary>

Without the check, `delete m_ptr;` deletes the object's own allocated memory. Then, `new int{ *other.m_ptr }` tries to read from `other.m_ptr`, which was just deleted! This reads from deallocated memory (use-after-free), producing undefined behavior.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (12/16 Lessons in Chapter 21: Operator Overloading)
[████████████████░░░░] 77.7% Complete (272/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.12 — Overloading the assignment operator**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **78 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.13 — Shallow vs. deep copying](21_13_shallow_vs_deep_copying.md)
