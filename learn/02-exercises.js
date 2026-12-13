// Lesson 2 exercises. Run: node learn/02-exercises.js
// Fill in each function. You may call your earlier functions from later ones.
const TOPICS = require('./load-data.js');
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// 1. "2023-06" → 2023  (a NUMBER, not the string "2023")
//    Hint: .split('-'), then Number(...)
function toYear(date) {
  // TODO
}

// 2. "2023-06" → "Jun"   Hint: use MONTHS – but careful, month 6 is at position 5.
function toMonthName(date) {
  // TODO
}

// 3. "2023-06" → "Jun 2023"   Use a template literal and your functions from 1 and 2.
function formatDate(date) {
  // TODO
}

// 4. "2023-07" → 2023.5   (January is .0, July is .5, December is 11/12)
function decimalYear(date) {
  // TODO
}

// 5. Format a value with its unit:
//    (906, "k") → "906k"     (3.8, "%") → "3.8%"     (7.39, "m") → "7.39m"
//    (297, "£k") → "£297k"   (1758, "£") → "£1,758"
//    Hint for "£": (1758).toLocaleString('en-GB') gives "1,758". Use if / else if.
function formatValue(value, unit) {
  // TODO
}

// 6. Describe the most recent change for a topic, comparing the last two points:
//    immigration → "down 141k since Dec 2024"
//    housing     → "up £7k since Dec 2024"
//    inflation   → "unchanged since Jul 2025"
//    Hints: Math.abs(-141) is 141. Reuse formatValue and formatDate.
function describeChange(topic) {
  // TODO
}

// 7a. An ARROW function: given one event (an array like ["2016-06","down","Brexit",...]),
//     return true if it pushed the number up, otherwise false.
const isUp = null; // TODO: replace null with an arrow function

// 7b. Count the items in `list` for which test(item) is true.
//     countWhere([1, 5, 10], n => n > 3) → 2
function countWhere(list, test) {
  // TODO
}

// ---------- checks: don't edit below ----------
const byId = id => TOPICS.find(t => t.id === id);
const close = (a, b) => typeof a === 'number' && Math.abs(a - b) < 1e-9;
const checks = [
  ['toYear("2023-06")', () => toYear('2023-06'), 2023],
  ['toMonthName("2023-06")', () => toMonthName('2023-06'), 'Jun'],
  ['toMonthName("2010-12")', () => toMonthName('2010-12'), 'Dec'],
  ['formatDate("2023-06")', () => formatDate('2023-06'), 'Jun 2023'],
  ['decimalYear("2023-07")', () => decimalYear('2023-07'), 2023.5, close],
  ['decimalYear("2020-01")', () => decimalYear('2020-01'), 2020, close],
  ['formatValue(906, "k")', () => formatValue(906, 'k'), '906k'],
  ['formatValue(3.8, "%")', () => formatValue(3.8, '%'), '3.8%'],
  ['formatValue(7.39, "m")', () => formatValue(7.39, 'm'), '7.39m'],
  ['formatValue(297, "£k")', () => formatValue(297, '£k'), '£297k'],
  ['formatValue(1758, "£")', () => formatValue(1758, '£'), '£1,758'],
  ['describeChange(immigration)', () => describeChange(byId('immigration')), 'down 141k since Dec 2024'],
  ['describeChange(housing)', () => describeChange(byId('housing')), 'up £7k since Dec 2024'],
  ['describeChange(inflation)', () => describeChange(byId('inflation')), 'unchanged since Jul 2025'],
  ['describeChange(interest)', () => describeChange(byId('interest')), 'down 0.25% since Aug 2025'],
  ['isUp(["2014-01","up","x","y"])', () => isUp(['2014-01', 'up', 'x', 'y']), true],
  ['isUp(["2016-06","down","x","y"])', () => isUp(['2016-06', 'down', 'x', 'y']), false],
  ['countWhere([1,5,10], n => n > 3)', () => countWhere([1, 5, 10], n => n > 3), 2],
  ['countWhere(immigration events, isUp)', () => countWhere(byId('immigration').events, isUp), 5],
];
let passed = 0;
for (const [label, run, want, eq] of checks) {
  let got;
  try { got = run(); } catch (e) { got = 'error: ' + e.message; }
  const ok = eq ? eq(got, want) : got === want;
  if (ok) passed++;
  console.log((ok ? '✅ ' : '❌ ') + label + (ok ? '' : `  →  got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`));
}
console.log(`\n${passed}/${checks.length} passing` + (passed === checks.length ? ' – lesson 2 done!' : ''));
