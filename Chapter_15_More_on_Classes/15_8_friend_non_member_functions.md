# 15.8 — Friend non-member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.8 — Friend non-member functions
> - **Chapter Progress:** `[███████████████░░░░░]` **72.7%** (Lesson 8 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **60.3%** (Lesson 211 of 350 | **139** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [15.7 — Static member functions](15_7_static_member_functions.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.9 — Friend classes and friend member functions](15_9_friend_classes_and_friend_member_functions.md)

---

Source: [LearnCPP 15.8](https://www.learncpp.com/cpp-tutorial/friend-non-member-functions/)

---

## Key Points

- **Friend Functions**:
  - A function that is granted access to the **private and protected members** of a class.
  - Declared inside the class using the `friend` keyword.
  - A friend function is **not a member function**; it is a normal non-member function that has elevated access rights.
- **Use Cases**:
  - Overloading binary operators (like `operator<<` or `operator+`) that need to access private members of two different classes or where the left operand is not the class itself.
- **Encapsulation**:
  - While friends bypass access restrictions, when used thoughtfully they actually enhance encapsulation by allowing non-member helper functions without exposing private data via public setters/getters.

---

## Code Examples

### Example 1: Friend Function for `operator<<`
```cpp
#include <iostream>

class Point
{
private:
    int m_x{};
    int m_y{};

public:
    Point(int x, int y) : m_x{ x }, m_y{ y } {}

    // Declare non-member operator<< as friend to access private m_x and m_y
    friend std::ostream& operator<<(std::ostream& out, const Point& p);
};

std::ostream& operator<<(std::ostream& out, const Point& p)
{
    out << '(' << p.m_x << ", " << p.m_y << ')';
    return out;
}

int main()
{
    Point p{ 3, 7 };
    std::cout << p << '
'; // Prints (3, 7)
    return 0;
}
```

---

## Exercises

### Exercise 1: Is a Friend Function a Member Function?
Does a friend function receive a hidden `this` pointer?

<details>
<summary><b>Solution & Explanation</b></summary>

**No.** A friend function is an ordinary non-member function that has been granted access permissions to private members. It does not belong to the class and receives no `this` pointer.
</details>

---

### Exercise 2: Multiple Class Friendship
Can a single non-member function be declared as a friend in two different classes simultaneously?

<details>
<summary><b>Solution & Explanation</b></summary>

**Yes.** A function can be declared a `friend` in multiple classes, giving it access to private members of both classes. This is common in collision detection algorithms between different object types (e.g., `checkCollision(const Player&, const Enemy&)`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 72.7% Complete (8/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 60.3% Complete (211/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.8 — Friend non-member functions**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **139 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.9 — Friend classes and friend member functions](15_9_friend_classes_and_friend_member_functions.md)
