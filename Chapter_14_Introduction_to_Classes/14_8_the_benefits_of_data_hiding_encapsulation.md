# 14.8 — The benefits of data hiding (encapsulation)

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.8 — The benefits of data hiding (encapsulation)
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **44.4%** (Lesson 8 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **55.1%** (Lesson 193 of 350 | **157** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.7 — Member functions returning references to data members](14_7_member_functions_returning_references_to_data_members.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.9 — Introduction to constructors](14_9_introduction_to_constructors.md)

---

## Key Points
- **Interface** (public interface): The public members of a class defining how users interact with it.
- **Implementation**: The private data members and member function bodies that make the class work.
- **Data hiding** (information hiding / data abstraction): Enforcing separation of interface and implementation by making data members `private` and exposing a `public` interface.
- **Encapsulation**: Bundling data and functions together (in C++, conventionally implies data hiding as well).
- **Benefits of data hiding**:
  1. Reduces complexity (users only need to know the public interface, not internal details).
  2. Maintains class invariants automatically.
  3. Enables better error detection and validation in setters/mutators.
  4. Allows changing internal implementation (e.g., replacing 3 `int`s with an array) without breaking existing caller code.
  5. Easier debugging (you can place a single breakpoint inside a setter to see every modification).
- **Prefer non-member functions over member functions** when possible (especially for application-specific logic like printing): keeps the class interface smaller and decoupled from internal representation.
- **Member declaration order best practice**: Declare `public:` members first, `protected:` next, and `private:` data members last so readers see the public interface immediately.

## Code Examples

### Example 1: Changing Implementation Without Breaking Callers
```cpp
#include <iostream>

class Something
{
public:
    void setValue1(int value) { m_value[0] = value; }
    int getValue1() const { return m_value[0]; }

private:
    // Changed from `int m_value1, m_value2, m_value3;` to an array
    // without breaking main()!
    int m_value[3]{};
};

int main()
{
    Something something{};
    something.setValue1(5);
    std::cout << something.getValue1() << '\n';
    return 0;
}
```

### Example 2: Preferring Non-Member Functions
```cpp
#include <iostream>
#include <string>
#include <string_view>

class Yogurt
{
public:
    void setFlavor(std::string_view flavor) { m_flavor = flavor; }
    const std::string& getFlavor() const { return m_flavor; }

private:
    std::string m_flavor{ "vanilla" };
};

// Best practice: non-member function uses public interface
void print(const Yogurt& y)
{
    std::cout << "The yogurt has flavor " << y.getFlavor() << '\n';
}

int main()
{
    Yogurt y{};
    y.setFlavor("cherry");
    print(y);
    return 0;
}
```

## Exercises

### Exercise 1
Refactor the following struct into an encapsulated class that enforces the invariant that `m_name` cannot be set to an empty string (ignore empty names in `setName()`), and computes `firstInitial()` on the fly instead of storing a redundant `char` member:
```cpp
struct Employee
{
    std::string name{ "John" };
    char firstInitial{ 'J' };
};
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

class Employee
{
public:
    void setName(std::string_view name)
    {
        if (!name.empty())
            m_name = name;
    }

    char firstInitial() const { return m_name.front(); }
    const std::string& getName() const { return m_name; }

private:
    std::string m_name{ "John" };
};

int main()
{
    Employee e{};
    e.setName(""); // ignored!
    std::cout << e.getName() << " (" << e.firstInitial() << ")\n";
    e.setName("Mark");
    std::cout << e.getName() << " (" << e.firstInitial() << ")\n";
    return 0;
}
```
**Explanation:** Making `m_name` private prevents users from setting `""` directly, and computing `firstInitial()` via a member function eliminates the synchronization invariant between two data members.
</details>

### Exercise 2
When should a function be implemented as a member function vs. a non-member function?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:**
1. **Must be a member function** when required by C++ (constructors, destructors, virtual functions, certain operators).
2. **Prefer a member function** when it needs direct access to private/protected data that shouldn't be exposed via access functions.
3. **Prefer a non-member function** otherwise (especially when it doesn't modify object state or contains application-specific formatting/logic).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 44.4% Complete (8/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 55.1% Complete (193/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.8 — The benefits of data hiding (encapsulation)**.
- **Remaining in this chapter:** **10 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **157 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.9 — Introduction to constructors](14_9_introduction_to_constructors.md)
