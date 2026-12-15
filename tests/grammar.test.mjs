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
const grammar = vm.runInContext("window.QuizzyGrammar", sandbox);

function grade(itemId, response) {
  return grammar.evaluate(itemId, response);
}

function accepts(itemId, response) {
  const outcome = grade(itemId, response);
  assert.equal(outcome.correct, true, `${itemId} should accept: ${response}\nGot: ${outcome.feedback}`);
  assert.match(outcome.feedback, /^Strong sentence\./);
  return outcome;
}

function rejects(itemId, response, pattern) {
  const outcome = grade(itemId, response);
  assert.equal(outcome.correct, false, `${itemId} should reject: ${response}`);
  if (pattern) assert.match(outcome.feedback, pattern, `${itemId} feedback for "${response}"`);
  return outcome;
}

test("joining ideas accepts rewordings and catches punctuation, relation, order, and content mistakes", () => {
  accepts("joining-choice-1", "The library closes at six, so the study group relocated to a late cafe.");
  accepts("joining-choice-1", "The library closes at six, so the study group went to a late café that stays open late.");
  accepts("joining-2", "The final draft was four pages, but the first draft was twelve pages.");
  accepts("joining-3", "You can review the notes tonight, or you can go over them before class tomorrow.");
  accepts("joining-5", "The café opens at nine, and the library opens at eight.");

  rejects("joining-choice-1", "The library closes at six so the study group moved to a late café.", /Put a comma before so/);
  rejects("joining-choice-1", "The library closes at six, so, the study group moved to a late café.", /Don't put a comma after so/);
  rejects("joining-choice-1", "The library closes at six; so the study group moved to a late café.", /not a semicolon/);
  rejects("joining-choice-1", "The library closes at six, but the study group moved to a late café.", /result of the first.*Use so/);
  rejects("joining-choice-1", "The study group moved to a late café, so the library closes at six.", /same order/);
  rejects("joining-choice-1", "The library closes at six. The study group moved to a late café.", /still two sentences/);
  rejects("joining-choice-1", "the library closes at six, so the study group moved to a late café.", /capital letter/);
  rejects("joining-choice-1", "The library closes at six, so the study group moved to a late café", /period/);
  rejects("joining-choice-1", "The libary closes at six, so the study group moved to a late cafe.", /spelling of "library"/);
  rejects("joining-1", "The study room was full, so we moved.", /Keep the idea from sentence 2/);
});

test("conjunctive adverbs accept flexible punctuation and placements", () => {
  accepts("adverb-choice-1", "The road was flooded; therefore, the field trip moved to next week.");
  accepts("adverb-choice-1", "The road was flooded; the field trip, therefore, moved to next week.");
  accepts("adverb-choice-1", "The road was flooded; the field trip was, therefore, moved to next week.");
  accepts("adverb-3", "The library didn't have any copies left; therefore, I read it online.");
  accepts("adverb-1", "The final version is much shorter; however, the first draft was long.");

  rejects("adverb-choice-1", "The road was flooded, therefore, the field trip moved to next week.", /Put a semicolon before therefore/);
  rejects("adverb-choice-1", "The road was flooded; therefore the field trip moved to next week.", /Add a comma after therefore/);
  rejects("adverb-choice-1", "The road was flooded; the field trip therefore moved to next week.", /comma before therefore/);
  rejects("adverb-choice-1", "The road was flooded. Therefore, the field trip moved to next week.", /still two sentences|semicolon/);
  rejects("adverb-choice-1", "The field trip moved to next week; therefore, the road was flooded.", /same order/);
  rejects("adverb-choice-1", "The road was flooded; therefor, the field trip moved to next week.", /spelling of "therefore"/);
  rejects("adverb-choice-1", "The road was flooded; however, the field trip moved to next week.", /result of the first.*Use therefore/);
});

test("complex sentences check clause order, comma rules, and double joining words", () => {
  accepts("complex-choice-1", "Because the room was cold, we kept our coats on.");
  accepts("complex-choice-1", "We kept our coats on because it was cold in the room.");
  accepts("complex-4", "If you finish your exit ticket first, you can leave early.");
  accepts("complex-4", "You can leave early if you finish the exit ticket first.");
  accepts("complex-5", "The event will be outdoors unless it's raining.");

  rejects("complex-choice-1", "We kept our coats on, because the room was cold.", /No comma is needed before because/);
  rejects("complex-choice-1", "Because the room was cold we kept our coats on.", /Add a comma after the opening because clause/);
  rejects("complex-choice-1", "Because, the room was cold, we kept our coats on.", /not right after because/);
  rejects("complex-choice-1", "Because the room was cold, so we kept our coats on.", /not both/);
  rejects("complex-choice-1", "The room was cold because we kept our coats on.", /because clause about the idea from sentence 1/);
  rejects("complex-4", "If you leave early, you finish the exit ticket first.", /if clause about the idea from sentence 2/);
  rejects("complex-choice-1", "Becuase the room was cold, we kept our coats on.", /spelling of "because"/);
  rejects("complex-choice-1", "The room was cold, and we kept our coats on.", /Use because/);
});

test("appositives check comma structure, wording, and leftover words", () => {
  accepts("appositive-choice-1", "My uncle, a botanist, keeps a greenhouse behind his house.");
  accepts("appositive-choice-1", "A botanist, my uncle keeps a greenhouse behind his house.");
  accepts("appositive-choice-1", "My uncle, a botanist, keeps a greenhouse behind his home.");
  accepts("appositive-choice-1", "My uncle, a botanist, keeps a greenhouse in his backyard.");
  accepts("appositive-1", "Ms. Ortiz, my history teacher, was born in Lima.");
  accepts("appositive-1", "My history teacher, Ms. Ortiz, was born in Lima.");

  rejects("appositive-choice-1", "My uncle a botanist keeps a greenhouse behind his house.", /An appositive needs commas/);
  rejects("appositive-choice-1", "My uncle, a botanist keeps a greenhouse behind his house.", /one on each side/);
  rejects("appositive-choice-1", "My uncle, a botanist, keeps, a greenhouse, behind his house.", /Check the commas/);
  rejects("appositive-choice-1", "My uncle, a botanist, he keeps a greenhouse behind his house.", /extra pronoun "he"/);
  rejects("appositive-choice-1", "My uncle, is a botanist, keeps a greenhouse behind his house.", /linking verb "is"/);
  rejects("appositive-choice-1", "My uncle, who is a botanist, keeps a greenhouse behind his house.", /instead of a relative clause/);
  rejects("appositive-choice-1", "My uncle keeps a greenhouse, a botanist, behind his house.", /commas around the appositive/);
});

test("relative clauses check pronoun choice, placement, commas, and repeated subjects", () => {
  accepts("relative-choice-1", "The student who wrote the winning essay is in my history class.");
  accepts("relative-choice-1", "The student that is in my history class wrote the winning essay.");
  accepts("relative-choice-2", "The book which has a green cover is on the top shelf.");
  accepts("relative-5", "The notes which are in the shared folder cover the first two chapters.");

  rejects("relative-choice-1", "The student, who wrote the winning essay is in my history class.", /Leave out the commas/);
  rejects("relative-choice-1", "The student which wrote the winning essay is in my history class.", /Use who or that to join the ideas instead/);
  rejects("relative-choice-2", "The book who is on the top shelf has a green cover.", /Use which or that to join the ideas instead/);
  rejects("relative-choice-1", "The student wrote the winning essay who is in my history class.", /right after "student"/);
  rejects("relative-choice-1", "The student who she wrote the winning essay is in my history class.", /extra pronoun "she"/);
  rejects("relative-choice-1", "The student wrote the winning essay and is in my history class.", /Use who or that/);
});

test("capitalization grading checks rules directly instead of matching one hidden answer", () => {
  accepts("capitalization-1", "“Dogs are not the only creatures that bite,” she said.");
  accepts("capitalization-1", "She said, “Dogs are not the only creatures that bite.”");
  accepts("capitalization-2", "Mark Eriksson, the Vice President of the Confetti Company, threw too many parties.");
  accepts("capitalization-2", "Mark Eriksson, the vice president of the Confetti Company, threw too many parties.");
  accepts("capitalization-4", "I live in the northwestern part of the state, where the fog rolls in each morning without fail.");
  accepts("capitalization-5", "Mx. Barr went to see a San Jose Sharks game, but xe forgot xyr lucky hat. Fortunately, there was a Michaels nearby and xe could go buy more yarn.");
  accepts("capitalization-7", "On Tuesday, Ms. Garcia visited the San Francisco Museum of Modern Art; I read the guide in Spanish.");

  rejects("capitalization-1", "She said, “dogs are not the only creatures that bite.”", /Check the capitalization of "Dogs"/);
  rejects("capitalization-1", "she said, “Dogs are not the only creatures that bite.”", /Start the sentence with a capital letter/);
  rejects("capitalization-1", "She said, “Dogs Are Not The Only Creatures That Bite.”", /Don't capitalize/);
  rejects("capitalization-4", "I live in the Northwestern part of the state, where the fog rolls in every morning without fail.", /Don't capitalize "Northwestern"/);
  rejects("capitalization-5", "Mx. Barr went to go see a San Jose Sharks game, but xe forgot xyr lucky hat. fortunately there was a Michaels nearby and xe could go buy more yarn.", /capital letter/);
  rejects("capitalization-5", "Mx. Barr went to see a San Jose Sharks game, but xe forgot xyr lucky hat. Fortunately, there was a Michaels nearby and xe could go buy more yarn. Xe wasn't going to waste a minute.", /Keep the rest of the wording the same/);
  rejects("capitalization-7", "On tuesday, ms. garcia visited the san francisco museum of modern art, and i read the guide in spanish.", /Capitalize the pronoun I|Check the capitalization of "Tuesday"/);
});

test("comma grading checks each rule and rejects comma splices", () => {
  accepts("comma-1", "I went to the zoo, the fish market, and the bank.");
  accepts("comma-1", "I visited the zoo, the fish market, and the bank.");
  accepts("comma-2", "As I was buying the fish, I had to figure out how much a penguin eats per day.");
  accepts("comma-2", "I had to do math about how much a penguin eats per day as I was buying the fish.");
  accepts("comma-3", "I know raising a penguin is very difficult, so I read lots of books to prepare myself.");
  accepts("comma-4", "My beautiful, brave, new penguin came home in an igloo.");
  accepts("comma-5", "On Wednesday, October 13, 2020, I ate a tasty sandwich for lunch.");
  accepts("comma-6", "“Welcome home,” I said gently to my flightless friend.");
  accepts("comma-7", "Mr. Penguin sits in his igloo; he sings the sweet song of his people.");
  accepts("comma-7", "Mr. Penguin sits in his igloo. He sings the sweet song of his people.");
  accepts("comma-7", "Mr. Penguin sits in his igloo, and he sings the sweet song of his people.");
  accepts("comma-7", "Mr. Penguin sits in his igloo and sings the sweet song of his people.");

  rejects("comma-1", "I went to the zoo the fish market and the bank.", /Separate all three items in the list/);
  rejects("comma-1", "I went to the zoo, the fish market and the bank.", /Add a comma after fish market/);
  rejects("comma-2", "As I was buying the fish I had to do math about how much a penguin eats per day.", /Put a comma after the opening dependent phrase/);
  rejects("comma-3", "I know that raising a penguin is very difficult so I read lots of books to prepare myself.", /Put a comma before so/);
  rejects("comma-3", "I know that raising a penguin is very difficult; so I read lots of books to prepare myself.", /not a semicolon/);
  rejects("comma-4", "My beautiful, brave new penguin came home in an igloo.", /Put commas between them/);
  rejects("comma-4", "My beautiful, brave, new, penguin came home in an igloo.", /Don't put a comma between the last adjective and the noun/);
  rejects("comma-5", "On Wednesday, October 13, 2020 I had a tasty sandwich for lunch.", /Put a comma after the year/);
  rejects("comma-5", "On, Wednesday, October 13, 2020, I had a tasty sandwich for lunch.", /Don't put a comma after On/);
  rejects("comma-6", "“Welcome home”, I said gently to my flightless friend.", /comma inside the quotation marks/);
  rejects("comma-6", "“Welcome home” I said gently to my flightless friend.", /Put a comma inside the quotation marks/);
  rejects("comma-7", "Mr. Penguin sits in his igloo, he sings the sweet song of his people.", /A comma alone cannot join/);
  rejects("comma-7", "Mr. Penguin sits in his igloo he sings the sweet song of his people.", /Separate the two complete ideas/);
});

test("multiple-choice items grade by option content and explain wrong choices", () => {
  const passive = grammar.sets.find((set) => set.id === "grammar-passive-voice");
  const first = passive.items[0];
  const correctIndex = first.options.findIndex((option) => option.correct);
  const wrongIndex = first.options.findIndex((option) => !option.correct);
  const good = grammar.evaluate(first.id, correctIndex);
  assert.equal(good.correct, true);
  assert.match(good.feedback, /^Strong choice\./);
  assert.match(good.feedback, new RegExp(first.options[correctIndex].rationale.slice(0, 20)));
  assert.equal(grammar.evaluate(first.id, first.options[correctIndex].text).correct, true);
  const bad = grammar.evaluate(first.id, wrongIndex);
  assert.equal(bad.correct, false);
  assert.match(bad.feedback, /^Not quite\./);
  assert.match(bad.feedback, new RegExp(first.options[wrongIndex].rationale.slice(0, 20)));
  assert.equal(grammar.evaluate(first.id, 99).correct, false);
});
