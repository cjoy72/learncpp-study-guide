# 22.6 — std::shared_ptr

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.6 — std::shared_ptr
> - **Chapter Progress:** `[███████████████░░░░░]` **75.0%** (Lesson 6 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **80.6%** (Lesson 282 of 350 | **68** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.5 — std::unique_ptr](22_5_std_unique_ptr.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr](22_7_circular_dependency_issues_with_std_shared_ptr_and_std_weak_ptr.md)

---

Source: [LearnCPP 22.6](https://www.learncpp.com/cpp-tutorial/stdshared_ptr/)

---

## Key Points

- **`std::shared_ptr` (`<memory>`)**:
  - Manages dynamically allocated objects with **shared ownership**.
  - Multiple `std::shared_ptr` instances can point to the same resource.
  - Maintains an internal **reference count** (control block).
  - Every copy increases the reference count by 1; destruction decreases it by 1.
  - The resource is deallocated only when the reference count drops to **0**.
- **Always Use `std::make_shared`**:
  - `std::make_shared<T>(args...)` performs a single memory allocation for both the object and the control block (faster and cache-friendly).
- **Pitfall**:
  - Never create two independent `std::shared_ptr` objects from the same raw pointer address! They will maintain separate control blocks and double-free the resource.

---

## Code Examples

### Example 1: `std::shared_ptr` Reference Counting
```cpp
#include <iostream>
#include <memory>

class Resource
{
public:
    Resource() { std::cout << "Resource created
"; }
    ~Resource() { std::cout << "Resource destroyed
"; }
};

int main()
{
    auto ptr1{ std::make_shared<Resource>() };
    std::cout << "Use count: " << ptr1.use_count() << '
'; // 1

    {
        auto ptr2{ ptr1 }; // Shared ownership (shallow copy of smart pointer)
        std::cout << "Use count inside block: " << ptr1.use_count() << '
'; // 2
    } // ptr2 destroyed here, use_count drops to 1

    std::cout << "Use count after block: " << ptr1.use_count() << '
'; // 1

    return 0; // ptr1 destroyed here, use_count drops to 0, Resource destroyed!
}
```

---

## Exercises

### Exercise 1: Independent Control Blocks Bug (Official LearnCPP Quiz)
What is the bug in the following snippet, and how should it be fixed?
```cpp
auto* res = new Resource{};
std::shared_ptr<Resource> ptr1{ res };
std::shared_ptr<Resource> ptr2{ res };
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Bug**: `ptr1` and `ptr2` are created from the same raw pointer independently, meaning each creates its own separate reference count control block unaware of the other. When `ptr1` goes out of scope, it deletes `res`. When `ptr2` goes out of scope, it attempts to delete `res` again, causing a double-free crash!

**Fix**: Use `std::make_shared` and copy the smart pointer:
```cpp
auto ptr1{ std::make_shared<Resource>() };
auto ptr2{ ptr1 };
```
</details>

---

### Exercise 2: Overhead of `std::shared_ptr`
Why is `std::unique_ptr` preferred over `std::shared_ptr` when shared ownership is not needed?

<details>
<summary><b>Solution & Explanation</b></summary>

`std::shared_ptr` requires an extra dynamic allocation for the reference counting control block, stores two pointers (16 bytes on 64-bit platforms), and performs atomic increment/decrement operations on every copy and destruction, adding performance and memory overhead.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 75.0% Complete (6/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 80.6% Complete (282/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.6 — std::shared_ptr**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **68 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr](22_7_circular_dependency_issues_with_std_shared_ptr_and_std_weak_ptr.md)
