# 22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 7 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **80.9%** (Lesson 283 of 350 | **67** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.6 — std::shared_ptr](22_6_std_shared_ptr.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.x — Chapter 22 summary and quiz](22_x_chapter_22_summary_and_quiz.md)

---

Source: [LearnCPP 22.7](https://www.learncpp.com/cpp-tutorial/circular-dependency-issues-with-stdshared_ptr-and-stdweak_ptr/)

---

## Key Points

- **Circular Dependencies (Cyclic References)**:
  - If Object A holds a `std::shared_ptr` to Object B, and Object B holds a `std::shared_ptr` to Object A, their reference counts can **never reach 0**!
  - Both objects leak memory and are never destroyed.
- **The Solution: `std::weak_ptr` (`<memory>`)**:
  - An observer pointer that can observe a `std::shared_ptr` **without increasing its reference count**.
  - Breaks circular ownership cycles!
- **Using `std::weak_ptr`**:
  - Cannot be dereferenced directly with `*` or `->`.
  - Call `.lock()` to convert it to a temporary `std::shared_ptr` before access. If the referenced object was already destroyed, `.lock()` returns `nullptr`.

---

## Code Examples

### Example 1: Breaking Circular References with `std::weak_ptr`
```cpp
#include <iostream>
#include <memory>
#include <string>

class Person
{
private:
    std::string m_name{};
    std::weak_ptr<Person> m_partner{}; // std::weak_ptr avoids circular ownership!

public:
    Person(std::string_view name) : m_name{ name } { std::cout << m_name << " created
"; }
    ~Person() { std::cout << m_name << " destroyed
"; }

    void setPartner(std::shared_ptr<Person> partner) { m_partner = partner; }

    void printPartner() const
    {
        if (auto lockedPartner = m_partner.lock()) // Safely lock weak_ptr to shared_ptr
            std::cout << m_name << "'s partner is " << lockedPartner->m_name << '
';
        else
            std::cout << m_name << " has no partner
";
    }
};

int main()
{
    auto lucy{ std::make_shared<Person>("Lucy") };
    auto ricky{ std::make_shared<Person>("Ricky") };

    lucy->setPartner(ricky);
    ricky->setPartner(lucy);

    lucy->printPartner();

    return 0; // Both destroyed cleanly without leaks!
}
```

---

## Exercises

### Exercise 1: Why `std::weak_ptr` Doesn't Support `*` or `->`
Why does `std::weak_ptr` not provide `operator*` or `operator->` directly?

<details>
<summary><b>Solution & Explanation</b></summary>

Because `std::weak_ptr` does not keep the object alive. If another thread or code path destroyed the object right before dereferencing, a crash would occur. Requiring `.lock()` guarantees that a valid `std::shared_ptr` is created that keeps the object alive for the duration of its use.
</details>

---

### Exercise 2: Checking Expiration
What member function of `std::weak_ptr` allows checking whether the referenced object has already been destroyed?

<details>
<summary><b>Solution & Explanation</b></summary>

`weakPtr.expired()` returns `true` if the managed object has already been deleted.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (7/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 80.9% Complete (283/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **67 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.x — Chapter 22 summary and quiz](22_x_chapter_22_summary_and_quiz.md)
