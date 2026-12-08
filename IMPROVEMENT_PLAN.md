# Improvement Plan — Scaling the Quiz App

> **Constraint:** this is and will remain a fully static site served by GitHub Pages.
> No backend, no database, no server-side rendering. All state lives in the browser.

---

## 1. Where the app is today (measured)

| Metric | Current value |
|---|---|
| Quiz sets | 7 (6 Manzanar + 1 Odyssey flashcards) |
| Questions | 270 (`multiple_choice` 218, `multiple_select` 52) |
| Quizzes bundle | `quizzes.js` — **421 KB** parsed on every page load |
| App bundles | `index.html` 9 KB, `quiz.js` 35 KB, `styles.css` 22 KB |
| Duplication | `manzanar-all` is a copy of all 135 questions from the five chapter sets |
| Discovery | Quiz list is hardcoded in `index.html` *and* duplicated in `quiz.js` fallback |
| Routing | None. Selected quiz is only remembered in `localStorage` |
| Authoring | Hand-copied NotebookLM JSON → `quizzes.js` |
| Tests / CI | None |
| Build | None (files served as-is) |

### What breaks as content grows

1. **Every visitor downloads every quiz** even when opening one set. At 100 quizzes this is tens of MB.
2. **Adding a quiz requires editing HTML, data, and sometimes JS.** The `<select>` and `QUIZZES` object drift apart.
3. **No shareable links.** A teacher cannot send "Manzanar chapters 6–10".
4. **No search, filters, or library view.** A native `<select>` does not scale past ~15 items.
5. **No content validation.** A malformed question or missing `isCorrect` silently breaks grading.
6. **No regression safety.** A one-line change in `quiz.js` can break scoring, multi-select, or the shop.
7. **Duplicated content** (`manzanar-all`) doubles payloads and creates divergent edits.
8. **`innerHTML` with quiz text** in the results screen is safe today but becomes a risk if content is ever imported from an untrusted source.
9. **Progress is shallow:** best raw score per quiz only, so it cannot compare across different set sizes and offers no review scheduling.

---

## 2. Goals and success metrics

| Goal | Target |
|---|---|
| Initial page load | < 150 KB transferred, interactive < 1.5 s on 4G |
| Adding a quiz | Drop one JSON file in `data/`, run one command, no HTML edit |
| Quiz library | Searchable/filterable, shareable URL per quiz, works at 200+ quizzes |
| Reliability | Schema validation + unit + E2E tests gate every deploy |
| Learning value | Per-question mastery, spaced review, resumable sessions |
| Lighthouse | ≥ 95 Performance / Accessibility / Best Practices on mobile |
| Content safety | No untrusted HTML injection; all user-visible content rendered as text |

---

## 3. Target architecture

```
/
├── index.html                 # shell only: header, library view, quiz view
├── styles.css                 # split later if needed
├── assets/                    # icons/fonts
├── data/
│   ├── manifest.json          # generated: list + metadata for every quiz
│   └── quizzes/
│       ├── manzanar-1-5.json
│       ├── manzanar-6-10.json
│       └── ...
├── src/
│   ├── app.js                 # bootstrap, routing, view switching
│   ├── data.js                # manifest loading, lazy quiz fetch, cache
│   ├── library.js             # search / filters / list rendering
│   ├── quiz.js                # quiz engine (grading, multi-select, modes)
│   ├── progress.js            # attempts, mastery, spaced repetition
│   ├── gamification.js        # coins, shop, blackjack, roulette
│   ├── storage.js             # namespaced, versioned localStorage wrapper
│   └── ui.js                  # DOM helpers, focus management, toasts
├── scripts/
│   ├── import-notebooklm.mjs  # raw export → normalized quiz JSON
│   ├── build-manifest.mjs     # data/quizzes/*.json → manifest.json
│   ├── validate-quizzes.mjs   # schema + semantic checks
│   └── build.mjs              # optional: validate + manifest + hashes
├── tests/
│   ├── unit/                  # node:test for pure logic
│   └── e2e/                   # Playwright against `python3 -m http.server`
├── .github/workflows/ci.yml   # test + deploy Pages
└── 404.html                   # optional SPA fallback if path routing is chosen
```

