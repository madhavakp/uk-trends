# Lesson 1 – Values, arrays & objects

Every app is data plus code that shows it. In this project all the data lives in
[`data.js`](../data.js). Open it alongside this lesson.

## 1. Values and variables

A **value** is a piece of data. The main kinds you'll see:

```js
"Net migration"   // string – text, in quotes
906               // number – no quotes; decimals too: 11.1, -0.1
true              // boolean – true or false
null              // "deliberately nothing"
```

A **variable** is a name for a value:

```js
const name = "Net migration";  // const: can't be reassigned (use this by default)
let count = 0;                 // let: can change later
count = count + 1;             // now 1
```

Avoid `var` – it's the old way and has confusing rules.

## 2. Arrays – ordered lists

```js
const keywords = ["immigration", "migration", "visa"];
keywords[0]        // "immigration"  – positions start at 0!
keywords.length    // 3
keywords[keywords.length - 1]   // "visa" – the last item
```

In `data.js`, each data point is itself a small array: `["2023-06", 906]` –
position 0 is the date, position 1 is the value. `points` is an **array of arrays**:

```js
const points = [["2022-12", 872], ["2023-06", 906]];
points[1]      // ["2023-06", 906]
points[1][1]   // 906
```

## 3. Objects – labelled data

An object groups values under names (**keys**):

```js
const topic = {
  id: "immigration",
  name: "Net migration",
  unit: "k",
  points: [["2022-12", 872], ["2023-06", 906]]
};
topic.name           // "Net migration"   (dot notation)
topic["unit"]        // "k"               (bracket notation – useful when the key is in a variable)
topic.points[0][1]   // 872
topic.step           // undefined – that key doesn't exist
```

## 4. Putting it together: `TOPICS`

`data.js` does `window.TOPICS = [ {...}, {...}, ... ]` – an **array of objects**, one per
topic. Each topic object has keys like `id`, `name`, `keywords` (array of strings),
`points` (array of `[date, value]` arrays) and `events` (array of
`[date, "up"|"down", headline, explanation]` arrays).

So "the headline of the first immigration event" is:

```js
TOPICS[0].events[0][2]   // "Cameron pledges 'tens of thousands'"
```

Read that left to right: array → first topic → its events → first event → position 2.

## 5. Loops – doing something for every item

```js
for (const topic of TOPICS) {
  console.log(topic.name);
}
```

`for (const x of array)` runs the block once per item, with `x` set to that item.
Combine with `if` to pick items out:

```js
let total = 0;
for (const p of TOPICS[0].points) {
  if (p[1] > 500) total = total + 1;
}
// total = how many immigration readings were above 500k
```

## Try it in the browser

Open `index.html`, press F12, go to **Console**, and type these one at a time:

```js
TOPICS.length
TOPICS[1].name
TOPICS[1].points.at(-1)
TOPICS.map(t => t.name)
```

(`.at(-1)` is a newer shortcut for "last item". `map` is Lesson 3 – just notice what it does.)

## Exercises

Open [`01-exercises.js`](01-exercises.js). Fill in each function where it says `// TODO`,
then run from the project folder:

```bash
node learn/01-exercises.js
```

Keep going until every line is ✅. Use only what's in this lesson (variables, arrays,
objects, `for...of`, `if`). Stuck? Each exercise has a hint; ask Claude to explain
rather than give the answer.

## Change the app

Add a new event to the **inflation** topic in `data.js`, for example:

```js
["2021-12","up","Bank starts raising rates","Too late to stop the rise..."],
```

Save, refresh `index.html`, pick Inflation – your orange dot should appear.
Things to notice: the commas between items, and what happens if you forget one
(check the Console for the error message – learning to read errors is half of coding).

**Next:** Lesson 2 – functions.
