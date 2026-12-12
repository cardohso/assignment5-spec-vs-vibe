# UI Contract: Study Flashcards

Exactly one view is visible at a time. All labels are in English. The look of every view follows the [approved prototype](../mockup/index.html).

## Frame

Shown around home, summary, grid and history. Study and an opened card hide it.

| Element | Shows | On click |
|---|---|---|
| Menu: "Home", "Study", "History" | Icon and label; the current view is highlighted | Opens home, a new session, or history |
| Menu: "To review", "Known" (desktop only) | Label and number of cards | Opens that group's grid |
| User button, "User menu" | First letter of the name | Opens or closes the user menu |
| User menu | Name, email, day streak, number of sessions | "See history" opens history; a click outside closes the menu |

The menu is at the side on desktop and at the bottom on mobile.

## Home

| Element | Shows | On click |
|---|---|---|
| Greeting | "Welcome back, Player"; before any session, "Welcome, Player" | Nothing |
| Deck panel | Deck name, number of cards, known and to-review counts, illustration. Before any session: "Your deck" and "8 cards. Start your first session." instead of the counts | "Start studying" starts a session |
| Three numbers | Day streak, known cards of the total, number of sessions | Nothing |
| "Cards to review" | One tile per card to review; left out when there are none | Opens that card |
| "Recent sessions" | The 3 newest sessions, as in the history, or "No sessions yet." | Nothing |

## Card view

Used by study and by a card opened from a grid or from home.

| Element | In study | Opened card | On click |
|---|---|---|---|
| Close button | Yes | Yes | Study: home. Opened card: the group's grid |
| "Back to cards" | No | Yes | The group's grid |
| Progress | Bar with the current position and the total | No | Nothing |
| Card | Front: "Question", text, "Click to see the answer". Back: "Answer", text, "Click to see the question" | Same | Flips |
| "To review" and "Known" | Record the mark and advance | Change the mark and return to the grid; the current mark is highlighted | |
| "Shuffle" | Yes | No | Shuffles the deck and starts over |

The side of the card that is not showing has `aria-hidden="true"`. Screen readers then skip it, and the tests can tell which side is showing.

## Summary

| Element | Shows | On click |
|---|---|---|
| Title | "Session complete" | Nothing |
| "To review" and "Known" panels | Number of cards with that mark | Opens that group's grid |
| "Restart" | Label | New session in the same order |
| "Home" | Label | Home |

## Grid

| Element | Shows | On click |
|---|---|---|
| "Back to summary" | Label; left out before any session | Summary of the latest completed session |
| Title | Group name and number of cards | Nothing |
| Card tiles | Question and position in the session, in the group's colour | Opens the card |
| Empty group | "No cards in this group." | Nothing |

## History

One row per session, newest first: date ("Today", "Yesterday", or a date such as "9 Dec"), deck name, a bar, and the result as "5 of 8". Before any session: "No sessions yet."

## Layout

- No horizontal scrolling from 375px up.
- Amber always means "to review" and green always means "known", together with the label.
