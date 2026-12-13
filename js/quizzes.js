/* =========================================================
   Vidhyajan Classes — practice test catalogue
   ========================================================= */

(function () {
  "use strict";

  const grid = document.getElementById("quizGrid");
  if (!grid) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const assessment = window.VC_ASSESSMENT || { quizzes: [] };
  const quizzes = Array.isArray(assessment.quizzes) ? assessment.quizzes.slice() : [];
  const filterBar = document.getElementById("quizFilters");
  const countEl = document.getElementById("quizCount");
  const empty = document.getElementById("quizEmpty");

  let active = "All";
  const categories = ["All"].concat(Array.from(new Set(quizzes.map((quiz) => quiz.category))));

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = categories.map((category) =>
      `<button class="chip${category === active ? " is-active" : ""}" type="button" data-quiz-category="${html(category)}" aria-pressed="${category === active}">${category === "All" ? "All tests" : html(category)}</button>`
    ).join("");
  }

  function card(quiz) {
    return `
      <article class="quiz-card">
        <div class="quiz-card__head">
          <span class="icon-tile${quiz.category === "Daily" ? " icon-tile--saffron" : ""}">${VC.icon(quiz.icon || "target")}</span>
          <span class="badge badge--sample">Sample test</span>
        </div>
        <h3><a href="${VC.url(`quizzes/quiz.html?quiz=${quiz.id}`)}">${html(quiz.title)}</a></h3>
        <p>${html(quiz.subtitle)}</p>
        <div class="quiz-card__meta">
          <span>${VC.icon("target")} ${quiz.questions.length} questions</span>
          <span>${VC.icon("clock")} ${Math.round(quiz.duration / 60)} min</span>
          <span>${VC.icon("layers")} ${html(quiz.level)}</span>
        </div>
        <div class="quiz-card__foot">
          <span class="badge badge--neutral">${html(quiz.category)}</span>
          <a class="link-arrow" href="${VC.url(`quizzes/quiz.html?quiz=${quiz.id}`)}">Start test ${VC.icon("arrow-right")}</a>
        </div>
      </article>`;
  }

  function render() {
    const list = active === "All" ? quizzes : quizzes.filter((quiz) => quiz.category === active);
    grid.innerHTML = list.map(card).join("");
    if (countEl) countEl.textContent = `${list.length} test${list.length === 1 ? "" : "s"}`;
    if (empty) empty.hidden = list.length > 0;
  }

  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-quiz-category]");
      if (!chip) return;
      active = chip.dataset.quizCategory;
      filterBar.querySelectorAll("[data-quiz-category]").forEach((button) => {
        const isActive = button === chip;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      render();
    });
  }

  renderFilters();
  render();
})();
