# Data Model: Study Flashcards

## Card

| Field | Type | Rule |
|---|---|---|
| `id` | text | Unique in the deck; never changes, so saved sessions can refer to it |
| `front` | text | Not empty |
| `back` | text | Not empty |

## Deck

| Field | Type | Rule |
|---|---|---|
| `name` | text | "Web development basics" |
| `cards` | list of cards | At least 8 |

## Current session

Held in memory only. It is lost when the learner closes it or reloads the page.

| Field | Type | Rule |
|---|---|---|
| `order` | list of cards | Every card of the deck exactly once |
| `marks` | list of `"known"` or `"review"` | One per marked card, in `order`; starts empty |

- Current position: number of marks + 1
- Finished: number of marks equals the number of cards

## Completed session

| Field | Type | Rule |
|---|---|---|
| `date` | date, as `YYYY-MM-DD` | The learner's local date when the last card was marked |
| `results` | list of card `id` and `mark` | Every card of the deck exactly once, in the order studied; `mark` is `"known"` or `"review"` |

## History

The list of completed sessions, newest first. It is the only thing saved, as JSON in `localStorage` under `flashcards.sessions`.

On a first visit it is an empty list.

Everything below is worked out from the history and never saved:

- **Groups, summary and home counts**: the marks of the first session in the list; none when the list is empty
- **Number of sessions**: length of the list
- **Day streak**: days in a row with at least one session, counted back from today, or from yesterday if there is none today; otherwise 0

## Profile

| Field | Type | Rule |
|---|---|---|
| `name` | text | "Player" |
| `email` | text | "player@example.com" |

## State transitions

| State | Action | Result |
|---|---|---|
| Any view with the menu | Start studying, Study | New current session, first card, front side up |
| Studying | Flip | Other side shows; nothing else changes |
| Studying, not the last card | Mark | Mark added; next card, front side up |
| Studying, last card | Mark | Session added to the start of the history and saved; summary |
| Studying | Shuffle | New order; marks cleared; first card, front side up |
| Studying | Close | Current session discarded; home |
| Summary | Restart | New current session in the same order |
| Card opened from a grid or home | Other mark | Mark changed in the latest completed session and saved; same group's grid |
| Card opened from a grid or home | Same mark, or back | Nothing changes; same group's grid |
