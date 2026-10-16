# 15.1 — The hidden “this” pointer and member function chaining

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 15.1 — The hidden “this” pointer and member function chaining
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **9.1%** (Lesson 1 of 11 in *Chapter 15: More on Classes*)
> - **Overall Course Progress:** `[████████████░░░░░░░░]` **58.3%** (Lesson 204 of 350 | **146** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.x — Chapter 14 summary and quiz](../Chapter_14_Introduction_to_Classes/14_x_chapter_14_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 15: More on Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [15.2 — Classes and header files](15_2_classes_and_header_files.md)

---

Source: [LearnCPP 15.1](https://www.learncpp.com/cpp-tutorial/the-hidden-this-pointer-and-member-function-chaining/)

---

## Key Points

- **The Hidden `this` Pointer**:
  - Inside any non-static member function, the compiler automatically passes a hidden pointer named `this` that points to the object the member function was invoked on.
  - In a non-const member function of class `Simple`, `this` has type `Simple* const` (a const pointer to non-const object).
  - In a const member function, `this` has type `const Simple* const`.
- **Disambiguating Shadowed Member Variables**:
  - If a constructor or member function parameter has the same name as a member variable, use `this->m_data = data;` to disambiguate.
- **Member Function Chaining**:
  - Returning `*this` by reference (`Type&`) from member functions enables chaining multiple method calls together:
    - `calc.add(5).sub(2).mult(4);`

---

## Code Examples

### Example 1: Member Function Chaining Returning `*this`
```cpp
#include <iostream>

class Calc
{
private:
    int m_value{ 0 };

public:
    Calc& add(int val) { m_value += val; return *this; }
    Calc& sub(int val) { m_value -= val; return *this; }
    Calc& mult(int val) { m_value *= val; return *this; }

    int getValue() const { return m_value; }
};

int main()
{
    Calc c{};
    c.add(5).sub(2).mult(3); // Chained invocations!

    std::cout << "Result: " << c.getValue() << '
'; // (0 + 5 - 2) * 3 = 9
    return 0;
}
```

---

## Exercises

### Exercise 1: What is `this`?
What is the hidden `this` parameter passed to member functions, and what type does it have inside a const member function of class `Point`?

<details>
<summary><b>Solution & Explanation</b></summary>

`this` is a hidden pointer parameter passed to every non-static member function that points to the object currently executing the function. Inside a `const` member function of `Point`, `this` has the type `const Point* const` (a constant pointer to a constant `Point`).
</details>

---

### Exercise 2: Implementing Chaining
Why must a chaining function return `*this` by reference (`Type&`) instead of by value (`Type`)?

<details>
<summary><b>Solution & Explanation</b></summary>

Returning by value returns a temporary copy of the object. Subsequent chained operations would mutate the copy rather than the original object, discarding modifications when the temporary is destroyed. Returning `Type&` ensures all chained operations apply directly to the original object.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 9.1% Complete (1/11 Lessons in Chapter 15: More on Classes)
[████████████░░░░░░░░] 58.3% Complete (204/350 Total Lessons in Course)
```

- **What you just studied:** You completed **15.1 — The hidden “this” pointer and member function chaining**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 15: More on Classes*.
- **Remaining in entire course:** **146 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [15.2 — Classes and header files](15_2_classes_and_header_files.md)
