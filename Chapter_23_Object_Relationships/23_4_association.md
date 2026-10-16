# 23.4 — Association

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 23.4 — Association
> - **Chapter Progress:** `[██████████░░░░░░░░░░]` **50.0%** (Lesson 4 of 8 in *Chapter 23: Object Relationships*)
> - **Overall Course Progress:** `[████████████████░░░░]` **82.3%** (Lesson 288 of 350 | **62** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [23.3 — Aggregation](23_3_aggregation.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 23: Object Relationships](README.md) &nbsp;|&nbsp; ➡️ **Next:** [23.5 — Dependencies](23_5_dependencies.md)

---

Source: [LearnCPP 23.4](https://www.learncpp.com/cpp-tutorial/association/)

---

## Key Points

- **Association Characteristics**:
  - A relationship between two unrelated objects that "use" each other.
  - Not a whole-part relationship (neither is part of the other).
  - Both objects have independent lifetimes.
  - Can be unidirectional or bidirectional.
- **Implementation**:
  - Implemented using pointers, references, or ID handles (e.g. storing an `int doctorID` in a `Patient` record).

---

## Code Examples

### Example 1: Bidirectional Association
```cpp
#include <iostream>
#include <string>
#include <vector>

class Patient; // Forward declaration

class Doctor
{
private:
    std::string m_name{};
    std::vector<const Patient*> m_patients{};

public:
    Doctor(std::string_view name) : m_name{ name } {}
    void addPatient(const Patient& patient) { m_patients.push_back(&patient); }
};

class Patient
{
private:
    std::string m_name{};
    std::vector<const Doctor*> m_doctors{};

public:
    Patient(std::string_view name) : m_name{ name } {}
    void addDoctor(const Doctor& doc) { m_doctors.push_back(&doc); }
};
```

---

## Exercises

### Exercise 1: Association vs Aggregation
Why is a doctor-patient relationship considered an association rather than an aggregation?

<details>
<summary><b>Solution & Explanation</b></summary>

Neither the doctor nor the patient is a "part" of the other. It is not a whole/part hierarchy; they are independent peer entities that associate with each other.
</details>

---

### Exercise 2: Indirect Associations
How do large database-driven systems typically implement associations between objects without using raw pointers?

<details>
<summary><b>Solution & Explanation</b></summary>

Using unique IDs (e.g., storing an integer `patientId` or UUID) and looking up the associated object through a manager/database registry when needed.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████░░░░░░░░░░] 50.0% Complete (4/8 Lessons in Chapter 23: Object Relationships)
[████████████████░░░░] 82.3% Complete (288/350 Total Lessons in Course)
```

- **What you just studied:** You completed **23.4 — Association**.
- **Remaining in this chapter:** **4 lessons** remaining in *Chapter 23: Object Relationships*.
- **Remaining in entire course:** **62 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [23.5 — Dependencies](23_5_dependencies.md)
