# 2.13 — How to design your first programs

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 2.13 — How to design your first programs
> - **Chapter Progress:** `[███████████████████░]` **92.9%** (Lesson 13 of 14 in *Chapter 2: Functions and Files*)
> - **Overall Course Progress:** `[██░░░░░░░░░░░░░░░░░░]` **11.1%** (Lesson 39 of 350 | **311** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [2.12 — Header guards](2_12_header_guards.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 2: Functions and Files](README.md) &nbsp;|&nbsp; ➡️ **Next:** [2.x — Chapter 2 Summary and Comprehensive Quiz](2_x_chapter_2_summary_and_quiz.md)

---

Source: [LearnCPP 2.13](https://www.learncpp.com/cpp-tutorial/how-to-design-your-first-programs/)

---

## Key Points

- **5 Design Steps Before Coding**:
  1. **Define your goal**: State what the program will accomplish in 1–2 sentences.
  2. **Define requirements**: Constraints (budget, timeline, OS, performance) and capabilities (*what* it will do, not *how*).
  3. **Define your tools, targets, and backup plan**: Choose OS, IDE/compiler, testing strategy, and version control (`git`).
  4. **Break hard problems into easy problems**:
     - **Top-down**: Start with a single big task ("Make a calculator") and split it into sub-tasks until each sub-task is trivial to code as a function.
     - **Bottom-up**: Group small low-level capabilities into larger building blocks.
  5. **Figure out the sequence of events**: Outline the step-by-step order in which tasks happen.
- **3 Implementation Steps When Coding**:
  1. **Outlining `main()`**: Write the sequence of steps as comments or empty "stub" function calls inside `main()`.
  2. **Implement each function one at a time**:
     - Define the prototype (inputs and outputs).
     - Write the function body.
     - **Test the function immediately** before moving on to the next one!
  3. **Final test**: Integrate everything and test the whole program (normal inputs + edge cases).
- **Golden Rules of Program Design**:
  - **Keep your programs simple to start** (get a minimal working version running as fast as possible).
  - **Add features over time** incrementally.
  - **Focus on maintainability over premature optimization**.

---

## Code Examples

### Example 1: Outlining `main()` and Implementing Step-by-Step (Calculator)

**Step 1: Outline with comments in `main()`**
```cpp
int main()
{
    // Get first number from user
    // Get mathematical operation from user
    // Get second number from user
    // Calculate result
    // Print result
    return 0;
}
```

**Step 2 & 3: Implement and test each function cleanly**
```cpp
#include <iostream>

int getUserInput()
{
    std::cout << "Enter an integer: ";
    int input{};
    std::cin >> input;
    return input;
}

int calculateDoubleSum(int x, int y)
{
    return (x + y) * 2;
}

void printResult(int result)
{
    std::cout << "Result: " << result << '\n';
}

int main()
{
    // 1. Get first number from user
    int num1{ getUserInput() };

    // 2. Get second number from user
    int num2{ getUserInput() };

    // 3. Calculate result
    int answer{ calculateDoubleSum(num1, num2) };

    // 4. Print result
    printResult(answer);

    return 0;
}
```

---

## Exercises

### Exercise 1: Top-Down Task Decomposition
Break down the task **"Calculate and display a restaurant bill with tip"** into 3–4 single-purpose functions, listing each function's name, parameters, and return type.

<details>
<summary><b>Solution & Explanation</b></summary>

```text
Task: Calculate and display a restaurant bill with tip
├── 1. int getMealCost()                -> Prompts user and returns meal cost
├── 2. int getTipAmount()               -> Prompts user and returns tip amount
├── 3. int calculateTotal(int meal, int tip) -> Returns meal + tip
└── 4. void printBill(int total)        -> Displays the final bill
```

**Explanation:**
Each leaf item in the hierarchy performs **one atomic job** (input, calculation, or output) and maps directly to a single C++ function.
</details>

---

### Exercise 2: Incremental Testing Practice
Why is it a bad idea to write 200 lines across 6 functions before compiling or testing your program for the first time? What should you do instead?

<details>
<summary><b>Solution & Explanation</b></summary>

- **Why it's bad**: If you write all 6 functions at once and get 40 compiler errors or a wrong output, you won't know which function is broken, and fixing an early design mistake might require rewriting the other 5 functions.
- **What to do instead**: Write and test **one function at a time** (e.g., write `getUserInput()`, print its return value in `main()` to verify it works, and only then move on to the next function).
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[███████████████████░] 92.9% Complete (13/14 Lessons in Chapter 2: Functions and Files)
[██░░░░░░░░░░░░░░░░░░] 11.1% Complete (39/350 Total Lessons in Course)
```

- **What you just studied:** You completed **2.13 — How to design your first programs**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 2: Functions and Files*.
- **Remaining in entire course:** **311 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [2.x — Chapter 2 Summary and Comprehensive Quiz](2_x_chapter_2_summary_and_quiz.md)
