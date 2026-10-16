# 15.9 — Friend classes and friend member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.9 — Friend classes and friend member functions
> - **Chapter Progress:** `[████████████████░░░░]` **81.8%** (Lesson 9 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **60.6%** (Lesson 212 of 350 | **138** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.8 — Friend non-member functions](15_8_friend_non_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.10 — Ref-qualifiers](15_10_ref_qualifiers.md)

---

Source: [LearnCPP 15.9](https://www.learncpp.com/cpp-tutorial/friend-classes-and-friend-member-functions/)

---

## Key Points

- **Friend Classes**:
  - A class can declare another class as a friend: `friend class Display;`.
  - All member functions of `Display` gain full access to private members of the granting class.
- **Friend Member Functions**:
  - A class can grant friendship to a specific single member function of another class rather than the entire class.
- **Friendship Properties**:
  - **Not symmetric**: If A declares B as friend, B can access A's private members, but A cannot access B's private members.
  - **Not transitive**: If A is friend with B, and B is friend with C, A is not automatically friend with C.
  - **Not inherited**: Derived classes do not inherit friendships.

---

## Code Examples

### Example 1: Friend Class
```cpp
#include <iostream>

class Storage
{
private:
    int m_val{ 42 };

    // Grant Display full access to private members
    friend class Display;
};

class Display
{
public:
    void printValue(const Storage& s)
    {
        // Directly accesses private m_val!
        std::cout << "Storage val: " << s.m_val << '
';
    }
};

int main()
{
    Storage s{};
    Display d{};
    d.printValue(s);
    return 0;
}
```

---

## Exercises

### Exercise 1: Friendship Symmetry
If class `Engine` declares `class Car` as a friend, does `Engine` automatically have access to `Car`'s private members?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Friendship is not symmetric. Only `Car` can access `Engine`'s private members. If `Engine` needs access to `Car`, `Car` must explicitly declare `friend class Engine;`.
</details>

---

### Exercise 2: Friendship Transitivity
If class A is a friend of class B, and class B is a friend of class C, is class A a friend of class C?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** Friendship in C++ is not transitive.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 81.8% Complete (9/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 60.6% Complete (212/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.9 — Friend classes and friend member functions**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **138 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.10 — Ref-qualifiers](15_10_ref_qualifiers.md)
