# quizzy

Study sets for Farewell to Manzanar, A Christmas Carol, and Odyssey vocabulary, multiple-choice practice for drafting thematic statements, plus grammar practice for sentence combining, active and passive voice, fragments, capitalization, and comma rules. Quill-style grammar skills grade typed sentences against grammar rules, accept paraphrases and alternate punctuation placements, and explain the specific miss. Active/passive voice and fragments use multiple-choice questions with per-option rationales. Vocabulary decks are term-and-definition flashcards, and separate fill-in-the-blank vocabulary sets practice sentence completion with multiple-choice options drawn from the matching deck. Static files only: no account, no backend, progress in localStorage. Light is the default theme; Dark is available in settings.

## Who’s online

The presence panel shows who else has the page open right now, which set they want to practice, and a Challenge button for starting a live 1v1 match. Open it from the green online count in the header.

![Who’s online panel showing live players and Challenge buttons](docs/who-is-online.webp)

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

`npm run test:data` checks every set, question, option, rationale, card, fill-in-the-blank set, grammar prompt, accepted answer, and composed bundle. `npm run test:grammar` exercises the grammar checker directly with paraphrases, punctuation placements, wrong joining words, misplaced clauses, comma splices, capitalization errors, and multiple-choice grading. `npm run test:ui` boots a local server, drives Chrome through the front page, library filters, grammar typed sessions and multiple-choice feedback, a full 26-question set, flashcards and fill-in-the-blank vocabulary practice, the arcade, a two-page 1v1 match, keyboard shortcuts, focus traps, both themes, four viewport widths, reduced motion, and axe accessibility audits.

The UI suite uses Google Chrome through Playwright. Point it at another Chromium build with `CHROME_CHANNEL=chromium npm run test:ui`.

## Files

- `index.html`: shell, library, study screens, dialogs
- `styles.css`: design tokens, themes, layout, component states
- `quiz.js`: library, quiz engine, flashcards, goals, arcade
- `online.js`: presence, challenges, WebRTC duels
- `cards.js`, `quizzes.js`, `christmas-carol.js`: quiz content
- `grammar.js`: grammar skill sets, rule-based typed sentence grader, multiple-choice items, targeted hints, mastery storage
- `docs/who-is-online.webp`: screenshot of the live presence panel used in this README
- `tests/`: data validation, grammar checker tests, and end-to-end UI checks
