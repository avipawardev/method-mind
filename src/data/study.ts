import type { CourseCard, Puzzle, Reading } from "./types";
import { moreAptitude } from "./aptitudeMore";

const check = (
  id: string,
  q: string,
  choices: string[],
  answer: number,
  why: string,
) => ({ id, q, choices, answer, why });

const readingBase: Reading[] = [
  {
    id: "oop",
    area: "domain",
    title: "Objects: organising behaviour",
    kicker: "Foundations of OOP",
    summary: "The code can be correct and still be impossible to change. Objects are a way to keep data and the rules for that data together.",
    minutes: 16,
    sections: [
      {
        h: "The problem is organisation",
        p: [
          "A small script can keep every variable in one place. Then the program grows: a due date is checked in three functions, a name is formatted in five, and a bug fix has to be repeated by hand. Nothing failed to compile. The knowledge was scattered.",
          "An object is a value that carries its data and the operations that are allowed to change that data. Callers ask the object to do the work. They do not reach in and rewrite its fields from every direction.",
        ],
      },
      {
        h: "A library card, not a pile of variables",
        p: [
          "A library tracks copies of books. Each copy has an id, a title, and whether it is on the shelf. Checking a book out is not “set onShelf to false” written in twelve screens. It is one method, borrow(), which refuses the request when the copy is already out.",
          "That method is the rule living next to the data. Adding a renewal limit later means editing borrow and renew, not hunting through the whole program.",
        ],
        code: "class Copy {\n  constructor(id, title) {\n    this.id = id;\n    this.title = title;\n    this.onShelf = true;\n  }\n  borrow() {\n    if (!this.onShelf) return false;\n    this.onShelf = false;\n    return true;\n  }\n}",
      },
      {
        h: "Four words, after the picture",
        p: [
          "Encapsulation: the data and the allowed operations stay together, and callers use the operations. Abstraction: the caller needs “borrow this copy”, not the bookkeeping inside. Inheritance: a ReferenceCopy can reuse Copy and refuse to be borrowed. Polymorphism: a screen can call borrow() on any copy and the right rule runs.",
          "Memorising the four words before you have a messy program to tidy does very little. Use them as names for moves you have already felt.",
        ],
      },
    ],
    checks: [
      check(
        "oop-1",
        "A function in three different files sets onShelf = false. What is the likely design problem?",
        [
          "The language has no booleans",
          "The rule for borrowing is copied instead of living in one place",
          "Objects cannot store booleans",
          "The title should be a number",
        ],
        1,
        "The rule is real, but it is duplicated. One method makes the next change a single edit.",
      ),
      check(
        "oop-2",
        "Which request matches encapsulation?",
        [
          "Any file may assign copy.onShelf = false",
          "Callers use copy.borrow(), which applies the rule",
          "Store the shelf flag in a global variable",
          "Delete the data and keep only functions",
        ],
        1,
        "Encapsulation puts the rule next to the data and asks callers to go through it.",
      ),
    ],
  },
  {
    id: "sql",
    area: "domain",
    title: "Asking questions with SQL",
    kicker: "SQL",
    summary: "A table is a set of rows. SQL names the rows you want back.",
    minutes: 14,
    sections: [
      {
        h: "Rows and columns",
        p: [
          "Picture a table students with columns id, name, and city. Each student is one row. A query does not tell the database how to loop. It describes the result.",
          "SELECT name FROM students WHERE city = 'Pune'; asks for the name column of rows whose city is Pune. The semicolon ends the statement.",
        ],
        code: "SELECT name\nFROM students\nWHERE city = 'Pune';",
      },
      {
        h: "JOIN matches rows across tables",
        p: [
          "A second table enrolments might store student_id and course. A join builds a wider row by matching enrolments.student_id to students.id.",
          "Write the question in your note before you look at a reference query: which tables, which columns, which filter, which match.",
        ],
        code: "SELECT students.name, enrolments.course\nFROM students\nJOIN enrolments ON enrolments.student_id = students.id\nWHERE enrolments.course = 'DSA';",
      },
    ],
    checks: [
      check(
        "sql-1",
        "What does WHERE do?",
        [
          "It creates a table",
          "It keeps only the rows that match the condition",
          "It sorts by the primary key",
          "It deletes duplicates automatically",
        ],
        1,
        "WHERE filters rows. SELECT chooses columns from the rows that remain.",
      ),
      check(
        "sql-2",
        "Why JOIN students to enrolments?",
        [
          "SQL allows only one table in a database",
          "The course lives on a different table, matched by the student id",
          "JOIN sorts the names",
          "It converts text into numbers",
        ],
        1,
        "The fact you want is split across tables. JOIN stitches matching rows together.",
      ),
    ],
  },
  {
    id: "dbms",
    area: "domain",
    title: "How a database keeps facts straight",
    kicker: "DBMS",
    summary: "Keys, relationships, and a simple idea of normal form.",
    minutes: 12,
    sections: [
      {
        h: "A key identifies a row",
        p: [
          "A primary key is a column, or a set of columns, that is unique for every row and never empty. student.id can be a primary key. student.name cannot, because two people can share a name.",
          "A foreign key is a column that points at a primary key in another table. enrolments.student_id points at students.id. The database can refuse an enrolment for a student who does not exist.",
        ],
      },
      {
        h: "Do not store the same fact in two writable places",
        p: [
          "If every enrolment row also stores the student’s city, a move to a new city has to be edited on every enrolment. Store the city once, on the student, and join when you need it.",
          "That is the practical core of normalisation: one fact, one home. You still denormalise later for speed, on purpose, when you can name the cost.",
        ],
      },
    ],
    checks: [
      check(
        "db-1",
        "Which column is a safe primary key for students?",
        ["name", "city", "id, unique and required", "course"],
        2,
        "A primary key must identify exactly one row. Names and cities repeat.",
      ),
      check(
        "db-2",
        "City is copied onto every enrolment row. What goes wrong when the student moves?",
        [
          "The primary key changes type",
          "Every copied city has to be updated or the rows disagree",
          "JOIN stops working",
          "SQL cannot filter on city",
        ],
        1,
        "Duplicated facts drift apart. Keep the city on the student and join it.",
      ),
    ],
  },
  {
    id: "os",
    area: "domain",
    title: "Programs, processes, and memory",
    kicker: "Operating systems",
    summary: "The operating system is what lets many programs share one machine.",
    minutes: 12,
    sections: [
      {
        h: "A process is a running program",
        p: [
          "A program is the file on disk. A process is that program in motion: it has memory, open files, and a place in the CPU schedule. You can run two processes from one program.",
          "The operating system switches the CPU among runnable processes so each gets a turn. That switch is fast enough that they appear to run together.",
        ],
      },
      {
        h: "Memory is not one shared notebook",
        p: [
          "Each process is given its own address space. A variable at address 100 in your practice runner is not the variable at address 100 in your browser tab’s other process. The OS and the hardware translate those addresses.",
          "A stack frame holds a function’s local variables and disappears when the function returns. A heap allocation lives until you free it or the process ends. Recursion that never hits a base case grows the stack until the process is stopped.",
        ],
      },
    ],
    checks: [
      check(
        "os-1",
        "What is a process?",
        [
          "A source file that has never been run",
          "A running program with its own memory and schedule",
          "A column in a database",
          "A CSS class",
        ],
        1,
        "The file is the program. The process is the running instance.",
      ),
      check(
        "os-2",
        "A recursive function never reaches its base case. Which resource grows until failure?",
        ["The database", "The call stack", "The primary key", "The browser history"],
        1,
        "Each call adds a stack frame. Without a return, the stack runs out of room.",
      ),
    ],
  },
  {
    id: "networks",
    area: "domain",
    title: "From the browser to a server",
    kicker: "Computer networks",
    summary: "What happens between a click and the page you see.",
    minutes: 12,
    sections: [
      {
        h: "A request has an address and a path",
        p: [
          "A URL names a scheme (https), a host (the site), and a path (which page or action). The browser asks DNS for the host’s IP address, then opens a connection and sends an HTTP request.",
          "The server answers with a status and a body. 200 means the body is the successful result. 404 means that path is not there. 500 means the server failed while handling it.",
        ],
      },
      {
        h: "This site does not need that round trip for practice",
        p: [
          "MethodMind’s JavaScript practice checker runs in your browser, in a worker. Signing in saves your notes and progress to your account. The network story above is the path that save takes.",
        ],
      },
    ],
    checks: [
      check(
        "net-1",
        "What is DNS for, in the story above?",
        [
          "It runs your solve function",
          "It turns the host name into an IP address",
          "It stores your notes",
          "It checks bracket matching",
        ],
        1,
        "The host name is for people. The network connection uses an IP address.",
      ),
      check(
        "net-2",
        "Which status means the path was not found?",
        ["200", "301", "404", "500"],
        2,
        "404 is the client asking for something the server does not have. 500 is the server failing on a path it tried to handle.",
      ),
    ],
  },
  {
    id: "number-system",
    area: "aptitude",
    title: "Number system",
    kicker: "Quant aptitude",
    summary: "Divisibility, factors, and the habits behind later percentage and ratio questions.",
    minutes: 18,
    sections: [
      {
        h: "Divisibility you can see",
        p: [
          "These tests tell you whether a divisor goes in evenly, without doing the full division. They are tools for factors, HCF, and LCM, not trivia.",
        ],
        table: {
          headers: ["Divisor", "Rule"],
          rows: [
            ["2", "The last digit is even: 0, 2, 4, 6, or 8."],
            ["3", "The sum of the digits is divisible by 3."],
            ["4", "The last two digits form a number divisible by 4."],
            ["5", "The last digit is 0 or 5."],
            ["6", "The number is divisible by both 2 and 3."],
            ["8", "The last three digits form a number divisible by 8."],
            ["9", "The sum of the digits is divisible by 9."],
            ["11", "Alternating sum of digits is a multiple of 11, including 0."],
          ],
        },
      },
      {
        h: "Factors and multiples",
        p: [
          "A factor divides the number exactly. A multiple is the number times an integer. HCF is the greatest factor two numbers share. LCM is the least positive integer that is a multiple of both.",
          "For two numbers, HCF × LCM = the product of the numbers. Use that to check arithmetic.",
        ],
      },
    ],
    checks: [
      check(
        "ns-1",
        "Is 572 divisible by 4?",
        ["No, because 5 + 7 + 2 = 14", "Yes, because 72 is divisible by 4", "Only if it is even", "No, because it does not end in 4"],
        1,
        "The last two digits are 72, and 72 / 4 = 18.",
      ),
      check(
        "ns-2",
        "Which number is divisible by 9?",
        ["281", "540", "73", "100"],
        1,
        "5 + 4 + 0 = 9, which is divisible by 9. The others have digit sums 11, 10, and 1.",
      ),
      check(
        "ns-3",
        "HCF(12, 18) is 6. What is LCM(12, 18)?",
        ["6", "36", "216", "24"],
        1,
        "HCF × LCM = 12 × 18 = 216, so LCM = 216 / 6 = 36.",
      ),
      check(
        "ns-4",
        "A number is divisible by 6 when:",
        [
          "It ends in 6",
          "It is divisible by 2 and by 3",
          "Its digits sum to 6",
          "It is divisible by 12",
        ],
        1,
        "6 = 2 × 3 and those factors are coprime, so both tests are required and together they are enough.",
      ),
    ],
  },
  {
    id: "percentages",
    area: "aptitude",
    title: "Percentages",
    kicker: "Quant aptitude",
    summary: "A percentage is a fraction with denominator 100.",
    minutes: 12,
    sections: [
      {
        h: "Convert, then compute",
        p: [
          "x% of y is (x / 100) × y. An increase of p% multiplies by (100 + p) / 100. A decrease of p% multiplies by (100 - p) / 100.",
          "Successive changes multiply. Up 10% and then down 10% is × 1.1 × 0.9 = 0.99, a 1% loss, not a return to the start.",
        ],
      },
    ],
    checks: [
      check(
        "pct-1",
        "What is 15% of 240?",
        ["24", "36", "15", "40"],
        1,
        "0.15 × 240 = 36.",
      ),
      check(
        "pct-2",
        "A price rises 10% and then falls 10%. The final price is:",
        ["The original price", "1% below the original", "1% above the original", "20% below"],
        1,
        "1.1 × 0.9 = 0.99, so the result is 1% lower than the start.",
      ),
      check(
        "pct-3",
        "A score of 45 out of 60 is what percent?",
        ["45%", "60%", "75%", "90%"],
        2,
        "45 / 60 = 0.75 = 75%.",
      ),
    ],
  },
  {
    id: "ratio",
    area: "aptitude",
    title: "Ratio and proportion",
    kicker: "Quant aptitude",
    summary: "A ratio is a comparison. A proportion says two ratios are equal.",
    minutes: 12,
    sections: [
      {
        h: "Share a quantity in a ratio",
        p: [
          "To split 200 in the ratio 2 : 3, add the parts (5) and give each side its fraction: 2/5 × 200 = 80 and 3/5 × 200 = 120.",
          "If a : b = 2 : 3 and b : c = 4 : 5, rewrite them with a common b. b is 3 and also 4, so use 12: a : b : c = 8 : 12 : 15.",
        ],
      },
    ],
    checks: [
      check(
        "ratio-1",
        "Split 200 in the ratio 2 : 3. The larger share is:",
        ["80", "100", "120", "150"],
        2,
        "3/5 of 200 is 120.",
      ),
      check(
        "ratio-2",
        "a : b = 2 : 3 and b : c = 4 : 5. What is a : c?",
        ["2 : 5", "8 : 15", "6 : 5", "4 : 3"],
        1,
        "a : b : c = 8 : 12 : 15, so a : c = 8 : 15.",
      ),
    ],
  },
  {
    id: "time-work",
    area: "aptitude",
    title: "Time and work",
    kicker: "Quant aptitude",
    summary: "Rates add when people work together.",
    minutes: 12,
    sections: [
      {
        h: "Work per day",
        p: [
          "If A finishes a job in 6 days, A’s rate is 1/6 of the job per day. If B finishes in 3 days, B’s rate is 1/3 per day. Together they finish 1/6 + 1/3 = 1/2 of the job per day, so the job takes 2 days.",
          "Always convert “days to finish” into a fraction of the job before you add people.",
        ],
      },
    ],
    checks: [
      check(
        "work-1",
        "A finishes in 6 days, B in 3 days. Working together, how long for one job?",
        ["4.5 days", "9 days", "2 days", "1 day"],
        2,
        "1/6 + 1/3 = 1/2 job per day, so the job takes 2 days.",
      ),
      check(
        "work-2",
        "A machine completes 1/4 of a job per hour. How many hours for the whole job?",
        ["4", "1/4", "8", "2"],
        0,
        "Time is 1 divided by the rate: 1 / (1/4) = 4 hours.",
      ),
    ],
  },
  {
    id: "averages",
    area: "aptitude",
    title: "Averages",
    kicker: "Quant aptitude",
    summary: "The mean is the total divided by the count.",
    minutes: 10,
    sections: [
      {
        h: "Change the total, then divide",
        p: [
          "If 5 scores average 80, the total is 400. A sixth score of 92 makes the total 492, and the new average is 492 / 6 = 82.",
          "Weighted average uses the weights as the counts. Two tests worth 40 and 60 with scores 70 and 90 average (40×70 + 60×90) / 100 = 82.",
        ],
      },
    ],
    checks: [
      check(
        "avg-1",
        "Five numbers average 80. A sixth number is 92. The new average is:",
        ["86", "82", "80", "92"],
        1,
        "Total 400 + 92 = 492. 492 / 6 = 82.",
      ),
      check(
        "avg-2",
        "Weights 40 and 60, scores 70 and 90. The weighted average is:",
        ["80", "82", "85", "90"],
        1,
        "(2800 + 5400) / 100 = 82.",
      ),
    ],
  },
  {
    id: "speed-distance",
    area: "aptitude",
    title: "Time, speed, and distance",
    kicker: "Quant aptitude",
    summary: "Distance = speed × time, with the units kept honest.",
    minutes: 10,
    sections: [
      {
        h: "One equation, consistent units",
        p: [
          "Speed in km/h times time in hours gives kilometres. If the time is in minutes, convert it first. 90 km/h for 20 minutes is 90 × (1/3) = 30 km.",
          "Average speed over two equal distances is the harmonic mean, not the arithmetic mean. Out at 40 and back at 60, over the same road, averages 2×40×60 / (40+60) = 48 km/h.",
        ],
      },
    ],
    checks: [
      check(
        "spd-1",
        "90 km/h for 20 minutes covers:",
        ["90 km", "30 km", "45 km", "18 km"],
        1,
        "20 minutes is 1/3 of an hour. 90 / 3 = 30 km.",
      ),
      check(
        "spd-2",
        "Equal distances at 40 km/h and 60 km/h. The average speed is:",
        ["50 km/h", "48 km/h", "100 km/h", "45 km/h"],
        1,
        "Equal distances use the harmonic mean: 2×40×60 / 100 = 48.",
      ),
    ],
  },
];

