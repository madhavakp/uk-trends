# Lesson 2 – Functions

A **function** is a named, reusable piece of code: you give it inputs, it gives back an
output. Open [`app.js`](../app.js) and look at lines 4–7. Those four short lines format
every date and number you see in the app. By the end of this lesson you'll be able to
read them – and you'll have written your own versions.

## 1. Declaring and calling a function

```js
function double(n) {      // n is a PARAMETER – a name for the input
  return n * 2;           // return sends a value back to whoever called it
}

double(21)                // CALLING it with the ARGUMENT 21 → 42
const x = double(5);      // x is 10
```

- No `return` → the function gives back `undefined` (what you saw in Lesson 1's ❌ lines).
- `return` also **stops** the function immediately – nothing after it runs.
- Several parameters are separated by commas: `function add(a, b) { return a + b; }`

## 2. Arrow functions – the short form

These three are the same function:

```js
function double(n) { return n * 2; }

const double = (n) => { return n * 2; };

const double = n => n * 2;     // one parameter: brackets optional
                               // one expression: no braces, and the return is automatic
```

`app.js` uses arrow functions everywhere. Line 5 is:

```js
const t = d => { const [y, m] = d.split('-').map(Number); return y + (m - 1) / 12; };
```

A function called `t`, taking one input `d` (a date string), with braces because there's
more than one statement inside. Let's take that inside apart.

## 3. Strings → numbers

```js
"2023-06".split('-')          // ["2023", "06"]  – cut a string into an array of pieces
Number("06")                  // 6               – text to a number
"2023" + 1                    // "20231"  ← a classic bug: + on a string joins text
Number("2023") + 1            // 2024
```

`.map(Number)` applies `Number` to every item: `["2023","06"].map(Number)` → `[2023, 6]`.
(Lesson 3 covers `map` properly.)

## 4. Destructuring – unpacking an array into variables

```js
const parts = [2023, 6];
const y = parts[0];           // the long way
const m = parts[1];

const [y, m] = [2023, 6];     // the same thing in one line
```

So `const [y, m] = d.split('-').map(Number);` turns `"2023-06"` into `y = 2023`, `m = 6`.
Then `y + (m - 1) / 12` turns it into a decimal year (2023.4167) – which is how the chart
knows how far along the x-axis to put each point.

## 5. Template literals – building strings

Backticks (`` ` ``, top-left key on most keyboards) let you drop values into text:

```js
const name = "Inflation", value = 3.8;
"Latest " + name + ": " + value + "%"      // the old way
`Latest ${name}: ${value}%`                 // template literal – same result
```

## 6. Choosing: `if`/`else` and the ternary `? :`

```js
function sign(n) {
  if (n > 0) return "up";
  else if (n < 0) return "down";
  else return "unchanged";
}
```

The **ternary** is a one-line if/else that produces a value: `condition ? ifTrue : ifFalse`.

```js
const word = n > 0 ? "up" : "down";
```

Line 7 (`fmtV`) is a chain of ternaries – read it as "if the unit is `£`, …; otherwise if
it's `£k`, …; otherwise …". Chains like that are compact but hard to read: for your own
code, `if`/`else` is fine.

Use `===` to compare (`u === "k"`). Avoid `==`, which does surprising conversions
(`"0" == 0` is `true`).

## 7. Functions are values

A function can be stored in a variable (that's what `const t = ...` does) and **passed
into another function**, which can call it:

```js
const isBig = n => n > 100;
function countWhere(list, test) {
  let n = 0;
  for (const item of list) if (test(item)) n++;   // calls whatever function was passed in
  return n;
}
countWhere([50, 200, 300], isBig)   // 2
```

This idea is the key to Lesson 3 (`map`, `filter`, `find`) and to React later, so
exercise 7 practises it.

## Try it in the browser Console

With `index.html` open, these functions from `app.js` aren't reachable from the Console
(they're wrapped in `{ }` – a *block* – which keeps them private; that's called **scope**).
So type your own:

```js
const t = d => { const [y, m] = d.split('-').map(Number); return y + (m - 1) / 12; };
t("2023-07")
`It's ${t("2023-07")}`
```

## Exercises

Fill in [`02-exercises.js`](02-exercises.js), then run:

```bash
node learn/02-exercises.js
```

Later exercises can **call your earlier functions** – that's the point of functions.
Don't copy `app.js`'s versions: write your own in the style you find clearest.

## Change the app

In `app.js`, change `fmtD` (line 6) so dates show as `Jun '25` instead of `Jun 2025`.
Hint: `String(2025).slice(2)` is `"25"`, and a template literal makes this tidy.
Refresh `index.html` and check the tooltip, the key figures and the Key moments list –
one function change updates all three. That's why code is split into functions.

(If you'd rather keep the original look afterwards, `git checkout app.js` undoes your edit.)

**Next:** Lesson 3 – array methods (`map`, `filter`, `find`, `reduce`).
