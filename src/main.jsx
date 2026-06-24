import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Flame,
  HelpCircle,
  Lock,
  Map,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import "./styles.css";

const TOPICS = [
  {
    name: "Code Basics",
    color: "#2f7dd1",
    glyph: "</>",
    levels: [
      ["What is a variable used for?", ["Playing audio", "Storing a value", "Drawing borders", "Opening tabs"], "Storing a value", "A variable is a named container for data you want to use later.", "const score = 100;"],
      ["Which value is a string?", ["42", "true", "\"hello\"", "[1, 2]"], "\"hello\"", "Strings are text values and are usually wrapped in quotes."],
      ["What does a function do?", ["Stores CSS", "Groups reusable instructions", "Deletes a file", "Changes a font only"], "Groups reusable instructions", "A function is a named block of code that can run whenever you call it."],
      ["Which symbol starts a JavaScript comment?", ["//", "<!--", "#", "**"], "//", "In JavaScript, two forward slashes make the rest of that line a comment."],
      ["What is an array best for?", ["One color only", "A list of values", "A page title", "A browser tab"], "A list of values", "Arrays keep multiple values in order, like scores or level names."],
      ["Which operator checks strict equality in JavaScript?", ["=", "==", "===", "=>"], "===", "Strict equality compares value and type."],
      ["What does a loop help you do?", ["Repeat code", "Import fonts", "Add shadows", "Rename files"], "Repeat code", "Loops are useful when the same action must happen many times."],
      ["What is debugging?", ["Finding and fixing code problems", "Making a logo", "Buying a domain", "Deleting all code"], "Finding and fixing code problems", "Debugging means tracking down why code behaves differently than expected."],
    ],
  },
  {
    name: "HTML",
    color: "#20966b",
    glyph: "HTML",
    levels: [
      ["Which tag is used for the main page heading?", ["<p>", "<h1>", "<img>", "<footer>"], "<h1>", "Heading tags go from h1 to h6. h1 is the top-level heading."],
      ["Which tag creates a link?", ["<a>", "<link>", "<button>", "<nav>"], "<a>", "The anchor tag uses href to point to another page or section."],
      ["Which attribute gives an image alternative text?", ["src", "alt", "href", "class"], "alt", "Alt text describes an image for screen readers and when the image cannot load."],
      ["Which element is semantic for site navigation?", ["<div>", "<span>", "<nav>", "<b>"], "<nav>", "Semantic tags describe the purpose of the content."],
      ["What does this create?", ["A text input", "A checkbox", "A paragraph", "A link"], "A checkbox", "The input type controls what kind of form control appears.", "<input type=\"checkbox\" />"],
      ["Which tag is best for an unordered list?", ["<ul>", "<ol>", "<li>", "<table>"], "<ul>", "Use ul for bullet lists and ol for numbered lists."],
      ["What is the correct way to connect a CSS file?", ["<script src=\"style.css\">", "<link rel=\"stylesheet\" href=\"style.css\">", "<css href=\"style.css\">", "<style src=\"style.css\">"], "<link rel=\"stylesheet\" href=\"style.css\">", "External CSS files are connected with a link tag in the head."],
      ["Which element wraps the visible page content?", ["<head>", "<meta>", "<body>", "<title>"], "<body>", "The body contains what users see on the page."],
    ],
  },
  {
    name: "CSS",
    color: "#b04fc5",
    glyph: "CSS",
    levels: [
      ["Which property changes text color?", ["font-size", "color", "display", "gap"], "color", "The color property controls the foreground text color."],
      ["Which property changes the space inside a box?", ["margin", "padding", "border", "outline"], "padding", "Padding is inside the element, between content and border."],
      ["Which selector targets a class named card?", ["#card", ".card", "card", "*card"], ".card", "Class selectors start with a dot."],
      ["What does display: flex do?", ["Creates a flexible layout", "Loads an image", "Saves a file", "Adds JavaScript"], "Creates a flexible layout", "Flexbox arranges children along a row or column."],
      ["Which property rounds corners?", ["box-shadow", "border-radius", "line-height", "z-index"], "border-radius", "Radius controls how rounded the element corners are."],
      ["Which unit is relative to the root font size?", ["px", "rem", "%", "vh"], "rem", "rem is based on the root html font size."],
      ["What does this CSS select?", ["Every p inside .card", "Only .card itself", "Every page element", "Only links"], "Every p inside .card", "A space between selectors means a descendant selector.", ".card p {\n  line-height: 1.5;\n}"],
      ["Which property controls layer order?", ["z-index", "opacity", "gap", "object-fit"], "z-index", "z-index affects stacking when elements overlap."],
    ],
  },
  {
    name: "JavaScript",
    color: "#d16d26",
    glyph: "JS",
    levels: [
      ["What is logged?", ["3", "4", "12", "Error"], "4", "The code adds 1 to count before logging.", "let count = 3;\ncount = count + 1;\nconsole.log(count);"],
      ["Which method adds an item to the end of an array?", ["push", "pop", "shift", "map"], "push", "push appends a new value to the array."],
      ["What does map return?", ["A new array", "The same string", "A boolean", "Nothing"], "A new array", "map transforms each item and returns a new array."],
      ["Which keyword declares a constant?", ["let", "var", "const", "fixed"], "const", "const means the variable binding cannot be reassigned."],
      ["What does this condition mean?", ["age is under 18", "age is 18 or more", "age equals 18 only", "age is text"], "age is 18 or more", ">= means greater than or equal to.", "if (age >= 18) {\n  enter();\n}"],
      ["Which method finds the first matching item?", ["filter", "find", "forEach", "join"], "find", "find returns the first item that passes the test."],
      ["What is the output?", ["Hi Sam", "Hi name", "Hello Sam", "Error"], "Hi Sam", "Template literals can place variables inside ${}.", "const name = \"Sam\";\nconsole.log(`Hi ${name}`);"],
      ["Which syntax handles errors?", ["try/catch", "if/style", "map/reduce", "link/meta"], "try/catch", "try/catch lets your program respond when something throws an error."],
    ],
  },
  {
    name: "React",
    color: "#8d7b28",
    glyph: "RX",
    levels: [
      ["What is JSX?", ["A CSS reset", "HTML-like syntax in JavaScript", "A database", "A browser"], "HTML-like syntax in JavaScript", "JSX lets React components describe UI with tag-like syntax."],
      ["Which hook stores component state?", ["useEffect", "useMemo", "useState", "useRef"], "useState", "useState gives a component a value that can change and re-render the UI."],
      ["What does a prop do?", ["Passes data into a component", "Deletes state", "Compiles CSS", "Starts a server"], "Passes data into a component", "Props are inputs passed from parent components to child components."],
      ["Which prop is needed when rendering lists?", ["id", "name", "key", "role"], "key", "React uses keys to track list items efficiently."],
      ["What runs after render for side effects?", ["useEffect", "useState", "return", "map"], "useEffect", "Effects are for work like fetching data, subscriptions, or syncing outside React."],
      ["What does setCount do here?", ["Changes state to 1", "Reloads the page", "Deletes count", "Changes CSS only"], "Changes state to 1", "Calling the state setter updates state and causes React to render again.", "const [count, setCount] = useState(0);\nsetCount(1);"],
      ["Where should component names start?", ["Lowercase", "Uppercase", "A number", "A dash"], "Uppercase", "React treats uppercase names as custom components."],
      ["Which event handles a button click in React?", ["onclick", "onClick", "click", "press"], "onClick", "React event props use camelCase."],
    ],
  },
  {
    name: "Debug & Tools",
    color: "#c84b4b",
    glyph: "BUG",
    levels: [
      ["What does the browser console help you see?", ["Logs and errors", "Only colors", "Keyboard size", "Battery health"], "Logs and errors", "The console is one of the fastest places to inspect messages and errors."],
      ["Which message means a variable was used before it existed?", ["ReferenceError", "SyntaxError", "TypeError", "NetworkError"], "ReferenceError", "A ReferenceError often means JavaScript cannot find the variable or function name."],
      ["What is wrong here?", ["Missing closing quote", "Wrong CSS color", "Missing semicolon only", "Nothing"], "Missing closing quote", "The string starts with a quote but never closes.", "const title = \"Code Quest;"],
      ["Which Git command saves a snapshot locally?", ["git status", "git commit", "git clone", "git push"], "git commit", "A commit records your staged changes in the local repository history."],
      ["Which command shows changed files?", ["git status", "npm start", "node -v", "git ignore"], "git status", "git status tells you which files changed and what is staged."],
      ["What usually fixes a missing package after cloning?", ["npm install", "git log", "clear screen", "rename package.json"], "npm install", "npm install reads package.json and downloads dependencies."],
      ["What does a 404 page usually mean?", ["Page not found", "CSS loaded", "Password accepted", "Build complete"], "Page not found", "HTTP 404 means the requested route or file was not found."],
      ["Best first step when code breaks?", ["Read the error message", "Delete the project", "Guess randomly", "Ignore it"], "Read the error message", "Error messages often name the file, line, and type of problem."],
    ],
  },
];

