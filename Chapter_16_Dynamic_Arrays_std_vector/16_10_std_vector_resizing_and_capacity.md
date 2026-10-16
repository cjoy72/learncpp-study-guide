# 16.10 — std::vector resizing and capacity

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 16.10 — std::vector resizing and capacity
> - **Chapter Progress:** `[███████████████░░░░░]` **76.9%** (Lesson 10 of 13 in *Chapter 16: Dynamic Arrays: std::vector*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **64.0%** (Lesson 224 of 350 | **126** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [16.9 — Array indexing and length using enumerators](16_9_array_indexing_and_length_using_enumerators.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 16: Dynamic Arrays: std::vector](README.md) &nbsp;|&nbsp; ➡️ **Next:** [16.11 — std::vector and stack behavior](16_11_std_vector_and_stack_behavior.md)

---

Source: [LearnCPP 16.10](https://www.learncpp.com/cpp-tutorial/stdvector-resizing-and-capacity/)

---

## Key Points

- **Fixed-Size vs. Dynamic Arrays**:
  - **Fixed-size arrays** (`std::array`, C-style arrays): Length must be known at instantiation and cannot be changed.
  - **Dynamic arrays** (`std::vector`): Length can be changed at runtime after instantiation.
- **Resizing at Runtime (`resize()`)**:
  - `v.resize(newLength)` changes the number of active elements:
    - If `newLength > size()`: Existing elements are preserved, and new elements are **value-initialized** (`0` for fundamental types).
    - If `newLength < size()`: Excess elements at the end are removed.
- **Length (`size()`) vs. Capacity (`capacity()`)**:
  - **Length**: How many elements are currently **in active use**.
  - **Capacity**: How many elements the vector has **allocated storage for** in memory (`v.capacity()`).
  - Separating capacity from length lets `std::vector` avoid expensive reallocations when shrinking and growing back!
- **Reallocation**:
  - When required length exceeds current capacity, `std::vector` allocates a new larger memory block, copies/moves all existing elements into it, and frees the old memory. **Reallocation is expensive—avoid unnecessary reallocations!**
- **Valid Indices Depend on Length, Not Capacity**:
  - Subscripting (`operator[]` and `at()`) is only valid for indices `0` to **`size() - 1`** (even if `capacity()` is larger!).
- **Shrinking Capacity (`shrink_to_fit()`)**:
  - Shrinking length via `v.resize(0)` does not reduce capacity. Call **`v.shrink_to_fit()`** to send a non-binding request to reduce capacity to match `size()`.

---

## Code Examples

### Example 1: `resize()`, `size()`, `capacity()`, and `shrink_to_fit()`
```cpp
#include <iostream>
#include <vector>

void printCapLen(const std::vector<int>& v)
{
    std::cout << "Capacity: " << v.capacity() << "  Length: " << v.size() << '\n';
}

int main()
{
    std::vector v{ 0, 1, 2, 3, 4 };
    printCapLen(v); // Capacity: 5  Length: 5

    v.resize(3);    // Shrinks length to 3, keeps capacity 5 (no reallocation!)
    printCapLen(v); // Capacity: 5  Length: 3

    v.resize(5);    // Grows length back to 5, value-initializes new elements to 0
    printCapLen(v); // Capacity: 5  Length: 5
    for (int i : v)
        std::cout << i << ' ';
    std::cout << '\n';

    v.resize(0);
    v.shrink_to_fit(); // Requests capacity reduction to match length (0)
    printCapLen(v);

    return 0;
}
```
**Output:**
```text
Capacity: 5  Length: 5
Capacity: 5  Length: 3
Capacity: 5  Length: 5
0 1 2 0 0 
Capacity: 0  Length: 0
```

---

## Exercises

### Exercise 1 (Official LearnCPP Quiz #1): Length vs. Capacity
1. What do the length and capacity of a `std::vector` represent?
2. Why are length and capacity separate values?
3. Are the valid indices for `std::vector` based on length or capacity?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Length** is the number of elements currently in active use. **Capacity** is the number of elements for which storage has been allocated in memory.
2. Capacity is tracked separately so that the `std::vector` can avoid expensive reallocations every time the length changes (e.g., when shrinking or pushing within existing capacity).
3. **Length** (`0` to `v.size() - 1`). Accessing an index `>= v.size()` is out-of-bounds undefined behavior, even if `index < v.capacity()`.
</details>

---

### Exercise 2: Predicting Elements After `resize()`
What does the following code print?
```cpp
std::vector v{ 10, 20, 30, 40 };
v.resize(2);
v.resize(4);
for (int x : v)
    std::cout << x << ' ';
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output:** `10 20 0 0 `
- `v.resize(2)` reduces the length to `2` (`{ 10, 20 }`), destroying elements at indices `2` and `3`.
- `v.resize(4)` increases the length back to `4`, value-initializing the two newly created `int` elements to `0` (`{ 10, 20, 0, 0 }`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████░░░░░] 76.9% Complete (10/13 Lessons in Chapter 16: Dynamic Arrays: std::vector)
[█████████████░░░░░░░] 64.0% Complete (224/350 Total Lessons in Course)
```

- **What you just studied:** You completed **16.10 — std::vector resizing and capacity**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 16: Dynamic Arrays: std::vector*.
- **Remaining in entire course:** **126 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [16.11 — std::vector and stack behavior](16_11_std_vector_and_stack_behavior.md)
