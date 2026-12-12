const path = require('path');
const { pathToFileURL } = require('url');
const { test, expect } = require('@playwright/test');

const pageUrl = pathToFileURL(path.join(__dirname, '../public/index.html')).href;

const view = (page, name) => page.locator(`[data-view="${name}"]`);
const card = (page) => page.locator('#card');
const front = (page) => page.locator('#card .front');
const back = (page) => page.locator('#card .back');
const button = (page, name) => page.getByRole('button', { name, exact: true });
const savedHistory = (page) => page.evaluate(() => localStorage.getItem('flashcards.sessions'));

// Vertical scale of the card's rotation: 1 is front side up, -1 is back side up.
const rotation = (page) =>
  page.locator('#card .card-inner').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m22);

async function startSession(page) {
  await button(page, 'Start studying').click();
  await expect(view(page, 'card')).toBeVisible();
}

async function deckSize(page) {
  return Number(await page.locator('#total').textContent());
}

async function expectPosition(page, position, total) {
  await expect(page.locator('#position')).toHaveText(String(position));
  await expect(page.locator('#total')).toHaveText(String(total));
  const filled = await page.getByRole('progressbar').evaluate((bar) => {
    return parseFloat(bar.querySelector('.progress-fill').style.width);
  });
  expect(filled).toBeCloseTo((position / total) * 100);
}

async function expectFront(page) {
  await expect(front(page)).toHaveAttribute('aria-hidden', 'false');
  await expect(back(page)).toHaveAttribute('aria-hidden', 'true');
  await expect.poll(() => rotation(page)).toBeCloseTo(1);
}

async function expectBack(page) {
  await expect(front(page)).toHaveAttribute('aria-hidden', 'true');
  await expect(back(page)).toHaveAttribute('aria-hidden', 'false');
  await expect.poll(() => rotation(page)).toBeCloseTo(-1);
}

async function expectNoOverflow(page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

async function expectTextFits(face) {
  const fits = await face.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const text = range.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    return text.left >= box.left && text.right <= box.right && text.top >= box.top && text.bottom <= box.bottom;
  });
  expect(fits).toBe(true);
}

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

test.describe('User Story 1: study the deck', () => {
  test('A1: the deck has at least 8 cards with front and back text', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    expect(total).toBeGreaterThanOrEqual(8);
    for (let position = 1; position <= total; position++) {
      await expectPosition(page, position, total);
      await expect(front(page).locator('.card-text')).toHaveText(/\S/);
      await expect(back(page).locator('.card-text')).toHaveText(/\S/);
      if (position < total) await button(page, 'Known').click();
    }
  });

  for (const name of ['Start studying', 'Study']) {
    test(`A2: "${name}" starts a session on the front of the first card`, async ({ page }) => {
      await expect(view(page, 'home')).toBeVisible();
      await button(page, name).click();
      await expect(view(page, 'home')).toBeHidden();
      await expectPosition(page, 1, await deckSize(page));
      await expectFront(page);
    });
  }

  test('A3: clicking flips the card both ways without changing progress', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    await expect(front(page)).toContainText('Click to see the answer');
    await card(page).click();
    await expectBack(page);
    await expect(back(page)).toContainText('Click to see the question');
    await expectPosition(page, 1, total);
    await card(page).click();
    await expectFront(page);
    await expectPosition(page, 1, total);
  });

  for (const mark of ['Known', 'To review']) {
    test(`A4: "${mark}" advances one card from either side`, async ({ page }) => {
      await startSession(page);
      const total = await deckSize(page);
      const firstQuestion = await front(page).textContent();
      await button(page, mark).click();
      await expectPosition(page, 2, total);
      await expect(front(page)).not.toHaveText(firstQuestion);
      await expectFront(page);

      await card(page).click();
      await expectBack(page);
      // Read the rotation in the same step as the click, so an animation back to the front would be caught.
      const rotationAfterMark = await button(page, mark).evaluate((el) => {
        el.click();
        const inner = document.querySelector('#card .card-inner');
        return new DOMMatrix(getComputedStyle(inner).transform).m22;
      });
      expect(rotationAfterMark).toBeCloseTo(1);
      await expectPosition(page, 3, total);
      await expectFront(page);
    });
  }

  for (const [action, leave] of [
    ['closing', (page) => button(page, 'Close').click()],
    ['reloading', (page) => page.reload()],
  ]) {
    test(`A5: ${action} during a session leads to home and discards it`, async ({ page }) => {
      const historyBefore = await savedHistory(page);
      await startSession(page);
      const total = await deckSize(page);
      await button(page, 'Known').click();
      await expectPosition(page, 2, total);
      await leave(page);
      await expect(view(page, 'home')).toBeVisible();
      await expect(view(page, 'card')).toBeHidden();
      expect(await savedHistory(page)).toBe(historyBefore);
      await startSession(page);
      await expectPosition(page, 1, total);
    });
  }

  test('A6: every card fits the screen on both sides', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    for (let position = 1; position <= total; position++) {
      await expectPosition(page, position, total);
      await expectFront(page);
      await expectTextFits(front(page));
      await expectNoOverflow(page);
      await card(page).click();
      await expectNoOverflow(page); // also while the card is turning
      await expectBack(page);
      await expectTextFits(back(page));
      await expectNoOverflow(page);
      if (position < total) await button(page, 'Known').click();
    }
  });

  test('A7: the flip is animated and the two marks have different colours', async ({ page }) => {
    await startSession(page);
    const duration = await page
      .locator('#card .card-inner')
      .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration));
    expect(duration).toBeGreaterThan(0);
    const colour = (name) => button(page, name).locator('svg').evaluate((el) => getComputedStyle(el).color);
    expect(await colour('Known')).not.toBe(await colour('To review'));
  });
});

