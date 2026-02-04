# Tip Calculator

A mobile-first tip calculator built with vanilla HTML, CSS, and JavaScript.

## Features

- Bill amount input
- Tip percentage presets (15%, 18%, 20%, 25%) plus custom tip
- Split between 1-20 people
- Live calculation updates for:
  - tip amount
  - total with tip
  - per-person amount
- One-click reset/clear
- Keyboard-friendly controls and focus states

## Files

- `index.html` - app structure
- `styles.css` - mobile-first styling
- `app.js` - calculator logic

## Run locally

Open `index.html` in any modern browser.

## Edge cases handled

- Empty or invalid bill values are treated as `$0.00`
- `0` or invalid people count defaults to `1`
- Custom tip values are clamped to `0-100`
