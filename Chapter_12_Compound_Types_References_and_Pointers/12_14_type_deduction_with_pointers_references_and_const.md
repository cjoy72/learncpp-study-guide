# 12.14 — Type deduction with pointers, references, and const

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 12.14 — Type deduction with pointers, references, and const
> - **Chapter Progress:** `[██████████████████░░]` **87.5%** (Lesson 14 of 16 in *Chapter 12: Compound Types: References and Pointers*)
> - **Overall Course Progress:** `[█████████░░░░░░░░░░░]` **47.4%** (Lesson 166 of 350 | **184** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [12.13 — In and out parameters](12_13_in_and_out_parameters.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 12: Compound Types: References and Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [12.15 — std::optional](12_15_std_optional.md)

---

## Key Points
- **Top-level vs. low-level `const`**:
  - **Top-level `const`**: Applies to the object itself (e.g., `const int x`, `int* const ptr`).
  - **Low-level `const`**: Applies to the object being referenced or pointed to (e.g., `const int& ref`, `const int* ptr`).
- **What `auto` drops**:
  1. `auto` **first drops references** (unless `auto&` is specified). Dropping a reference from `const T&` turns its low-level `const` into a top-level `const` (`const T`).
  2. `auto` **then drops top-level `const`** (unless `const auto` or `constexpr auto` is specified). Low-level `const` is **never** dropped.
  3. `constexpr` is not part of the type system and is never deduced; reapply `constexpr` explicitly if needed.
- **Type deduction and pointers**:
  - `auto` **does NOT drop pointers**.
  - `auto*` requires a pointer initializer (compile error otherwise) and gives explicit control over both low-level (`const auto*`) and top-level (`auto* const`) `const`.
  - With plain `auto`, both `const auto` and `auto const` apply top-level `const` (making a `const` pointer `T* const`).
- **Best practice**: Always explicitly reapply `&`, `*`, `const`, or `constexpr` on `auto` declarations (even when redundant) to document your intent and prevent mistakes.

## Code Examples

### Example 1: Type Deduction with `const` References and Pointers
```cpp
#include <string>

const std::string& getConstRef();
const std::string* const getConstPtrToConst();

int main()
{
    auto r1{ getConstRef() };        // std::string (ref dropped, then top-level const dropped)
    const auto r2{ getConstRef() };  // const std::string
    auto& r3{ getConstRef() };       // const std::string& (ref kept, so low-level const kept)
    const auto& r4{ getConstRef() }; // const std::string& (preferred: explicit const)

    auto p1{ getConstPtrToConst() };               // const std::string* (top-level const dropped)
    const auto p2{ getConstPtrToConst() };         // const std::string* const (top-level const reapplied)
    const auto* p3{ getConstPtrToConst() };        // const std::string* (explicit low-level const)
    const auto* const p4{ getConstPtrToConst() };  // const std::string* const (both explicit)

    return 0;
}
```

## Exercises

### Exercise 1: Deduce the Exact Types for References
Given `const int& getVal();`, what is the exact type of each variable below?
1. `auto a{ getVal() };`
2. `const auto b{ getVal() };`
3. `auto& c{ getVal() };`
4. `const auto& d{ getVal() };`

<details><summary><b>Solution & Explanation</b></summary>

1. `a` has type **`int`** (reference is dropped first, turning `const int&` into `const int`, and then top-level `const` is dropped).
2. `b` has type **`const int`** (reference and top-level `const` dropped, then `const` reapplied).
3. `c` has type **`const int&`** (reference is reapplied, so low-level `const` is preserved).
4. `d` has type **`const int&`** (same as `c`, with `const` explicitly stated).
</details>

### Exercise 2: Deduce the Exact Types for Pointers
Given `int x{ 5 }; int* getPtr() { return &x; }`, what is the exact type of each variable below?
1. `const auto p1{ getPtr() };`
2. `const auto* p2{ getPtr() };`
3. `auto* const p3{ getPtr() };`

<details><summary><b>Solution & Explanation</b></summary>

1. `p1` has type **`int* const`** (`const auto` applies top-level `const` to the deduced pointer type `int*`, creating a `const` pointer to non-const `int`).
2. `p2` has type **`const int*`** (`const` is to the left of `*`, making it a non-const pointer to `const int`).
3. `p3` has type **`int* const`** (`const` is to the right of `*`, making it a `const` pointer to non-const `int`).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████████░░] 87.5% Complete (14/16 Lessons in Chapter 12: Compound Types: References and Pointers)
[█████████░░░░░░░░░░░] 47.4% Complete (166/350 Total Lessons in Course)
```

- **What you just studied:** You completed **12.14 — Type deduction with pointers, references, and const**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 12: Compound Types: References and Pointers*.
- **Remaining in entire course:** **184 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [12.15 — std::optional](12_15_std_optional.md)
