/* =========================================================
   Vidhyajan Classes — previous year question practice library
   ========================================================= */

(function () {
  "use strict";

  const list = document.getElementById("pyqList");
  if (!list) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const assessment = window.VC_ASSESSMENT || { pyqs: [] };
  const papers = Array.isArray(assessment.pyqs) ? assessment.pyqs.slice() : [];

  const examSelect = document.getElementById("pyqExam");
  const yearSelect = document.getElementById("pyqYear");
  const subjectSelect = document.getElementById("pyqSubject");
  const typeSelect = document.getElementById("pyqType");
  const resetButton = document.getElementById("pyqReset");
  const countEl = document.getElementById("pyqCount");
  const empty = document.getElementById("pyqEmpty");

  const state = {
    exam: "all",
    year: "all",
    subject: "all",
    type: "all"
  };

  function unique(values) {
    return Array.from(new Set(values));
  }

  function fillSelect(select, options, placeholder) {
    if (!select) return;
    select.innerHTML = `<option value="all">${placeholder}</option>` +
      options.map((value) => `<option value="${html(value)}">${html(value)}</option>`).join("");
  }

  fillSelect(examSelect, unique(papers.map((paper) => paper.exam)).sort(), "All exams");
  fillSelect(yearSelect, unique(papers.map((paper) => String(paper.year))).sort((a, b) => b.localeCompare(a)), "All years");
  fillSelect(subjectSelect, unique(papers.map((paper) => paper.subject)).sort(), "All subjects");

  function matches(paper) {
    if (state.exam !== "all" && paper.exam !== state.exam) return false;
    if (state.year !== "all" && String(paper.year) !== state.year) return false;
    if (state.subject !== "all" && paper.subject !== state.subject) return false;
    if (state.type !== "all" && paper.type !== state.type) return false;
    return true;
  }

  function questionHtml(question, paper, index) {
    if (paper.type === "MCQ") {
      const options = question.options.map((option, optionIndex) =>
        `<li><strong>${String.fromCharCode(65 + optionIndex)}.</strong> ${html(option)}</li>`
      ).join("");
      const answerText = question.options[question.answer];
      return `
        <div class="pyq-question">
          <p class="pyq-question__q">Q${index + 1}. ${html(question.q)}</p>
          <ul class="pyq-options">${options}</ul>
          <div class="pyq-answer" data-answer hidden>
            <strong>Answer: ${html(answerText)}</strong>
            <p>${html(question.explanation)}</p>
          </div>
        </div>`;
    }
    return `
      <div class="pyq-question">
        <p class="pyq-question__q">Q${index + 1}. ${html(question.q)}</p>
        <div class="pyq-answer" data-answer hidden>
          <strong>Answer outline</strong>
          <p>${html(question.answerOutline || "Write a structured answer with a clear introduction, body and conclusion.")}</p>
        </div>
      </div>`;
  }

  function paperHtml(paper) {
    const body = paper.questions.map((question, index) => questionHtml(question, paper, index)).join("");
    return `
      <article class="pyq-paper" id="paper-${html(paper.id)}" data-paper-id="${html(paper.id)}">
        <div class="pyq-paper__summary">
          <span class="pyq-paper__year">${html(paper.year)}</span>
          <div class="pyq-paper__info">
            <h3>${html(paper.title)}</h3>
            <p>${html(paper.examLabel)} · ${html(paper.paper)} · ${html(paper.subject)}</p>
            <div class="pyq-paper__meta">
              <span class="badge badge--sample">Sample questions</span>
              <span class="badge badge--neutral">${html(paper.type)}</span>
              <span class="badge badge--neutral">${paper.questions.length} question${paper.questions.length === 1 ? "" : "s"}</span>
            </div>
          </div>
          <div class="pyq-paper__actions">
            <button class="btn btn--blue btn--sm" type="button" data-toggle-paper aria-expanded="false">View questions</button>
            <a class="btn btn--outline btn--sm" href="${html(paper.sourceUrl)}" target="_blank" rel="noopener">Official source ${VC.icon("external-link")}</a>
          </div>
        </div>
        <div class="pyq-paper__body" hidden>
          <div class="pyq-note">
            ${VC.icon("info")}
            <span><strong>Practice disclaimer:</strong> ${html(paper.note)} For the genuine paper, use ${html(paper.sourceName)}.</span>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-bottom:0.4rem;">
            <button class="btn btn--ghost btn--sm" type="button" data-show-answers>Show all answers</button>
          </div>
          ${body}
        </div>
      </article>`;
  }

  let current = [];

  function render() {
    current = papers
      .filter(matches)
      .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
    list.innerHTML = current.map(paperHtml).join("");
    if (countEl) countEl.textContent = String(current.length);
    if (empty) empty.hidden = current.length > 0;
  }

  function readFilters() {
    state.exam = examSelect ? examSelect.value : "all";
    state.year = yearSelect ? yearSelect.value : "all";
    state.subject = subjectSelect ? subjectSelect.value : "all";
    state.type = typeSelect ? typeSelect.value : "all";
    render();
  }

  [examSelect, yearSelect, subjectSelect, typeSelect].forEach((select) => {
    if (select) select.addEventListener("change", readFilters);
  });

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      window.setTimeout(() => {
        state.exam = "all";
        state.year = "all";
        state.subject = "all";
        state.type = "all";
        render();
      }, 0);
    });
  }

  function openPaper(id) {
    const paperEl = document.getElementById(`paper-${id}`);
    if (!paperEl) return;
    const body = paperEl.querySelector(".pyq-paper__body");
    const button = paperEl.querySelector("[data-toggle-paper]");
    if (!body || !button) return;
    body.hidden = false;
    button.setAttribute("aria-expanded", "true");
    button.textContent = "Hide questions";
    paperEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  list.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-toggle-paper]");
    if (toggle) {
      const paperEl = toggle.closest(".pyq-paper");
      const body = paperEl.querySelector(".pyq-paper__body");
      const isHidden = body.hidden;
      body.hidden = !isHidden;
      toggle.setAttribute("aria-expanded", String(isHidden));
      toggle.textContent = isHidden ? "Hide questions" : "View questions";
      return;
    }

    const reveal = event.target.closest("[data-show-answers]");
    if (reveal) {
      const paperEl = reveal.closest(".pyq-paper");
      const answers = Array.from(paperEl.querySelectorAll("[data-answer]"));
      const shouldShow = answers.some((answer) => answer.hidden);
      answers.forEach((answer) => { answer.hidden = !shouldShow; });
      reveal.textContent = shouldShow ? "Hide all answers" : "Show all answers";
    }
  });

  render();

  const requested = new URLSearchParams(window.location.search).get("paper");
  if (requested && document.getElementById(`paper-${requested}`)) {
    window.setTimeout(() => openPaper(requested), 60);
  }
})();
