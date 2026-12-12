# Feature Specification: Study Flashcards

**Feature Branch**: None created (feature directory: `001-study-flashcards`)

**Created**: 2026-12-12

**Updated**: 2026-12-12 (redesign, home page, history, user menu and card review)

**Status**: Approved by the project owner on 2026-12-12

**Design reference**: [clickable prototype](./mockup/index.html), approved by the project owner

**Input**: User description: "Build a single-page interactive web app (no backend) that will be deployed on Netlify: "Study Flashcards". Acceptance criteria: a deck of at least 8 flashcards, each with a front and a back (data held in the code or a JSON file); cards flip (front ↔ back) on click; each card can be marked as "known" or "to review"; the deck can be shuffled; a progress indicator through the deck; an end-of-session summary (known vs to review) with a "restart" button; visually attractive and responsive."

**Added by the project owner**: Automated tests for the acceptance criteria. In the summary, each group of cards opens as a grid, like a memory game; a card opens in the normal card view, where it can be marked again, with a way back to the grid and to the summary. A full redesign that feels like a real product, with a home page, a history and a user menu with mock data. On the first visit the history and both groups are empty: only the user profile is mock data.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Study the deck (Priority: P1)

A learner starts a session and sees the front of the first card. They click the card to check the back, mark it "known" or "to review", and move on to the next card. They can always see how far through the deck they are.

**Why this priority**: This is the core study activity. Without it, nothing else has value.

**Independent Test**: Start a session, flip a card both ways, then mark every card and check that the progress indicator follows.

**Acceptance Scenarios**:

1. **Given** the home page is showing, **When** the learner clicks "Start studying" or "Study", **Then** a new session starts with the front of the first card and progress at card 1 of the deck total.
2. **Given** a card is showing its front, **When** the learner clicks it, **Then** it flips to show its back.
3. **Given** a card is showing its back, **When** the learner clicks it, **Then** it flips to show its front.
4. **Given** any card except the last, **When** the learner marks it "known" or "to review", **Then** the mark is recorded, the next card appears front side up, and progress advances by one.
5. **Given** a session is in progress, **When** the learner closes it, **Then** the home page appears and the unfinished session is discarded.

---

### User Story 2 - See the summary and restart (Priority: P2)

After marking the last card, the learner sees how many cards they knew and how many they need to review, and can restart to study the deck again.

**Why this priority**: It closes the session and gives the marks a purpose, but depends on the study flow.

**Independent Test**: Mark a chosen number of cards each way, compare the summary with those numbers, then restart.

**Acceptance Scenarios**:

1. **Given** the last card is showing, **When** the learner marks it, **Then** the summary replaces the card and shows the count of "known" and the count of "to review" cards.
2. **Given** a deck of 8 cards with 5 marked "known" and 3 "to review", **When** the summary appears, **Then** it shows 5 known and 3 to review.
3. **Given** the summary is showing, **When** the learner clicks "Restart", **Then** all marks are cleared and the first card appears front side up, with progress back at card 1.

---

### User Story 3 - Shuffle the deck (Priority: P3)

While studying, the learner shuffles the deck so they do not memorise answers by position.

**Why this priority**: It improves repeat study, but the deck can be studied without it.

**Independent Test**: Note the card order, shuffle, go through the deck, and check that every card still appears exactly once.

**Acceptance Scenarios**:

1. **Given** a session is in progress, **When** the learner clicks "Shuffle", **Then** the whole deck is put in a random order and the session starts over: marks are cleared, the first card of the new order shows front side up, and progress returns to card 1.
2. **Given** the deck has been shuffled, **When** the learner goes through it, **Then** every card appears exactly once.

---

### User Story 4 - Go over the cards of a group (Priority: P4)

From the summary, the learner opens the "To review" or the "Known" group and sees all its cards laid out in a grid, like a memory game. They open a card in the normal card view, flip it, and change its mark if they want. They can go back to the grid, and from there to the summary.

**Why this priority**: It turns the summary into something the learner can act on, but needs a completed session.

**Independent Test**: Finish a session with 3 cards "to review", open that group, mark one of its cards "known", and check the grid and the summary.

**Acceptance Scenarios**:

