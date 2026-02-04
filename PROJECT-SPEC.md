# Tip Calculator Spec

## What It Does
Calculate tips and split bills between multiple people. Enter the bill total, select tip percentage, choose number of people — see per-person amounts instantly.

## Who It's For
Anyone splitting a restaurant bill with friends.

## Tech Stack
- [x] HTML/CSS/JS (vanilla)
- [x] No external dependencies

## Core Features (MVP)
- [x] Bill amount input (number, required)
- [x] Tip percentage selector (preset buttons: 15%, 18%, 20%, 25%, custom)
- [x] Number of people input (1-20, default 1)
- [x] Live calculation as inputs change
- [x] Display: tip amount, total with tip, per-person amount
- [x] Clear/reset button
- [x] Keyboard-friendly (tab between inputs)

## Design Requirements
- [x] Mobile-first, works great on phone
- [x] Large, tappable tip percentage buttons
- [x] Clear visual hierarchy (bill → tip → split → results)
- [x] Results section is prominent and easy to read
- [x] Pleasant color scheme (not default browser styles)

## Done When
- [x] All calculations are correct
- [x] Handles edge cases (0 bill, 0 people defaults to 1)
- [x] No console errors
- [x] Mobile responsive
- [x] README.md exists
