# UK trend explorer

Ask a question like *"Why are immigration numbers in the UK so high?"* and a chart of the
official figures appears. Orange dots mark the news events behind each rise and fall; hover
(or tap) them to read what happened.

## Run it
It's a static site, no build step: open `index.html`, or `python3 -m http.server` in this folder.

## Files
- `index.html` – layout and styles
- `app.js` – question → topic matching, SVG chart, hover/tooltip logic
- `data.js` – the datasets and event annotations (7 topics). Values are approximate,
  transcribed from ONS, Bank of England, Land Registry, NHS England and Ofgem.

## Adding a topic
Push another object onto `TOPICS` in `data.js`: `id`, `name`, `finding`, `keywords`,
`unit`, `label`, `points` (`[["YYYY-MM", value], …]`), `events`
(`[["YYYY-MM", "up"|"down", headline, explanation], …]`), `source`, `sourceUrl`.

## Ideas for v2
- **Live data:** pull series from the ONS API (`api.beta.ons.gov.uk`) or Bank of England
  database instead of hard-coded values, via a small backend.
- **Any question:** send the question to an LLM to pick the right ONS dataset, then have it
  find turning points in the series and search news archives (e.g. Guardian Open Platform,
  BBC) for events around each turning point, returning them in the `events` format.
- **Search ranking:** replace keyword matching with embeddings for fuzzier questions.

## Learning
New to JavaScript? [`learn/`](learn/README.md) is a step-by-step course that uses this
project to teach JavaScript, then rebuilds it as a React Native phone app.
