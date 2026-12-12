# Implementation Plan: Study Flashcards

**Branch**: `main` (no feature branch) | **Date**: 2026-12-12 (updated for the redesign) | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-study-flashcards/spec.md`

## Summary

A single page with six views: home, study, summary, group grid, card and history. It is built with plain HTML, CSS and JavaScript, with no runtime dependencies and no build step. Completed sessions are saved in the browser. The look follows the [approved prototype](./mockup/index.html). Automated browser tests check every acceptance scenario. See [research.md](./research.md) for the decisions.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript (ES2020), run directly by the browser

**Primary Dependencies**: None in the app. For development only: Playwright (`@playwright/test`), which needs Node.js 20 or later

**Storage**: The browser's `localStorage`, for completed sessions only. See [data-model.md](./data-model.md)

**Testing**: Playwright in Chromium, with every test run at 375px and at desktop width; a short manual check for what a test cannot judge. See [quickstart.md](./quickstart.md)

**Target Platform**: Current versions of Chrome, Edge, Firefox and Safari; hosted on Netlify as static files

**Project Type**: Static single-page web app

**Performance Goals**: No specific target; every click updates the page immediately

**Constraints**: No backend, no horizontal overflow from 375px up, no network requests beyond the page's own files

**Scale/Scope**: One page, six views, one deck of 8 cards, one mock user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle or rule | Before research | After design | How the plan meets it |
|---|---|---|---|
| I. Static Single-Page App | Pass | Pass | One HTML page; the views are sections of it. Saved sessions stay in the browser |
| II. Simplicity First | Pass | Pass | Every view traces to a user story. No framework, router or storage library |
| III. Responsive by Default | Pass | Pass | The menu moves from the side to the bottom on mobile; every test runs at both sizes |
| Dependencies and build step justified | Pass | Pass | No build step. Playwright is the only dependency: it checks the acceptance scenarios in a real browser at both widths (SC-004, SC-006) and is never published |
| Testable criteria before planning | Pass | Pass | The spec has acceptance scenarios for all six stories |

## Project Structure

### Documentation (this feature)

```text
specs/001-study-flashcards/
├── spec.md
├── plan.md              # This file
├── research.md          # Technical decisions
├── data-model.md        # Card, session, history and profile
├── quickstart.md        # How to run and check the app
├── contracts/
│   └── ui.md            # What each view shows and what each control does
├── mockup/
│   └── index.html       # Approved design prototype; not part of the app
├── checklists/
│   └── requirements.md
└── tasks.md             # Updated by /speckit-tasks after this plan is approved
```

### Source Code (this folder)

```text
public/
├── index.html           # Page structure: the six views, the menu and the user menu
├── style.css            # Design of the approved prototype
├── data.js              # Deck and mock profile
├── app.js               # Session, history, navigation and click handling
└── fonts/               # Lexend font file and its licence

tests/
└── flashcards.spec.js   # Automated acceptance tests

package.json             # "npm test" and the Playwright dev dependency
package-lock.json        # Exact installed versions
playwright.config.js     # The two screen sizes
.gitignore               # Leaves out node_modules and test output
```

**Structure Decision**: The app lives in `public/` so that Netlify publishes only those files, not the specs, the prototype or the tests. `data.js` keeps the content that the project owner may want to edit apart from the code.

## What happens to the code that exists

User Stories 1 and 2 were built before the redesign. Their session logic, the flip and the card change without animation are kept. The page structure and the styles are replaced, and the tests are adapted to start from the home page.

## Complexity Tracking

No constitution violations to justify.