// Marks every card of the session that is showing and returns the questions in the order shown.
// The first `reviewCount` cards are marked "To review" and the rest "Known".
async function studyDeck(page, reviewCount) {
  const total = await deckSize(page);
  const questions = [];
  for (let position = 1; position <= total; position++) {
    await expectPosition(page, position, total);
    questions.push(await front(page).locator('.card-text').textContent());
    await button(page, position <= reviewCount ? 'To review' : 'Known').click();
  }
  return questions;
}

async function expectSummary(page, known, review) {
  await expect(view(page, 'summary')).toBeVisible();
  await expect(view(page, 'card')).toBeHidden();
  await expect(page.locator('#known-count')).toHaveText(String(known));
  await expect(page.locator('#review-count')).toHaveText(String(review));
}

test.describe('User Story 2: see the summary and restart', () => {
  test('B1: the summary shows how many cards got each mark', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    await studyDeck(page, 2);
    await expectSummary(page, total - 2, 2);
  });

  test('B2: marking every card the same way leaves the other count at 0', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    await studyDeck(page, 0);
    await expectSummary(page, total, 0);
    await button(page, 'Restart').click();
    await studyDeck(page, total);
    await expectSummary(page, 0, total);
  });

  test('B3: "Restart" starts a new session in the same order', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    const firstOrder = await studyDeck(page, 3);
    await expectSummary(page, total - 3, 3);
    await button(page, 'Restart').click();
    await expect(view(page, 'summary')).toBeHidden();
    await expectPosition(page, 1, total);
    await expectFront(page);
    expect(await studyDeck(page, 1)).toEqual(firstOrder);
    await expectSummary(page, total - 1, 1);
  });
});

test.describe('User Story 3: shuffle the deck', () => {
  test('C1: "Shuffle" changes the order and starts the session over', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    const firstOrder = await studyDeck(page, 0);
    await button(page, 'Restart').click();
    await button(page, 'To review').click();
    await button(page, 'To review').click();
    await card(page).click();
    await expectBack(page);

    // With fixed random numbers the new order is always the same, and different from the first one.
    await page.evaluate(() => {
      Math.random = () => 0;
    });
    await button(page, 'Shuffle').click();
    await expectPosition(page, 1, total);
    await expectFront(page);
    const newOrder = await studyDeck(page, 1);
    expect(newOrder).not.toEqual(firstOrder);
    await expectSummary(page, total - 1, 1);

    await button(page, 'Restart').click();
    expect(await studyDeck(page, 0)).toEqual(newOrder);
  });

  test('C2: after a shuffle every card appears exactly once', async ({ page }) => {
    await startSession(page);
    const firstOrder = await studyDeck(page, 0);
    await button(page, 'Restart').click();
    await button(page, 'Shuffle').click();
    const newOrder = await studyDeck(page, 0);
    expect([...newOrder].sort()).toEqual([...firstOrder].sort());
  });
});

