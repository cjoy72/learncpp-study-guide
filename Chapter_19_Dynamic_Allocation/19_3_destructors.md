# 19.3 — Destructors

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 19.3 — Destructors
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 3 of 6 in *Chapter 19: Dynamic Allocation*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **71.1%** (Lesson 249 of 350 | **101** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [19.2 — Dynamically allocating arrays](19_2_dynamically_allocating_arrays.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 19: Dynamic Allocation](README.md) &nbsp;|&nbsp; ➡️ **Next:** [19.4 — Pointers to pointers and dynamic multidimensional arrays](19_4_pointers_to_pointers_and_dynamic_multidimensional_arrays.md)

---

A **destructor** is a special class member function automatically called when an object of that class is destroyed (goes out of scope or is explicitly `delete`d) to clean up resources.

## Key Points

- **Destructor Naming Rules**:
  1. Same name as the class, prefixed with a tilde (`~ClassName()`).
  2. Takes **no parameters** (cannot be overloaded; only one destructor per class).
  3. Has **no return type**.
- **RAII (Resource Acquisition Is Initialization)**: Ties resource management to the lifetime of automatic (stack) objects:
  - Acquire the resource (e.g., `new[]`, file handle, lock) in the **constructor**.
  - Release the resource (e.g., `delete[]`, close file) automatically in the **destructor**.
  - Prevents memory leaks! `std::vector` and `std::string` use RAII under the hood.
- **Disable Shallow Copies (`= delete`)**: If a class manages raw dynamic memory and doesn't implement deep copying yet, delete its copy constructor and copy assignment operator (`ClassName(const ClassName&) = delete;`).
- **`std::exit()` Warning**: Calling `std::exit()` terminates the program immediately without unwinding the stack or calling local destructors.

---

## Code Examples

### Example 1: RAII `IntArray` Class with Destructor

```cpp
#include <cassert>
#include <cstddef>
#include <iostream>

class IntArray
{
private:
    int* m_array{};
    int m_length{};

public:
    IntArray(int length)
    {
        assert(length > 0);
        m_array = new int[static_cast<std::size_t>(length)]{};
        m_length = length;
    }

    ~IntArray() // Destructor cleans up heap memory automatically!
    {
        delete[] m_array;
        std::cout << "~IntArray() freed " << m_length << " ints\n";
    }

    // Prevent shallow copies
    IntArray(const IntArray&) = delete;
    IntArray& operator=(const IntArray&) = delete;

    void setValue(int index, int value) { m_array[index] = value; }
    int getValue(int index) const { return m_array[index]; }
    int getLength() const { return m_length; }
};

int main()
{
    IntArray ar(5);
    for (int i{ 0 }; i < ar.getLength(); ++i)
        ar.setValue(i, (i + 1) * 10);

    std::cout << "Element 3 is: " << ar.getValue(3) << '\n';

    return 0;
} // ar goes out of scope here -> ~IntArray() is called automatically!
```

---

## Exercises

### Exercise 1: Constructor & Destructor Execution Order
Trace the exact output of the following program:
```cpp
#include <iostream>

class Tracker
{
    int m_id{};
public:
    Tracker(int id) : m_id{ id } { std::cout << "C" << m_id << ' '; }
    ~Tracker() { std::cout << "D" << m_id << ' '; }
};

int main()
{
    Tracker t1{ 1 };
    Tracker* t2{ new Tracker{ 2 } };
    {
        Tracker t3{ 3 };
    }
    delete t2;
    return 0;
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

**Output**: `C1 C2 C3 D3 D2 D1 `
1. `t1` is constructed on the stack (`C1`).
2. `t2` is constructed on the heap (`C2`).
3. `t3` is constructed in the nested block (`C3`) and immediately destroyed when the nested block exits (`D3`).
4. `delete t2;` destroys `t2` (`D2`).
5. `main()` ends, destroying `t1` (`D1`).
</details>

---

### Exercise 2: Write an RAII `DoubleBuffer` Class
Create a class `DoubleBuffer` that dynamically allocates an array of `double` in its constructor, provides `double& operator[](int index)` for element access, disables copying, and frees the memory in its destructor.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <cassert>
#include <cstddef>
#include <iostream>

class DoubleBuffer
{
private:
    double* m_data{};
    int m_size{};

public:
    explicit DoubleBuffer(int size)
        : m_size{ size }
    {
        assert(size > 0);
        m_data = new double[static_cast<std::size_t>(size)]{};
    }

    ~DoubleBuffer()
    {
        delete[] m_data;
    }

    DoubleBuffer(const DoubleBuffer&) = delete;
    DoubleBuffer& operator=(const DoubleBuffer&) = delete;

    double& operator[](int index)
    {
        assert(index >= 0 && index < m_size);
        return m_data[index];
    }

    int size() const { return m_size; }
};

int main()
{
    DoubleBuffer buf(3);
    buf[0] = 1.5;
    buf[1] = 2.5;
    buf[2] = buf[0] + buf[1];

    std::cout << "buf[2] = " << buf[2] << '\n';
    return 0;
}
```
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (3/6 Lessons in Chapter 19: Dynamic Allocation)
[██████████████░░░░░░] 71.1% Complete (249/350 Total Lessons in Course)
```

- **What you just studied:** You completed **19.3 — Destructors**.
- **Remaining in this chapter:** **3 lessons** remaining in *Chapter 19: Dynamic Allocation*.
- **Remaining in entire course:** **101 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [19.4 — Pointers to pointers and dynamic multidimensional arrays](19_4_pointers_to_pointers_and_dynamic_multidimensional_arrays.md)
