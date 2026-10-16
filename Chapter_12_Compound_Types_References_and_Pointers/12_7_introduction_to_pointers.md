# 12.7 — Introduction to pointers

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.7 — Introduction to pointers
> - **Chapter Progress:** `[█████████░░░░░░░░░░░]` **43.8%** (Lesson 7 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **45.4%** (Lesson 159 of 350 | **191** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.6 — Pass by const lvalue reference](12_6_pass_by_const_lvalue_reference.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.8 — Null pointers](12_8_null_pointers.md)

---

## Key Points
- **Address-of operator (`&`)**: Unary operator that returns a pointer containing the memory address of its operand (e.g., `&x` has type `int*` if `x` is an `int`).
- **Dereference operator (`*`)**: Unary operator that accesses the object at a given memory address as an lvalue (e.g., `*ptr`).
- **Pointer (`T*`)**: An object that holds a memory address as its value.
  - **Best practice**: Place the asterisk next to the type name (`int* ptr`), and **always initialize your pointers**! Uninitialized pointers are **wild pointers** (dereferencing them is undefined behavior).
- **Assignment with pointers**:
  - `ptr = &y;` changes **what the pointer points at** (reseats the pointer).
  - `*ptr = 6;` changes **the value of the object being pointed at**.
- **Pointers vs. References**:
  - Pointers are objects, can be reseated, and can point to nothing (`nullptr`).
  - References are not objects, must be initialized, cannot be reseated, and cannot be null.
- **Size of pointers**: Always fixed by the executable's architecture (4 bytes on 32-bit, 8 bytes on 64-bit), regardless of the pointed-to object's size.
- **Dangling pointer**: A pointer holding the address of a destroyed object. Dereferencing a dangling pointer causes **undefined behavior** (any other use of its invalid address value is implementation-defined).

## Code Examples

### Example 1: Address-of, Dereference, Reseating, and Modifying via Pointers
```cpp
#include <iostream>

int main()
{
    int x{ 5 };
    int y{ 10 };

    int* ptr{ &x };            // ptr holds the address of x
    std::cout << *ptr << '\n'; // prints 5

    *ptr = 7;                  // modifies x through ptr
    std::cout << x << '\n';    // prints 7

    ptr = &y;                  // reseats ptr to point at y
    std::cout << *ptr << '\n'; // prints 10

    return 0;
}
```

## Exercises

### Exercise 1: Official LearnCPP Quiz — Question #1
What values does this program print? Assume a `short` is 2 bytes, and a 32-bit machine.
```cpp
#include <iostream>

int main()
{
	short value{ 7 }; // &value = 0012FF60
	short otherValue{ 3 }; // &otherValue = 0012FF54

	short* ptr{ &value };

	std::cout << &value << '\n';
	std::cout << value << '\n';
	std::cout << ptr << '\n';
	std::cout << *ptr << '\n';
	std::cout << '\n';

	*ptr = 9;

	std::cout << &value << '\n';
	std::cout << value << '\n';
	std::cout << ptr << '\n';
	std::cout << *ptr << '\n';
	std::cout << '\n';

	ptr = &otherValue;

	std::cout << &otherValue << '\n';
	std::cout << otherValue << '\n';
	std::cout << ptr << '\n';
	std::cout << *ptr << '\n';
	std::cout << '\n';

	std::cout << sizeof(ptr) << '\n';
	std::cout << sizeof(*ptr) << '\n';

	return 0;
}
```

<details><summary><b>Solution & Explanation</b></summary>

**Output:**
```text
0012FF60
7
0012FF60
7

0012FF60
9
0012FF60
9

0012FF54
3
0012FF54
3

4
2
```
**Explanation:** On a 32-bit machine, pointers are 32 bits (4 bytes), so `sizeof(ptr)` is `4`. Because `ptr` is a `short*`, `*ptr` is a `short` (2 bytes), so `sizeof(*ptr)` is `2`.
</details>

### Exercise 2: Official LearnCPP Quiz — Question #2
What’s wrong with this snippet of code?
```cpp
int v1{ 45 };
int* ptr{ &v1 }; // initialize ptr with address of v1

int v2 { 78 };
*ptr = &v2;     // assign ptr to address of v2
```

<details><summary><b>Solution & Explanation</b></summary>

The last line (`*ptr = &v2;`) does not compile. `*ptr` dereferences the pointer to get the `int` object it points to, and you cannot assign an address (`&v2`, of type `int*`) to an `int`. To make `ptr` point to `v2`, omit the dereference operator:
```cpp
ptr = &v2;
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[█████████░░░░░░░░░░░] 43.8% Complete (7/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 45.4% Complete (159/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.7 — Introduction to pointers**.
- **Remaining in this chapter:** **9 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **191 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.8 — Null pointers](12_8_null_pointers.md)
