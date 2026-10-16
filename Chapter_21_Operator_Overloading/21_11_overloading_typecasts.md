# 21.11 — Overloading typecasts

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 21.11 — Overloading typecasts
> - **Chapter Progress:** `[██████████████░░░░░░]` **68.8%** (Lesson 11 of 16 in *Chapter 21: Operator Overloading*)
> - **Overall Course Progress:** `[███████████████░░░░░]` **77.4%** (Lesson 271 of 350 | **79** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [21.10 — Overloading the parenthesis operator](21_10_overloading_the_parenthesis_operator.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 21: Operator Overloading](README.md) &nbsp;|&nbsp; ➡️ **Next:** [21.12 — Overloading the assignment operator](21_12_overloading_the_assignment_operator.md)

---

Source: [LearnCPP 21.11](https://www.learncpp.com/cpp-tutorial/overloading-typecasts/)

---

## Key Points

- **User-Defined Conversion Operators**:
  - Allows converting a class object into another type (e.g. `int`, `double`, `bool`).
  - Syntax: `operator DestinationType() const { return ...; }`
  - Takes **no parameters** and has **no explicit return type** in signature (the destination type *is* the return type).
- **The `explicit` Keyword (C++11)**:
  - Marking a conversion operator `explicit` prevents unintended implicit conversions:
    - `explicit operator int() const;`
  - Requires explicit `static_cast<int>(obj)`.
  - Exception: In boolean test contexts (`if (obj)`), `explicit operator bool()` is allowed implicitly!

---

## Code Examples

### Example 1: `explicit operator bool()`
```cpp
#include <iostream>

class Sensor
{
private:
    bool m_isValid{ false };

public:
    explicit Sensor(bool valid) : m_isValid{ valid } {}

    // Safe boolean conversion:
    explicit operator bool() const { return m_isValid; }
};

int main()
{
    Sensor s{ true };

    if (s) // Contextual conversion to bool works even when explicit!
        std::cout << "Sensor is active
";

    // int val = s; // ERROR: explicit prevents implicit conversion to int!

    return 0;
}
```

---

## Exercises

### Exercise 1: Conversion Operator Syntax
Write a conversion operator for class `Dollars` that converts it into a `double` representing dollar amount.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
class Dollars
{
private:
    int m_cents{};

public:
    explicit Dollars(int cents) : m_cents{ cents } {}

    operator double() const
    {
        return m_cents / 100.0;
    }
};
```
</details>

---

### Exercise 2: Why Make Conversion Operators `explicit`?
What hazard occurs if `operator int()` is left implicit on a class `Dollars`?

<details>
<summary><b>Solution & Explanation</b></summary>

If implicit, writing `dollar1 + dollar2` might implicitly convert both to `int` instead of invoking a dedicated `operator+`, and dollars could be passed into any arbitrary function accepting an `int` (such as `calculateSpeed(int mph)`), defeating type safety.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 68.8% Complete (11/16 Lessons in Chapter 21: Operator Overloading)
[███████████████░░░░░] 77.4% Complete (271/350 Total Lessons in Course)
```

- **What you just studied:** You completed **21.11 — Overloading typecasts**.
- **Remaining in this chapter:** **5 lessons** remaining in *Chapter 21: Operator Overloading*.
- **Remaining in entire course:** **79 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [21.12 — Overloading the assignment operator](21_12_overloading_the_assignment_operator.md)
