# 22.x — Chapter 22 summary and quiz

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 22.x — Chapter 22 summary and quiz
> - **Chapter Progress:** `[████████████████████]` **100.0%** (Lesson 8 of 8 in *Chapter 22: Move Semantics and Smart Pointers*)
> - **Overall Course Progress:** `[████████████████░░░░]` **81.1%** (Lesson 284 of 350 | **66** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.7 — Circular dependency issues with std::shared_ptr, and std::weak_ptr](22_7_circular_dependency_issues_with_std_shared_ptr_and_std_weak_ptr.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 22: Move Semantics and Smart Pointers](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.1 — Object relationships](../Chapter_23_Object_Relationships/23_1_object_relationships.md)

---

Source: [LearnCPP 22.x](https://www.learncpp.com/cpp-tutorial/chapter-22-summary-and-quiz/)

---

## Chapter Summary

- **Smart Pointers**: RAII wrappers that free dynamic resources automatically upon scope exit.
- **R-value References (`&&`)**: Bind to temporary objects; foundational for move semantics.
- **Move Semantics**: Steals resources from expiring rvalues instead of performing expensive deep copies.
- **`std::move`**: Casts an lvalue to an rvalue reference to allow moving.
- **`std::unique_ptr`**: Single, non-copyable ownership. Default choice. Created with `std::make_unique`.
- **`std::shared_ptr`**: Reference-counted shared ownership. Created with `std::make_shared`.
- **`std::weak_ptr`**: Non-owning observer that breaks circular references between `std::shared_ptr`s.

---

## Comprehensive Chapter Quiz

### Question 1: Pointer Selection Guidelines (Official LearnCPP Quiz)
Explain when you should use each of the following:
1. `std::unique_ptr`
2. `std::shared_ptr`
3. `std::weak_ptr`
4. `std::auto_ptr`

<details>
<summary><b>Solution & Explanation</b></summary>

1. **`std::unique_ptr`**: Use when managing a dynamically allocated resource with sole, exclusive ownership that is not shared.
2. **`std::shared_ptr`**: Use when multiple independent owners need to share a dynamically allocated resource, keeping it alive until all owners release it.
3. **`std::weak_ptr`**: Use when you need to observe or access a `std::shared_ptr` resource without extending its lifetime or to break circular reference cycles.
4. **`std::auto_ptr`**: **Never use.** Deprecated in C++11 and removed in C++17 due to dangerous copy semantics.
</details>

---

### Question 2: Move Semantics and R-values (Official LearnCPP Quiz)
Explain why move semantics is specifically focused around r-values.

<details>
<summary><b>Solution & Explanation</b></summary>

R-values are temporary expressions scheduled for destruction immediately after evaluation. Because they are about to be destroyed, stealing their resources is completely safe and avoids wasteful deep copying followed by immediate destruction.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████████] 100.0% Complete (8/8 Lessons in Chapter 22: Move Semantics and Smart Pointers)
[████████████████░░░░] 81.1% Complete (284/350 Total Lessons in Course)
```

- **What you just studied:** You completed **22.x — Chapter 22 summary and quiz**.
- **Remaining in this chapter:** **0 lessons** remaining in *Chapter 22: Move Semantics and Smart Pointers*.
- **Remaining in entire course:** **66 lessons** left to complete all 350 lessons.
- 🎉 **Chapter Complete!** Continue to the next chapter: [23.1 — Object relationships](../Chapter_23_Object_Relationships/23_1_object_relationships.md)
