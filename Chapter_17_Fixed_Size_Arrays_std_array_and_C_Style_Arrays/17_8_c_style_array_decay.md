# 17.8 — C-style array decay

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 17.8 — C-style array decay
> - **Chapter Progress:** `[███████████░░░░░░░░░]` **57.1%** (Lesson 8 of 14 in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*)
> - **Overall Course Progress:** `[█████████████░░░░░░░]` **67.1%** (Lesson 235 of 350 | **115** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [17.7 — Introduction to C-style arrays](17_7_introduction_to_c_style_arrays.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](README.md) &nbsp;|&nbsp; ➡️ **Next:** [17.9 — Pointer arithmetic and subscripting](17_9_pointer_arithmetic_and_subscripting.md)

---

Source: [LearnCPP 17.8](https://www.learncpp.com/cpp-tutorial/c-style-array-decay/)

---

## Key Points

- **Array Decay**:
  - When evaluated in most expressions, a C-style array **implicitly converts (decays) into a pointer** to its first element (`&arr[0]`).
- **Function Parameter Decay**:
  - In a function declaration, `void foo(int arr[])` or `void foo(int arr[5])` is rewritten by the compiler as `void foo(int* arr)`.
  - Inside the function, `sizeof(arr)` returns the size of a pointer (8 bytes on 64-bit systems), **not** the size of the array!
  - Range-based `for` loops do not work on decayed pointers because length is lost.
- **Exceptions to Decay**:
  - When used as operand of `sizeof(arr)` (returns total byte size of array).
  - When used with address-of `&arr` (returns pointer to whole array `int(*)[N]`).

---

## Code Examples

### Example 1: Array Decay in Functions
```cpp
#include <iostream>

void printSize(int arr[]) // Actually: int* arr
{
    // WARNING: arr has decayed to a pointer!
    std::cout << "Decayed pointer size: " << sizeof(arr) << " bytes
"; // 8 bytes!
}

int main()
{
    int array[]{ 1, 2, 3, 4, 5 }; // 5 * 4 = 20 bytes

    std::cout << "Array size: " << sizeof(array) << " bytes
"; // 20 bytes
    printSize(array);

    return 0;
}
```

---

## Exercises

### Exercise 1: What is Array Decay? (Official LearnCPP Quiz)
What is array decay, and why is it dangerous?

<details>
<summary><b>Solution & Explanation</b></summary>

Array decay is the implicit conversion of a C-style array to a pointer to its first element (`T*`). It is dangerous because the resulting pointer completely loses all array length information, making boundary checking impossible and inviting buffer overflow bugs.
</details>

---

### Exercise 2: Range-based For on Decayed Array (Official LearnCPP Quiz)
Why does the following code fail to compile?
```cpp
void print(int arr[])
{
    for (int x : arr)
        std::cout << x << ' ';
}
```

<details>
<summary><b>Solution & Explanation</b></summary>

`arr` decays to `int*`. A range-based for loop requires `std::begin()` and `std::end()` (or a known array length) to determine the loop boundaries. A raw pointer does not possess length information.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████░░░░░░░░░] 57.1% Complete (8/14 Lessons in Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays)
[█████████████░░░░░░░] 67.1% Complete (235/350 Total Lessons in Course)
```

- **What you just studied:** You completed **17.8 — C-style array decay**.
- **Remaining in this chapter:** **6 lessons** remaining in *Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays*.
- **Remaining in entire course:** **115 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [17.9 — Pointer arithmetic and subscripting](17_9_pointer_arithmetic_and_subscripting.md)