const tiles = (page) => view(page, 'group').locator('.tile');
const tileQuestions = (page) => tiles(page).locator('.tile-question').allTextContents();

// Opens a group from the summary. The panel's name includes its count, so it is found by its start.
async function openGroup(page, name) {
  await view(page, 'summary').getByRole('button', { name: new RegExp(`^${name}`) }).click();
  await expect(view(page, 'group')).toBeVisible();
  await expect(view(page, 'summary')).toBeHidden();
}

async function expectGroup(page, name, questions) {
  await expect(view(page, 'group').getByRole('heading')).toHaveText(`${name} (${questions.length})`);
  expect(await tileQuestions(page)).toEqual(questions);
}

test.describe('User Story 4: go over the cards of a group', () => {
  test('D1: each group shows exactly the cards with that mark', async ({ page }) => {
    await startSession(page);
    const questions = await studyDeck(page, 3);
    for (const [name, expected] of [
      ['To review', questions.slice(0, 3)],
      ['Known', questions.slice(3)],
    ]) {
      await openGroup(page, name);
      await expectGroup(page, name, expected);
      for (const tile of await tiles(page).all()) await expectTextFits(tile);
      await expectNoOverflow(page);
      await button(page, 'Back to summary').click();
      await expectSummary(page, questions.length - 3, 3);
    }
  });

  test('D2: a tile opens its card with its mark highlighted', async ({ page }) => {
    await startSession(page);
    const questions = await studyDeck(page, 3);
    for (const [name, other, question] of [
      ['To review', 'Known', questions[1]],
      ['Known', 'To review', questions[4]],
    ]) {
      await openGroup(page, name);
      await tiles(page).filter({ hasText: question }).click();
      await expect(view(page, 'card')).toBeVisible();
      await expect(front(page).locator('.card-text')).toHaveText(question);
      await expectFront(page);
      await expect(button(page, name)).toHaveAttribute('aria-pressed', 'true');
      await expect(button(page, other)).toHaveAttribute('aria-pressed', 'false');
      await expect(page.getByRole('progressbar')).toBeHidden();
      await expect(button(page, 'Shuffle')).toBeHidden();
      await card(page).click();
      await expectBack(page);
      await button(page, 'Back to cards').click();
      await button(page, 'Back to summary').click();
    }

    // A new session shows the card view as before.
    await button(page, 'Restart').click();
    await expect(page.getByRole('progressbar')).toBeVisible();
    await expect(button(page, 'Shuffle')).toBeVisible();
    await expect(button(page, 'Back to cards')).toBeHidden();
    await expect(button(page, 'Known')).not.toHaveAttribute('aria-pressed');
  });

  for (const [name, other, changed] of [
    ['To review', 'Known', 1],
    ['Known', 'To review', 4],
  ]) {
    test(`D3: changing "${name}" to "${other}" moves the card to the other group`, async ({ page }) => {
      await startSession(page);
      const questions = await studyDeck(page, 3);
      const total = questions.length;
      const isReview = (index) => (index === changed ? other === 'To review' : index < 3);
      const review = questions.filter((question, index) => isReview(index));
      const known = questions.filter((question, index) => !isReview(index));

      await openGroup(page, name);
      await tiles(page).filter({ hasText: questions[changed] }).click();
      await button(page, other).click();
      await expect(view(page, 'group')).toBeVisible();
      await expectGroup(page, name, name === 'To review' ? review : known);
      await button(page, 'Back to summary').click();
      await expectSummary(page, known.length, review.length);
      expect(known.length + review.length).toBe(total);
      await openGroup(page, other);
      await expectGroup(page, other, other === 'To review' ? review : known);
    });
  }

  test('D4: going back or choosing the same mark changes nothing', async ({ page }) => {
    await startSession(page);
    const questions = await studyDeck(page, 3);
    const historyBefore = await savedHistory(page);
    await openGroup(page, 'To review');
    for (const name of ['Back to cards', 'Close', 'To review']) {
      await tiles(page).first().click();
      await button(page, name).click();
      await expect(view(page, 'group')).toBeVisible();
      await expectGroup(page, 'To review', questions.slice(0, 3));
    }
    expect(await savedHistory(page)).toBe(historyBefore);
  });

  test('D5: the grid says when its last card has left', async ({ page }) => {
    await startSession(page);
    const total = await deckSize(page);
    await studyDeck(page, 1);
    await openGroup(page, 'To review');
    await expect(page.getByText('No cards in this group.')).toBeHidden();
    await tiles(page).first().click();
    await button(page, 'Known').click();
    await expectGroup(page, 'To review', []);
    await expect(page.getByText('No cards in this group.')).toBeVisible();
    await button(page, 'Back to summary').click();
    await expectSummary(page, total, 0);
    await view(page, 'summary').getByRole('button', { name: 'Home', exact: true }).click();
    await expect(view(page, 'home')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cards to review' })).toBeHidden();
  });
});

const menu = (page, name) => page.locator('#menu').getByRole('button', { name });
const homeTiles = (page) => view(page, 'home').locator('.tile');
const rows = (page, viewName) => view(page, viewName).locator('.session');

async function expectNumbers(page, { streak, known, sessions }) {
  await expect(page.locator('#home-streak')).toHaveText(String(streak));
  await expect(page.locator('#home-known')).toHaveText(known);
  await expect(page.locator('#home-sessions')).toHaveText(String(sessions));
}

// Sets the app's date to noon on the given day of December 2026.
const setDay = (page, day) => page.clock.setFixedTime(new Date(2026, 11, day, 12));

async function completeSession(page, reviewCount) {
  await menu(page, 'Study').click();
  return studyDeck(page, reviewCount);
}

test.describe('User Story 5: start from a home page', () => {
  test('E1: the app opens on a home page with the latest results', async ({ page }) => {
    for (const reviewCount of [1, 5, 4, 3]) await completeSession(page, reviewCount);
    await page.reload();
    await expect(view(page, 'home')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Welcome back, Player' })).toBeVisible();
    await expect(view(page, 'home')).toContainText('Web development basics');
    await expect(view(page, 'home')).toContainText('8 cards. You know 5 and have 3 to review.');
    await expect(button(page, 'Start studying')).toBeVisible();
    await expectNumbers(page, { streak: 1, known: '5 of 8', sessions: 4 });
    await expect(page.getByRole('heading', { name: 'Cards to review' })).toBeVisible();
    await expect(homeTiles(page)).toHaveCount(3);
    await expect(rows(page, 'home').locator('.session-result')).toHaveText(['5 of 8', '4 of 8', '3 of 8']);
    await expect(view(page, 'home').getByText('No sessions yet.')).toBeHidden();
  });

  test('E5: on a first visit home and both groups are empty', async ({ page }, testInfo) => {
    await expect(page.getByRole('heading', { name: 'Welcome, Player' })).toBeVisible();
    await expect(view(page, 'home')).toContainText('8 cards. Start your first session.');
    await expectNumbers(page, { streak: 0, known: '0 of 8', sessions: 0 });
    await expect(page.getByRole('heading', { name: 'Cards to review' })).toBeHidden();
    await expect(rows(page, 'home')).toHaveCount(0);
    await expect(view(page, 'home').getByText('No sessions yet.')).toBeVisible();
    await expectNoOverflow(page);
    if (testInfo.project.name === 'mobile') return; // the groups are only in the desktop menu
    for (const name of ['To review', 'Known']) {
      await expect(menu(page, name).locator('.badge')).toHaveText('0');
      await menu(page, name).click();
      await expectGroup(page, name, []);
      await expect(page.getByText('No cards in this group.')).toBeVisible();
      await expect(button(page, 'Back to summary')).toBeHidden();
    }
    await completeSession(page, 3);
    await openGroup(page, 'To review');
    await expect(button(page, 'Back to summary')).toBeVisible();
  });

  test('E2: a card opened from home goes back to the "To review" grid', async ({ page }) => {
    const questions = (await completeSession(page, 3)).slice(0, 3);
    await menu(page, 'Home').click();
    expect(await homeTiles(page).locator('.tile-question').allTextContents()).toEqual(questions);
    await homeTiles(page).nth(1).click();
    await expect(front(page).locator('.card-text')).toHaveText(questions[1]);
    await expect(button(page, 'To review')).toHaveAttribute('aria-pressed', 'true');
    await button(page, 'Back to cards').click();
    await expectGroup(page, 'To review', questions);
  });

  test('E3: the menu reaches every part of the app', async ({ page }, testInfo) => {
    await menu(page, 'History').click();
    await expect(view(page, 'history')).toBeVisible();
    await expect(menu(page, 'History')).toHaveAttribute('aria-current', 'page');
    await menu(page, 'Home').click();
    await expect(view(page, 'home')).toBeVisible();
    await expect(menu(page, 'Home')).toHaveAttribute('aria-current', 'page');
    await menu(page, 'Study').click();
    await expect(view(page, 'card')).toBeVisible();
    await expect(page.locator('#menu')).toBeHidden();
    await button(page, 'Close').click();

    if (testInfo.project.name === 'mobile') {
      await expect(page.locator('#menu-review')).toBeHidden();
      await expect(page.locator('#menu-known')).toBeHidden();
      return;
    }
    await completeSession(page, 2);
    for (const [name, count] of [['To review', 2], ['Known', 6]]) {
      await expect(menu(page, name)).toContainText(String(count));
      await menu(page, name).click();
      await expect(view(page, 'group').getByRole('heading')).toHaveText(`${name} (${count})`);
      await expect(menu(page, name)).toHaveAttribute('aria-current', 'page');
    }
  });

  test('E4: the user menu shows the mock profile and leads to the history', async ({ page }) => {
    await completeSession(page, 3);
    await menu(page, 'Home').click();
    const userMenu = page.locator('#user-menu');
    await expect(userMenu).toBeHidden();
    await button(page, 'User menu').click();
    await expect(userMenu).toBeVisible();
    for (const text of ['Player', 'player@example.com', 'Day streak', 'Sessions']) {
      await expect(userMenu).toContainText(text);
    }
    await expect(page.locator('#menu-streak')).toHaveText('1');
    await expect(page.locator('#menu-sessions')).toHaveText('1');
    await button(page, 'User menu').click();
    await expect(userMenu).toBeHidden();
    await button(page, 'User menu').click();
    await page.getByRole('heading', { name: 'Welcome back, Player' }).click({ position: { x: 5, y: 5 } });
    await expect(userMenu).toBeHidden();
    await button(page, 'User menu').click();
    await button(page, 'See history').click();
    await expect(view(page, 'history')).toBeVisible();
    await expect(userMenu).toBeHidden();
  });
});

test.describe('User Story 6: look back at past sessions', () => {
  const dates = (page) => rows(page, 'history').locator('.session-date').allTextContents();
  const results = (page) => rows(page, 'history').locator('.session-result').allTextContents();

  test('F1: on a first visit the history says there are no sessions yet', async ({ page }) => {
    await menu(page, 'History').click();
    await expect(rows(page, 'history')).toHaveCount(0);
    await expect(view(page, 'history').getByText('No sessions yet.')).toBeVisible();
    await expectNoOverflow(page);
  });

  test('F2: each session shows its date, deck, result and a matching bar', async ({ page }) => {
    await completeSession(page, 3);
    await completeSession(page, 6);
    await menu(page, 'History').click();
    await expect(rows(page, 'history')).toHaveCount(2);
    for (const row of await rows(page, 'history').all()) {
      await expect(row.locator('.session-date')).toHaveText(/\S/);
      await expect(row.locator('.session-deck')).toHaveText('Web development basics');
      const [known, total] = (await row.locator('.session-result').textContent()).split(' of ').map(Number);
      const filled = await row.locator('.session-bar').evaluate((bar) => {
        return bar.firstElementChild.getBoundingClientRect().width / bar.getBoundingClientRect().width;
      });
      expect(filled).toBeCloseTo(known / total, 1);
    }
  });

  test('F3: a completed session is listed first, also after a reload', async ({ page }) => {
    for (const [day, reviewCount] of [[2, 6], [11, 3], [12, 1]]) {
      await setDay(page, day);
      await page.reload();
      await completeSession(page, reviewCount);
    }
    await menu(page, 'History').click();
    for (let visit = 1; visit <= 2; visit++) {
      expect(await dates(page)).toEqual(['Today', 'Yesterday', '2 Dec']);
      expect(await results(page)).toEqual(['7 of 8', '5 of 8', '2 of 8']);
      await expect(view(page, 'history').getByText('No sessions yet.')).toBeHidden();
      await page.reload();
      await menu(page, 'History').click();
    }
  });

  test('F4: changing a mark updates the latest session without adding one', async ({ page }) => {
    await completeSession(page, 5);
    await completeSession(page, 3);
    await openGroup(page, 'To review');
    await tiles(page).first().click();
    await button(page, 'Known').click();
    await menu(page, 'Home').click();
    await expectNumbers(page, { streak: 1, known: '6 of 8', sessions: 2 });
    await expect(homeTiles(page)).toHaveCount(2);
    await menu(page, 'History').click();
    expect(await results(page)).toEqual(['6 of 8', '3 of 8']);
  });

  test('F5: the day streak follows the days with a session', async ({ page }) => {
    for (const [day, streak] of [[10, 1], [11, 2], [12, 3], [12, 3]]) {
      await setDay(page, day);
      await page.reload();
      await completeSession(page, 0);
      await menu(page, 'Home').click();
      await expect(page.locator('#home-streak')).toHaveText(String(streak));
    }
    for (const [day, streak] of [[13, 3], [14, 0]]) {
      await setDay(page, day);
      await page.reload();
      await expectNumbers(page, { streak, known: '8 of 8', sessions: 4 });
    }
  });

  for (const saved of ['{broken', 'null', '{}', '[{}]', '[{"date":"2026-12-12","results":[]}]']) {
    test(`F6: unusable saved data (${saved}) is replaced by an empty history`, async ({ page }) => {
      await page.evaluate((text) => localStorage.setItem('flashcards.sessions', text), saved);
      await page.reload();
      await expectNumbers(page, { streak: 0, known: '0 of 8', sessions: 0 });
      await completeSession(page, 2);
      await expectSummary(page, 6, 2);
    });
  }

  test('F6: a session can be completed when storage is blocked', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('blocked');
        },
      });
    });
    await page.reload();
    await expectNumbers(page, { streak: 0, known: '0 of 8', sessions: 0 });
    await completeSession(page, 2);
    await expectSummary(page, 6, 2);
    await menu(page, 'Home').click();
    await expectNumbers(page, { streak: 1, known: '6 of 8', sessions: 1 });
  });
});

