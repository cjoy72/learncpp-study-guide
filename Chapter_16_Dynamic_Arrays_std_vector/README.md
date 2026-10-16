# Chapter 16: Dynamic Arrays: `std::vector`

> ### 📊 Chapter Study & Progress Tracker
> - **Course Position:** Lessons **215** to **227** of **350**
> - **Curriculum Milestone:** `[█████████████░░░░░░░]` **61.4% → 64.9%** of complete C++ curriculum
> - **Chapter Workload:** **13 lessons** | **123** lessons remaining after this chapter
> - **Status:** [ ] Chapter In Progress &nbsp;|&nbsp; [ ] Chapter Completed
>
> ⬅️ **Previous Chapter:** [Chapter 15: More on Classes](../Chapter_15_More_on_Classes/README.md) &nbsp;|&nbsp; 🏠 **Master Index:** [Course Overview](../README.md) &nbsp;|&nbsp; ➡️ **Next Chapter:** [Chapter 17: Fixed-Size Arrays: std::array and C-Style Arrays](../Chapter_17_Fixed_Size_Arrays_std_array_and_C_Style_Arrays/README.md)

---


Welcome to Chapter 16! Here you will master containers, contiguous arrays, and C++'s premier dynamic array class template: `std::vector`. You will learn list construction, subscripting (`operator[]` vs. `at()`), handling the unsigned `size_type` / `std::size_t` sign challenge, passing and returning vectors efficiently (with an introduction to move semantics), array traversal with indexed and range-based `for` loops, indexing with enumerators, dynamic resizing vs. capacity (`resize()`, `reserve()`, `shrink_to_fit()`), stack operations (`push_back()`, `pop_back()`, `emplace_back()`), and why to avoid `std::vector<bool>`.

---

## Subchapters & Progress Checklist

- [ ] **Lesson 215 (61.4%)** — [16.1 — Introduction to containers and arrays](16_1_introduction_to_containers_and_arrays.md)
- [ ] **Lesson 216 (61.7%)** — [16.2 — Introduction to std::vector and list constructors](16_2_introduction_to_std_vector_and_list_constructors.md)
- [ ] **Lesson 217 (62.0%)** — [16.3 — std::vector and the unsigned length and subscript problem](16_3_std_vector_and_the_unsigned_length_and_subscript_problem.md)
- [ ] **Lesson 218 (62.3%)** — [16.4 — Passing std::vector](16_4_passing_std_vector.md)
- [ ] **Lesson 219 (62.6%)** — [16.5 — Returning std::vector, and an introduction to move semantics](16_5_returning_std_vector_and_an_introduction_to_move_semantics.md)
- [ ] **Lesson 220 (62.9%)** — [16.6 — Arrays and loops](16_6_arrays_and_loops.md)
- [ ] **Lesson 221 (63.1%)** — [16.7 — Arrays, loops, and sign challenge solutions](16_7_arrays_loops_and_sign_challenge_solutions.md)
- [ ] **Lesson 222 (63.4%)** — [16.8 — Range-based for loops (for-each)](16_8_range_based_for_loops_for_each.md)
- [ ] **Lesson 223 (63.7%)** — [16.9 — Array indexing and length using enumerators](16_9_array_indexing_and_length_using_enumerators.md)
- [ ] **Lesson 224 (64.0%)** — [16.10 — std::vector resizing and capacity](16_10_std_vector_resizing_and_capacity.md)
- [ ] **Lesson 225 (64.3%)** — [16.11 — std::vector and stack behavior](16_11_std_vector_and_stack_behavior.md)
- [ ] **Lesson 226 (64.6%)** — [16.12 — std::vector\<bool\>](16_12_std_vector_bool.md)
- [ ] **Lesson 227 (64.9%)** — [16.x — Chapter 16 Summary and Comprehensive Quiz](16_x_chapter_16_summary_and_quiz.md)

---

## 💡 How to Complete This Chapter Efficiently
1. **Study Subchapters Sequentially:** Work through each lesson in order—each builds on earlier concepts.
2. **Compile the Examples:** Type out or test key code snippets in your IDE or compiler.
3. **Solve the Exercises:** Always try the exercises yourself before opening the solution blocks.
4. **Track Your Progress:** Check off each lesson above as you finish to maintain momentum!
