# MethodMind

MethodMind is a tech-learning site. A student learns a method, then solves it on the same site: a language course, an algorithm lesson, a DSA sheet, aptitude, and puzzles. Each room stands on its own, so finishing one does not reset the others.

A student signs in with email and password. Solved problems, notes, flags, drafts, and the streak are saved to that account. A name on the profile is the label shown in the rooms.

## What is on the site

The left rail is the daily loop.

| Room | Where it opens | What a student does there |
| --- | --- | --- |
| Courses | `/learn/courses` | Python, aptitude, puzzles, and an optional practice pad |
| Algorithms | `/learn/algorithms` | The idea for one method, then an assignment |
| DSA sheet | `/learn/sheet/patterns` | The problem list. A problem ticks when the tests pass |
| Review | `/learn/review` | Bookmarks and problems flagged to revisit |
| Profile | `/learn/profile` | Name, streak, solved counts, and a year of activity |

The homepage links to the same rooms: Courses, Algorithms, DSA sheet, Aptitude, and Puzzles.

### Python

Python is the open language course. It has 7 modules and 18 topics:

1. Basics
2. Decisions and loops
3. Collections
4. Functions
5. Failure and files
6. Objects
7. Advanced Python

Each topic is a lesson with a short explanation, a worked sample, and 5 multiple-choice questions. The assignment for that topic has 6 coding problems. The course totals 90 questions and 108 problems.

### Algorithms

Algorithms is a separate room from the sheet. There are 66 lessons, grouped by the shape of the problem:

- Array, including two pointers, sliding window, bubble sort and selection sort, prefix sums, and Kadane
- Strings
- Binary search
- Stack, including monotonic stack and monotonic stack II
- Queue, including an introduction, queues II, a circular queue, and simulation
- Recursion
- Linked list and doubly linked list
- Hash map
- Binary tree
- Graph
- Heap
- Backtracking
- Greedy
- Dynamic programming

A lesson explains the method, shows a worked example, and links to a YouTube search for that topic. Some lessons also draw a small animation. The assignment opens with a few questions, then short confidence problems for that method, then longer problems from the sheet. A topic is complete when every question is answered and every assignment problem is solved.

Confidence problems are for the assignment only. They do not appear on the DSA sheet and they do not change the sheet total.

### DSA sheet

The pattern sheet is the checklist students finish. It currently lists 373 problems, grouped by the same topics as the algorithm lessons. Easy, medium, and hard stay visible on the profile. A revision list of 15 problems sits on the same sheet at `/learn/sprint`.

Each problem links out to LeetCode, YouTube, and GeeksforGeeks for a longer explanation. The statement on MethodMind is the site’s own wording.

### Aptitude, puzzles, and the practice pad

Aptitude has 6 chapters: number system, percentages, ratio, time and work, averages, and speed. Each chapter ends with a short check.

Puzzles are 4 reasoning problems. The explanation opens after the student commits to an answer.

The practice pad at `/learn/sandbox` is a scratch editor. Nothing there is graded.

### Still to come

Course cards are reserved for frontend, backend, databases, and AI. Those lessons are not written yet.

## How practice works

Coding problems ask for a function named `solve` that takes the inputs as arguments and returns the answer. The checker compares that return value with the expected value. Printing is shown in the editor, and the tests still use the return value.

On an assignment the student can switch the editor among:

- Python
- JavaScript
- TypeScript
- Java
- C++
- C

Choosing a language loads a starter for `solve` in that language. Run checks the samples. Submit checks the full set and, on a pass, stores the solution. After an attempt, Practice and Show submission open the same problem in those two modes.

Copy, paste, cut, and drop are turned off in the solution editor. Copy buttons on the sample stay available.

## Progress

Progress is stored in MongoDB Atlas, one document per account. The browser keeps a copy under `keystone-progress-v1` so a refresh does not wait on the network, and the first sign-in on a browser that already has that copy uploads it.

The profile reads the signed-in account:

- the name you type
- the current streak and the longest streak
- problems solved
- DSA sheet progress by easy, medium, and hard
- algorithms completed
- Python questions and problems
- aptitude checks
- puzzles
- a heatmap of the last year

A streak grows on a day you pass a question, solve a problem, or mark a lesson watched. `/login` is the sign-in page. Learning rooms require that sign-in. Run and Submit do too.

Set `MONGODB_URI` to a MongoDB Atlas connection string before `npm run dev` or `npm start`. The database name in the app is `methodmind`. On Render, add `MONGODB_URI` to the web service environment. In Atlas, allow the network that Render uses (for a free web service, that is access from anywhere) and use a database user that can only read and write `methodmind`.

Google and GitHub sign-in use `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`. The callback URLs are `/api/auth/google/callback` and `/api/auth/github/callback` on this site. A matching verified email signs into the existing account. A new email gets an account, and the username can be changed later.

## Run it locally

Install dependencies, then start the dev server:

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually `http://127.0.0.1:5173/`.

`npm run dev` is also what makes Run and Submit work. The page sends code to `POST /api/run`, and the dev server runs it on this machine with a short time limit:

| Language | What runs it |
| --- | --- |
| Python | `python3` |
| JavaScript | `node` |
| TypeScript | `node` with type stripping |
| Java | `javac` and `java` |
| C++ | `g++` |
| C | `gcc` |

`npm run build`, then `npm start`, serves the site and `/api/run`. `npm run preview` serves the pages only, so Run and Submit need `npm run dev` or `npm start`.

Other scripts:

```bash
npm run build    # typecheck and build the static site
npm run preview  # serve the build
npm run lint     # oxlint
```

## Stack

- Vite 8
- React 19
- TypeScript
- React Router 7
- CodeMirror 6 for the editors

Lessons, problems, and checks live in `src/data`. Pages live in `src/pages`. The local runner is `server/execute.ts`, wired in only while Vite is in dev mode.
