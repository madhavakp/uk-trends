// Lesson 1 exercises. Run: node learn/01-exercises.js
// Fill in each function. Don't change the checks at the bottom.
const TOPICS = require('./load-data.js');

// 1. Return how many topics there are.
function countTopics() {
  // TODO
}

// 2. Return the name of the third topic. (Hint: positions start at 0.)
function thirdTopicName() {
  // TODO
}

// 3. Return the topic object whose id is "nhs".
//    Hint: loop with for...of and return as soon as topic.id === "nhs".
function findNhs() {
  // TODO
}

// 4. Return the LATEST value (a number) for the topic passed in.
//    Hint: the last item of topic.points, then position 1.
function latestValue(topic) {
  // TODO
}

// 5. Return the HIGHEST value in topic.points.
//    Hint: start with let best = topic.points[0][1]; then loop and replace it when you find bigger.
function peakValue(topic) {
  // TODO
}

// 6. Return how many of the topic's events "pushed up" (position 1 is "up").
function countUpEvents(topic) {
  // TODO
}

// 7. Return an array of every topic's name, e.g. ["Net migration", "Inflation", ...].
//    Hint: start with const names = []; and use names.push(...) in a loop.
function allNames() {
  // TODO
}

// ---------- checks: don't edit below ----------
const imm = TOPICS[0], inf = TOPICS[1];
const checks = [
  ['countTopics()', () => countTopics(), 7],
  ['thirdTopicName()', () => thirdTopicName(), 'Interest rates'],
  ['findNhs().name', () => findNhs() && findNhs().name, 'NHS waiting lists'],
  ['latestValue(immigration)', () => latestValue(imm), 204],
  ['latestValue(inflation)', () => latestValue(inf), 3.8],
  ['peakValue(immigration)', () => peakValue(imm), 906],
  ['peakValue(inflation)', () => peakValue(inf), 11.1],
  ['countUpEvents(immigration)', () => countUpEvents(imm), 5],
  ['allNames()', () => JSON.stringify(allNames()), JSON.stringify(TOPICS.map(t => t.name))],
];
let passed = 0;
for (const [label, run, want] of checks) {
  let got;
  try { got = run(); } catch (e) { got = 'error: ' + e.message; }
  const ok = got === want;
  if (ok) passed++;
  console.log((ok ? '✅ ' : '❌ ') + label + (ok ? '' : `  →  got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`));
}
console.log(`\n${passed}/${checks.length} passing` + (passed === checks.length ? ' – lesson 1 done!' : ''));