export const readings: Reading[] = [...readingBase, ...moreAptitude];

export const puzzles: Puzzle[] = [
  {
    id: "bottles",
    title: "1000 bottles, one test round",
    minutes: 12,
    prompt:
      "You have 1000 bottles. Exactly one is poisoned. A test strip can be dipped in any mixture of bottles and gives a yes-or-no result the next morning. You have one morning: every strip is used once, together. What is the smallest number of strips that can identify the poisoned bottle?",
    scene: "Each strip is one bit. The pattern of which strips react is a binary number.",
    choices: ["10", "100", "500", "1"],
    answer: 0,
    explanation: [
      "Number the bottles from 0 to 999. Ten bits can represent every number up to 1023, which covers 1000 bottles.",
      "Strip i is dipped into every bottle whose number has bit i set. In the morning, the pattern of positive strips is the binary number of the poisoned bottle.",
      "Nine strips only distinguish 512 bottles, so 10 is the minimum.",
    ],
  },
  {
    id: "coins",
    title: "Nine coins, one heavier",
    minutes: 8,
    prompt:
      "Nine coins look identical. Eight weigh the same and one is heavier. A balance scale tells you which side is heavier, or that they match. What is the fewest weighings that guarantee you find the heavy coin?",
    scene: "Each weighing has three outcomes: left, right, or balance. Three outcomes split the remaining possibilities into three groups.",
    choices: ["2", "3", "4", "8"],
    answer: 0,
    explanation: [
      "Divide the coins into three groups of three. Weigh two groups against each other.",
      "If one side is heavier, the heavy coin is in that group of three. If they balance, it is in the group you did not weigh.",
      "Repeat on the remaining three: weigh two of them. The heavier is the answer, or the third coin is heavy if they balance. Two weighings always finish the job. One weighing has only three outcomes and cannot distinguish nine coins.",
    ],
  },
  {
    id: "locks",
    title: "Three switches, one lamp",
    minutes: 8,
    prompt:
      "Three switches are downstairs. One of them controls a lamp upstairs. The other two do nothing. You may flip switches as you like, then you may walk upstairs once. How do you decide which switch controls the lamp?",
    scene: "The lamp can be on, off and cold, or off and warm. That is three states, one per switch.",
    choices: [
      "You cannot, one visit only shows on or off",
      "Turn the first on for a few minutes, turn it off, turn the second on, then go upstairs",
      "Turn all three on and hope",
      "Label them and come back tomorrow",
    ],
    answer: 1,
    explanation: [
      "A lamp that is merely on or off has two states, and three switches cannot be separated by two states.",
      "Heat is the third state. Leave switch A on long enough to warm the bulb, then turn A off. Turn B on. Leave C untouched.",
      "Upstairs: a lit bulb is B, a dark warm bulb is A, and a dark cold bulb is C.",
    ],
  },
  {
    id: "handshake",
    title: "The missing handshake",
    minutes: 8,
    prompt:
      "At a party of 5 people, some pairs shake hands. Nobody shakes hands with themselves or with the same person twice. Is it possible that the five people have 1, 2, 2, 2, and 2 handshakes?",
    scene: "Handshakes are edges in a graph. The sum of degrees is twice the number of edges, so the sum is even.",
    choices: [
      "Yes, draw a square and an extra edge",
      "No, because the handshake counts add to an odd number",
      "Yes, if one person shakes hands with everyone",
      "No, because 5 is prime",
    ],
    answer: 1,
    explanation: [
      "Each handshake is counted twice if you add everyone’s counts, once for each person in the pair.",
      "The sum of the numbers must be even. 1 + 2 + 2 + 2 + 2 = 9, which is odd, so this list is impossible.",
      "The same check is the handshaking lemma you will meet again with graphs.",
    ],
  },
];

