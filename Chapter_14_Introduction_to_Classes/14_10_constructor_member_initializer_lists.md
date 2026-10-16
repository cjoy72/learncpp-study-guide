# 14.10 — Constructor member initializer lists

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.10 — Constructor member initializer lists
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **55.6%** (Lesson 10 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **55.7%** (Lesson 195 of 350 | **155** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.9 — Introduction to constructors](14_9_introduction_to_constructors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.11 — Default constructors and default arguments](14_11_default_constructors_and_default_arguments.md)

---

## Key Points
- **Member initializer list**: Placed after the constructor parameter list, starting with a colon (`:`) and comma-separated direct/brace initializations (e.g., `: m_x{ x }, m_y{ y }`). Copy initialization (`=`) is not allowed here.
- **Initialization order**: Members are **always initialized in the order they are defined in the class**, *not* the order they appear in the member initializer list!
- **Best practice**: List members in the initializer list in the exact same order they are defined in the class, and avoid initializing one member using another member's value.
- **Precedence**:
  1. If a member is in the member initializer list, that value is used.
  2. Otherwise, if it has a default member initializer, that value is used.
  3. Otherwise, it is default-initialized (uninitialized for fundamental types!).
- **Initializer list vs. Constructor body**: Prefer the member initializer list over assigning values in the constructor body (`const` and reference members *must* be initialized in the initializer list). Once the initializer list finishes, the object is **initialized**; once the body finishes, it is **constructed**.
- **Constructor failure**: When a constructor cannot create a semantically valid object, throwing an exception (or using a `friend` factory function returning `std::optional<T>`) is the best way to prevent invalid objects from existing.

## Code Examples

### Example 1: Member Initializer List Precedence
```cpp
#include <iostream>

class Foo
{
private:
    int m_x{};    // default member initializer (overridden by initializer list)
    int m_y{ 2 }; // default member initializer (used because not in initializer list)

public:
    Foo(int x)
        : m_x{ x } // member initializer list
    {
        std::cout << "Foo constructed\n";
    }

    void print() const
    {
        std::cout << "Foo(" << m_x << ", " << m_y << ")\n";
    }
};

int main()
{
    Foo foo{ 6 };
    foo.print(); // prints Foo(6, 2)
    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Write a class named `Ball`. `Ball` should have two private member variables, one to hold a color, and one to hold a radius. Also write a function to print out the color and radius of the ball.
The following sample program should compile:
```cpp
int main()
{
	Ball blue { "blue", 10.0 };
	print(blue);

	Ball red { "red", 12.0 };
	print(red);

	return 0;
}
```
and produce the result:
```text
Ball(blue, 10)
Ball(red, 12)
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

class Ball
{
private:
	std::string m_color{ "none" };
	double m_radius{ 0.0 };

public:
	Ball(std::string_view color, double radius)
		: m_color{ color }
		, m_radius{ radius }
	{
	}

	const std::string& getColor() const { return m_color; }
	double getRadius() const { return m_radius; }
};

void print(const Ball& ball)
{
    std::cout << "Ball(" << ball.getColor() << ", " << ball.getRadius() << ")\n";
}

int main()
{
	Ball blue { "blue", 10.0 };
	print(blue);

	Ball red { "red", 12.0 };
	print(red);

	return 0;
}
```
**Explanation:** The constructor uses a member initializer list to initialize `m_color` and `m_radius` in the order they are defined in `Ball`.
</details>

### Exercise 2 (Official LearnCPP Quiz #2 & #3)
1. Why did we make `print()` a non-member function instead of a member function?
2. Why did we make `m_color` a `std::string` instead of a `std::string_view`?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Non-member `print()`:** Keeps the class interface smaller and separates application-specific formatting from the class implementation (Lesson 14.8).
2. **`std::string` vs `std::string_view`:** We want `Ball` to own its color string. If `m_color` were a `std::string_view`, passing a temporary `std::string` to the constructor would leave `m_color` dangling once the temporary was destroyed.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 55.6% Complete (10/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 55.7% Complete (195/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.10 — Constructor member initializer lists**.
- **Remaining in this chapter:** **8 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **155 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.11 — Default constructors and default arguments](14_11_default_constructors_and_default_arguments.md)
