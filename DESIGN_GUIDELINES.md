# Design Guidelines: Engaging, Ethical Learning UX

This redesign treats “addictive” as **easy to start, satisfying to continue, and worthwhile to return to**—not as manipulation. The product should make learning feel rewarding without obscuring controls, punishing breaks, or optimizing time-on-site over learning.

## Research-backed patterns applied

### 1. Reduce the effort required to start

- Offer a prominent **Quick 10** action alongside full quiz selection.
- Keep each action specific: “Start,” “Practice again,” and “Check answer.”
- Avoid accounts, setup steps, and modals before the first question.
- Use clear quiz cards with question count and estimated duration so users can choose a session that fits their available time.

**Why:** Duolingo describes bite-sized lessons as a way to reduce perceived effort and make “one more lesson” achievable. Educational-game design reviews similarly recommend manageable tasks and progressive subgoals.

Sources: [The Duolingo Method](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_duolingo_method_2023.pdf), [Educational game design principles](https://ieeexplore.ieee.org/abstract/document/9173738/)

### 2. Make progress concrete and visible

- Show session progress separately from daily progress.
- Display best results on quiz cards.
- Give each progress indicator one job; do not use several competing scores for the same achievement.
- Use percentage-based progress rather than ambiguous vanity points wherever possible.

**Why:** Reviews of gamification connect visible progress and clear goals with motivation and self-regulation. Progress should represent learning rather than raw usage.

Sources: [Theoretical basis of gamification](https://www.sciencedirect.com/science/article/pii/S0747563221002867), [Gamification of learning meta-analysis](https://link.springer.com/article/10.1007/S10648-019-09498-W)

### 3. Use immediate, constructive feedback

- Mark selected, correct, and missed answers distinctly.
- Keep explanations attached to the relevant option.
- On mistakes, show the correct answer and a direct next action; never use shame or a dead end.
- Retain short celebrations for correct answers and milestones, with motion and sound under user control.

**Why:** Immediate, useful feedback helps learners identify misconceptions and understand what to do next. Feedback should be encouraging and constructive, particularly after failure.

Sources: [University of Waterloo gamification guidance](https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/gamification-and-game-based-learning), [Educational game design principles](https://ieeexplore.ieee.org/abstract/document/9173738/)

### 4. Support autonomy, competence, and recovery

- Let users choose their quiz and daily goal (5, 10, or 20 answers).
- Compare users with their own past performance rather than a public leaderboard.
- Keep streaks visible but secondary to learning.
- Use encouraging copy after a break; do not threaten users or manufacture urgency.
- Allow all animation to be disabled.

**Why:** Self-determination-oriented designs support autonomy and competence. Duolingo reports that streak “slack” can help persistence; rigid all-or-nothing rules can instead make one missed day feel like abandonment.

Sources: [Duolingo streak design](https://blog.duolingo.com/how-duolingo-streak-builds-habit), [Self-regulated learning UX](https://uxpamagazine.org/ux-of-e-learning)

### 5. Use accessible interaction patterns

- Use real buttons, inputs, and selects rather than clickable generic containers.
- Maintain visible `:focus-visible` states.
- Make primary touch controls at least 44×44 CSS pixels where practical.
- Keep all quiz flows keyboard-operable and preserve the 1–4 / Enter shortcuts.
- Respect `prefers-reduced-motion` and provide a manual motion toggle.
- Do not communicate correctness through color alone; retain text, icons, borders, and feedback messages.

Sources: [WCAG target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced), [WCAG focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [W3C reduced-motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39), [WAI radio-group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio)

## Interface rules

1. **One primary action per region.** Secondary actions use quieter styles.
2. **Selection before intensity.** The library is the landing view; a quiz opens only after user intent.
3. **No false progress.** Daily counts increase only after an answer is submitted, not when a page opens.
4. **No forced continuation.** After a daily goal, the UI says continuing is optional.
5. **No punitive copy.** Missed answers and missed days receive recovery-oriented language.
6. **Responsive by default.** Cards collapse from three columns to one; quiz actions remain reachable on mobile.
7. **Static-site compatible.** All progress is local to the browser and all routing uses URL hashes, so GitHub Pages needs no server logic.

## What to measure later

Prefer learning-centered measures over raw session length:

- Percentage of started sessions completed.
- Accuracy on second attempts and retry-missed sessions.
- Number of learners who choose and complete an achievable daily goal.
- Return rate after a missed day (recovery, not just uninterrupted streaks).
- Quick-session usage versus full-session usage.
- Accessibility and error rates across desktop and mobile.

Do not treat longer sessions, more clicks, or uninterrupted streaks as success if learning outcomes do not improve.
