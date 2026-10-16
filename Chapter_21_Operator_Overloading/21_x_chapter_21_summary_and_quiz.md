# 21.x — Chapter 21 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.x — Chapter 21 summary and quiz
> - **Chapter Progress:** `[███████████████████░]` **93.8%** (Lesson 15 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[████████████████░░░░]` **78.6%** (Lesson 275 of 350 | **75** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.14 — Overloading operators and function templates](21_14_overloading_operators_and_function_templates.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.y — Chapter 21 project: 15 Puzzle](21_y_chapter_21_project.md)

---

Source: [LearnCPP 21.x](https://www.learncpp.com/cpp-tutorial/chapter-21-summary-and-quiz/)

---

## Chapter Summary

- **Operator Overloading**: Gives user-defined types natural expression syntax. Arity, precedence, and associativity are fixed.
- **Member vs Friend Functions**:
  - Member: `=`, `[]`, `()`, `->`, and compound assignments (`+=`, `-=`).
  - Friend / Normal: Symmetric binary operators (`+`, `-`, `==`, `<`) and I/O operators (`<<`, `>>`).
- **Increment/Decrement**: Prefix takes no arguments and returns reference; Postfix takes dummy `int` and returns value.
- **Deep Copy**: Ensure custom classes managing dynamic memory implement Destructor, Copy Constructor, and `operator=` (Rule of Three) with self-assignment protection.

---

## Comprehensive Chapter Quiz

### Question 1: Operator Implementation Strategy (Official LearnCPP Quiz)
For an instance `point` of class `Point`, should you use a member function or normal/friend function for each:
1. `point + point`
2. `-point`
3. `std::cout << point`
4. `point = 5;`

<details>
<summary><b>Solution & Explanation</b></summary>

1. `point + point`: **Friend/Normal function** (symmetric binary arithmetic operator).
2. `-point`: **Member function** (unary operator).
3. `std::cout << point`: **Friend/Normal function** (left operand is `std::ostream`, cannot modify `ostream` class).
4. `point = 5;`: **Member function** (assignment `=` must be a member function).
</details>

---

### Question 2: Running Average Class (Official LearnCPP Quiz)
Implement a class `Average` that tracks the average of integers passed to it via `operator+=` and prints the average via `operator<<`. Support chaining `(avg += 6) += 10;`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <cstdint>

class Average
{
private:
    std::int32_t m_sum{ 0 };
    int m_count{ 0 };

public:
    Average() = default;

    Average& operator+=(int value)
    {
        m_sum += value;
        ++m_count;
        return *this;
    }

    friend std::ostream& operator<<(std::ostream& out, const Average& avg)
    {
        if (avg.m_count == 0)
            out << 0;
        else
            out << static_cast<double>(avg.m_sum) / avg.m_count;
        return out;
    }
};

int main()
{
    Average avg{};
    std::cout << avg << '
'; // 0

    avg += 4;
    std::cout << avg << '
'; // 4

    avg += 8;
    std::cout << avg << '
'; // 6

    (avg += 6) += 10; // Chained
    std::cout << avg << '
'; // 7

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 93.8% Complete (15/16 Lessons in Chapter 21: Operator Overloading)
[████████████████░░░░] 78.6% Complete (275/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.x — Chapter 21 summary and quiz**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **75 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.y — Chapter 21 project: 15 Puzzle](21_y_chapter_21_project.md)
