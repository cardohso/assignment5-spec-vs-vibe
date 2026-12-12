const historyKey = 'flashcards.sessions';

// History: the completed sessions, newest first. It is the only thing saved.

function localDate(daysAgo = 0) {
  const now = new Date();
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
  const pad = (number) => String(number).padStart(2, '0');
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
}

function isValidSession(session) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(session.date) &&
    session.results.length === deck.cards.length &&
    deck.cards.every(({ id }) => session.results.some((result) => result.id === id)) &&
    session.results.every(({ mark }) => mark === 'known' || mark === 'review')
  );
}

function loadSessions() {
  try {
    const saved = JSON.parse(localStorage.getItem(historyKey));
    if (saved.every(isValidSession)) return saved;
  } catch {
    // Nothing saved yet, or the saved data cannot be used.
  }
  return [];
}

function saveSessions() {
  try {
    localStorage.setItem(historyKey, JSON.stringify(sessions));
  } catch {
    // Storage is blocked or full: the app keeps working until the page is closed.
  }
}

const sessions = loadSessions();

// The groups, the summary and the home page all use the latest completed session.
// There is none on a first visit.
function latestResults() {
  return sessions.length > 0 ? sessions[0].results : [];
}

function countMarks(results, value) {
  return results.filter(({ mark }) => mark === value).length;
}

// Days in a row with at least one session, counted back from today, or from yesterday if there is none today.
function countStreak() {
  const dates = new Set(sessions.map(({ date }) => date));
  let daysAgo = dates.has(localDate()) ? 0 : 1;
  let streak = 0;
  while (dates.has(localDate(daysAgo))) {
    streak++;
    daysAgo++;
  }
  return streak;
}

