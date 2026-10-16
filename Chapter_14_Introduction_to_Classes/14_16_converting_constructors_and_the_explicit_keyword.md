# 14.16 — Converting constructors and the explicit keyword

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.16 — Converting constructors and the explicit keyword
> - **Chapter Progress:** `[██████████████████░░]` **88.9%** (Lesson 16 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **57.4%** (Lesson 201 of 350 | **149** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.15 — Class initialization and copy elision](14_15_class_initialization_and_copy_elision.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.17 — Constexpr aggregates and classes](14_17_constexpr_aggregates_and_classes.md)

---

## Key Points
- **User-defined conversion**: A function/constructor that converts a value to or from a program-defined type.
- **Converting constructor**: A constructor that can be used to perform an implicit conversion. **By default, all constructors are converting constructors.**
- **Rule**: At most **one** user-defined conversion may be applied in an implicit conversion sequence (e.g., `"Joe"` -> `std::string_view` -> `Employee` requires two user-defined conversions and fails; `"Joe"sv` -> `Employee` or `Employee{ "Joe" }` requires one and succeeds).
- **`explicit` keyword**: Placed before a constructor declaration to prevent it from being used as a converting constructor.
- Consequences of `explicit`:
  1. Cannot be used for copy initialization (`Dollars d = 5;`) or copy-list initialization (`Dollars d = { 5 };` or `return { 5 };`).
  2. Cannot be used for implicit conversions (e.g., passing `5` to `void print(Dollars d)`).
  3. **Can** still be used for direct (`Dollars d(5);`), direct-list (`Dollars d{ 5 };`), and `static_cast<Dollars>(5)`.
- **Best practice**:
  - Make **any constructor that accepts a single argument `explicit` by default** (including multi-parameter constructors where most/all parameters have default arguments).
  - Only omit `explicit` on a single-argument constructor if the conversion is both **semantically equivalent and performant** (like C-style string to `std::string_view`).
  - Do **not** make copy or move constructors `explicit`.

## Code Examples

### Example 1: Preventing Unintended Implicit Conversions with `explicit`
```cpp
#include <iostream>

class Dollars
{
private:
    int m_dollars{};

public:
    explicit Dollars(int d) // explicit prevents implicit int -> Dollars conversion
        : m_dollars{ d }
    {
    }

    int getDollars() const { return m_dollars; }
};

void print(Dollars d)
{
    std::cout << "$" << d.getDollars() << '\n';
}

int main()
{
    // print(5);          // compile error: Dollars(int) is explicit
    print(Dollars{ 5 });  // ok: explicit construction of temporary Dollars

    return 0;
}
```

## Exercises

### Exercise 1
Why does `printEmployee("Joe")` fail to compile below, and what are two ways to fix the call in `main()` without changing `Employee` or `printEmployee`?
```cpp
#include <iostream>
#include <string>
#include <string_view>

class Employee
{
    std::string m_name{};
public:
    Employee(std::string_view name) : m_name{ name } {}
    const std::string& getName() const { return m_name; }
};

void printEmployee(Employee e)
{
    std::cout << e.getName() << '\n';
}

int main()
{
    printEmployee("Joe");
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** C++ allows at most **one** user-defined conversion in an implicit conversion, and `"Joe"` (`const char[4]`) -> `std::string_view` -> `Employee` requires two.
Two fixes in `main()`:
1. Use a `std::string_view` literal: `using namespace std::literals; printEmployee("Joe"sv);`
2. Explicitly construct `Employee`: `printEmployee(Employee{ "Joe" });`
</details>

### Exercise 2
Why is `std::string_view`'s constructor taking a C-style string non-`explicit`, whereas `std::string`'s constructor taking a `std::string_view` is `explicit`?

<details>
<summary><b>Solution & Explanation</b></summary>

**Solution:** Both conversions are semantically equivalent, but converting a C-style string to `std::string_view` is cheap/performant (just copies a pointer and length), whereas constructing a `std::string` from a `std::string_view` is expensive (allocates dynamic memory and copies characters), so `std::string(std::string_view)` is marked `explicit` to prevent accidental expensive copies.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 88.9% Complete (16/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 57.4% Complete (201/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.16 — Converting constructors and the explicit keyword**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **149 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.17 — Constexpr aggregates and classes](14_17_constexpr_aggregates_and_classes.md)
