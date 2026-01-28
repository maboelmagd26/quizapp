# Quiz App

This update fixes a progress initialization bug, improves the UI, adds a lightweight confetti effect when the user passes 3 out of 5 questions, and includes some documentation.

What's changed

- Fixed progress initialization: `ProgressBar` now receives `currentQuestion={currentQuestion}` so the progress starts at `0%` (previously `currentQuestion + 1` caused an initial `20%`).
- UI improvements:
  - Shows numeric percentage next to the progress bar.
  - Minor styling tweaks in `App.css` for a cleaner look.
- Confetti: added a small, dependency-free `Confetti` component (`src/Confetti.js`) that renders a canvas animation when the user scores at least 3 out of 5 questions.
- `PropTypes`: `src/Progress.js` includes `PropTypes` for `currentQuestion` and `totalQuestions` (required), and a `defaultProps` fallback for `totalQuestions`.

Folder structure (project root)

- package.json
- public/
  - index.html
  - manifest.json
  - robots.txt
- src/
  - App.css
  - App.js
  - index.css
  - index.js
  - Progress.js
  - Progress.js (contains PropTypes)
  - Confetti.js (new)
  - README.md (this file)

Concepts used

- React functional components and hooks (`useState`, `useEffect`, `useRef`).
- PropTypes validation for component props.
- Canvas-based animation for confetti (no external libraries required).
- Defensive programming: guard against divide-by-zero in progress calculation.

How it works

- The progress calculation in `src/Progress.js` is `value = (currentQuestion / totalQuestions) * 100`.
- `App` now passes the zero-based `currentQuestion` so the first question shows `0%` progress.
- When the quiz ends, if `score >= 3` a `Confetti` canvas animation is shown for a short duration.
