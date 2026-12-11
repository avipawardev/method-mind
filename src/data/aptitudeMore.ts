import type { Reading } from "./types";

const check = (id: string, q: string, choices: string[], answer: number, why: string) => ({ id, q, choices, answer, why });

export const moreAptitude: Reading[] = [
  {
    id: "number-series",
    area: "aptitude",
    title: "Number series",
    kicker: "Logical reasoning",
    summary: "Find the rule that turns one term into the next, then use that rule once more.",
    minutes: 14,
    sections: [
      {
        h: "Look for the change, not the numbers",
        p: [
          "A series is a rule written as a list. Write the difference between neighbours first. If those differences are constant, the rule is addition. If they themselves grow by a constant, the rule is a second difference.",
          "When differences do not settle, check multiplication, squares, or two series written in one line. Odd positions and even positions often follow separate rules.",
        ],
      },
      {
        h: "A short check before you answer",
        p: [
          "Apply the rule you found to every step that is already given. A rule that fits only the last pair is not the rule of the series. Then apply it once more to produce the missing term.",
        ],
      },
    ],
    checks: [
      check("ser-1", "What comes next: 3, 6, 11, 18, 27?", ["36", "38", "37", "35"], 1, "The differences are 3, 5, 7, 9, so the next difference is 11. 27 + 11 = 38."),
      check("ser-2", "What comes next: 2, 6, 12, 20, 30?", ["40", "42", "36", "44"], 1, "Each term is n times n + 1: 1×2, 2×3, 3×4, 4×5, 5×6. The next is 6×7 = 42."),
      check("ser-3", "What comes next: 5, 11, 23, 47, 95?", ["191", "189", "190", "185"], 0, "Each term is double the previous term plus 1. 95 × 2 + 1 = 191."),
      check("ser-4", "What comes next: 4, 9, 19, 39, 79?", ["158", "159", "157", "149"], 1, "Each term is double the previous term plus 1. 79 × 2 + 1 = 159."),
    ],
  },
  {
    id: "coding-decoding",
    area: "aptitude",
    title: "Coding and decoding",
    kicker: "Logical reasoning",
    summary: "A code shifts, reverses, or replaces letters by a fixed rule. Recover the rule from the example.",
    minutes: 14,
    sections: [
      {
        h: "Compare letter by letter",
        p: [
          "Write the plain word above the coded word. If every letter moves by the same count, the code is a shift. If the order of letters is reversed and then shifted, undo the reverse first.",
          "Some codes replace each letter by its position in the alphabet, or by the opposite letter: A with Z, B with Y.",
        ],
      },
    ],
    checks: [
      check("code-1", "If CAT is coded as DBU, DOG is coded as:", ["EPH", "EPI", "DPH", "FQI"], 0, "Each letter moves one step forward. D becomes E, O becomes P, and G becomes H."),
      check("code-2", "If MANGO is coded as NBOHP, APPLE is coded as:", ["BQQMF", "BQQME", "ZOOKE", "BPPMF"], 0, "Each letter moves one step forward. A becomes B, P becomes Q, L becomes M, and E becomes F."),
      check("code-3", "If ROAD is coded as DAOR, then GAME is coded as:", ["EMAG", "EGAM", "FNBH", "MEAG"], 0, "The letters are written in reverse order. GAME reversed is EMAG."),
      check("code-4", "If A is 1 and Z is 26, the code for BAD is:", ["214", "213", "124", "241"], 0, "B is 2, A is 1, and D is 4, so the code is 214."),
    ],
  },
  {
    id: "blood-relations",
    area: "aptitude",
    title: "Blood relations",
    kicker: "Logical reasoning",
    summary: "Draw the family from the speaker outward. Gender words decide the link.",
    minutes: 14,
    sections: [
      {
        h: "Start from the person who is speaking",
        p: [
          "Write each relation as a step: parent, child, sibling, or spouse. A phrase such as 'my mother's only son' names the speaker when the speaker is male, and names a brother when the speaker is female.",
          "Do not assume a gender that the sentence does not give. If the question asks for a relation and two answers remain possible, the given facts are not enough.",
        ],
      },
    ],
    checks: [
      check("bld-1", "A man says, 'She is the daughter of my mother's only son.' The woman is his:", ["Daughter", "Sister", "Mother", "Niece"], 0, "The speaker's mother's only son is the speaker himself, if he has no brother. Her daughter is his daughter."),
      check("bld-2", "Pointing to a man, Riya says, 'He is the son of my father's only daughter.' The man is Riya's:", ["Son", "Brother", "Nephew", "Father"], 0, "Riya's father's only daughter is Riya, if she has no sister. That person's son is Riya's son."),
      check("bld-3", "A is B's brother. C is A's mother. D is C's father. How is B related to D?", ["Grandchild", "Child", "Parent", "Sibling"], 0, "C is B's mother because A and B are siblings. D is C's father, so B is D's grandchild."),
      check("bld-4", "P is the brother of Q. Q is the sister of R. R is the father of S. How is P related to S?", ["Uncle", "Father", "Brother", "Grandfather"], 0, "P, Q, and R are siblings. R is S's father, so P is S's uncle."),
    ],
  },
  {
    id: "syllogism",
    area: "aptitude",
    title: "Syllogisms",
    kicker: "Logical reasoning",
    summary: "A conclusion follows only when it is true in every case the statements allow.",
    minutes: 14,
    sections: [
      {
        h: "Draw the smallest true picture",
        p: [
          "All A are B means the A circle sits inside B. Some A are B means the circles overlap, and nothing more. No A is B means the circles stay apart.",
          "A conclusion is valid only if it holds in every drawing that satisfies the statements. If one allowed drawing breaks it, the conclusion does not follow.",
        ],
      },
    ],
    checks: [
      check("syl-1", "All pens are books. All books are papers. Which conclusion follows?", ["All pens are papers", "All papers are pens", "Some papers are not books", "No pen is a paper"], 0, "Pens sit inside books, and books sit inside papers, so every pen is a paper."),
      check("syl-2", "Some cats are dogs. All dogs are animals. Which conclusion follows?", ["Some cats are animals", "All cats are animals", "No cat is an animal", "All animals are cats"], 0, "The cats that are dogs are animals, because every dog is an animal."),
      check("syl-3", "No chair is a table. All tables are wooden. Which conclusion follows?", ["Some wooden things are not chairs", "All wooden things are tables", "No chair is wooden", "All chairs are tables"], 0, "Tables are wooden and none of them is a chair, so at least those wooden things are not chairs."),
      check("syl-4", "All roses are flowers. Some flowers are red. Which conclusion follows?", ["None of the other options must be true", "Some roses are red", "All roses are red", "No rose is red"], 0, "The red flowers may be roses or may not. The statements do not force any of the other conclusions."),
    ],
  },
  {
    id: "synonyms",
    area: "aptitude",
    title: "Synonyms and antonyms",
    kicker: "Verbal ability",
    summary: "Match the meaning in the sentence, not a word that only looks familiar.",
    minutes: 12,
    sections: [
      {
        h: "Use the word in a short sentence",
        p: [
          "A synonym can replace the word without changing the meaning. An antonym reverses it. If two choices feel close, keep the one that matches the usual sense of the word in placement questions.",
          "Prefixes often reverse meaning: un-, in-, dis-, and non-. A familiar root with the wrong prefix is a common trap.",
        ],
      },
    ],
    checks: [
      check("syn-1", "The word closest in meaning to 'brief' is:", ["Short", "Long", "Loud", "Late"], 0, "Brief means short in time or length."),
      check("syn-2", "The word opposite in meaning to 'scarce' is:", ["Abundant", "Rare", "Small", "Hidden"], 0, "Scarce means in short supply. Abundant means available in large amount."),
      check("syn-3", "The word closest in meaning to 'candid' is:", ["Frank", "Secret", "Angry", "Quiet"], 0, "Candid means open and frank."),
      check("syn-4", "The word opposite in meaning to 'expand' is:", ["Contract", "Extend", "Increase", "Widen"], 0, "Expand means grow larger. Contract means become smaller."),
    ],
  },
  {
    id: "sentence-complete",
    area: "aptitude",
    title: "Sentence completion",
    kicker: "Verbal ability",
    summary: "The missing word must fit both the grammar and the meaning of the sentence.",
    minutes: 12,
    sections: [
      {
        h: "Read the contrast words",
        p: [
          "Words such as although, but, and however signal a contrast. Words such as therefore and so signal a result. The blank should follow that signal.",
          "Check subject and verb agreement after you choose the meaning. A word with the right sense can still be the wrong form.",
        ],
      },
    ],
    checks: [
      check("sen-1", "The roads were flooded, _____ the match was postponed.", ["so", "although", "unless", "despite"], 0, "The second clause is the result of the first, so 'so' fits."),
      check("sen-2", "She studied every evening _____ she found the test easy.", ["although", "because", "so", "therefore"], 0, "Studying hard and finding the test easy is a contrast, so 'although' fits the intended meaning. The blank is followed by the easier outcome."),
      check("sen-3", "Neither of the answers _____ correct.", ["is", "are", "were", "have"], 0, "Neither takes a singular verb, so 'is' is the matching form."),
      check("sen-4", "He is senior _____ me in the team.", ["to", "than", "from", "over"], 0, "Senior is followed by 'to', not 'than'."),
    ],
  },
  {
    id: "data-tables",
    area: "aptitude",
    title: "Reading a table",
    kicker: "Data interpretation",
    summary: "Answer from the numbers in the table. Do not bring in a figure the table does not give.",
    minutes: 16,
    sections: [
      {
        h: "Sales of two shops",
        p: ["Use this table for the questions in this chapter. Values are units sold."],
        table: {
          headers: ["Month", "Shop A", "Shop B"],
          rows: [
            ["January", "40", "30"],
            ["February", "50", "45"],
            ["March", "35", "55"],
          ],
        },
      },
      {
        h: "Compare, then divide only when asked",
        p: [
          "A total is a sum of the cells the question names. A difference is one cell minus another. A percentage change is the difference divided by the earlier value, then multiplied by 100.",
        ],
      },
    ],
    checks: [
      check("dit-1", "How many units did Shop A sell across the three months?", ["125", "130", "120", "115"], 0, "40 + 50 + 35 = 125."),
      check("dit-2", "In which month did Shop B sell more than Shop A?", ["March", "January", "February", "None"], 0, "In March, Shop B sold 55 and Shop A sold 35."),
      check("dit-3", "What is the difference between Shop A and Shop B sales in February?", ["5", "10", "15", "0"], 0, "50 − 45 = 5."),
      check("dit-4", "Shop A sales from January to February rose by what percentage?", ["25%", "20%", "10%", "50%"], 0, "The rise is 10 on a base of 40. 10 / 40 × 100 = 25%."),
    ],
  },
  {
    id: "data-compare",
    area: "aptitude",
    title: "Comparing groups",
    kicker: "Data interpretation",
    summary: "A comparison uses the same unit on both sides, then states the ratio or the share.",
    minutes: 16,
    sections: [
      {
        h: "Marks of three students",
        p: ["Use this table for the questions in this chapter."],
        table: {
          headers: ["Student", "Maths", "English"],
          rows: [
            ["Asha", "80", "70"],
            ["Bala", "60", "90"],
            ["Charu", "75", "75"],
          ],
        },
      },
    ],
    checks: [
      check("dic-1", "The three totals across both subjects are:", ["All equal to 150", "Highest for Asha", "Highest for Bala", "Highest for Charu"], 0, "80 + 70 = 150, 60 + 90 = 150, and 75 + 75 = 150."),
      check("dic-2", "What is Asha's average across the two subjects?", ["75", "80", "70", "150"], 0, "(80 + 70) / 2 = 75."),
      check("dic-3", "Bala's English marks are what fraction of the English marks of all three?", ["90/235", "90/150", "60/235", "90/225"], 0, "English total is 70 + 90 + 75 = 235. Bala's share is 90/235."),
      check("dic-4", "Charu's maths marks are what percentage of Asha's maths marks?", ["93.75%", "75%", "80%", "100%"], 0, "75 / 80 × 100 = 93.75%."),
    ],
  },
];