### Key decisions

- **Plain ES modules, no framework.** A framework is not needed and would add build/runtime weight. Optional Vite is fine for local DX and bundling, but the committed output must remain plain static files.
- **Lazy-load quiz data with `fetch()`.** GitHub Pages serves JSON with correct CORS for same-origin and supports caching headers. No third-party API.
- **Hash routing, not history routing.** `#/quiz/manzanar-6-10` avoids GitHub Pages 404 rewrite problems and is trivially shareable. (Path routing is possible with a `404.html` redirect trick, but adds edge cases for little gain.)
- **Generated manifest is the single source of truth.** The `<select>` and library are rendered from it at runtime.

---

## 4. Data model

### 4.1 Manifest (generated, small — a few KB for hundreds of quizzes)

```json
{
  "schemaVersion": 2,
  "generatedAt": "2026-12-07T00:00:00Z",
  "quizzes": [
    {
      "id": "manzanar-6-10",
      "title": "Farewell to Manzanar — Chapters 6–10",
      "book": "Farewell to Manzanar",
      "sections": ["6", "7", "8", "9", "10"],
      "type": "quiz",
      "questionCount": 28,
      "tags": ["memoir", "wwii", "internment"],
      "file": "data/quizzes/manzanar-6-10.json",
      "source": "NotebookLM",
      "updated": "2026-10-25"
    }
  ]
}
```

The manifest carries only metadata needed to render the library. **Quiz files are never referenced from the HTML.**

### 4.2 Quiz file

```json
{
  "schemaVersion": 2,
  "id": "manzanar-6-10",
  "title": "Farewell to Manzanar — Chapters 6–10",
  "book": "Farewell to Manzanar",
  "questions": [
    {
      "id": "manzanar-6-10/q1",
      "type": "multiple_choice",
      "question": "…",
      "hint": "…",
      "sourceRef": "Ch. 7, p. 42",
      "answerOptions": [
        { "id": "a", "text": "…", "isCorrect": true, "rationale": "…" },
        { "id": "b", "text": "…", "isCorrect": false, "rationale": "…" }
      ]
    }
  ]
}
```

Rules:

- **Stable question IDs.** Never derive IDs from array position; generate a slug/hash at import time and keep it. Mastery and review history depend on stability.
- **Option IDs** allow answer shuffling without losing correctness mapping.
- **No duplicated aggregate quiz.** `manzanar-all` should be a *composed* quiz: a small file with `"composeFrom": ["manzanar-1-5", "manzanar-6-10", …]` (or generate it at build time) rather than 135 copied questions.
- **Flashcards are just another question type** (`type: "flashcard"` on the question, or a deck-level flag). Avoid the current split where `cards` bypasses the question pipeline.

### 4.3 Versioning

- `schemaVersion` on the manifest and every quiz file.
- The loader rejects unknown major versions and shows a readable error instead of a blank page.
- A build-time check ensures all files match the current schema.

---

## 5. Loading and performance strategy

1. **Initial load:** HTML + CSS + app modules + `manifest.json` (< 20 KB). No quiz payload.
2. **On quiz selection:** fetch only that quiz file; show a skeleton/spinner; cache in an in-memory `Map`.
3. **Route change:** update URL hash, render. Browser back/forward works.
4. **Prefetch:** on hover/focus of a library row, `<link rel="prefetch">` or `fetch()` idle-prefetch that quiz.
5. **Cache busting:** append `?v=<contentHash>` in the manifest (`file` field) so GitHub Pages' CDN never serves stale data after a deploy.
6. **Bounded size:** split very large quizzes (e.g. `manzanar-all`) into chunks or compose on the fly so no single file exceeds ~150 KB.
7. **No render-blocking third parties.** Everything self-hosted.

