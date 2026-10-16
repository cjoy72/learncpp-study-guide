# 14.12 — Delegating constructors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.12 — Delegating constructors
> - **Chapter Progress:** `[█████████████░░░░░░░]` **66.7%** (Lesson 12 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **56.3%** (Lesson 197 of 350 | **153** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.11 — Default constructors and default arguments](14_11_default_constructors_and_default_arguments.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.13 — Temporary class objects](14_13_temporary_class_objects.md)

---

## Key Points
- **Delegating constructors** (constructor chaining): A constructor can transfer responsibility for initialization to another constructor of the same class by calling it in the **member initializer list**.
- **Warning**: Do **not** call a constructor inside the *body* of another constructor! Doing so creates and discards a temporary object rather than initializing the implicit object.
- **Rule**: A constructor can **either delegate or initialize members**, never both in the same initializer list.
- Typically, constructors with fewer parameters delegate to the constructor with the most parameters. Ensure delegation chains do not form an infinite loop.
- **Default arguments**: Often you can combine multiple constructors into a single constructor using default arguments. Define required members/parameters first (leftmost) and optional ones second (rightmost).

## Code Examples

### Example 1: Delegating Constructor
```cpp
#include <iostream>
#include <string>
#include <string_view>

class Employee
{
private:
    std::string m_name{ "???" };
    int m_id{ 0 };

public:
    Employee(std::string_view name)
        : Employee{ name, 0 } // delegates to Employee(std::string_view, int)
    {
    }

    Employee(std::string_view name, int id)
        : m_name{ name }, m_id{ id } // initializes the members
    {
        std::cout << "Employee " << m_name << " created\n";
    }
};

int main()
{
    Employee e1{ "James" };
    Employee e2{ "Dave", 42 };
    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Write a class named `Ball`. `Ball` should have two private member variables, one to hold a color (default value: `black`), and one to hold a radius (default value: `10.0`). Add 4 constructors, one to handle each case below:
```cpp
int main()
{
    Ball def{};
    Ball blue{ "blue" };
    Ball twenty{ 20.0 };
    Ball blueTwenty{ "blue", 20.0 };

    return 0;
}
```
The program should produce the following result:
```text
Ball(black, 10)
Ball(blue, 10)
Ball(black, 20)
Ball(blue, 20)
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
	std::string m_color{ "black" };
	double m_radius{ 10.0 };

public:
	// Default constructor (color and radius will use default value)
	Ball()
	{
		print();
	}

	// Constructor with only radius parameter (color will use default value)
	Ball(double radius)
		: m_radius{ radius }
	{
		print();
	}

	// Constructor with only color parameter (radius will use default value)
	Ball(std::string_view color)
		: m_color{ color }
	{
		print();
	}

	// Constructor with both color and radius parameters
	Ball(std::string_view color, double radius)
		: m_color{ color }
		, m_radius{ radius }
	{
		print();
	}

	void print() const
	{
		std::cout << "Ball(" << m_color << ", " << m_radius << ")\n";
	}
};

int main()
{
    Ball def{};
    Ball blue{ "blue" };
    Ball twenty{ 20.0 };
    Ball blueTwenty{ "blue", 20.0 };

    return 0;
}
```
**Explanation:** Each of the 4 constructors initializes the provided member(s) and relies on default member initializers for the rest.
</details>

### Exercise 2 (Official LearnCPP Quiz #2)
Reduce the number of constructors in the above program by using default arguments and delegating constructors.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>
#include <string>
#include <string_view>

class Ball
{
private:
	std::string m_color{ "black" };
	double m_radius{ 10.0 };

public:
	// Handles Ball(radius)
	Ball(double radius)
		: Ball{ "black", radius } // delegate to the other constructor
	{
		// We don't need to call print() here since it will be called by
		// the constructor we delegate to
	}

	// Handles Ball(color, radius), Ball(color), and Ball()
	Ball(std::string_view color = "black", double radius = 10.0)
		: m_color{ color }
		, m_radius{ radius }
	{
		print();
	}

	void print() const
	{
		std::cout << "Ball(" << m_color << ", " << m_radius << ")\n";
	}
};

int main()
{
    Ball def{};
    Ball blue{ "blue" };
    Ball twenty{ 20.0 };
    Ball blueTwenty{ "blue", 20.0 };

    return 0;
}
```
**Explanation:** `Ball(std::string_view, double)` with default arguments handles 3 of the 4 cases (`()`, `(color)`, and `(color, radius)`), while `Ball(double)` delegates to it.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████████░░░░░░░] 66.7% Complete (12/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 56.3% Complete (197/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.12 — Delegating constructors**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **153 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.13 — Temporary class objects](14_13_temporary_class_objects.md)
