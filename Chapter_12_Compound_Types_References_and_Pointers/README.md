# Chapter 12: Compound Types: References and Pointers

> ### 📊 Chapter Study & Progress Tracker
> - **Course Position:** Lessons **153** to **168** of **350**
> - **Curriculum Milestone:** `[██████████░░░░░░░░░░]` **43.7% → 48.0%** of complete C++ curriculum
> - **Chapter Workload:** **16 lessons** | **182** lessons remaining after this chapter
> - **Status:** [ ] Chapter In Progress &nbsp;|&nbsp; [ ] Chapter Completed
>
> ⬅️ **Previous Chapter:** [Chapter F: Constexpr Functions](../Chapter_F_Constexpr_Functions/README.md) &nbsp;|&nbsp; 🏠 **Master Index:** [Course Overview](../README.md) &nbsp;|&nbsp; ➡️ **Next Chapter:** [Chapter 13: Compound Types: Enums and Structs](../Chapter_13_Compound_Types_Enums_and_Structs/README.md)

---


- [12.1 — Introduction to compound data types](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_1_introduction_to_compound_data_types.md)
- [12.2 — Value categories (lvalues and rvalues)](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_2_value_categories_lvalues_and_rvalues.md)
- [12.3 — Lvalue references](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_3_lvalue_references.md)
- [12.4 — Lvalue references to const](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_4_lvalue_references_to_const.md)
- [12.5 — Pass by lvalue reference](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_5_pass_by_lvalue_reference.md)
- [12.6 — Pass by const lvalue reference](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_6_pass_by_const_lvalue_reference.md)
- [12.7 — Introduction to pointers](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_7_introduction_to_pointers.md)
- [12.8 — Null pointers](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_8_null_pointers.md)
- [12.9 — Pointers and const](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_9_pointers_and_const.md)
- [12.10 — Pass by address](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_10_pass_by_address.md)
- [12.11 — Pass by address (part 2)](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_11_pass_by_address_part_2.md)
- [12.12 — Return by reference and return by address](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_12_return_by_reference_and_return_by_address.md)
- [12.13 — In and out parameters](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_13_in_and_out_parameters.md)
- [12.14 — Type deduction with pointers, references, and const](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_14_type_deduction_with_pointers_references_and_const.md)
- [12.15 — std::optional](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_15_std_optional.md)
- [12.x — Chapter 12 summary and quiz](file:///home/cjoy720/learncpp_study_guide/Chapter_12_Compound_Types_References_and_Pointers/12_x_chapter_12_summary_and_quiz.md)

## Subchapters & Progress Checklist

- [ ] **Lesson 153 (43.7%)** — [12.1 — Introduction to compound data types](12_1_introduction_to_compound_data_types.md)
- [ ] **Lesson 154 (44.0%)** — [12.2 — Value categories (lvalues and rvalues)](12_2_value_categories_lvalues_and_rvalues.md)
- [ ] **Lesson 155 (44.3%)** — [12.3 — Lvalue references](12_3_lvalue_references.md)
- [ ] **Lesson 156 (44.6%)** — [12.4 — Lvalue references to const](12_4_lvalue_references_to_const.md)
- [ ] **Lesson 157 (44.9%)** — [12.5 — Pass by lvalue reference](12_5_pass_by_lvalue_reference.md)
- [ ] **Lesson 158 (45.1%)** — [12.6 — Pass by const lvalue reference](12_6_pass_by_const_lvalue_reference.md)
- [ ] **Lesson 159 (45.4%)** — [12.7 — Introduction to pointers](12_7_introduction_to_pointers.md)
- [ ] **Lesson 160 (45.7%)** — [12.8 — Null pointers](12_8_null_pointers.md)
- [ ] **Lesson 161 (46.0%)** — [12.9 — Pointers and const](12_9_pointers_and_const.md)
- [ ] **Lesson 162 (46.3%)** — [12.10 — Pass by address](12_10_pass_by_address.md)
- [ ] **Lesson 163 (46.6%)** — [12.11 — Pass by address (part 2)](12_11_pass_by_address_part_2.md)
- [ ] **Lesson 164 (46.9%)** — [12.12 — Return by reference and return by address](12_12_return_by_reference_and_return_by_address.md)
- [ ] **Lesson 165 (47.1%)** — [12.13 — In and out parameters](12_13_in_and_out_parameters.md)
- [ ] **Lesson 166 (47.4%)** — [12.14 — Type deduction with pointers, references, and const](12_14_type_deduction_with_pointers_references_and_const.md)
- [ ] **Lesson 167 (47.7%)** — [12.15 — std::optional](12_15_std_optional.md)
- [ ] **Lesson 168 (48.0%)** — [12.x — Chapter 12 summary and quiz](12_x_chapter_12_summary_and_quiz.md)

---

## 💡 How to Complete This Chapter Efficiently
1. **Study Subchapters Sequentially:** Work through each lesson in order—each builds on earlier concepts.
2. **Compile the Examples:** Type out or test key code snippets in your IDE or compiler.
3. **Solve the Exercises:** Always try the exercises yourself before opening the solution blocks.
4. **Track Your Progress:** Check off each lesson above as you finish to maintain momentum!
