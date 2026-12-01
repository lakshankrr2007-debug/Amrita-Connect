# Amrita Connect

A browser-based academic portal with separate student and faculty views. Faculty record attendance, daily tests, projects, assignments and exam marks per subject; students log in to see their own records.

## Features
- Student and faculty login screens
- Per-subject attendance, daily tests, mid/end projects, assignments and external exam marks
- Data saved in the browser with `localStorage` (no server needed)

## Tech stack
HTML, Tailwind CSS (CDN), vanilla JavaScript, Lucide icons

## Project structure
```
index.html      page structure
css/style.css   custom styles
js/data.js      student list and subjects
js/app.js       login, rendering and storage logic
```

## Run locally
Open `index.html` in a browser, or serve the folder with `python -m http.server`.

## Notes
This is a front-end prototype. Data lives in `localStorage` and logins are demo-only, so it is not meant for real student records.
