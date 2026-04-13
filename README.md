# UX Quiz Trainer

A self-contained quiz app for training UX knowledge. Comes with 50 UX-related multiple choice questions across 8 categories, with study resources for missed answers.

## Features

- **50 seed questions** across Research, Heuristics, Psychology, Patterns, Accessibility, Process, Ethics, and Visual Design
- **Weighted selection** — questions you've missed before appear more often
- **Progress tracking** — score history chart, all-time & recent averages, per-category breakdowns
- **Add questions** — single entry form or bulk JSON import
- **Manage bank** — edit, delete, or reset questions
- **Export quizzes** — generate random quizzes as Markdown or printable HTML/PDF
- **Persistent data** — all questions, scores, and history saved in localStorage

## Getting Started

Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder — serve it with any static file server.

## Adding Questions

### Via the UI
Click **Add** on the home screen and use the form.

### Via JSON Import
Click **Add** → "Or import JSON bulk" and paste an array:

```json
[
  {
    "question": "Your question here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "tag": "Category",
    "resources": [
      { "title": "Article Title", "url": "https://example.com" }
    ]
  }
]
```

- `correct` is the 0-based index of the right answer
- `tag` is the category (shown as a filter)
- `resources` is optional — shown as study links when a question is missed

## Tech Stack

- React 18
- Vite
- Recharts (for the progress chart)
- No backend — everything runs client-side with localStorage
