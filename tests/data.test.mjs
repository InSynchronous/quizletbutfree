import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of ["cards.js", "quizzes.js", "christmas-carol.js"]) {
  vm.runInContext(fs.readFileSync(root + file, "utf8"), sandbox, { filename: file });
}

const QUIZZES = vm.runInContext("QUIZZES", sandbox);
const CARDS = vm.runInContext("CARDS", sandbox);
const QUIZ_IDS = Object.keys(QUIZZES);

const expectedCounts = {
  "manzanar-1-5": 27,
  "manzanar-6-10": 28,
  "manzanar-11-15": 26,
  "manzanar-16-20": 28,
  "manzanar-21-22": 26,
  "manzanar-all": 135,
  odyssey: 30,
  "christmas-carol-1": 26,
  "christmas-carol-2": 26,
  "christmas-carol-3": 26,
  "christmas-carol-4": 26,
  "christmas-carol-5": 26,
  "christmas-carol-all": 130,
  "christmas-carol-vocab": 30
};

function countItems(id, seen = new Set()) {
  const quiz = QUIZZES[id];
  assert.ok(quiz, `missing quiz ${id}`);
  assert.ok(!seen.has(id), `compose cycle at ${id}`);
  if (Array.isArray(quiz.composeFrom)) {
    const next = new Set(seen).add(id);
    return quiz.composeFrom.reduce((sum, child) => sum + countItems(child, next), 0);
  }
  return quiz.type === "flashcards" ? (quiz.cards || []).length : (quiz.questions || []).length;
}

function normalize(text) {
  return String(text).toLowerCase().replace(/\s+/g, " ").replace(/[“”‘’]/g, "'").trim();
}

test("quiz manifest has the expected sets and counts", () => {
  assert.equal(QUIZ_IDS.length, 14);
  for (const [id, count] of Object.entries(expectedCounts)) {
    assert.ok(QUIZZES[id], `missing ${id}`);
    assert.equal(countItems(id), count, `${id} has ${countItems(id)} items`);
  }
});

test("every set has a stable id, title, and known type", () => {
  for (const [id, quiz] of Object.entries(QUIZZES)) {
    assert.equal(quiz.id, id);
    assert.ok(quiz.title.trim().length > 0, `${id} has no title`);
    assert.ok(["notebooklm", "flashcards"].includes(quiz.type), `${id} has type ${quiz.type}`);
    if (quiz.type === "flashcards") assert.ok(Array.isArray(quiz.cards));
    else assert.ok(Array.isArray(quiz.questions));
  }
});

test("question sets are complete and gradeable", () => {
  for (const quiz of Object.values(QUIZZES)) {
    if (quiz.type === "flashcards") continue;
    const seen = new Set();
    for (const question of quiz.questions) {
      assert.ok(question.question.trim().length > 0, `${quiz.id} has an empty question`);
      assert.ok(["multiple_choice", "multiple_select"].includes(question.type), `${quiz.id} bad type`);
      assert.equal(question.answerOptions.length, 4, `${quiz.id} question does not have 4 options`);
      assert.ok(question.hint.trim().length > 0, `${quiz.id} question has no hint`);

      const texts = new Set();
      for (const option of question.answerOptions) {
        assert.ok(option.text.trim().length > 0, `${quiz.id} has an empty option`);
        assert.ok(option.rationale.trim().length > 0, `${quiz.id} has an empty rationale`);
        assert.equal(typeof option.isCorrect, "boolean");
        assert.ok(!texts.has(option.text), `${quiz.id} has duplicate option text`);
        texts.add(option.text);
      }

      const correct = question.answerOptions.filter((option) => option.isCorrect).length;
      if (question.type === "multiple_choice") {
        assert.equal(correct, 1, `${quiz.id} multiple_choice has ${correct} correct answers`);
      } else {
        assert.ok(correct >= 1, `${quiz.id} multiple_select has no correct answers`);
      }

      const key = normalize(question.question);
      assert.ok(!seen.has(key), `${quiz.id} repeats a question`);
      seen.add(key);
    }
  }
});

test("flashcard decks have unique terms and definitions", () => {
  for (const quiz of Object.values(QUIZZES)) {
    if (quiz.type !== "flashcards") continue;
    const terms = new Set();
    for (const card of quiz.cards) {
      assert.ok(card.term.trim().length > 0, `${quiz.id} has a card with no term`);
      assert.ok(card.definition.trim().length > 0, `${quiz.id} has a card with no definition`);
      assert.ok(!terms.has(normalize(card.term)), `${quiz.id} repeats ${card.term}`);
      terms.add(normalize(card.term));
    }
  }
});

test("composed sets resolve and match their parts", () => {
  for (const [id, quiz] of Object.entries(QUIZZES)) {
    if (!quiz.composeFrom) continue;
    assert.ok(quiz.composeFrom.length > 1, `${id} composes from fewer than two sets`);
    for (const child of quiz.composeFrom) assert.ok(QUIZZES[child], `${id} points at missing ${child}`);
    assert.equal(countItems(id), countItems(quiz.composeFrom[0]) + quiz.composeFrom.slice(1).reduce((sum, child) => sum + countItems(child), 0));
  }
});

test("the Manzanar bundle matches its five chapter sets", () => {
  const chapters = ["manzanar-1-5", "manzanar-6-10", "manzanar-11-15", "manzanar-16-20", "manzanar-21-22"];
  const source = chapters.flatMap((id) => QUIZZES[id].questions);
  assert.equal(QUIZZES["manzanar-all"].questions.length, source.length);
  const bundleKeys = new Set(QUIZZES["manzanar-all"].questions.map((q) => normalize(q.question)));
  for (const question of source) {
    assert.ok(bundleKeys.has(normalize(question.question)), `bundle is missing: ${question.question.slice(0, 60)}`);
  }
});

test("the Odyssey deck uses the shared vocabulary cards", () => {
  assert.equal(QUIZZES.odyssey.cards.length, CARDS.length);
  assert.deepEqual(
    QUIZZES.odyssey.cards.map((card) => card.term),
    CARDS.map((card) => card.term)
  );
});
