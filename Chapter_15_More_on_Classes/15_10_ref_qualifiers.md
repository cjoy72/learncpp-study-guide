# 15.10 — Ref-qualifiers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.10 — Ref-qualifiers
> - **Chapter Progress:** `[██████████████████░░]` **90.9%** (Lesson 10 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **60.9%** (Lesson 213 of 350 | **137** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.9 — Friend classes and friend member functions](15_9_friend_classes_and_friend_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.x — Chapter 15 summary and quiz](15_x_chapter_15_summary_and_quiz.md)

---

Source: [LearnCPP 15.10](https://www.learncpp.com/cpp-tutorial/ref-qualifiers/)

---

## Key Points

- **Ref-Qualifiers (C++11)**:
  - Suffix attached to member function declarations (`&` or `&&`) to overload member functions based on whether the calling object is an **lvalue** or an **rvalue**.
- **The Problem**:
  - Calling a getter returning a `const std::string&` on a temporary (rvalue) object can produce a dangling reference if the temporary is destroyed at statement end.
- **Usage**:
  - `&`: Member function can only be called on lvalue objects.
  - `&&`: Member function can only be called on rvalue (temporary) objects, allowing moving data out of temporaries efficiently.

---

## Code Examples

### Example 1: Ref-Qualifying Getters
```cpp
#include <iostream>
#include <string>

class User
{
private:
    std::string m_name{ "Guest" };

public:
    // Called when *this is an lvalue: returns const reference (no copy)
    const std::string& getName() const & { return m_name; }

    // Called when *this is an rvalue (temporary): moves name out!
    std::string getName() && { return std::move(m_name); }
};

int main()
{
    User u{};
    std::cout << u.getName() << '
'; // Calls lvalue overload (&)

    // Calls rvalue overload (&&) on temporary User{}:
    std::string tempName = User{}.getName();
    std::cout << tempName << '
';

    return 0;
}
```

---

## Exercises

### Exercise 1: Purpose of `&&` Ref-Qualifier
Why provide an `&&` ref-qualified version of a getter member function?

<details>
<summary><b>Solution & Explanation</b></summary>

When called on an rvalue (temporary object) that is about to be destroyed anyway, an `&&` ref-qualified member function can move (`std::move`) internal resources directly out of the temporary to the caller, avoiding unnecessary deep copies.
</details>

---

### Exercise 2: Syntax Placement
Where is the ref-qualifier placed in a member function declaration with `const`?

<details>
<summary><b>Solution & Explanation</b></summary>

Directly **after** the `const` qualifier: e.g., `const std::string& getData() const &;`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 90.9% Complete (10/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 60.9% Complete (213/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.10 — Ref-qualifiers**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **137 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.x — Chapter 15 summary and quiz](15_x_chapter_15_summary_and_quiz.md)
