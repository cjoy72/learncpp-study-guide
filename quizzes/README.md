# Quiz banks

Questions for **C++ Boss Battle** (`cppboss`), the desktop quiz game. One file per chapter, named after the chapter's folder. The game reads them from this repo, so pushing a new file here adds a new boss fight.

```json
{
 "format": 1,
 "chapter": "Chapter_01_Cpp_Basics",
 "title": "Chapter 1: C++ Basics",
 "boss": { "name": "The Uninitialized Ghoul", "taunt": "…", "color": "magenta", "shape": 1 },
 "questions": [ … ]
}
```

Every question has a unique `id` (it keys your flashcards, so don't reuse or renumber ids), a `type`, the `lesson` it tests (`"1.4"`), a `prompt`, an optional `code` snippet, the `answer`, and an `explain`ation shown after answering.

| `type` | `answer` | Notes |
|:--|:--|:--|
| `choice` | index into `choices` (0-based) | 2–4 choices; use it for "what does this print?" |
| `compile` | `true` or `false` | "Does this compile?" |
| `bug` | line number (1-based) | `code` must be 9 lines or fewer (lines are picked with keys 1–9) |
| `fill` | list of accepted answers | `code` contains `___` where the answer goes |

Check the files with `cppboss check` before pushing.
