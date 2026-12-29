/* =========================================================
   Vidhyajan Classes — shared interactions and page rendering
   ========================================================= */

(function () {
  "use strict";

  const data = window.VC_DATA || {};
  const notes = window.VC_NOTES || [];
  const assessment = window.VC_ASSESSMENT || { quizzes: [], pyqs: [] };
  const VC = window.VC;

  if (!VC) return;

  const html = VC.escapeHtml;

  function groupBadgeClass(group) {
    if (group === "Bihar") return "badge--green";
    if (group === "Central") return "";
    return "badge--neutral";
  }

  function examCard(exam) {
    return `
      <article class="exam-card" data-exam-group="${html(exam.group)}">
        <div class="exam-card__top">
          <span class="exam-card__icon">${VC.icon(exam.icon || "landmark")}</span>
          <span class="badge ${groupBadgeClass(exam.group)}">${html(exam.group)}</span>
        </div>
        <h3><a href="${VC.url(exam.href)}">${html(exam.title)}</a></h3>
        <p>${html(exam.description)}</p>
        <div class="exam-card__foot">
          <span>${html(exam.mode)} · ${html(exam.eligibility)}</span>
          <span class="exam-card__explore">Explore ${VC.icon("arrow-right")}</span>
        </div>
      </article>`;
  }

  function subjectCard(subject) {
    const chapterCount = subject.chapters ? subject.chapters.length : 0;
    return `
      <article class="subject-card">
        <span class="icon-tile${subject.accent === "saffron" ? " icon-tile--saffron" : ""}">${VC.icon(subject.icon || "book-open")}</span>
        <h3><a href="${VC.url(subject.href || `study-materials/subject.html?subject=${subject.id}`)}">${html(subject.title)}</a></h3>
        <p>${html(subject.description)}</p>
        <div class="subject-card__meta">
          <span>${subject.href ? "Curated library" : `${chapterCount} chapter${chapterCount === 1 ? "" : "s"}`}</span>
          ${VC.icon("arrow-right")}
        </div>
      </article>`;
  }

  function initHome() {
    const examGrid = document.getElementById("examGrid");
    if (examGrid && data.exams) {
      examGrid.innerHTML = data.exams.map(examCard).join("");
      const chips = Array.from(document.querySelectorAll("[data-exam-filter]"));
      const count = document.getElementById("examCount");
      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          const group = chip.dataset.examFilter;
          chips.forEach((item) => item.setAttribute("aria-pressed", String(item === chip)));
          let visible = 0;
          examGrid.querySelectorAll("[data-exam-group]").forEach((card) => {
            const show = group === "all" || card.dataset.examGroup === group;
            card.hidden = !show;
            if (show) visible += 1;
          });
          if (count) count.textContent = `${visible} exam${visible === 1 ? "" : "s"}`;
        });
      });
    }

    const subjectGrid = document.getElementById("homeSubjectGrid");
    if (subjectGrid) {
      const requiredIds = [
        "general-studies",
        "history",
        "polity",
        "geography",
        "economy",
        "science",
        "environment",
        "mathematics",
        "reasoning",
        "english",
        "hindi",
        "computer",
        "bihar-gk"
      ];
      const cards = requiredIds
        .map((id) => notes.find((subject) => subject.id === id))
        .filter(Boolean)
        .map(subjectCard);
      cards.push(subjectCard({
        id: "current-affairs",
        title: "Current Affairs",
        description: "Curated national, Bihar, economy and science explainers with official source links.",
        icon: "newspaper",
        href: "current-affairs/index.html",
        accent: "saffron"
      }));
      subjectGrid.innerHTML = cards.join("");
    }

    const updatesList = document.getElementById("updatesList");
    if (updatesList && data.updates) {
      updatesList.innerHTML = data.updates.map((update) => `
        <a class="update-item" href="${VC.url(update.href)}">
          <span class="update-item__dot" aria-hidden="true"></span>
          <span class="update-item__body">
            <h4>${html(update.title)}</h4>
            <p>${html(update.description)}</p>
            <span class="update-item__meta">
              <span>${VC.icon("calendar")} ${html(update.date)}</span>
              <span>${VC.icon("external-link")} Source: ${html(update.source)}</span>
            </span>
          </span>
        </a>`).join("");
    }

    const featureEl = document.getElementById("affairsFeature");
    const listEl = document.getElementById("affairsList");
    if (featureEl && listEl && data.currentAffairs && data.currentAffairs.length) {
      const [feature, ...rest] = data.currentAffairs;
      featureEl.innerHTML = `
        <span class="badge badge--dark">${html(feature.category)}</span>
        <h4>${html(feature.title)}</h4>
        <p>${html(feature.summary)}</p>
        <a href="${VC.url(`current-affairs/index.html?article=${feature.id}`)}">Read the explainer ${VC.icon("arrow-up-right")}</a>`;
      listEl.innerHTML = rest.slice(0, 3).map((article) => {
        const parts = article.published.split(" ");
        return `
          <a class="affairs-item" href="${VC.url(`current-affairs/index.html?article=${article.id}`)}">
            <span class="affairs-item__date"><strong>${html(parts[0] || "")}</strong>${html(parts[1] || "")}</span>
            <span class="affairs-item__body">
              <h4>${html(article.title)}</h4>
              <p>${html(article.category)} · ${html(article.published)}</p>
            </span>
          </a>`;
      }).join("");
    }

    const quizChoices = document.getElementById("quizChoices");
    if (quizChoices && assessment.quizzes) {
      const ids = ["daily", "general-studies", "bpsc", "bihar-police"];
      quizChoices.innerHTML = ids
        .map((id) => assessment.quizzes.find((quiz) => quiz.id === id))
        .filter(Boolean)
        .map((quiz) => `
          <a class="quiz-choice" href="${VC.url(`quizzes/quiz.html?quiz=${quiz.id}`)}">
            <span class="quiz-choice__icon">${VC.icon(quiz.icon)}</span>
            <span class="quiz-choice__body">
              <strong>${html(quiz.title)}</strong>
              <span>${quiz.questions.length} sample questions · ${quiz.level}</span>
            </span>
            ${VC.icon("arrow-right")}
          </a>`).join("");
    }

    const pyqPreview = document.getElementById("pyqPreview");
    const pyqPapers = window.VC_PYQ_BANK && typeof window.VC_PYQ_BANK.all === "function"
      ? window.VC_PYQ_BANK.all()
      : assessment.pyqs;
    if (pyqPreview && pyqPapers) {
      pyqPreview.innerHTML = pyqPapers.slice(0, 4).map((paper) => `
        <a class="pyq-preview__row" href="${VC.url(`pyq/index.html?paper=${paper.id}`)}">
          <span class="pyq-preview__year">${paper.year}</span>
          <span>
            <strong>${html(paper.examLabel)}</strong>
            <span>${html(paper.subject)} · ${html(paper.paper)} · ${paper.kind === "previous-year" ? "Previous-year question · Hindi + English" : "Sample practice"}</span>
          </span>
          ${VC.icon("arrow-right")}
        </a>`).join("");
    }

    const heroForm = document.getElementById("heroSearchForm");
    if (heroForm) {
      heroForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const heroInput = document.getElementById("heroSearchInput");
        VC.openSearch(heroInput ? heroInput.value : "");
      });
    }

    document.querySelectorAll("[data-popular-search]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        VC.openSearch(link.dataset.popularSearch || link.textContent.trim());
      });
    });
  }

  function currentAffairsCard(subject) {
    return `
      <article class="material-card" data-material-title="${html(subject.title)}" data-material-search="${html(`${subject.title} ${subject.description}`.toLowerCase())}">
        <div class="material-card__head">
          <span class="icon-tile${subject.accent === "saffron" ? " icon-tile--saffron" : ""}">${VC.icon(subject.icon || "book-open")}</span>
          <span class="badge badge--neutral">${subject.href ? "Curated archive" : `${subject.chapters.length} chapter${subject.chapters.length === 1 ? "" : "s"}`}</span>
        </div>
        <h3><a href="${VC.url(subject.href || `study-materials/subject.html?subject=${subject.id}`)}">${html(subject.title)}</a></h3>
        <p>${html(subject.description)}</p>
        <div class="material-card__chapters">
          ${subject.href
            ? "<span>National</span><span>Bihar</span><span>Economy</span>"
            : subject.chapters.slice(0, 3).map((chapter) => `<span>${html(chapter.title)}</span>`).join("")}
        </div>
        <div class="material-card__foot">
          <span${subject.hindi ? ' lang="hi"' : ""}>${subject.hindi ? html(subject.hindi) : "Official-source aligned"}</span>
          <a href="${VC.url(subject.href || `study-materials/subject.html?subject=${subject.id}`)}">Open ${VC.icon("arrow-right")}</a>
        </div>
      </article>`;
  }

  function initMaterialsIndex() {
    const grid = document.getElementById("materialsGrid");
    if (!grid) return;
    const allSubjects = notes.slice();
    allSubjects.push({
      id: "current-affairs",
      title: "Current Affairs",
      description: "A curated current-affairs library with category filters, exam relevance and official source links.",
      icon: "newspaper",
      href: "current-affairs/index.html",
      accent: "saffron"
    });
    grid.innerHTML = allSubjects.map(currentAffairsCard).join("");

    const search = document.getElementById("materialSearch");
    const count = document.getElementById("materialCount");
    const empty = document.getElementById("materialEmpty");
    const cards = Array.from(grid.querySelectorAll(".material-card"));

    const updateCount = () => {
      const visible = cards.filter((card) => !card.hidden).length;
      if (count) count.textContent = `${visible} resource${visible === 1 ? "" : "s"}`;
      if (empty) empty.hidden = visible !== 0;
    };

    if (search) {
      search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        cards.forEach((card) => {
          card.hidden = Boolean(query) && !card.dataset.materialSearch.includes(query);
        });
        updateCount();
      });
    }
    updateCount();
  }

  function initExamCatalog() {
    const grid = document.getElementById("examCatalogGrid");
    if (!grid || !data.exams) return;
    grid.innerHTML = data.exams.map(examCard).join("");
    const filterBar = document.getElementById("examCatalogFilters");
    const count = document.getElementById("examCatalogCount");
    const empty = document.getElementById("examCatalogEmpty");
    if (filterBar) {
      filterBar.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-exam-filter]");
        if (!chip) return;
        const group = chip.dataset.examFilter;
        filterBar.querySelectorAll("[data-exam-filter]").forEach((item) =>
          item.setAttribute("aria-pressed", String(item === chip))
        );
        let visible = 0;
        grid.querySelectorAll("[data-exam-group]").forEach((card) => {
          const show = group === "all" || card.dataset.examGroup === group;
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (count) count.textContent = `${visible} exam${visible === 1 ? "" : "s"}`;
        if (empty) empty.hidden = visible > 0;
      });
    }
  }

  function initReveal() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  }

  function initSectionNav() {
    const nav = document.querySelector(".section-nav");
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${entry.target.id}`
        ));
      });
    }, { rootMargin: "-20% 0px -68% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  function initCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  initHome();
  initMaterialsIndex();
  initExamCatalog();
  initReveal();
  initSectionNav();
  initCurrentYear();
})();
