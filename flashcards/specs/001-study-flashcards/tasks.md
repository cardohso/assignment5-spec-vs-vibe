# Tasks: Study Flashcards

**Input**: Design documents from `specs/001-study-flashcards/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui.md, quickstart.md, mockup/index.html

**Tests**: Requested by the project owner. Tests A1 to G2 are defined in `quickstart.md`. Each story's tests are written first and run before the story is built; those for new behaviour must fail.

**Organization**: Tasks are grouped by user story. Stop for the project owner's review at each of the four checkpoints.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: The user story the task belongs to

## Done before the redesign

T001 to T017 built the first version of User Stories 1 and 2. The test setup, the session logic and the flip are kept; the page and its styles are replaced below. The old T018 to T022 were never started, and the tasks below replace them.

- [X] T001-T003 Page skeleton, Playwright setup in `package.json` and `playwright.config.js`
- [X] T004-T012 First version of User Story 1 in `public/`, with its tests in `tests/flashcards.spec.js`
- [X] T013-T017 First version of User Story 2 in `public/`, with its tests in `tests/flashcards.spec.js`

---

## Phase 1: Setup

- [X] T018 [P] Add the Lexend font file and its licence to `public/fonts/`
- [X] T019 [P] Create `public/data.js` with the deck moved from `public/app.js`, the mock profile and the sample results, following `data-model.md` `Card.id`, `Card.front`, `Card.back`, `Deck.name`, `Deck.cards`, `Profile.name` and `Profile.email`

---

## Phase 2: Foundational

**Purpose**: The history, the navigation and the frame used by every story

- [X] T020 Add the history to `public/app.js`: load, check, save, and create the sample sessions on a first visit, following `data-model.md` `Completed session.date` and `Completed session.results`; keep working in memory when storage fails (see `research.md`)
- [X] T021 Replace the page structure in `public/index.html` with the frame from `contracts/ui.md` (menu and user button), one section per view, and the deck panel with "Start studying" on home
- [X] T022 [P] Replace `public/style.css` with the base of the prototype's design: font, colours, buttons, and the menu at the side on desktop and at the bottom on mobile
- [X] T023 Show one view at a time in `public/app.js`, hide the frame on the card view, and connect Home, Study and History in the menu

---

## Phase 3: User Story 1 - Study the deck (Priority: P1) 🎯 MVP

**Goal**: The learner starts from home, flips cards, marks them and sees their progress, in the new design.

**Independent Test**: Tests A1 to A7 pass at both widths.

- [X] T024 [US1] Adapt tests A1 to A7 in `tests/flashcards.spec.js` to the new design and run them; A2, A3 and A5 must fail
- [X] T025 [US1] Add the card view to `public/index.html` as defined in `contracts/ui.md`, without Shuffle, and style it in `public/style.css` as in the prototype
- [X] T026 [US1] Connect the existing session, flip and mark code in `public/app.js` to the card view, following `data-model.md` `Current session.order` and `Current session.marks`; add the close button, which discards the session
- [X] T027 [US1] Run tests A1 to A7 in `tests/flashcards.spec.js` until they pass, then compare the view with the prototype at both widths

**Checkpoint 1**: The new design is in place and the deck can be studied. Stop for review.

---

## Phase 4: User Story 2 - See the summary and restart (Priority: P2)

**Goal**: The learner sees the result of the session and can start again.

**Independent Test**: Tests B1 to B3 pass at both widths.

- [X] T028 [US2] Adapt tests B1 to B3 in `tests/flashcards.spec.js` to start from home, and run them; they must fail
- [X] T029 [US2] Add the summary to `public/index.html` as defined in `contracts/ui.md`, and style it in `public/style.css`
- [X] T030 [US2] Add the completed session to the history after the last mark, show the summary from it, and connect "Restart" and "Home", in `public/app.js`
- [X] T031 [US2] Run tests A1 to B3 in `tests/flashcards.spec.js` until they pass

---

## Phase 5: User Story 3 - Shuffle the deck (Priority: P3)

**Goal**: The learner studies the deck in a random order.

**Independent Test**: Tests C1 and C2 pass at both widths.

- [X] T032 [US3] Write tests C1 and C2 in `tests/flashcards.spec.js` and confirm that they fail; C1 fixes the random numbers so that the new order is always different
- [X] T033 [US3] Add the "Shuffle" button to the card view in `public/index.html`, shown only while studying, and style it in `public/style.css`
- [X] T034 [US3] Make "Shuffle" reorder the whole deck with Fisher-Yates and start the session over, in `public/app.js`
- [X] T035 [US3] Run tests A1 to C2 in `tests/flashcards.spec.js` until they pass, then compare the summary and the card view with the prototype at both widths

**Checkpoint 2**: A full session works, with shuffle, summary and restart. Every original acceptance criterion is met. Stop for review.

---

## Phase 6: User Story 4 - Go over the cards of a group (Priority: P4)

**Goal**: The learner opens a group as a grid, opens its cards and changes their marks.

**Independent Test**: Tests D1 to D5 pass at both widths.

- [X] T036 [US4] Write tests D1 to D5 in `tests/flashcards.spec.js`, leaving the home part of D5 for T041, and confirm that they fail
- [X] T037 [US4] Add the grid to `public/index.html` as defined in `contracts/ui.md`, and style the tiles in `public/style.css` as in the prototype
- [X] T038 [US4] Show a group's cards from the latest completed session, open a card in the card view with its mark highlighted, and connect the ways back, in `public/app.js`
- [X] T039 [US4] Make a changed mark update `Completed session.results` (see `data-model.md`), save it and return to the grid, in `public/app.js`
- [X] T040 [US4] Run tests A1 to D5 in `tests/flashcards.spec.js` until they pass, then compare the grid and an opened card with the prototype at both widths

**Checkpoint 3**: Cards can be reviewed and marked again from the summary. Stop for review.

---

## Phase 7: User Story 5 - Start from a home page (Priority: P5)

**Goal**: The home page shows how the learner is doing, and the menus lead everywhere.

**Independent Test**: Tests E1 to E4 pass at both widths.

- [X] T041 [US5] Write tests E1 to E4 and the home part of D5 in `tests/flashcards.spec.js` and confirm that they fail
- [X] T042 [US5] Add the illustration, the three numbers, the cards to review, the recent sessions and the user menu to `public/index.html` as defined in `contracts/ui.md`, and style them in `public/style.css`
- [X] T043 [US5] Fill the home page from the history in `public/app.js`, including the day streak and the number of sessions as defined in `data-model.md`
- [X] T044 [US5] Add both groups with their counts to the desktop menu, and make the user menu open and close, in `public/index.html` and `public/app.js`
- [X] T045 [US5] Run tests A1 to E4 in `tests/flashcards.spec.js` until they pass

---

## Phase 8: User Story 6 - Look back at past sessions (Priority: P6)

**Goal**: The learner sees every session with its result.

**Independent Test**: Tests F1 to F6 pass at both widths.

- [X] T046 [US6] Write tests F1 to F6 in `tests/flashcards.spec.js`, with a fixed date, and run them; F1 to F4 must fail, while F5 and F6 may already pass because of T020 and T043
- [X] T047 [US6] Add the history view to `public/index.html`, styled with the session rows of home in `public/style.css`, and fill it in `public/app.js`
- [X] T048 [US6] Run tests A1 to F6 in `tests/flashcards.spec.js` until they pass

---

## Phase 9: Final check

- [X] T049 Write tests G1 and G2 in `tests/flashcards.spec.js` and fix what they find
- [X] T050 Run `npm test` and the manual checks in `specs/001-study-flashcards/quickstart.md` on the finished `public/` folder, and fix what fails

**Checkpoint 4**: The whole spec is met. Stop for review.

## Change after checkpoint 4: empty first visit

Requested by the project owner on 2026-12-12.

- [X] T051 Adapt the tests in `tests/flashcards.spec.js` that relied on sample sessions, add E5, and confirm that E5 and F1 fail
- [X] T052 Remove the sample sessions from `public/data.js` and `public/app.js`, and add the texts for the empty state to `public/index.html`
- [X] T053 Run `npm test` and compare the empty views at both widths

Deploying to Netlify is done by the project owner, following the Deploy section of `quickstart.md`.

---

## Dependencies & Execution Order

- **Setup → Foundational → User Story 1 → User Story 2**: each needs the one before it.
- **User Story 3** needs User Story 1. Its test C1 also reads the summary of User Story 2.
- **User Story 4** needs User Story 2.
- **User Story 5** needs User Story 4, because home opens cards and groups.
- **User Story 6** needs User Story 2. Its test F4 also uses User Stories 4 and 5.
- **Final check** needs every story.

## Parallel Opportunities

- T018 and T019 touch different files.
- T022 can be written alongside T020.

The rest share files and run in order.

## Implementation Strategy

1. **Checkpoint 1**: new design and studying (T018 to T027).
2. **Checkpoint 2**: summary, restart and shuffle (T028 to T035). This is the smallest version that meets the original request.
3. **Checkpoint 3**: review of cards by group (T036 to T040).
4. **Checkpoint 4**: home page, history and final check (T041 to T050). Then stop, as the constitution requires.
