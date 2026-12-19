/*
  Grammar practice for quizzy.
  Typed sentence-combining and editing prompts use a rule-based grammar
  checker that accepts paraphrases and gives targeted feedback. Active and
  passive voice and fragments are multiple-choice. The prompts below are
  written for this app; the classroom sets draw on MX Barr's 2 English IA
  class slides and Pear Deck. Raw classroom and Quill exports stay local and
  ignored.
*/

const GRAMMAR_STORAGE_KEY = "quizzy-grammar-v1";

const GRAMMAR_SETS = [
  {
    "id": "grammar-joining-ideas",
    "title": "Joining ideas",
    "skill": "Compound sentences",
    "description": "Combine two short sentences into one compound sentence.",
    "instruction": "Combine the sentences into one sentence. Use a comma and the joining word that fits the relationship.",
    "cues": [
      "and",
      "but",
      "so",
      "or"
    ],
    "punctuation": "compound",
    "rule": "Put a comma before and, but, so, or when it joins two complete ideas.",
    "items": [
      {
        "id": "joining-choice-1",
        "kind": "write",
        "sentences": [
          "The library closes at six.",
          "The study group moved to a late café."
        ],
        "acceptedCues": [
          "so"
        ],
        "relation": "result",
        "answers": [
          "The library closes at six, so the study group moved to a late café.",
          "The library closes at six, so the study group went to a late café.",
          "The library closes at six, so the group moved to a late café.",
          "The library closes at six, so the study group moved to a café that stays open late."
        ],
        "hint": "The library closing caused the group to move. Join the two ideas with a comma and so."
      },
      {
        "id": "joining-choice-2",
        "kind": "write",
        "sentences": [
          "The wind picked up.",
          "The team moved practice indoors."
        ],
        "acceptedCues": [
          "so"
        ],
        "relation": "result",
        "answers": [
          "The wind picked up, so the team moved practice indoors.",
          "The wind picked up, so the team moved practice inside.",
          "The wind picked up, so the team held practice indoors."
        ],
        "hint": "The wind caused the move indoors. Join the two ideas with a comma and so."
      },
      {
        "id": "joining-1",
        "kind": "write",
        "sentences": [
          "The study room was full.",
          "We moved to the quiet corner by the window."
        ],
        "acceptedCues": [
          "so"
        ],
        "relation": "result",
        "answers": [
          "The study room was full, so we moved to the quiet corner by the window.",
          "The study room was full, so we moved to the quiet corner near the window.",
          "The study room was full, so we moved to a quiet corner by the window.",
          "The study room was full, so we moved to the quiet corner next to the window."
        ],
        "hint": "The second sentence is the result of the first. Put a comma before so."
      },
      {
        "id": "joining-2",
        "kind": "write",
        "sentences": [
          "The first draft was twelve pages.",
          "The final draft was four pages."
        ],
        "acceptedCues": [
          "but"
        ],
        "relation": "contrast",
        "answers": [
          "The first draft was twelve pages, but the final draft was four pages.",
          "The first draft was twelve pages, but the final draft was only four pages.",
          "The first draft was twelve pages, but the final one was four pages.",
          "The final draft was four pages, but the first draft was twelve pages."
        ],
        "hint": "The two drafts are being contrasted. Put a comma before but."
      },
      {
        "id": "joining-3",
        "kind": "write",
        "sentences": [
          "You can review the notes tonight.",
          "You can review them before class tomorrow."
        ],
        "acceptedCues": [
          "or"
        ],
        "relation": "choice",
        "answers": [
          "You can review the notes tonight, or you can review them before class tomorrow.",
          "You can review the notes tonight, or you can review them tomorrow before class.",
          "You can review the notes tonight, or review them before class tomorrow.",
          "You can review the notes tonight, or you can go over them before class tomorrow."
        ],
        "hint": "The sentences offer two alternatives. Put a comma before or."
      },
      {
        "id": "joining-4",
        "kind": "write",
        "sentences": [
          "The bus arrived early.",
          "We had time to grab coffee."
        ],
        "acceptedCues": [
          "so"
        ],
        "relation": "result",
        "answers": [
          "The bus arrived early, so we had time to grab coffee.",
          "The bus arrived early, so we had time to grab a coffee.",
          "The bus arrived early, so there was time to grab coffee.",
          "The bus arrived early, so we were able to grab coffee."
        ],
        "hint": "The early bus created the extra time. Put a comma before so."
      },
      {
        "id": "joining-5",
        "kind": "write",
        "sentences": [
          "The library opens at eight.",
          "The café opens at nine."
        ],
        "acceptedCues": [
          "and"
        ],
        "relation": "addition",
        "answers": [
          "The library opens at eight, and the café opens at nine.",
          "The library opens at eight, and the café opens at nine o'clock.",
          "The café opens at nine, and the library opens at eight."
        ],
        "hint": "The second sentence adds another fact. Put a comma before and."
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-conjunctive-adverbs",
    "title": "Conjunctive adverbs",
    "skill": "Semicolons and transitions",
    "description": "Join two independent clauses with a transition and the right punctuation.",
    "instruction": "Combine the sentences into one sentence. Use a semicolon before the joining word and a comma after it.",
    "cues": [
      "however",
      "therefore",
      "for example"
    ],
    "punctuation": "semicolon",
    "rule": "Use a semicolon before the transition and a comma after it.",
    "items": [
      {
        "id": "adverb-choice-1",
        "kind": "write",
        "sentences": [
          "The road was flooded.",
          "The field trip moved to next week."
        ],
        "acceptedCues": [
          "therefore"
        ],
        "relation": "result",
        "answers": [
          "The road was flooded; therefore, the field trip moved to next week.",
          "The road was flooded; therefore, the field trip was moved to next week.",
          "The road was flooded; the field trip, therefore, moved to next week.",
          "The road was flooded; the field trip was, therefore, moved to next week."
        ],
        "hint": "The flood caused the date change. Put a semicolon before therefore and a comma after it."
      },
      {
        "id": "adverb-choice-2",
        "kind": "write",
        "sentences": [
          "The café was nearly empty.",
          "The counter still felt busy."
        ],
        "acceptedCues": [
          "however"
        ],
        "relation": "contrast",
        "answers": [
          "The café was nearly empty; however, the counter still felt busy.",
          "The café was nearly empty; the counter, however, still felt busy.",
          "The café was nearly empty; however, the counter felt busy anyway."
        ],
        "hint": "The busy counter contrasts with the empty café. Put a semicolon before however and a comma after it."
      },
      {
        "id": "adverb-1",
        "kind": "write",
        "sentences": [
          "The first draft was long.",
          "The final version is much shorter."
        ],
        "acceptedCues": [
          "however"
        ],
        "relation": "contrast",
        "answers": [
          "The first draft was long; however, the final version is much shorter.",
          "The first draft was long; however, the final version was much shorter.",
          "The first draft was long; the final version, however, is much shorter."
        ],
        "hint": "The second idea contrasts with the first. Use however, with a semicolon before it and a comma after it."
      },
      {
        "id": "adverb-2",
        "kind": "write",
        "sentences": [
          "The gym floor was wet.",
          "Volleyball practice moved to the courtyard."
        ],
        "acceptedCues": [
          "therefore"
        ],
        "relation": "result",
        "answers": [
          "The gym floor was wet; therefore, volleyball practice moved to the courtyard.",
          "The gym floor was wet; therefore, volleyball practice was moved to the courtyard.",
          "The gym floor was wet; volleyball practice, therefore, moved to the courtyard."
        ],
        "hint": "The wet floor caused the move. Use therefore."
      },
      {
        "id": "adverb-3",
        "kind": "write",
        "sentences": [
          "The library had no copies left.",
          "I read the chapter online."
        ],
        "acceptedCues": [
          "therefore"
        ],
        "relation": "result",
        "answers": [
          "The library had no copies left; therefore, I read the chapter online.",
          "The library didn't have any copies left; therefore, I read the chapter online.",
          "The library had no copies left; therefore, I read it online."
        ],
        "hint": "The missing copies led to the online reading. Use therefore."
      },
      {
        "id": "adverb-4",
        "kind": "write",
        "sentences": [
          "The playlist had only slow songs.",
          "The dance floor stayed packed."
        ],
        "acceptedCues": [
          "however"
        ],
        "relation": "contrast",
        "answers": [
          "The playlist had only slow songs; however, the dance floor stayed packed.",
          "The playlist had only slow songs; the dance floor, however, stayed packed.",
          "The playlist had only slow songs; however, the dance floor was still packed."
        ],
        "hint": "The full dance floor contrasts with the slow playlist. Use however."
      },
      {
        "id": "adverb-5",
        "kind": "write",
        "sentences": [
          "Some review habits are easy to start.",
          "Making flashcards is one of them."
        ],
        "acceptedCues": [
          "for example"
        ],
        "relation": "example",
        "answers": [
          "Some review habits are easy to start; for example, making flashcards is one of them.",
          "Some review habits are easy to start; for example, making flashcards is one.",
          "Some review habits are easy to start; making flashcards, for example, is one of them.",
          "Some review habits are easy to start; for example, making flashcards is an easy one."
        ],
        "hint": "The second sentence gives an example. Use for example, with a semicolon before it and a comma after it."
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-complex-sentences",
    "title": "Complex sentences",
    "skill": "Dependent clauses",
    "description": "Show how one idea depends on another with a subordinating conjunction.",
    "instruction": "Combine the sentences into one sentence. Use the joining word that fits. If the dependent clause comes first, add a comma.",
    "cues": [
      "because",
      "although",
      "when",
      "if",
      "unless"
    ],
    "punctuation": "dependent",
    "rule": "Put a comma after an opening dependent clause. No comma is needed when the dependent clause comes second.",
    "items": [
      {
        "id": "complex-choice-1",
        "kind": "write",
        "sentences": [
          "The room was cold.",
          "We kept our coats on."
        ],
        "acceptedCues": [
          "because"
        ],
        "relation": "reason",
        "answers": [
          "Because the room was cold, we kept our coats on.",
          "We kept our coats on because the room was cold.",
          "Because it was cold in the room, we kept our coats on.",
          "We kept our coats on because it was cold in the room."
        ],
        "hint": "The room being cold caused the coats to stay on. Use because; add a comma if the because clause comes first.",
        "dependentIndex": 0
      },
      {
        "id": "complex-choice-2",
        "kind": "write",
        "sentences": [
          "She had read the play twice.",
          "She still found the ending confusing."
        ],
        "acceptedCues": [
          "although"
        ],
        "relation": "contrast",
        "answers": [
          "Although she had read the play twice, she still found the ending confusing.",
          "She still found the ending confusing although she had read the play twice.",
          "Although she'd read the play twice, she still found the ending confusing.",
          "She still found the ending confusing although she'd read the play twice."
        ],
        "hint": "Reading the play twice contrasts with still finding the ending confusing. Use although; add a comma if the although clause comes first.",
        "dependentIndex": 0
      },
      {
        "id": "complex-1",
        "kind": "write",
        "sentences": [
          "The auditorium lights dimmed.",
          "The audience stopped talking."
        ],
        "acceptedCues": [
          "when"
        ],
        "relation": "time",
        "answers": [
          "When the auditorium lights dimmed, the audience stopped talking.",
          "The audience stopped talking when the auditorium lights dimmed.",
          "When the lights in the auditorium dimmed, the audience stopped talking.",
          "The audience stopped talking when the lights in the auditorium dimmed."
        ],
        "hint": "The second sentence tells when the audience went quiet. Use when; add a comma if the when clause comes first.",
        "dependentIndex": 0
      },
      {
        "id": "complex-2",
        "kind": "write",
        "sentences": [
          "The team practiced every afternoon.",
          "They still lost the first match."
        ],
        "acceptedCues": [
          "although"
        ],
        "relation": "contrast",
        "answers": [
          "Although the team practiced every afternoon, they still lost the first match.",
          "The team still lost the first match although they practiced every afternoon.",
          "Although the team practiced every afternoon, they still lost their first match.",
          "The team still lost their first match although they practiced every afternoon.",
          "The team still lost the first match although they'd practiced every afternoon."
        ],
        "hint": "The loss contrasts with all that practice. Use although; add a comma if the although clause comes first.",
        "dependentIndex": 0
      },
      {
        "id": "complex-3",
        "kind": "write",
        "sentences": [
          "The teacher asked for a volunteer.",
          "The class went quiet."
        ],
        "acceptedCues": [
          "when"
        ],
        "relation": "time",
        "answers": [
          "When the teacher asked for a volunteer, the class went quiet.",
          "The class went quiet when the teacher asked for a volunteer.",
          "When the teacher asked for a volunteer, the class went silent.",
          "The class went silent when the teacher asked for a volunteer."
        ],
        "hint": "The second sentence tells when it happened. Use when; add a comma if the when clause comes first.",
        "dependentIndex": 0
      },
      {
        "id": "complex-4",
        "kind": "write",
        "sentences": [
          "You can leave early.",
          "You finish the exit ticket first."
        ],
        "acceptedCues": [
          "if"
        ],
        "relation": "condition",
        "answers": [
          "You can leave early if you finish the exit ticket first.",
          "If you finish the exit ticket first, you can leave early.",
          "You may leave early if you finish the exit ticket first.",
          "If you finish the exit ticket first, you may leave early."
        ],
        "hint": "The second sentence sets a condition. Use if; add a comma if the if clause comes first.",
        "dependentIndex": 1
      },
      {
        "id": "complex-5",
        "kind": "write",
        "sentences": [
          "The event will be outdoors.",
          "It rains."
        ],
        "acceptedCues": [
          "unless"
        ],
        "relation": "exception",
        "answers": [
          "The event will be outdoors unless it rains.",
          "Unless it rains, the event will be outdoors.",
          "The event will be outdoors unless it's raining.",
          "Unless it's raining, the event will be outdoors."
        ],
        "hint": "The rain is the exception. Use unless; add a comma if the unless clause comes first.",
        "dependentIndex": 1
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-appositives",
    "title": "Appositives",
    "skill": "Noun phrases",
    "description": "Rename a noun with a phrase that adds detail.",
    "instruction": "Combine the sentences by turning the description into an appositive. Put commas around the appositive.",
    "cues": [],
    "punctuation": "appositive",
    "rule": "An appositive sits beside the noun it renames and takes commas on both sides.",
    "items": [
      {
        "id": "appositive-choice-1",
        "kind": "write",
        "sentences": [
          "My uncle is a botanist.",
          "He keeps a greenhouse behind his house."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "My uncle, a botanist, keeps a greenhouse behind his house.",
          "My uncle, a botanist, keeps a greenhouse behind his home.",
          "A botanist, my uncle keeps a greenhouse behind his house.",
          "My uncle, a botanist, keeps a greenhouse in his backyard."
        ],
        "hint": "The phrase a botanist renames your uncle. Put commas around a botanist."
      },
      {
        "id": "appositive-choice-2",
        "kind": "write",
        "sentences": [
          "The Golden Gate Bridge is a San Francisco landmark.",
          "It opened in 1937."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "The Golden Gate Bridge, a San Francisco landmark, opened in 1937.",
          "A San Francisco landmark, the Golden Gate Bridge opened in 1937.",
          "The Golden Gate Bridge, a landmark in San Francisco, opened in 1937."
        ],
        "hint": "The description a San Francisco landmark renames the bridge. Put commas around it."
      },
      {
        "id": "appositive-1",
        "kind": "write",
        "sentences": [
          "My history teacher is Ms. Ortiz.",
          "She was born in Lima."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "My history teacher, Ms. Ortiz, was born in Lima.",
          "Ms. Ortiz, my history teacher, was born in Lima."
        ],
        "hint": "The name renames your history teacher. Put commas around Ms. Ortiz."
      },
      {
        "id": "appositive-2",
        "kind": "write",
        "sentences": [
          "The novel is called The Odyssey.",
          "It has been translated into many languages."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "The novel, The Odyssey, has been translated into many languages.",
          "The Odyssey, the novel, has been translated into many languages.",
          "The novel, The Odyssey, has been translated into many different languages."
        ],
        "hint": "The title renames the novel. Put commas around The Odyssey."
      },
      {
        "id": "appositive-3",
        "kind": "write",
        "sentences": [
          "My neighbor is a carpenter.",
          "He built the porch swing."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "My neighbor, a carpenter, built the porch swing.",
          "A carpenter, my neighbor built the porch swing.",
          "My neighbor, a carpenter, built our porch swing."
        ],
        "hint": "The description renames your neighbor. Put commas around a carpenter."
      },
      {
        "id": "appositive-4",
        "kind": "write",
        "sentences": [
          "The science lab is a large room.",
          "It was renovated last year."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "The science lab, a large room, was renovated last year.",
          "A large room, the science lab was renovated last year.",
          "The science lab, a large room, got renovated last year."
        ],
        "hint": "The description renames the science lab. Put commas around a large room."
      },
      {
        "id": "appositive-5",
        "kind": "write",
        "sentences": [
          "The mural is a bright blue whale.",
          "It covers the side of the library."
        ],
        "acceptedCues": [],
        "relation": "rename",
        "answers": [
          "The mural, a bright blue whale, covers the side of the library.",
          "A bright blue whale, the mural covers the side of the library.",
          "The mural, a bright blue whale, covers the whole side of the library."
        ],
        "hint": "The description renames the mural. Put commas around a bright blue whale."
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-relative-clauses",
    "title": "Relative clauses",
    "skill": "Who, which, and that",
    "description": "Attach a clause that tells you which person or thing.",
    "instruction": "Combine the sentences with a relative clause. Put the clause right after the noun it describes.",
    "cues": [
      "who",
      "which",
      "that"
    ],
    "punctuation": "relative",
    "rule": "Place the relative clause right after the noun. Use who for people; which or that for things.",
    "items": [
      {
        "id": "relative-choice-1",
        "kind": "write",
        "sentences": [
          "The student wrote the winning essay.",
          "She is in my history class."
        ],
        "acceptedCues": [
          "who",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The student who wrote the winning essay is in my history class.",
          "The student that wrote the winning essay is in my history class.",
          "The student who is in my history class wrote the winning essay.",
          "The student that is in my history class wrote the winning essay."
        ],
        "hint": "Use who for a person. Put the clause right after student, with no commas.",
        "antecedent": "student"
      },
      {
        "id": "relative-choice-2",
        "kind": "write",
        "sentences": [
          "The book has a green cover.",
          "It is on the top shelf."
        ],
        "acceptedCues": [
          "which",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The book that has a green cover is on the top shelf.",
          "The book which has a green cover is on the top shelf.",
          "The book that is on the top shelf has a green cover.",
          "The book which is on the top shelf has a green cover."
        ],
        "hint": "Use which or that for a thing. The clause goes right after book, with no commas.",
        "antecedent": "book"
      },
      {
        "id": "relative-1",
        "kind": "write",
        "sentences": [
          "The chef opened a bakery on Main Street.",
          "She used to work at the café."
        ],
        "acceptedCues": [
          "who",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The chef who opened a bakery on Main Street used to work at the café.",
          "The chef that opened a bakery on Main Street used to work at the café.",
          "The chef who used to work at the café opened a bakery on Main Street.",
          "The chef that used to work at the café opened a bakery on Main Street."
        ],
        "hint": "The clause describes the chef. Use who or that right after chef.",
        "antecedent": "chef"
      },
      {
        "id": "relative-2",
        "kind": "write",
        "sentences": [
          "The bike has a bent rear wheel.",
          "It is parked outside the gym."
        ],
        "acceptedCues": [
          "which",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The bike that has a bent rear wheel is parked outside the gym.",
          "The bike which has a bent rear wheel is parked outside the gym.",
          "The bike that is parked outside the gym has a bent rear wheel.",
          "The bike which is parked outside the gym has a bent rear wheel."
        ],
        "hint": "The clause describes the bike. Use which or that right after bike.",
        "antecedent": "bike"
      },
      {
        "id": "relative-3",
        "kind": "write",
        "sentences": [
          "The café stays open until midnight.",
          "It is near the station."
        ],
        "acceptedCues": [
          "which",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The café that stays open until midnight is near the station.",
          "The café which stays open until midnight is near the station.",
          "The café that is near the station stays open until midnight.",
          "The café which is near the station stays open until midnight."
        ],
        "hint": "The clause describes the café. Use which or that right after café.",
        "antecedent": "café"
      },
      {
        "id": "relative-4",
        "kind": "write",
        "sentences": [
          "The teacher gave us extra time.",
          "She teaches the morning section."
        ],
        "acceptedCues": [
          "who",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The teacher who teaches the morning section gave us extra time.",
          "The teacher that teaches the morning section gave us extra time.",
          "The teacher who gave us extra time teaches the morning section.",
          "The teacher that gave us extra time teaches the morning section."
        ],
        "hint": "The clause describes the teacher. Use who or that right after teacher.",
        "antecedent": "teacher"
      },
      {
        "id": "relative-5",
        "kind": "write",
        "sentences": [
          "The notes cover the first two chapters.",
          "They are in the shared folder."
        ],
        "acceptedCues": [
          "which",
          "that"
        ],
        "relation": "describe",
        "answers": [
          "The notes that cover the first two chapters are in the shared folder.",
          "The notes which cover the first two chapters are in the shared folder.",
          "The notes that are in the shared folder cover the first two chapters.",
          "The notes which are in the shared folder cover the first two chapters."
        ],
        "hint": "The clause describes the notes. Use which or that right after notes.",
        "antecedent": "notes"
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-passive-voice",
    "title": "Active and passive voice",
    "skill": "Active vs passive",
    "description": "Tell active voice from passive voice and pick the clearest active rewrite.",
    "instruction": "Choose the answer that fits the question.",
    "cues": [],
    "punctuation": "passive",
    "rule": "Active voice puts the doer first: someone does something. Passive voice uses a form of be plus a past participle.",
    "items": [
      {
        "id": "passive-1",
        "kind": "choice",
        "prompt": "Which sentence is written in passive voice?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "Billy dumped Sarah because she was a real witch.",
            "correct": false,
            "rationale": "Billy is the subject and does the dumping, so this sentence is active voice."
          },
          {
            "text": "Sarah was dumped by Billy because she was a real witch.",
            "correct": true,
            "rationale": "Was dumped is a form of be plus a past participle, and Sarah receives the action. That makes it passive."
          },
          {
            "text": "Billy and Sarah argued after the dance.",
            "correct": false,
            "rationale": "Argued is a simple active verb, with no form of be plus a past participle."
          },
          {
            "text": "Sarah's friends heard the whole story.",
            "correct": false,
            "rationale": "Sarah's friends do the hearing, so the sentence is active voice."
          }
        ],
        "hint": "Passive voice uses a form of be plus a past participle, such as was dumped or were roped."
      },
      {
        "id": "passive-2",
        "kind": "choice",
        "prompt": "Which sentence is written in passive voice?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "I will post grades by the time school is over.",
            "correct": false,
            "rationale": "I does the posting, so the sentence is active voice."
          },
          {
            "text": "By the time school is over, grades will have been posted for everyone.",
            "correct": true,
            "rationale": "Will have been posted is a form of be plus a past participle, and grades receive the action."
          },
          {
            "text": "By the time school is over, I will post the grades.",
            "correct": false,
            "rationale": "I is the doer and will post is an active verb."
          },
          {
            "text": "School ends and grades go online.",
            "correct": false,
            "rationale": "Both verbs are active; there is no form of be plus a past participle."
          }
        ],
        "hint": "Look for a form of be (is, was, were, been, being) followed by a past participle."
      },
      {
        "id": "passive-3",
        "kind": "choice",
        "prompt": "Which sentence is written in passive voice?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "At the rodeo, cowboys roped cattle in a variety of flashy moves.",
            "correct": false,
            "rationale": "Cowboys do the roping, so the sentence is active."
          },
          {
            "text": "There will be a dance after the rodeo.",
            "correct": false,
            "rationale": "There will be introduces a dance. It is not be plus a past participle receiving an action."
          },
          {
            "text": "At the rodeo, cattle were roped in a variety of flashy moves.",
            "correct": true,
            "rationale": "Were roped is a form of be plus a past participle, and cattle receive the action."
          },
          {
            "text": "The crowd cheered loudly during the rodeo.",
            "correct": false,
            "rationale": "The crowd does the cheering, so the sentence is active."
          }
        ],
        "hint": "There will be a dance is not passive. Look for be plus a past participle like were roped."
      },
      {
        "id": "passive-4",
        "kind": "choice",
        "prompt": "Which sentence is written in active voice?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "The little children saw their candy was taken from them.",
            "correct": false,
            "rationale": "The main verb saw is active, but the embedded clause their candy was taken is passive."
          },
          {
            "text": "The candy was taken from the children.",
            "correct": false,
            "rationale": "Was taken is passive voice: the candy receives the action and no one is named as the doer."
          },
          {
            "text": "The children will be dressing as safari animals for Halloween.",
            "correct": true,
            "rationale": "Will be dressing is future progressive, not passive. The children do the dressing, so the sentence is active."
          },
          {
            "text": "Safari animals will be seen at Halloween.",
            "correct": false,
            "rationale": "Will be seen is passive voice; the animals receive the seeing."
          }
        ],
        "hint": "A form of be followed by an -ing verb is often progressive, not passive. Passive needs a past participle."
      },
      {
        "id": "passive-5",
        "kind": "choice",
        "prompt": "Which sentence rewrites the passive sentence in active voice?",
        "sentences": [
          "The ball was kicked to Felix."
        ],
        "relation": "rewrite",
        "options": [
          {
            "text": "The ball was kicked to Felix by Megan.",
            "correct": false,
            "rationale": "That only adds the doer to a passive sentence. It still uses was kicked."
          },
          {
            "text": "Felix kicked the ball to Megan.",
            "correct": false,
            "rationale": "This is active, but it switches who kicked the ball and who received it."
          },
          {
            "text": "The ball kicked Megan to Felix.",
            "correct": false,
            "rationale": "The ball cannot do the kicking, and the meaning is scrambled."
          },
          {
            "text": "Megan kicked the ball to Felix.",
            "correct": true,
            "rationale": "Megan does the action and comes first, and kicked is an active verb."
          }
        ],
        "hint": "Put the person doing the action first: Megan kicked the ball to Felix."
      },
      {
        "id": "passive-6",
        "kind": "choice",
        "prompt": "Which sentence rewrites the passive sentence in active voice?",
        "sentences": [
          "The Halloween candy was stolen from the porch by rude children."
        ],
        "relation": "rewrite",
        "options": [
          {
            "text": "The Halloween candy was taken from the porch by rude children.",
            "correct": false,
            "rationale": "Was taken is still passive voice, even though one word changed."
          },
          {
            "text": "Rude children stole the Halloween candy from the porch.",
            "correct": true,
            "rationale": "Rude children do the stealing and come first, followed by the active verb stole."
          },
          {
            "text": "Rude children were stealing on the porch.",
            "correct": false,
            "rationale": "This is active, but it drops the candy and the key detail about what was stolen."
          },
          {
            "text": "The porch had its Halloween candy stolen.",
            "correct": false,
            "rationale": "This hides the doer and still uses passive phrasing with stolen."
          }
        ],
        "hint": "Start with the people who did it, rude children, and change was stolen to stole."
      },
      {
        "id": "passive-7",
        "kind": "choice",
        "prompt": "Which sentence rewrites the passive sentence in active voice?",
        "sentences": [
          "Kat’s car was robbed in the parking lot."
        ],
        "relation": "rewrite",
        "options": [
          {
            "text": "Kat's car was robbed in the parking lot by someone.",
            "correct": false,
            "rationale": "Adding by someone does not make it active; was robbed is still passive voice."
          },
          {
            "text": "Kat's car was in the parking lot.",
            "correct": false,
            "rationale": "This removes the action and does not say who did it."
          },
          {
            "text": "Someone robbed Kat's car in the parking lot.",
            "correct": true,
            "rationale": "Someone takes responsibility as the subject, and robbed is an active verb."
          },
          {
            "text": "Someone's car robbed Kat in the parking lot.",
            "correct": false,
            "rationale": "The roles are reversed: a car cannot rob someone, and the meaning is nonsense."
          }
        ],
        "hint": "Passive voice can hide who acted. Choose the sentence that starts with a doer like someone or a thief."
      }
    ],
    "format": "choice"
  },
  {
    "id": "grammar-fragments",
    "title": "Fragments",
    "skill": "Complete sentences",
    "description": "Recognize fragments and choose the best way to make them complete.",
    "instruction": "Choose the answer that fits the question.",
    "cues": [],
    "punctuation": "fragment",
    "rule": "A complete sentence has a subject and a verb and expresses a complete thought. A dependent clause needs an independent clause to finish it.",
    "items": [
      {
        "id": "fragment-1",
        "kind": "choice",
        "prompt": "Which of these is a fragment?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "Going to the mall.",
            "correct": true,
            "rationale": "This phrase has no subject. It does not say who is going."
          },
          {
            "text": "She was going to the mall.",
            "correct": false,
            "rationale": "This is a complete sentence: it has a subject (She) and a verb (was going)."
          },
          {
            "text": "They studied for the test.",
            "correct": false,
            "rationale": "This is complete: They is the subject and studied is the verb."
          },
          {
            "text": "The bell rang.",
            "correct": false,
            "rationale": "This is complete: The bell is the subject and rang is the verb."
          }
        ],
        "hint": "A fragment is missing a subject, a verb, or a complete thought. Ask who is going."
      },
      {
        "id": "fragment-2",
        "kind": "choice",
        "prompt": "Which of these is a complete sentence?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "The kind lady.",
            "correct": false,
            "rationale": "This phrase has no verb. It does not say what the kind lady did or is."
          },
          {
            "text": "Shows no improvement or efficiency.",
            "correct": false,
            "rationale": "This verb needs a subject. Who or what shows no improvement?"
          },
          {
            "text": "The kind lady helped me find my book.",
            "correct": true,
            "rationale": "It has a subject (The kind lady), a verb (helped), and a complete thought."
          },
          {
            "text": "Because it was raining.",
            "correct": false,
            "rationale": "This dependent clause needs an independent clause to finish the thought."
          }
        ],
        "hint": "A complete sentence needs a subject, a verb, and a complete thought."
      },
      {
        "id": "fragment-3",
        "kind": "choice",
        "prompt": "Which sentence correctly fixes the fragment?",
        "sentences": [
          "While Vishnu walked to the classroom"
        ],
        "relation": "complete",
        "options": [
          {
            "text": "While Vishnu walked to the classroom.",
            "correct": false,
            "rationale": "This is the same dependent clause. It still needs an independent clause."
          },
          {
            "text": "While Vishnu walked to the classroom, he ate a scone.",
            "correct": true,
            "rationale": "Adding the independent clause he ate a scone completes the thought."
          },
          {
            "text": "Vishnu walked to the classroom while.",
            "correct": false,
            "rationale": "While at the end leaves the thought hanging and is not a proper connector here."
          },
          {
            "text": "While walking to the classroom Vishnu.",
            "correct": false,
            "rationale": "This has no verb for the main clause and is still a fragment."
          }
        ],
        "hint": "A dependent clause starting with while needs an independent clause, such as he ate a scone."
      },
      {
        "id": "fragment-4",
        "kind": "choice",
        "prompt": "Which sentence correctly fixes the fragment?",
        "sentences": [
          "Before Alexa found her lost dog"
        ],
        "relation": "complete",
        "options": [
          {
            "text": "Alexa before found her dog.",
            "correct": false,
            "rationale": "The word order is scrambled and the sentence is not grammatical."
          },
          {
            "text": "Before Alexa found her lost dog.",
            "correct": false,
            "rationale": "This is still a dependent clause with no independent clause."
          },
          {
            "text": "Before her lost dog found Alexa.",
            "correct": false,
            "rationale": "This reverses the roles: the dog did not find Alexa, and the thought is still incomplete."
          },
          {
            "text": "Before Alexa found her lost dog, she made posters.",
            "correct": true,
            "rationale": "Adding she made posters gives the dependent clause a complete sentence to attach to."
          }
        ],
        "hint": "Add an independent clause that says what happened before Alexa found her dog."
      },
      {
        "id": "fragment-5",
        "kind": "choice",
        "prompt": "Which sentence correctly fixes the fragment?",
        "sentences": [
          "The kind lady"
        ],
        "relation": "complete",
        "options": [
          {
            "text": "The kind lady.",
            "correct": false,
            "rationale": "This is still only a noun phrase with no verb."
          },
          {
            "text": "The kind lady in the garden.",
            "correct": false,
            "rationale": "Adding a prepositional phrase still leaves the sentence without a verb."
          },
          {
            "text": "The kind lady very kind.",
            "correct": false,
            "rationale": "Very kind is not a verb; the sentence still lacks a complete predicate."
          },
          {
            "text": "The kind lady helped me find my book.",
            "correct": true,
            "rationale": "Adding the verb helped completes the thought."
          }
        ],
        "hint": "Add a verb that tells what the kind lady did or is."
      },
      {
        "id": "fragment-6",
        "kind": "choice",
        "prompt": "Which of these is a fragment?",
        "sentences": [],
        "relation": "identify",
        "options": [
          {
            "text": "Because it was raining.",
            "correct": true,
            "rationale": "This dependent clause cannot stand alone. It needs an independent clause."
          },
          {
            "text": "We cancelled the party because it was raining.",
            "correct": false,
            "rationale": "This is complete: We cancelled the party is an independent clause, and because it was raining attaches to it."
          },
          {
            "text": "It was raining.",
            "correct": false,
            "rationale": "This is a complete sentence with a subject and a verb."
          },
          {
            "text": "We stayed inside.",
            "correct": false,
            "rationale": "This is complete: We is the subject and stayed is the verb."
          }
        ],
        "hint": "A dependent clause like because it was raining is a fragment when it stands alone."
      },
      {
        "id": "fragment-7",
        "kind": "choice",
        "prompt": "Which sentence correctly fixes the fragment?",
        "sentences": [
          "Shows no improvement or efficiency."
        ],
        "relation": "complete",
        "options": [
          {
            "text": "Shows no improvement or efficiency in class.",
            "correct": false,
            "rationale": "Adding a phrase at the end does not add the missing subject."
          },
          {
            "text": "Margaret's work shows no improvement or efficiency.",
            "correct": true,
            "rationale": "Margaret's work is the subject that shows no improvement or efficiency."
          },
          {
            "text": "Margaret's work.",
            "correct": false,
            "rationale": "This is still only a noun phrase with no verb."
          },
          {
            "text": "Improvement or efficiency.",
            "correct": false,
            "rationale": "This is a phrase, not a complete sentence."
          }
        ],
        "hint": "Add a subject that shows no improvement or efficiency, such as Margaret's work."
      }
    ],
    "format": "choice"
  },
  {
    "id": "grammar-capitalization",
    "title": "Capitalization",
    "skill": "Names and sentence starts",
    "description": "Fix capitalization in sentences, names, team names, and quotations.",
    "instruction": "Rewrite the sentence with correct capitalization. Keep the rest of the wording the same.",
    "cues": [],
    "punctuation": "capitalization",
    "caseSensitive": true,
    "rule": "Capitalize the first word of a sentence, the pronoun I, names, company and team names, and the first word inside quotation marks.",
    "items": [
      {
        "id": "capitalization-1",
        "kind": "write",
        "sentences": [
          "She said, “dogs are not the only creatures that bite.”"
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "She said, “Dogs are not the only creatures that bite.”",
          "“Dogs are not the only creatures that bite,” she said."
        ],
        "hint": "Quoted words that form a sentence start with a capital letter. Capitalize Dogs inside the quotation marks.",
        "requiredCaps": [
          "Dogs"
        ]
      },
      {
        "id": "capitalization-2",
        "kind": "write",
        "sentences": [
          "mark eriksson, the vice President of the confetti company, threw too many parties."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "Mark Eriksson, the Vice President of the Confetti Company, threw too many parties.",
          "Mark Eriksson, the vice president of the Confetti Company, threw too many parties."
        ],
        "hint": "Capitalize the name Mark Eriksson and the company name Confetti Company.",
        "requiredCaps": [
          "Mark",
          "Eriksson",
          "Confetti",
          "Company"
        ]
      },
      {
        "id": "capitalization-3",
        "kind": "write",
        "sentences": [
          "The prime minister of the United federation of planets wields much power."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "The prime minister of the United Federation of Planets wields much power.",
          "The Prime Minister of the United Federation of Planets wields much power."
        ],
        "hint": "Capitalize the proper noun United Federation of Planets. Federation and Planets need capitals.",
        "requiredCaps": [
          "United",
          "Federation",
          "Planets"
        ]
      },
      {
        "id": "capitalization-4",
        "kind": "write",
        "sentences": [
          "i live in the northwestern part of the state, where the fog rolls in every morning without fail."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "I live in the northwestern part of the state, where the fog rolls in every morning without fail.",
          "I live in the northwestern part of the state, where the fog rolls in each morning without fail."
        ],
        "hint": "Capitalize the pronoun I. The rest of the sentence does not need capitals.",
        "requiredCaps": []
      },
      {
        "id": "capitalization-5",
        "kind": "write",
        "sentences": [
          "mx. barr went to go see a san jose sharks game, but xe forgot xyr lucky hat. fortunately there was a MichAels nearby and xe could go buy more yarn."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "Mx. Barr went to go see a San Jose Sharks game, but xe forgot xyr lucky hat. Fortunately there was a Michaels nearby and xe could go buy more yarn.",
          "Mx. Barr went to go see a San Jose Sharks game, but xe forgot xyr lucky hat. Fortunately, there was a Michaels nearby and xe could go buy more yarn.",
          "Mx. Barr went to see a San Jose Sharks game, but xe forgot xyr lucky hat. Fortunately there was a Michaels nearby and xe could go buy more yarn."
        ],
        "hint": "Capitalize Mx. Barr, the team name San Jose Sharks, and the store name Michaels. Start the second sentence with Fortunately.",
        "requiredCaps": [
          "Mx",
          "Barr",
          "San",
          "Jose",
          "Sharks",
          "Michaels"
        ]
      },
      {
        "id": "capitalization-6",
        "kind": "write",
        "sentences": [
          "xe started knitting as fast as xe could, xyr shiny needles flashing under the lights. xe managed to distract the los angeles kings from the puck because the new hat was so perfect and teal."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "Xe started knitting as fast as xe could, xyr shiny needles flashing under the lights. Xe managed to distract the Los Angeles Kings from the puck because the new hat was so perfect and teal.",
          "Xe started knitting as fast as xe could, xyr shiny needles flashing under the lights. Xe managed to distract the Los Angeles Kings from the puck since the new hat was so perfect and teal."
        ],
        "hint": "Start both sentences with Xe. Capitalize the team name Los Angeles Kings.",
        "requiredCaps": [
          "Los",
          "Angeles",
          "Kings"
        ]
      },
      {
        "id": "capitalization-7",
        "kind": "write",
        "sentences": [
          "on tuesday, ms. garcia visited the san francisco museum of modern art, and i read the guide in spanish."
        ],
        "acceptedCues": [],
        "relation": "edit",
        "answers": [
          "On Tuesday, Ms. Garcia visited the San Francisco Museum of Modern Art, and I read the guide in Spanish.",
          "On Tuesday, Ms. Garcia visited the San Francisco Museum of Modern Art; I read the guide in Spanish."
        ],
        "hint": "Capitalize On at the start, Ms. Garcia, the museum name, Spanish, and the pronoun I.",
        "requiredCaps": [
          "Tuesday",
          "Ms",
          "Garcia",
          "San",
          "Francisco",
          "Museum",
          "Modern",
          "Art",
          "Spanish"
        ]
      }
    ],
    "format": "write"
  },
  {
    "id": "grammar-commas",
    "title": "Commas",
    "skill": "Comma rules",
    "description": "Fix lists, introductory phrases, FANBOYS, adjectives, dates, quotes, and comma splices.",
    "instruction": "Rewrite the sentence with correct punctuation. Fix any comma problems and keep the meaning the same.",
    "cues": [],
    "punctuation": "comma",
    "rule": "Commas separate items in a list, set off introductory phrases, come before a FANBOYS conjunction joining two complete ideas, separate adjectives, punctuate dates and dialogue tags, and never join two complete sentences by themselves.",
    "items": [
      {
        "id": "comma-1",
        "kind": "write",
        "sentences": [
          "I went to the zoo the fish market and the bank."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "I went to the zoo, the fish market, and the bank.",
          "I visited the zoo, the fish market, and the bank."
        ],
        "hint": "Separate all three items in the list. Put commas after zoo and fish market, including before and."
      },
      {
        "id": "comma-2",
        "kind": "write",
        "sentences": [
          "As I was buying the fish I had to do math about how much a penguin eats per day."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "As I was buying the fish, I had to do math about how much a penguin eats per day.",
          "As I was buying the fish, I had to do the math about how much a penguin eats per day.",
          "As I was buying the fish, I had to figure out how much a penguin eats per day."
        ],
        "hint": "Put a comma after the opening dependent phrase As I was buying the fish."
      },
      {
        "id": "comma-3",
        "kind": "write",
        "sentences": [
          "I know that raising a penguin is very difficult so I read lots of books to prepare myself."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "I know that raising a penguin is very difficult, so I read lots of books to prepare myself.",
          "I know that raising a penguin is very difficult, so I read many books to prepare myself.",
          "I know raising a penguin is very difficult, so I read lots of books to prepare myself."
        ],
        "hint": "Two complete ideas are joined by so. Put a comma before so."
      },
      {
        "id": "comma-4",
        "kind": "write",
        "sentences": [
          "My beautiful brave new penguin came home in an igloo."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "My beautiful, brave, new penguin came home in an igloo.",
          "My beautiful, brave, new penguin came home inside an igloo."
        ],
        "hint": "The adjectives beautiful, brave, and new all describe penguin. Put commas between them."
      },
      {
        "id": "comma-5",
        "kind": "write",
        "sentences": [
          "On Wednesday October 13 2020 I had a tasty sandwich for lunch."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "On Wednesday, October 13, 2020, I had a tasty sandwich for lunch.",
          "On Wednesday, October 13, 2020, I ate a tasty sandwich for lunch."
        ],
        "hint": "Put a comma between the weekday and month, between the day and year, and after the year."
      },
      {
        "id": "comma-6",
        "kind": "write",
        "sentences": [
          "“Welcome home” I said gently to my flightless friend."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "“Welcome home,” I said gently to my flightless friend.",
          "“Welcome home,” I said softly to my flightless friend."
        ],
        "hint": "Put a comma inside the quotation marks before the dialogue tag I said."
      },
      {
        "id": "comma-7",
        "kind": "write",
        "sentences": [
          "Mr. Penguin sits in his igloo, he sings the sweet song of his people."
        ],
        "acceptedCues": [],
        "relation": "punctuate",
        "answers": [
          "Mr. Penguin sits in his igloo; he sings the sweet song of his people.",
          "Mr. Penguin sits in his igloo. He sings the sweet song of his people.",
          "Mr. Penguin sits in his igloo, and he sings the sweet song of his people.",
          "Mr. Penguin sits in his igloo, as he sings the sweet song of his people.",
          "Mr. Penguin sits in his igloo, where he sings the song of his people.",
          "Mr. Penguin sits in his igloo, where he sings the sweet song of his people."
        ],
        "hint": "A comma alone cannot join two complete sentences. Use a period, a semicolon, or a connecting word."
      }
    ],
    "format": "write"
  }
];