export const courses: CourseCard[] = [
  {
    id: "dsa",
    title: "Programming and DSA",
    status: "Open now",
    href: "/learn/sheet/patterns",
    text: "The pattern sheet is the problem list. Algorithms is the lesson for each method, with a runner, notes, and review.",
    points: ["Lessons in order", "Code checked in the browser", "Flags, hints, and notes"],
  },
  {
    id: "quant",
    title: "Quant aptitude studio",
    status: "Reading room open",
    href: "/learn/aptitude/number-system",
    text: "Number system, percentages, ratio, work, averages, and speed are already on the aptitude desk. More drills can be added in this same room.",
    points: ["Rules on the page", "Checks with explanations", "No separate worksheet site"],
  },
  {
    id: "systems",
    title: "Core CS reading",
    status: "Reading room open",
    href: "/learn/domain/oop",
    text: "OOP, SQL, databases, operating systems, and networks have a first chapter each. Later courses can deepen any one of them.",
    points: ["One chapter per area", "Checks on the same page", "Room to add the next chapter"],
  },
  {
    id: "web",
    title: "JavaScript",
    status: "Open now",
    href: "/learn/javascript",
    text: "The JavaScript course follows the public lecture order, with notes, questions, and a browser preview when a problem needs HTML, CSS, and JavaScript.",
    points: ["Sessions in playlist order", "Questions and coding problems", "Full-screen page preview"],
  },
];

export const domainOrder = ["oop", "sql", "dbms", "os", "networks"] as const;

export const domainMeta: Record<string, { label: string; countLabel: string }> = {
  oop: { label: "OOP", countLabel: "1 chapter" },
  sql: { label: "SQL", countLabel: "1 chapter" },
  dbms: { label: "DBMS", countLabel: "1 chapter" },
  os: { label: "Operating systems", countLabel: "1 chapter" },
  networks: { label: "Computer networks", countLabel: "1 chapter" },
};
