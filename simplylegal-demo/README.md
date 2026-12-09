# SimplyLegal: AI-assisted legal information search (concept demo)

A front-end concept for a free legal information service. You ask a question, get a short answer with numbered citations, read the source passage beside it, and ask follow-ups. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Run it
Open `index.html` in a browser (double-click it).

## Features
- **Search** by question, with matching to 4 topics (rent increases, bonds, ending a lease, repairs)
- **Jurisdiction picker:** "Change jurisdiction" opens a dropdown (only NSW is live; other states are listed as coming soon)
- **Guided flow:** "Answer 2 or 3 quick questions" opens inline and walks you to the right topic (radio steps, back, validation)
- **AI-assisted answer** with a Plain English / Legal wording toggle and numbered citations
- **Source reader (split view):** click a citation to see why it was cited and the highlighted key passage, with previous/next. On phones it becomes a bottom sheet
- **Follow-up questions** in a thread, with suggested chips and an honest "I can't answer that from the sources" fallback
- **Sources list** with type filters and a "used in answer" / "related" marker
- **Header links:** Guides and Templates filter the sources list; Browse topics jumps to the topic suggestions
- **Dark mode** (follows the system setting, remembers your choice) and **text size** controls
- Topic path, related questions, loading state, "no match" state, feedback buttons

## What is simulated
Answers and follow-ups are pre-written (`data.js`) so the demo works offline. In a real product, `runSearch()` in `app.js` is where retrieval plus a model call would go, and answers would be generated only from the retrieved sources.

## Accessibility
- Semantic landmarks, skip link, one `h1`, logical heading order
- Every input has a label; all controls are real buttons, links or radios
- Visible focus rings, 44px minimum touch targets, text and background pairs checked for contrast
- Live regions announce search progress and follow-up answers
- Keyboard: Esc closes the source reader and the guided flow; focus returns to where you were
- Respects `prefers-reduced-motion` and `prefers-color-scheme`
- All sizes are in `rem`, so the text-size control scales the whole interface

## Files
- `index.html`: structure (scales-of-justice logo and hero illustration are inline SVG that follow the theme)
- `styles.css`: design tokens (CSS variables for light and dark) and components
- `data.js`: sample topics, sources, passages and follow-ups
- `app.js`: search, guided flow, reader, follow-ups, theme and size

## Palette
Peach `#F0DAC5`, blush `#E8DFE0`, tan `#DAB692`, deep teal `#4A6163`, with derived neutrals.

## Note
Sample content, paraphrased for demonstration. Not legal advice. Check every legal statement (notice periods, bond limits, break fee scale, urgent repair limit) against official NSW legislation before real use.

## Publish on GitHub Pages
1. Create a public repo and upload these files.
2. Settings, Pages: deploy from branch `main`, folder `/ (root)`.
3. Your live link appears after about a minute.