Expected result: a visitor opening one 28-question set downloads roughly 20–40 KB of data instead of 421 KB.

---

## 6. Library and navigation UX

Replace the `<select>` with a real library view (keep the select as a compact mobile fallback if desired).

- Search box (title, book, tags) with `/` keyboard shortcut.
- Filter chips: book, section range, question type, length.
- Sort: recently added, title, progress, question count.
- Each row shows title, book/sections, question count, best score, mastery %, last played.
- Empty state with "Import a quiz" instructions (for maintainers).
- Deep links:
  - `#/` — library
  - `#/quiz/manzanar-6-10` — start/resume quiz
  - `#/quiz/manzanar-6-10/q/7` — optional per-question link
- Remember last position per quiz so "Continue" resumes an unfinished run.
- Browser history integration (`hashchange`), scroll restoration, and focus return.

---

## 7. Learning engine improvements

Current model: random order, score, retry missed, best raw score, coins.

Proposed, still fully client-side:

1. **Question-level progress**
   ```js
   { questionId, attempts, correct, lastSeen, ease, intervalDays, dueAt }
   ```
   Stored in a versioned `localStorage` namespace (`quiz.v2.progress`), keyed by stable question ID.
2. **Study modes:** Random, Sequential, Unseen only, Due for review, Missed, Flagged.
3. **Spaced repetition:** lightweight Leitner/SM-2-lite schedule. Correct → longer interval; wrong → reset to 10 minutes/1 day. Show "due today" count on the library.
4. **Session resume:** persist `{ quizId, order, index, answers }`; "Continue" on reload.
5. **Result screen:** score, percentage, best percentage (not raw score), per-question review with rationales, list of misses, shareable result summary text.
6. **Bookmarks/flags** for questions to revisit.
7. **Optional timer** per quiz, off by default.
8. **Importable/exportable progress** as JSON for backup across devices (no account, no server).
9. **Stats page:** streak, total answered, accuracy, weakest topics (derived from tags).

Keep the coin economy as an optional layer. Move it into its own module and make it **not** block the core quiz if `localStorage` is unavailable. Consider capping/decaying the bankroll only if it becomes exploitable.

---

## 8. Authoring pipeline

Today content is pasted by hand. Replace that with a repeatable command:

```bash
node scripts/import-notebooklm.mjs "notebooklm_quiz_*.json" \
  --book "Farewell to Manzanar" --sections 6-10 --id manzanar-6-10
node scripts/build-manifest.mjs
node scripts/validate-quizzes.mjs
```

`import-notebooklm.mjs` should:

- Normalize the NotebookLM array into the quiz schema.
- Assign stable question/option IDs.
- Detect duplicate questions (normalized text hash) across the corpus.
- Verify exactly one correct answer for `multiple_choice`, at least one for `multiple_select`, and no empty rationale/text.
- Copy/move the source export into `data/raw/` (keep provenance) rather than leaving it at repo root.
- Refuse to overwrite an existing quiz ID without `--force`.

`build-manifest.mjs` should read quiz files (not the other way around), compute counts/hashes, and write `data/manifest.json`. `manzanar-all` can be generated from the chapter files so it can never drift.

Add a short `CONTENT.md` documenting the schema and import steps.

---

## 9. Code organization

`quiz.js` is currently 1,067 lines mixing quiz logic, coins, blackjack, roulette, audio, motion, and DOM setup. Split it into focused ES modules (see tree above). Practical steps:

1. Extract pure functions first: `shuffle`, grading (`isAnswerCorrect`), `getGrade`, `bjValue`, `bjIsBlackjack`, payout math. These are immediately unit-testable.
2. Extract storage into `storage.js` with a typed get/set/migrate API.
3. Extract gamification behind an interface (`init(coinsEl)`, `addCoins`, `spend`) so the quiz engine has no knowledge of blackjack.
4. Keep `app.js` as the only entry point; load modules with `<script type="module">`.

