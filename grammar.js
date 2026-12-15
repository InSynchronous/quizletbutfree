/*
  Grammar practice for quizzy.
  The exercise format is inspired by Quill Connect; the prompts below are
  written for this app. The passive voice, fragments, capitalization, and
  comma sets draw on MX Barr's 2 English IA class slides and Pear Deck.
  Raw classroom and Quill exports stay local and ignored.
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
    ]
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
    ]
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
        "hint": "The room being cold caused the coats to stay on. Use because; add a comma if the because clause comes first."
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
        "hint": "Reading the play twice contrasts with still finding the ending confusing. Use although; add a comma if the although clause comes first."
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
        "hint": "The second sentence tells when the audience went quiet. Use when; add a comma if the when clause comes first."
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
        "hint": "The loss contrasts with all that practice. Use although; add a comma if the although clause comes first."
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
        "hint": "The second sentence tells when it happened. Use when; add a comma if the when clause comes first."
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
        "hint": "The second sentence sets a condition. Use if; add a comma if the if clause comes first."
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
        "hint": "The rain is the exception. Use unless; add a comma if the unless clause comes first."
      }
    ]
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
    ]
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
        "hint": "Use who for a person. Put the clause right after student, with no commas."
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
        "hint": "Use which or that for a thing. The clause goes right after book, with no commas."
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
        "hint": "The clause describes the chef. Use who or that right after chef."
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
        "hint": "The clause describes the bike. Use which or that right after bike."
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
        "hint": "The clause describes the café. Use which or that right after café."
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
        "hint": "The clause describes the teacher. Use who or that right after teacher."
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
        "hint": "The clause describes the notes. Use which or that right after notes."
      }
    ]
  },
  {
    "id": "grammar-passive-voice",
    "title": "Active and passive voice",
    "skill": "Active vs passive",
    "description": "Rewrite passive sentences in active voice and name who does the action.",
    "instruction": "Rewrite the sentence in active voice. Put the person or thing doing the action first and use an active verb.",
    "cues": [],
    "punctuation": "passive",
    "rule": "Active voice puts the doer first: someone does something. Passive voice uses a form of be plus a past participle.",
    "items": [
      {
        "id": "passive-1",
        "kind": "write",
        "sentences": [
          "The ball was kicked to Felix."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "Megan kicked the ball to Felix.",
          "Megan kicked the ball over to Felix.",
          "Megan kicked the ball straight to Felix."
        ],
        "hint": "The ball is not doing the kicking. Start with Megan and use the active verb kicked.",
        "passiveMarkers": [
          "was kicked"
        ]
      },
      {
        "id": "passive-2",
        "kind": "write",
        "sentences": [
          "The Halloween candy was stolen from the porch by rude children."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "Rude children stole the Halloween candy from the porch.",
          "Rude children stole the candy from the porch.",
          "Some rude children stole the Halloween candy from the porch.",
          "Rude children took the Halloween candy from the porch."
        ],
        "hint": "Start with the people who did it: rude children. Change was stolen to stole.",
        "passiveMarkers": [
          "was stolen"
        ]
      },
      {
        "id": "passive-3",
        "kind": "write",
        "sentences": [
          "Sarah was dumped by Billy because she was a real witch."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "Billy dumped Sarah because she was a real witch.",
          "Billy dumped Sarah because she was a witch.",
          "Billy dumped Sarah since she was a real witch."
        ],
        "hint": "Billy did the dumping. Start with Billy and change was dumped to dumped.",
        "passiveMarkers": [
          "was dumped"
        ]
      },
      {
        "id": "passive-4",
        "kind": "write",
        "sentences": [
          "By the time school is over, grades will have been posted for everyone."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "I will post grades by the time school is over.",
          "I will post the grades by the time school is over.",
          "By the time school is over, I will post grades.",
          "By the time school is over, I will post the grades."
        ],
        "hint": "Start with I. Change will have been posted to will post and move grades after the verb.",
        "passiveMarkers": [
          "will have been posted",
          "will be posted",
          "been posted"
        ]
      },
      {
        "id": "passive-5",
        "kind": "write",
        "sentences": [
          "At the rodeo, cattle were roped in a variety of flashy moves."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "Cowboys roped cattle in a variety of flashy moves at the rodeo.",
          "At the rodeo, cowboys roped cattle in a variety of flashy moves.",
          "Cowboys roped the cattle in a variety of flashy moves at the rodeo.",
          "At the rodeo, cowboys roped the cattle in a variety of flashy moves."
        ],
        "hint": "Use cowboys as the subject. Change were roped to roped and put the rodeo phrase where it reads smoothly.",
        "passiveMarkers": [
          "were roped"
        ]
      },
      {
        "id": "passive-6",
        "kind": "write",
        "sentences": [
          "The musicians were told to only play polka and ragtime until the stroke of midnight."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "The host told the musicians to play only polka and ragtime until the stroke of midnight.",
          "The host told the musicians to only play polka and ragtime until the stroke of midnight.",
          "The host told the musicians to play only polka and ragtime until midnight."
        ],
        "hint": "Use the host as the subject. Change were told to told and put the musicians after told.",
        "passiveMarkers": [
          "were told"
        ]
      },
      {
        "id": "passive-7",
        "kind": "write",
        "sentences": [
          "Kat’s car was robbed in the parking lot."
        ],
        "acceptedCues": [],
        "relation": "rewrite",
        "answers": [
          "Someone robbed Kat's car in the parking lot.",
          "Somebody robbed Kat's car in the parking lot.",
          "A thief robbed Kat's car in the parking lot.",
          "Thieves robbed Kat's car in the parking lot."
        ],
        "hint": "Passive voice hides who did it. Pick a subject like someone or a thief and start with that person.",
        "passiveMarkers": [
          "was robbed"
        ]
      }
    ]
  },
  {
    "id": "grammar-fragments",
    "title": "Fragments",
    "skill": "Complete sentences",
    "description": "Fix phrase fragments and dependent-clause fragments.",
    "instruction": "Rewrite the fragment as a complete sentence. Add the missing subject, verb, or independent clause.",
    "cues": [],
    "punctuation": "fragment",
    "rule": "A complete sentence has a subject and a verb and expresses a complete thought. A dependent clause needs an independent clause to finish it.",
    "items": [
      {
        "id": "fragment-1",
        "kind": "write",
        "sentences": [
          "Going to the mall."
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "She was going to the mall.",
          "He was going to the mall.",
          "They were going to the mall.",
          "We were going to the mall.",
          "I was going to the mall.",
          "She is going to the mall.",
          "They are going to the mall."
        ],
        "hint": "This phrase has no subject. Add who is going to the mall, such as she or they, and a verb like was or were."
      },
      {
        "id": "fragment-2",
        "kind": "write",
        "sentences": [
          "While Vishnu walked to the classroom"
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "While Vishnu walked to the classroom, he ate a scone.",
          "While Vishnu walked to the classroom, he ate his lunch.",
          "While Vishnu walked to the classroom, the bell rang.",
          "Vishnu walked to the classroom."
        ],
        "hint": "This dependent clause needs an independent clause. Add what happened while Vishnu walked, or remove while to make it its own sentence."
      },
      {
        "id": "fragment-3",
        "kind": "write",
        "sentences": [
          "The kind lady"
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "The kind lady helped me find my book.",
          "The kind lady is my neighbor.",
          "The kind lady lives next door.",
          "The kind lady smiled at me."
        ],
        "hint": "This phrase has no verb. Add what the kind lady did or is."
      },
      {
        "id": "fragment-4",
        "kind": "write",
        "sentences": [
          "Before Alexa found her lost dog"
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "Before Alexa found her lost dog, she made posters.",
          "Before Alexa found her lost dog, she searched the park.",
          "Before Alexa found her lost dog, she asked her neighbors for help.",
          "Alexa found her lost dog."
        ],
        "hint": "This dependent clause needs an independent clause. Add what happened before Alexa found the dog, or remove before to make it its own sentence."
      },
      {
        "id": "fragment-5",
        "kind": "write",
        "sentences": [
          "Shows no improvement or efficiency."
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "Margaret's work shows no improvement or efficiency.",
          "Her work shows no improvement or efficiency.",
          "The new plan shows no improvement or efficiency.",
          "The student's work shows no improvement or efficiency."
        ],
        "hint": "This verb needs a subject. Add who or what shows no improvement or efficiency, such as Margaret's work."
      },
      {
        "id": "fragment-6",
        "kind": "write",
        "sentences": [
          "Because it was raining."
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "Because it was raining, we stayed inside.",
          "Because it was raining, we cancelled the party.",
          "We cancelled the party because it was raining.",
          "We stayed inside because it was raining.",
          "We stayed home because it was raining."
        ],
        "hint": "This dependent clause needs an independent clause. Add what happened because it was raining, or remove because to make it its own sentence."
      },
      {
        "id": "fragment-7",
        "kind": "write",
        "sentences": [
          "A time of wonder and amazement."
        ],
        "acceptedCues": [],
        "relation": "complete",
        "answers": [
          "A time of wonder and amazement filled my mind.",
          "A time of wonder and amazement ran through my mind.",
          "The 80s were a time of wonder and amazement.",
          "It was a time of wonder and amazement."
        ],
        "hint": "This phrase has no subject or verb. Add who or what it was, or what it did."
      }
    ]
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
    ]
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
    ]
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
  let elements = {};

  const STOP_WORDS = new Set([
    "a", "an", "the", "and", "or", "but", "so", "to", "of", "in", "on", "at", "for", "with",
    "by", "from", "as", "is", "are", "was", "were", "be", "been", "being", "am", "it", "its",
    "it's", "he", "she", "they", "them", "their", "his", "her", "him", "we", "us", "you", "your",
    "i", "me", "my", "our", "this", "that", "these", "those", "had", "has", "have", "do",
    "does", "did", "will", "would", "can", "could", "should", "may", "might", "must", "not",
    "no", "still", "one", "some", "very", "much", "more", "most", "than", "then", "there",
    "here", "into", "about", "if", "unless", "when", "because", "although", "who", "which",
    "what", "while", "also", "just", "only", "didn't", "doesn't", "isn't", "wasn't", "weren't",
    "can't", "couldn't", "wouldn't", "shouldn't", "haven't", "hasn't", "hadn't"
  ]);

  const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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

  function containsCue(text, cue) {
    return new RegExp(`(^|[^a-z])${escapeRegExp(cue.toLowerCase())}(?=[^a-z]|$)`).test(text);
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

  const FINITE_WORDS = new Set([
    "am", "is", "are", "was", "were", "be", "been", "being", "has", "have", "had", "do", "does",
    "did", "will", "would", "can", "could", "should", "may", "might", "must"
  ]);
  const SUBJECT_WORDS = new Set([
    "i", "you", "he", "she", "it", "we", "they", "this", "that", "there", "someone", "somebody", "everyone", "nobody"
  ]);

  function tokenList(value) {
    return String(value || "").toLowerCase().match(/[a-z0-9']+/g) || [];
  }

  function isFragmentFix(item, normalized) {
    if (currentSet?.punctuation !== "fragment") return false;
    const source = normalize(item.sentences[0]);
    if (!source || normalized === source || !normalized.includes(source)) return false;
    const addedTokens = tokenList(normalized.replace(source, " "));
    if (addedTokens.length < 2) return false;
    const addedContent = addedTokens.filter((word) => !STOP_WORDS.has(word) && !(word.length > 4 && word.endsWith("ly")));
    const hasFinite = addedTokens.some((word) => FINITE_WORDS.has(word));
    const hasSubject = addedTokens.some((word) => SUBJECT_WORDS.has(word));
    if (!addedContent.length && !hasFinite) return false;
    return hasFinite || addedContent.length >= 2 || (hasSubject && addedContent.length >= 1);
  }

  function capitalizationHint(item, value) {
    const original = String(value || "")
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .trim();
    if (!original) return "";
    if (/^["']*[a-z]/.test(original)) return "Start the sentence with a capital letter.";
    const boundary = /([.!?])\s+([a-z][a-z'’-]*)/g;
    let match;
    while ((match = boundary.exec(original))) {
      const before = original.slice(0, match.index);
      if (/\b(?:mr|mrs|ms|mx|dr|st)$/i.test(before)) continue;
      return `Capitalize "${match[2]}" after the sentence ending.`;
    }
    if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(original)) return "Capitalize the pronoun I.";
    for (const word of item.requiredCaps || []) {
      const re = new RegExp(`\\b${escapeRegExp(word)}\\b`, "gi");
      const found = original.match(re) || [];
      if (found.length && found.some((entry) => entry !== word)) return `Check the capitalization of "${word}".`;
    }
    return item.hint;
  }

  function stemWord(word) {
    let value = String(word || "").replace(/'s$/, "");
    if (value.length > 5 && value.endsWith("ing")) return value.slice(0, -3);
    if (value.length > 4 && value.endsWith("ies")) return `${value.slice(0, -3)}y`;
    if (value.length > 3 && value.endsWith("s") && !value.endsWith("ss")) return value.slice(0, -1);
    return value;
  }

  function contentWords(text) {
    const words = normalize(text).match(/[a-z0-9']+/g) || [];
    return words.filter((word) => word.length > 1 && !STOP_WORDS.has(word));
  }

  function missingIdeaHint(item, normalized) {
    const responseStems = new Set((normalized.match(/[a-z0-9']+/g) || []).map(stemWord));
    let best = null;
    item.sentences.forEach((sentence, index) => {
      const words = contentWords(sentence);
      if (!words.length) return;
      const missing = words.filter((word) => !responseStems.has(stemWord(word)));
      if (!missing.length) return;
      const ratio = missing.length / words.length;
      if (!best || missing.length > best.missing.length || (missing.length === best.missing.length && ratio > best.ratio)) {
        best = { index, sentence, words, missing, ratio };
      }
    });
    if (!best) return null;
    const total = best.words.length;
    const fullyMissing = best.missing.length === total;
    const meaningfulGap = fullyMissing || best.missing.length >= 2 || (total <= 2 && best.missing.length >= 1);
    if (!meaningfulGap) return null;
    return `Keep the idea from sentence ${best.index + 1}: "${best.sentence}"`;
  }

  function separateSentencesHint(item, normalized) {
    if (item.sentences.length < 2) return null;
    const first = normalize(item.sentences[0]);
    const second = normalize(item.sentences[1]);
    if (normalized.includes(`${first}.`) || normalized.includes(`${second}.`) || normalized === `${first} ${second}`) {
      return "This is still two sentences. Join them into one sentence with the right connecting word.";
    }
    return null;
  }

  function analyze(item, value) {
    const normalized = normalize(value);
    if (!normalized) return "";

    if (currentSet.punctuation === "capitalization") {
      return capitalizationHint(item, value);
    }

    const separate = separateSentencesHint(item, normalized);
    if (separate) return separate;

    if (currentSet.punctuation === "passive") {
      const marker = (item.passiveMarkers || []).find((phrase) => normalized.includes(phrase));
      if (marker) return "That still uses passive voice. Put the person doing the action first and use an active verb.";
    }

    const relationHint = missingIdeaHint(item, normalized);
    if (relationHint) return relationHint;

    if (currentSet.punctuation === "passive") return item.hint;

    if (currentSet.punctuation === "fragment") {
      const source = normalize(item.sentences[0]);
      if (normalized === source) return `This is still a fragment. ${item.hint}`;
      if (normalized.includes(source)) return `This is still a fragment. Add a subject, a verb, or an independent clause.`;
      return `Keep the fragment's words and turn it into a complete sentence. ${item.hint}`;
    }

    if (currentSet.punctuation === "comma") {
      return item.hint;
    }

    const accepted = item.acceptedCues || [];
    const allCues = currentSet.cues || [];
    const usedCues = allCues.filter((cue) => containsCue(normalized, cue));

    if (accepted.length) {
      const cue = accepted.find((candidate) => usedCues.includes(candidate));
      if (!cue) {
        if (usedCues.length) return `${relationText(item.relation)} Use ${cueList(accepted)} to join the ideas instead.`;
        return `Use ${cueList(accepted)} to connect the two ideas.`;
      }

      if (currentSet.punctuation === "semicolon") {
        const index = normalized.indexOf(cue);
        const before = normalized.slice(0, index);
        const after = normalized.slice(index + cue.length);
        if (!before.includes(";")) return `Put a semicolon before ${cue}.`;
        if (!/^\s*,/.test(after)) return `Add a comma after ${cue}.`;
      }

      if (currentSet.punctuation === "compound") {
        const index = normalized.indexOf(cue);
        if (!normalized.slice(0, index).trimEnd().endsWith(",")) {
          return `Put a comma before ${cue} when it joins two complete ideas.`;
        }
      }

      if (currentSet.punctuation === "dependent") {
        const opening = new RegExp(`^${escapeRegExp(cue)}\\b`).test(normalized);
        if (opening && !normalized.includes(",")) {
          return `Add a comma after the opening ${cue} clause.`;
        }
        if (!opening && normalized.includes(`, ${cue}`)) {
          return `No comma is needed before ${cue} when the dependent clause comes second.`;
        }
      }

      if (currentSet.punctuation === "relative") {
        if (normalized.includes(",")) {
          return "Leave out the commas. The relative clause is needed to identify the noun.";
        }
        return "The joining word is close. Put the relative clause right after the noun it describes.";
      }
    }

    if (currentSet.punctuation === "appositive") {
      const commas = (normalized.match(/,/g) || []).length;
      if (commas === 0) return "An appositive needs commas around it. When it starts the sentence, use one comma after it.";
      if (commas === 1) return "Check the commas around the appositive. In the middle of a sentence it needs one on each side.";
    }

    if (currentSet.punctuation === "compound") {
      return "That's close. Check the word order and keep both ideas in one sentence.";
    }
    if (currentSet.punctuation === "semicolon") {
      return "That's close. Check the words around the transition and keep both ideas in one sentence.";
    }
    if (currentSet.punctuation === "dependent") {
      return "That's close. Check the word order and whether the dependent clause needs a comma.";
    }
    return "That's close. Check the word order and compare it with the hint.";
  }

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(GRAMMAR_STORAGE_KEY) || "null");
      if (parsed && typeof parsed === "object" && parsed.items && typeof parsed.items === "object") return parsed;
    } catch (_) {}
    return { items: {} };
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

  function modelAnswer(item) {
    return item.answers?.[0] || "";
  }

  function promptText(item) {
    return item.sentences.join(" ");
  }

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createRow(set) {
    const row = makeEl("article", "set-row grammar-row");
    row.dataset.grammarId = set.id;
    row.append(makeEl("span", "set-row-gap"));
    const main = makeEl("div", "set-main");
    const titleLine = makeEl("div", "set-title-line");
    titleLine.append(makeEl("h3", "set-title", set.title));
    titleLine.append(makeEl("span", "set-tag", "Grammar"));
    main.append(titleLine);
    const mastered = masteredCount(set);
    main.append(makeEl("p", "set-meta", `${set.items.length} prompts · ${mastered} of ${set.items.length} mastered`));
    const action = makeEl("button", "button set-start grammar-start", "Practice");
    action.type = "button";
    action.setAttribute("aria-label", `Practice grammar: ${set.title}`);
    action.addEventListener("click", (event) => {
      event.stopPropagation();
      navigate(set.id);
    });
    row.append(main, action);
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
    elements.progressLabel.textContent = `Prompt ${Math.min(currentIndex + 1, total)} of ${total}`;
    elements.masteryLabel.textContent = `${masteredCount(currentSet)} of ${total} mastered`;
    elements.bar.style.width = `${pct}%`;
    elements.progress.setAttribute("aria-valuenow", String(completed));
    elements.progress.setAttribute("aria-valuemax", String(total));
  }

  function renderSentences(item) {
    const single = item.sentences.length === 1;
    elements.sentences.replaceChildren();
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
    if (!currentSet.cues.length) return;
    elements.cues.append(makeEl("span", "grammar-cue-label", "Join with"));
    currentSet.cues.forEach((cue) => {
      elements.cues.append(makeEl("span", "grammar-cue", cue));
    });
  }

  function renderQuestion() {
    const item = currentItem();
    if (!item) {
      showResult();
      return;
    }
    currentAttempts = 0;
    currentRevealed = false;
    locked = false;
    elements.kindBadge.textContent = "Write one";
    elements.skillBadge.textContent = currentSet.skill;
    elements.attemptLabel.textContent = "Attempt 1";
    elements.instruction.textContent = currentSet.instruction;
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
    elements.check.textContent = "Check sentence";
    elements.next.hidden = true;
    elements.writeArea.hidden = false;
    elements.input.value = "";
    elements.input.readOnly = false;
    elements.keys.textContent = "Enter checks";
    renderSentences(item);
    renderCues();
    elements.input.focus({ preventScroll: true });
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
    elements.next.textContent = currentIndex + 1 >= currentSet.items.length ? "See results" : "Next prompt";
    elements.next.focus();
    window.recordDailyAnswer?.(mastered);
  }

  function checkAnswer(event) {
    event?.preventDefault();
    if (!currentSet || locked) return;
    const item = currentItem();
    if (!item) return;

    const value = elements.input.value.trim();
    if (!value) {
      elements.input.focus();
      return;
    }
    const normalized = normalize(value);
    const normalizedCase = normalizeCase(value);
    const accepted = (item.answers || []).map((answer) => currentSet.caseSensitive ? normalizeCase(answer) : normalize(answer));
    const matchesAnswer = currentSet.caseSensitive ? accepted.includes(normalizedCase) : accepted.includes(normalized);
    if (matchesAnswer || isFragmentFix(item, normalized)) {
      const firstTry = currentAttempts === 0 && !currentRevealed;
      const mastered = !currentRevealed;
      elements.feedback.className = "grammar-feedback good";
      elements.feedback.textContent = `Strong sentence. ${currentSet.rule}`;
      elements.input.readOnly = true;
      window.QuizzySound?.correct(1);
      finishItem(item, mastered, firstTry);
      return;
    }

    currentAttempts += 1;
    elements.attemptLabel.textContent = `Attempt ${currentAttempts + 1}`;
    elements.check.textContent = "Check again";
    elements.feedback.className = "grammar-feedback bad";
    elements.feedback.textContent = analyze(item, value);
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
    elements.modelBox.replaceChildren(
      makeEl("span", "grammar-model-label", "Model sentence"),
      makeEl("span", "grammar-model-text", modelAnswer(item))
    );
    elements.modelBox.hidden = false;
    elements.model.hidden = true;
    elements.check.hidden = true;
    elements.hint.hidden = true;
    elements.hintBox.hidden = true;
    elements.input.readOnly = true;
    elements.feedback.className = "grammar-feedback";
    elements.feedback.textContent = "Read the model sentence, then carry the pattern into the next prompt.";
    elements.next.hidden = false;
    elements.next.textContent = currentIndex + 1 >= currentSet.items.length ? "See results" : "Next prompt";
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
    const mastered = results.filter((result) => result.mastered).length;
    const firstTry = results.filter((result) => result.firstTry).length;
    elements.card.hidden = true;
    elements.result.hidden = false;
    elements.resultScore.textContent = `${mastered}/${total}`;
    elements.resultSummary.textContent = `${firstTry} of ${total} strong on the first try. ${mastered} of ${total} mastered in this session.`;
    elements.resultDetail.textContent = mastered < total
      ? "Review the prompts below, then run the set again."
      : "Every prompt is strong. Run the set again whenever you want a warm-up.";
    elements.resultMastery.textContent = `${masteredCount(currentSet)} of ${total} mastered on this device.`;
    const review = results.filter((result) => !result.mastered || !result.firstTry);
    elements.missed.replaceChildren();
    if (!review.length) {
      elements.missed.append(makeEl("p", "grammar-empty-review", "No review items. Every prompt was strong on the first try."));
    } else {
      review.forEach((result) => {
        const card = makeEl("div", "missed-item");
        card.append(makeEl("p", "missed-q", promptText(result.item)));
        const answer = makeEl("p", "missed-a");
        answer.append(makeEl("b", null, "Model"), document.createTextNode(` ${modelAnswer(result.item)}`));
        card.append(answer);
        card.append(makeEl("p", "missed-r", result.revealed ? "Model shown" : `${result.attempts} attempt${result.attempts === 1 ? "" : "s"}`));
        elements.missed.append(card);
      });
    }
    elements.resultHeading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  }

  function restart() {
    if (!currentSet) return;
    startSession(currentSet);
    elements.input.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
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
      kindBadge: document.getElementById("grammar-kind-badge"),
      skillBadge: document.getElementById("grammar-skill-badge"),
      attemptLabel: document.getElementById("grammar-attempt-label"),
      instruction: document.getElementById("grammar-instruction"),
      sentences: document.getElementById("grammar-sentences"),
      cues: document.getElementById("grammar-cues"),
      form: document.getElementById("grammar-form"),
      writeArea: document.getElementById("grammar-write-area"),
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
    masteredCount
  };
})();
