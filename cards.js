const CARDS = [
  { term: "Buoy", definition: "to keep afloat; a floating marker in a body of water" },
  { term: "Contemptible", definition: "deserving contempt" },
  { term: "Contrive", definition: "to form or make in a skillful or ingenious way" },
  { term: "Cuirass", definition: "a piece of armor covering the body from neck to waist" },
  { term: "Dire", definition: "warning of disaster" },
  { term: "Dreary", definition: "causing feelings of cheerlessness" },
  { term: "Eddy", definition: "a current moving in a circle like a whirlpool" },
  { term: "Entrails", definition: "internal parts" },
  { term: "Glower", definition: "to stare angrily" },
  { term: "Gorge", definition: "a narrow passage, ravine, or steep-walled canyon" },
  { term: "Grotto", definition: "an artificial recess or structure made to resemble a natural cave" },
  { term: "Heifer", definition: "a young cow" },
  { term: "Implacable", definition: "not placable: not capable of being appeased, pacified, or mitigated" },
  { term: "Imprudent", definition: "not prudent: lacking discretion, wisdom, or good judgment" },
  { term: "Impudent", definition: "showing contempt for or disregard of others" },
  { term: "Incredulous", definition: "tending to disbelieve" },
  { term: "Jest", definition: "a witty remark" },
  { term: "Keen", definition: "very alert and perceptive" },
  { term: "Laden", definition: "carrying a load or burden" },
  { term: "Libation", definition: "the act of pouring a liquid (as wine) in honor of a god; the liquid poured out" },
  { term: "Lithe", definition: "easily bent; gracefully limber" },
  { term: "Maelstrom", definition: "a whirlpool of great force and violence" },
  { term: "Maudlin", definition: "weakly and excessively sentimental" },
  { term: "Nock", definition: "to fit (an arrow) against the bowstring for shooting" },
  { term: "Petrel", definition: "any of various small long-winged seabirds (as the storm petrel) that fly far from land" },
  { term: "Provision", definition: "a measure taken beforehand, often to obtain materials or supplies needed" },
  { term: "Restitution", definition: "the restoring of something to its rightful owner; make things right" },
  { term: "Scud", definition: "to move or run swiftly especially as if driven forward; wind driven clouds or water" },
  { term: "Shroud", definition: "burial garment" },
  { term: "Taut", definition: "tightly drawn: not slack" },
];

const ODYSSEY_BLANK_SENTENCES = [
  { term: "Buoy", sentence: "A bright _____ floated beside the channel to warn boats about the rocks." },
  { term: "Contemptible", sentence: "Treating the old sailor with such cruelty was a _____ act." },
  { term: "Contrive", sentence: "Using only driftwood and rope, the sailors managed to _____ a raft before nightfall." },
  { term: "Cuirass", sentence: "The bronze _____ protected the warrior's chest and back during the battle." },
  { term: "Dire", sentence: "The lookout gave a _____ warning when he saw the storm clouds gathering." },
  { term: "Dreary", sentence: "The endless gray rain made the camp feel cold and _____." },
  { term: "Eddy", sentence: "The oar slipped into a swirling _____ beside the rocks and nearly pulled him under." },
  { term: "Entrails", sentence: "The sailors examined the animal's _____ for signs of what the gods intended." },
  { term: "Glower", sentence: "The Cyclops continued to _____ at the prisoners from across the cave." },
  { term: "Gorge", sentence: "The travelers followed the narrow _____ between two steep cliffs." },
  { term: "Grotto", sentence: "The islanders built a cool _____ from stone where they could escape the sun." },
  { term: "Heifer", sentence: "The farmer led the restless _____ into the shed before the storm hit." },
  { term: "Implacable", sentence: "Even after the prayers and offerings, the god remained _____ and refused to calm the sea." },
  { term: "Imprudent", sentence: "Sailing through the strait without checking the tide was an _____ decision." },
  { term: "Impudent", sentence: "The _____ servant talked back to the king in front of the entire court." },
  { term: "Incredulous", sentence: "The sailors were _____ when the stranger claimed to have visited the land of the dead." },
  { term: "Jest", sentence: "The bard's clever _____ made even the weary soldiers laugh." },
  { term: "Keen", sentence: "The hunter's _____ eyes spotted the deer moving through the brush." },
  { term: "Laden", sentence: "The mules arrived _____ with sacks of grain from the village." },
  { term: "Libation", sentence: "Before setting sail, the crew poured a _____ of wine onto the shore for the gods." },
  { term: "Lithe", sentence: "The dancer's _____ movements made her look almost weightless." },
  { term: "Maelstrom", sentence: "The ship was pulled toward the roaring _____ and spun in circles." },
  { term: "Maudlin", sentence: "After too much wine, he became _____ and wept over old stories." },
  { term: "Nock", sentence: "The archer paused to _____ an arrow before drawing the bow." },
  { term: "Petrel", sentence: "A small _____ skimmed over the waves far from shore." },
  { term: "Provision", sentence: "As a _____ against storms, the sailors tied down every barrel on deck." },
  { term: "Restitution", sentence: "The thief was ordered to make _____ by returning the stolen gold to its owner." },
  { term: "Scud", sentence: "Low clouds continued to _____ across the dark sky as the wind picked up." },
  { term: "Shroud", sentence: "They wrapped the fallen hero in a white _____ before the funeral." },
  { term: "Taut", sentence: "The sail was _____ as the wind filled it and strained the ropes." },
];

function buildVocabBlankSet({ id, title, cards, blanks }) {
  const wordForm = (term) => {
    const text = String(term || "").trim();
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  };
  const questions = blanks.map((entry, index) => {
    const card = cards.find((item) => item.term.toLowerCase() === String(entry.term).toLowerCase());
    if (!card) return null;
    const distractors = [];
    for (let step = 1; step <= cards.length && distractors.length < 3; step++) {
      const other = cards[(index + step) % cards.length];
      if (!other || other.term.toLowerCase() === card.term.toLowerCase()) continue;
      if (distractors.some((item) => item.term.toLowerCase() === other.term.toLowerCase())) continue;
      distractors.push(other);
    }
    return {
      answerOptions: [
        {
          isCorrect: true,
          rationale: `${card.term} means "${card.definition}."`,
          text: wordForm(card.term)
        },
        ...distractors.map((other) => ({
          isCorrect: false,
          rationale: `${other.term} means "${other.definition}," which does not fit the sentence.`,
          text: wordForm(other.term)
        }))
      ],
      hint: `Look for the word that means "${card.definition}."`,
      question: entry.sentence,
      type: "multiple_choice"
    };
  }).filter(Boolean);
  return { id, title, type: "notebooklm", questions };
}

const ODYSSEY_VOCAB_BLANKS = buildVocabBlankSet({
  id: "odyssey-vocab-blanks",
  title: "Odyssey 509–1333 — Vocabulary Fill in the Blank",
  cards: CARDS,
  blanks: ODYSSEY_BLANK_SENTENCES
});