test.describe('Every view', () => {
  test('G1: nothing overflows the screen horizontally', async ({ page }) => {
    await completeSession(page, 8);
    await menu(page, 'Home').click();
    await expect(homeTiles(page)).toHaveCount(8);
    await expectNoOverflow(page);
    for (const tile of await homeTiles(page).all()) await expectTextFits(tile);

    await button(page, 'User menu').click();
    const box = await page.locator('#user-menu').boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize().width);
    await expectNoOverflow(page);

    await menu(page, 'History').click();
    await expectNoOverflow(page);
    await completeSession(page, 4);
    await expect(view(page, 'summary')).toBeVisible();
    await expectNoOverflow(page);
    for (const name of ['To review', 'Known']) {
      await openGroup(page, name);
      await expectNoOverflow(page);
      await tiles(page).first().click();
      await expectNoOverflow(page);
      await button(page, 'Back to cards').click();
      await button(page, 'Back to summary').click();
    }
  });

  test('G2: the app requests nothing except its own files', async ({ page }) => {
    const appFolder = pageUrl.replace('index.html', '');
    const requests = [];
    page.on('request', (request) => requests.push(request.url()));
    await page.reload();
    await completeSession(page, 1);
    await menu(page, 'History').click();
    await page.evaluate(() => document.fonts.ready);
    expect(requests.length).toBeGreaterThan(0);
    expect(requests.filter((url) => !url.startsWith(appFolder))).toEqual([]);
  });
});