function formatDate(date) {
  if (date === localDate()) return 'Today';
  if (date === localDate(1)) return 'Yesterday';
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function createSessionRow(session) {
  const row = document.querySelector('#session-template').content.firstElementChild.cloneNode(true);
  const known = countMarks(session.results, 'known');
  const total = session.results.length;
  row.querySelector('.session-date').textContent = formatDate(session.date);
  row.querySelector('.session-deck').textContent = deck.name;
  row.querySelector('.session-bar div').style.width = `${(known / total) * 100}%`;
  row.querySelector('.session-result').textContent = `${known} of ${total}`;
  return row;
}

function showSessions(selector, list) {
  const container = document.querySelector(selector);
  if (list.length > 0) container.replaceChildren(...list.map(createSessionRow));
  else container.replaceChildren(document.querySelector('#no-sessions-template').content.cloneNode(true));
}

// Navigation

function showView(name) {
  for (const view of document.querySelectorAll('[data-view]')) view.hidden = view.dataset.view !== name;
  document.querySelector('#frame').hidden = name === 'card';
  const currentItem = name === 'group' ? group : name;
  for (const item of ['home', 'history', 'review', 'known']) {
    document.querySelector(`#menu-${item}`).setAttribute('aria-current', item === currentItem ? 'page' : 'false');
  }
  for (const value of ['review', 'known']) {
    document.querySelector(`#menu-${value} .badge`).textContent = countMarks(latestResults(), value);
  }
  showUserMenu(false);
  window.scrollTo(0, 0);
}

function showUserMenu(open) {
  document.querySelector('#user-menu').hidden = !open;
  document.querySelector('#user-button').setAttribute('aria-expanded', open);
  document.querySelector('#menu-streak').textContent = countStreak();
  document.querySelector('#menu-sessions').textContent = sessions.length;
}

function showHome() {
  const known = countMarks(latestResults(), 'known');
  const review = countMarks(latestResults(), 'review');
  const isFirstVisit = sessions.length === 0;
  document.querySelector('#greeting').textContent = `${isFirstVisit ? 'Welcome' : 'Welcome back'}, ${profile.name}`;
  document.querySelector('#deck-intro').textContent = isFirstVisit ? 'Your deck' : 'Pick up where you left off';
  document.querySelector('#deck-status').textContent = isFirstVisit
    ? `${deck.cards.length} cards. Start your first session.`
    : `${deck.cards.length} cards. You know ${known} and have ${review} to review.`;
  document.querySelector('#home-streak').textContent = countStreak();
  document.querySelector('#home-known').textContent = `${known} of ${deck.cards.length}`;
  document.querySelector('#home-sessions').textContent = sessions.length;
  document.querySelector('#home-review').hidden = review === 0;
  document.querySelector('#home-tiles').replaceChildren(...createTiles('review'));
  showSessions('#recent-sessions', sessions.slice(0, 3));
  showView('home');
}

function showHistory() {
  showSessions('#all-sessions', sessions);
  showView('history');
}

// Card view

const card = document.querySelector('#card');
const cardInner = card.querySelector('.card-inner');
const front = card.querySelector('.front');
const back = card.querySelector('.back');

function showSide(flipped) {
  card.classList.toggle('flipped', flipped);
  front.setAttribute('aria-hidden', flipped);
  back.setAttribute('aria-hidden', !flipped);
}

function showCard({ front: question, back: answer }) {
  // Turn the card to its front without the animation, so the new answer is never visible.
  cardInner.style.transition = 'none';
  showSide(false);
  front.querySelector('.card-text').textContent = question;
  back.querySelector('.card-text').textContent = answer;
  cardInner.offsetWidth; // makes the browser apply the change before the animation is turned back on
  cardInner.style.transition = '';
}

// Going over the cards of the latest completed session

let group = 'review'; // the group whose grid is showing, or was showing before a card was opened
let openedResult = null; // the result of the opened card; null while studying

function createTile(result, index) {
  const tile = document.querySelector('#tile-template').content.firstElementChild.cloneNode(true);
  tile.classList.add(result.mark);
  tile.querySelector('.tile-question').textContent = deck.cards.find(({ id }) => id === result.id).front;
  tile.querySelector('.tile-number').textContent = `Card ${index + 1}`;
  tile.addEventListener('click', () => openCard(result));
  return tile;
}

function createTiles(value) {
  return latestResults().flatMap((result, index) => (result.mark === value ? [createTile(result, index)] : []));
}

function showGroup(value) {
  group = value;
  const tiles = createTiles(value);
  document.querySelector('#group-title').textContent = `${value === 'known' ? 'Known' : 'To review'} (${tiles.length})`;
  document.querySelector('#back-to-summary').hidden = sessions.length === 0;
  document.querySelector('#group-empty').hidden = tiles.length > 0;
  document.querySelector('#group-tiles').replaceChildren(...tiles);
  showView('group');
}

// The card view has two uses: studying, and going over one card that already has a mark.
function setUpCardView(result) {
  openedResult = result;
  document.querySelector('#back-to-cards').hidden = !result;
  document.querySelector('#progress').hidden = Boolean(result);
  document.querySelector('#shuffle').hidden = Boolean(result);
  for (const value of ['known', 'review']) {
    const button = document.querySelector(`#mark-${value}`);
    if (result) button.setAttribute('aria-pressed', result.mark === value);
    else button.removeAttribute('aria-pressed');
  }
}

function openCard(result) {
  group = result.mark;
  setUpCardView(result);
  showCard(deck.cards.find(({ id }) => id === result.id));
  showView('card');
}

// Current session

let order = deck.cards;
let marks = []; // "known" or "review" for each card marked so far, in the same order

function showCurrentCard() {
  const position = marks.length + 1;
  const progress = document.querySelector('#progress');
  progress.setAttribute('aria-valuenow', position);
  progress.setAttribute('aria-valuemax', order.length);
  progress.querySelector('.progress-fill').style.width = `${(position / order.length) * 100}%`;
  document.querySelector('#position').textContent = position;
  document.querySelector('#total').textContent = order.length;
  showCard(order[marks.length]);
}

function showSummary() {
  document.querySelector('#known-count').textContent = countMarks(latestResults(), 'known');
  document.querySelector('#review-count').textContent = countMarks(latestResults(), 'review');
  showView('summary');
}

function finishSession() {
  sessions.unshift({
    date: localDate(),
    results: order.map(({ id }, index) => ({ id, mark: marks[index] })),
  });
  saveSessions();
  showSummary();
}

function startSession() {
  marks = [];
  setUpCardView(null);
  showCurrentCard();
  showView('card');
}

// Fisher-Yates: every order is equally likely and no card is lost or repeated.
function shuffle(cards) {
  const shuffled = [...cards];
  for (let last = shuffled.length - 1; last > 0; last--) {
    const pick = Math.floor(Math.random() * (last + 1));
    [shuffled[last], shuffled[pick]] = [shuffled[pick], shuffled[last]];
  }
  return shuffled;
}

function mark(value) {
  if (openedResult) {
    openedResult.mark = value;
    saveSessions();
    showGroup(group);
    return;
  }
  marks.push(value);
  if (marks.length < order.length) showCurrentCard();
  else finishSession();
}

// Page content and clicks

document.querySelector('#user-button').textContent = profile.name[0];
document.querySelector('#menu-name').textContent = profile.name;
document.querySelector('#menu-email').textContent = profile.email;
for (const element of document.querySelectorAll('.deck-name')) element.textContent = deck.name;

document.querySelector('#start').addEventListener('click', startSession);
document.querySelector('#menu-study').addEventListener('click', startSession);
document.querySelector('#restart').addEventListener('click', startSession);
document.querySelector('#summary-home').addEventListener('click', showHome);
document.querySelector('#menu-home').addEventListener('click', showHome);
document.querySelector('#menu-history').addEventListener('click', showHistory);
document.querySelector('#menu-review').addEventListener('click', () => showGroup('review'));
document.querySelector('#menu-known').addEventListener('click', () => showGroup('known'));
document.querySelector('#user-button').addEventListener('click', () => {
  showUserMenu(document.querySelector('#user-menu').hidden);
});
document.querySelector('#see-history').addEventListener('click', showHistory);
document.addEventListener('click', ({ target }) => {
  if (!target.closest('#user-menu, #user-button')) showUserMenu(false);
});
document.querySelector('#open-review').addEventListener('click', () => showGroup('review'));
document.querySelector('#open-known').addEventListener('click', () => showGroup('known'));
document.querySelector('#back-to-summary').addEventListener('click', showSummary);
document.querySelector('#back-to-cards').addEventListener('click', () => showGroup(group));
document.querySelector('#close').addEventListener('click', () => {
  if (openedResult) showGroup(group);
  else showHome();
});
card.addEventListener('click', () => showSide(!card.classList.contains('flipped')));
document.querySelector('#mark-known').addEventListener('click', () => mark('known'));
document.querySelector('#mark-review').addEventListener('click', () => mark('review'));
document.querySelector('#shuffle').addEventListener('click', () => {
  order = shuffle(order);
  startSession();
});

showHome();
