export type CompanyPattern = {
  id: string;
  name: string;
  summary: string;
  sections: { name: string; detail: string }[];
  timing: string;
  practice: string[];
  topics: string[];
};

export const companies: CompanyPattern[] = [
  {
    id: "tcs",
    name: "TCS",
    summary: "Campus rounds commonly mix numerical ability, reasoning, verbal ability, and a short coding section. Practice the method, then sit a timed mock.",
    timing: "A typical practice split is about 60 to 90 minutes across aptitude and coding. Confirm the current pattern from the drive notice.",
    sections: [
      { name: "Numerical ability", detail: "Percentages, ratios, time and work, and averages appear often. Accuracy matters more than long written working." },
      { name: "Reasoning", detail: "Series, coding and decoding, and blood relations are common short questions." },
      { name: "Verbal ability", detail: "Sentence completion, synonyms, and short reading checks." },
      { name: "Coding", detail: "One or two programming problems, usually on arrays, strings, or basic logic." },
    ],
    practice: ["/learn/aptitude/percentages", "/learn/aptitude/number-series", "/learn/aptitude/sentence-complete", "/learn/practice/pair-sum-sorted"],
    topics: ["two-pointers", "sliding-window", "prefix-sums"],
  },
  {
    id: "infosys",
    name: "Infosys",
    summary: "Practice sets often include quantitative aptitude, logical reasoning, verbal ability, and programming logic.",
    timing: "Plan a timed sitting of about 90 minutes for a mixed practice paper. Use the drive notice for the official split.",
    sections: [
      { name: "Quantitative aptitude", detail: "Number system, percentages, and speed questions with a clock running." },
      { name: "Logical reasoning", detail: "Syllogisms, series, and arrangement-style questions." },
      { name: "Verbal ability", detail: "Grammar choice and sentence completion." },
      { name: "Programming", detail: "Predict the output, then solve a short coding problem." },
    ],
    practice: ["/learn/aptitude/number-system", "/learn/aptitude/syllogism", "/learn/aptitude/synonyms", "/learn/practice/window-sum"],
    topics: ["sliding-window", "prefix-sums", "binary-search"],
  },
  {
    id: "wipro",
    name: "Wipro",
    summary: "A mixed paper of aptitude, written communication or verbal checks, and coding practice is a useful preparation shape.",
    timing: "Use 20 minutes for aptitude practice, then one coding problem without notes.",
    sections: [
      { name: "Aptitude", detail: "Ratio, averages, and time, speed, and distance." },
      { name: "Reasoning", detail: "Coding-decoding and number series." },
      { name: "Verbal", detail: "Synonyms, antonyms, and sentence completion." },
      { name: "Coding", detail: "Array and string problems with clear input and output." },
    ],
    practice: ["/learn/aptitude/ratio", "/learn/aptitude/coding-decoding", "/learn/aptitude/synonyms", "/learn/practice/palindrome"],
    topics: ["two-pointers", "kadane", "prefix-sums"],
  },
  {
    id: "accenture",
    name: "Accenture",
    summary: "Preparation usually covers cognitive ability, technical MCQs, coding, and a communication round.",
    timing: "Practice cognitive questions under a short clock, then one coding problem.",
    sections: [
      { name: "Cognitive ability", detail: "Quantitative, reasoning, and verbal questions in one sitting." },
      { name: "Technical", detail: "Basics of programming, data structures, and simple output questions." },
      { name: "Coding", detail: "A small number of problems, often easy to medium." },
      { name: "Communication", detail: "A spoken or written check may follow the online paper." },
    ],
    practice: ["/learn/aptitude/averages", "/learn/aptitude/blood-relations", "/learn/aptitude/data-tables", "/learn/practice/range-sum"],
    topics: ["prefix-sums", "sliding-window", "kadane"],
  },
  {
    id: "cognizant",
    name: "Cognizant",
    summary: "Campus practice often combines aptitude, reasoning, verbal ability, and programming questions.",
    timing: "Sit the free weekly mock once, then review every missed explanation.",
    sections: [
      { name: "Aptitude", detail: "Percentages, ratios, and work-rate questions." },
      { name: "Reasoning", detail: "Series, syllogisms, and coding-decoding." },
      { name: "Verbal", detail: "Sentence completion and word meaning." },
      { name: "Programming", detail: "Logic, arrays, and string checks." },
    ],
    practice: ["/learn/aptitude/time-work", "/learn/aptitude/syllogism", "/learn/aptitude/data-compare", "/learn/practice/max-subarray"],
    topics: ["kadane", "two-pointers", "sliding-window"],
  },
];

export function companyById(id: string): CompanyPattern | undefined {
  return companies.find((company) => company.id === id);
}
