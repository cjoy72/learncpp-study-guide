# Study website

Builds the lessons in this repo into a static website, published to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

```bash
cd site
npm ci
npm run serve   # builds into ../_site and serves it at http://localhost:8321
```

- `build.mjs`: reads the lesson order from the root `README.md` (the "Detailed Curriculum Checklist") and renders every lesson.
- `data/plan.json`: the 15-day plan (lesson number ranges per day).
- `data/exam-alerts.json`: exam questions mapped to lessons, keyed by `Chapter_dir/lesson_file` (without `.md`). These show as an "Exam alert" box on the lesson and are listed on the chapter page.
- `data/quizzes.json`: a quiz game link per chapter directory.
- `data/tiers.json`: how chapters are grouped on the home page.

Progress is stored in the browser (`localStorage`). Use **Export progress** / **Import progress** on the home page to move it between devices. Lessons whose Markdown already says `[ X ] Read & Understood` start out as done. To wipe everyone's saved progress, bump `epoch` in `build.mjs`.