(function () {
  "use strict";

  let initialized = false;
  let view = null;
  let currentSet = null;
  let currentIndex = 0;
  let currentAttempts = 0;
  let currentRevealed = false;
  let completed = 0;
  let results = [];
  let locked = false;
  let selectedChoiceIndex = null;
  let elements = {};

  const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const capitalize = (value) => {
    const text = String(value || "");
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
  };

  const STOP_WORDS = new Set([
    "a", "an", "the", "and", "or", "but", "so", "to", "of", "in", "on", "at", "for", "with",
    "by", "from", "as", "is", "are", "was", "were", "be", "been", "being", "am", "it", "its",
    "it's", "he", "she", "they", "them", "their", "his", "her", "him", "we", "us", "you", "your",
    "i", "me", "my", "our", "this", "that", "these", "those", "had", "has", "have", "do",
    "does", "did", "will", "would", "can", "could", "should", "may", "might", "must", "not",
    "no", "still", "one", "some", "very", "much", "more", "most", "than", "then", "there",
    "here", "into", "about", "if", "unless", "when", "because", "although", "who", "which",
    "what", "while", "also", "just", "only", "didn't", "doesn't", "isn't", "wasn't", "weren't",
    "can't", "couldn't", "wouldn't", "shouldn't", "haven't", "hasn't", "hadn't", "any", "each",
    "every", "called", "over", "up", "mr", "mrs", "ms", "mx", "dr", "st"
  ]);

  const IRREGULAR = {
    am: "be", is: "be", are: "be", was: "be", were: "be", be: "be", been: "be", being: "be",
    has: "have", have: "have", had: "have", having: "have",
    does: "do", do: "do", did: "do", done: "do", doing: "do",
    went: "go", goes: "go", gone: "go", going: "go", go: "go",
    wrote: "write", written: "write", writes: "write", writing: "write", write: "write",
    gave: "give", given: "give", gives: "give", giving: "give", give: "give",
    took: "take", taken: "take", takes: "take", taking: "take", take: "take",
    came: "come", comes: "come", coming: "come", come: "come",
    made: "make", makes: "make", making: "make", make: "make",
    said: "say", says: "say", saying: "say", say: "say",
    told: "tell", tells: "tell", telling: "tell", tell: "tell",
    found: "find", finds: "find", finding: "find", find: "find",
    built: "build", builds: "build", building: "build", build: "build",
    kept: "keep", keeps: "keep", keeping: "keep", keep: "keep",
    felt: "feel", feels: "feel", feeling: "feel", feel: "feel",
    lost: "lose", loses: "lose", losing: "lose", lose: "lose",
    left: "leave", leaves: "leave", leaving: "leave", leave: "leave",
    held: "hold", holds: "hold", holding: "hold", hold: "hold",
    threw: "throw", thrown: "throw", throws: "throw", throwing: "throw", throw: "throw",
    knew: "know", known: "know", knows: "know", knowing: "know", know: "know",
    ran: "run", runs: "run", running: "run", run: "run",
    ate: "eat", eaten: "eat", eats: "eat", eating: "eat", eat: "eat",
    saw: "see", seen: "see", sees: "see", seeing: "see", see: "see",
    got: "get", gotten: "get", gets: "get", getting: "get", get: "get",
    bought: "buy", buys: "buy", buying: "buy", buy: "buy",
    brought: "bring", brings: "bring", bringing: "bring", bring: "bring",
    thought: "think", thinks: "think", thinking: "think", think: "think",
    taught: "teach", teaches: "teach", teaching: "teach", teach: "teach",
    caught: "catch", catches: "catch", catching: "catch", catch: "catch",
    stole: "steal", stolen: "steal", steals: "steal", stealing: "steal", steal: "steal",
    drove: "drive", driven: "drive", drives: "drive", driving: "drive", drive: "drive",
    read: "read", reads: "read", reading: "read",
    sits: "sit", sat: "sit", sitting: "sit", sit: "sit",
    sings: "sing", sang: "sing", sung: "sing", singing: "sing", sing: "sing",
    falls: "fall", fell: "fall", fallen: "fall", falling: "fall", fall: "fall",
    began: "begin", begun: "begin", begins: "begin", beginning: "begin", begin: "begin",
    drank: "drink", drunk: "drink", drinks: "drink", drinking: "drink", drink: "drink",
    swam: "swim", swum: "swim", swims: "swim", swimming: "swim", swim: "swim",
    rose: "rise", risen: "rise", rises: "rise", rising: "rise", rise: "rise",
    spoke: "speak", spoken: "speak", speaks: "speak", speaking: "speak", speak: "speak",
    broke: "break", broken: "break", breaks: "break", breaking: "break", break: "break",
    chose: "choose", chosen: "choose", chooses: "choose", choosing: "choose", choose: "choose",
    froze: "freeze", frozen: "freeze", freezes: "freeze", freezing: "freeze", freeze: "freeze",
    drove2: "drive",
    understood: "understand", understands: "understand", understanding: "understand", understand: "understand"
  };

  const NON_ING = new Set([
    "bring", "thing", "nothing", "something", "anything", "everything", "during", "spring",
    "string", "cling", "fling", "swing", "wring", "morning", "ceiling", "darling", "evening",
    "king", "ring", "wing", "sing", "ping", "sting", "sling"
  ]);

  function basicStem(raw) {
    let w = raw;
    if (w.length > 3 && w.endsWith("'s")) w = w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) {
      w = `${w.slice(0, -3)}y`;
    } else if (w.length > 4 && w.endsWith("ied")) {
      w = `${w.slice(0, -3)}y`;
    } else if (w.length > 4 && w.endsWith("ing") && !NON_ING.has(w)) {
      w = w.slice(0, -3);
      if (/([b-df-hj-np-tv-z])\1$/.test(w)) w = w.slice(0, -1);
    } else if (w.length > 4 && w.endsWith("ed")) {
      w = w.slice(0, -2);
      if (/([b-df-hj-np-tv-z])\1$/.test(w)) w = w.slice(0, -1);
    } else if (w.length > 4 && w.endsWith("es")) {
      const base = w.slice(0, -2);
      if (/(?:s|x|z|ch|sh)$/.test(base) || /^(?:go|do)$/.test(base)) w = base;
      else w = w.slice(0, -1);
    } else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) {
      w = w.slice(0, -1);
    }
    if (w.length > 3 && w.endsWith("e")) w = w.slice(0, -1);
    return w;
  }

  function stem(word) {
    let w = String(word || "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[^a-z0-9']/g, "");
    if (!w) return "";
    if (w.length > 3 && w.endsWith("'s")) w = w.slice(0, -2);
    if (Object.prototype.hasOwnProperty.call(IRREGULAR, w)) w = IRREGULAR[w];
    return basicStem(w);
  }

  const SYNONYM_GROUPS = [
    ["move", "go", "head", "walk", "relocate", "shift", "travel", "drive", "come", "rush", "hurry", "visit", "arrive"],
    ["keep", "hold", "have", "own"],
    ["grab", "get", "take", "snag"],
    ["stay", "remain", "linger"],
    ["quiet", "silent", "calm"],
    ["packed", "crowded", "full", "busy", "jammed"],
    ["house", "home", "residence"],
    ["cancel", "scrap"],
    ["start", "begin"],
    ["end", "finish", "complete"],
    ["big", "large", "huge"],
    ["small", "little", "tiny"],
    ["look", "see", "watch", "stare", "glance"],
    ["buy", "purchase"],
    ["answer", "respond", "reply"],
    ["choose", "pick", "select"],
    ["show", "display", "demonstrate"],
    ["help", "assist", "aid"]
  ];
  const SYNONYM_MAP = new Map();
  SYNONYM_GROUPS.forEach((group, index) => {
    for (const word of group) {
      const key = stem(word);
      if (key && !SYNONYM_MAP.has(key)) SYNONYM_MAP.set(key, index);
    }
  });

  function conceptOf(word) {
    const value = stem(word);
    if (!value) return "";
    return SYNONYM_MAP.has(value) ? `group-${SYNONYM_MAP.get(value)}` : value;
  }

  function normalizeCase(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/([,.;:!?])(?=[^\s])/g, "$1 ")
      .replace(/\.+$/, "")
      .trim();
  }

  function normalize(value) {
    return normalizeCase(value).toLowerCase();
  }

  function matchText(value) {
    return normalize(value)
      .replace(/\bgoing\s+over\b/g, "reviewing")
      .replace(/\bgone\s+over\b/g, "reviewed")
      .replace(/\bgoes\s+over\b/g, "reviews")
      .replace(/\bgo\s+over\b/g, "review")
      .replace(/\bwent\s+over\b/g, "reviewed")
      .replace(/\b(?:in|into|at)\s+(?:(?:the|his|her|their|our|my|a|an)\s+)?backyard\b/g, "behind house")
      .replace(/\bnext\s+to\s+the\s+window\b/g, "by the window");
  }

  function tokensOf(value) {
    return matchText(value).match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
  }

  function simpleWordSeq(value) {
    return (normalize(value).match(/[a-z0-9]+(?:'[a-z]+)?/g) || []).join(" ");
  }

  function contentEntries(sentence) {
    const words = tokensOf(sentence);
    const entries = [];
    const seen = new Set();
    for (const word of words) {
      if (word.length <= 1 || STOP_WORDS.has(word)) continue;
      const key = `${word}|${conceptOf(word)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      entries.push({ display: word, concept: conceptOf(word) });
    }
    return entries;
  }

  function levenshtein(a, b) {
    const first = String(a || "");
    const second = String(b || "");
    if (first === second) return 0;
    if (!first.length) return second.length;
    if (!second.length) return first.length;
    const previous = new Array(second.length + 1);
    const current = new Array(second.length + 1);
    for (let j = 0; j <= second.length; j++) previous[j] = j;
    for (let i = 1; i <= first.length; i++) {
      current[0] = i;
      for (let j = 1; j <= second.length; j++) {
        const cost = first[i - 1] === second[j - 1] ? 0 : 1;
        current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost);
      }
      for (let j = 0; j <= second.length; j++) previous[j] = current[j];
    }
    return previous[second.length];
  }

  function typoSuggestion(value, missingEntry, sourceConcepts) {
    const expected = normalize(missingEntry.display).replace(/[^a-z0-9]/g, "");
    if (expected.length < 4) return null;
    const maxDistance = expected.length >= 7 ? 2 : expected.length >= 5 ? 2 : 1;
    const missingConcept = missingEntry.concept;
    let best = null;
    for (const token of tokensOf(value)) {
      if (token.length < 4 || STOP_WORDS.has(token)) continue;
      const concept = conceptOf(token);
      if (concept && concept !== missingConcept && sourceConcepts.has(concept)) continue;
      const candidate = normalize(token).replace(/[^a-z0-9]/g, "");
      if (!candidate || candidate === expected) continue;
      if (Math.abs(candidate.length - expected.length) > maxDistance) continue;
      const distance = levenshtein(candidate, expected);
      if (distance > 0 && distance <= maxDistance && (!best || distance < best.distance)) {
        best = { distance, suggestion: missingEntry.display };
      }
    }
    return best ? best.suggestion : null;
  }

  function contentCheck(item, value) {
    const responseTokens = tokensOf(value);
    const matchedConcepts = new Set(responseTokens.map(conceptOf).filter(Boolean));
    const sourceConcepts = new Set();
    for (const sentence of item.sentences) {
      for (const entry of contentEntries(sentence)) sourceConcepts.add(entry.concept);
    }
    let spelling = null;
    let missingIndex = -1;
    for (let index = 0; index < item.sentences.length; index++) {
      const entries = contentEntries(item.sentences[index]);
      if (!entries.length) continue;
      const missing = entries.filter((entry) => !matchedConcepts.has(entry.concept));
      const present = entries.length - missing.length;
      for (const entry of missing) {
        if (spelling) break;
        spelling = typoSuggestion(value, entry, sourceConcepts);
      }
      const allowedMissing = Math.max(1, Math.floor(entries.length / 3));
      if (present === 0 || missing.length > allowedMissing) {
        missingIndex = index;
        break;
      }
    }
    return { spelling, missingIndex };
  }

  function matchedSentenceCounts(item, text) {
    const concepts = new Set(tokensOf(text).map(conceptOf).filter(Boolean));
    return item.sentences.map((sentence) =>
      contentEntries(sentence).filter((entry) => concepts.has(entry.concept)).length
    );
  }

  const ABBREVIATIONS = new Set(["mr", "mrs", "ms", "mx", "dr", "st", "vs", "jr", "sr", "etc"]);

  function analyzeCaseTokens(text) {
    const source = String(text || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    const regex = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;
    const tokens = [];
    let match;
    let prevEnd = 0;
    let prevRaw = "";
    let sentenceStart = true;
    let quoteOpen = false;
    let pendingQuoteStart = false;
    while ((match = regex.exec(source))) {
      const gap = source.slice(prevEnd, match.index);
      if (prevEnd > 0) {
        let boundary = false;
        if (gap.includes("!") || gap.includes("?")) boundary = true;
        else if (gap.includes(".")) {
          const dots = (gap.match(/\./g) || []).length;
          const abbreviationPeriod = ABBREVIATIONS.has(prevRaw.toLowerCase()) && dots === 1;
          if (!abbreviationPeriod) boundary = true;
        }
        sentenceStart = boundary;
      } else {
        sentenceStart = true;
      }
      for (const char of gap) {
        if (char === '"') {
          quoteOpen = !quoteOpen;
          pendingQuoteStart = quoteOpen;
        }
      }
      const raw = match[0];
      tokens.push({
        raw,
        lower: raw.toLowerCase(),
        index: match.index,
        sentenceStart,
        quoteStart: pendingQuoteStart
      });
      pendingQuoteStart = false;
      prevEnd = regex.lastIndex;
      prevRaw = raw;
    }
    return { tokens, source };
  }

  function boundaryPositions(text) {
    const source = String(text || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    const positions = [];
    for (let i = 0; i < source.length; i++) {
      const char = source[i];
      if (char !== "." && char !== "!" && char !== "?") continue;
      if (char === ".") {
        if (i > 0 && i + 1 < source.length && /\d/.test(source[i - 1]) && /\d/.test(source[i + 1])) continue;
        if (source[i - 1] === "." || source[i + 1] === ".") continue;
        let j = i - 1;
        while (j >= 0 && /[A-Za-z]/.test(source[j])) j--;
        const beforeWord = source.slice(j + 1, i).toLowerCase();
        if (ABBREVIATIONS.has(beforeWord)) continue;
      }
      positions.push(i);
    }
    return positions;
  }

  function countSentenceEnds(text) {
    return boundaryPositions(text).length;
  }

  function hasMultipleSentences(text) {
    const source = String(text || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    for (const position of boundaryPositions(source)) {
      const remainder = source.slice(position + 1).replace(/^[\s"'”’)\]]+/, "");
      if (/[A-Za-z0-9]/.test(remainder)) return true;
    }
    return false;
  }

  function finalPunctuationOk(text) {
    return /[.!?]["'”’)\]]*$/.test(String(text || "").trim());
  }

  function extractProperNouns(sentences) {
    const found = new Map();
    for (const sentence of sentences || []) {
      const { tokens } = analyzeCaseTokens(sentence);
      for (const token of tokens) {
        if (token.sentenceStart || token.quoteStart) continue;
        if (token.lower === "i" || /^i'/.test(token.lower)) continue;
        if (["the", "a", "an"].includes(token.lower)) continue;
        if (!/^[A-ZÀ-ÖØ-Þ]/.test(token.raw)) continue;
        if (!found.has(token.lower)) found.set(token.lower, token.raw);
      }
    }
    return Array.from(found.values());
  }

  function expectedProperWords(set, item) {
    if (set.punctuation === "capitalization") return item.requiredCaps || [];
    return extractProperNouns(item.sentences || []);
  }

  function allowedCapWords(item) {
    const allowed = new Set();
    for (const answer of item.answers || []) {
      const { tokens } = analyzeCaseTokens(answer);
      for (const token of tokens) {
        if (token.sentenceStart || token.quoteStart) continue;
        if (token.lower === "i" || /^i'/.test(token.lower)) continue;
        if (/^[A-ZÀ-ÖØ-Þ]/.test(token.raw)) allowed.add(token.lower);
      }
    }
    return allowed;
  }

  function checkCapitalizationRules(set, item, value) {
    const { tokens } = analyzeCaseTokens(value);
    if (!tokens.length) return null;
    const expected = expectedProperWords(set, item);
    const expectedMap = new Map();
    for (const word of expected) expectedMap.set(word.toLowerCase(), word);
    const allowed = allowedCapWords(item);
    for (const word of expected) allowed.add(word.toLowerCase());

    for (const token of tokens) {
      if (token.sentenceStart && /^[a-zà-öø-ÿ]/.test(token.raw)) {
        return "Start the sentence with a capital letter.";
      }
    }
    for (const token of tokens) {
      if ((token.lower === "i" || /^i'/.test(token.lower)) && !/^I($|')/.test(token.raw)) {
        return "Capitalize the pronoun I.";
      }
    }
    for (const token of tokens) {
      if (expectedMap.has(token.lower) && token.raw !== expectedMap.get(token.lower)) {
        return `Check the capitalization of "${expectedMap.get(token.lower)}".`;
      }
    }
    for (const token of tokens) {
      if (token.quoteStart && !token.sentenceStart && /^[a-zà-öø-ÿ]/.test(token.raw)) {
        return "Capitalize the first word inside the quotation marks.";
      }
    }
    for (const token of tokens) {
      if (token.sentenceStart || token.quoteStart) {
        if (token.raw.length > 1 && /[A-ZÀ-Þ]/.test(token.raw.slice(1)) && token.raw !== token.raw.toUpperCase()) {
          return `Check the capitalization of "${capitalize(token.lower)}".`;
        }
        continue;
      }
      if (token.lower === "i" || /^i'/.test(token.lower)) continue;
      if (!/[A-ZÀ-Þ]/.test(token.raw)) continue;
      if (expectedMap.has(token.lower)) continue;
      const rest = token.raw.slice(1);
      const normalCap = /^[A-ZÀ-Þ]/.test(token.raw) && rest === rest.toLowerCase();
      if (normalCap) {
        if (allowed.has(token.lower)) continue;
        return `Don't capitalize "${token.raw}".`;
      }
      return `Check the capitalization of "${capitalize(token.lower)}".`;
    }
    return null;
  }

  function baselineHint(set, item, value) {
    if (!finalPunctuationOk(value)) return "End the sentence with a period.";
    return checkCapitalizationRules(set, item, value);
  }

  function cueRegex(cue) {
    const pattern = escapeRegExp(cue).replace(/\s+/g, "\\s+");
    return new RegExp(`\\b${pattern}\\b`, "gi");
  }

  function findAllCues(text, cue) {
    const regex = cueRegex(cue);
    const matches = [];
    let match;
    while ((match = regex.exec(text))) {
      matches.push({ start: match.index, end: match.index + match[0].length, text: match[0] });
      if (match[0].length === 0) regex.lastIndex += 1;
    }
    return matches;
  }

  function fuzzyCueSuggestion(text, cues) {
    const tokens = text.match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
    for (const cue of cues) {
      if (cue.includes(" ")) continue;
      const expected = cue.toLowerCase();
      if (expected.length < 4) continue;
      const maxDistance = expected.length >= 7 ? 2 : expected.length >= 5 ? 2 : 1;
      for (const token of tokens) {
        if (token === expected || token.length < 4) continue;
        if (Math.abs(token.length - expected.length) > maxDistance) continue;
        const distance = levenshtein(token, expected);
        if (distance > 0 && distance <= maxDistance) return cue;
      }
    }
    return null;
  }

  function containsCue(text, cue) {
    return findAllCues(text, cue).length > 0;
  }

  function cueList(cues) {
    if (!cues.length) return "";
    if (cues.length === 1) return cues[0];
    if (cues.length === 2) return `${cues[0]} or ${cues[1]}`;
    return `${cues.slice(0, -1).join(", ")}, or ${cues[cues.length - 1]}`;
  }

  function relationText(relation) {
    return {
      addition: "The second sentence adds another fact.",
      choice: "The second sentence offers another option.",
      condition: "The second sentence sets a condition.",
      contrast: "The second sentence contrasts with the first.",
      describe: "The clause tells you which person or thing.",
      example: "The second sentence gives an example.",
      exception: "The second sentence sets an exception.",
      reason: "The second sentence gives the reason.",
      rename: "The phrase renames the noun before it.",
      result: "The second sentence is a result of the first.",
      time: "The second sentence tells when it happened."
    }[relation] || "The two ideas need a different connection.";
  }

  function result(correct, feedback) {
    return { correct, feedback };
  }

  function goodWrite(set) {
    return result(true, `Strong sentence. ${set.rule}`);
  }

  function contentHint(set, item, value) {
    const content = contentCheck(item, value);
    if (content.spelling) return `Proofread your work. Check the spelling of "${content.spelling}".`;
    if (content.missingIndex >= 0) {
      const label = set.punctuation === "comma"
        ? "Keep the idea from the prompt"
        : `Keep the idea from sentence ${content.missingIndex + 1}`;
      return `${label}: "${item.sentences[content.missingIndex]}"`;
    }
    return null;
  }

  function multipleSentenceHint(set) {
    if (set.punctuation === "appositive") return "This is still two sentences. Combine them into one sentence with an appositive.";
    if (set.punctuation === "relative") return "This is still two sentences. Join them into one sentence with a relative clause.";
    return "This is still two sentences. Join them into one sentence with the right connecting word.";
  }

  function resolveCue(set, item, normalized) {
    const accepted = item.acceptedCues || [];
    const allCues = set.cues || [];
    const acceptedUsed = accepted.filter((cue) => containsCue(normalized, cue));
    if (acceptedUsed.length) return { cue: acceptedUsed[0] };
    const used = allCues.filter((cue) => containsCue(normalized, cue));
    if (used.length) {
      return { hint: `${relationText(item.relation)} Use ${cueList(accepted)} to join the ideas instead.` };
    }
    const typo = fuzzyCueSuggestion(normalized, accepted.length ? accepted : allCues);
    if (typo) return { hint: `Proofread your work. Check the spelling of "${typo}".` };
    return { hint: `Use ${cueList(accepted)} to connect the two ideas.` };
  }

  function swappedOrderHint(item, normalized, splitIndex) {
    const before = normalized.slice(0, splitIndex);
    const after = normalized.slice(splitIndex);
    const beforeCounts = matchedSentenceCounts(item, before);
    const afterCounts = matchedSentenceCounts(item, after);
    if (beforeCounts[1] > beforeCounts[0] && afterCounts[0] > afterCounts[1]) {
      return "Keep the ideas in the same order as the prompt: sentence 1 comes before sentence 2.";
    }
    return null;
  }

  function gradeCompound(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const normalized = normalize(value);
    const cueInfo = resolveCue(set, item, normalized);
    if (cueInfo.hint) return result(false, cueInfo.hint);
    const cue = cueInfo.cue;
    const matches = findAllCues(normalized, cue);
    const match = matches.find((entry) => normalized.slice(0, entry.start).trimEnd().endsWith(",")) || matches[0];
    const before = normalized.slice(0, match.start);
    const after = normalized.slice(match.end);
    if (!before.trim()) {
      return result(false, `Start with the first idea, then join the second idea with ", ${cue}".`);
    }
    const trimmedBefore = before.trimEnd();
    if (trimmedBefore.endsWith(";")) {
      return result(false, `Use a comma before ${cue}, not a semicolon.`);
    }
    if (!trimmedBefore.endsWith(",")) {
      return result(false, `Put a comma before ${cue} when it joins two complete ideas.`);
    }
    if (/^\s*,/.test(after)) {
      return result(false, `Don't put a comma after ${cue}.`);
    }
    if (!["contrast", "addition", "choice"].includes(item.relation)) {
      const swapped = swappedOrderHint(item, normalized, match.start);
      if (swapped) return result(false, swapped);
    }
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function gradeSemicolon(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const normalized = normalize(value);
    const cueInfo = resolveCue(set, item, normalized);
    if (cueInfo.hint) return result(false, cueInfo.hint);
    const cue = cueInfo.cue;
    const cueMatch = findAllCues(normalized, cue)[0];
    const before = normalized.slice(0, cueMatch.start);
    const after = normalized.slice(cueMatch.end);
    const trimmedBefore = before.trimEnd();
    const semicolonIndex = normalized.indexOf(";");
    if (semicolonIndex === -1) {
      if (/[.!?]\s*$/.test(trimmedBefore)) {
        return result(false, `Use a semicolon before ${cue} and keep the two ideas in one sentence.`);
      }
      return result(false, `Put a semicolon before ${cue}.`);
    }
    if (semicolonIndex > cueMatch.start) {
      return result(false, `Put the semicolon before ${cue}, between the two complete ideas.`);
    }
    const clauseStart = /;\s*$/.test(trimmedBefore);
    if (clauseStart) {
      if (!/^\s*,/.test(after)) return result(false, `Add a comma after ${cue}.`);
    } else {
      if (!trimmedBefore.endsWith(",")) {
        return result(false, `Set ${cue} off with commas: add a comma before ${cue}.`);
      }
      if (!/^\s*,/.test(after)) {
        return result(false, `Set ${cue} off with commas: add a comma after ${cue}.`);
      }
    }
    if (item.relation !== "contrast") {
      const swapped = swappedOrderHint(item, normalized, semicolonIndex + 1);
      if (swapped) return result(false, swapped);
    }
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function gradeDependent(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const normalized = normalize(value);
    const cueInfo = resolveCue(set, item, normalized);
    if (cueInfo.hint) return result(false, cueInfo.hint);
    const cue = cueInfo.cue;
    const cueMatch = findAllCues(normalized, cue)[0];
    const before = normalized.slice(0, cueMatch.start);
    const opening = !before.trim();
    const dependentIndex = Number.isInteger(item.dependentIndex) ? item.dependentIndex : 0;
    const dependentSentence = item.sentences[dependentIndex];
    const independentSentence = item.sentences[dependentIndex === 0 ? 1 : 0];

    const checkDependentSpan = (span) => {
      const spanConcepts = new Set(tokensOf(span).map(conceptOf).filter(Boolean));
      const depEntries = contentEntries(dependentSentence);
      const indepEntries = contentEntries(independentSentence);
      const depPresent = depEntries.filter((entry) => spanConcepts.has(entry.concept)).length;
      const indepPresent = indepEntries.filter((entry) => spanConcepts.has(entry.concept)).length;
      if (depPresent === 0 && indepPresent > 0) {
        return `Keep the ${cue} clause about the idea from sentence ${dependentIndex + 1}: "${dependentSentence}"`;
      }
      return null;
    };

    if (opening) {
      const commaIndex = normalized.indexOf(",", cueMatch.end);
      if (commaIndex === -1) {
        return result(false, `Add a comma after the opening ${cue} clause.`);
      }
      const span = normalized.slice(cueMatch.end, commaIndex);
      if (!span.trim()) {
        return result(false, `Put the comma after the opening ${cue} clause, not right after ${cue}.`);
      }
      const afterComma = normalized.slice(commaIndex + 1).trimStart();
      const doubleWord = afterComma.match(/^(so|but|and)\b/);
      if (doubleWord) {
        return result(false, `Use either ${cue} or ${doubleWord[1]}, not both. Drop the extra joining word.`);
      }
      const spanHint = checkDependentSpan(span);
      if (spanHint) return result(false, spanHint);
      const spanConcepts = new Set(tokensOf(span).map(conceptOf).filter(Boolean));
      const indepEntries = contentEntries(independentSentence);
      const indepInsideSpan = indepEntries.filter((entry) => spanConcepts.has(entry.concept)).length;
      if (indepInsideSpan > 0) {
        return result(false, `Add the comma after the opening ${cue} clause, before the second idea.`);
      }
    } else {
      const commaBefore = new RegExp(`,\\s*${escapeRegExp(cue).replace(/\s+/g, "\\s+")}\\b`, "i");
      if (commaBefore.test(normalized)) {
        return result(false, `No comma is needed before ${cue} when the dependent clause comes second.`);
      }
      const spanHint = checkDependentSpan(normalized.slice(cueMatch.end));
      if (spanHint) return result(false, spanHint);
    }
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function appositiveSegmentHint(item, normalized) {
    const first = normalize(item.sentences[0]);
    const second = normalize(item.sentences[1]);
    const firstConcepts = new Set(contentEntries(item.sentences[0]).map((entry) => entry.concept));
    const secondConcepts = new Set(contentEntries(item.sentences[1]).map((entry) => entry.concept));
    const overlap = (text) => {
      const concepts = tokensOf(text).map(conceptOf);
      const firstHits = concepts.filter((concept) => firstConcepts.has(concept)).length;
      const secondHits = concepts.filter((concept) => secondConcepts.has(concept)).length;
      return { firstHits, secondHits };
    };
    const firstMatch = first.match(/^(.+?)\s+is\s+(.+?)\.?$/);
    const subjectPhrase = firstMatch ? firstMatch[1].trim() : "";
    const parts = normalized.split(",");
    if (parts.length === 2) {
      const before = parts[0].trim();
      if (subjectPhrase && (before === subjectPhrase || before.includes(subjectPhrase))) {
        return "Check the commas around the appositive. In the middle of a sentence it needs one on each side.";
      }
      const beforeOverlap = overlap(before);
      if (beforeOverlap.secondHits > 0 || beforeOverlap.firstHits === 0) {
        return "Put the commas around the appositive, the phrase that renames the subject.";
      }
      const afterOverlap = overlap(parts[1]);
      if (afterOverlap.secondHits === 0) {
        return "Add the rest of the sentence after the appositive.";
      }
      return null;
    }
    if (parts.length === 3) {
      const middle = parts[1].trim();
      const middleOverlap = overlap(middle);
      if (middleOverlap.firstHits === 0 || middleOverlap.secondHits > 0) {
        return "Put the commas around the appositive, the phrase that renames the subject.";
      }
      const beforeOverlap = overlap(parts[0]);
      const afterOverlap = overlap(parts[2]);
      if (beforeOverlap.firstHits === 0 || beforeOverlap.secondHits > 0 || afterOverlap.secondHits === 0) {
        return "Put the commas around the appositive and keep the subject before it.";
      }
      return null;
    }
    return null;
  }

  function gradeAppositive(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const normalized = normalize(value);
    const relativeWord = normalized.match(/\b(who|which|that)\b/);
    if (relativeWord) {
      return result(false, `Turn the description into an appositive instead of a relative clause. Drop "${relativeWord[1]}" and set the description off with commas.`);
    }
    const commas = (normalized.match(/,/g) || []).length;
    if (commas === 0) {
      return result(false, "An appositive needs commas around it. When it starts the sentence, use one comma after it.");
    }
    if (commas > 2) {
      return result(false, "Check the commas around the appositive. Use one comma after a leading appositive or two commas around one in the middle.");
    }
    const segmentHint = appositiveSegmentHint(item, normalized);
    if (segmentHint) return result(false, segmentHint);
    const duplicatedPronoun = normalized.match(/,\s*(he|she|it|they)\s+/);
    if (duplicatedPronoun) {
      return result(false, `Drop the extra pronoun "${duplicatedPronoun[1]}" after the appositive. The noun before the comma is already the subject.`);
    }
    const appositivePart = normalized.split(",")[1]?.trim() || "";
    const linkingVerb = appositivePart.match(/^(is|are|was|were)\b/);
    if (linkingVerb) {
      return result(false, `Drop the linking verb "${linkingVerb[1]}" when the description becomes an appositive.`);
    }
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function gradeRelative(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const normalized = normalize(value);
    const antecedent = normalize(item.antecedent || "");
    const accepted = item.acceptedCues || ["who", "that"];
    if (normalized.includes(",")) {
      return result(false, "Leave out the commas. The relative clause is needed to identify the noun.");
    }
    const relativeAfterNoun = antecedent
      ? normalized.match(new RegExp(`\\b${escapeRegExp(antecedent)}\\s+(who|which|that|whose|whom)\\b`))
      : null;
    const anyPronoun = normalized.match(/\b(who|which|that|whose|whom)\b/);
    if (!relativeAfterNoun && !anyPronoun) {
      return result(false, `Use ${cueList(accepted)} to join the ideas as a relative clause.`);
    }
    const pronoun = relativeAfterNoun ? relativeAfterNoun[1] : anyPronoun[1];
    const placedAfterNoun = Boolean(relativeAfterNoun);
    if (!placedAfterNoun) {
      return result(false, `Put the relative clause right after "${item.antecedent}": ${item.antecedent} ${pronoun} ...`);
    }
    const person = accepted.includes("who");
    if (person && (pronoun === "which" || pronoun === "whose" || pronoun === "whom")) {
      if (pronoun === "which") {
        return result(false, `Use who or that to join the ideas instead. "Which" is for things, and "${item.antecedent}" is a person.`);
      }
      return result(false, `Use who or that to join the ideas instead. "${capitalize(pronoun)}" does not fit "${item.antecedent}" here.`);
    }
    if (!person && pronoun === "who") {
      return result(false, `Use which or that to join the ideas instead. "Who" is for people, and "${item.antecedent}" is a thing.`);
    }
    if (!["who", "which", "that"].includes(pronoun)) {
      return result(false, `Use ${cueList(accepted)} to join the ideas as a relative clause.`);
    }
    const extraPronoun = normalized.match(new RegExp(`\\b${pronoun}\\s+(he|she|it|they)\\b`));
    if (extraPronoun) {
      return result(false, `Drop the extra pronoun "${extraPronoun[1]}" after "${pronoun}". The relative pronoun already stands for it.`);
    }
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function gradeCapitalization(set, item, value) {
    const responseWords = simpleWordSeq(value);
    const references = [item.sentences.join(" "), ...(item.answers || [])].map(simpleWordSeq);
    if (!references.includes(responseWords)) {
      return result(false, "Keep the rest of the wording the same as the prompt. Check for missing or extra words.");
    }
    if (!finalPunctuationOk(value)) {
      return result(false, "End each sentence with a period.");
    }
    const expectedEnds = countSentenceEnds(item.sentences.join(" "));
    if (countSentenceEnds(value) < expectedEnds) {
      return result(false, "Keep each sentence separate and end each one with a period.");
    }
    const capHint = checkCapitalizationRules(set, item, value);
    if (capHint) return result(false, capHint);
    return goodWrite(set);
  }

  function gradeComma(set, item, value) {
    const content = contentHint(set, item, value);
    if (content) return result(false, content);
    const s = normalize(value);
    const commaCount = (s.match(/,/g) || []).length;
    let hint = null;

    if (item.id === "comma-1") {
      if (/^i\s+went\s+to\s+the\s+zoo/.test(s) && !/zoo\s*,/.test(s)) {
        hint = item.hint;
      } else if (!/zoo\s*,/.test(s)) {
        hint = item.hint;
      } else if (!/market\s*,/.test(s)) {
        hint = "Add a comma after fish market, before and, to complete the list.";
      } else if (!/,\s*and\s+(?:the\s+)?bank\b/.test(s)) {
        hint = "Add a comma before and in the list, after fish market.";
      } else if (commaCount > 2) {
        hint = "Check for an extra comma. The list only needs commas after zoo and fish market.";
      }
    } else if (item.id === "comma-2") {
      const introIndex = s.indexOf("as i was buying the fish");
      if (introIndex > 0) {
        if (/,\s*as\s+i\s+was\s+buying\s+the\s+fish\b/.test(s)) {
          hint = "No comma is needed before the trailing As I was buying the fish clause.";
        } else if (!/as\s+i\s+was\s+buying\s+the\s+fish\b/.test(s)) {
          hint = item.hint;
        }
      } else if (!/fish\s*,\s*i\b/.test(s)) {
        hint = item.hint;
      } else if (commaCount > 1) {
        hint = "Check for an extra comma. Only the opening phrase needs a comma after it.";
      }
    } else if (item.id === "comma-3") {
      if (/;\s*so\b/.test(s)) {
        hint = "Use a comma before so when it joins two complete ideas, not a semicolon.";
      } else if (!/,\s*so\b/.test(s)) {
        hint = item.hint;
      } else if (commaCount > 1) {
        hint = "Check for an extra comma. Only put a comma before so.";
      }
    } else if (item.id === "comma-4") {
      if (/new\s*,\s*penguin\b/.test(s)) {
        hint = "Don't put a comma between the last adjective and the noun.";
      } else if (!/beautiful\s*,\s*brave\s*,\s*new\b/.test(s)) {
        hint = item.hint;
      } else if (commaCount > 2) {
        hint = "Check for an extra comma. Only the three adjectives need commas between them.";
      }
    } else if (item.id === "comma-5") {
      const hasWeekday = /wednesday\s*,\s*october\b/.test(s);
      const hasDay = /13\s*,\s*2020\b/.test(s);
      const hasYear = /2020\s*,/.test(s);
      if (/^on\s*,/.test(s)) {
        hint = "Don't put a comma after On.";
      } else if (!hasWeekday || !hasDay || !hasYear) {
        if (!hasWeekday && !hasDay && !hasYear) hint = item.hint;
        else if (!hasWeekday) hint = "Put a comma between the weekday and the month.";
        else if (!hasDay) hint = "Put a comma between the day and the year.";
        else hint = "Put a comma after the year to close the date.";
      } else if (commaCount > 3) {
        hint = "Check for an extra comma in the date.";
      }
    } else if (item.id === "comma-6") {
      if (!/welcome\s+home\s*,\s*"\s*i\s+said\b/.test(s)) {
        if (/welcome\s+home\s*"\s*,\s*i\s+said\b/.test(s)) {
          hint = "Put the comma inside the quotation marks, before the closing quote.";
        } else if (/welcome\s+home\s*\.\s*"\s*i\s+said\b/.test(s)) {
          hint = "Use a comma, not a period, after the quoted words before I said.";
        } else {
          hint = item.hint;
        }
      } else if (commaCount > 1) {
        hint = "Check for an extra comma. Only the dialogue tag needs a comma.";
      }
    } else if (item.id === "comma-7") {
      const splice = /igloo\s*,\s*(?!and\b|but\b|so\b|yet\b|nor\b|for\b|as\b|because\b|since\b|while\b|when\b|where\b|which\b|who\b|although\b|though\b|singing\b)\w+/.test(s);
      if (splice) {
        hint = item.hint;
      } else if (/igloo\s+he\s+sings\b/.test(s)) {
        hint = "Separate the two complete ideas with a period, a semicolon, or a comma plus a connecting word.";
      } else {
        const fixed = /igloo\s*[;.]\s*(?:he\s+)?sings\b/.test(s)
          || /igloo\s*,\s*(?:and|but|so|yet|nor|for|as|because|since|while|when|where|which|who|although|though)\b/.test(s)
          || /igloo\s+and\s+sings\b/.test(s)
          || /igloo\s*,\s*singing\b/.test(s);
        if (!fixed) hint = item.hint;
      }
    }

    if (hint) return result(false, hint);
    const base = baselineHint(set, item, value);
    if (base) return result(false, base);
    return goodWrite(set);
  }

  function gradeWrite(set, item, value) {
    const original = String(value || "").trim();
    if (!original) return result(false, "Write a sentence first.");
    if (set.punctuation === "capitalization") return gradeCapitalization(set, item, original);
    if (set.punctuation === "comma") return gradeComma(set, item, original);
    if (hasMultipleSentences(original)) return result(false, multipleSentenceHint(set));
    if (set.punctuation === "compound") return gradeCompound(set, item, original);
    if (set.punctuation === "semicolon") return gradeSemicolon(set, item, original);
    if (set.punctuation === "dependent") return gradeDependent(set, item, original);
    if (set.punctuation === "appositive") return gradeAppositive(set, item, original);
    if (set.punctuation === "relative") return gradeRelative(set, item, original);
    return result(false, "Check the sentence against the prompt and try again.");
  }

  function gradeChoice(set, item, optionIndex) {
    const option = item.options?.[optionIndex];
    if (!option) return result(false, "Choose an answer first.");
    if (option.correct) {
      return result(true, `Strong choice. ${option.rationale} ${set.rule}`);
    }
    return result(false, `Not quite. ${option.rationale}`);
  }

  function findSetItem(itemId) {
    for (const set of GRAMMAR_SETS) {
      for (const item of set.items) {
        if (item.id === itemId) return { set, item };
      }
    }
    return null;
  }

  function evaluate(itemId, response) {
    const found = findSetItem(itemId);
    if (!found) return result(false, "Unknown prompt.");
    if (found.item.kind === "choice") {
      let index = typeof response === "number" ? response : -1;
      if (index < 0 && typeof response === "string") {
        const target = normalize(response);
        index = found.item.options.findIndex((option) => normalize(option.text) === target);
      }
      return gradeChoice(found.set, found.item, index);
    }
    return gradeWrite(found.set, found.item, String(response ?? ""));
  }

  function isChoiceSet(set) {
    return set?.format === "choice" || Boolean(set?.items?.length && set.items.every((item) => item.kind === "choice"));
  }

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(GRAMMAR_STORAGE_KEY) || "null");
      if (parsed && typeof parsed === "object" && parsed.items && typeof parsed.items === "object") {
        if (!parsed.sessions || typeof parsed.sessions !== "object") parsed.sessions = {};
        return parsed;
      }
    } catch (_) {}
    return { items: {}, sessions: {} };
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(GRAMMAR_STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function saveItemProgress(itemId, attempts, mastered, firstTry) {
    const progress = loadProgress();
    const previous = progress.items[itemId] || {};
    progress.items[itemId] = {
      attempts: Math.max(Number(previous.attempts) || 0, attempts),
      mastered: Boolean(previous.mastered || mastered),
      firstTry: Boolean(previous.firstTry || firstTry),
      lastSeen: new Date().toISOString()
    };
    saveProgress(progress);
  }

  function masteredCount(set) {
    const progress = loadProgress();
    return set.items.filter((item) => progress.items[item.id]?.mastered).length;
  }

  function setSessionScores(set) {
    const progress = loadProgress();
    const saved = progress.sessions?.[set.id];
    const total = set.items.length;
    const best = Number.isFinite(Number(saved?.best)) ? Math.max(0, Math.min(total, Number(saved.best))) : null;
    const last = Number.isFinite(Number(saved?.last)) ? Math.max(0, Math.min(total, Number(saved.last))) : null;
    return { best, last };
  }

  function recordSessionScore(set, score) {
    const progress = loadProgress();
    if (!progress.sessions || typeof progress.sessions !== "object") progress.sessions = {};
    const previous = progress.sessions[set.id] || {};
    const total = set.items.length;
    const bounded = Math.max(0, Math.min(total, Number(score) || 0));
    progress.sessions[set.id] = {
      best: Math.max(Number(previous.best) || 0, bounded),
      last: bounded,
      total,
      lastSeen: new Date().toISOString()
    };
    saveProgress(progress);
  }

  function modelAnswer(item) {
    if (item.kind === "choice") {
      return item.options.find((option) => option.correct)?.text || "";
    }
    return item.answers?.[0] || "";
  }

  function promptText(item) {
    if (item.kind === "choice") {
      return item.sentences.length ? `${item.prompt} ${item.sentences.join(" ")}` : item.prompt;
    }
    return item.sentences.join(" ");
  }

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function ensureRowStyles() {
    if (typeof document === "undefined" || document.getElementById("grammar-row-style")) return;
    const style = document.createElement("style");
    style.id = "grammar-row-style";
    style.textContent = `
      .grammar-row {
        grid-template-columns: 26px minmax(0, 1fr) minmax(170px, 220px) 92px;
        grid-template-areas: "gap main progress action";
      }
      .grammar-row .set-row-gap { grid-area: gap; }
      .grammar-row .set-main { grid-area: main; }
      .grammar-row .set-progress { grid-area: progress; }
      .grammar-row .set-start { grid-area: action; }
      .set-progress {
        display: grid;
        min-width: 0;
        gap: 5px;
      }
      .set-progress-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .set-progress-label {
        color: var(--muted);
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .06em;
        text-transform: uppercase;
      }
      .set-progress-value {
        color: var(--text);
        font-size: 18px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        letter-spacing: -.02em;
      }
      .set-progress .set-track { height: 7px; }
      .set-scores {
        margin: 0;
        color: var(--text-soft);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        line-height: 1.35;
      }
      .set-score-chip b {
        color: var(--text);
        font-weight: 700;
      }
      @media (max-width: 760px) {
        .grammar-row {
          grid-template-columns: 26px minmax(0, 1fr) auto;
          grid-template-areas:
            "gap main action"
            "gap progress progress";
          gap: 8px 10px;
          align-items: start;
        }
        .grammar-row .set-start { align-self: start; }
      }
    `;
    document.head.appendChild(style);
  }

  function createRow(set) {
    ensureRowStyles();
    const row = makeEl("article", "set-row grammar-row");
    row.dataset.grammarId = set.id;
    row.append(makeEl("span", "set-row-gap"));
    const main = makeEl("div", "set-main");
    const titleLine = makeEl("div", "set-title-line");
    titleLine.append(makeEl("h3", "set-title", set.title));
    titleLine.append(makeEl("span", "set-tag", "Grammar"));
    main.append(titleLine);
    const total = set.items.length;
    const mastered = masteredCount(set);
    const masteryPct = total ? Math.round((mastered / total) * 100) : 0;
    const itemLabel = isChoiceSet(set) ? "questions" : "prompts";
    main.append(makeEl("p", "set-meta", `${total} ${itemLabel}`));

    const progress = makeEl("div", "set-progress");
    const progressTop = makeEl("div", "set-progress-top");
    progressTop.append(makeEl("span", "set-progress-label", "Mastery"));
    progressTop.append(makeEl("strong", "set-progress-value", `${masteryPct}%`));
    const track = makeEl("div", "set-track");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", `${set.title} mastery`);
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(masteryPct));
    const fill = document.createElement("div");
    fill.style.width = `${masteryPct}%`;
    track.append(fill);
    const scores = setSessionScores(set);
    const scoreLine = makeEl("p", "set-scores");
    const bestChip = makeEl("span", "set-score-chip");
    bestChip.append(document.createTextNode("Best "), makeEl("b", null, scores.best === null ? "—" : `${scores.best}/${total}`));
    const lastChip = makeEl("span", "set-score-chip");
    lastChip.append(document.createTextNode("Last "), makeEl("b", null, scores.last === null ? "—" : `${scores.last}/${total}`));
    scoreLine.append(bestChip, document.createTextNode(" · "), lastChip);
    progress.append(progressTop, track, scoreLine);

    const action = makeEl("button", "button set-start grammar-start", "Practice");
    action.type = "button";
    action.setAttribute("aria-label", `Practice grammar: ${set.title}`);
    action.addEventListener("click", (event) => {
      event.stopPropagation();
      navigate(set.id);
    });
    row.append(main, progress, action);
    row.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, label")) return;
      navigate(set.id);
    });
    return row;
  }

  function createGroup(sets) {
    const section = makeEl("section", "set-group");
    section.dataset.book = "Grammar";
    const head = makeEl("div", "set-group-head");
    head.id = "grammar-set-group";
    head.append(makeEl("h3", "set-group-title", "Grammar"));
    head.append(makeEl("span", "set-group-meta", `${sets.length} ${sets.length === 1 ? "skill" : "skills"}`));
    section.setAttribute("aria-labelledby", head.id);
    section.append(head, ...sets.map(createRow));
    return section;
  }

  function filterSets(activeFilter, query) {
    const q = String(query || "").trim().toLowerCase();
    if (activeFilter !== "all" && activeFilter !== "Grammar") return [];
    return GRAMMAR_SETS.filter((set) => {
      if (!q) return true;
      return `${set.title} ${set.skill} ${set.description} ${set.cues.join(" ")}`.toLowerCase().includes(q);
    });
  }

  function setHash(setId) {
    const target = `#grammar/${encodeURIComponent(setId)}`;
    if (window.location.hash === target) open(setId);
    else window.location.hash = target;
  }

  function navigate(setId) {
    if (!GRAMMAR_SETS.some((set) => set.id === setId)) return;
    setHash(setId);
  }

  function hideOtherViews() {
    document.getElementById("home-view")?.setAttribute("hidden", "");
    document.getElementById("study-view")?.setAttribute("hidden", "");
  }

  function hide() {
    if (view) view.hidden = true;
  }

  function close() {
    if (window.location.hash.startsWith("#grammar")) {
      window.location.hash = "";
      return;
    }
    hide();
    window.showHome?.();
  }

  function open(setId) {
    const set = GRAMMAR_SETS.find((item) => item.id === setId);
    if (!set) return false;
    if (!initialized) init();
    if (!view) return false;
    hideOtherViews();
    view.hidden = false;
    document.title = `${set.title} · Grammar · quizzy`;
    startSession(set);
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
    return true;
  }

  function openFromHash() {
    const match = window.location.hash.match(/^#grammar\/(.+)$/);
    if (!match) return false;
    let id = "";
    try {
      id = decodeURIComponent(match[1]);
    } catch (_) {}
    return open(id);
  }

  function currentItem() {
    return currentSet?.items[currentIndex] || null;
  }

  function startSession(set) {
    currentSet = set;
    currentIndex = 0;
    currentAttempts = 0;
    currentRevealed = false;
    completed = 0;
    results = [];
    locked = false;
    selectedChoiceIndex = null;
    elements.title.textContent = set.title;
    elements.skill.textContent = set.skill;
    elements.skillNote.textContent = set.description;
    elements.result.hidden = true;
    elements.card.hidden = false;
    renderQuestion();
  }

  function updateProgress() {
    const total = currentSet ? currentSet.items.length : 0;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    const unit = isChoiceSet(currentSet) ? "Question" : "Prompt";
    elements.progressLabel.textContent = `${unit} ${Math.min(currentIndex + 1, total)} of ${total}`;
    elements.masteryLabel.textContent = `${masteredCount(currentSet)} of ${total} mastered`;
    elements.bar.style.width = `${pct}%`;
    elements.progress.setAttribute("aria-valuenow", String(completed));
    elements.progress.setAttribute("aria-valuemax", String(total));
  }

  function renderSentences(item) {
    const single = item.sentences.length === 1;
    elements.sentences.replaceChildren();
    elements.sentences.hidden = item.sentences.length === 0;
    elements.sentences.classList.toggle("single", single);
    item.sentences.forEach((sentence, index) => {
      const line = makeEl("p", "grammar-sentence");
      if (!single) line.append(makeEl("span", "grammar-number", String(index + 1)));
      line.append(makeEl("span", "grammar-sentence-text", sentence));
      elements.sentences.append(line);
    });
  }

  function renderCues() {
    elements.cues.replaceChildren();
    elements.cues.hidden = !currentSet.cues.length;
    if (!currentSet.cues.length) return;
    elements.cues.append(makeEl("span", "grammar-cue-label", "Join with"));
    currentSet.cues.forEach((cue) => {
      elements.cues.append(makeEl("span", "grammar-cue", cue));
    });
  }

  function renderChoices(item) {
    elements.choices.replaceChildren();
    item.options.forEach((option, index) => {
      const btn = makeEl("button", "option-btn grammar-choice");
      btn.type = "button";
      btn.setAttribute("aria-pressed", "false");
      btn.dataset.choiceIndex = String(index);
      const row = makeEl("div", "option-row");
      row.append(makeEl("kbd", null, String(index + 1)));
      row.append(makeEl("span", "option-text", option.text));
      btn.append(row);
      const rationale = makeEl("div", "option-rationale", option.rationale);
      rationale.hidden = true;
      btn.append(rationale);
      btn.addEventListener("click", () => selectChoice(index));
      elements.choices.append(btn);
    });
  }

  function selectChoice(index) {
    if (locked || !currentItem() || currentItem().kind !== "choice") return;
    const buttons = [...elements.choices.querySelectorAll(".grammar-choice")];
    const button = buttons[index];
    if (!button || button.disabled) return;
    selectedChoiceIndex = index;
    buttons.forEach((entry, entryIndex) => {
      const selected = entryIndex === index;
      entry.classList.toggle("selected", selected);
      entry.setAttribute("aria-pressed", String(selected));
    });
    elements.check.disabled = false;
    elements.check.textContent = currentAttempts ? "Check again" : "Check answer";
    window.QuizzySound?.select?.();
    elements.check.focus({ preventScroll: true });
  }

  function renderQuestion() {
    const item = currentItem();
    if (!item) {
      showResult();
      return;
    }
    const choice = item.kind === "choice";
    currentAttempts = 0;
    currentRevealed = false;
    locked = false;
    selectedChoiceIndex = null;
    elements.kindBadge.textContent = choice ? "Multiple choice" : "Write one";
    elements.skillBadge.textContent = currentSet.skill;
    elements.attemptLabel.textContent = "Attempt 1";
    elements.instruction.textContent = choice ? item.prompt : currentSet.instruction;
    elements.questionTitle.textContent = choice ? item.prompt : "Practice prompt";
    elements.feedback.textContent = "";
    elements.feedback.className = "grammar-feedback";
    elements.hintBox.hidden = true;
    elements.hintBox.textContent = "";
    elements.hint.textContent = "Hint";
    elements.hint.hidden = false;
    elements.model.hidden = true;
    elements.modelBox.hidden = true;
    elements.check.hidden = false;
    elements.check.disabled = true;
    elements.check.textContent = choice ? "Check answer" : "Check sentence";
    elements.next.hidden = true;
    elements.writeArea.hidden = choice;
    elements.choiceArea.hidden = !choice;
    elements.choices.replaceChildren();
    elements.input.value = "";
    elements.input.readOnly = false;
    elements.keys.textContent = choice ? "1–4 select · Enter checks" : "Enter checks";
    renderSentences(item);
    renderCues();
    if (choice) {
      renderChoices(item);
      elements.choices.querySelector(".grammar-choice")?.focus({ preventScroll: true });
    } else {
      elements.input.focus({ preventScroll: true });
    }
    updateProgress();
  }

  function showHint() {
    const item = currentItem();
    if (!item) return;
    const showing = elements.hintBox.hidden;
    elements.hintBox.hidden = !showing;
    elements.hintBox.textContent = item.hint;
    elements.hint.textContent = showing ? "Hide hint" : "Hint";
  }

  function recordResult(item, attempts, mastered, firstTry, revealed) {
    results.push({ item, attempts, mastered, firstTry, revealed });
    completed += 1;
    updateProgress();
  }

  function finishItem(item, mastered, firstTry) {
    locked = true;
    saveItemProgress(item.id, currentAttempts + 1, mastered, firstTry);
    recordResult(item, currentAttempts + 1, mastered, firstTry, currentRevealed);
    elements.check.hidden = true;
    elements.hint.hidden = true;
    elements.hintBox.hidden = true;
    elements.model.hidden = true;
    elements.modelBox.hidden = true;
    elements.next.hidden = false;
    const unit = item.kind === "choice" ? "question" : "prompt";
    elements.next.textContent = currentIndex + 1 >= currentSet.items.length ? "See results" : `Next ${unit}`;
    elements.next.focus();
    window.recordDailyAnswer?.(mastered);
  }

  function markChoiceLocked(correctIndex) {
    const buttons = [...elements.choices.querySelectorAll(".grammar-choice")];
    buttons.forEach((button, index) => {
      button.disabled = true;
      button.setAttribute("aria-disabled", "true");
      if (index === correctIndex) {
        button.classList.add("correct");
        button.classList.remove("wrong");
        const rationale = button.querySelector(".option-rationale");
        if (rationale) rationale.hidden = false;
      }
    });
  }

  function checkAnswer(event) {
    event?.preventDefault();
    if (!currentSet || locked) return;
    const item = currentItem();
    if (!item) return;

    if (item.kind === "choice") {
      if (selectedChoiceIndex === null) return;
      const option = item.options[selectedChoiceIndex];
      if (!option) return;
      const button = elements.choices.querySelector(`[data-choice-index="${selectedChoiceIndex}"]`);
      if (option.correct) {
        const firstTry = currentAttempts === 0 && !currentRevealed;
        const mastered = !currentRevealed;
        markChoiceLocked(selectedChoiceIndex);
        const outcome = gradeChoice(currentSet, item, selectedChoiceIndex);
        elements.feedback.className = "grammar-feedback good";
        elements.feedback.textContent = outcome.feedback;
        window.QuizzySound?.correct(1);
        finishItem(item, mastered, firstTry);
        return;
      }
      const wrongIndex = selectedChoiceIndex;
      currentAttempts += 1;
      currentRevealed = false;
      if (button) {
        button.classList.remove("selected");
        button.classList.add("wrong");
        button.setAttribute("aria-pressed", "false");
        button.disabled = true;
        button.setAttribute("aria-disabled", "true");
        const rationale = button.querySelector(".option-rationale");
        if (rationale) rationale.hidden = false;
      }
      selectedChoiceIndex = null;
      elements.attemptLabel.textContent = `Attempt ${currentAttempts + 1}`;
      elements.check.disabled = true;
      elements.check.textContent = "Check answer";
      elements.feedback.className = "grammar-feedback bad";
      elements.feedback.textContent = gradeChoice(currentSet, item, wrongIndex).feedback;
      window.recordDailyAnswer?.(false);
      window.QuizzySound?.wrong();
      if (currentAttempts >= 2) {
        elements.hintBox.hidden = false;
        elements.hintBox.textContent = item.hint;
        elements.hint.textContent = "Hide hint";
      }
      if (currentAttempts >= 3) elements.model.hidden = false;
      elements.choices.querySelector(".grammar-choice:not(:disabled)")?.focus({ preventScroll: true });
      return;
    }

    const value = elements.input.value.trim();
    if (!value) {
      elements.input.focus();
      return;
    }
    const outcome = gradeWrite(currentSet, item, value);
    if (outcome.correct) {
      const firstTry = currentAttempts === 0 && !currentRevealed;
      const mastered = !currentRevealed;
      elements.feedback.className = "grammar-feedback good";
      elements.feedback.textContent = outcome.feedback;
      elements.input.readOnly = true;
      window.QuizzySound?.correct(1);
      finishItem(item, mastered, firstTry);
      return;
    }

    currentAttempts += 1;
    elements.attemptLabel.textContent = `Attempt ${currentAttempts + 1}`;
    elements.check.textContent = "Check again";
    elements.feedback.className = "grammar-feedback bad";
    elements.feedback.textContent = outcome.feedback;
    window.recordDailyAnswer?.(false);
    window.QuizzySound?.wrong();
    if (currentAttempts >= 2) {
      elements.hintBox.hidden = false;
      elements.hintBox.textContent = item.hint;
      elements.hint.textContent = "Hide hint";
    }
    if (currentAttempts >= 3) elements.model.hidden = false;
    elements.input.focus();
  }

  function revealModel() {
    const item = currentItem();
    if (!item || locked) return;
    currentRevealed = true;
    locked = true;
    saveItemProgress(item.id, currentAttempts, false, false);
    recordResult(item, currentAttempts, false, false, true);
    const label = item.kind === "choice" ? "Correct answer" : "Model sentence";
    elements.modelBox.replaceChildren(
      makeEl("span", "grammar-model-label", label),
      makeEl("span", "grammar-model-text", modelAnswer(item))
    );
    elements.modelBox.hidden = false;
    elements.model.hidden = true;
    elements.check.hidden = true;
    elements.hint.hidden = true;
    elements.hintBox.hidden = true;
    if (item.kind === "choice") {
      const correctIndex = item.options.findIndex((option) => option.correct);
      markChoiceLocked(correctIndex);
      elements.choices.querySelectorAll(".grammar-choice").forEach((button) => button.classList.remove("selected"));
      selectedChoiceIndex = null;
    } else {
      elements.input.readOnly = true;
    }
    elements.feedback.className = "grammar-feedback";
    elements.feedback.textContent = item.kind === "choice"
      ? "Read why the answer is right, then carry the pattern into the next question."
      : "Read the model sentence, then carry the pattern into the next prompt.";
    elements.next.hidden = false;
    const unit = item.kind === "choice" ? "question" : "prompt";
    elements.next.textContent = currentIndex + 1 >= currentSet.items.length ? "See results" : `Next ${unit}`;
    elements.next.focus();
  }

  function nextPrompt() {
    if (!currentSet) return;
    if (currentIndex + 1 >= currentSet.items.length) {
      showResult();
      return;
    }
    currentIndex += 1;
    renderQuestion();
  }

  function showResult() {
    const total = currentSet.items.length;
    const mastered = results.filter((entry) => entry.mastered).length;
    const firstTry = results.filter((entry) => entry.firstTry).length;
    recordSessionScore(currentSet, mastered);
    elements.card.hidden = true;
    elements.result.hidden = false;
    elements.resultScore.textContent = `${mastered}/${total}`;
    elements.resultSummary.textContent = `${firstTry} of ${total} strong on the first try. ${mastered} of ${total} mastered in this session.`;
    elements.resultDetail.textContent = mastered < total
      ? "Review the prompts below, then run the set again."
      : "Every prompt is strong. Run the set again whenever you want a warm-up.";
    elements.resultMastery.textContent = `${masteredCount(currentSet)} of ${total} mastered on this device.`;
    const review = results.filter((entry) => !entry.mastered || !entry.firstTry);
    elements.missed.replaceChildren();
    if (!review.length) {
      elements.missed.append(makeEl("p", "grammar-empty-review", "No review items. Every prompt was strong on the first try."));
    } else {
      review.forEach((entry) => {
        const card = makeEl("div", "missed-item");
        card.append(makeEl("p", "missed-q", promptText(entry.item)));
        const answer = makeEl("p", "missed-a");
        answer.append(makeEl("b", null, "Model"), document.createTextNode(` ${modelAnswer(entry.item)}`));
        card.append(answer);
        card.append(makeEl("p", "missed-r", entry.revealed ? "Model shown" : `${entry.attempts} attempt${entry.attempts === 1 ? "" : "s"}`));
        elements.missed.append(card);
      });
    }
    elements.resultHeading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  }

  function restart() {
    if (!currentSet) return;
    startSession(currentSet);
    if (isChoiceSet(currentSet)) elements.choices.querySelector(".grammar-choice")?.focus({ preventScroll: true });
    else elements.input.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  }

  function modalOpen() {
    return ["finals-modal", "shop", "duel", "online-panel", "settings-panel"].some((id) => {
      const el = document.getElementById(id);
      return el && !el.hidden;
    });
  }

  function init() {
    if (initialized) return;
    view = document.getElementById("grammar-view");
    if (!view) return;
    elements = {
      title: document.getElementById("grammar-view-title"),
      skill: document.getElementById("grammar-skill"),
      skillNote: document.getElementById("grammar-skill-note"),
      progressLabel: document.getElementById("grammar-progress-label"),
      masteryLabel: document.getElementById("grammar-mastery-label"),
      progress: document.getElementById("grammar-progress"),
      bar: document.getElementById("grammar-bar"),
      card: document.getElementById("grammar-card"),
      questionTitle: document.getElementById("grammar-question-title"),
      kindBadge: document.getElementById("grammar-kind-badge"),
      skillBadge: document.getElementById("grammar-skill-badge"),
      attemptLabel: document.getElementById("grammar-attempt-label"),
      instruction: document.getElementById("grammar-instruction"),
      sentences: document.getElementById("grammar-sentences"),
      cues: document.getElementById("grammar-cues"),
      form: document.getElementById("grammar-form"),
      writeArea: document.getElementById("grammar-write-area"),
      choiceArea: document.getElementById("grammar-choice-area"),
      choices: document.getElementById("grammar-choices"),
      input: document.getElementById("grammar-answer"),
      feedback: document.getElementById("grammar-feedback"),
      hint: document.getElementById("grammar-hint"),
      hintBox: document.getElementById("grammar-hint-box"),
      model: document.getElementById("grammar-model"),
      modelBox: document.getElementById("grammar-model-box"),
      keys: document.getElementById("grammar-keys"),
      check: document.getElementById("grammar-check"),
      next: document.getElementById("grammar-next"),
      result: document.getElementById("grammar-result"),
      resultHeading: document.getElementById("grammar-result-title"),
      resultScore: document.getElementById("grammar-result-score"),
      resultSummary: document.getElementById("grammar-result-summary"),
      resultDetail: document.getElementById("grammar-result-detail"),
      resultMastery: document.getElementById("grammar-result-mastery"),
      missed: document.getElementById("grammar-missed"),
      restart: document.getElementById("grammar-restart"),
      resultBack: document.getElementById("grammar-result-back"),
      back: document.getElementById("grammar-back")
    };
    elements.form.addEventListener("submit", checkAnswer);
    elements.input.addEventListener("input", () => {
      if (locked) return;
      elements.check.disabled = !elements.input.value.trim();
      if (!elements.check.disabled) elements.check.textContent = currentAttempts ? "Check again" : "Check sentence";
    });
    elements.hint.addEventListener("click", showHint);
    elements.model.addEventListener("click", revealModel);
    elements.next.addEventListener("click", nextPrompt);
    elements.restart.addEventListener("click", restart);
    elements.resultBack.addEventListener("click", close);
    elements.back.addEventListener("click", close);
    document.addEventListener("keydown", (event) => {
      if (!view || view.hidden || modalOpen()) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const item = currentItem();
      if (!item || item.kind !== "choice") return;
      if (event.target.matches("input, textarea, select, [contenteditable='true']")) return;
      const number = parseInt(event.key, 10);
      if (number >= 1 && number <= item.options.length) {
        event.preventDefault();
        selectChoice(number - 1);
      } else if (event.key === "Enter") {
        if (event.target.closest("button")) return;
        if (!elements.check.disabled) {
          event.preventDefault();
          checkAnswer(event);
        }
      }
    });
    window.addEventListener("hashchange", () => {
      if (!window.location.hash.startsWith("#grammar/")) hide();
    });
    initialized = true;
  }

  window.QuizzyGrammar = {
    sets: GRAMMAR_SETS,
    init,
    open,
    openFromHash,
    navigate,
    hide,
    filterSets,
    createGroup,
    masteredCount,
    evaluate
  };
})();
