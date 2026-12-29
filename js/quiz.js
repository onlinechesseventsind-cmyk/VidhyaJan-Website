/* =========================================================
   Vidhyajan Classes — quiz runner
   ========================================================= */

(function () {
  "use strict";

  const app = document.getElementById("quizApp");
  if (!app) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const assessment = window.VC_ASSESSMENT || { quizzes: [] };
  const quizzes = Array.isArray(assessment.quizzes) ? assessment.quizzes : [];
  const params = new URLSearchParams(window.location.search);
  const quiz = quizzes.find((item) => item.id === params.get("quiz")) || null;

  if (!quiz) {
    app.innerHTML = `
      <div class="empty-state">
        ${VC.icon("target")}
        <h3>That practice test was not found</h3>
        <p>The link may be incomplete. Browse the practice test catalogue to choose a quiz.</p>
        <p><a class="btn btn--blue" href="${VC.url("quizzes/index.html")}">Browse practice tests ${VC.icon("arrow-right")}</a></p>
      </div>`;
    return;
  }

  document.title = `${quiz.title} — Practice Test — Vidhyajan Classes`;

  const state = {
    phase: "intro",
    mode: "practice",
    current: 0,
    answers: {},
    revealed: {},
    timeLeft: quiz.duration,
    timerId: null,
    startedAt: 0,
    finishedAt: 0
  };

  function formatTime(seconds) {
    const safe = Math.max(0, Math.round(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function introHtml() {
    return `
      <div class="quiz-intro">
        <div class="quiz-intro__main">
          <span class="badge badge--sample">Original sample test · not an official paper</span>
          <h1>${html(quiz.title)}</h1>
          <p class="quiz-intro__lead">${html(quiz.description)}</p>
          <div class="quiz-facts">
            <span>${VC.icon("target")} ${quiz.questions.length} questions</span>
            <span>${VC.icon("clock")} ${Math.round(quiz.duration / 60)} minute limit</span>
            <span>${VC.icon("layers")} ${html(quiz.level)}</span>
            <span>${VC.icon("check-circle")} Answer explanations</span>
          </div>
          <p class="eyebrow" style="margin-bottom:0.5rem;">Choose a mode</p>
          <div class="mode-grid">
            <label class="mode-card">
              <input type="radio" name="quizMode" value="practice" checked>
              <span class="mode-card__title">${VC.icon("spark")} Practice mode</span>
              <p>See the correct answer and explanation immediately after each choice.</p>
            </label>
            <label class="mode-card">
              <input type="radio" name="quizMode" value="exam">
              <span class="mode-card__title">${VC.icon("clock")} Exam mode</span>
              <p>Answer without feedback, then review every question at the end.</p>
            </label>
          </div>
          <div class="hero__actions">
            <button class="btn btn--accent btn--lg" type="button" id="startQuiz">Start the test ${VC.icon("play")}</button>
            <a class="btn btn--outline btn--lg" href="${VC.url("quizzes/index.html")}">Choose another test</a>
          </div>
        </div>
        <aside class="quiz-intro__aside">
          <div class="quiz-includes">
            <h2>What this test includes</h2>
            <ul>
              <li>${VC.icon("check")} Original questions with one correct option</li>
              <li>${VC.icon("check")} A short explanation for each answer</li>
              <li>${VC.icon("check")} A question palette for navigation</li>
              <li>${VC.icon("check")} A result history saved on this device</li>
            </ul>
          </div>
          <div class="notice">
            ${VC.icon("info")}
            <span><strong>No backend:</strong> this is a front-end demo. Scores, bookmarks and history use your browser's localStorage and are not linked to any account server.</span>
          </div>
        </aside>
      </div>`;
  }

  function currentQuestion() {
    return quiz.questions[state.current];
  }

  function answeredCount() {
    return Object.keys(state.answers).length;
  }

  function progressPercent() {
    return Math.round((answeredCount() / quiz.questions.length) * 100);
  }

  function timerHtml() {
    return `<span class="quiz-timer" id="quizTimer">${VC.icon("clock")} <span>${formatTime(state.timeLeft)}</span></span>`;
  }

  function topHtml() {
    return `
      <div class="quiz-runner__top">
        <div class="quiz-runner__title">
          <span class="badge badge--sample">Sample test</span>
          <h1>${html(quiz.title)}</h1>
        </div>
        <div class="quiz-runner__status">
          ${timerHtml()}
          <a class="btn btn--ghost btn--sm" href="${VC.url("quizzes/index.html")}">Exit test</a>
        </div>
      </div>
      <div class="quiz-progress">
        <div class="quiz-progress__labels">
          <span>Question <strong id="questionCounter">${state.current + 1}</strong> of ${quiz.questions.length}</span>
          <span><strong id="answeredCounter">${answeredCount()}</strong> answered</span>
        </div>
        <div class="progress-bar"><span id="quizProgressBar" style="width:${progressPercent()}%"></span></div>
      </div>`;
  }

  function optionsHtml(question, index) {
    const selected = state.answers[index];
    const isRevealed = state.mode === "practice" && Boolean(state.revealed[index]);
    return question.options.map((option, optionIndex) => {
      let classes = "option";
      if (isRevealed) {
        classes += " is-disabled";
        if (optionIndex === question.answer) classes += " is-correct";
        if (selected === optionIndex && selected !== question.answer) classes += " is-incorrect";
      } else if (selected === optionIndex) {
        classes += " is-selected";
      }
      return `
        <label class="${classes}">
          <input type="radio" name="question-${index}" value="${optionIndex}" ${selected === optionIndex ? "checked" : ""} ${isRevealed ? "disabled" : ""} data-option-index="${optionIndex}">
          <span class="option__letter">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${html(option)}</span>
        </label>`;
    }).join("");
  }

  function feedbackHtml(question, index) {
    if (state.mode !== "practice" || !state.revealed[index]) return "";
    const selected = state.answers[index];
    const correct = selected === question.answer;
    return `
      <div class="quiz-feedback${correct ? "" : " quiz-feedback--wrong"}" role="status">
        <strong>${correct ? "Correct." : `Not quite. The correct answer is ${String.fromCharCode(65 + question.answer)}.`}</strong>
        <p>${html(question.explanation)}</p>
      </div>`;
  }

  function questionHtml() {
    const question = currentQuestion();
    const index = state.current;
    const last = index === quiz.questions.length - 1;
    return `
      <div class="quiz-question-card">
        <div class="quiz-question-meta">
          <span class="badge badge--neutral">${html(question.subject)}</span>
          <span class="badge badge--neutral">${html(question.topic)}</span>
          <span class="badge badge--neutral">${html(question.difficulty)}</span>
        </div>
        <h2>Q${index + 1}. ${html(question.q)}</h2>
        <div class="option-list" role="radiogroup" aria-labelledby="questionHeading">${optionsHtml(question, index)}</div>
        ${feedbackHtml(question, index)}
        <div class="quiz-actions">
          <div class="quiz-actions__left">
            <button class="btn btn--outline btn--sm" type="button" id="prevQuestion" ${index === 0 ? "disabled" : ""}>${VC.icon("chevron-left")} Previous</button>
            <button class="btn btn--ghost btn--sm" type="button" id="clearAnswer" ${state.answers[index] === undefined ? "disabled" : ""}>Clear</button>
          </div>
          <div class="quiz-actions__right">
            ${last
              ? `<button class="btn btn--accent btn--sm" type="button" id="submitQuiz">Submit test ${VC.icon("check")}</button>`
              : `<button class="btn btn--blue btn--sm" type="button" id="nextQuestion">Next ${VC.icon("chevron-right")}</button>`}
          </div>
        </div>
      </div>`;
  }

  function paletteHtml() {
    return `
      <aside class="quiz-palette" aria-label="Question palette">
        <h2>Question palette</h2>
        <div class="palette-grid">
          ${quiz.questions.map((question, index) => {
            let cls = "palette-btn";
            if (index === state.current) cls += " is-current";
            else if (state.mode === "practice" && state.revealed[index] && state.answers[index] !== undefined) {
              cls += state.answers[index] === question.answer ? " is-correct" : " is-wrong";
            } else if (state.answers[index] !== undefined) cls += " is-answered";
            return `<button class="${cls}" type="button" data-palette-index="${index}" aria-label="Question ${index + 1}${state.answers[index] !== undefined ? ", answered" : ", unanswered"}" aria-current="${index === state.current ? "true" : "false"}">${index + 1}</button>`;
          }).join("")}
        </div>
        <ul class="palette-legend">
          <li><span class="legend-dot legend-dot--answered"></span> Answered</li>
          <li><span class="legend-dot legend-dot--current"></span> Current question</li>
          <li>${state.mode === "practice" ? "Green/red shows your result." : "Answers stay hidden until you submit."}</li>
        </ul>
        <button class="btn btn--accent" type="button" id="submitQuizSide">Submit test</button>
      </aside>`;
  }

  function runnerHtml() {
    return `
      <div class="quiz-runner">
        ${topHtml()}
        <div class="quiz-layout">
          ${questionHtml()}
          ${paletteHtml()}
        </div>
      </div>`;
  }

  function bindRunner() {
    const reader = app.querySelector(".quiz-layout");
    if (!reader) return;

    app.querySelectorAll("[data-option-index]").forEach((input) => {
      input.addEventListener("change", () => {
        const index = state.current;
        state.answers[index] = Number(input.value);
        if (state.mode === "practice") state.revealed[index] = true;
        renderRunner(false);
      });
    });

    const prev = document.getElementById("prevQuestion");
    if (prev) prev.addEventListener("click", () => {
      if (state.current > 0) {
        state.current -= 1;
        renderRunner();
      }
    });

    const next = document.getElementById("nextQuestion");
    if (next) next.addEventListener("click", () => {
      if (state.current < quiz.questions.length - 1) {
        state.current += 1;
        renderRunner();
      }
    });

    const clear = document.getElementById("clearAnswer");
    if (clear) clear.addEventListener("click", () => {
      delete state.answers[state.current];
      delete state.revealed[state.current];
      renderRunner();
    });

    document.querySelectorAll("[data-palette-index]").forEach((button) => {
      button.addEventListener("click", () => {
        state.current = Number(button.dataset.paletteIndex);
        renderRunner();
      });
    });

    ["submitQuiz", "submitQuizSide"].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.addEventListener("click", requestSubmit);
    });
  }

  function renderRunner(shouldScroll) {
    if (state.phase !== "running") return;
    app.innerHTML = `<div class="container">${runnerHtml()}</div>`;
    bindRunner();
    if (shouldScroll !== false) {
      const top = app.querySelector(".quiz-runner");
      if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function requestSubmit() {
    const unanswered = quiz.questions.length - answeredCount();
    if (unanswered > 0) {
      const message = VC.t
        ? VC.t(
            unanswered === 1
              ? "You still have {count} unanswered question. Submit the test anyway?"
              : "You still have {count} unanswered questions. Submit the test anyway?",
            { count: unanswered }
          )
        : `You still have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit the test anyway?`;
      const confirmed = window.confirm(message);
      if (!confirmed) return;
    }
    finishQuiz();
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    const timerEl = document.getElementById("quizTimer");
    const tick = () => {
      state.timeLeft -= 1;
      const el = document.getElementById("quizTimer");
      if (el) {
        el.innerHTML = `${VC.icon("clock")} <span>${formatTime(state.timeLeft)}</span>`;
        el.classList.toggle("is-warning", state.timeLeft <= 60);
      }
      if (state.timeLeft <= 0) {
        stopTimer();
        VC.toast("Time is up. Your test will be submitted.");
        finishQuiz(true);
      }
    };
    if (timerEl) timerEl.classList.toggle("is-warning", state.timeLeft <= 60);
    state.timerId = window.setInterval(tick, 1000);
  }

  function startQuiz() {
    const modeInput = app.querySelector('input[name="quizMode"]:checked');
    state.mode = modeInput ? modeInput.value : "practice";
    state.phase = "running";
    state.current = 0;
    state.answers = {};
    state.revealed = {};
    state.timeLeft = quiz.duration;
    state.startedAt = Date.now();
    renderRunner(false);
    startTimer();
    VC.toast(`Test started in ${state.mode} mode.`);
  }

  function finishQuiz(fromTimer) {
    if (state.phase !== "running") return;
    stopTimer();
    state.phase = "result";
    state.finishedAt = Date.now();

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    quiz.questions.forEach((question, index) => {
      if (state.answers[index] === undefined) skipped += 1;
      else if (state.answers[index] === question.answer) correct += 1;
      else wrong += 1;
    });
    const percent = Math.round((correct / quiz.questions.length) * 100);
    const spent = fromTimer ? quiz.duration : Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000));

    const record = {
      id: quiz.id,
      title: quiz.title,
      mode: state.mode,
      correct,
      wrong,
      skipped,
      total: quiz.questions.length,
      percent,
      timeSpent: spent,
      date: new Date().toISOString()
    };
    const history = VC.getStorage("vcQuizHistory", []);
    const list = Array.isArray(history) ? history : [];
    list.unshift(record);
    VC.setStorage("vcQuizHistory", list.slice(0, 25));
    VC.setStorage("vcLastQuiz", record);

    const today = new Date().toISOString().slice(0, 10);
    const days = VC.getStorage("vcStudyDays", []);
    const dayList = Array.isArray(days) ? days : [];
    if (!dayList.includes(today)) {
      dayList.push(today);
      VC.setStorage("vcStudyDays", dayList.slice(-60));
    }

    const review = quiz.questions.map((question, index) => {
      const selected = state.answers[index];
      const isCorrect = selected === question.answer;
      return `
        <article class="review-item">
          <div class="review-item__head">
            <h3>Q${index + 1}. ${html(question.q)}</h3>
            <span class="badge ${selected === undefined ? "badge--neutral" : isCorrect ? "badge--green" : "badge--incorrect"}">${selected === undefined ? "Skipped" : isCorrect ? "Correct" : "Incorrect"}</span>
          </div>
          <p class="review-item__answer">
            Correct answer: <strong>${String.fromCharCode(65 + question.answer)}. ${html(question.options[question.answer])}</strong>
            ${selected !== undefined && !isCorrect ? `<br>Your answer: <span class="wrong-answer">${String.fromCharCode(65 + selected)}. ${html(question.options[selected])}</span>` : ""}
          </p>
          <p class="review-item__explanation">${html(question.explanation)}</p>
        </article>`;
    }).join("");

    app.innerHTML = `
      <div class="container">
        <div class="quiz-result">
          <div class="result-hero">
            <div class="result-ring" style="--pct:${percent}">
              <span class="result-ring__value">${percent}%<small>Score</small></span>
            </div>
            <div class="result-copy">
              <span class="badge badge--sample">Sample test result</span>
              <h1>${percent >= 80 ? "Strong attempt" : percent >= 50 ? "A useful attempt" : "A clear place to begin"}</h1>
              <p>${html(VC.t ? VC.t("You answered {correct} of {total} questions correctly in {time}. Review the explanations before your next attempt.", { correct, total: quiz.questions.length, time: formatTime(spent) }) : `You answered ${correct} of ${quiz.questions.length} questions correctly in ${formatTime(spent)}. Review the explanations before your next attempt.`)}</p>
              <div class="result-stats">
                <div class="result-stat"><strong>${quiz.questions.length}</strong><span>Total</span></div>
                <div class="result-stat result-stat--correct"><strong>${correct}</strong><span>Correct</span></div>
                <div class="result-stat result-stat--wrong"><strong>${wrong}</strong><span>Wrong</span></div>
                <div class="result-stat result-stat--skipped"><strong>${skipped}</strong><span>Skipped</span></div>
              </div>
            </div>
          </div>
          <div class="result-actions">
            <button class="btn btn--blue" type="button" id="retryQuiz">${VC.icon("refresh")} Retry this test</button>
            <a class="btn btn--outline" href="${VC.url("quizzes/index.html")}">More practice tests</a>
            <a class="btn btn--outline" href="${VC.url("dashboard/index.html")}">Open dashboard</a>
          </div>
          <div class="result-review" id="resultReview">
            <h2>Review every question</h2>
            <div class="review-list">${review}</div>
          </div>
        </div>
      </div>`;

    const retry = document.getElementById("retryQuiz");
    if (retry) retry.addEventListener("click", () => {
      state.phase = "intro";
      stopTimer();
      renderIntro();
    });

    VC.toast(`Result saved on this device${fromTimer ? " (time expired)" : ""}.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderIntro() {
    state.phase = "intro";
    app.innerHTML = `<div class="container">${introHtml()}</div>`;
    const start = document.getElementById("startQuiz");
    if (start) start.addEventListener("click", startQuiz);
  }

  renderIntro();
})();
