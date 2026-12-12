(() => {
  const SECONDS_PER_QUESTION = 15;
  const MIX_SIZE = 10;
  const RING_LENGTH = 2 * Math.PI * 19;

  const $ = (id) => document.getElementById(id);
  const screens = {
    start: $("screen-start"),
    quiz: $("screen-quiz"),
    result: $("screen-result"),
  };
  const el = {
    progressLabel: $("progress-label"),
    progressBar: $("progress-bar"),
    progressFill: $("progress-fill"),
    timer: document.querySelector(".timer"),
    timerText: $("timer-text"),
    timerRing: $("timer-ring"),
    category: $("category"),
    question: $("question"),
    options: $("options"),
    feedback: $("feedback"),
    next: $("btn-next"),
    score: $("score"),
    scoreTotal: $("score-total"),
    resultMsg: $("result-msg"),
    resultEmoji: $("result-emoji"),
    review: $("review"),
    resultCategory: $("result-category"),
    categories: $("categories"),
  };

  let order = [];
  let index = 0;
  let score = 0;
  let answers = [];
  let deadline = 0;
  let rafId = null;
  let answered = false;
  let currentCategory = null; // null = Quick Mix

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function show(name) {
    Object.entries(screens).forEach(([key, node]) => {
      node.classList.toggle("active", key === name);
    });
  }

  function start(category) {
    currentCategory = category;
    order = category
      ? shuffle(QUESTIONS.filter((q) => q.category === category))
      : shuffle(QUESTIONS).slice(0, MIX_SIZE);
    index = 0;
    score = 0;
    answers = [];
    el.progressBar.setAttribute("aria-valuemax", order.length);
    show("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = order[index];
    answered = false;

    el.progressLabel.innerHTML = `Question ${index + 1}<small>/${order.length}</small>`;
    el.progressBar.setAttribute("aria-valuenow", index + 1);
    el.progressFill.style.width = `${(index / order.length) * 100}%`;

    el.category.textContent = q.category;
    el.question.textContent = q.question;
    el.feedback.hidden = true;
    el.feedback.className = "feedback";
    el.next.hidden = true;

    el.options.innerHTML = "";
    q.options.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.type = "button";
      btn.dataset.index = i;
      btn.innerHTML = `<span class="option-text"></span><span class="option-icon" aria-hidden="true"></span>`;
      btn.querySelector(".option-text").textContent = text;
      btn.addEventListener("click", () => choose(i));
      el.options.appendChild(btn);
    });

    // Restart the card entrance animation.
    screens.quiz.classList.remove("enter");
    void screens.quiz.offsetWidth;
    screens.quiz.classList.add("enter");

    startTimer();
  }

  function startTimer() {
    stopTimer();
    deadline = performance.now() + SECONDS_PER_QUESTION * 1000;
    el.timer.classList.remove("warn", "danger");
    const tick = (now) => {
      const remaining = Math.max(0, deadline - now);
      const secs = Math.ceil(remaining / 1000);
      el.timerText.textContent = secs;
      const frac = remaining / (SECONDS_PER_QUESTION * 1000);
      el.timerRing.style.strokeDashoffset = RING_LENGTH * (1 - frac);
      el.timer.classList.toggle("warn", secs <= 8 && secs > 4);
      el.timer.classList.toggle("danger", secs <= 4);
      if (remaining <= 0) {
        rafId = null;
        choose(null);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    el.timerRing.style.strokeDasharray = RING_LENGTH;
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

    const right = q.options[q.answer];
    if (choice === null) {
      el.feedback.textContent = `⏰ Time's up! The answer was “${right}”.`;
      el.feedback.classList.add("is-wrong");
    } else if (correct) {
      el.feedback.textContent = "✅ Correct!";
      el.feedback.classList.add("is-correct");
    } else {
      el.feedback.textContent = `❌ Incorrect — the answer was “${right}”.`;
      el.feedback.classList.add("is-wrong");
    }
    el.feedback.hidden = false;
    el.progressFill.style.width = `${((index + 1) / order.length) * 100}%`;

    el.next.textContent = index + 1 < order.length ? "Continue" : "See results";
    el.next.hidden = false;
    el.next.focus();
  }

  function next() {
    index++;
    if (index < order.length) renderQuestion();
    else showResults();
  }

  function goHome() {
    stopTimer();
    show("start");
  }

  function renderCategories() {
    el.categories.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const count = QUESTIONS.filter((q) => q.category === cat.name).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-card";
      btn.style.setProperty("--cat-color", cat.color);
      btn.style.setProperty("--cat-bg", cat.bg);
      btn.innerHTML = `<span class="cat-icon" aria-hidden="true"></span>
        <span class="cat-name"><strong></strong><span></span></span>`;
      btn.querySelector(".cat-icon").textContent = cat.icon;
      btn.querySelector("strong").textContent = cat.name;
      btn.querySelector(".cat-name span").textContent = `${count} questions`;
      btn.addEventListener("click", () => start(cat.name));
      el.categories.appendChild(btn);
    });
  }

  function showResults() {
    stopTimer();
    el.resultCategory.textContent = currentCategory || "Quick Mix";
    const total = order.length;
    const pct = score / total;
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
      const yours = choice === null ? "no answer (time out)" : q.options[choice];
      li.innerHTML = `<span class="review-q"></span><span class="review-a"></span>`;
      li.querySelector(".review-q").textContent = q.question;
      li.querySelector(".review-a").textContent = correct
        ? `✓ ${q.options[q.answer]}`
        : `✗ ${yours} → ${q.options[q.answer]}`;
      el.review.appendChild(li);
    });

    show("result");
    $("btn-restart").focus();
  }

  // Keyboard: 1–4 / A–D to answer, Enter to continue.
  document.addEventListener("keydown", (e) => {
    if (!screens.quiz.classList.contains("active")) return;
    const key = e.key.toLowerCase();
    const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
    if (!answered && key in map && map[key] < order[index].options.length) {
      choose(map[key]);
    }
  });

  $("start-seconds").textContent = SECONDS_PER_QUESTION;
  $("rule-seconds").textContent = SECONDS_PER_QUESTION;
  $("mix-count").textContent = Math.min(MIX_SIZE, QUESTIONS.length);
  renderCategories();
  $("btn-mix").addEventListener("click", () => start(null));
  $("btn-restart").addEventListener("click", () => start(currentCategory));
  $("btn-home").addEventListener("click", goHome);
  $("btn-back").addEventListener("click", goHome);
  el.next.addEventListener("click", next);
})();
