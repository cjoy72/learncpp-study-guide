# 18.4 — Timing your code

> ### 🧭 Study & Progress Tracker
> - **What you are studying:** 18.4 — Timing your code
> - **Chapter Progress:** `[████████████████░░░░]` **80.0%** (Lesson 4 of 5 in *Chapter 18: Iterators and Algorithms*)
> - **Overall Course Progress:** `[██████████████░░░░░░]` **70.0%** (Lesson 245 of 350 | **105** lessons remaining)
> - **Study Status:** [ ] Read & Understood &nbsp;|&nbsp; [ ] Code Verified &nbsp;|&nbsp; [ ] Exercises Completed
>
> ⬅️ **Previous:** [18.3 — Introduction to standard library algorithms](18_3_introduction_to_standard_library_algorithms.md) &nbsp;|&nbsp; 📋 **Chapter:** [Chapter 18: Iterators and Algorithms](README.md) &nbsp;|&nbsp; ➡️ **Next:** [18.x — Chapter 18 Comprehensive Exercises](18_x_chapter_18_comprehensive_exercises.md)

---

To determine which implementation is faster, measure execution time using `std::chrono` wrapped in a reusable `Timer` class.

## Key Points

- **`std::chrono::steady_clock`**: A monotonic clock ideal for measuring elapsed time intervals.
- **Encapsulated `Timer` Class**: Records `Clock::now()` on construction/reset and returns elapsed seconds via `elapsed()`.
- **Benchmarking Best Practices**:
  1. **Use a Release build** (optimizations enabled). Debug builds can be 30x+ slower and skew comparisons.
  2. **Minimize background noise**: Close heavy apps/browsers that cause CPU spikes.
  3. **Control randomness**: Seed PRNGs with a fixed literal when comparing variants, or use deterministic input like `std::iota`.
  4. **Never time user input**: Start the timer *after* `std::cin`.
  5. **Take at least 3 measurements**: Compare relative performance on the same machine, and re-measure the first variant afterward as a sanity check.

---

## Code Examples

### Example 1: Comparing Selection Sort vs `std::sort` with `Timer`

```cpp
#include <algorithm>
#include <array>
#include <chrono>
#include <cstddef>
#include <iostream>
#include <numeric> // for std::iota
#include <utility>

class Timer
{
private:
    using Clock = std::chrono::steady_clock;
    using Second = std::chrono::duration<double, std::ratio<1>>;

    std::chrono::time_point<Clock> m_beg{ Clock::now() };

public:
    void reset()
    {
        m_beg = Clock::now();
    }

    double elapsed() const
    {
        return std::chrono::duration_cast<Second>(Clock::now() - m_beg).count();
    }
};

constexpr std::size_t g_size{ 10000 };

void selectionSort(std::array<int, g_size>& arr)
{
    for (std::size_t start{ 0 }; start < g_size - 1; ++start)
    {
        std::size_t smallest{ start };
        for (std::size_t curr{ start + 1 }; curr < g_size; ++curr)
        {
            if (arr[curr] < arr[smallest])
                smallest = curr;
        }
        std::swap(arr[start], arr[smallest]);
    }
}

int main()
{
    std::array<int, g_size> arr1;
    std::iota(arr1.rbegin(), arr1.rend(), 1); // fill 10000 down to 1

    Timer t;
    selectionSort(arr1);
    std::cout << "Selection sort: " << t.elapsed() << " s\n";

    std::array<int, g_size> arr2;
    std::iota(arr2.rbegin(), arr2.rend(), 1);

    t.reset();
    std::sort(arr2.begin(), arr2.end());
    std::cout << "std::sort:      " << t.elapsed() << " s\n";

    return 0;
}
```

---

## Exercises

### Exercise 1: Benchmarking Linear Search vs `std::binary_search`
Use the `Timer` class to time searching for `1` (the last element) in a descending vs sorted `std::vector<int>` of 100,000 elements using `std::find` vs `std::binary_search`.

<details>
<summary><b>Solution & Explanation</b></summary>

```cpp
#include <algorithm>
#include <chrono>
#include <iostream>
#include <numeric>
#include <vector>

class Timer
{
private:
    using Clock = std::chrono::steady_clock;
    using Second = std::chrono::duration<double, std::ratio<1>>;
    std::chrono::time_point<Clock> m_beg{ Clock::now() };

public:
    void reset() { m_beg = Clock::now(); }
    double elapsed() const
    {
        return std::chrono::duration_cast<Second>(Clock::now() - m_beg).count();
    }
};

int main()
{
    std::vector<int> v(100000);
    std::iota(v.begin(), v.end(), 1); // 1 to 100000

    Timer t;
    auto it{ std::find(v.begin(), v.end(), 100000) };
    double findTime{ t.elapsed() };

    t.reset();
    bool found{ std::binary_search(v.begin(), v.end(), 100000) };
    double binSearchTime{ t.elapsed() };

    std::cout << "Found: " << (*it == 100000 && found) << '\n';
    std::cout << "std::find time:          " << findTime << " s\n";
    std::cout << "std::binary_search time: " << binSearchTime << " s\n";

    return 0;
}
```
</details>

---

### Exercise 2: Benchmarking Pitfalls
Why is a benchmark invalid if you run it once in Debug mode while waiting for `std::cin` inside the timed block?

<details>
<summary><b>Solution & Explanation</b></summary>

1. **Debug Mode**: Compiler optimizations are disabled, adding heavy debug checks and unoptimized iterator calls that do not reflect production speed.
2. **Waiting on `std::cin`**: Measures human typing/reaction speed (hundreds of milliseconds or seconds) rather than CPU execution time.
3. **Single Run**: One run cannot distinguish normal execution time from OS background task spikes; always collect at least 3 consistent measurements.
</details>

---

## 🎯 Progress Checkpoint & Study Status

```
[████████████████░░░░] 80.0% Complete (4/5 Lessons in Chapter 18: Iterators and Algorithms)
[██████████████░░░░░░] 70.0% Complete (245/350 Total Lessons in Course)
```

- **What you just studied:** You completed **18.4 — Timing your code**.
- **Remaining in this chapter:** **1 lesson** remaining in *Chapter 18: Iterators and Algorithms*.
- **Remaining in entire course:** **105 lessons** left to complete all 350 lessons.
- ⏭️ **Ready for the next lesson?** Jump to [18.x — Chapter 18 Comprehensive Exercises](18_x_chapter_18_comprehensive_exercises.md)
