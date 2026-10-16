# 27.x — Chapter 27 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 27.x — Chapter 27 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 11 of 11 in *Chapter 27: Exceptions*)
> - **Overall Course Progress:** `[███████████████████░]` **94.9%** (Lesson 332 of 350 | **18** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [27.10 — std::move_if_noexcept](27_10_std_move_if_noexcept.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 27: Exceptions](README.md) &nbsp;|&nbsp; ➡️ **Next:** [28.1 — Input and output (I/O) streams](../Chapter_28_Input_and_Output/28_1_input_and_output_io_streams.md)

---

Source: [LearnCPP 27.x](https://www.learncpp.com/cpp-tutorial/chapter-27-summary-and-quiz/)

---

## Chapter Summary

- **Exceptions**: `try`, `throw`, `catch`. Unwinds stack and automatically calls destructors of local objects.
- **Catch by Const Ref**: Always catch `const std::exception&` to avoid copying and slicing.
- **Rethrowing**: Use bare `throw;` to preserve dynamic type.
- **Destructors**: Must never throw exceptions (implicitly `noexcept`).
- **`noexcept`**: Mark move constructors `noexcept` so standard containers can safely use move semantics via `std::move_if_noexcept`.

---

## Comprehensive Chapter Quiz

### Question 1: Fraction Exception Handling (Official LearnCPP Quiz)
Update `Fraction` (`m_numerator`, `m_denominator`) so its constructor throws a `std::runtime_error("Invalid denominator")` if `m_denominator == 0`. Write a `main()` that reads numerator and denominator from the user in a `try` block and catches `const std::exception&`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <stdexcept>

class Fraction
{
private:
    int m_numerator{ 0 };
    int m_denominator{ 1 };

public:
    Fraction(int numerator = 0, int denominator = 1)
        : m_numerator{ numerator }, m_denominator{ denominator }
    {
        if (m_denominator == 0)
            throw std::runtime_error("Invalid denominator");
    }

    friend std::ostream& operator<<(std::ostream& out, const Fraction& f)
    {
        out << f.m_numerator << '/' << f.m_denominator;
        return out;
    }
};

int main()
{
    std::cout << "Enter the numerator: ";
    int num{};
    std::cin >> num;

    std::cout << "Enter the denominator: ";
    int den{};
    std::cin >> den;

    try
    {
        Fraction f{ num, den };
        std::cout << "Your fraction is: " << f << '
';
    }
    catch (const std::exception& e)
    {
        std::cerr << "Exception: " << e.what() << '
';
    }

    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (11/11 Lessons in Chapter 27: Exceptions)
[███████████████████░] 94.9% Complete (332/350 Total Lessons in Course)
```

- **What you just studied:** You completed **27.x — Chapter 27 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 27: Exceptions*.
- **Remaining in entire course:** **18 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [28.1 — Input and output (I/O) streams](../Chapter_28_Input_and_Output/28_1_input_and_output_io_streams.md)
