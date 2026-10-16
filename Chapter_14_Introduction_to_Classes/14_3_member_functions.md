# 14.3 — Member functions

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 14.3 — Member functions
> - **Chapter Progress:** `[███░░░░░░░░░░░░░░░░░]` **16.7%** (Lesson 3 of 18 in *Chapter 14: Introduction to Classes*)
> - **Overall Course Progress:** `[███████████░░░░░░░░░]` **53.7%** (Lesson 188 of 350 | **162** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [14.2 — Introduction to classes](14_2_introduction_to_classes.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 14: Introduction to Classes](README.md) &nbsp;|&nbsp; ➡️ **Next:** [14.4 — Const class objects and const member functions](14_4_const_class_objects_and_const_member_functions.md)

---

## Key Points
- **Member functions** (called *methods* in Java/C#) are functions declared inside a class type definition (`struct`, `class`, or `union`). Functions outside are **non-member functions** (or *free functions*).
- Member functions defined inside the class definition are **implicitly `inline`**.
- **Implicit object**: Must call non-static member functions on an object using `.` (e.g., `today.print()`). `today` is implicitly passed to `print()`, and unprefixed member names inside `print()` refer to `today`'s members.
- **Declaration order**: Inside a class definition, member variables and member functions can be declared in any order (the compiler implicitly forward-declares member functions and moves definitions after the class).
- **Warning**: Data members are initialized in order of declaration. Do not reference later-declared data members inside default member initializers (causes undefined behavior).
- Member functions can be **overloaded**.
- **Best practices**:
  - Structs can have normal member functions, but avoid giving structs constructors (which makes them non-aggregates).
  - If a class type has **no data members**, prefer using a `namespace` instead.

## Code Examples

### Example 1: Member Functions and the Implicit Object
```cpp
#include <iostream>
#include <string>
#include <string_view>

struct Date
{
    int year{};
    int month{};
    int day{};

    void print()
    {
        std::cout << year << '/' << month << '/' << day << '\n';
    }

    void print(std::string_view prefix) // overloaded member function
    {
        std::cout << prefix << year << '/' << month << '/' << day << '\n';
    }
};

struct Person
{
    std::string name{};
    int age{};

    void kisses(const Person& person)
    {
        // `name` refers to implicit object; `person.name` refers to explicit argument
        std::cout << name << " kisses " << person.name << '\n';
    }
};

int main()
{
    Date today{ 2020, 10, 14 };
    today.day = 16;
    today.print();
    today.print("The date is: ");

    Person joe{ "Joe", 29 };
    Person kate{ "Kate", 27 };
    joe.kisses(kate);

    return 0;
}
```

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1)
Create a struct called `IntPair` that holds two integers. Add a member function named `print` that prints the value of the two integers so the following program compiles and outputs `p1: Pair(1, 2)` and `p2: Pair(3, 4)`:
```cpp
#include <iostream>

// Provide the definition for IntPair and the print() member function here

int main()
{
	IntPair p1 {1, 2};
	IntPair p2 {3, 4};

	std::cout << "p1: ";
	p1.print();

	std::cout << "p2: ";
	p2.print();

	return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct IntPair
{
	int first{};
	int second{};

	void print()
	{
		std::cout << "Pair(" << first << ", " << second << ")\n";
	}
};

int main()
{
	IntPair p1 {1, 2};
	IntPair p2 {3, 4};

	std::cout << "p1: ";
	p1.print();

	std::cout << "p2: ";
	p2.print();

	return 0;
}
```
**Explanation:** `print()` is defined inside `IntPair` and accesses `first` and `second` on the implicit object (`p1` or `p2`).
</details>

### Exercise 2 (Official LearnCPP Quiz #2)
Add a new member function to `IntPair` named `isEqual` that returns a Boolean indicating whether one `IntPair` is equal to another, so that `p1.isEqual(p1)` is true and `p1.isEqual(p2)` is false.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <iostream>

struct IntPair
{
	int first{};
	int second{};

	void print()
	{
		std::cout << "Pair(" << first << ", " << second << ")\n";
	}

	bool isEqual(IntPair a)
	{
		return (first == a.first) && (second == a.second);
	}
};

int main()
{
	IntPair p1 {1, 2};
	IntPair p2 {3, 4};

	std::cout << "p1: ";
	p1.print();

	std::cout << "p2: ";
	p2.print();

	std::cout << "p1 and p1 " << (p1.isEqual(p1) ? "are equal\n" : "are not equal\n");
	std::cout << "p1 and p2 " << (p1.isEqual(p2) ? "are equal\n" : "are not equal\n");

	return 0;
}
```
**Explanation:** Inside `isEqual()`, `first` and `second` belong to the implicit object (`p1`), while `a.first` and `a.second` belong to the parameter `a`.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███░░░░░░░░░░░░░░░░░] 16.7% Complete (3/18 Lessons in Chapter 14: Introduction to Classes)
[███████████░░░░░░░░░] 53.7% Complete (188/350 Total Lessons in Course)
```

- **What you just studied:** You completed **14.3 — Member functions**.
- **Remaining in this chapter:** **15 lessons** remaining in *Chapter 14: Introduction to Classes*.
- **Remaining in entire course:** **162 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [14.4 — Const class objects and const member functions](14_4_const_class_objects_and_const_member_functions.md)
