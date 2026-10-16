# Chapter 27: Exceptions

> ### 📊 Chapter Study & Progress Tracker
> - **Course Position:** Lessons **322** to **332** of **350**
> - **Curriculum Milestone:** `[███████████████████░]` **92.0% → 94.9%** of complete C++ curriculum
> - **Chapter Workload:** **11 lessons** | **18** lessons remaining after this chapter
> - **Status:** [ ] Chapter In Progress &nbsp;|&nbsp; [ ] Chapter Completed
>
> ⬅️ **Previous Chapter:** [Chapter 26: Templates and Classes](../Chapter_26_Templates_and_Classes/README.md) &nbsp;|&nbsp; 🏠 **Master Index:** [Course Overview](../README.md) &nbsp;|&nbsp; ➡️ **Next Chapter:** [Chapter 28: Input and Output (I/O)](../Chapter_28_Input_and_Output/README.md)

---


Welcome to Chapter 27! In this chapter, you will learn modern C++ exception handling. You will explore why exceptions are needed, basic `try`, `throw`, and `catch` blocks, how stack unwinding works across functions, catch-all handlers (`catch(...)`), deriving custom exceptions from `std::exception`, rethrowing exceptions, function try blocks, exception safety and dangers (avoiding leaks, no throwing in destructors), the `noexcept` specifier, and `std::move_if_noexcept`.

---

## Subchapters & Progress Checklist

- [ ] **Lesson 322 (92.0%)** — [27.1 — The need for exceptions](27_1_the_need_for_exceptions.md)
- [ ] **Lesson 323 (92.3%)** — [27.2 — Basic exception handling](27_2_basic_exception_handling.md)
- [ ] **Lesson 324 (92.6%)** — [27.3 — Exceptions, functions, and stack unwinding](27_3_exceptions_functions_and_stack_unwinding.md)
- [ ] **Lesson 325 (92.9%)** — [27.4 — Uncaught exceptions and catch-all handlers](27_4_uncaught_exceptions_and_catch_all_handlers.md)
- [ ] **Lesson 326 (93.1%)** — [27.5 — Exceptions, classes, and inheritance](27_5_exceptions_classes_and_inheritance.md)
- [ ] **Lesson 327 (93.4%)** — [27.6 — Rethrowing exceptions](27_6_rethrowing_exceptions.md)
- [ ] **Lesson 328 (93.7%)** — [27.7 — Function try blocks](27_7_function_try_blocks.md)
- [ ] **Lesson 329 (94.0%)** — [27.8 — Exception dangers and downsides](27_8_exception_dangers_and_downsides.md)
- [ ] **Lesson 330 (94.3%)** — [27.9 — Exception specifications and noexcept](27_9_exception_specifications_and_noexcept.md)
- [ ] **Lesson 331 (94.6%)** — [27.10 — std::move_if_noexcept](27_10_std_move_if_noexcept.md)
- [ ] **Lesson 332 (94.9%)** — [27.x — Chapter 27 summary and quiz](27_x_chapter_27_summary_and_quiz.md)

---

## 💡 How to Complete This Chapter Efficiently
1. **Study Subchapters Sequentially:** Work through each lesson in order—each builds on earlier concepts.
2. **Compile the Examples:** Type out or test key code snippets in your IDE or compiler.
3. **Solve the Exercises:** Always try the exercises yourself before opening the solution blocks.
4. **Track Your Progress:** Check off each lesson above as you finish to maintain momentum!
