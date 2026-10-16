# 23.1 — Object relationships

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.1 — Object relationships
> - **Chapter Progress:** `[██░░░░░░░░░░░░░░░░░░]` **12.5%** (Lesson 1 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[████████████████░░░░]` **81.4%** (Lesson 285 of 350 | **65** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [22.x — Chapter 22 summary and quiz](../Chapter_22_Move_Semantics_and_Smart_Pointers/22_x_chapter_22_summary_and_quiz.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.2 — Composition](23_2_composition.md)

---

Source: [LearnCPP 23.1](https://www.learncpp.com/cpp-tutorial/object-relationships/)

---

## Key Points

- **Object Relationships**:
  - In object-oriented programming, classes do not live in isolation; they interact with one another.
- **The Core Relationships**:
  1. **Composition**: "Part-of" relationship. The whole object manages the existence and lifetime of its parts. If the whole dies, the parts die.
  2. **Aggregation**: "Has-a" relationship. The whole contains parts, but the parts can exist independently outside the whole.
  3. **Association**: "Uses-a" relationship. A loose, peer relationship between two unrelated objects.
  4. **Dependency**: "Relies-on" relationship. An object temporarily uses another object to accomplish a specific task (e.g. passed as a function argument).
  5. **Inheritance**: "Is-a" relationship (covered in Chapter 24).

---

## Exercises

### Exercise 1: Identify Relationship
What relationship exists between a `Car` and its `Engine` if the engine can be removed, tested, and installed in another car?

<details>
<summary><b>Solution & Explanation</b></summary>

**Aggregation**. The Car "has-an" Engine, but the Engine's existence and lifetime are not tied exclusively to the Car.
</details>

---

### Exercise 2: Relationship Spectrum
Order the four relationships (Association, Composition, Dependency, Aggregation) from strongest coupling to weakest coupling.

<details>
<summary><b>Solution & Explanation</b></summary>

1. Composition (strongest, shared lifetime)
2. Aggregation (whole/part, independent lifetime)
3. Association (persistent peer link)
4. Dependency (weakest, temporary interaction in a single function call)
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██░░░░░░░░░░░░░░░░░░] 12.5% Complete (1/8 Lessons in Chapter 23: Object Relationships)
[████████████████░░░░] 81.4% Complete (285/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.1 — Object relationships**.
- **Remaining in this chapter:** **7 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **65 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.2 — Composition](23_2_composition.md)
