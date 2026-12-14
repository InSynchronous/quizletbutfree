# quizzy

Study sets for Farewell to Manzanar, A Christmas Carol, and Odyssey vocabulary. Static files only: no account, no backend, progress in localStorage. Light is the default theme; Dark is available in settings.

## Run it

```bash
npm run serve
```

Then open `http://127.0.0.1:4173`. Opening `index.html` directly works too.

## Test it

```bash
npm install
npm test
```

`npm run test:data` checks every set, question, option, rationale, card, and composed bundle. `npm run test:ui` boots a local server, drives Chrome through the library, a full 26-question set, flashcards, the arcade, a two-page 1v1 match, keyboard shortcuts, focus traps, both themes, four viewport widths, reduced motion, and axe accessibility audits.

The UI suite uses Google Chrome through Playwright. Point it at another Chromium build with `CHROME_CHANNEL=chromium npm run test:ui`.

## Files

- `index.html`: shell, library, study screens, dialogs
- `styles.css`: design tokens, themes, layout, component states
- `quiz.js`: library, quiz engine, flashcards, goals, arcade
- `online.js`: presence, challenges, WebRTC duels
- `cards.js`, `quizzes.js`, `christmas-carol.js`: quiz content
- `tests/`: data validation and end-to-end UI checks
