import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, "http://local").pathname);
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const file = path.join(root, relative);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }
  response.writeHead(200, {
    "content-type": mime[path.extname(file)] || "application/octet-stream",
    "cache-control": "no-store"
  });
  fs.createReadStream(file).pipe(response);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const axeSource = fs.readFileSync(path.join(root, "node_modules/axe-core/axe.min.js"), "utf8");

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const consoleErrors = [];
const failedResponses = [];
page.on("console", (message) => {
  if (message.type() !== "error") return;
  const url = message.location?.()?.url || "";
  if (url && !url.startsWith(BASE)) return;
  consoleErrors.push(message.text());
});
page.on("pageerror", (error) => consoleErrors.push(`PAGEERROR ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400 && response.url().startsWith(BASE)) {
    failedResponses.push(`${response.status()} ${response.url()}`);
  }
});

const pass = (name) => console.log("✓", name);

async function checkA11y(label) {
  await page.waitForTimeout(250);
  await page.addScriptTag({ content: axeSource });
  const violations = await page.evaluate(async () => {
    const results = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }
    });
    return results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      targets: violation.nodes.slice(0, 4).map((node) => node.target.join(" "))
    }));
  });
  assert.deepEqual(violations, [], `${label} accessibility violations:\n${JSON.stringify(violations, null, 2)}`);
}

async function answerQuestion({ deliberateWrong = false } = {}) {
  const term = await page.locator("#term").textContent();
  const data = await page.evaluate((text) => {
    for (const quiz of Object.values(window.QUIZZES)) {
      const question = (quiz.questions || []).find((item) => item.question === text);
      if (question) {
        return { correct: question.answerOptions.filter((option) => option.isCorrect).map((option) => option.text) };
      }
    }
    return null;
  }, term);
  assert.ok(data, `question not found in data: ${term.slice(0, 60)}`);

  const buttons = page.locator(".option-btn");
  const count = await buttons.count();
  const correct = [];
  const wrong = [];
  for (let index = 0; index < count; index++) {
    const text = await buttons.nth(index).locator(".option-text").textContent();
    (data.correct.includes(text) ? correct : wrong).push(index);
  }
  if (deliberateWrong) {
    await buttons.nth(wrong[0] ?? 0).click();
  } else {
    for (const index of correct) await buttons.nth(index).click();
  }
  await page.click("#submit");
  await page.waitForTimeout(100);
}

async function completeSet() {
  let answered = 0;
  for (let guard = 0; guard < 60; guard++) {
    if (await page.locator("#result").isVisible()) break;
    if (await page.locator("#game-break").isVisible()) {
      await page.click("#skip-break");
      await page.waitForTimeout(80);
      continue;
    }
    await answerQuestion({ deliberateWrong: answered % 4 === 0 });
    answered += 1;
    await page.click("#submit");
    await page.waitForTimeout(70);
    if (await page.locator("#game-break").isVisible()) {
      await page.click("#skip-break");
      await page.waitForTimeout(80);
    }
  }
  return answered;
}

try {
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(700);

  assert.equal(await page.locator(".set-group").count(), 5);
  assert.equal(await page.locator(".set-row").count(), 26);
  assert.equal(await page.locator("#library-count").textContent(), "26 of 26 sets");
  const initialGrammarRow = page.locator('.grammar-row[data-grammar-id="grammar-joining-ideas"]');
  assert.equal(await initialGrammarRow.locator(".set-progress-value").textContent(), "0%");
  assert.equal(await initialGrammarRow.locator(".set-progress .set-track").getAttribute("aria-valuenow"), "0");
  assert.equal((await initialGrammarRow.locator(".set-scores").textContent()).trim(), "Best — · Last —");
  const carolListIds = await page.locator('.set-row[data-quiz-id^="christmas-carol-"]').evaluateAll((rows) => rows.map((row) => row.dataset.quizId));
  assert.equal(carolListIds.indexOf("christmas-carol-vocab-blanks"), carolListIds.indexOf("christmas-carol-vocab") + 1);
  const pickerIds = await page.locator("#quiz-select option").evaluateAll((options) => options.map((option) => option.value));
  assert.equal(pickerIds.indexOf("christmas-carol-vocab-blanks"), pickerIds.indexOf("christmas-carol-vocab") + 1);
  assert.ok(pickerIds.includes("theme-craft"), "picker includes the theme craft set");
  assert.equal(await page.locator('.set-row[data-quiz-id="theme-craft"]').count(), 1);
  assert.match(await page.locator('.set-row[data-quiz-id="theme-craft"]').textContent(), /Drafting Thematic Statements/);
  assert.equal(await page.locator(".front-hero").isVisible(), true);
  assert.match(await page.locator("#home-title").textContent(), /English IA/);
  assert.equal(await page.locator(".front-preview").isVisible(), true);
  assert.equal(await page.locator("#start-grammar-cta").isVisible(), true);
  assert.equal(await page.locator("#browse-quizzes").isVisible(), true);
  assert.match(await page.locator(".front-footnote").textContent(), /9 grammar skills and 17 quiz sets/);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light");
  assert.equal(await page.evaluate(() => document.documentElement.style.colorScheme), "light");
  await checkA11y("home");
  pass("library renders 26 sets in 5 groups");

  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.classList.contains("skip-link")), true);
  assert.ok(await page.locator(".skip-link").evaluate((el) => el.getBoundingClientRect().top >= 0));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content");
  pass("skip link appears and moves focus to main");

  await page.click("#browse-quizzes");
  await page.waitForTimeout(500);
  assert.ok((await page.locator("#library").evaluate((el) => el.getBoundingClientRect().top)) < 220, "browse sets should scroll to the library");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "library-title");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click("#start-grammar-cta");
  await page.waitForTimeout(300);
  assert.equal(await page.locator("#grammar-view").isVisible(), true);
  assert.equal(await page.evaluate(() => window.location.hash), "#grammar/grammar-joining-ideas");
  assert.equal(await page.locator("#grammar-kind-badge").textContent(), "Write one");
  await page.click("#grammar-back");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  assert.equal(await page.evaluate(() => window.location.hash), "");
  pass("front page buttons open grammar and jump to the library");

  await page.click("#settings-open");
  assert.equal(await page.locator("#settings-panel").isVisible(), true);
  await checkA11y("settings");
  assert.equal(await page.locator("#theme-select option").count(), 2);
  await page.selectOption("#theme-select", "dark");
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "dark");
  assert.equal(await page.evaluate(() => document.documentElement.style.colorScheme), "dark");
  await page.selectOption("#theme-select", "light");
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light");
  assert.equal(await page.evaluate(() => document.documentElement.style.colorScheme), "light");
  await page.click("#sound-toggle");
  assert.equal(await page.locator("#sound-toggle").getAttribute("aria-pressed"), "false");
  await page.click("#sound-toggle");
  assert.equal(await page.locator("#sound-toggle").getAttribute("aria-pressed"), "true");
  await page.click("#motion-toggle");
  assert.equal(await page.evaluate(() => document.body.classList.contains("no-motion")), true);
  await page.click("#motion-toggle");
  assert.equal(await page.evaluate(() => document.body.classList.contains("no-motion")), false);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#settings-panel").isVisible(), false);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "settings-open");
  pass("settings: theme, sound, motion, escape, focus return");

  const contrastFailures = await page.evaluate(() => {
    const themes = ["light", "dark"];
    const canvas = document.createElement("canvas").getContext("2d");
    const rgb = (color) => {
      canvas.fillStyle = "#000";
      canvas.fillStyle = color;
      const value = canvas.fillStyle;
      if (value.startsWith("#")) {
        const number = parseInt(value.slice(1), 16);
        return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
      }
      return value.match(/[\d.]+/g).slice(0, 3).map(Number);
    };
    const linear = (value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    };
    const luminance = ([red, green, blue]) => 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
    const ratio = (first, second) => {
      const a = luminance(rgb(first));
      const b = luminance(rgb(second));
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    };
    const failures = [];
    for (const theme of themes) {
      window.applyTheme(theme, false);
      const styles = getComputedStyle(document.documentElement);
      const token = (name) => styles.getPropertyValue(name).trim();
      const pairs = [
        ["text on bg", token("--text"), token("--bg"), 4.5],
        ["soft text on bg", token("--text-soft"), token("--bg"), 4.5],
        ["muted on bg", token("--muted"), token("--bg"), 4.5],
        ["muted on surface", token("--muted"), token("--surface"), 4.5],
        ["accent text on surface", token("--primary-bright"), token("--surface"), 4.5],
        ["button text", token("--on-primary"), token("--primary"), 4.5],
        ["button text on hover", token("--on-primary"), token("--primary-dark"), 4.5],
        ["green on surface", token("--green"), token("--surface"), 4.5],
        ["red on surface", token("--red"), token("--surface"), 4.5],
        ["control edge on bg", token("--border-bright"), token("--bg"), 3],
        ["control edge on surface", token("--border-bright"), token("--surface"), 3],
        ["control edge on raised", token("--border-bright"), token("--surface-raised"), 3]
      ];
      for (const [name, first, second, minimum] of pairs) {
        const value = ratio(first, second);
        if (value < minimum) failures.push(`${theme}: ${name} ${value.toFixed(2)} < ${minimum}`);
      }
    }
    window.applyTheme("light", false);
    return failures;
  });
  assert.deepEqual(contrastFailures, []);
  pass("contrast passes in light and dark");

  const fontOffenders = await page.evaluate(() => {
    const base = getComputedStyle(document.body).fontFamily;
    return [...document.querySelectorAll("body *")]
      .filter((el) => el.offsetParent !== null && el.tagName !== "OPTION")
      .filter((el) => getComputedStyle(el).fontFamily !== base)
      .map((el) => `${el.tagName}.${el.className || ""}`)
      .slice(0, 12);
  });
  assert.deepEqual(fontOffenders, [], `elements outside the sans family:\n${fontOffenders.join("\n")}`);
  pass("one sans family across the UI");

  await page.keyboard.press("/");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "quiz-search");
  await page.fill("#quiz-search", "stave");
  assert.equal(await page.locator(".set-row").count(), 6);
  assert.equal(await page.locator(".set-group").count(), 1);
  await page.fill("#quiz-search", "");
  await page.click('[data-filter="Grammar"]');
  assert.equal(await page.locator(".set-row").count(), 9);
  assert.equal(await page.locator(".set-group").count(), 1);
  assert.equal(await page.locator(".set-group-title").textContent(), "Grammar");
  await page.click('[data-filter="A Christmas Carol"]');
  assert.equal(await page.locator(".set-row").count(), 8);
  assert.equal(await page.locator('.set-row[data-quiz-id="christmas-carol-vocab-blanks"]').count(), 1);
  await page.click('[data-filter="Farewell to Manzanar"]');
  assert.equal(await page.locator(".set-row").count(), 6);
  await page.click('[data-filter="Theme Craft"]');
  assert.equal(await page.locator(".set-row").count(), 1);
  assert.equal(await page.locator('.set-row[data-quiz-id="theme-craft"]').count(), 1);
  await page.click('[data-filter="The Odyssey"]');
  assert.equal(await page.locator(".set-row").count(), 2);
  assert.equal(await page.locator('.set-row[data-quiz-id="odyssey-vocab-blanks"]').count(), 1);
  await page.click('[data-filter="all"]');
  assert.equal(await page.locator(".set-row").count(), 26);
  await page.fill("#quiz-search", "relative");
  assert.equal(await page.locator(".set-row").count(), 1);
  assert.match(await page.locator(".set-group-title").textContent(), /^Grammar$/);
  await page.fill("#quiz-search", "zzzz");
  assert.equal(await page.locator("#library-empty").isVisible(), true);
  await page.click("#clear-filters");
  assert.equal(await page.locator(".set-row").count(), 26);
  await page.locator(".set-row", { hasText: "Stave 1" }).locator(".set-title").click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  pass("search, filters, empty state, slash shortcut, row click");

  await page.locator(".set-row", { hasText: "Joining ideas" }).locator(".set-start").click();
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => window.location.hash), "#grammar/grammar-joining-ideas");
  assert.equal(await page.locator("#grammar-view").isVisible(), true);
  assert.equal(await page.locator("#home-view").isVisible(), false);
  assert.equal(await page.locator("#grammar-kind-badge").textContent(), "Write one");
  assert.equal(await page.locator(".grammar-choice").count(), 0);
  assert.equal(await page.locator("#grammar-choice-area").isVisible(), false);
  assert.equal(await page.locator("#grammar-write-area").isVisible(), true);
  assert.equal(await page.locator("#grammar-progress-label").textContent(), "Prompt 1 of 7");
  assert.equal(await page.locator("#grammar-progress").getAttribute("aria-valuenow"), "0");
  assert.equal(await page.locator("#grammar-mastery-label").textContent(), "0 of 7 mastered");
  assert.match(await page.locator("#grammar-instruction").textContent(), /Combine the sentences/);
  assert.equal(await page.locator("#grammar-cues .grammar-cue").count(), 4);
  await checkA11y("grammar write");

  await page.click("#grammar-hint");
  assert.equal(await page.locator("#grammar-hint-box").isVisible(), true);
  assert.match(await page.locator("#grammar-hint-box").textContent(), /comma and so/);
  assert.equal(await page.locator("#grammar-hint").textContent(), "Hide hint");
  await page.click("#grammar-hint");
  assert.equal(await page.locator("#grammar-hint-box").isVisible(), false);

  await page.fill("#grammar-answer", "The library closes at six so the study group moved to a late café.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /Put a comma before so/);
  assert.equal(await page.locator("#grammar-attempt-label").textContent(), "Attempt 2");
  await page.fill("#grammar-answer", "The library closes at six, so the study group went to a late cafe.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  assert.equal(await page.locator("#grammar-answer").getAttribute("readonly"), "");
  assert.equal(await page.locator("#grammar-next").isVisible(), true);
  assert.equal(await page.locator("#grammar-progress").getAttribute("aria-valuenow"), "1");
  await checkA11y("grammar write graded");
  await page.click("#grammar-next");
  await page.waitForTimeout(100);

  await page.fill("#grammar-answer", "The wind picked up, so the team held practice indoors.");
  await page.press("#grammar-answer", "Enter");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  await page.click("#grammar-next");
  await page.waitForTimeout(100);

  assert.equal(await page.locator("#grammar-progress-label").textContent(), "Prompt 3 of 7");
  await page.fill("#grammar-answer", "The study room was full, so we moved.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /Keep the idea from sentence 2/);
  await page.fill("#grammar-answer", "The study room was full, so we moved to the quiet corner near the window.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  await page.click("#grammar-next");
  await page.waitForTimeout(100);

  await page.fill("#grammar-answer", "The final draft was four pages, but the first draft was twelve pages.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  await page.click("#grammar-next");
  await page.waitForTimeout(100);

  await page.fill("#grammar-answer", "You can review the notes tonight, so you can review them before class tomorrow.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /offers another option/);
  assert.match(await page.locator("#grammar-feedback").textContent(), /Use or to join the ideas instead/);
  await page.click("#grammar-check");
  await page.waitForTimeout(80);
  assert.equal(await page.locator("#grammar-hint-box").isVisible(), true);
  assert.match(await page.locator("#grammar-hint-box").textContent(), /Put a comma before or/);
  assert.equal(await page.locator("#grammar-model").isVisible(), false);
  await page.click("#grammar-check");
  await page.waitForTimeout(80);
  assert.equal(await page.locator("#grammar-model").isVisible(), true);
  await page.click("#grammar-model");
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#grammar-model-box").isVisible(), true);
  assert.match(await page.locator("#grammar-model-box").textContent(), /You can review the notes tonight, or you can review them before class tomorrow\./);
  assert.equal(await page.locator("#grammar-next").isVisible(), true);
  await page.click("#grammar-next");
  await page.waitForTimeout(100);

  await page.fill("#grammar-answer", "The bus arrived early, so we had time to grab a coffee.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  await page.click("#grammar-next");
  await page.waitForTimeout(100);
  await page.fill("#grammar-answer", "The café opens at nine, and the library opens at eight.");
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  assert.equal(await page.locator("#grammar-next").textContent(), "See results");
  await page.click("#grammar-next");
  await page.waitForTimeout(120);

  assert.equal(await page.locator("#grammar-result").isVisible(), true);
  assert.equal(await page.locator("#grammar-card").isVisible(), false);
  assert.equal(await page.locator("#grammar-result-score").textContent(), "6/7");
  assert.match(await page.locator("#grammar-result-summary").textContent(), /4 of 7 strong on the first try\. 6 of 7 mastered in this session\./);
  assert.equal(await page.locator(".missed-item").count(), 3);
  const savedGrammar = await page.evaluate(() => JSON.parse(localStorage.getItem("quizzy-grammar-v1")));
  const masteredIds = Object.entries(savedGrammar.items).filter(([, entry]) => entry.mastered).map(([id]) => id);
  assert.equal(masteredIds.length, 6);
  assert.equal(savedGrammar.items["joining-choice-1"].mastered, true);
  assert.equal(savedGrammar.items["joining-choice-1"].firstTry, false);
  assert.equal(savedGrammar.items["adverb-3"], undefined);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "grammar-result-title");
  await checkA11y("grammar result");

  await page.click("#grammar-restart");
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#grammar-card").isVisible(), true);
  assert.equal(await page.locator("#grammar-result").isVisible(), false);
  assert.equal(await page.locator("#grammar-progress-label").textContent(), "Prompt 1 of 7");
  assert.equal(await page.locator("#grammar-progress").getAttribute("aria-valuenow"), "0");
  await page.click("#grammar-back");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  assert.equal(await page.locator("#grammar-view").isVisible(), false);
  assert.equal(await page.evaluate(() => window.location.hash), "");
  assert.equal(savedGrammar.sessions["grammar-joining-ideas"].best, 6);
  assert.equal(savedGrammar.sessions["grammar-joining-ideas"].last, 6);
  assert.equal(savedGrammar.sessions["grammar-joining-ideas"].total, 7);
  const joiningRow = page.locator('.grammar-row[data-grammar-id="grammar-joining-ideas"]');
  assert.equal(await joiningRow.locator(".set-progress-value").textContent(), "86%");
  assert.equal(await joiningRow.locator(".set-progress .set-track").getAttribute("aria-valuenow"), "86");
  assert.equal((await joiningRow.locator(".set-scores").textContent()).trim(), "Best 6/7 · Last 6/7");
  await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("quizzy-grammar-v1"));
    progress.sessions["grammar-joining-ideas"].best = 7;
    localStorage.setItem("quizzy-grammar-v1", JSON.stringify(progress));
    window.showHome();
  });
  await page.waitForTimeout(100);
  assert.equal((await joiningRow.locator(".set-scores").textContent()).trim(), "Best 7/7 · Last 6/7");
  await checkA11y("home with grammar mastery");
  pass("grammar typed prompts accept variants, give relevant hints, and save mastery");

  const dailyAfterGrammar = await page.evaluate(() => {
    const activity = JSON.parse(localStorage.getItem("quizzy-activity-v1"));
    return Object.values(activity.days).reduce((sum, day) => sum + day.answered, 0);
  });
  assert.equal(dailyAfterGrammar, 11);
  await page.evaluate(() => localStorage.removeItem("quizzy-activity-v1"));
  pass("grammar answers count toward the daily goal");

  const grammarCases = [
    {
      hash: "#grammar/grammar-conjunctive-adverbs",
      title: "Conjunctive adverbs",
      wrong: "The road was flooded, therefore, the field trip moved to next week.",
      hint: /Put a semicolon before therefore/,
      wrongTwo: "The road was flooded; therefore the field trip moved to next week.",
      hintTwo: /Add a comma after therefore/,
      valid: "The road was flooded; the field trip, therefore, moved to next week."
    },
    {
      hash: "#grammar/grammar-complex-sentences",
      title: "Complex sentences",
      wrong: "We kept our coats on, because the room was cold.",
      hint: /No comma is needed before because/,
      wrongTwo: "Because the room was cold we kept our coats on.",
      hintTwo: /Add a comma after the opening because clause/,
      valid: "We kept our coats on because it was cold in the room."
    },
    {
      hash: "#grammar/grammar-appositives",
      title: "Appositives",
      wrong: "My uncle, a botanist keeps a greenhouse behind his house.",
      hint: /one on each side/,
      wrongTwo: "My uncle a botanist keeps a greenhouse behind his house.",
      hintTwo: /An appositive needs commas/,
      valid: "A botanist, my uncle keeps a greenhouse behind his house."
    },
    {
      hash: "#grammar/grammar-relative-clauses",
      title: "Relative clauses",
      wrong: "The student, who wrote the winning essay is in my history class.",
      hint: /Leave out the commas/,
      wrongTwo: "The student which wrote the winning essay is in my history class.",
      hintTwo: /Use who or that to join the ideas instead/,
      valid: "The student that is in my history class wrote the winning essay."
    }
  ];
  const classroomCases = [
    {
      hash: "#grammar/grammar-capitalization",
      title: "Capitalization",
      wrong: "She said, “dogs are not the only creatures that bite.”",
      hint: /Check the capitalization of "Dogs"/,
      wrongTwo: "she said, “Dogs are not the only creatures that bite.”",
      hintTwo: /Start the sentence with a capital letter/,
      valid: "“Dogs are not the only creatures that bite,” she said."
    },
    {
      hash: "#grammar/grammar-commas",
      title: "Commas",
      wrong: "I went to the zoo the fish market and the bank.",
      hint: /Separate all three items in the list/,
      valid: "I visited the zoo, the fish market, and the bank."
    }
  ];
  for (const item of [...grammarCases, ...classroomCases]) {
    await page.goto(`${BASE}${item.hash}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(300);
    assert.equal(await page.locator("#grammar-view-title").textContent(), item.title);
    assert.equal(await page.locator("#grammar-write-area").isVisible(), true);
    await page.fill("#grammar-answer", item.wrong);
    await page.click("#grammar-check");
    await page.waitForTimeout(80);
    assert.match(await page.locator("#grammar-feedback").textContent(), item.hint);
    if (item.wrongTwo) {
      await page.fill("#grammar-answer", item.wrongTwo);
      await page.click("#grammar-check");
      await page.waitForTimeout(80);
      assert.match(await page.locator("#grammar-feedback").textContent(), item.hintTwo);
    }
    await page.fill("#grammar-answer", item.valid);
    await page.click("#grammar-check");
    await page.waitForTimeout(80);
    assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong sentence\./);
  }
  pass("each grammar skill gives targeted feedback and accepts alternate answers");

  await page.goto(`${BASE}#grammar/grammar-passive-voice`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(300);
  assert.equal(await page.locator("#grammar-view-title").textContent(), "Active and passive voice");
  assert.equal(await page.locator("#grammar-kind-badge").textContent(), "Multiple choice");
  assert.equal(await page.locator("#grammar-write-area").isVisible(), false);
  assert.equal(await page.locator("#grammar-choice-area").isVisible(), true);
  assert.equal(await page.locator(".grammar-choice").count(), 4);
  assert.equal(await page.locator("#grammar-progress-label").textContent(), "Question 1 of 7");
  assert.match(await page.locator("#grammar-instruction").textContent(), /Which sentence is written in passive voice/);
  await checkA11y("grammar choice");
  const passiveAnswer = await page.evaluate(() => {
    const set = window.QuizzyGrammar.sets.find((entry) => entry.id === "grammar-passive-voice");
    const item = set.items[0];
    return {
      wrong: item.options.findIndex((option) => !option.correct),
      correct: item.options.findIndex((option) => option.correct)
    };
  });
  await page.locator(".grammar-choice").nth(passiveAnswer.wrong).click();
  assert.equal(await page.locator("#grammar-choices .option-btn.selected").count(), 1);
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Not quite\./);
  assert.equal(await page.locator(".grammar-choice.wrong").count(), 1);
  assert.equal(await page.locator(".grammar-choice").nth(passiveAnswer.wrong).isDisabled(), true);
  assert.equal(await page.locator("#grammar-check").isDisabled(), true);
  await page.locator(".grammar-choice").nth(passiveAnswer.correct).click();
  await page.click("#grammar-check");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong choice\./);
  assert.equal(await page.locator(".grammar-choice.correct").count(), 1);
  assert.equal(await page.locator(".grammar-choice.correct .option-rationale").isVisible(), true);
  assert.equal(await page.locator("#grammar-next").isVisible(), true);
  assert.equal(await page.locator("#grammar-progress").getAttribute("aria-valuenow"), "1");
  await checkA11y("grammar choice graded");
  await page.click("#grammar-next");
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#grammar-progress-label").textContent(), "Question 2 of 7");
  await page.click("#grammar-back");
  await page.waitForTimeout(250);

  await page.goto(`${BASE}#grammar/grammar-fragments`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(300);
  assert.equal(await page.locator("#grammar-view-title").textContent(), "Fragments");
  assert.equal(await page.locator("#grammar-kind-badge").textContent(), "Multiple choice");
  assert.equal(await page.locator(".grammar-choice").count(), 4);
  const fragmentCorrect = await page.evaluate(() => {
    const set = window.QuizzyGrammar.sets.find((entry) => entry.id === "grammar-fragments");
    return set.items[0].options.findIndex((option) => option.correct);
  });
  await page.keyboard.press(String(fragmentCorrect + 1));
  assert.equal(await page.locator(".grammar-choice").nth(fragmentCorrect).getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#grammar-check").isDisabled(), false);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(100);
  assert.match(await page.locator("#grammar-feedback").textContent(), /^Strong choice\./);
  assert.equal(await page.locator("#grammar-next").textContent(), "Next question");
  pass("active/passive and fragments are multiple-choice with keyboard support and rationales");

  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(`${BASE}?mobile#grammar/grammar-relative-clauses`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(350);
  assert.equal(await page.locator("#grammar-view").isVisible(), true);
  assert.equal(await page.locator("#grammar-view-title").textContent(), "Relative clauses");
  assert.equal(await page.locator("#grammar-kind-badge").textContent(), "Write one");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), 0);
  await page.fill("#grammar-answer", "The student, who wrote the winning essay is in my history class.");
  await page.click("#grammar-check");
  await page.waitForTimeout(80);
  assert.match(await page.locator("#grammar-feedback").textContent(), /Leave out the commas/);
  await page.click("#grammar-hint");
  assert.equal(await page.locator("#grammar-hint-box").isVisible(), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), 0);
  await page.evaluate(() => window.applyTheme("dark", false));
  await checkA11y("grammar mobile dark");
  await page.evaluate(() => window.applyTheme("light", false));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  assert.equal(await page.locator(".set-row").count(), 26);
  await page.evaluate(() => localStorage.removeItem("quizzy-activity-v1"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(300);
  pass("grammar opens from deep link and fits mobile in dark mode");

  await page.click("#instant-play");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  assert.ok((await page.locator("#quiz-title").textContent()).length > 0);
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  pass("quick play starts a set");

  const stave1 = page.locator(".set-row", { hasText: "Stave 1" });
  const stave2 = page.locator(".set-row", { hasText: "Stave 2" });
  await stave1.locator('input[type="checkbox"]').check();
  await stave2.locator('input[type="checkbox"]').check();
  assert.equal(await page.locator("#selection-bar").isVisible(), true);
  assert.equal(await page.locator("#selection-count").textContent(), "2 sets");
  assert.equal(await page.locator("#selection-questions").textContent(), "52 questions");
  await page.click("#start-selected");
  await page.waitForTimeout(400);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  assert.equal(await page.locator("#quiz-title").textContent(), "2 sets · 52 questions");
  assert.equal(await page.locator("#status").textContent(), "1 / 52 · Score 0");
  await page.click("#back-to-library");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  await page.click("#clear-selection");
  assert.equal(await page.locator("#selection-bar").isVisible(), false);
  pass("stack sets and start a combined session");

  await page.evaluate(() => { window.location.hash = "#quiz/christmas-carol-2"; });
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  assert.equal(await page.locator("#quiz-title").textContent(), "A Christmas Carol — Stave 2");
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  await page.evaluate(() => { window.location.hash = "#set/christmas-carol-1,christmas-carol-2"; });
  await page.waitForTimeout(300);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  assert.equal(await page.locator("#quiz-title").textContent(), "2 sets · 52 questions");
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#home-view").isVisible(), true);
  pass("deep links open single and combined sessions");

  await page.selectOption("#daily-goal-select", "5");
  assert.equal(await page.locator("#daily-progress-goal").textContent(), "5");
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("quizzy-activity-v1")).goal), 5);
  await page.selectOption("#daily-goal-select", "10");
  pass("daily goal persists");

  await page.locator(".set-row", { hasText: "Stave 1" }).locator(".set-start").click();
  await page.waitForTimeout(300);
  assert.equal(await page.locator("#quiz-title").textContent(), "A Christmas Carol — Stave 1");
  assert.equal(await page.locator(".option-btn").count(), 4);
  await checkA11y("study");
  if (await page.locator("#hint-btn").isVisible()) {
    await page.click("#hint-btn");
    assert.equal(await page.locator("#hint-box").isVisible(), true);
    assert.ok((await page.locator("#hint-box").textContent()).length > 10);
    await page.click("#hint-btn");
    assert.equal(await page.locator("#hint-box").isVisible(), false);
  }
  pass("hint opens and closes");

  await page.click("#settings-open");
  await page.keyboard.press("Tab");
  await page.keyboard.press("1");
  assert.equal(await page.locator('.option-btn[aria-pressed="true"]').count(), 0);
  await page.keyboard.press("Escape");
  pass("quiz shortcuts pause while settings are open");

  await answerQuestion();
  assert.ok((await page.locator("#feedback").textContent()).startsWith("Correct"));
  assert.match(await page.locator("#study-goal-text").textContent(), /1 of 10 answers/);
  assert.equal(await page.locator("#submit").textContent(), "Next question");
  assert.equal(await page.locator('.option-btn[aria-disabled="true"]').count(), 4);
  assert.equal(await page.locator(".option-btn.correct").first().evaluate((el) => el.disabled), false);
  assert.notEqual(await page.evaluate(() => document.getElementById("bar").style.width), "0%");
  await checkA11y("study graded");
  await page.click("#submit");
  await page.waitForTimeout(120);
  assert.ok((await page.locator("#status").textContent()).startsWith("2 / 26"));
  assert.equal(await page.evaluate(() => document.activeElement?.id), "term");
  await page.keyboard.press("1");
  assert.equal(await page.locator(".option-btn").nth(0).getAttribute("aria-pressed"), "true");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(120);
  assert.ok((await page.locator("#feedback").textContent()).length > 0);
  pass("grade, progress, keyboard select and check");

  const multi = await page.evaluate(() => {
    const quiz = window.QUIZZES["manzanar-1-5"];
    const index = quiz.questions.findIndex(
      (question) => question.type === "multiple_select" && question.answerOptions.filter((option) => option.isCorrect).length === 2
    );
    return { quizId: "manzanar-1-5", index };
  });
  assert.ok(multi.index >= 0);
  await page.evaluate(({ quizId, index }) => window.start([{ quizId, itemIndex: index }]), multi);
  await page.waitForTimeout(150);
  assert.equal(await page.locator(".option-checkbox").count(), 4);
  const multiQuestion = (await page.locator("#term").textContent()).trim();
  const correctTexts = await page.evaluate((text) => {
    const question = window.QUIZZES["manzanar-1-5"].questions.find((item) => item.question === text);
    return question.answerOptions.filter((option) => option.isCorrect).map((option) => option.text);
  }, multiQuestion);
  const optionText = async (index) => (await page.locator(".option-btn").nth(index).locator(".option-text").textContent()).trim();
  let pickedOne = false;
  for (let index = 0; index < 4; index++) {
    if (correctTexts.includes(await optionText(index))) {
      await page.locator(".option-btn").nth(index).click();
      pickedOne = true;
      break;
    }
  }
  assert.equal(pickedOne, true);
  await page.click("#submit");
  await page.waitForTimeout(120);
  assert.ok((await page.locator("#feedback").textContent()).startsWith("Not quite"));
  await page.evaluate(({ quizId, index }) => window.start([{ quizId, itemIndex: index }]), multi);
  await page.waitForTimeout(150);
  for (let index = 0; index < 4; index++) {
    if (correctTexts.includes(await optionText(index))) {
      await page.locator(".option-btn").nth(index).click();
    }
  }
  await page.click("#submit");
  await page.waitForTimeout(120);
  assert.ok((await page.locator("#feedback").textContent()).startsWith("Correct"));
  pass("multi-select partial is wrong, all correct is right");

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(300);
  await page.locator(".set-row", { hasText: "Stave 1" }).locator(".set-start").click();
  await page.waitForTimeout(250);
  const answered = await completeSet();
  assert.equal(answered, 26);
  assert.equal(await page.locator("#result").isVisible(), true);
  const resultPct = await page.locator("#result-percent").textContent();
  assert.match(resultPct, /^\d+%$/);
  const resultStats = await page.evaluate(() => {
    const pct = document.getElementById("result-percent").textContent;
    return {
      mastery: document.querySelector(".mastery-label")?.textContent,
      ringValue: document.getElementById("result-ring")?.getAttribute("aria-valuenow"),
      best: document.getElementById("result-best")?.textContent,
      bestDetail: document.getElementById("result-best-detail")?.textContent,
      last: document.getElementById("result-last")?.textContent,
      labels: [...document.querySelectorAll("#result .result-metric-label")].map((el) => el.textContent),
      savedBest: localStorage.getItem("quiz-best-pct-christmas-carol-1"),
      savedLast: localStorage.getItem("quiz-last-pct-christmas-carol-1"),
      savedLastRaw: localStorage.getItem("quiz-last-christmas-carol-1"),
      pct
    };
  });
  assert.equal(resultStats.mastery, "Mastery");
  assert.equal(resultStats.ringValue, resultPct.replace("%", ""));
  assert.equal(resultStats.best, resultPct);
  assert.equal(resultStats.last, resultPct);
  assert.deepEqual(resultStats.labels, ["Best score", "Last score"]);
  assert.equal(resultStats.savedBest, resultStats.pct.replace("%", ""));
  assert.equal(resultStats.savedLast, resultStats.pct.replace("%", ""));
  assert.match(resultStats.savedLastRaw, /^\d+$/);
  assert.ok((await page.locator(".missed-item").count()) > 0);
  assert.notEqual(await page.evaluate(() => localStorage.getItem("quiz-best-pct-christmas-carol-1")), null);
  pass("complete a 26-question set, show mastery, best, and last score, and review missed questions");

  await checkA11y("result");
  await page.click("#retry-missed");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#study-view").isVisible(), true);
  assert.ok((await page.locator("#status").textContent()).includes("/"));
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  assert.match(await page.locator(".set-row", { hasText: "Stave 1" }).locator(".set-meta").textContent(), /best \d+%/);
  assert.equal(await page.locator("#daily-goal-heading").textContent(), "Daily goal complete");
  assert.match(await page.locator("#home-streak").textContent(), /^1 day/);
  pass("retry missed, saved best, and completed daily goal show on the library");

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  await page.locator('.set-row[data-quiz-id="christmas-carol-vocab"] .set-start').click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#flashcards").isVisible(), true);
  await checkA11y("flashcards");
  await page.click("#flashcard");
  assert.equal(await page.locator("#flashcard").evaluate((el) => el.classList.contains("flipped")), true);
  await page.click("#flashcard-known");
  assert.match(await page.locator("#flashcard-known-label").textContent(), /1 of 30/);
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  const vocabRow = page.locator('.set-row[data-quiz-id="christmas-carol-vocab"]');
  assert.equal(await vocabRow.locator(".set-start").textContent(), "Review");
  assert.match(await vocabRow.locator(".set-start").getAttribute("aria-label"), /^Review cards:/);
  await checkA11y("home with known cards");
  await vocabRow.locator(".set-start").click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#flashcards").isVisible(), true);
  await page.click("#flashcard-next");
  await page.click("#flashcard");
  assert.notEqual(await page.locator("#flashcard-term").textContent(), "");
  await page.click("#flashcard-shuffle");
  assert.equal(await page.locator("#toast").isVisible(), true);
  await page.click("#flashcard-reset");
  assert.match(await page.locator("#flashcard-known-label").textContent(), /0 of 30/);
  pass("flashcards flip, mark, navigate, shuffle, reset");

  assert.equal(await page.locator("#mode-blank").count(), 0);
  await page.click("#mode-forward");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#quiz").isVisible(), true);
  assert.equal(await page.locator(".option-btn").count(), 4);
  await page.click("#mode-reverse");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#quiz").isVisible(), true);
  assert.equal(await page.locator(".option-btn").count(), 4);
  await page.click("#mode-cards");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#flashcards").isVisible(), true);
  assert.equal(await page.locator("#mode-cards").getAttribute("aria-pressed"), "true");
  pass("flashcard deck switches between review, forward, and reverse modes");

  for (const { quizId, deckId } of [
    { quizId: "christmas-carol-vocab-blanks", deckId: "christmas-carol-vocab" },
    { quizId: "odyssey-vocab-blanks", deckId: "odyssey" }
  ]) {
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(250);
    await page.locator(`.set-row[data-quiz-id="${quizId}"] .set-start`).click();
    await page.waitForTimeout(250);
    assert.equal(await page.locator("#quiz").isVisible(), true);
    assert.equal(await page.locator("#flashcards").isVisible(), false);
    assert.match(await page.locator("#quiz-title").textContent(), /Fill in the Blank/);
    const fillPrompt = (await page.locator("#term").textContent()).trim();
    assert.match(fillPrompt, /_____/);
    const fillData = await page.evaluate(({ quizId: id, deckId: deck }) => {
      const set = window.QUIZZES[id];
      const prompt = document.getElementById("term").textContent.trim();
      const question = set.questions.find((item) => item.question === prompt);
      const cards = window.QUIZZES[deck].cards;
      return question ? {
        correct: question.answerOptions.filter((option) => option.isCorrect).map((option) => option.text),
        terms: cards.map((card) => card.term.toLowerCase())
      } : null;
    }, { quizId, deckId });
    assert.ok(fillData, `${quizId} sentence should come from the separate fill-in-the-blank set`);
    const fillOptions = await page.locator(".option-btn .option-text").allTextContents();
    const fillCorrectIndex = fillOptions.findIndex((text) => fillData.correct.includes(text.trim()));
    assert.ok(fillCorrectIndex >= 0, "correct vocabulary word should be an option");
    fillOptions.forEach((text) => assert.ok(fillData.terms.includes(text.trim().toLowerCase())));
    await page.locator(".option-btn").nth(fillCorrectIndex).click();
    await page.click("#submit");
    await page.waitForTimeout(100);
    assert.match(await page.locator("#feedback").textContent(), /^Correct/);
  }
  await checkA11y("fill in the blank set");
  pass("fill-in-the-blank vocabulary sets run as separate multiple-choice sets");

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  await page.click("#shop-open");
  assert.equal(await page.locator("#shop").isVisible(), true);
  await checkA11y("arcade");
  assert.equal(await page.evaluate(() => document.getElementById("shop").contains(document.activeElement)), true);
  for (let index = 0; index < 50; index++) {
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.getElementById("shop").contains(document.activeElement)), true);
  }
  await page.keyboard.press("/");
  assert.equal(await page.evaluate(() => document.getElementById("shop").contains(document.activeElement)), true);
  await page.click("#bj-deal");
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#bj-player .bj-card").count(), 2);
  assert.equal(await page.locator("#bj-dealer .bj-card").count(), 2);
  if (await page.locator("#bj-stand").isEnabled()) {
    await page.click("#bj-stand");
    await page.waitForTimeout(120);
  }
  assert.ok((await page.locator("#bj-msg").textContent()).length > 3);
  await page.click("#ro-spin");
  await page.waitForTimeout(1500);
  assert.ok((await page.locator("#ro-label").textContent()).length > 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#shop").isVisible(), false);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "shop-open");
  pass("arcade focus trap, blackjack, roulette, escape and focus return");

  const brokeContext = await browser.newContext({ viewport: { width: 1000, height: 900 } });
  const brokePage = await brokeContext.newPage();
  await brokePage.goto(BASE, { waitUntil: "domcontentloaded" });
  await brokePage.evaluate(() => localStorage.setItem("odyssey-coins", "0"));
  await brokePage.reload({ waitUntil: "domcontentloaded" });
  await brokePage.waitForTimeout(300);
  await brokePage.click("#shop-open");
  assert.equal(await brokePage.locator("#shop-coins").textContent(), "0 coins");
  assert.equal(await brokePage.locator("#bj-free").isVisible(), true);
  await brokePage.click("#bj-free");
  assert.equal(await brokePage.locator("#shop-coins").textContent(), "25 coins");
  assert.equal(await brokePage.locator("#bj-free").isVisible(), false);
  await brokeContext.close();
  pass("arcade offers free coins when the balance is empty");

  await page.click("#duel-open");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#online-panel").isVisible(), true);
  assert.match(await page.locator("#online-party-code").textContent(), /^[A-Z2-9]{5}$/);
  await page.click("#online-join-code");
  assert.equal(await page.locator("#duel").isVisible(), true);
  await page.fill("#duel-code", "BAD");
  await page.click("#duel-join");
  assert.equal(await page.locator("#duel-error").isVisible(), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#duel").isVisible(), false);
  pass("1v1 party code and room-code validation");

  await page.click("#presence");
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#online-panel").isVisible(), true);
  await page.fill("#online-name", "Test 123");
  await page.click("#online-save-name");
  assert.match(await page.locator("#online-status").textContent(), /Screen name saved/);
  assert.equal(await page.evaluate(() => localStorage.getItem("quizzy-screen-name")), "Test 123");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#online-panel").isVisible(), false);
  pass("presence opens the player list and saves a screen name");

  const duelContext = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const host = await duelContext.newPage();
  const guest = await duelContext.newPage();
  const duelErrors = [];
  for (const [name, duelPage] of [["host", host], ["guest", guest]]) {
    duelPage.on("pageerror", (error) => duelErrors.push(`${name}: ${error.message}`));
    duelPage.on("console", (message) => {
      if (message.type() !== "error") return;
      const url = message.location?.()?.url || "";
      if (url && !url.startsWith(BASE)) return;
      duelErrors.push(`${name}: ${message.text()}`);
    });
  }
  await host.goto(BASE, { waitUntil: "domcontentloaded" });
  await guest.goto(BASE, { waitUntil: "domcontentloaded" });
  await host.waitForTimeout(400);
  await guest.waitForTimeout(400);
  await host.click("#duel-open");
  await host.waitForTimeout(700);
  const roomCode = (await host.locator("#online-party-code").textContent()).trim();
  assert.match(roomCode, /^[A-Z2-9]{5}$/);
  await guest.click("#duel-open");
  await guest.waitForTimeout(300);
  await guest.click("#online-join-code");
  await guest.fill("#duel-code", roomCode);
  await guest.click("#duel-join");
  await host.locator("#study-view").waitFor({ state: "visible", timeout: 8000 });
  await guest.locator("#study-view").waitFor({ state: "visible", timeout: 8000 });
  assert.equal(await host.locator("#quiz-title").textContent(), await guest.locator("#quiz-title").textContent());
  assert.equal(await host.locator("#duel-bar").isVisible(), true);
  assert.equal(await guest.locator("#duel-bar").isVisible(), true);
  const hostTerm = (await host.locator("#term").textContent()).trim();
  assert.equal(hostTerm, (await guest.locator("#term").textContent()).trim());
  const correctDefinition = await host.evaluate((term) => {
    const deck = window.QUIZZES["christmas-carol-vocab"];
    return deck.cards.find((card) => card.term === term)?.definition || null;
  }, hostTerm);
  assert.ok(correctDefinition, "duel question is not in the deck");
  const guestOptions = guest.locator(".option-btn");
  for (let index = 0; index < await guestOptions.count(); index++) {
    if ((await guestOptions.nth(index).locator(".option-text").textContent()) !== correctDefinition) {
      await guestOptions.nth(index).click();
      break;
    }
  }
  await guest.click("#submit");
  await host.waitForTimeout(250);
  const hostOptions = host.locator(".option-btn");
  for (let index = 0; index < await hostOptions.count(); index++) {
    if ((await hostOptions.nth(index).locator(".option-text").textContent()) === correctDefinition) {
      await hostOptions.nth(index).click();
      break;
    }
  }
  await host.click("#submit");
  await host.waitForTimeout(500);
  assert.equal(await host.locator("#duel-you").textContent(), "1");
  assert.equal(await host.locator("#duel-them").textContent(), "0");
  assert.equal(await guest.locator("#duel-you").textContent(), "0");
  assert.equal(await guest.locator("#duel-them").textContent(), "1");
  assert.deepEqual(duelErrors, []);
  await duelContext.close();
  pass("two-page 1v1 match starts, syncs questions, and scores the round");

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  await page.locator(".set-row", { hasText: "Stave 1" }).locator(".set-start").click();
  await page.waitForTimeout(250);
  await page.evaluate(() => window.beginGameBreak());
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#game-break").isVisible(), true);
  assert.equal(await page.locator(".ttt-cell").count(), 9);
  assert.equal(await page.locator("#break-board [role=row]").count(), 3);
  assert.equal(await page.locator("#break-board [role=row] [role=gridcell]").count(), 9);
  await checkA11y("game break");
  await page.locator(".ttt-cell").nth(4).click();
  await page.waitForTimeout(450);
  assert.equal(await page.locator(".ttt-cell").nth(4).textContent(), "X");
  assert.ok((await page.locator("#break-board").textContent()).includes("O"));
  await page.click("#skip-break");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#quiz").isVisible(), true);
  await page.click("#back-to-library");
  await page.waitForTimeout(200);
  pass("game break board plays and skip returns to the quiz");

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  const secondsBefore = await page.locator("#countdown-seconds").textContent();
  await page.waitForTimeout(1300);
  assert.notEqual(await page.locator("#countdown-seconds").textContent(), secondsBefore);
  pass("countdown ticks");

  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `horizontal overflow at ${width}: ${overflow}`);
    if (width <= 390) {
      for (const id of ["brand-home", "shop-open", "duel-open", "presence", "settings-open"]) {
        assert.equal(await page.locator(`#${id}`).isVisible(), true, `${id} hidden at 390`);
      }
    }
  }
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  await page.locator('.set-row[data-quiz-id="christmas-carol-vocab"] .set-start').click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator("#flashcards").isVisible(), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), 0);
  await checkA11y("mobile home");
  pass("no horizontal overflow at 320 / 390 / 768 / 1024");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  await page.evaluate(() => window.activateQuiz("christmas-carol-1"));
  await page.waitForTimeout(150);
  await page.evaluate(() => window.start([{ quizId: "christmas-carol-1", itemIndex: 0 }]));
  await page.waitForTimeout(150);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(150);
  await page.evaluate(() => window.showResult());
  await page.waitForTimeout(700);
  assert.ok(Math.abs(await page.evaluate(() => window.scrollY)) < 10, "results should return to the top");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "result-heading");
  pass("results scroll to the top and focus the heading");

  const nameless = await page.evaluate(() => [...document.querySelectorAll("button, a[href], input, select")]
    .filter((el) => el.offsetParent !== null)
    .filter((el) => {
      if (el.getAttribute("aria-label") || el.getAttribute("title")) return false;
      if (el.tagName === "INPUT" || el.tagName === "SELECT") return !(el.labels?.length || el.closest("label"));
      return !(el.textContent || "").trim();
    })
    .map((el) => el.outerHTML.slice(0, 120)));
  assert.deepEqual(nameless, [], `controls without names:\n${nameless.join("\n")}`);
  pass("all visible controls have accessible names");

  const reduced = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion: "reduce" });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(BASE, { waitUntil: "domcontentloaded" });
  await reducedPage.waitForTimeout(400);
  assert.equal(await reducedPage.evaluate(() => document.body.classList.contains("no-motion")), true);
  await reducedPage.evaluate(() => window.launchConfetti(10));
  assert.equal(await reducedPage.locator(".confetti").count(), 0);
  await reduced.close();
  pass("reduced motion removes travel and confetti");

  assert.deepEqual(consoleErrors, []);
  assert.deepEqual(failedResponses, []);
  pass("axe: no WCAG A/AA or best-practice violations in the checked views");
  console.log("\nALL UI CHECKS PASSED");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
