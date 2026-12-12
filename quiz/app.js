(() => {
  const ROUND_SIZE = 10;
  const GEMS_PER_CORRECT = 50;
  const RING_LENGTH = 2 * Math.PI * 19;
  const STORE = { gems: "fq.gems", history: "fq.history", daily: "fq.dailyDone" };

  // Game modes. A category round uses `category` instead of a mode.
  const MODES = {
    mix: { title: "Solo Mix", icon: "🎲", bg: "#f1eeff", seconds: 15, multiplier: 1 },
    daily: { title: "Daily Quiz", icon: "📅", bg: "#fff0ea", seconds: 15, multiplier: 1 },
    blitz: { title: "Blitz", icon: "⚡", bg: "#e6f8f6", seconds: 7, multiplier: 2 },
    category: { seconds: 15, multiplier: 1 },
  };

  const $ = (id) => document.getElementById(id);
  const screens = {
    home: $("screen-home"),
    board: $("screen-board"),
    profile: $("screen-profile"),
    quiz: $("screen-quiz"),
    result: $("screen-result"),
  };
  const el = {
    tabbar: $("tabbar"),
    toast: $("toast"),
    gemCount: $("gem-count"),
    dailyBadge: $("daily-badge"),
    wheel: $("wheel"),
    spin: $("btn-spin"),
    categories: $("categories"),
    recent: $("recent"),
    podium: $("podium"),
    ranking: $("ranking"),
    boardEmpty: $("board-empty"),
    quizTitle: $("quiz-title"),
    progressLabel: $("progress-label"),
    progressBar: $("progress-bar"),
    progressFill: $("progress-fill"),
    timer: document.querySelector(".timer"),
    timerText: $("timer-text"),
    timerRing: $("timer-ring"),
    question: $("question"),
    qImage: $("q-image"),
    qEmoji: $("q-emoji"),
    options: $("options"),
    feedback: $("feedback"),
    next: $("btn-next"),
    resultCategory: $("result-category"),
    resultEmoji: $("result-emoji"),
    score: $("score"),
    scoreTotal: $("score-total"),
    resultMsg: $("result-msg"),
    earned: $("earned"),
    review: $("review"),
  };

  /* ---------- Storage ---------- */
  const load = (key, fallback) => {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v ?? fallback;
    } catch {
      return fallback;
    }
  };
  const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
  };
  let gems = load(STORE.gems, 0);
  let history = load(STORE.history, []); // newest first

  /* ---------- Helpers ---------- */
  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dailyDoneToday = () => load(STORE.daily, "") === todayKey();

  // Deterministic random numbers, so the Daily Quiz is the same all day.
  function seededRandom(seedText) {
    let h = 1779033703 ^ seedText.length;
    for (let i = 0; i < seedText.length; i++) {
      h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  const shuffle = (arr, rand = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const catInfo = (name) => CATEGORIES.find((c) => c.name === name);

  // Title / icon / colour for a game entry or a running session.
  function describe({ mode, category }) {
    if (mode === "category") {
      const info = catInfo(category) || {};
      return { title: `${category} Quiz`, icon: info.icon || "❓", bg: info.bg || "#fff0ea" };
    }
    const m = MODES[mode] || MODES.mix;
    return { title: m.title, icon: m.icon, bg: m.bg };
  }
  const shortDate = (ts) => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });

  let toastTimer = null;
  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1800);
  }

  function show(name) {
    stopTimer();
    Object.entries(screens).forEach(([key, node]) => {
      node.classList.toggle("active", key === name);
      if (key === name) node.scrollTop = 0;
    });
    el.tabbar.classList.toggle("hidden", name === "quiz" || name === "result");
    el.tabbar.querySelectorAll("[data-go]").forEach((b) => {
      b.classList.toggle("active", b.dataset.go === name);
    });
    if (name === "home") renderHome();
    if (name === "board") renderBoard();
    if (name === "profile") renderProfile();
  }

  /* ---------- Home ---------- */
  function renderHome() {
    el.gemCount.textContent = gems;
    el.dailyBadge.hidden = !dailyDoneToday();

    el.categories.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-card";
      btn.innerHTML = `<span class="cat-icon" aria-hidden="true"></span><span></span>`;
      btn.children[0].textContent = cat.icon;
      btn.children[1].textContent = cat.name;
      btn.addEventListener("click", () => start("category", cat.name));
      el.categories.appendChild(btn);
    });

    el.recent.innerHTML = "";
    if (!history.length) {
      el.recent.innerHTML = `<li class="empty">No quizzes yet — pick a category to play.</li>`;
      return;
    }
    history.slice(0, 5).forEach((g) => {
      const d = describe(g);
      const li = document.createElement("li");
      li.innerHTML = `<span class="r-icon"></span>
        <span class="r-text"><strong></strong><span></span></span>
        <span class="r-score"></span>`;
      const icon = li.querySelector(".r-icon");
      icon.textContent = d.icon;
      icon.style.background = d.bg;
      li.querySelector("strong").textContent = d.title;
      li.querySelector(".r-text span").textContent = shortDate(g.date);
      li.querySelector(".r-score").textContent = `${g.score}/${g.total}`;
      li.style.cursor = "pointer";
      li.addEventListener("click", () => start(g.mode, g.category));
      el.recent.appendChild(li);
    });
  }

  /* ---------- Spin the wheel ---------- */
  let wheelAngle = 0;
  function spinWheel() {
    if (el.spin.disabled) return;
    el.spin.disabled = true;
    const pick = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    // Freeze the idle rotation where it is, then spin forward several turns.
    const current = getComputedStyle(el.wheel).transform;
    el.wheel.style.transform = current === "none" ? "rotate(0deg)" : current;
    el.wheel.classList.add("spinning");
    void el.wheel.offsetWidth;
    wheelAngle += 1440 + Math.floor(Math.random() * 360);
    el.wheel.style.transform = `rotate(${wheelAngle}deg)`;
    setTimeout(() => {
      toast(`${pick.icon} ${pick.name}!`);
      setTimeout(() => {
        el.wheel.classList.remove("spinning");
        el.wheel.style.transform = "";
        el.spin.disabled = false;
        start("category", pick.name);
      }, 700);
    }, 2000);
  }

  /* ---------- Leaderboard: your best games ---------- */
  let period = "today";

  function gamesInPeriod() {
    const now = Date.now();
    if (period === "today") return history.filter((g) => todayKey(new Date(g.date)) === todayKey());
    if (period === "weekly") return history.filter((g) => now - g.date < 7 * 24 * 3600 * 1000);
    return history.slice();
  }

  function renderBoard() {
    const games = gamesInPeriod().sort(
      (a, b) => b.score / b.total - a.score / a.total || b.gems - a.gems || b.date - a.date
    );
    el.boardEmpty.hidden = games.length > 0;

    const spot = (g, cls, rank) => {
      const div = document.createElement("div");
      div.className = `podium-spot ${cls}${g ? "" : " placeholder"}`;
      div.innerHTML = `${rank === 1 ? '<span class="crown" aria-hidden="true">👑</span>' : ""}
        <div class="avatar"><span></span><span class="medal">${rank}</span></div>
        <span class="p-name"></span><span class="p-sub"></span>
        <span class="p-pts"><span></span></span>`;
      const d = g ? describe(g) : { title: "—", icon: "?" };
      div.querySelector(".avatar span").textContent = d.icon;
      div.querySelector(".p-name").textContent = d.title.replace(" Quiz", "");
      div.querySelector(".p-sub").textContent = g ? shortDate(g.date) : "";
      div.querySelector(".p-pts span").textContent = g ? `${g.score}/${g.total}` : "—";
      return div;
    };
    el.podium.innerHTML = "";
    el.podium.append(spot(games[1], "second", 2), spot(games[0], "first", 1), spot(games[2], "third", 3));

    el.ranking.innerHTML = "";
    games.slice(3, 10).forEach((g, i) => {
      const d = describe(g);
      const li = document.createElement("li");
      li.innerHTML = `<span class="rank">${i + 4}</span>
        <span class="avatar"></span>
        <span class="r-name"><span></span><span class="r-sub"></span></span>
        <span class="r-pts"><span class="gem" aria-hidden="true"></span><span></span></span>`;
      li.querySelector(".avatar").textContent = d.icon;
      li.querySelector(".r-name span").textContent = `${d.title} · ${g.score}/${g.total}`;
      li.querySelector(".r-sub").textContent = shortDate(g.date);
      li.querySelector(".r-pts span:last-child").textContent = g.gems;
      el.ranking.appendChild(li);
    });
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      period = tab.dataset.period;
      document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderBoard();
    });
  });

  /* ---------- Profile ---------- */
  function renderProfile() {
    const correct = history.reduce((n, g) => n + g.score, 0);
    const asked = history.reduce((n, g) => n + g.total, 0);
    $("profile-gems").textContent = gems;
    $("stat-played").textContent = history.length;
    $("stat-accuracy").textContent = asked ? `${Math.round((correct / asked) * 100)}%` : "0%";
    $("stat-correct").textContent = correct;
    $("stat-perfect").textContent = history.filter((g) => g.score === g.total).length;

    const list = $("cat-stats");
    list.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const games = history.filter((g) => g.mode === "category" && g.category === cat.name);
      const best = games.reduce((b, g) => (g.score / g.total > b.score / b.total ? g : b), { score: 0, total: 1 });
      const pct = games.length ? Math.round((best.score / best.total) * 100) : 0;
      const li = document.createElement("li");
      li.innerHTML = `<span class="c-icon"></span><span class="c-name"></span><span class="c-best"></span>
        <span class="c-bar"><i></i></span>`;
      li.querySelector(".c-icon").textContent = cat.icon;
      li.querySelector(".c-icon").style.background = cat.bg;
      li.querySelector(".c-name").textContent = `${cat.name}${games.length ? ` · ${games.length} played` : ""}`;
      li.querySelector(".c-best").textContent = games.length ? `${best.score}/${best.total}` : "—";
      li.querySelector(".c-bar i").style.width = `${pct}%`;
      list.appendChild(li);
    });
  }

  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset all gems, history and records? This cannot be undone.")) return;
    gems = 0;
    history = [];
    [STORE.gems, STORE.history, STORE.daily].forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* ignore */ }
    });
    renderProfile();
    toast("Progress reset");
  });

  /* ---------- Quiz ---------- */
  let session = null; // { mode, category, seconds, gemsPerCorrect }
  let order = [];
  let index = 0;
  let score = 0;
  let answers = [];
  let deadline = 0;
  let rafId = null;
  let answered = false;

  function start(mode, category = null) {
    const cfg = MODES[mode] || MODES.mix;
    let gemsPerCorrect = GEMS_PER_CORRECT * cfg.multiplier;

    if (mode === "category") {
      order = shuffle(QUESTIONS.filter((q) => q.category === category));
    } else if (mode === "daily") {
      order = shuffle(QUESTIONS, seededRandom(todayKey())).slice(0, ROUND_SIZE);
      if (dailyDoneToday()) {
        gemsPerCorrect = 0;
        toast("Already played today — practice round, no gems");
      }
    } else {
      order = shuffle(QUESTIONS).slice(0, ROUND_SIZE);
    }

    session = { mode, category, seconds: cfg.seconds, gemsPerCorrect };
    index = 0;
    score = 0;
    answers = [];
    el.quizTitle.textContent = describe(session).title;
    el.progressBar.setAttribute("aria-valuemax", order.length);
    show("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = order[index];
    const info = catInfo(q.category);
    answered = false;

    el.progressLabel.innerHTML = `Question ${index + 1}<small>/${order.length}</small>`;
    el.progressBar.setAttribute("aria-valuenow", index + 1);
    el.progressFill.style.width = `${((index + 1) / order.length) * 100}%`;

    el.question.textContent = q.question;
    el.qEmoji.textContent = info ? info.icon : "⚡";
    el.qImage.style.setProperty("--q-grad", info ? info.grad : "");
    el.feedback.textContent = "";
    el.feedback.className = "feedback";
    el.next.disabled = true;
    el.next.textContent = "Continue";

    el.options.innerHTML = "";
    q.options.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.type = "button";
      btn.innerHTML = `<span class="option-text"></span><span class="option-icon" aria-hidden="true"></span>`;
      btn.querySelector(".option-text").textContent = text;
      btn.addEventListener("click", () => choose(i));
      el.options.appendChild(btn);
    });

    screens.quiz.classList.remove("enter");
    void screens.quiz.offsetWidth;
    screens.quiz.classList.add("enter");
    screens.quiz.scrollTop = 0;

    startTimer();
  }

  function startTimer() {
    stopTimer();
    const total = session.seconds * 1000;
    const warnAt = Math.ceil(session.seconds / 2);
    const dangerAt = Math.ceil(session.seconds / 4);
    deadline = performance.now() + total;
    el.timer.classList.remove("warn", "danger");
    el.timerRing.style.strokeDasharray = RING_LENGTH;
    const tick = (now) => {
      const remaining = Math.max(0, deadline - now);
      const secs = Math.ceil(remaining / 1000);
      el.timerText.textContent = secs;
      el.timerRing.style.strokeDashoffset = RING_LENGTH * (1 - remaining / total);
      el.timer.classList.toggle("warn", secs <= warnAt && secs > dangerAt);
      el.timer.classList.toggle("danger", secs <= dangerAt);
      if (remaining <= 0) {
        rafId = null;
        choose(null);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function stopTimer() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function choose(choice) {
    if (answered) return;
    answered = true;
    stopTimer();

    const q = order[index];
    const correct = choice === q.answer;
    if (correct) score++;
    answers.push({ q, choice, correct });

    [...el.options.children].forEach((btn, i) => {
      btn.disabled = true;
      const icon = btn.querySelector(".option-icon");
      if (i === q.answer) { btn.classList.add("correct"); icon.textContent = "✓"; }
      else if (i === choice) { btn.classList.add("wrong"); icon.textContent = "✕"; }
      else btn.classList.add("dim");
    });

    if (choice === null) {
      el.feedback.textContent = "⏰ Time's up!";
      el.feedback.classList.add("is-wrong");
    } else if (correct) {
      el.feedback.textContent = session.gemsPerCorrect ? `Correct! +${session.gemsPerCorrect} gems` : "Correct!";
      el.feedback.classList.add("is-correct");
    } else {
      el.feedback.textContent = "Incorrect";
      el.feedback.classList.add("is-wrong");
    }

    el.next.textContent = index + 1 < order.length ? "Continue" : "See results";
    el.next.disabled = false;
    el.next.focus({ preventScroll: true });
  }

  function next() {
    if (!answered) return;
    index++;
    if (index < order.length) renderQuestion();
    else showResults();
  }

  function showResults() {
    const total = order.length;
    const pct = score / total;
    const earned = score * session.gemsPerCorrect;
    gems += earned;
    save(STORE.gems, gems);
    if (session.mode === "daily") save(STORE.daily, todayKey());

    history.unshift({ mode: session.mode, category: session.category, score, total, gems: earned, date: Date.now() });
    history = history.slice(0, 200);
    save(STORE.history, history);

    el.resultCategory.textContent = describe(session).title;
    el.score.textContent = score;
    el.scoreTotal.textContent = total;
    el.earned.textContent = earned;

    let emoji, msg;
    if (pct === 1) [emoji, msg] = ["🏆", "Perfect score — flawless!"];
    else if (pct >= 0.75) [emoji, msg] = ["🎉", "Great job — you really know your stuff."];
    else if (pct >= 0.5) [emoji, msg] = ["👍", "Not bad! A bit more practice and you'll ace it."];
    else [emoji, msg] = ["💪", "Tough round. Give it another go!"];
    el.resultEmoji.textContent = emoji;
    el.resultMsg.textContent = `${msg} You got ${score} of ${total} correct.`;

    el.review.innerHTML = "";
    answers.forEach(({ q, choice, correct }) => {
      const li = document.createElement("li");
      li.className = correct ? "ok" : "bad";
      li.innerHTML = `<span class="review-q"></span><span class="review-a"></span>`;
      li.querySelector(".review-q").textContent = q.question;
      const yours = choice === null ? "no answer (time out)" : q.options[choice];
      li.querySelector(".review-a").textContent = correct
        ? `✓ ${q.options[q.answer]}`
        : `✗ ${yours} → ${q.options[q.answer]}`;
      el.review.appendChild(li);
    });

    show("result");
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) return show(go.dataset.go);
    const soon = e.target.closest("[data-soon]");
    if (soon) toast(`${soon.dataset.soon} — coming soon`);
  });

  document.addEventListener("keydown", (e) => {
    if (!screens.quiz.classList.contains("active")) return;
    const key = e.key.toLowerCase();
    const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
    if (!answered && key in map && map[key] < order[index].options.length) choose(map[key]);
  });

  $("btn-solo").addEventListener("click", () => start("mix"));
  $("btn-mix").addEventListener("click", () => start("mix"));
  $("btn-daily").addEventListener("click", () => start("daily"));
  $("btn-blitz").addEventListener("click", () => start("blitz"));
  el.spin.addEventListener("click", spinWheel);
  $("btn-back").addEventListener("click", () => show("home"));
  $("btn-restart").addEventListener("click", () => start(session.mode, session.category));
  el.next.addEventListener("click", next);

  // Old versions stored "fq.recent"; it is replaced by "fq.history".
  try { localStorage.removeItem("fq.recent"); } catch { /* ignore */ }

  show("home");
})();
