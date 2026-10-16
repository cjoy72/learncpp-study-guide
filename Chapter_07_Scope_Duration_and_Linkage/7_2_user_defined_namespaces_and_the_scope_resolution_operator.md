# 7.2 — User-defined namespaces and the scope resolution operator

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 7.2 — User-defined namespaces and the scope resolution operator
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **13.3%** (Lesson 2 of 15 in *Chapter 7: Scope, Duration, and Linkage*)
> - **Overall Course Progress:** `[█████░░░░░░░░░░░░░░░]` **25.7%** (Lesson 90 of 350 | **260** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [7.1 — Compound statements (blocks)](7_1_compound_statements_blocks.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 7: Scope, Duration, and Linkage](README.md) &nbsp;|&nbsp; ➡️ **Next:** [7.3 — Local variables](7_3_local_variables.md)

---

> **Source**: [LearnCPP 7.2 — User-defined namespaces and the scope resolution operator](https://www.learncpp.com/cpp-tutorial/user-defined-namespaces-and-the-scope-resolution-operator/)

---

## Key Points

- **Why Namespaces?**:
  - As programs grow, a linear increase in identifiers in the same scope causes an exponential increase in potential **naming collisions**.
  - **User-defined (program-defined) namespaces** group identifiers into named scopes to prevent collisions: `namespace NamespaceIdentifier { ... }`.
  - Must be defined in the global scope or inside another namespace.
- **Scope Resolution Operator (`::`)**:
  - `Foo::doSomething()`: Explicitly tells the compiler to look for `doSomething` inside namespace `Foo`.
  - `::doSomething()` (no prefix): Explicitly looks for `doSomething` in the **global namespace**.
- **Identifier Resolution Within a Namespace**:
  - Unqualified names inside a namespace are searched in the **current namespace first**, then each **containing namespace** outward, and the **global namespace last**.
- **Multi-Block & Header Declarations**:
  - Forward declarations in headers and definitions in `.cpp` files must both be enclosed in the **same namespace**.
  - Multiple namespace blocks with the same name (across one or many files) are merged into the same namespace.
  - **Warning**: Never add your own declarations to `namespace std` (undefined behavior).
- **Nested Namespaces & Namespace Aliases**:
  - **C++17 nested syntax**: `namespace Foo::Goo { ... }` is equivalent to `namespace Foo { namespace Goo { ... } }`.
  - **Namespace alias**: `namespace Active = Foo::Goo;` creates a shorthand alias (and makes switching versions like `V2` easy).
  - Avoid nesting namespaces deeper than 3 levels.

---

## Code Examples

### Example 1: Resolving Naming Collisions & Global Scope Prefix (`::`)

```cpp
#include <iostream>

void print() // global namespace
{
    std::cout << " there\n";
}

namespace Foo
{
    void print() // Foo namespace
    {
        std::cout << "Hello";
    }

    void printHelloThere()
    {
        print();   // calls Foo::print() (found in enclosing namespace first)
        ::print(); // calls ::print() in global namespace
    }
}

int main()
{
    Foo::printHelloThere();
    return 0;
}
```
**Output:**
```text
Hello there
```

### Example 2: C++17 Nested Namespaces and Namespace Aliases

```cpp
#include <iostream>

namespace Foo::Goo // C++17 nested namespace syntax
{
    int add(int x, int y)
    {
        return x + y;
    }
}

int main()
{
    namespace Active = Foo::Goo; // namespace alias

    std::cout << Foo::Goo::add(1, 2) << '\n'; // explicit nested qualification
    std::cout << Active::add(3, 4) << '\n';   // via alias

    return 0;
}
```
**Output:**
```text
3
7
```

---

## Exercises

### Exercise 1: Tracing Namespace Lookup
What does the following program print, and why?
```cpp
#include <iostream>

int value{ 10 };

namespace Alpha
{
    int value{ 20 };

    void show()
    {
        std::cout << value << ' ' << ::value << '\n';
    }
}

int main()
{
    Alpha::show();
    return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:** `20 10`
- Inside `Alpha::show()`, unqualified `value` checks `namespace Alpha` first and finds `Alpha::value` (`20`).
- `::value` has no left-hand namespace prefix, so it explicitly looks up `value` in the **global namespace** (`10`).

</details>

---

### Exercise 2: C++17 Nested Namespace & Alias Refactoring
Rewrite the following nested namespace using **C++17 syntax**, and create a namespace alias `Phys` inside `main()` to call ` Engine::Physics::gravity()`:
```cpp
namespace Engine
{
    namespace Physics
    {
        double gravity() { return 9.8; }
    }
}
```

<details><summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

namespace Engine::Physics
{
    double gravity() { return 9.8; }
}

int main()
{
    namespace Phys = Engine::Physics;
    std::cout << Phys::gravity() << '\n';
    return 0;
}
```

</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 13.3% Complete (2/15 Lessons in Chapter 7: Scope, Duration, and Linkage)
[█████░░░░░░░░░░░░░░░] 25.7% Complete (90/350 Total Lessons in Course)
```

- **What you just studied:** You completed **7.2 — User-defined namespaces and the scope resolution operator**.
- **Remaining in this chapter:** **13 lessons** remaining in *Chapter 7: Scope, Duration, and Linkage*.
- **Remaining in entire course:** **260 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [7.3 — Local variables](7_3_local_variables.md)