1. **Given** the summary is showing, **When** the learner clicks "To review" or "Known", **Then** a grid shows every card with that mark and no others, each with its question visible.
2. **Given** a grid is showing, **When** the learner clicks a card, **Then** it opens in the normal card view, front side up, with its current mark highlighted, and it flips on click.
3. **Given** a card opened from a grid, **When** the learner gives it the other mark, **Then** the same grid returns without that card, and the card now belongs to the other group.
4. **Given** a card opened from a grid, **When** the learner goes back or chooses the mark it already has, **Then** the same grid returns unchanged.
5. **Given** a mark was changed, **When** the learner goes back from the grid to the summary, **Then** the summary shows the new counts.

---

### User Story 5 - Start from a home page (Priority: P5)

The learner opens the app on a home page that greets them, shows how they are doing and offers to start studying. A menu leads to every part of the app, and a user menu shows a sample profile.

**Why this priority**: It makes the app feel like a real product, but studying works without it.

**Independent Test**: Open the app, compare the home page with the latest session, and follow every link in the menu and the user menu.

**Acceptance Scenarios**:

1. **Given** at least one completed session, **When** the app is opened, **Then** the home page greets "Player" and shows the deck with a "Start studying" button, the day streak, the number of known cards, the number of sessions, the cards to review and the 3 most recent sessions.
2. **Given** the home page is showing, **When** the learner clicks one of the cards to review, **Then** it opens as in User Story 4, and going back leads to the "To review" grid.
3. **Given** any view except an open card, **When** the learner uses the menu, **Then** they can reach Home, Study and History.
4. **Given** the user button is showing, **When** the learner clicks it, **Then** a menu shows the name "Player", a sample email address, the day streak, the number of sessions and a link to History; clicking the button again or anywhere outside closes it.
5. **Given** a first visit, **When** the app is opened, **Then** the home page greets "Player" as a new learner ("Welcome" instead of "Welcome back"), invites the learner to start their first session, shows a streak of 0, 0 known cards and 0 sessions, has no cards to review, and says that there are no sessions yet. Both groups in the menu show 0.

---

### User Story 6 - Look back at past sessions (Priority: P6)

The learner opens the history and sees their sessions with the result of each. On the first visit it is empty, and every session the learner completes is added to it.

**Why this priority**: It shows progress over time, but nothing else depends on it.

**Independent Test**: Open the history on a first visit, complete a session, reload the page, and check that the new session is listed first.

**Acceptance Scenarios**:

1. **Given** a first visit, **When** the learner opens the history, **Then** it says that there are no sessions yet.
2. **Given** the history is showing, **When** the learner looks at a session, **Then** it shows the date, the deck name and the number of known cards out of the deck total, as text and as a bar.
3. **Given** the learner completes a session, **When** they open the history, now or after reloading the page, **Then** that session is listed first.
4. **Given** the learner changes a mark in a group, **When** they open the history, **Then** the latest session shows the new result, and no session has been added.

### Edge Cases

