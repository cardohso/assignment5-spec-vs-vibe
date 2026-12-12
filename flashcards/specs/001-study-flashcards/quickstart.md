# Quickstart: Study Flashcards

## Run the app

Open `public/index.html` in a browser. The app needs no installation.

## Run the automated tests

Needs Node.js 20 or later. Install once:

```powershell
npm install
npx playwright install chromium
```

Then, whenever the app changes:

```powershell
npm test
```

Expected: every test passes twice, once at 375px and once at desktop width.

## What the tests check

"US1.2" means User Story 1, acceptance scenario 2.

| Test | Checks | Spec |
|---|---|---|
| A1 | The deck has at least 8 cards, all with front and back text | FR-001 |
| A2 | "Start studying" and "Study" each start a session on the front of card 1 | US1.1, FR-002, FR-007 |
| A3 | Clicking flips the card to the back and to the front again; progress does not change; each side says what a click does | US1.2, US1.3, FR-003, FR-024 |
| A4 | Each mark advances one card, from either side; the next card shows its front at once | US1.4, FR-004, FR-005 |
| A5 | Closing a session, or reloading during one, leads to home and adds nothing to the history | US1.5, FR-019 |
| A6 | No overflow or cut-off text on any card, on either side | FR-010 |
| A7 | The flip is animated, and the two marks have different colours | FR-011 |
| B1 | With 2 cards marked "To review" and the rest "Known", the summary shows those counts | US2.1, FR-008 |
| B2 | With all cards marked the same way, the other count is 0, for each mark | FR-008 |
| B3 | 5 known and 3 to review show as such; "Restart" returns to card 1 in the same order, and the next summary counts only the new marks | US2.2, US2.3, FR-009 |
| C1 | "Shuffle" mid-session changes the order and returns to the front of card 1; the next summary counts only the new marks | US3.1, FR-006 |
| C2 | After a shuffle, every card appears exactly once | US3.2, FR-006 |
| D1 | Each group's grid shows exactly the cards with that mark | US4.1, FR-013 |
| D2 | A tile opens its card on the front, with its mark highlighted and no progress or shuffle, and the card flips | US4.2, FR-014 |
| D3 | Changing a mark, in each direction, moves the card to the other group and updates the summary | US4.3, US4.5, FR-015, FR-016 |
| D4 | Going back, or choosing the same mark, changes nothing | US4.4, FR-016 |
| D5 | When the last card to review becomes known, the grid says it is empty, and home leaves out "Cards to review" | Edge Cases |
| E1 | Home opens first, with the greeting, the three numbers, the cards to review and the 3 newest sessions | US5.1, FR-017 |
| E5 | On a first visit, home invites to a first session, every number is 0, and both groups are empty | US5.5, FR-022 |
| E2 | A card opened from home goes back to the "To review" grid | US5.2 |
| E3 | The menu reaches Home, Study and History, and on desktop both groups with their counts | US5.3, FR-018 |
| E4 | The user menu shows the mock profile, links to History, and closes both ways | US5.4, FR-020 |
| F1 | On a first visit, the history says that there are no sessions yet | US6.1, FR-022 |
| F2 | Each session shows its date, deck name, result and a matching bar | US6.2 |
| F3 | A completed session is listed first, also after a reload | US6.3, FR-021 |
| F4 | Changing a mark updates the latest session in the history and on home, without adding one | US6.4, FR-015, SC-008 |
| F5 | The day streak grows with a session today, stays when the last one was yesterday, and is 0 after a missed day | FR-023 |
| F6 | With unreadable saved data, or with storage blocked, a session can still be completed | Edge Cases |
| G1 | No horizontal overflow on home, user menu, summary, grids and history | FR-010, SC-004 |
| G2 | The app requests nothing except its own files | FR-012 |

## Check by hand

A test cannot decide these:

1. Compare every view with the prototype (`specs/001-study-flashcards/mockup/index.html`) at 375px and at desktop width. It has the same look, and the text is easy to read (FR-011).
2. Flip a card, then mark it from the back. The flip looks smooth and the next answer never appears (FR-005, FR-011).
3. Click everything that looks clickable. Each control does something (SC-009).

## Deploy

On Netlify, publish the `public` folder with no build command. Then study one full session on the live address and reload it: the session is in the history (FR-012, FR-021).