const LEVELS = TOPICS.flatMap((topic, topicIndex) =>
  topic.levels.map(([question, options, answer, hint, code], levelIndex) => ({
    id: topicIndex * 8 + levelIndex + 1,
    topic: topic.name,
    color: topic.color,
    glyph: topic.glyph,
    question,
    options,
    answer,
    hint,
    code,
    reward: 20 + topicIndex * 5 + levelIndex,
  }))
);

function App() {
  const [currentId, setCurrentId] = useState(1);
  const [unlocked, setUnlocked] = useState(1);
  const [completed, setCompleted] = useState([]);
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState("idle");
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);

  const current = LEVELS[currentId - 1];
  const stars = completed.length;
  const totalScore = useMemo(
    () => completed.reduce((sum, id) => sum + LEVELS[id - 1].reward, 0),
    [completed]
  );

  function chooseLevel(id) {
    if (id > unlocked) return;
    setCurrentId(id);
    setSelected("");
    setResult("idle");
    setShowHint(false);
  }

  function submitAnswer(option) {
    if (result === "correct") return;
    setSelected(option);

    if (option === current.answer) {
      setResult("correct");
      setStreak((value) => value + 1);
      setCompleted((list) => (list.includes(current.id) ? list : [...list, current.id]));
      setUnlocked((value) => Math.min(LEVELS.length, Math.max(value, current.id + 1)));
      return;
    }

    setResult("wrong");
    setStreak(0);
  }

  function nextLevel() {
    const next = Math.min(LEVELS.length, currentId + 1);
    chooseLevel(next);
  }

  function previousLevel() {
    chooseLevel(Math.max(1, currentId - 1));
  }

  function resetProgress() {
    setCurrentId(1);
    setUnlocked(1);
    setCompleted([]);
    setSelected("");
    setResult("idle");
    setShowHint(false);
    setStreak(0);
  }

  const progressPercent = Math.round((completed.length / LEVELS.length) * 100);

  return (
    <main className="app">
      <section className="hud" aria-label="Player progress">
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={24} />
          </div>
          <div>
            <p>CodeQuest</p>
            <h1>Level Up Your Code</h1>
          </div>
        </div>

        <div className="stat-row">
          <Stat icon={<Star />} label="Levels" value={`${stars}/${LEVELS.length}`} />
          <Stat icon={<Trophy />} label="Score" value={totalScore} />
          <Stat icon={<Flame />} label="Streak" value={streak} />
        </div>

        <div className="progress-shell" aria-label={`${progressPercent}% complete`}>
          <div className="progress-bar" style={{ width: `${progressPercent}%` }} />
        </div>
      </section>

      <section className="game-layout">
        <aside className="level-map" aria-label="Level map">
          <div className="panel-title">
            <Map size={20} />
            <h2>{LEVELS.length} Level Map</h2>
          </div>
          <div className="level-grid">
            {LEVELS.map((level) => {
              const locked = level.id > unlocked;
              const done = completed.includes(level.id);
              return (
                <button
                  className={`level-node ${currentId === level.id ? "active" : ""} ${done ? "done" : ""}`}
                  disabled={locked}
                  key={level.id}
                  onClick={() => chooseLevel(level.id)}
                  style={{ "--level-color": level.color }}
                  title={locked ? "Locked" : `Level ${level.id}: ${level.topic}`}
                >
                  {locked ? <Lock size={15} /> : done ? <CheckCircle2 size={15} /> : level.id}
                </button>
              );
            })}
          </div>
        </aside>

        <section className="challenge-area" aria-label="Current challenge">
          <div className="arena" style={{ "--topic-color": current.color }}>
            <div className="tile tile-a">{current.glyph}</div>
            <div className="tile tile-b">
              <Code2 size={44} />
            </div>
            <div className="tile tile-c">{current.id}</div>
            <div className="hero-sprite" aria-hidden="true">
              <div className="sprite-head" />
              <div className="sprite-body" />
              <div className="sprite-shadow" />
            </div>
            <div className="orb one" />
            <div className="orb two" />
          </div>

          <article className="question-panel">
            <div className="level-meta">
              <span style={{ "--topic-color": current.color }}>{current.topic}</span>
              <strong>Level {current.id}</strong>
            </div>

            <h2>{current.question}</h2>

            {current.code && (
              <pre className="code-card" aria-label="Code snippet">
                <code>{current.code}</code>
              </pre>
            )}

            <div className="answers">
              {current.options.map((option) => (
                <button
                  className={`answer ${
                    selected === option
                      ? result === "correct"
                        ? "correct"
                        : result === "wrong"
                          ? "wrong"
                          : ""
                      : ""
                  }`}
                  key={option}
                  onClick={() => submitAnswer(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="action-row">
              <button className="icon-button" onClick={previousLevel} disabled={currentId === 1}>
                <ChevronLeft size={19} />
                <span>Back</span>
              </button>
              <button className="hint-button" onClick={() => setShowHint((value) => !value)}>
                <HelpCircle size={19} />
                <span>Hint</span>
              </button>
              <button className="icon-button" onClick={nextLevel} disabled={currentId >= unlocked}>
                <span>Next</span>
                <ChevronRight size={19} />
              </button>
            </div>

            {showHint && (
              <div className="hint-box">
                <HelpCircle size={20} />
                <p>{current.hint}</p>
              </div>
            )}

            {result === "correct" && (
              <div className="feedback success">
                <CheckCircle2 size={20} />
                <p>Correct. Level {Math.min(current.id + 1, LEVELS.length)} is ready.</p>
              </div>
            )}
            {result === "wrong" && (
              <div className="feedback retry">
                <RotateCcw size={20} />
                <p>Try again, or open the hint for a clue.</p>
              </div>
            )}
          </article>
        </section>

        <aside className="guide-panel" aria-label="Game guide">
          <div className="panel-title">
            <Play size={20} />
            <h2>Quest</h2>
          </div>
          <p className="guide-copy">
            Clear coding challenges to unlock the next level. Use hints when you need a clue about
            syntax, concepts, React patterns, or debugging.
          </p>
          <div className="topic-list">
            {TOPICS.map((topic) => (
              <div className="topic-pill" key={topic.name} style={{ "--topic-color": topic.color }}>
                <span>{topic.glyph}</span>
                <strong>{topic.name}</strong>
              </div>
            ))}
          </div>
          <button className="reset-button" onClick={resetProgress}>
            <RotateCcw size={18} />
            <span>Reset Progress</span>
          </button>
        </aside>
      </section>
    </main>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      {React.cloneElement(icon, { size: 20 })}
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
