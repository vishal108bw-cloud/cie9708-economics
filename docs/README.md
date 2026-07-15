# CIE 9708 A Level Economics — Notes Library + Answer Bank

Personal revision site. Plain HTML/CSS/JS — no build step, no backend.

## Run

From `C:\economics`:

```
npx http-server docs -p 8098
```

(or any static server — `npx serve docs` works too). Open http://localhost:8098.
Opening `docs/index.html` directly via file:// also works since all data is loaded as plain script tags.

Also live on GitHub Pages, served straight from this `docs/` folder on `main`.

## Structure

- `index.html` — topic search across both sections (primary/secondary relevance; question results deep-link to the answer).
- `notes.html` — Notes Library: one note per A Level syllabus bullet (topics 7–11, 122 notes). Hash routes: `notes.html#7.4` (sub-topic page), `notes.html#7.4.3` (scrolls to bullet).
- `answers.html` — Answer Bank: one model answer per unique Paper 4 question (85 post-dedup). Hash routes: `answers.html#s24b-q3`.
- `js/diagrams.js` — 33 parameterised SVG diagram components (`EconDiagrams.render(key, opts)`).
- `js/render.js` — mini-markup renderer: `[def]`, `[chain]`, `[eval]`, `[app]`, `[verdict]` blocks and `[diagram:key {json} caption]` placements.
- `data/syllabus.js` — full A2 bullet list with official numbering.
- `data/notes-*.js` — note content, one object per bullet: `{id, title, tags, body}`.
- `data/questions.js` — question catalogue: `{id, session, variants, paper, number, section, marks, syllabus, tags, short, question}`.
- `data/answers-*.js` — answers keyed by question id, one file per session.

## Adding more past papers later

1. Add entries to `data/questions.js` (check for cross-variant duplicates first — s24 v43≡v41 and s25 v43≡v41 are already merged via the `variants` array).
2. Create/extend a `data/answers-<sess>.js` file with `Object.assign(window.ANSWERS, {...})`.
3. Add the script tag to `answers.html` and `index.html`.
4. Run the audit: `node <scratchpad>/audit.js` — checks bullet/note, question/answer, and diagram coverage.
