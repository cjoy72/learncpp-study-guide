# 9.5 — std::cin and handling invalid input

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 9.5 — std::cin and handling invalid input
> - **Chapter Progress:** `[██████████████░░░░░░]` **71.4%** (Lesson 5 of 7 in *Chapter 9: Error Detection and Handling*)
> - **Overall Course Progress:** `[███████░░░░░░░░░░░░░]` **35.4%** (Lesson 124 of 350 | **226** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [9.4 — Detecting and handling errors](9_4_detecting_and_handling_errors.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 9: Error Detection and Handling](README.md) &nbsp;|&nbsp; ➡️ **Next:** [9.6 — Assert and static_assert](9_6_assert_and_static_assert.md)

---

Source: [LearnCPP 9.5](https://www.learncpp.com/cpp-tutorial/stdcin-and-handling-invalid-input/)

---

## Key Points

- **Types of Invalid Input**:
  1. **Extraction fails**: e.g., user enters letters when an integer is expected (`std::cin >> x` fails). `std::cin` enters failure state, and subsequent extractions fail immediately.
  2. **Extraneous characters**: e.g., user enters `42abc` or enters multiple values when only one is requested. `42` is extracted, but `abc\n` remains in the input buffer.
  3. **Out of bounds values**: Valid numerical type, but outside acceptable application range (e.g., negative age or guess > 100).
- **Recovering from Extraction Failure**:
  1. **Detect failure**: Check `if (!std::cin)` or test the extraction result directly `if (std::cin >> x)`.
  2. **Clear stream state**: Call `std::cin.clear()` to reset the stream back to good health (`goodbit`).
  3. **Purge the input buffer**: Call `std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n')` to discard all remaining unread characters up to and including the newline.
- **Robust Input Loop Pattern**:
  - Always encapsulate user input acquisition in a loop that checks validity, clears error flags, purges extraneous characters, and re-prompts until valid input is obtained.

---

## Code Examples

### Example 1: Robust Integer Input Function
```cpp
#include <iostream>
#include <limits> // for std::numeric_limits

int getInteger(int min, int max)
{
    while (true)
    {
        std::cout << "Enter an integer between " << min << " and " << max << ": ";
        int x{};
        std::cin >> x;

        // Check if extraction failed (e.g. user entered text)
        if (!std::cin)
        {
            std::cin.clear(); // Reset cin to good state
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n'); // Clear buffer
            std::cout << "Invalid input. Please enter a number.\n";
            continue;
        }

        // Clear any extraneous trailing characters (e.g. user entered "5xyz")
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');

        // Check range
        if (x < min || x > max)
        {
            std::cout << "Value out of range. Try again.\n";
            continue;
        }

        return x; // Valid integer within range!
    }
}

int main()
{
    int val{ getInteger(1, 10) };
    std::cout << "You chose: " << val << '\n';
    return 0;
}
```

---

## Exercises

### Exercise 1: Why is `std::cin.clear()` Needed Before `std::cin.ignore()`?
Explain why calling `std::cin.ignore()` immediately after an extraction failure will not work unless `std::cin.clear()` is called first.

<details>
<summary><b>Solution & Explanation</b></summary>

When an extraction fails, `std::cin` sets its failure flag (`failbit`) and enters an error state. While in this error state, all subsequent I/O operations on the stream (including `std::cin.ignore()`) are ignored and do nothing! Calling `std::cin.clear()` resets the error flags back to `goodbit`, allowing `ignore()` to actively flush the remaining junk characters from the buffer.
</details>

---

### Exercise 2: Tracing Buffer Overflow
If a user inputs `10 20 30` followed by Enter when the program executes `std::cin >> x;`, what will happen to `20` and `30` if `std::cin.ignore()` is not called?

<details>
<summary><b>Solution & Explanation</b></summary>

`10` is extracted into `x`. The remaining text (`" 20 30\n"`) remains in the `std::cin` input buffer. The next time the program calls `std::cin >> y;`, it will immediately extract `20` without waiting for the user to type anything!
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[██████████████░░░░░░] 71.4% Complete (5/7 Lessons in Chapter 9: Error Detection and Handling)
[███████░░░░░░░░░░░░░] 35.4% Complete (124/350 Total Lessons in Course)
```

- **What you just studied:** You completed **9.5 — std::cin and handling invalid input**.
- **Remaining in this chapter:** **2 lessons** remaining in *Chapter 9: Error Detection and Handling*.
- **Remaining in entire course:** **226 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [9.6 — Assert and static_assert](9_6_assert_and_static_assert.md)
