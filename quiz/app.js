(() => {
  const ROUND_SIZE = 10;
  const RING_LENGTH = 2 * Math.PI * 19;
  const STORE = { history: "fq.history", days: "fq.dailyDays", favs: "fq.favorites", custom: "fq.customQuizzes" };
  const CUSTOM_ICONS = ["🧠", "📚", "🌍", "🎬", "🎵", "🍕", "🐾", "💡"];
  const CUSTOM_GRAD = "linear-gradient(135deg, #2c2546, #8d6cf2 55%, #ff6a3d)";
  const MAX_OPTIONS = 4;

  // Game modes. A category round uses `category` instead of a mode.
  const MODES = {
    mix: { title: "Solo Mix", icon: "🎲", bg: "#f1eeff", seconds: 15 },
    daily: { title: "Daily Quiz", icon: "📅", bg: "#fff0ea", seconds: 15 },
    blitz: { title: "Blitz", icon: "⚡", bg: "#e6f8f6", seconds: 7 },
    custom: { seconds: 15 },
    category: { seconds: 15 },
  };

  const $ = (id) => document.getElementById(id);
  const screens = {
    home: $("screen-home"),
    saved: $("screen-saved"),
    editor: $("screen-editor"),
    profile: $("screen-profile"),
    quiz: $("screen-quiz"),
    result: $("screen-result"),
  };
  const el = {
    tabbar: $("tabbar"),
    toast: $("toast"),
    dailyBadge: $("daily-badge"),
    categories: $("categories"),
    recent: $("recent"),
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
  let history = load(STORE.history, []); // newest first
  // Favourite quizzes, newest first: [{ mode, category }] (category = quiz id for custom quizzes).
  let favorites = load(STORE.favs, []);
  const sameQuiz = (a, b) => a.mode === b.mode && (a.category || null) === (b.category || null);
  const isFavorite = (q) => favorites.some((f) => sameQuiz(f, q));
  function setFavorites(list) {
    favorites = list;
    save(STORE.favs, favorites);
  }

  /* ---------- Helpers ---------- */
  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  /* ---------- Daily streak ---------- */
  // Days (YYYY-MM-DD) on which the Daily Quiz was finished.
  let dailyDays = load(STORE.days, []);
  const legacy = load("fq.dailyDone", ""); // older single-day flag
  if (legacy && !dailyDays.includes(legacy)) dailyDays.push(legacy);
  try { localStorage.removeItem("fq.dailyDone"); } catch { /* ignore */ }

  const dailyDoneToday = () => dailyDays.includes(todayKey());
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

  // Consecutive days up to today; a streak stays alive until today is over.
  function currentStreak() {
    let day = dailyDoneToday() ? new Date() : addDays(new Date(), -1);
    let n = 0;
    while (dailyDays.includes(todayKey(day))) { n++; day = addDays(day, -1); }
    return n;
  }
  function bestStreak() {
    const sorted = [...new Set(dailyDays)].sort();
    let best = 0, run = 0, prev = null;
    sorted.forEach((k) => {
      const d = new Date(`${k}T12:00:00`);
      run = prev && todayKey(addDays(prev, 1)) === k ? run + 1 : 1;
      best = Math.max(best, run);
      prev = d;
    });
    return best;
  }

  function renderStreak() {
    const streak = currentStreak();
    const done = dailyDoneToday();
    $("streak-count").textContent = streak;
    document.querySelector(".banner.streak").classList.toggle("cold", streak === 0);

    $("streak-sub").textContent = done
      ? "Done for today ✓ — come back tomorrow"
      : streak
        ? "Play today to keep it going!"
        : "Play the Daily Quiz to start a streak";
    $("btn-streak").textContent = done ? "Practice again" : "Play today's quiz";

    // Monday-to-Sunday dots for the current week.
    const week = $("week");
    week.innerHTML = "";
    const today = new Date();
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    ["M", "T", "W", "T", "F", "S", "S"].forEach((label, i) => {
      const day = addDays(monday, i);
      const key = todayKey(day);
      const li = document.createElement("li");
      if (dailyDays.includes(key)) li.classList.add("done");
      if (key === todayKey()) li.classList.add("today");
      if (day > today && key !== todayKey()) li.classList.add("future");
      li.innerHTML = `<i>${dailyDays.includes(key) ? "✓" : ""}</i><span>${label}</span>`;
      li.setAttribute("aria-label", `${day.toLocaleDateString(undefined, { weekday: "long" })}: ${dailyDays.includes(key) ? "played" : "not played"}`);
      week.appendChild(li);
    });
  }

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

  /* ---------- Custom quizzes (stored in the browser) ---------- */
  let customQuizzes = load(STORE.custom, []);
  const findCustom = (id) => customQuizzes.find((q) => q.id === id);
  function saveCustom() { save(STORE.custom, customQuizzes); }

  // Title / icon / colour for a game entry or a running session.
  // For custom quizzes `category` holds the quiz id.
  function describe({ mode, category, title, icon }) {
    if (mode === "custom") {
      const quiz = findCustom(category);
      return { title: quiz ? quiz.title : title || "My quiz", icon: quiz ? quiz.icon : icon || "🧠", bg: "#f1eeff" };
    }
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
    const noNav = ["quiz", "result", "editor"].includes(name);
    el.tabbar.classList.toggle("hidden", noNav);
    el.tabbar.closest(".phone").classList.toggle("no-nav", noNav);
    el.tabbar.querySelectorAll("[data-go]").forEach((b) => {
      b.classList.toggle("active", b.dataset.go === name);
    });
    if (name === "home") renderHome();
    if (name === "profile") renderProfile();
    if (name === "saved") renderSaved();
  }

  /* ---------- Home ---------- */
  function renderHome() {
    el.dailyBadge.hidden = !dailyDoneToday();
    renderStreak();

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

    renderMyQuizzes();

    el.recent.innerHTML = "";
    if (!history.length) {
      el.recent.innerHTML = `<li class="empty empty-row">No quizzes yet — pick a category to play.</li>`;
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
      li.addEventListener("click", () => {
        if (g.mode === "custom" && !findCustom(g.category)) return toast("That quiz was deleted");
        start(g.mode, g.category);
      });
      el.recent.appendChild(li);
    });
  }

  function renderMyQuizzes() {
    const list = $("my-quizzes");
    list.innerHTML = "";
    if (!customQuizzes.length) {
      const li = document.createElement("li");
      li.className = "empty-row";
      li.innerHTML = `<button class="mq-empty" type="button">+ Create your first quiz</button>`;
      li.firstChild.addEventListener("click", () => openEditor());
      list.appendChild(li);
      return;
    }
    customQuizzes.forEach((quiz) => {
      const li = document.createElement("li");
      li.innerHTML = `<button class="mq-play" type="button">
          <span class="mq-icon" aria-hidden="true"></span>
          <span class="mq-text"><strong></strong><span></span></span>
        </button>
        <button class="mq-edit" type="button">✎</button>`;
      li.querySelector(".mq-icon").textContent = quiz.icon;
      li.querySelector("strong").textContent = quiz.title;
      const n = quiz.questions.length;
      li.querySelector(".mq-text span").textContent = `${n} question${n === 1 ? "" : "s"} · tap to play`;
      li.querySelector(".mq-edit").setAttribute("aria-label", `Edit ${quiz.title}`);
      li.querySelector(".mq-play").addEventListener("click", () => start("custom", quiz.id));
      li.querySelector(".mq-edit").addEventListener("click", () => openEditor(quiz.id));
      list.appendChild(li);
    });
  }

  /* ---------- Quiz editor ---------- */
  let draft = null; // { id, title, icon, questions: [{ question, options: [4], answer }] }
  let draftDirty = false;
  const blankQuestion = () => ({ question: "", options: Array(MAX_OPTIONS).fill(""), answer: null });

  function openEditor(id = null) {
    const quiz = id && findCustom(id);
    draft = quiz
      ? {
          id: quiz.id,
          title: quiz.title,
          icon: quiz.icon,
          questions: quiz.questions.map((q) => ({
            question: q.question,
            options: [...q.options, ...Array(MAX_OPTIONS).fill("")].slice(0, MAX_OPTIONS),
            answer: q.answer,
          })),
        }
      : { id: null, title: "", icon: CUSTOM_ICONS[0], questions: [blankQuestion()] };
    draftDirty = false;
    $("editor-heading").textContent = quiz ? "Edit Quiz" : "New Quiz";
    $("btn-delete-quiz").hidden = !quiz;
    $("editor-error").hidden = true;
    $("quiz-name").value = draft.title;
    renderIconPicker();
    renderQuestionEditors();
    show("editor");
    if (!quiz) $("quiz-name").focus();
  }

  function renderIconPicker() {
    const picker = $("icon-picker");
    picker.innerHTML = "";
    CUSTOM_ICONS.forEach((icon) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(icon === draft.icon));
      b.textContent = icon;
      b.addEventListener("click", () => {
        draft.icon = icon;
        draftDirty = true;
        renderIconPicker();
      });
      picker.appendChild(b);
    });
  }

  function renderQuestionEditors() {
    const list = $("q-editor-list");
    list.innerHTML = "";
    $("q-total").textContent = `(${draft.questions.length})`;
    draft.questions.forEach((q, qi) => {
      const li = document.createElement("li");
      li.className = "q-card";
      li.innerHTML = `<div class="q-card-head"><strong>Question ${qi + 1}</strong></div>
        <textarea rows="2" maxlength="160" placeholder="Type the question"></textarea>
        <div class="opts"></div>
        <p class="opt-hint">Fill in 2–4 answers and tick the correct one.</p>`;
      if (draft.questions.length > 1) {
        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "q-remove";
        rm.textContent = "✕";
        rm.setAttribute("aria-label", `Remove question ${qi + 1}`);
        rm.addEventListener("click", () => {
          draft.questions.splice(qi, 1);
          draftDirty = true;
          renderQuestionEditors();
        });
        li.querySelector(".q-card-head").appendChild(rm);
      }
      const ta = li.querySelector("textarea");
      ta.value = q.question;
      ta.setAttribute("aria-label", `Question ${qi + 1}`);
      ta.addEventListener("input", () => { q.question = ta.value; draftDirty = true; ta.classList.remove("invalid"); });

      const opts = li.querySelector(".opts");
      q.options.forEach((text, oi) => {
        const row = document.createElement("div");
        row.className = "opt-row";
        row.innerHTML = `<input type="radio" /><input type="text" maxlength="60" />`;
        const [radio, input] = row.querySelectorAll("input");
        radio.name = `answer-${qi}`;
        radio.checked = q.answer === oi;
        radio.setAttribute("aria-label", `Answer ${oi + 1} is correct`);
        radio.addEventListener("change", () => { q.answer = oi; draftDirty = true; li.classList.remove("invalid"); });
        input.value = text;
        input.placeholder = `Answer ${oi + 1}${oi < 2 ? "" : " (optional)"}`;
        input.setAttribute("aria-label", `Question ${qi + 1}, answer ${oi + 1}`);
        input.addEventListener("input", () => { q.options[oi] = input.value; draftDirty = true; input.classList.remove("invalid"); });
        opts.appendChild(row);
      });
      list.appendChild(li);
    });
  }

  // Returns an error message (and marks the field), or null when the draft is valid.
  function validateDraft() {
    document.querySelectorAll("#screen-editor .invalid").forEach((n) => n.classList.remove("invalid"));
    const nameInput = $("quiz-name");
    if (!draft.title.trim()) {
      nameInput.classList.add("invalid");
      return { msg: "Give your quiz a title.", field: nameInput };
    }
    const cards = document.querySelectorAll(".q-card");
    for (let i = 0; i < draft.questions.length; i++) {
      const q = draft.questions[i];
      const card = cards[i];
      if (!q.question.trim()) {
        const ta = card.querySelector("textarea");
        ta.classList.add("invalid");
        return { msg: `Question ${i + 1} needs some text.`, field: ta };
      }
      const filled = q.options.filter((o) => o.trim()).length;
      if (filled < 2) {
        const inputs = card.querySelectorAll('input[type="text"]');
        [...inputs].filter((n) => !n.value.trim()).slice(0, 2 - filled).forEach((n) => n.classList.add("invalid"));
        return { msg: `Question ${i + 1} needs at least 2 answers.`, field: inputs[0] };
      }
      if (q.answer === null || !q.options[q.answer].trim()) {
        return { msg: `Tick the correct answer for question ${i + 1}.`, field: card.querySelector('input[type="radio"]') };
      }
    }
    return null;
  }

  $("quiz-name").addEventListener("input", (e) => {
    draft.title = e.target.value;
    draftDirty = true;
    e.target.classList.remove("invalid");
  });

  $("btn-add-q").addEventListener("click", () => {
    draft.questions.push(blankQuestion());
    draftDirty = true;
    renderQuestionEditors();
    const cards = document.querySelectorAll(".q-card");
    const last = cards[cards.length - 1];
    last.scrollIntoView({ behavior: "smooth", block: "center" });
    last.querySelector("textarea").focus({ preventScroll: true });
  });

  $("editor-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const error = validateDraft();
    const box = $("editor-error");
    if (error) {
      box.textContent = error.msg;
      box.hidden = false;
      error.field.scrollIntoView({ behavior: "smooth", block: "center" });
      error.field.focus({ preventScroll: true });
      return;
    }
    box.hidden = true;

    // Drop empty answers and keep the correct one pointing at the right text.
    const questions = draft.questions.map((q) => {
      const kept = q.options.map((text, i) => ({ text: text.trim(), i })).filter((o) => o.text);
      return {
        question: q.question.trim(),
        options: kept.map((o) => o.text),
        answer: kept.findIndex((o) => o.i === q.answer),
      };
    });
    const quiz = { id: draft.id || `q${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, title: draft.title.trim(), icon: draft.icon, questions };
    const existing = customQuizzes.findIndex((q) => q.id === quiz.id);
    if (existing >= 0) customQuizzes[existing] = quiz;
    else customQuizzes.unshift(quiz);
    saveCustom();
    draftDirty = false;
    toast(existing >= 0 ? "Quiz updated" : "Quiz created 🎉");
    show("home");
  });

  $("btn-delete-quiz").addEventListener("click", () => {
    if (!draft.id || !confirm(`Delete “${draft.title}”? This cannot be undone.`)) return;
    customQuizzes = customQuizzes.filter((q) => q.id !== draft.id);
    saveCustom();
    draftDirty = false;
    toast("Quiz deleted");
    show("home");
  });

  $("btn-editor-back").addEventListener("click", () => {
    if (draftDirty && !confirm("Discard your changes?")) return;
    show("home");
  });

  $("btn-new-quiz").addEventListener("click", () => openEditor());

  /* ---------- Saved: favourite quizzes ---------- */
  function quizSize({ mode, category }) {
    if (mode === "category") return QUESTIONS.filter((q) => q.category === category).length;
    if (mode === "custom") return (findCustom(category) || { questions: [] }).questions.length;
    return Math.min(ROUND_SIZE, QUESTIONS.length);
  }

  function renderSaved() {
    // Forget favourites whose custom quiz was deleted.
    const live = favorites.filter((f) => f.mode !== "custom" || findCustom(f.category));
    if (live.length !== favorites.length) setFavorites(live);

    const list = $("saved-list");
    list.innerHTML = "";
    $("saved-empty").hidden = favorites.length > 0;

    favorites.forEach((fav) => {
      const d = describe(fav);
      const n = quizSize(fav);
      const li = document.createElement("li");
      li.innerHTML = `<span class="s-icon"></span>
        <span class="s-text"><strong></strong><span></span></span>
        <button class="s-remove" type="button">✕</button>`;
      const icon = li.querySelector(".s-icon");
      icon.textContent = d.icon;
      icon.style.background = d.bg;
      li.querySelector("strong").textContent = d.title;
      li.querySelector(".s-text span").textContent =
        fav.mode === "blitz" ? `${n} questions · 7s each` : `${n} question${n === 1 ? "" : "s"} · tap to play`;
      const rm = li.querySelector(".s-remove");
      rm.setAttribute("aria-label", `Remove ${d.title} from saved`);
      rm.addEventListener("click", (e) => {
        e.stopPropagation();
        setFavorites(favorites.filter((f) => !sameQuiz(f, fav)));
        renderSaved();
        toast("Removed from saved");
      });
      li.addEventListener("click", () => start(fav.mode, fav.category));
      list.appendChild(li);
    });
  }

  // The 🔖 buttons on the quiz and results screens toggle the current quiz.
  function updateFavButtons() {
    const on = session && isFavorite(session);
    document.querySelectorAll(".fav-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(!!on));
      b.setAttribute("aria-label", on ? "Remove from saved" : "Save to favourites");
    });
  }
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!session) return;
      const key = { mode: session.mode, category: session.category || null };
      if (isFavorite(key)) {
        setFavorites(favorites.filter((f) => !sameQuiz(f, key)));
        toast("Removed from saved");
      } else {
        setFavorites([key, ...favorites]);
        toast("Saved to favourites 🔖");
        btn.classList.add("pop");
        setTimeout(() => btn.classList.remove("pop"), 180);
      }
      updateFavButtons();
    });
  });

  /* ---------- Profile ---------- */
  function renderProfile() {
    const correct = history.reduce((n, g) => n + g.score, 0);
    const asked = history.reduce((n, g) => n + g.total, 0);
    $("stat-played").textContent = history.length;
    $("stat-accuracy").textContent = asked ? `${Math.round((correct / asked) * 100)}%` : "0%";
    $("stat-correct").textContent = correct;
    $("stat-perfect").textContent = history.filter((g) => g.score === g.total).length;
    $("stat-streak").textContent = currentStreak();
    $("stat-best-streak").textContent = bestStreak();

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
    if (!confirm("Reset your history and streak? This cannot be undone.")) return;
    history = [];
    dailyDays = [];
    [STORE.history, STORE.days].forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* ignore */ }
    });
    renderProfile();
    toast("Progress reset");
  });

  /* ---------- Quiz ---------- */
  let session = null; // { mode, category, seconds }
  let order = [];
  let index = 0;
  let score = 0;
  let answers = [];
  let deadline = 0;
  let rafId = null;
  let answered = false;

  function start(mode, category = null) {
    const cfg = MODES[mode] || MODES.mix;

    if (mode === "category") {
      order = shuffle(QUESTIONS.filter((q) => q.category === category));
    } else if (mode === "custom") {
      const quiz = findCustom(category);
      if (!quiz) return toast("That quiz was deleted");
      order = shuffle(quiz.questions);
    } else if (mode === "daily") {
      order = shuffle(QUESTIONS, seededRandom(todayKey())).slice(0, ROUND_SIZE);
      if (dailyDoneToday()) toast("Already played today — practice round");
    } else {
      order = shuffle(QUESTIONS).slice(0, ROUND_SIZE);
    }

    session = { mode, category, seconds: cfg.seconds };
    if (mode === "custom") {
      const quiz = findCustom(category);
      session.title = quiz.title;
      session.icon = quiz.icon;
    }
    index = 0;
    score = 0;
    answers = [];
    el.quizTitle.textContent = describe(session).title;
    updateFavButtons();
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
    el.qEmoji.textContent = info ? info.icon : session.icon || "⚡";
    el.qImage.style.setProperty("--q-grad", info ? info.grad : session.mode === "custom" ? CUSTOM_GRAD : "");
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
      el.feedback.textContent = "Correct!";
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
    let streakNote = "";
    if (session.mode === "daily" && !dailyDoneToday()) {
      dailyDays.push(todayKey());
      save(STORE.days, dailyDays);
      const streak = currentStreak();
      streakNote = `🔥 ${streak}-day streak!`;
    }
    $("streak-note").textContent = streakNote;
    $("streak-note").hidden = !streakNote;

    const entry = { mode: session.mode, category: session.category, score, total, date: Date.now() };
    if (session.mode === "custom") Object.assign(entry, { title: session.title, icon: session.icon });
    history.unshift(entry);
    history = history.slice(0, 200);
    save(STORE.history, history);

    el.resultCategory.textContent = describe(session).title;
    el.score.textContent = score;
    el.scoreTotal.textContent = total;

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
  $("btn-streak").addEventListener("click", () => start("daily"));
  $("btn-back").addEventListener("click", () => show("home"));
  $("btn-restart").addEventListener("click", () => start(session.mode, session.category));
  el.next.addEventListener("click", next);

  // Keys from older versions: "fq.recent" (now "fq.history"), "fq.gems" and "fq.saved" (removed).
  ["fq.recent", "fq.gems", "fq.saved"].forEach((k) => {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  });

  show("home");
})();