Notes / issues to fix while splitting:

- Centralize the quiz ID fallback (`"manzanar-1-5"` appears in two places, and the fallback quiz is empty).
- Replace `innerHTML` interpolation of quiz text in `showResult()` with DOM creation + `textContent`.
- `start()` loads all items into `order`; keep this, but derive length from the loaded quiz object explicitly.
- Guard `localStorage` access in one wrapper instead of ~10 scattered `try/catch` blocks.
- Remove the dependency where `odyssey` embeds `CARDS` via `typeof`; serve flashcards as a normal quiz file.

---

## 10. Accessibility and UX hardening

- Add `role="radiogroup"` / `aria-checked` semantics for single choice, and `role="group"` + checkbox semantics for multi-select (current buttons expose only visual state).
- Announce question changes and grading via a polite live region (feedback already does part of this).
- On advancing, move focus to the new prompt or first option; on results, focus the result heading.
- Progress bar: add `role="progressbar"` with `aria-valuenow/min/max`.
- Respect `prefers-reduced-motion` for confetti and every animation, not just the rails.
- Ensure 1–4 keyboard selection does not fire while typing in search fields (library view).
- Verify color contrast of `.correct` / `.wrong` / muted text.
- Make the shop dialog a real focus trap and restore focus on close.
- Test at 320 px width and with 200% zoom.

---

## 11. Testing and CI

### Unit tests (`node --test`, zero dependencies)

- Grading: single choice, multi-select (all-correct, partial, extra selection).
- Option shuffling preserves correctness.
- `getGrade` boundaries (49/50/69/70/89/90).
- Blackjack value (aces soft/hard), blackjack detection, payouts.
- Roulette payout math and slot distribution.
- Progress scheduler transitions and migrations.
- Manifest loader error paths.

### Data validation (`scripts/validate-quizzes.mjs`)

- JSON parses, schema version known.
- Non-empty unique IDs; unique question IDs within and across files.
- Exactly one correct option for `multiple_choice`; ≥ 1 for `multiple_select`.
- Every option has non-empty text; rationales non-empty where required.
- No duplicate question text after normalization.
- Manifest matches files on disk (no orphan files, no missing files).
- Compose sources exist and are acyclic.

### E2E (`Playwright`, run against `python3 -m http.server`)

- Load page → library renders from manifest.
- Open a quiz → question count matches manifest.
- Answer correctly and incorrectly → score, feedback, next button.
- Multi-select partial and full correctness.
- Keyboard: 1–4 selects, Enter submits/advances.
- Refresh mid-session → resume prompt; deep link opens the right quiz.
- Result screen and retry-missed flow.
- Shop opens/closes, Escape closes, focus returns.
- No console errors; no failed network requests.

### GitHub Actions (`.github/workflows/ci.yml`)

```yaml
on:
  push: { branches: [main] }
  pull_request:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  test:
    steps:
      - checkout
      - run data validation
      - run unit tests
      - run Playwright
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    # actions/configure-pages + upload-pages-artifact + deploy-pages
```

- Deploy only when validation and tests pass.
- Add a link checker for `index.html`, CSS, JS, and manifest entries.
- Keep the site deployable from the repository root; if using a build step, publish an `_site/` artifact.

---

## 12. Caching and offline (optional, later)

- GitHub Pages sets short cache lifetimes for HTML and longer for fingerprinted assets. Content-hashed quiz filenames or `?v=` query strings make aggressive caching safe.
- A small service worker can precache the shell + manifest and runtime-cache quiz files, enabling offline study. Keep it opt-in and versioned; do not let a stale SW strand users. This is a bonus, not a prerequisite.

---

## 13. Phased roadmap