- **All cards marked the same way**: the summary shows the full deck total for that mark and 0 for the other. The empty group's grid says that it has no cards.
- **Last card leaves a group**: the grid says that the group has no cards and still leads back to the summary.
- **Group opened before any session**: the grid says that the group has no cards and offers no way to a summary, because there is none yet.
- **No cards to review**: the home page leaves out that section.
- **Marking without flipping**: allowed; the learner may already know the answer.
- **Flipping repeatedly**: never changes marks or progress.
- **Marking a card while its back is showing**: the next card appears front side up, without revealing its back.
- **Page reloaded**: the home page opens. An unfinished session is lost; completed sessions stay.
- **Saved sessions cannot be read or stored**: the app still works, starting with an empty history.
- **Longest card text at 375px width**: all text stays readable in the card view and in the grid, without being cut off or overflowing horizontally.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The app MUST provide a built-in deck of at least 8 cards, each with non-empty front and back text.
- **FR-002**: The app MUST show one card at a time, front side up when it first appears.
- **FR-003**: Clicking the card MUST flip it between front and back, any number of times.
- **FR-004**: Learners MUST be able to mark the current card as either "known" or "to review", whichever side is showing.
- **FR-005**: Marking a card MUST record the mark and advance to the next card, or to the summary after the last card.
- **FR-006**: Learners MUST be able to shuffle the deck at any point while studying. Shuffling MUST randomise the order of the whole deck, keep every card exactly once, and start the session over.
- **FR-007**: While studying, the app MUST show the current card's position and the deck total, as numbers and as a bar.
- **FR-008**: After the last card is marked, the app MUST show a summary with the number of "known" cards and the number of "to review" cards. Each number opens its group (FR-013).
- **FR-009**: The summary MUST have a "Restart" button that starts a new session at the first card, keeping the current card order. The completed session stays in the history.
- **FR-010**: Every function MUST be usable, with no horizontal overflow, at a 375px wide viewport and at desktop width.
- **FR-011**: The app MUST follow the approved prototype: dark navy background, rounded panels, its typeface and colours, a visible flip transition, and "known" and "to review" in colours that are distinct from each other and the same in every view.
- **FR-012**: The app MUST be a single page with no backend, deployable on Netlify as static files. Home, study, summary, grid and history are views of that page.
- **FR-013**: The summary MUST open a grid for each group, showing the question of every card that has that mark in the latest completed session.
- **FR-014**: A card opened from a grid or from the home page MUST use the same card view as a session, without progress or shuffle, and MUST show its current mark.
- **FR-015**: Changing a mark there MUST update the latest completed session everywhere it appears: groups, summary, home page and history.
- **FR-016**: Learners MUST be able to go back from a card to its grid, and from a grid to the summary.
- **FR-017**: The app MUST open on the home page, with the content listed in User Story 5. Its known count and cards to review come from the latest completed session.
- **FR-018**: A menu MUST lead to Home, Study and History from every view except an open card, at the side on desktop and at the bottom on mobile. On desktop it MUST also show both groups with their counts.
- **FR-019**: A session in progress MUST have a close control that returns to the home page and discards that session.
- **FR-020**: A user menu MUST show the mock profile described in User Story 5. There is no sign-in.
- **FR-021**: The app MUST add every completed session to the history and keep it in the learner's browser between visits.
- **FR-022**: On a first visit the history and both groups MUST be empty, and the home page, grids and history MUST say so as described in User Stories 5 and 6.
- **FR-023**: The number of sessions MUST equal the number listed in the history. The day streak MUST be the number of days in a row, ending today or yesterday, with at least one session in the history.
- **FR-024**: The card MUST say that clicking it shows the other side.

### Key Entities

- **Card**: one study item, with front text (prompt) and back text (answer).
- **Deck**: the ordered set of at least 8 cards; shuffling changes only the order.
- **Session**: one pass through the deck, with the current position and the mark ("known" or "to review") given to each card so far. It is completed when the last card is marked, and then has a date.
- **History**: the completed sessions, newest first. Empty on a first visit.
- **Group**: the cards of the latest completed session that share a mark.
- **Profile**: the mock learner, with the name "Player" and a sample email address.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can go from the home page to the summary of an 8-card deck in under 3 minutes, without instructions.
- **SC-002**: In every completed session, known plus to-review counts equal the deck total and match the marks given.
- **SC-003**: Flipping, marking, shuffling and restarting each take a single click.
- **SC-004**: All acceptance scenarios pass at both 375px and desktop width, with no horizontal scrolling.
- **SC-005**: After any shuffle, 100% of the cards appear exactly once in the session.
- **SC-006**: Automated checks cover every acceptance scenario, and all of them pass at both 375px and desktop width.
- **SC-007**: From the summary, a learner reaches any card in 2 clicks and gets back to the summary in 2 clicks.
- **SC-008**: After any completed session or changed mark, the summary, home page and history show the same counts.
- **SC-009**: Every control that looks clickable does something.

## Assumptions

- The deck topic was not specified; the deck will cover web development basics, in English.
- Marking a card is what advances the deck. There are no separate previous/next controls, so during a session a mark cannot be changed. It can be changed afterwards, from its group.
- Shuffling mid-session starts the session over, so progress and counts always describe one full pass.
- Completed sessions are saved only in the browser they were studied in. Clearing the browser's data empties the history.
- The prototype shows the app after several sessions, so it does not show the empty first visit.
- The grid shows the questions instead of face-down cards, so the learner can choose what to go over.
- Reloading the page puts the deck back in its original order.
- The browser's own back button is not used to move between views.
- Out of scope: creating or editing cards, multiple decks, sign-in and real accounts, search, notifications, and a full session with only the "to review" cards.
