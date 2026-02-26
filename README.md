# Workout Routine Tracker

A simple web app to plan and track your workouts with a clean interface.

## Features

- Add workouts with name, day, duration, and notes.
- Mark workouts as done.
- Remove workouts from your routine.
- View completion progress (`done/total`).
- Data is saved in your browser using `localStorage`.

## Run locally

Because this is a static app, you can run it with any simple file server.

### Option 1: Python (recommended)

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

### Option 2: Open directly

You can also open `index.html` directly in a browser, though serving with a local server is preferred.

## Project files

- `index.html` – app structure.
- `styles.css` – clean visual styling.
- `app.js` – workout tracking behavior and persistence.