### Phase 0 — Baseline (½ day)
- Create `data/` structure and normalize the 5 NotebookLM exports into schema v2.
- Extract `manzanar-all` into a composed quiz.
- Add `scripts/build-manifest.mjs` and `validate-quizzes.mjs`.
- Add `npm` scripts (`validate`, `manifest`, `test`) with no runtime dependencies.

### Phase 1 — Lazy data + manifest-driven UI (1–2 days)
- Remove the 421 KB `quizzes.js` from `index.html`.
- Render the quiz picker from `manifest.json`; delete hardcoded `<option>` lists.
- Fetch quiz files on demand with loading/error states.
- Add content-hash query strings and delete the dual ID fallback.

**Exit criteria:** first load transfers < 150 KB; adding a quiz requires no HTML edit.

### Phase 2 — Routing + library (1–2 days)
- Hash router with `#/quiz/<id>`, deep links, back/forward.
- Library view with search, filters, counts, and progress badges.
- Resume unfinished sessions; persist last quiz and position.
- Focus management and screen-reader semantics.

**Exit criteria:** every quiz is shareable by URL; 100+ entries remain usable.

### Phase 3 — Learning engine (2–3 days)
- Stable question IDs end-to-end.
- Per-question progress store + migration from v1 best-score keys.
- Study modes (unseen, due, missed, flagged), spaced review, stats.
- Result screen with per-question review, percentage-based bests, export/import.

**Exit criteria:** a returning user sees what to review and can resume/back up progress.

### Phase 4 — Quality gates (1–2 days)
- Unit tests for pure logic, validation in CI, Playwright smoke suite.
- GitHub Actions deploy on green.
- Fix `innerHTML` content rendering and accessibility gaps.

**Exit criteria:** a broken question or grading regression fails CI before deploy.

### Phase 5 — Polish and scale (ongoing)
- Split `quiz.js` into modules; move gamification behind an interface.
- Prefetching, optional service worker/offline mode.
- Content tagging and analytics-free local stats.
- Lighthouse budget check in CI.

---

## 14. Risks and open decisions

| Decision | Recommendation |
|---|---|
| Framework or vanilla? | Vanilla ES modules. The app is small; a framework adds weight and build complexity for little gain. |
| Hash vs path routing? | Hash routing. It avoids GitHub Pages 404 rewrites and works from any subpath. |
| Keep `quizzes.js` for backward compatibility? | No. Ship the new loader; migrate `localStorage` keys, not the bundle format. |
| Service worker now? | Later. Correct cache-busting first; offline is a bonus. |
| Where do raw NotebookLM exports live? | `data/raw/` (or Git LFS if they grow), never at repo root. |
| One giant `manzanar-all`? | Compose at build/runtime from chapter files; never store a duplicate copy. |
| Coin economy scope? | Keep it, but isolate it so quiz reliability never depends on game math. |

---

## 15. Immediate next actions (recommended order)

1. Move the five root-level NotebookLM JSON files into `data/raw/`.
2. Write schema v2 + `validate-quizzes.mjs`, then convert the existing 7 quizzes into `data/quizzes/*.json`.
3. Generate `data/manifest.json` and switch the UI to read it.
4. Delete `quizzes.js` and all hardcoded `<option>` elements.
5. Add the router and library view.
6. Add unit tests for grading/blackjack/roulette as the first CI gate.
7. Add Playwright smoke tests and the Pages workflow.
8. Only then iterate on spaced repetition and polish.

---

## 16. Definition of done for "scales to more tests"

- A new quiz is one JSON file plus two commands; no hand-edited HTML.
- Loading one quiz never downloads the rest.
- Any quiz is linkable and resumable.
- Content errors fail validation, not the user.
- Grading and game math have automated regression coverage.
- Progress survives reloads and is comparable across quiz sizes.
- The whole thing still deploys as static files to GitHub Pages.
