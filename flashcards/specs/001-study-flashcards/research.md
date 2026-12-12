# Research: Study Flashcards

No item in the Technical Context was left unresolved. These are the decisions behind it.

## Plain HTML, CSS and JavaScript

- **Decision**: No framework, package or build step.
- **Rationale**: The app has six simple views and little shared state. The constitution requires the simpler approach and a justification for any dependency.
- **Alternatives considered**: React with Vite adds an install and a build that no criterion needs.

## Deck as an array in `data.js`

- **Decision**: Keep the 8 cards in a script of their own, with the mock profile.
- **Rationale**: The request allows code or JSON. An array needs no loading or error handling, and the page also works when opened directly from disk.
- **Alternatives considered**: A JSON file has to be fetched, which fails without a local server.

## Flip with a CSS 3D rotation

- **Decision**: Put both faces in the same grid cell and rotate the card by toggling a class. The card is a `<button>`.
- **Rationale**: The cell grows to fit the longer face, so long text is not cut off at 375px. A button is the native element for something clickable.
- **Alternatives considered**: Absolutely positioned faces need a fixed height, which risks cutting off text.

## No flip animation when the card changes

- **Decision**: Moving to another card shows its front immediately, without the rotation.
- **Rationale**: If the card rotated back while its text changed, the next answer would be visible for a moment. The spec forbids that.
- **Alternatives considered**: Waiting for the rotation to finish before changing the text adds a delay to every mark.

## Fisher-Yates shuffle

- **Decision**: Shuffle a copy of the deck with Fisher-Yates.
- **Rationale**: It is a few lines, gives every order the same chance, and only swaps cards, so none is lost or repeated.
- **Alternatives considered**: Sorting with a random comparison is shorter but biased.

## Views as sections of one page

- **Decision**: `index.html` holds one section per view, and the script shows one at a time. Study and an opened card share the same card view.
- **Rationale**: The constitution requires a single page, and showing or hiding a section needs no router. Sharing the card view means that the flip is built and tested once.
- **Alternatives considered**: Building each view from text in the script, as the prototype does, mixes structure and behaviour and is harder to review. Web addresses for each view would make the browser's back button work, but the spec leaves that out.

## Completed sessions in `localStorage`

- **Decision**: Save the list of completed sessions as one entry. Work out everything else from it: counts, groups, streak and number of sessions.
- **Rationale**: It is built into the browser and needs no backend. With a single source, the summary, home page and history cannot disagree (SC-008).
- **Alternatives considered**: IndexedDB is made for much larger data. Saving the counts as well would mean keeping copies in step.

## Saved data that cannot be used

- **Decision**: If the saved entry is missing, unreadable or does not match the deck, start with an empty history. If saving fails, keep working in memory.
- **Rationale**: Private browsing and edited data must not break the app, and the learner can do nothing about either.
- **Alternatives considered**: An error message adds a view that the spec does not ask for.

## Empty first visit

- **Decision**: Start with an empty history. The home page, the grids and the history each have a short text for that state.
- **Rationale**: The project owner asked for it. The learner only ever sees their own results.
- **Alternatives considered**: Sample sessions made the first visit look fuller, but mixed invented results with real ones.

## Lexend served with the app

- **Decision**: Use the Lexend font from the prototype, as a file in `public/fonts/` with its open licence.
- **Rationale**: The app then makes no request to another company's server, and looks the same offline.
- **Alternatives considered**: Linking to Google Fonts, as the prototype does, sends every visitor's address to Google. A system font would not match the approved design.

## Automated tests with Playwright

- **Decision**: One Playwright test file, run in Chromium at 375px and at desktop width. Tests open `public/index.html` from disk and use the page as a learner would.
- **Rationale**: The criteria are about clicking, flipping and fitting the screen, which only a real browser can confirm. Opening the file directly needs no server, and also shows that the app has no backend. Playwright can also fix the date, which the history and streak tests need.
- **Alternatives considered**: Node's built-in test runner needs no dependency, but cannot check the flip or the layout. jsdom simulates a page but does no layout either. More browsers would multiply the run time without covering another criterion.

## Netlify publishing

- **Decision**: Publish `public/` with no build command.
- **Rationale**: The folder is already the finished site.
- **Alternatives considered**: Publishing the project folder would also expose the specs. A `netlify.toml` is not needed, because the folder can be set in Netlify or uploaded directly.
