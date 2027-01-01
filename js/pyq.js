/* =========================================================
   Vidhyajan Classes — PYQ test builder
   Step 1: choose an exam
   Step 2: pick any years / subjects / format for that exam
   Step 3: attempt the test, submit, and review answers
   ========================================================= */

(function () {
  "use strict";

  const app = document.getElementById("pyqApp");
  if (!app || !window.VC) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const icon = VC.icon;

  const assessment = window.VC_ASSESSMENT || { pyqs: [] };
  const bank = window.VC_PYQ_BANK;
  const allPapers = bank && typeof bank.all === "function" ? bank.all() : assessment.pyqs;
  const papers = Array.isArray(allPapers) ? allPapers.slice() : [];

  const EXAM_CATALOG = [
    {
      id: "BPSC",
      name: "BPSC",
      full: "Bihar Public Service Commission",
      icon: "landmark",
      theme: "blue",
      description: "State public service practice with previous-year questions and detailed bilingual solutions."
    },
    {
      id: "Bihar Police",
      name: "Bihar Police",
      full: "Constable recruitment",
      icon: "shield",
      theme: "green",
      description: "Bihar Police constable practice focused on Bihar-specific and general awareness."
    },
    {
      id: "Bihar SI",
      name: "Bihar SI",
      full: "Bihar Police Sub Inspector",
      icon: "award",
      theme: "saffron",
      description: "Sub Inspector recruitment practice covering reasoning and general studies."
    },
    {
      id: "Railway",
      name: "Railway",
      full: "RRB NTPC & railway recruitment",
      icon: "train",
      theme: "blue",
      description: "Railway recruitment practice with general awareness and core concepts."
    },
    {
      id: "SSC",
      name: "SSC",
      full: "Staff Selection Commission",
      icon: "building",
      theme: "green",
      description: "SSC CGL and other SSC practice with quantitative aptitude and general awareness."
    },
    {
      id: "UPSC",
      name: "UPSC",
      full: "Union Public Service Commission",
      icon: "landmark",
      theme: "saffron",
      description: "A dedicated UPSC practice bank is coming soon.",
      comingSoon: true
    }
  ];

  const questions = [];
  papers.forEach((paper) => {
    const bankQuestions = Array.isArray(paper.questions) ? paper.questions : [];
    bankQuestions.forEach((question, questionIndex) => {
      questions.push({
        key: `${paper.id}::${questionIndex}`,
        paper,
        question,
        paperQuestionNumber: questionIndex + 1
      });
    });
  });

  const knownExams = new Set(EXAM_CATALOG.map((exam) => exam.id));
  papers.forEach((paper) => {
    if (knownExams.has(paper.exam)) return;
    knownExams.add(paper.exam);
    EXAM_CATALOG.push({
      id: paper.exam,
      name: paper.exam,
      full: paper.examLabel || "Exam practice",
      icon: "file-text",
      theme: "blue",
      description: "Practice questions for this examination."
    });
  });

  const state = {
    stage: "exams",
    mode: "test",
    exam: null,
    availableYears: [],
    availableSubjects: [],
    availableFormats: [],
    years: new Set(),
    subjects: new Set(),
    format: "all",
    questions: [],
    current: 0,
    answers: {},
    optionOrders: {},
    explanationModalKey: null,
    resultFilter: "all",
    studyQuery: "",
    startedAt: 0,
    finishedAt: 0,
    result: null
  };

  function unique(values) {
    return Array.from(new Set(values));
  }

  function examById(id) {
    return EXAM_CATALOG.find((exam) => exam.id === id) || {
      id: id || "Exam",
      name: id || "Exam",
      full: "Exam practice",
      icon: "file-text",
      theme: "blue",
      description: "Practice questions for this examination."
    };
  }

  function papersForExam(examId) {
    return papers.filter((paper) => paper.exam === examId);
  }

  function questionsInPapers(paperList) {
    return paperList.reduce((total, paper) => total + (Array.isArray(paper.questions) ? paper.questions.length : 0), 0);
  }

  function countFor(field, value) {
    return papersForExam(state.exam)
      .filter((paper) => String(paper[field]) === String(value))
      .reduce((total, paper) => total + (Array.isArray(paper.questions) ? paper.questions.length : 0), 0);
  }

  // `preserveOrder` keeps the original data-file order (papers in the order
  // they are added, questions in array order). Study mode uses that order;
  // tests shuffle separately inside each subject group.
  function selectedQuestions(preserveOrder) {
    const filtered = questions.filter((item) => {
      const paper = item.paper;
      if (paper.exam !== state.exam) return false;
      if (!state.years.has(String(paper.year))) return false;
      if (!state.subjects.has(paper.subject)) return false;
      if (state.format !== "all" && paper.type !== state.format) return false;
      return true;
    });
    if (preserveOrder) return filtered;
    return filtered.sort((a, b) => {
      const yearDiff = Number(b.paper.year) - Number(a.paper.year);
      if (yearDiff) return yearDiff;
      const titleDiff = String(a.paper.title).localeCompare(String(b.paper.title));
      if (titleDiff) return titleDiff;
      return a.paperQuestionNumber - b.paperQuestionNumber;
    });
  }

  function shuffleList(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  // Shuffle questions only inside their own subject group. Questions from
  // different subjects are never interleaved, and every attempt (including
  // retries) gets a fresh shuffle within each selected subject.
  function shuffleWithinSubjects(list, previous) {
    const groups = new Map();
    list.forEach((item) => {
      const subject = String(item.paper.subject || "");
      if (!groups.has(subject)) groups.set(subject, []);
      groups.get(subject).push(item);
    });
    const previousKeys = Array.isArray(previous) ? previous.map((item) => item.key) : [];
    const build = () => Array.from(groups.keys())
      .sort((a, b) => a.localeCompare(b))
      .reduce((result, subject) => result.concat(shuffleList(groups.get(subject))), []);
    let ordered = build();
    for (let attempt = 0; attempt < 4 && ordered.length > 1; attempt += 1) {
      const sameAsBefore = ordered.length === previousKeys.length
        && ordered.every((item, index) => item.key === previousKeys[index]);
      if (!sameAsBefore) break;
      ordered = build();
    }
    return ordered;
  }

  function selectedSummaryText() {
    const years = state.years.size === state.availableYears.length
      ? "All years"
      : Array.from(state.years).sort((a, b) => b.localeCompare(a)).join(", ");
    const subjects = state.subjects.size === state.availableSubjects.length
      ? "All subjects"
      : Array.from(state.subjects).join(", ");
    const format = state.format === "all" ? "All formats" : state.format;
    return `${years} · ${subjects} · ${format}`;
  }

  function initExamFilters(examId) {
    const examPapers = papersForExam(examId);
    state.exam = examId;
    state.availableYears = unique(examPapers.map((paper) => String(paper.year)))
      .sort((a, b) => Number(b) - Number(a) || b.localeCompare(a));
    state.availableSubjects = unique(examPapers.map((paper) => paper.subject))
      .sort((a, b) => a.localeCompare(b));
    state.availableFormats = unique(examPapers.map((paper) => paper.type))
      .filter(Boolean)
      .sort();
    state.years = new Set(state.availableYears);
    state.subjects = new Set(state.availableSubjects);
    state.format = "all";
    state.result = null;
    state.current = 0;
    state.answers = {};
    state.optionOrders = {};
    state.explanationModalKey = null;
    state.resultFilter = "all";
    state.studyQuery = "";
  }

  function isBilingual(question) {
    if (!question) return false;
    return !!(
      (question.q && typeof question.q === "object") ||
      (question.options && !Array.isArray(question.options) && typeof question.options === "object") ||
      (question.explanation && typeof question.explanation === "object")
    );
  }

  function localized(value, lang) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (value[lang] != null) return String(value[lang]);
      if (value.hi != null) return String(value.hi);
      return value.en != null ? String(value.en) : "";
    }
    return value == null ? "" : String(value);
  }

  function optionsFor(question, lang) {
    const options = question && question.options;
    if (Array.isArray(options)) return options.map((option) => localized(option, lang));
    if (options && typeof options === "object") {
      const source = options[lang] || options.en || options.hi || [];
      return Array.isArray(source) ? source.map((option) => localized(option, lang)) : [];
    }
    return [];
  }

  function optionOrderFor(item, count) {
    const previous = state.optionOrders && state.optionOrders[item.key];
    if (Array.isArray(previous) && previous.length === count) return previous;
    return Array.from({ length: count }, (_, index) => index);
  }

  function displayedOptions(item, lang) {
    const options = optionsFor(item.question, lang);
    const order = optionOrderFor(item, options.length);
    return order.map((index) => options[index]);
  }

  function correctDisplayedIndex(item, lang) {
    const options = optionsFor(item.question, lang);
    const order = optionOrderFor(item, options.length);
    return order.indexOf(Number(item.question.answer));
  }

  function activeLang() {
    return VC.lang && VC.lang() === "hi" ? "hi" : "en";
  }

  function tr(value, vars) {
    return VC.t ? VC.t(value, vars) : value;
  }

  function langFor() {
    return activeLang();
  }

  function answeredCount() {
    return state.questions.reduce((total, item) => total + (state.answers[item.key] !== undefined ? 1 : 0), 0);
  }

  function formatTime(seconds) {
    const safe = Math.max(0, Math.round(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function stepsHtml(activeStep) {
    const isStudyFlow = state.mode === "study" && state.stage !== "test" && state.stage !== "result";
    const steps = [
      { number: 1, label: "Choose exam" },
      { number: 2, label: "Pick years & subjects" },
      { number: 3, label: isStudyFlow ? "Study questions" : "Attempt & review" }
    ];
    return `
      <ol class="pyq-steps" aria-label="${html(tr(isStudyFlow ? "Study steps" : "Practice test steps"))}">
        ${steps.map((step) => {
          const cls = step.number === activeStep ? "is-active" : step.number < activeStep ? "is-done" : "";
          return `<li class="${cls}"${step.number === activeStep ? ' aria-current="step"' : ""}>
            <span class="pyq-steps__num">${step.number < activeStep ? icon("check") : step.number}</span>
            <span>${html(tr(step.label))}</span>
          </li>`;
        }).join("")}
      </ol>`;
  }

  function modeSwitchHtml() {
    const modes = [
      {
        id: "test",
        icon: "play",
        kicker: "Practice & score",
        title: "Take a test",
        description: "Pick an exam, years and subjects, attempt a practice test, then review your score, correct answers and explanations.",
        action: "Choose test mode"
      },
      {
        id: "study",
        icon: "book-open",
        kicker: "Read & revise",
        title: "Study questions",
        description: "Read previous-year questions organised by subject and year with correct answers and detailed explanations always visible.",
        action: "Choose study mode"
      }
    ];
    const active = state.mode === "study" ? "study" : "test";
    return `
      <div class="pyq-mode-grid" role="group" aria-label="${html(tr("Choose how to use previous-year questions"))}">
        ${modes.map((mode) => {
          const isActive = mode.id === active;
          return `
            <button class="pyq-mode-card pyq-mode-card--${mode.id}${isActive ? " is-active" : ""}" type="button" data-set-mode="${mode.id}" aria-pressed="${isActive}">
              <span class="pyq-mode-card__top">
                <span class="pyq-mode-card__icon">${icon(mode.icon)}</span>
                <span class="pyq-mode-card__state">${icon("check")} ${html(tr("Selected"))}</span>
              </span>
              <span class="pyq-mode-card__kicker">${html(tr(mode.kicker))}</span>
              <span class="pyq-mode-card__title">${html(tr(mode.title))}</span>
              <span class="pyq-mode-card__desc">${html(tr(mode.description))}</span>
              <span class="pyq-mode-card__cta">${html(tr(mode.action))} ${icon("arrow-right")}</span>
            </button>`;
        }).join("")}
      </div>`;
  }

  function examCardHtml(exam) {
    const examPapers = papersForExam(exam.id);
    const qCount = questionsInPapers(examPapers);
    const years = unique(examPapers.map((paper) => String(paper.year))).sort((a, b) => Number(b) - Number(a));
    const subjects = unique(examPapers.map((paper) => paper.subject)).sort((a, b) => a.localeCompare(b));
    const isComing = exam.comingSoon || examPapers.length === 0;

    return `
      <button class="pyq-exam-card pyq-exam-card--${exam.theme}${isComing ? " pyq-exam-card--coming" : ""}" type="button" data-select-exam="${html(exam.id)}">
        <span class="pyq-exam-card__top">
          <span class="pyq-exam-card__icon">${icon(exam.icon)}</span>
          ${isComing ? '<span class="badge badge--sample">Coming soon</span>' : `<span class="badge badge--neutral">${qCount} Q</span>`}
        </span>
        <span class="pyq-exam-card__title">${html(exam.name)}</span>
        <span class="pyq-exam-card__sub">${html(exam.full)}</span>
        <span class="pyq-exam-card__desc">${html(exam.description)}</span>
        <span class="pyq-exam-card__meta">
          ${isComing
            ? `<span>${icon("spark")} Question bank coming soon</span>`
            : `<span>${icon("calendar")} ${html(years.join(" · "))}</span><span>${icon("layers")} ${html(subjects.slice(0, 3).join(" · "))}${subjects.length > 3 ? " +" + (subjects.length - 3) : ""}</span>`}
        </span>
        <span class="pyq-exam-card__cta">
          <span>${isComing ? "Preview exam path" : "Choose exam"}</span>
          ${icon("arrow-right")}
        </span>
      </button>`;
  }

  function renderExams() {
    const isStudy = state.mode === "study";
    app.innerHTML = `
      <section class="pyq-stage" aria-labelledby="pyqExamsTitle">
        ${modeSwitchHtml()}
        ${stepsHtml(1)}
        <div class="pyq-stage__head">
          <div>
            <p class="eyebrow">${html(tr(isStudy ? "Step 1 · Choose exam to study" : "Step 1 · Choose exam"))}</p>
            <h2 id="pyqExamsTitle">${html(tr(isStudy ? "Which exam do you want to study?" : "Which exam are you preparing for?"))}</h2>
            <p>${html(tr(isStudy
              ? "Pick an exam to read its previous-year questions with answers and explanations. Choose the years, subjects and format you want to study, then open your reading list."
              : "Pick an exam to see only its own years and subjects. Then choose as many years and subjects as you like, or keep everything selected."))}</p>
          </div>
          <div class="pyq-stage__stats" aria-label="${html(tr("Question bank summary"))}">
            <span class="pyq-stat-pill"><strong>${questions.length}</strong><span>${html(tr("questions"))}</span></span>
            <span class="pyq-stat-pill"><strong>${papers.length}</strong><span>${html(tr("practice sets"))}</span></span>
          </div>
        </div>
        <div class="pyq-exam-grid">
          ${EXAM_CATALOG.map(examCardHtml).join("")}
        </div>
      </section>`;
  }

  function chipHtml(kind, value, label, count, active) {
    return `
      <button class="pyq-chip${active ? " is-active" : ""}" type="button" data-pick="${kind}" data-value="${html(value)}" aria-pressed="${active}">
        <span class="pyq-chip__tick" aria-hidden="true">${icon("check")}</span>
        <span>${html(label)}</span>
        ${count !== null ? `<small>${html(count)} Q</small>` : ""}
      </button>`;
  }

  function pickRowHtml(options) {
    return `
      <div class="pyq-pick">
        <div class="pyq-pick__head">
          <span class="pyq-pick__icon">${icon(options.icon)}</span>
          <div>
            <h3>${html(options.title)}</h3>
            <p>${html(options.help)}</p>
          </div>
        </div>
        <div class="pyq-chips" role="group" aria-label="${html(options.title)}">
          ${options.chips.join("")}
        </div>
      </div>`;
  }

  function renderConfig() {
    const exam = examById(state.exam);
    const examPapers = papersForExam(state.exam);
    const examQuestions = questionsInPapers(examPapers);
    const isStudy = state.mode === "study";

    if (!examPapers.length) {
      app.innerHTML = `
        <section class="pyq-stage" aria-labelledby="pyqComingTitle">
          <div class="pyq-config__bar">
            <div class="pyq-config__bar-actions">
              <button class="btn btn--ghost btn--sm" type="button" data-back-exams>${icon("chevron-left")} All exams</button>
              <button class="btn btn--ghost btn--sm" type="button" data-set-mode="${isStudy ? "test" : "study"}">${icon(isStudy ? "play" : "book-open")} ${html(tr(isStudy ? "Switch to test mode" : "Switch to study mode"))}</button>
            </div>
            ${stepsHtml(2)}
          </div>
          <div class="pyq-config-card">
            <div class="pyq-coming">
              <span class="pyq-exam-card__icon pyq-exam-card--${exam.theme}">${icon(exam.icon)}</span>
              <span class="badge badge--sample">Coming soon</span>
              <h2 id="pyqComingTitle">${html(exam.name)} question bank is coming soon</h2>
              <p>${html(exam.name)} practice questions are not published yet. Choose another exam to build a test right now, or come back when new questions are added.</p>
              <button class="btn btn--blue" type="button" data-back-exams>${icon("arrow-right")} Browse available exams</button>
            </div>
          </div>
        </section>`;
      return;
    }

    const allYearsActive = state.availableYears.length > 0 && state.years.size === state.availableYears.length;
    const yearChips = [
      chipHtml("years", "all", "All years", examQuestions, allYearsActive),
      ...state.availableYears.map((year) =>
        chipHtml("years", year, year, countFor("year", year), state.years.has(year))
      )
    ];

    const allSubjectsActive = state.availableSubjects.length > 0 && state.subjects.size === state.availableSubjects.length;
    const subjectChips = [
      chipHtml("subjects", "all", "All subjects", examQuestions, allSubjectsActive),
      ...state.availableSubjects.map((subject) =>
        chipHtml("subjects", subject, subject, countFor("subject", subject), state.subjects.has(subject))
      )
    ];

    const formatChips = [
      chipHtml("format", "all", "All formats", examQuestions, state.format === "all"),
      ...state.availableFormats.map((format) =>
        chipHtml("format", format, format, countFor("type", format), state.format === format)
      )
    ];

    const selected = selectedQuestions();
    const summaryLine = selected.length
      ? `${selectedSummaryText()} · ${selected.length} question${selected.length === 1 ? "" : "s"} ready`
      : "No question matches this combination. Try All years or All subjects.";

    app.innerHTML = `
      <section class="pyq-stage" aria-labelledby="pyqConfigTitle">
        <div class="pyq-config__bar">
          <div class="pyq-config__bar-actions">
            <button class="btn btn--ghost btn--sm" type="button" data-back-exams>${icon("chevron-left")} All exams</button>
            <button class="btn btn--ghost btn--sm" type="button" data-set-mode="${isStudy ? "test" : "study"}">${icon(isStudy ? "play" : "book-open")} ${html(tr(isStudy ? "Switch to test mode" : "Switch to study mode"))}</button>
          </div>
          ${stepsHtml(2)}
        </div>
        <div class="pyq-config-card">
          <div class="pyq-config__hero">
            <span class="pyq-exam-card__icon pyq-exam-card--${exam.theme}">${icon(exam.icon)}</span>
            <div>
              <p class="eyebrow">${html(tr(isStudy ? "Step 2 · Build your study list" : "Step 2 · Build your test"))}</p>
              <h2 id="pyqConfigTitle">${isStudy
                ? `${html(exam.name)} — ${html(tr("Study previous-year questions"))}`
                : `${html(exam.name)} practice test`}</h2>
              <p><span>${html(exam.description)}</span> <span>${html(tr("Only the years, subjects and formats available for {exam} are shown below.", { exam: exam.name }))}</span></p>
            </div>
            <span class="badge badge--neutral pyq-config__badge">${examPapers.length} set${examPapers.length === 1 ? "" : "s"} · ${examQuestions} Q</span>
          </div>

          <div class="pyq-pick-grid">
            ${pickRowHtml({
              icon: "calendar",
              title: "Years",
              help: "Pick one year, several years, or all years.",
              chips: yearChips
            })}
            ${pickRowHtml({
              icon: "layers",
              title: "Subjects",
              help: "Pick one subject, several subjects, or all subjects.",
              chips: subjectChips
            })}
            ${pickRowHtml({
              icon: "file-text",
              title: "Format",
              help: "Choose the question format for your test.",
              chips: formatChips
            })}
          </div>

          <div class="pyq-config__cta">
            <div class="pyq-config__summary" aria-live="polite">
              <strong>${selected.length} question${selected.length === 1 ? "" : "s"} selected</strong>
              <span>${html(summaryLine)}</span>
            </div>
            <div class="pyq-config__actions">
              <button class="btn btn--outline" type="button" data-reset-selection>${icon("refresh")} Reset choices</button>
              ${isStudy
                ? `<button class="btn btn--blue btn--lg" type="button" data-start-study ${selected.length ? "" : "disabled"}>${icon("book-open")} ${html(tr("Open study list"))}</button>`
                : `<button class="btn btn--accent btn--lg" type="button" data-start-test ${selected.length ? "" : "disabled"}>Start the test ${icon("play")}</button>`}
            </div>
          </div>
        </div>
      </section>`;
  }

  function parseMatchPrompt(raw) {
    const text = String(raw || "").trim();
    const listOne = /(?:सूची[\s-]*I|List[\s-]*I)\s*:/i.exec(text);
    if (!listOne) return null;
    const afterListOne = text.slice(listOne.index + listOne[0].length);
    const listTwo = /(?:सूची[\s-]*II|List[\s-]*II)\s*:/i.exec(afterListOne);
    if (!listTwo) return null;
    const listTwoIndex = listOne.index + listOne[0].length + listTwo.index;

    const intro = text.slice(0, listOne.index).trim();
    const firstRaw = text.slice(listOne.index + listOne[0].length, listTwoIndex).trim();
    const afterSecond = text.slice(listTwoIndex + listTwo[0].length).trim();
    const instructionMatch = /(?:नीचे\s+दिए\s+गए|Select\s+the\s+correct|Choose\s+the\s+correct|Which\s+of\s+the\s+following)[\s\S]*$/i.exec(afterSecond);
    const secondRaw = (instructionMatch ? afterSecond.slice(0, instructionMatch.index) : afterSecond).trim();
    const instruction = instructionMatch ? instructionMatch[0].trim() : "";

    const listI = [];
    const letterPattern = /\(([a-z])\)\s*([\s\S]*?)(?=\s*\([a-z]\)\s*|$)/gi;
    let letterMatch;
    while ((letterMatch = letterPattern.exec(firstRaw))) {
      const itemText = letterMatch[2].replace(/[।.;,\s]+$/u, "").trim();
      if (itemText) listI.push({ label: letterMatch[1].toLowerCase(), text: itemText });
    }

    const listII = [];
    const numberPattern = /(?:^|\s)(\d{1,2})[.)]\s*([\s\S]*?)(?=\s+\d{1,2}[.)]\s+|$)/g;
    let numberMatch;
    while ((numberMatch = numberPattern.exec(secondRaw))) {
      const itemText = numberMatch[2].replace(/[।.;,\s]+$/u, "").trim();
      if (itemText) listII.push({ label: numberMatch[1], text: itemText });
    }

    if (listI.length < 2 || listII.length < 2) return null;
    return {
      intro,
      listITitle: listOne[0].replace(/\s*:\s*$/, "").trim(),
      listIITitle: listTwo[0].replace(/\s*:\s*$/, "").trim(),
      listI,
      listII,
      instruction
    };
  }

  function parseMatchCode(raw) {
    const text = String(raw || "").trim();
    const match = /^([a-d](?:\s+[a-d]){1,3})\s*[—–:-]\s*(\d+(?:\s+\d+){1,3})$/i.exec(text);
    if (!match) return null;
    const labels = match[1].trim().split(/\s+/);
    const values = match[2].trim().split(/\s+/);
    if (labels.length !== values.length || labels.length < 2) return null;
    return { labels, values };
  }

  function optionTextHtml(option) {
    const code = parseMatchCode(option);
    if (!code) return html(option);
    return `<span class="pyq-match-code" style="--pyq-match-cols:${code.labels.length}" role="img" aria-label="${html(String(option))}">
      ${code.labels.map((label) => `<span class="pyq-match-code__label">${html(label)}</span>`).join("")}
      ${code.values.map((value) => `<span class="pyq-match-code__value">${html(value)}</span>`).join("")}
    </span>`;
  }

  function parseStatementPrompt(raw) {
    const text = String(raw || "").trim();
    const first = /(?:^|\s)1[.)]\s+/.exec(text);
    if (!first) return null;
    const intro = text.slice(0, first.index).trim();
    if (!intro || !/(?:कथन|statements?)/i.test(intro)) return null;

    const rest = text.slice(first.index);
    const instructionPattern = /(?:उपर्युक्त|उपरोक्त|Which\s+of\s+the\s+statements?|Choose\s+the\s+correct|Select\s+the\s+correct)/i;
    const instructionMatch = instructionPattern.exec(rest);
    if (!instructionMatch || instructionMatch.index <= 0) return null;
    const statementsRaw = rest.slice(0, instructionMatch.index).trim();
    const instruction = rest.slice(instructionMatch.index).trim();

    const items = [];
    const numberPattern = /(?:^|\s)(\d{1,2})[.)]\s*([\s\S]*?)(?=\s+\d{1,2}[.)]\s+|$)/g;
    let numberMatch;
    while ((numberMatch = numberPattern.exec(statementsRaw))) {
      const itemText = numberMatch[2].trim();
      if (itemText) items.push({ label: numberMatch[1], text: itemText });
    }
    if (items.length < 2 || items[0].label !== "1") return null;
    return { intro, items, instruction };
  }

  function promptHtml(item, lang, displayNumber) {
    const prefix = lang === "hi" ? `प्रश्न ${displayNumber}.` : `Q${displayNumber}.`;
    const text = localized(item.question.q, lang);
    const match = parseMatchPrompt(text);
    const statements = match ? null : parseStatementPrompt(text);
    if (!match && !statements) {
      return `<p class="pyq-run-card__q">${html(prefix)} ${html(text)}</p>`;
    }
    if (statements) {
      const startNumber = Number(statements.items[0].label);
      const startAttr = startNumber > 1 ? ` start="${startNumber}"` : "";
      return `
        <div class="pyq-run-card__q pyq-statements">
          <p class="pyq-statements__intro">${html(prefix)} ${html(statements.intro)}</p>
          <ol class="pyq-statements__list"${startAttr}>
            ${statements.items.map((entry) => `<li>${html(entry.text)}</li>`).join("")}
          </ol>
          ${statements.instruction ? `<p class="pyq-statements__instruction">${html(statements.instruction)}</p>` : ""}
        </div>`;
    }
    const rowCount = Math.max(match.listI.length, match.listII.length);
    const cellHtml = (entry, kind) => {
      if (!entry) return "";
      const label = kind === "letter" ? `(${html(entry.label)})` : `${html(entry.label)}.`;
      return `<span class="pyq-match__label">${label}</span> <span class="pyq-match__text">${html(entry.text)}</span>`;
    };
    const rows = Array.from({ length: rowCount }, (_, rowIndex) => `
      <tr>
        <td>${cellHtml(match.listI[rowIndex], "letter")}</td>
        <td>${cellHtml(match.listII[rowIndex], "number")}</td>
      </tr>`).join("");
    return `
      <div class="pyq-run-card__q pyq-match">
        <p class="pyq-match__intro">${html(prefix)} ${html(match.intro)}</p>
        <div class="pyq-match__table-wrap">
          <table class="pyq-match__table" aria-label="${html(match.intro || match.listITitle)}">
            <thead>
              <tr>
                <th scope="col">${html(match.listITitle)}</th>
                <th scope="col">${html(match.listIITitle)}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${match.instruction ? `<p class="pyq-match__instruction">${html(match.instruction)}</p>` : ""}
      </div>`;
  }

  function testOptionsHtml(item, lang) {
    const options = displayedOptions(item, lang);
    if (!options.length) {
      return `<p class="pyq-descriptive-note">${icon("file-text")} This is a descriptive practice question. Write your answer, then submit to compare the answer outline.</p>`;
    }
    const selected = state.answers[item.key];
    return `
      <div class="pyq-option-list" role="group" aria-label="Answer options">
        ${options.map((option, optionIndex) => {
          const active = selected === optionIndex;
          return `<button class="pyq-option${active ? " is-selected" : ""}" type="button" data-option-index="${optionIndex}" aria-pressed="${active}">
            <span class="pyq-option__letter">${String.fromCharCode(65 + optionIndex)}</span>
            <span class="pyq-option__text">${optionTextHtml(option)}</span>
          </button>`;
        }).join("")}
      </div>`;
  }

  function questionMetaHtml(item) {
    const paper = item.paper;
    const kindBadge = paper.kind === "previous-year"
      ? '<span class="badge badge--green">Previous-year question</span>'
      : '<span class="badge badge--sample">Sample practice</span>';
    return `
      <span class="pyq-info-chip">${icon("calendar")} ${html(paper.year)}</span>
      <span class="pyq-info-chip">${icon("layers")} ${html(paper.subject)}</span>
      <span class="pyq-info-chip">${icon("book-open")} ${html(paper.examLabel)}</span>
      ${kindBadge}`;
  }

  function runnerCardHtml(item, index, lang) {
    return `
      <article class="pyq-run-card" data-question-key="${html(item.key)}" data-lang="${lang}">
        <div class="pyq-run-card__meta">
          <div class="pyq-run-card__meta-left">${questionMetaHtml(item)}</div>
        </div>
        ${promptHtml(item, lang, index + 1)}
        ${testOptionsHtml(item, lang)}
        <div class="pyq-test__actions">
          <div class="pyq-test__actions-left">
            <button class="btn btn--outline btn--sm" type="button" data-prev-question ${index === 0 ? "disabled" : ""}>${icon("chevron-left")} Previous</button>
            <button class="btn btn--ghost btn--sm" type="button" data-clear-answer ${state.answers[item.key] === undefined ? "disabled" : ""}>Clear answer</button>
            <button class="btn btn--skip btn--sm" type="button" data-skip-question>Skip question ${icon("skip-forward")}</button>
          </div>
          <div class="pyq-test__actions-right">
            ${index === state.questions.length - 1
              ? `<button class="btn btn--accent btn--sm" type="button" data-submit-test>Submit test ${icon("check")}</button>`
              : `<button class="btn btn--blue btn--sm" type="button" data-next-question>Next ${icon("chevron-right")}</button>`}
          </div>
        </div>
      </article>`;
  }

  function renderTest() {
    const exam = examById(state.exam);
    const total = state.questions.length;
    if (!total) {
      state.stage = "configure";
      renderConfig();
      return;
    }
    const index = Math.min(Math.max(0, state.current), total - 1);
    state.current = index;
    const item = state.questions[index];
    const lang = activeLang();
    const answered = answeredCount();
    const percent = total ? Math.round((answered / total) * 100) : 0;

    const palette = state.questions.map((entry, entryIndex) => {
      let cls = "pyq-palette-btn";
      if (entryIndex === index) cls += " is-current";
      if (state.answers[entry.key] !== undefined) cls += " is-answered";
      return `<button class="${cls}" type="button" data-palette-index="${entryIndex}" aria-label="Question ${entryIndex + 1}${state.answers[entry.key] !== undefined ? ", answered" : ", not answered"}" aria-current="${entryIndex === index ? "true" : "false"}">${entryIndex + 1}</button>`;
    }).join("");

    app.innerHTML = `
      <section class="pyq-test" aria-labelledby="pyqTestTitle">
        <div class="pyq-test__top">
          <div>
            <p class="eyebrow">Step 3 · Attempt the test</p>
            <h2 id="pyqTestTitle">${html(exam.name)} practice test</h2>
            <div class="pyq-test__top-meta">
              <span class="badge badge--neutral">${total} question${total === 1 ? "" : "s"}</span>
              <span class="badge badge--neutral">${html(selectedSummaryText())}</span>
            </div>
          </div>
          <div class="pyq-test__status">
            <span class="pyq-progress-pill">${icon("check-circle")} <span><strong id="pyqAnsweredCount">${answered}</strong> / ${total} ${html(tr("answered"))}</span></span>
            <button class="btn btn--ghost btn--sm" type="button" data-exit-test>${icon("close")} Exit test</button>
          </div>
        </div>
        <div class="pyq-test__progress" aria-hidden="true">
          <div class="progress-bar"><span style="width:${percent}%"></span></div>
        </div>
        <div class="pyq-test__layout">
          ${runnerCardHtml(item, index, lang)}
          <aside class="pyq-side" aria-label="Question palette and test summary">
            <div class="pyq-side-card">
              <h3>Question palette</h3>
              <div class="pyq-palette-grid">${palette}</div>
              <ul class="pyq-palette-legend">
                <li><span class="pyq-legend-dot is-current"></span> Current question</li>
                <li><span class="pyq-legend-dot is-answered"></span> Answered</li>
                <li><span class="pyq-legend-dot"></span> Not answered yet</li>
              </ul>
              <button class="btn btn--accent btn--sm pyq-side__submit" type="button" data-submit-test>Submit test</button>
            </div>
            <div class="pyq-side-card">
              <h3>Your choices</h3>
              <p class="pyq-side__filters">${html(selectedSummaryText())}</p>
            </div>
          </aside>
        </div>
      </section>`;
  }

  function reviewOptionsHtml(item, lang, selected) {
    const options = displayedOptions(item, lang);
    if (!options.length) {
      return `<p class="pyq-descriptive-note">${icon("edit")} Descriptive practice question — compare your written answer with the outline below.</p>`;
    }
    const correct = correctDisplayedIndex(item, lang);
    return `
      <div class="pyq-option-list is-review" aria-label="Answer options and correct answer">
        ${options.map((option, optionIndex) => {
          let cls = "pyq-option is-static";
          let tag = "";
          if (optionIndex === correct) {
            cls += " is-correct";
            tag = `<span class="pyq-option__tag">${lang === "hi" ? "सही उत्तर" : "Correct"}</span>`;
          } else if (selected === optionIndex) {
            cls += " is-wrong";
            tag = `<span class="pyq-option__tag">${lang === "hi" ? "आपका उत्तर" : "Your answer"}</span>`;
          } else {
            cls += " is-muted";
          }
          return `<div class="${cls}">
            <span class="pyq-option__letter">${String.fromCharCode(65 + optionIndex)}</span>
            <span class="pyq-option__text">${optionTextHtml(option)}</span>
            ${tag}
          </div>`;
        }).join("")}
      </div>`;
  }

  function splitExplanationSentences(text) {
    const chunks = [];
    let current = "";
    for (let index = 0; index < text.length; index += 1) {
      const char = text[index];
      current += char;
      const isDanda = char === "।" || char === "?" || char === "!";
      const isPeriod = char === ".";
      if (!isDanda && !isPeriod) continue;
      while (index + 1 < text.length && /[)"'”’\]]/.test(text[index + 1])) {
        index += 1;
        current += text[index];
      }
      const rest = text.slice(index + 1);
      if (!/^\s+/.test(rest)) continue;
      const nextChar = rest.replace(/^\s+/, "").charAt(0);
      if (!nextChar) continue;
      if (isDanda || /[A-Z("'“‘]/.test(nextChar)) {
        chunks.push(current.trim());
        current = "";
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  function parseExplanation(raw) {
    const source = String(raw || "").replace(/\r\n?/g, "\n").trim();
    const blocks = [];
    if (!source) return blocks;

    const addPart = (part, isBullet) => {
      let text = String(part || "").trim();
      if (!text) return;
      if (isBullet) text = text.replace(/[;\u061b]\s*$/, "");
      const sentences = splitExplanationSentences(text);
      let bulletUsed = false;
      sentences.forEach((sentence) => {
        const value = sentence.trim();
        if (!value) return;
        if (value.endsWith(":")) {
          blocks.push({ type: "heading", text: value });
          return;
        }
        if (isBullet && !bulletUsed) {
          blocks.push({ type: "bullet", text: value.replace(/[;\u061b]\s*$/, "") });
          bulletUsed = true;
          return;
        }
        blocks.push({ type: "paragraph", text: value });
      });
    };

    source.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      const parts = trimmed.split(/[•●▪]/);
      if (parts.length > 1) {
        if (parts[0].trim()) addPart(parts[0], false);
        parts.slice(1).forEach((part) => addPart(part, true));
        return;
      }
      if (/^[-*]\s+/.test(trimmed)) {
        addPart(trimmed.replace(/^[-*]\s+/, ""), true);
        return;
      }
      addPart(trimmed, false);
    });
    return blocks;
  }

  function explanationBodyHtml(raw) {
    const blocks = parseExplanation(raw);
    if (!blocks.length) return "";
    let markup = "";
    let bullets = [];
    const flushBullets = () => {
      if (!bullets.length) return;
      markup += `<ul class="pyq-explanation__list">${bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>`;
      bullets = [];
    };
    blocks.forEach((block) => {
      if (block.type === "bullet") {
        bullets.push(html(block.text));
        return;
      }
      flushBullets();
      if (block.type === "heading") {
        markup += `<h5 class="pyq-explanation__heading">${html(block.text)}</h5>`;
      } else {
        markup += `<p class="pyq-explanation__para">${html(block.text)}</p>`;
      }
    });
    flushBullets();
    return markup;
  }

  function reviewAnswerHtml(item, lang, selected) {
    const options = displayedOptions(item, lang);
    const correctIndex = correctDisplayedIndex(item, lang);
    const correctText = options[correctIndex] || "";
    const isHindi = lang === "hi";
    let answerStatus = "";

    if (options.length) {
      if (selected === undefined) {
        answerStatus = `<span class="pyq-answer-status">${isHindi ? "उत्तर नहीं दिया" : "Not answered"}</span>`;
      } else if (selected === correctIndex) {
        answerStatus = `<span class="pyq-answer-status is-correct">${icon("check")} ${isHindi ? "आपका उत्तर सही है" : "Your answer is correct"}</span>`;
      } else {
        answerStatus = `<span class="pyq-answer-status is-wrong">${icon("x-circle")} ${isHindi ? "आपका उत्तर" : "Your answer"}: ${String.fromCharCode(65 + selected)}. ${optionTextHtml(options[selected] || "")}</span>`;
      }
    }

    const answerLabel = isHindi ? "सही उत्तर" : "Correct answer";
    const explanationLabel = isHindi ? "व्याख्या" : "Explanation";
    const answerBody = options.length
      ? `<div class="pyq-answer-block__correct">${icon("check-circle")}<div><strong>${answerLabel}:</strong> <span>${String.fromCharCode(65 + correctIndex)}. ${optionTextHtml(correctText)}</span></div></div>${answerStatus}`
      : `<div class="pyq-answer-block__correct">${icon("file-text")}<div><strong>${isHindi ? "उत्तर रूपरेखा" : "Answer outline"}</strong></div></div>`;

    return `
      <div class="pyq-answer-block">
        ${answerBody}
        <div class="pyq-explanation" data-explanation>
          <h4 class="pyq-explanation__head">
            <button class="pyq-explanation__toggle" type="button" data-explanation-open="${html(item.key)}" aria-haspopup="dialog" aria-label="${html(tr("Show explanation"))}">
              <span class="pyq-explanation__icon">${icon("lightbulb")}</span>
              <span class="pyq-explanation__label">${html(explanationLabel)}</span>
              <span class="pyq-explanation__pop">${icon("maximize")}</span>
            </button>
          </h4>
        </div>
      </div>`;
  }

  function reviewCardHtml(item, index) {
    const lang = activeLang();
    const selected = state.answers[item.key];
    const isMcq = displayedOptions(item, lang).length > 0;
    const isCorrect = isMcq && selected !== undefined && selected === correctDisplayedIndex(item, lang);
    const statusClass = !isMcq
      ? "badge--neutral"
      : selected === undefined
        ? "badge--neutral"
        : isCorrect ? "badge--green" : "badge--incorrect";
    const statusText = !isMcq
      ? "Attempted"
      : selected === undefined ? "Skipped" : isCorrect ? "Correct" : "Incorrect";

    return `
      <article class="pyq-review-card" data-review-card data-question-key="${html(item.key)}" data-lang="${lang}">
        <div class="pyq-review-card__head">
          <div class="pyq-review-card__title">
            <span class="pyq-review-card__num">${html(tr(`Question ${index + 1}`))}</span>
            <span class="badge ${statusClass}">${html(tr(statusText))}</span>
          </div>
        </div>
        <div class="pyq-review-card__meta">${questionMetaHtml(item)}</div>
        ${promptHtml(item, lang, index + 1)}
        ${reviewOptionsHtml(item, lang, selected)}
        ${reviewAnswerHtml(item, lang, selected)}
        <div class="pyq-review-card__foot">
          <span>${html(item.paper.title)}</span>
          <a href="${html(item.paper.sourceUrl)}" target="_blank" rel="noopener">${html(item.paper.sourceName || "Official source")} ${icon("external-link")}</a>
        </div>
      </article>`;
  }

  function studyQuestionNumber(item) {
    const items = state.questions;
    const index = items.indexOf(item);
    if (index < 0) return 1;
    const subject = String(item.paper.subject || "");
    let number = 0;
    for (let i = 0; i <= index; i += 1) {
      const currentSubject = String(items[i].paper.subject || "");
      const previousSubject = i > 0 ? String(items[i - 1].paper.subject || "") : "";
      if (i === 0 || currentSubject !== previousSubject) number = 0;
      if (currentSubject === subject) number += 1;
    }
    return number || 1;
  }

  function explanationModalHtml() {
    if (!state.explanationModalKey) return "";
    const item = state.questions.find((entry) => entry.key === state.explanationModalKey);
    if (!item) return "";
    const lang = activeLang();
    const isHindi = lang === "hi";
    const explanation = localized(item.question.explanation, lang) || localized(item.question.answerOutline, lang) || "";
    const body = explanation
      ? explanationBodyHtml(explanation)
      : `<p class="pyq-explanation__para">${html(isHindi ? "इस प्रश्न के लिए व्याख्या उपलब्ध नहीं है।" : "No explanation is available for this question.")}</p>`;
    const index = state.questions.indexOf(item);
    const questionNumber = state.stage === "study" ? studyQuestionNumber(item) : index + 1;
    const meta = [
      tr("Question {number}", { number: questionNumber }),
      tr(item.paper.subject),
      tr(item.paper.examLabel)
    ].filter(Boolean).map(html).join(" · ");
    return `
      <div class="pyq-explanation-modal" data-explanation-modal>
        <div class="pyq-explanation-modal__backdrop" data-explanation-close aria-hidden="true"></div>
        <div class="pyq-explanation-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="pyqExplanationModalTitle" tabindex="-1">
          <div class="pyq-explanation-modal__head">
            <span class="pyq-explanation-modal__icon">${icon("lightbulb")}</span>
            <div class="pyq-explanation-modal__titles">
              <h3 id="pyqExplanationModalTitle">${html(tr("Explanation"))}</h3>
              <p class="pyq-explanation-modal__meta">${meta}</p>
            </div>
            <button class="pyq-explanation-modal__close" type="button" data-explanation-close aria-label="${html(tr("Close explanation"))}">${icon("close")}</button>
          </div>
          <div class="pyq-explanation-modal__body">
            <div class="pyq-explanation__paper">
              ${body}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderResult() {
    const exam = examById(state.exam);
    const result = state.result || {
      total: state.questions.length, correct: 0, wrong: 0, skipped: state.questions.length, percent: 0, timeSpent: 1
    };
    const title = result.percent >= 80 ? "Strong attempt" : result.percent >= 50 ? "A useful attempt" : "A clear place to begin";
    const resultFilter = ["all", "correct", "wrong", "skipped"].includes(state.resultFilter) ? state.resultFilter : "all";

    app.innerHTML = `
      <section class="pyq-result" aria-labelledby="pyqResultTitle">
        <div class="pyq-result__steps">${stepsHtml(3)}</div>
        <div class="result-hero">
          <div class="result-ring" style="--pct:${result.percent}">
            <span class="result-ring__value">${result.percent}%<small>Score</small></span>
          </div>
          <div class="result-copy">
            <span class="badge badge--sample">${html(exam.name)} practice result</span>
            <h2 id="pyqResultTitle">${title}</h2>
            <p>${html(tr("You answered {correct} of {total} questions correctly in {time}. Review every answer and explanation below before your next attempt.", { correct: result.correct, total: result.total, time: formatTime(result.timeSpent) }))}</p>
            <div class="result-stats">
              <button class="result-stat${resultFilter === "all" ? " is-active" : ""}" type="button" data-result-filter="all" aria-pressed="${resultFilter === "all"}"><strong>${result.total}</strong><span>${html(tr("Total"))}</span></button>
              <button class="result-stat result-stat--correct${resultFilter === "correct" ? " is-active" : ""}" type="button" data-result-filter="correct" aria-pressed="${resultFilter === "correct"}"><strong>${result.correct}</strong><span>${html(tr("Correct"))}</span></button>
              <button class="result-stat result-stat--wrong${resultFilter === "wrong" ? " is-active" : ""}" type="button" data-result-filter="wrong" aria-pressed="${resultFilter === "wrong"}"><strong>${result.wrong}</strong><span>${html(tr("Wrong"))}</span></button>
              <button class="result-stat result-stat--skipped${resultFilter === "skipped" ? " is-active" : ""}" type="button" data-result-filter="skipped" aria-pressed="${resultFilter === "skipped"}"><strong>${result.skipped}</strong><span>${html(tr("Skipped"))}</span></button>
            </div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn--blue" type="button" data-retry-test>${icon("refresh")} Retry this test</button>
          <button class="btn btn--outline" type="button" data-edit-filters>${icon("filter")} Change filters</button>
          <button class="btn btn--outline" type="button" data-back-exams>${icon("layers")} Choose another exam</button>
        </div>
        <div class="pyq-result__review">
          <div class="pyq-result__review-head">
            <p class="eyebrow">Answer key & review</p>
            <h2>Review every question</h2>
            <p class="pyq-result__review-desc">Each question shows its exam, year and subject, and every answer includes an explanation.</p>
            <p class="pyq-review-filter-status" data-review-filter-status aria-live="polite">${html(tr("Showing {count} of {total} questions", { count: resultFilter === "all" ? result.total : resultFilterCount(resultFilter), total: result.total }))}</p>
          </div>
          <div class="pyq-review-list" data-result-review-list>
            ${reviewListHtml(resultFilter)}
          </div>
        </div>
      </section>
      ${explanationModalHtml()}`;
  }

  function studySearchText(item) {
    const question = item.question || {};
    const paper = item.paper || {};
    const parts = [
      paper.title,
      paper.subject,
      paper.examLabel,
      paper.type,
      paper.year,
      paper.keywords,
      localized(question.q, "en"),
      localized(question.q, "hi"),
      optionsFor(question, "en").join(" "),
      optionsFor(question, "hi").join(" "),
      localized(question.explanation, "en"),
      localized(question.explanation, "hi"),
      localized(question.answerOutline, "en"),
      localized(question.answerOutline, "hi")
    ];
    return parts.filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function studyCardHtml(item, displayNumber, lang) {
    const isHindi = lang === "hi";
    const options = optionsFor(item.question, lang);
    const correctIndex = Number(item.question.answer);
    const correctText = options[correctIndex] || "";
    const answerBlock = options.length
      ? `<div class="pyq-answer-block__correct">${icon("check-circle")}<div><strong>${isHindi ? "सही उत्तर" : "Correct answer"}:</strong> <span>${html(String.fromCharCode(65 + correctIndex))}. ${optionTextHtml(correctText)}</span></div></div>`
      : `<div class="pyq-answer-block__correct">${icon("file-text")}<div><strong>${isHindi ? "उत्तर रूपरेखा" : "Answer outline"}</strong></div></div>`;
    return `
      <article class="pyq-study-card" data-study-card data-question-key="${html(item.key)}" data-study-search="${html(studySearchText(item))}">
        <div class="pyq-study-card__head">
          <span class="pyq-study-card__num">${html(tr("Question {number}", { number: displayNumber }))}</span>
          <span class="badge badge--neutral">${html(tr(item.paper.examLabel))}</span>
        </div>
        <div class="pyq-review-card__meta">${questionMetaHtml(item)}</div>
        ${promptHtml(item, lang, displayNumber)}
        ${options.length ? reviewOptionsHtml(item, lang, undefined) : ""}
        <div class="pyq-study-answer">
          ${answerBlock}
        </div>
        <div class="pyq-explanation" data-explanation>
          <h4 class="pyq-explanation__head">
            <button class="pyq-explanation__toggle" type="button" data-explanation-open="${html(item.key)}" aria-haspopup="dialog" aria-label="${html(tr("Show explanation"))}">
              <span class="pyq-explanation__icon">${icon("lightbulb")}</span>
              <span class="pyq-explanation__label">${html(tr("Explanation"))}</span>
              <span class="pyq-explanation__pop">${icon("maximize")}</span>
            </button>
          </h4>
        </div>
        <div class="pyq-study-card__foot">
          <span>${html(tr(item.paper.title))}</span>
          <a href="${html(item.paper.sourceUrl)}" target="_blank" rel="noopener">${html(tr(item.paper.sourceName || "Official source"))} ${icon("external-link")}</a>
        </div>
      </article>`;
  }

  function renderStudy() {
    const exam = examById(state.exam);
    const items = state.questions;
    const lang = activeLang();
    const total = items.length;
    const subjectGroups = [];

    // Keep the exact order of the question bank file: papers stay in the
    // order they are written in data/pyq/*, and questions stay in array
    // order. Subject sections are only started when the subject changes,
    // so nothing is re-sorted or shuffled in study mode.
    items.forEach((item) => {
      const subject = String(item.paper.subject || "");
      let group = subjectGroups[subjectGroups.length - 1];
      if (!group || group.subject !== subject) {
        group = { subject, count: 0, paperMap: new Map(), papers: [] };
        subjectGroups.push(group);
      }
      let paperGroup = group.paperMap.get(item.paper.id);
      if (!paperGroup) {
        paperGroup = { paper: item.paper, entries: [] };
        group.paperMap.set(item.paper.id, paperGroup);
        group.papers.push(paperGroup);
      }
      group.count += 1;
      paperGroup.entries.push({ item, number: group.count });
    });

    const groupsHtml = subjectGroups.map((group, groupIndex) => {
      const papersHtml = group.papers.map((paperGroup) => {
        const cards = paperGroup.entries.map(({ item, number }) => studyCardHtml(item, number, lang)).join("");
        return `
          <div class="pyq-study-paper">
            <div class="pyq-study-paper__head">
              <h3>${html(tr(paperGroup.paper.title))}</h3>
              <div class="pyq-study-paper__meta">
                <span class="badge badge--neutral">${html(tr(paperGroup.paper.examLabel))}</span>
                <span class="badge badge--neutral">${html(paperGroup.paper.type || "MCQ")}</span>
              </div>
            </div>
            <div class="pyq-study-paper__cards">
              ${cards}
            </div>
          </div>`;
      }).join("");
      return `
        <section class="pyq-study-subject" id="pyqStudySubject${groupIndex}" data-study-subject data-study-subject-index="${groupIndex}" aria-labelledby="pyqStudySubjectTitle${groupIndex}">
          <div class="pyq-study-subject__head">
            <span class="pyq-study-subject__icon">${icon("book-open")}</span>
            <div>
              <p class="eyebrow">${html(tr("Subject"))}</p>
              <h2 id="pyqStudySubjectTitle${groupIndex}">${html(tr(group.subject))}</h2>
              <p class="pyq-study-subject__count" data-study-subject-count data-total="${group.count}">${html(tr("{count} questions in this subject", { count: group.count }))}</p>
            </div>
          </div>
          ${papersHtml}
        </section>`;
    }).join("");

    const tocHtml = subjectGroups.length > 1
      ? `<nav class="pyq-study-toc" aria-label="${html(tr("Jump to a subject"))}">
          <span class="pyq-study-toc__label">${html(tr("Jump to"))}</span>
          ${subjectGroups.map((group, index) => `
            <button class="pyq-study-toc__chip" type="button" data-study-jump="${index}" data-study-toc="${index}">
              ${icon("book-open")} ${html(tr(group.subject))}
            </button>`).join("")}
        </nav>`
      : "";

    app.innerHTML = `
      <section class="pyq-study" aria-labelledby="pyqStudyTitle">
        <div class="pyq-study__bar">
          <button class="btn btn--ghost btn--sm" type="button" data-edit-study-filters>${icon("chevron-left")} ${html(tr("Back to filters"))}</button>
          ${stepsHtml(3)}
        </div>
        <div class="pyq-study__hero">
          <div class="pyq-study__hero-copy">
            <span class="pyq-study__hero-icon">${icon("book-open")}</span>
            <div>
              <p class="eyebrow">${html(tr("Study mode · Read & revise"))}</p>
              <h2 id="pyqStudyTitle">${html(tr("Study previous-year questions"))}</h2>
              <p>${html(tr("Read every question with its correct answer and detailed explanation, organised subject-wise and paper-wise. Take the test whenever you feel ready."))}</p>
              <div class="pyq-study__meta">
                <span class="badge badge--neutral">${html(exam.name)}</span>
                <span class="badge badge--neutral">${html(tr("{count} questions", { count: total }))}</span>
                <span class="badge badge--neutral">${html(tr(selectedSummaryText()))}</span>
              </div>
            </div>
          </div>
          <div class="pyq-study__hero-actions">
            <button class="btn btn--blue" type="button" data-start-test-from-study>${icon("play")} ${html(tr("Take a test on this selection"))}</button>
            <button class="btn btn--outline" type="button" data-back-exams>${icon("layers")} ${html(tr("Choose another exam"))}</button>
          </div>
        </div>
        <div class="pyq-study__toolbar">
          <label class="pyq-study__search">
            <span class="pyq-study__search-icon">${icon("search")}</span>
            <span class="sr-only">${html(tr("Search questions, topics or keywords"))}</span>
            <input type="search" data-study-search value="${html(state.studyQuery || "")}" placeholder="${html(tr("Search questions, topics or keywords"))}" autocomplete="off" />
            <button class="pyq-study__search-clear" type="button" data-study-search-clear aria-label="${html(tr("Clear search"))}">${icon("close")}</button>
          </label>
          <p class="pyq-study__status" data-study-status aria-live="polite">${html(tr("Showing {count} of {total} questions", { count: total, total }))}</p>
        </div>
        ${tocHtml}
        <div class="pyq-study__list" data-study-list>
          ${groupsHtml}
        </div>
        <p class="pyq-study-empty" data-study-search-empty hidden>
          ${icon("search")}
          <span>${html(tr("No questions match your search. Try a different topic or clear the search."))}</span>
        </p>
        <div class="pyq-study__footer-cta">
          <div>
            <h3>${html(tr("Ready to test yourself?"))}</h3>
            <p>${html(tr("Start a practice test with the same filters, then review your score and explanations."))}</p>
          </div>
          <button class="btn btn--accent" type="button" data-start-test-from-study>${icon("play")} ${html(tr("Take a test on this selection"))}</button>
        </div>
      </section>
      ${explanationModalHtml()}`;
  }

  function syncStudyFilter() {
    if (state.stage !== "study") return;
    const query = String(state.studyQuery || "").trim().toLowerCase();
    const tokens = query ? query.split(/\s+/).filter(Boolean) : [];
    const cards = Array.from(app.querySelectorAll("[data-study-card]"));
    let visible = 0;
    cards.forEach((card) => {
      const haystack = card.dataset.studySearch || "";
      const matches = !tokens.length || tokens.every((token) => haystack.includes(token));
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    app.querySelectorAll("[data-study-subject]").forEach((section) => {
      const sectionCards = Array.from(section.querySelectorAll("[data-study-card]"));
      const shown = sectionCards.filter((card) => !card.hidden).length;
      section.hidden = shown === 0;
      const count = section.querySelector("[data-study-subject-count]");
      if (count) {
        const total = Number(count.dataset.total || sectionCards.length);
        count.textContent = tokens.length
          ? tr("Showing {count} of {total} in this subject", { count: shown, total })
          : tr("{count} questions in this subject", { count: total });
      }
      const index = section.dataset.studySubjectIndex;
      const tocChip = app.querySelector(`[data-study-toc="${index}"]`);
      if (tocChip) tocChip.hidden = shown === 0;
    });
    const toc = app.querySelector(".pyq-study-toc");
    if (toc) {
      const anyToc = Array.from(toc.querySelectorAll("[data-study-toc]")).some((chip) => !chip.hidden);
      toc.hidden = !anyToc;
    }
    const status = app.querySelector("[data-study-status]");
    if (status) {
      status.textContent = tr("Showing {count} of {total} questions", { count: visible, total: cards.length });
    }
    const empty = app.querySelector("[data-study-search-empty]");
    if (empty) empty.hidden = visible !== 0 || cards.length === 0;
    const clear = app.querySelector("[data-study-search-clear]");
    if (clear) clear.hidden = !query;
  }

  function syncExplanationModalLock() {
    document.body.classList.toggle("pyq-modal-open", !!state.explanationModalKey);
  }

  function render() {
    if (state.stage === "configure") renderConfig();
    else if (state.stage === "test") renderTest();
    else if (state.stage === "result") renderResult();
    else if (state.stage === "study") renderStudy();
    else renderExams();
    syncExplanationModalLock();
    if (state.stage === "study") syncStudyFilter();
  }

  function openExplanationModal(key) {
    if (!key) return;
    state.explanationModalKey = key;
    render();
    const dialog = app.querySelector(".pyq-explanation-modal__dialog");
    if (dialog) dialog.focus({ preventScroll: true });
  }

  function closeExplanationModal() {
    const key = state.explanationModalKey;
    if (!key) return;
    state.explanationModalKey = null;
    render();
    const triggers = Array.from(app.querySelectorAll("[data-explanation-open]"));
    const trigger = triggers.find((element) => element.dataset.explanationOpen === key);
    if (trigger) trigger.focus({ preventScroll: true });
  }

  function scrollToApp() {
    app.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function chooseExam(examId) {
    initExamFilters(examId);
    state.stage = "configure";
    render();
    scrollToApp();
  }

  function shuffledOptionOrder(item, previousOrders) {
    const total = optionsFor(item.question, "en").length || optionsFor(item.question, "hi").length;
    const base = Array.from({ length: total }, (_, index) => index);
    if (total < 2) return base;
    const answer = Number(item.question.answer);
    const previous = previousOrders ? previousOrders[item.key] : null;
    const previousCorrect = Array.isArray(previous) ? previous.indexOf(answer) : -1;
    let order = shuffleList(base);
    for (let attempt = 0; attempt < 16; attempt += 1) {
      const sameOrder = Array.isArray(previous)
        && previous.length === total
        && order.every((value, index) => value === previous[index]);
      const sameCorrect = previousCorrect !== -1 && order.indexOf(answer) === previousCorrect;
      if (!sameOrder && !sameCorrect) break;
      order = shuffleList(base);
    }
    return order;
  }

  function startStudy() {
    const selected = selectedQuestions(true);
    if (!selected.length) return;
    state.questions = selected;
    state.optionOrders = {};
    state.answers = {};
    state.current = 0;
    state.result = null;
    state.resultFilter = "all";
    state.explanationModalKey = null;
    state.studyQuery = "";
    state.stage = "study";
    render();
    scrollToApp();
  }

  function startTest() {
    const selected = selectedQuestions();
    if (!selected.length) return;
    state.mode = "test";
    const shuffled = shuffleWithinSubjects(selected, state.questions);
    const previousOrders = state.optionOrders || {};
    const nextOrders = {};
    shuffled.forEach((item) => {
      nextOrders[item.key] = shuffledOptionOrder(item, previousOrders);
    });
    state.optionOrders = nextOrders;
    state.questions = shuffled;
    state.explanationModalKey = null;
    state.current = 0;
    state.answers = {};
    state.startedAt = Date.now();
    state.finishedAt = 0;
    state.result = null;
    state.resultFilter = "all";
    state.stage = "test";
    render();
    scrollToApp();
    VC.toast(`Test started with ${shuffled.length} question${shuffled.length === 1 ? "" : "s"}.`);
  }

  function resultCategory(item) {
    const selected = state.answers[item.key];
    const isMcq = displayedOptions(item, "en").length > 0;
    if (!isMcq || selected === undefined) return "skipped";
    return selected === correctDisplayedIndex(item, "en") ? "correct" : "wrong";
  }

  function finishTest() {
    const total = state.questions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    state.questions.forEach((item) => {
      const category = resultCategory(item);
      if (category === "correct") correct += 1;
      else if (category === "wrong") wrong += 1;
      else skipped += 1;
    });
    state.finishedAt = Date.now();
    state.result = {
      total,
      correct,
      wrong,
      skipped,
      percent: total ? Math.round((correct / total) * 100) : 0,
      timeSpent: Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000))
    };
    state.resultFilter = "all";
    state.stage = "result";
    render();
    scrollToApp();
    VC.toast("Test submitted. Review your answers and explanations below.");
  }

  function reviewListHtml(filter) {
    const entries = state.questions
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => filter === "all" || resultCategory(item) === filter);
    if (!entries.length) {
      return `<p class="pyq-review-empty">${html(tr("No questions match this filter. Choose another card above."))}</p>`;
    }
    const cards = entries.map(({ item, index }) => reviewCardHtml(item, index)).join("");
    return cards;
  }

  function resultFilterCount(filter) {
    if (filter === "all") return state.questions.length;
    return state.questions.filter((item) => resultCategory(item) === filter).length;
  }

  function syncResultFilter() {
    const filter = state.resultFilter || "all";
    app.querySelectorAll("[data-result-filter]").forEach((button) => {
      const active = button.dataset.resultFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const list = app.querySelector("[data-result-review-list]");
    if (list) list.innerHTML = reviewListHtml(filter);
    const status = app.querySelector("[data-review-filter-status]");
    if (status) {
      status.textContent = tr("Showing {count} of {total} questions", {
        count: resultFilterCount(filter),
        total: state.questions.length
      });
    }
  }

  function setResultFilter(filter) {
    state.resultFilter = ["all", "correct", "wrong", "skipped"].includes(filter) ? filter : "all";
    syncResultFilter();
  }

  function skipQuestion() {
    const item = state.questions[state.current];
    if (!item) return;
    delete state.answers[item.key];
    const atEnd = state.current >= state.questions.length - 1;
    if (!atEnd) {
      state.current += 1;
      render();
      scrollToApp();
      VC.toast(tr("Question skipped. You can review skipped questions after submitting."));
    } else {
      render();
      VC.toast(tr("Question skipped. Submit the test to review skipped questions."));
    }
  }

  function submitTest() {
    const unanswered = state.questions.length - answeredCount();
    if (unanswered > 0) {
      const message = tr(
        unanswered === 1
          ? "You still have {count} unanswered question. Submit the test anyway?"
          : "You still have {count} unanswered questions. Submit the test anyway?",
        { count: unanswered }
      );
      const confirmed = window.confirm(message);
      if (!confirmed) return;
    }
    finishTest();
  }

  function exitTest() {
    if (answeredCount() > 0) {
      const confirmed = window.confirm(tr("Exit this test? Your current answers will be cleared."));
      if (!confirmed) return;
    }
    state.answers = {};
    state.current = 0;
    state.result = null;
    state.explanationModalKey = null;
    state.resultFilter = "all";
    state.stage = "configure";
    render();
    scrollToApp();
  }

  function selectOption(optionIndex) {
    const item = state.questions[state.current];
    if (!item) return;
    state.answers[item.key] = optionIndex;
    render();
    const target = app.querySelector(`.pyq-run-card [data-option-index="${optionIndex}"]`);
    if (target) target.focus({ preventScroll: true });
  }

  function handleChip(kind, value) {
    if (kind === "years") {
      if (value === "all") state.years = new Set(state.availableYears);
      else if (state.years.has(value)) state.years.delete(value);
      else state.years.add(value);
    } else if (kind === "subjects") {
      if (value === "all") state.subjects = new Set(state.availableSubjects);
      else if (state.subjects.has(value)) state.subjects.delete(value);
      else state.subjects.add(value);
    } else if (kind === "format") {
      state.format = value;
    }
    render();
    const chip = Array.from(app.querySelectorAll(".pyq-chip"))
      .find((element) => element.dataset.pick === kind && element.dataset.value === value);
    if (chip) chip.focus({ preventScroll: true });
  }

  function resetSelections() {
    state.years = new Set(state.availableYears);
    state.subjects = new Set(state.availableSubjects);
    state.format = "all";
    render();
  }

  app.addEventListener("click", (event) => {
    const modeButton = event.target.closest("[data-set-mode]");
    if (modeButton) {
      const nextMode = modeButton.dataset.setMode === "study" ? "study" : "test";
      if (state.mode !== nextMode) {
        state.mode = nextMode;
        state.explanationModalKey = null;
        state.studyQuery = "";
        if (state.stage === "study") state.stage = "configure";
        render();
        const activeMode = app.querySelector(`[data-set-mode="${nextMode}"]`);
        if (activeMode) activeMode.focus({ preventScroll: true });
      }
      return;
    }

    const examButton = event.target.closest("[data-select-exam]");
    if (examButton) {
      chooseExam(examButton.dataset.selectExam);
      return;
    }

    if (event.target.closest("[data-back-exams]")) {
      state.stage = "exams";
      state.exam = null;
      state.questions = [];
      state.answers = {};
      state.optionOrders = {};
      state.result = null;
      state.explanationModalKey = null;
      state.resultFilter = "all";
      state.studyQuery = "";
      render();
      scrollToApp();
      return;
    }

    const explanationOpener = event.target.closest("[data-explanation-open]");
    if (explanationOpener) {
      openExplanationModal(explanationOpener.dataset.explanationOpen || "");
      return;
    }

    if (event.target.closest("[data-explanation-close]")) {
      closeExplanationModal();
      return;
    }

    const resultFilterButton = event.target.closest("[data-result-filter]");
    if (resultFilterButton) {
      setResultFilter(resultFilterButton.dataset.resultFilter || "all");
      return;
    }

    const chip = event.target.closest("[data-pick]");
    if (chip) {
      handleChip(chip.dataset.pick, chip.dataset.value);
      return;
    }

    if (event.target.closest("[data-reset-selection]")) {
      resetSelections();
      return;
    }

    if (event.target.closest("[data-start-test]")) {
      startTest();
      return;
    }

    if (event.target.closest("[data-start-study]")) {
      startStudy();
      return;
    }

    if (event.target.closest("[data-edit-study-filters]")) {
      state.stage = "configure";
      state.explanationModalKey = null;
      render();
      scrollToApp();
      return;
    }

    if (event.target.closest("[data-start-test-from-study]")) {
      startTest();
      return;
    }

    const studyJump = event.target.closest("[data-study-jump]");
    if (studyJump) {
      const target = app.querySelector(`[data-study-subject-index="${studyJump.dataset.studyJump}"]`);
      if (target && !target.hidden) {
        const heading = target.querySelector("h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (event.target.closest("[data-study-search-clear]")) {
      state.studyQuery = "";
      const input = app.querySelector("[data-study-search]");
      if (input) {
        input.value = "";
        input.focus();
      }
      syncStudyFilter();
      return;
    }

    const option = event.target.closest("[data-option-index]");
    if (option && !option.disabled) {
      selectOption(Number(option.dataset.optionIndex));
      return;
    }

    if (event.target.closest("[data-prev-question]")) {
      if (state.current > 0) {
        state.current -= 1;
        render();
        scrollToApp();
      }
      return;
    }

    if (event.target.closest("[data-next-question]")) {
      if (state.current < state.questions.length - 1) {
        state.current += 1;
        render();
        scrollToApp();
      }
      return;
    }

    if (event.target.closest("[data-skip-question]")) {
      skipQuestion();
      return;
    }

    if (event.target.closest("[data-clear-answer]")) {
      const item = state.questions[state.current];
      if (item) {
        delete state.answers[item.key];
        render();
      }
      return;
    }

    const paletteButton = event.target.closest("[data-palette-index]");
    if (paletteButton) {
      state.current = Number(paletteButton.dataset.paletteIndex);
      render();
      scrollToApp();
      return;
    }

    if (event.target.closest("[data-submit-test]")) {
      submitTest();
      return;
    }

    if (event.target.closest("[data-exit-test]")) {
      exitTest();
      return;
    }

    if (event.target.closest("[data-retry-test]")) {
      startTest();
      return;
    }

    if (event.target.closest("[data-edit-filters]")) {
      state.stage = "configure";
      state.result = null;
      state.answers = {};
      state.explanationModalKey = null;
      state.resultFilter = "all";
      render();
      scrollToApp();
    }
  });

  app.addEventListener("input", (event) => {
    const input = event.target.closest("[data-study-search]");
    if (!input) return;
    state.studyQuery = input.value;
    syncStudyFilter();
  });

  document.addEventListener("keydown", (event) => {
    if (!state.explanationModalKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeExplanationModal();
      return;
    }
    if (event.key !== "Tab") return;
    const modal = app.querySelector("[data-explanation-modal]");
    const dialog = modal && modal.querySelector(".pyq-explanation-modal__dialog");
    if (!dialog) return;
    const focusables = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    if (!focusables.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("vc:languagechange", () => {
    if (!state.exam && state.stage === "exams") {
      render();
      return;
    }
    render();
    if (state.explanationModalKey) {
      const dialog = app.querySelector(".pyq-explanation-modal__dialog");
      if (dialog) dialog.focus({ preventScroll: true });
    }
  });

  // Deep links from search and the homepage preview open the test builder
  // with that paper's exam, year and subject selected. The question itself
  // is never shown until the user explicitly starts the test.
  (function applyDeepLink() {
    const paperId = new URLSearchParams(window.location.search).get("paper");
    if (!paperId) return;
    const paper = papers.find((entry) => entry.id === paperId);
    if (!paper) return;
    initExamFilters(paper.exam);
    state.years = new Set([String(paper.year)]);
    state.subjects = new Set([paper.subject]);
    state.stage = "configure";
  })();

  render();
})();
