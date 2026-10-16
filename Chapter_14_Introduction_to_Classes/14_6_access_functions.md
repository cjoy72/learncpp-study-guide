# 14.6 — Access functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.6 — Access functions
> - **Chapter Progress:** `[███████░░░░░░░░░░░░░]` **33.3%** (Lesson 6 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **54.6%** (Lesson 191 of 350 | **159** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.5 — Public and private members and access specifiers](14_5_public_and_private_members_and_access_specifiers.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.7 — Member functions returning references to data members](14_7_member_functions_returning_references_to_data_members.md)

---

## Key Points
- **Access functions** are trivial public member functions that retrieve or change the value of a private member variable.
- **Getters** (accessors): Return the value of a private member variable. Should be `const` and return by value (if cheap to copy) or `const` lvalue reference (if expensive to copy).
- **Setters** (mutators): Modify the value of a private member variable (non-const).
- **Naming conventions**:
  - Prefix with `get`/`set` (`getDay()`, `setDay(int)`): Clear and explicit.
  - No prefix (`day()`, `day(int)`): Used by the C++ standard library, but `d.day(5)` is less obvious as a setter.
  - **Recommended**: Always prefix setters with `set` (`setDay(int)`). Getters can use `getDay()` or `day()`.
- **Design guideline**: Only provide access functions when the public reasonably needs to get/set individual members. Prefer implementing meaningful behaviors (e.g., `kill()` instead of `setAlive(false)`), or use a `struct` if the type has no invariants and just needs direct access to everything.

## Code Examples

### Example 1: Getters and Setters in a Date Class
```cpp
#include <iostream>

class Date
{
private:
    int m_year{ 2020 };
    int m_month{ 10 };
    int m_day{ 14 };

public:
    void print() const
    {
        std::cout << m_year << '/' << m_month << '/' << m_day << '\n';
    }

    int getYear() const { return m_year; }        // getter for year
    void setYear(int year) { m_year = year; }     // setter for year

    int getMonth() const { return m_month; }      // getter for month
    void setMonth(int month) { m_month = month; } // setter for month

    int getDay() const { return m_day; }          // getter for day
    void setDay(int day) { m_day = day; }         // setter for day
};

int main()
{
    Date d{};
    d.setYear(2021);
    std::cout << "The year is: " << d.getYear() << '\n';
    d.print();

    return 0;
}
```

## Exercises

### Exercise 1
Why is it a best practice to prefix private member variables with `m_` when writing getters without the `get` prefix (e.g., `int day() const`)?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** C++ does not allow a data member and a member function to have the exact same identifier. Prefixing the data member with `m_` (`m_day`) allows the getter to be cleanly named `day()` without causing a redefinition compile error.
</details>

### Exercise 2
Write a class ` BankAccount` with a private `int m_balance{ 0 }`. Instead of providing a raw `setBalance()` setter, provide a getter `getBalance() const` and behavior member functions `deposit(int amount)` and `withdraw(int amount)` that ignore non-positive amounts or overdrafts.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

class BankAccount
{
private:
    int m_balance{ 0 };

public:
    int getBalance() const { return m_balance; }

    void deposit(int amount)
    {
        if (amount > 0)
            m_balance += amount;
    }

    void withdraw(int amount)
    {
        if (amount > 0 && amount <= m_balance)
            m_balance -= amount;
    }
};

int main()
{
    BankAccount acct{};
    acct.deposit(100);
    acct.withdraw(40);
    acct.withdraw(100); // ignored (overdraft)
    std::cout << "Balance: $" << acct.getBalance() << '\n';
    return 0;
}
```
**Explanation:** Implementing actions (`deposit`, `withdraw`) instead of an unrestricted `setBalance()` protects the class invariant (`m_balance >= 0`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████░░░░░░░░░░░░░] 33.3% Complete (6/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 54.6% Complete (191/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.6 — Access functions**.
- **Remaining in this chapter:** **12 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **159 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.7 — Member functions returning references to data members](14_7_member_functions_returning_references_to_data_members.md)
