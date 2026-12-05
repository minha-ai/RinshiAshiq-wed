# Muhammed Ashiq & Aish — Royal Nikah Invitation Website

A responsive, single-page royal Islamic wedding invitation crafted with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, databases, or extra dependencies required.

## Project Structure

- `index.html` — Complete wedding invitation structure (Hero, Islamic Bismillah & Quranic Verse, Scratch-to-Reveal Card, Couple & Families, Live IST Countdown, Wedding Details & Schedule, Venue & Directions, and Floating Music Dock).
- `assets/css/style.css` — Maroon, burgundy, antique gold, and ivory luxury theme with responsive layouts for mobile, tablet, and desktop.
- `assets/js/main.js` — Scratch-to-reveal canvas logic (mouse & touch), post-scratch music unlock + playback controls, live IST (`Asia/Kolkata`) countdown, and navigation interactions.
- `assets/images/` — Royal hero background (`hero-bg.jpg`) and placeholder portraits (`groom.svg`, `bride.svg`).
- `assets/music/` — Royalty-free generated wedding melodies (`royal-nikah-melody.wav`, `rosewater-lanterns.wav`).

## Customizing Photos & Music

- **Photos**: Place your real photos in `assets/images/` (e.g., `groom.jpg`, `bride.jpg`) and update the `src` attributes in `index.html`. Portraits automatically stay centered and unstretched (`object-fit: cover`).
- **Music**: Drop your own `.mp3` / `.wav` file into `assets/music/` and update `MUSIC_TRACKS` at the top of `assets/js/main.js`. Music remains silent on initial load and starts only after scratching the invitation card.

## Local Preview

Open `index.html` directly in any browser, or serve locally:

```bash
python -m http.server 8080
```
