import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of ["cards.js", "quizzes.js", "christmas-carol.js", "grammar.js"]) {
  vm.runInContext(fs.readFileSync(root + file, "utf8"), sandbox, { filename: file });
}

const QUIZZES = vm.runInContext("QUIZZES", sandbox);
const CARDS = vm.runInContext("CARDS", sandbox);
const GRAMMAR_SETS = vm.runInContext("GRAMMAR_SETS", sandbox);
const GRAMMAR = vm.runInContext("window.QuizzyGrammar", sandbox);
const QUIZ_IDS = Object.keys(QUIZZES);

const expectedCounts = {
  "manzanar-1-5": 27,
  "manzanar-6-10": 28,
  "manzanar-11-15": 26,
  "manzanar-16-20": 28,
  "manzanar-21-22": 26,
  "manzanar-all": 135,
  odyssey: 30,
  "odyssey-vocab-blanks": 30,
  "theme-craft": 18,
  "christmas-carol-1": 26,
  "christmas-carol-2": 26,
  "christmas-carol-3": 26,
  "christmas-carol-4": 26,
  "christmas-carol-5": 26,
  "christmas-carol-all": 130,
  "christmas-carol-vocab": 30,
  "christmas-carol-vocab-blanks": 30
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
  assert.equal(QUIZ_IDS.length, 17);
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

test("flashcard decks have unique terms and definitions without fill-in-the-blank items", () => {
  for (const quiz of Object.values(QUIZZES)) {
    if (quiz.type !== "flashcards") continue;
    const terms = new Set();
    for (const card of quiz.cards) {
      assert.ok(card.term.trim().length > 0, `${quiz.id} has a card with no term`);
      assert.ok(card.definition.trim().length > 0, `${quiz.id} has a card with no definition`);
      assert.ok(!terms.has(normalize(card.term)), `${quiz.id} repeats ${card.term}`);
      terms.add(normalize(card.term));
      assert.equal(card.sentence, undefined, `${quiz.id} ${card.term} still includes a fill-in-the-blank sentence`);
    }
  }
});

test("fill-in-the-blank sets hold the sentence items split from vocabulary decks", () => {
  const pairs = [
    { deckId: "odyssey", blankId: "odyssey-vocab-blanks" },
    { deckId: "christmas-carol-vocab", blankId: "christmas-carol-vocab-blanks" }
  ];
  for (const { deckId, blankId } of pairs) {
    const deck = QUIZZES[deckId];
    const blanks = QUIZZES[blankId];
    assert.ok(deck && blanks, `missing ${deckId} or ${blankId}`);
    assert.equal(blanks.type, "notebooklm", `${blankId} should use the question-set structure`);
    assert.equal(blanks.questions.length, deck.cards.length, `${blankId} count should match ${deckId} cards`);
    const terms = new Set(deck.cards.map((card) => normalize(card.term)));
    const answeredTerms = new Set();
    const sentences = new Set();
    for (const question of blanks.questions) {
      assert.equal(question.type, "multiple_choice", `${blankId} should use multiple choice`);
      assert.equal((question.question.match(/_{3,}/g) || []).length, 1, `${blankId} question needs exactly one blank`);
      const sentenceKey = normalize(question.question);
      assert.ok(!sentences.has(sentenceKey), `${blankId} repeats a fill-in-the-blank sentence`);
      sentences.add(sentenceKey);
      const correct = question.answerOptions.filter((option) => option.isCorrect);
      assert.equal(correct.length, 1, `${blankId} question should have one correct option`);
      const answerText = normalize(correct[0].text);
      assert.ok(terms.has(answerText), `${blankId} answer is not from the ${deckId} deck`);
      assert.ok(!answeredTerms.has(answerText), `${blankId} repeats an answer word`);
      answeredTerms.add(answerText);
      for (const option of question.answerOptions) {
        assert.ok(terms.has(normalize(option.text)), `${blankId} option is not from the ${deckId} deck`);
      }
    }
    assert.equal(answeredTerms.size, terms.size, `${blankId} should cover every ${deckId} term`);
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


function normalizeGrammar(text, caseSensitive = false) {
  const value = String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([,.;:!?])(?=[^\s])/g, "$1 ")
    .replace(/\.+$/, "")
    .trim();
  return caseSensitive ? value : value.toLowerCase();
}

test("the grammar sets mix Quill-style writing with multiple-choice checks", () => {
  assert.equal(GRAMMAR_SETS.length, 9);
  const titles = GRAMMAR_SETS.map((set) => set.title);
  for (const expected of ["Active and passive voice", "Fragments", "Capitalization", "Commas"]) {
    assert.ok(titles.includes(expected), `missing grammar set ${expected}`);
  }
  const choiceIds = new Set(["grammar-passive-voice", "grammar-fragments"]);
  const setIds = new Set();
  const itemIds = new Set();
  for (const set of GRAMMAR_SETS) {
    assert.ok(set.id.startsWith("grammar-"), `${set.id} has a bad id`);
    assert.ok(!setIds.has(set.id), `duplicate grammar set ${set.id}`);
    setIds.add(set.id);
    assert.ok(set.title.trim().length > 0, `${set.id} has no title`);
    assert.ok(set.instruction.trim().length > 0, `${set.id} has no instruction`);
    assert.ok(set.rule.trim().length > 0, `${set.id} has no rule`);
    assert.ok(Array.isArray(set.cues), `${set.id} cues are missing`);
    assert.equal(set.items.length, 7, `${set.id} should have 7 items`);
    const isChoice = choiceIds.has(set.id);
    assert.equal(set.format, isChoice ? "choice" : "write", `${set.id} has the wrong format`);
    for (const item of set.items) {
      assert.equal(item.kind, isChoice ? "choice" : "write", `${set.id}/${item.id} has the wrong kind`);
    }

    const prompts = new Set();
    for (const item of set.items) {
      assert.ok(item.id.trim().length > 0, `${set.id} has an item without an id`);
      assert.ok(!itemIds.has(item.id), `duplicate grammar item ${item.id}`);
      itemIds.add(item.id);
      assert.ok(item.hint.trim().length > 20, `${item.id} needs a specific hint`);
      assert.ok(item.relation.trim().length > 0, `${item.id} has no relation`);
      assert.ok(Array.isArray(item.sentences), `${item.id} sentences is missing`);
      for (const sentence of item.sentences) assert.ok(sentence.trim().length > 0, `${item.id} has an empty sentence`);

      if (isChoice) {
        assert.ok(item.prompt.trim().length > 0, `${item.id} has no question prompt`);
        assert.ok(item.sentences.length <= 1, `${item.id} has too many prompt sentences`);
        assert.ok(Array.isArray(item.options) && item.options.length === 4, `${item.id} should have 4 options`);
        const optionTexts = new Set();
        let correct = 0;
        for (const option of item.options) {
          assert.ok(option.text.trim().length > 0, `${item.id} has an empty option`);
          assert.ok(option.rationale.trim().length > 0, `${item.id} has an option without a rationale`);
          assert.equal(typeof option.correct, "boolean");
          assert.ok(!optionTexts.has(normalizeGrammar(option.text)), `${item.id} repeats an option`);
          optionTexts.add(normalizeGrammar(option.text));
          if (option.correct) correct += 1;
        }
        assert.equal(correct, 1, `${item.id} should have exactly one correct option`);
        const promptKey = normalizeGrammar(`${item.prompt} | ${item.sentences.join(" ")} | ${[...optionTexts].sort().join(" | ")}`);
        assert.ok(!prompts.has(promptKey), `${set.id} repeats the item in ${item.id}`);
        prompts.add(promptKey);
        const correctIndex = item.options.findIndex((option) => option.correct);
        assert.equal(GRAMMAR.evaluate(item.id, correctIndex).correct, true, `${item.id} correct option should grade as correct`);
        item.options.forEach((option, index) => {
          if (index !== correctIndex) {
            assert.equal(GRAMMAR.evaluate(item.id, index).correct, false, `${item.id} wrong option ${index} should grade as wrong`);
          }
        });
        continue;
      }

      const singleSentenceSet = ["grammar-capitalization", "grammar-commas"].includes(set.id);
      assert.equal(item.sentences.length, singleSentenceSet ? 1 : 2, `${item.id} has the wrong number of sentences`);
      const promptKey = normalizeGrammar(item.sentences.join(" | "));
      assert.ok(!prompts.has(promptKey), `${set.id} repeats the prompt in ${item.id}`);
      prompts.add(promptKey);
      assert.ok(Array.isArray(item.answers) && item.answers.length >= 2, `${item.id} needs multiple accepted answers`);
      assert.ok(Array.isArray(item.acceptedCues), `${item.id} acceptedCues is missing`);
      if (set.punctuation === "dependent") {
        assert.ok(Number.isInteger(item.dependentIndex), `${item.id} needs dependentIndex`);
      }
      if (set.punctuation === "relative") {
        assert.ok(typeof item.antecedent === "string" && item.antecedent.length > 0, `${item.id} needs an antecedent`);
      }
      const answers = new Set();
      for (const answer of item.answers) {
        assert.ok(answer.trim().length > 0, `${item.id} has an empty answer`);
        const key = normalizeGrammar(answer, Boolean(set.caseSensitive));
        assert.ok(!answers.has(key), `${item.id} has a duplicate answer: ${answer}`);
        answers.add(key);
        if (item.acceptedCues.length) {
          assert.ok(item.acceptedCues.some((cue) => key.toLowerCase().includes(cue)), `${item.id} answer does not use an accepted cue: ${answer}`);
        }
        if (set.punctuation === "relative") {
          assert.ok(!key.includes(","), `${item.id} relative answer should not use commas`);
        }
        const graded = GRAMMAR.evaluate(item.id, answer);
        assert.equal(graded.correct, true, `${item.id} rejects its own accepted answer: ${answer} -> ${graded.feedback}`);
      }
      if (set.punctuation === "capitalization") {
        assert.equal(set.caseSensitive, true);
        for (const word of item.requiredCaps || []) {
          const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
          for (const answer of item.answers) assert.match(answer, re, `${item.id} answer should capitalize ${word}`);
        }
      }
    }
  }
});
