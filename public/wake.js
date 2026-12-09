let waking = true;
const note = document.querySelector("[data-note]");
const clock = document.querySelector("[data-clock]");
const started = Date.now();

const questions = [
  { topic: "JavaScript", q: "What does typeof null return?", choices: ["\"null\"", "\"object\"", "\"undefined\""], answer: 1, why: "It is an old quirk of the language. Check for null with === null." },
  { topic: "Python", q: "What is len([1, [2, 3], 4])?", choices: ["3", "4", "2"], answer: 0, why: "The inner list counts as one item." },
  { topic: "DSA", q: "Binary search needs the array to be what?", choices: ["Unique", "Sorted", "Short"], answer: 1, why: "Each step drops the half that cannot hold the target. That only works on sorted data." },
  { topic: "JavaScript", q: "Which declaration cannot be reassigned?", choices: ["let", "var", "const"], answer: 2, why: "const fixes the binding. An object behind it can still change." },
  { topic: "DSA", q: "Which structure gives last in, first out?", choices: ["Queue", "Stack", "Heap"], answer: 1, why: "A stack pops the item pushed most recently." },
  { topic: "Python", q: "What does 7 // 2 give?", choices: ["3.5", "3", "4"], answer: 1, why: "// is floor division." },
  { topic: "CSS", q: "Which property changes the text color?", choices: ["color", "font-color", "text-color"], answer: 0, why: "CSS uses color. background-color sets the fill behind it." },
  { topic: "DSA", q: "Two nested loops over n items usually cost what?", choices: ["O(n)", "O(log n)", "O(n²)"], answer: 2, why: "Each of n outer steps runs n inner steps." },
  { topic: "JavaScript", q: "What does [1, 2, 3].map(x => x * 2) return?", choices: ["[2, 4, 6]", "12", "[1, 2, 3]"], answer: 0, why: "map returns a new array and leaves the original alone." },
  { topic: "HTML", q: "Which tag makes the largest heading?", choices: ["<h6>", "<head>", "<h1>"], answer: 2, why: "h1 is the top heading. head holds page settings, not visible text." },
];

let order = questions.map((_, index) => index).sort(() => Math.random() - 0.5);
let step = 0;
let correct = 0;

const topic = document.querySelector("[data-topic]");
const question = document.querySelector("[data-question]");
const choices = document.querySelector("[data-choices]");
const why = document.querySelector("[data-why]");
const next = document.querySelector("[data-next]");
const score = document.querySelector("[data-score]");

function show() {
  if (step >= order.length) {
    order = order.sort(() => Math.random() - 0.5);
    step = 0;
  }
  const item = questions[order[step]];
  topic.textContent = item.topic;
  question.textContent = item.q;
  why.hidden = true;
  next.hidden = true;
  choices.replaceChildren(
    ...item.choices.map((text, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.addEventListener("click", () => pick(item, index));
      return button;
    }),
  );
}

function pick(item, index) {
  const buttons = [...choices.querySelectorAll("button")];
  if (buttons.some((button) => button.disabled)) return;
  buttons.forEach((button, at) => {
    button.disabled = true;
    if (at === item.answer) button.classList.add("good");
    else if (at === index) button.classList.add("bad");
  });
  if (index === item.answer) correct += 1;
  score.textContent = `${correct} correct`;
  why.textContent = item.why;
  why.hidden = false;
  next.hidden = false;
  next.focus();
}

next.addEventListener("click", () => {
  step += 1;
  show();
});

show();

function tick() {
  const seconds = Math.floor((Date.now() - started) / 1000);
  clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  if (note && seconds >= 300) {
    note.textContent = "This is slower than usual. Keep this tab open. It still opens MethodMind by itself when the server answers.";
  }
}
tick();
window.setInterval(tick, 1000);

function go() {
  if (!waking) return;
  waking = false;
  if (location.pathname === "/wake.html") {
    location.replace("/");
    return;
  }
  location.reload();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data && event.data.type === "ready") go();
  });
}

async function ping() {
  if (!waking) return;
  try {
    const response = await fetch("/health", { cache: "no-store", signal: AbortSignal.timeout(25_000) });
    if (response.ok && (response.headers.get("content-type") || "").includes("application/json")) {
      const body = await response.json();
      if (body && body.ok === true) {
        go();
        return;
      }
    }
  } catch {
    /* the server is still starting */
  }
  window.setTimeout(() => void ping(), 3000);
}

void ping();
