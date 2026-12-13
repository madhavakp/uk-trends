# Learn JavaScript & React Native with the UK trend explorer

You'll learn by reading, changing and rebuilding this app. Part 1 teaches JavaScript using
the web version you already have. Part 2 rebuilds it as a phone app in React Native.

Each lesson has the same shape:
1. **Read** – a piece of this project's code
2. **Concepts** – the JavaScript ideas in it, explained
3. **Exercises** – a file you fill in and run with `node`; it tells you ✅ or ❌
4. **Change the app** – one small real change to make to the project

## Setup (once)
1. Install [Node.js](https://nodejs.org) (the LTS version) and [VS Code](https://code.visualstudio.com).
2. Get the code: `git clone https://github.com/madhavakp/uk-trends` and open the folder in VS Code.
3. Check Node works: in a terminal, run `node --version`.

To see the app while you edit it, open `index.html` in your browser and refresh after each save.
Open the browser's DevTools (F12 → Console) – you'll use it a lot.

## Part 1 – JavaScript, through the web app

| # | Lesson | Project code it uses |
|---|---|---|
| 1 | [Values, arrays & objects](01-values-arrays-objects.md) | `data.js` |
| 2 | [Functions & arrow functions](02-functions.md) | `t`, `fmtD`, `fmtV` in `app.js` |
| 3 | Array methods: `map`, `filter`, `find`, `reduce` | `show()` – the key figures |
| 4 | Strings & building a search | `match()` |
| 5 | The DOM & events: changing the page | the form, the chips, `location.hash` |
| 6 | Drawing data: scales & SVG paths | `draw()` |
| 7 | Pointer events & a tooltip | `hover()` |
| 8 | Modules, JSON & `fetch` with `async`/`await` | move `data.js` to `data.json` |

## Part 2 – React Native, rebuilding it as a phone app

| # | Lesson | What you build |
|---|---|---|
| 9 | Thinking in React: components, props, state | the web app's ideas as components |
| 10 | Your first Expo app, running on your phone | `npx create-expo-app`, Expo Go |
| 11 | Inputs & lists: `TextInput`, `FlatList`, `Pressable` | search box + topic chips |
| 12 | Charts with `react-native-svg` | the trend line and event dots |
| 13 | Touch interactions | tap/drag to see events |
| 14 | Navigation with Expo Router | topic list → topic screen |
| 15 | Live data from an API | real ONS figures |

Lessons are written one at a time, so later ones can match how you're getting on.
When you finish one, ask Claude for the next.
