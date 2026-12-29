/* =========================================================
   Vidhyajan Classes — accessible global search
   ========================================================= */

(function () {
  "use strict";

  const data = window.VC_DATA || {};
  const notes = window.VC_NOTES || [];
  const assessment = window.VC_ASSESSMENT || { quizzes: [], pyqs: [] };
  const pyqBank = window.VC_PYQ_BANK;
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("globalSearchInput");
  const resultsEl = document.getElementById("searchResults");
  const clearBtn = document.getElementById("searchClear");
  const filters = Array.from(document.querySelectorAll("[data-search-type]"));

  if (!overlay || !input || !resultsEl) return;

  const typeLabels = {
    exam: "Examination",
    note: "Study note",
    affairs: "Current affairs",
    pyq: "PYQ set",
    quiz: "Practice test",
    page: "Page"
  };

  const typeIcons = {
    exam: "landmark",
    note: "book-open",
    affairs: "newspaper",
    pyq: "file-text",
    quiz: "target",
    page: "layers"
  };

  let activeType = "all";
  let index = [];

  function currentLang() {
    return window.VC && window.VC.lang ? window.VC.lang() : "en";
  }

  function translate(value, lang) {
    const target = lang || currentLang();
    if (target === "en") return value;
    return window.VC && window.VC.translateText ? window.VC.translateText(value, target) : value;
  }

  function t(value, vars) {
    return window.VC && window.VC.t ? window.VC.t(value, vars) : value;
  }

  function buildIndex() {
    const items = [];

    (data.exams || []).forEach((exam) => {
      items.push({
        type: "exam",
        title: exam.title,
        description: `${exam.group} • ${exam.description}`,
        href: exam.href,
        tags: [exam.group, exam.mode, exam.eligibility, exam.shortTitle].join(" ")
      });
    });

    notes.forEach((subject) => {
      items.push({
        type: "note",
        title: subject.title,
        description: `${subject.chapters.length} chapter${subject.chapters.length === 1 ? "" : "s"} · ${subject.description}`,
        href: `study-materials/subject.html?subject=${subject.id}`,
        tags: `${subject.title} ${subject.hindi || ""} study materials notes`
      });
      subject.chapters.forEach((chapter) => {
        items.push({
          type: "note",
          title: chapter.title,
          description: `${subject.title} · ${chapter.summary}`,
          href: `study-materials/subject.html?subject=${subject.id}&chapter=${chapter.id}`,
          tags: `${subject.title} ${subject.hindi || ""} ${chapter.level} ${chapter.titleHi || ""} notes`
        });
      });
    });

    const ncertLibrary = (window.VC_NCERT && window.VC_NCERT.library && window.VC_NCERT.library.classes) || {};

    (window.VC_NCERT && window.VC_NCERT.classes || []).forEach((entry) => {
      const libraryClass = ncertLibrary[String(entry.id)];
      const subjects = libraryClass ? libraryClass.subjects : entry.subjects;
      const pdfCount = libraryClass
        ? subjects.reduce((total, subject) => total + subject.chapters.length, 0)
        : 0;
      items.push({
        type: "note",
        title: `NCERT Class ${entry.id}${libraryClass ? " digital library" : ""}`,
        description: `${entry.stage} · ${subjects.length} subjects${libraryClass ? ` · ${pdfCount} PDFs` : ""} · ${(libraryClass ? subjects : subjects.slice(0, 3)).map((subject) => subject.name).join(", ")}`,
        href: `ncert/class.html?class=${entry.id}`,
        tags: `ncert class ${entry.id} ${entry.stage} ${subjects.map((subject) => `${subject.name} ${subject.book || (subject.folder ? "pdf chapters" : "")}`).join(" ")}${libraryClass ? " read online download pdf" : ""}`
      });
      if (libraryClass) {
        libraryClass.subjects.forEach((subject) => {
          if (subject.href && !(subject.chapters && subject.chapters.length)) {
            items.push({
              type: "note",
              title: `NCERT Class ${entry.id} ${subject.name}`,
              description: "Official NCERT textbook · opens on the official NCERT portal",
              href: subject.href,
              external: true,
              tags: `ncert class ${entry.id} ${subject.name} ncert link official textbook`
            });
            return;
          }
          items.push({
            type: "note",
            title: `NCERT Class ${entry.id} ${subject.name} chapters`,
            description: `${subject.chapters.length} PDFs · read online or download the original file`,
            href: `ncert/chapters.html?class=${entry.id}&subject=${subject.id}`,
            tags: `ncert class ${entry.id} ${subject.name} chapters pdf read online download prelims`
          });
        });
      }
    });

    (data.currentAffairs || []).forEach((article) => {
      items.push({
        type: "affairs",
        title: article.title,
        description: `${article.category} • ${article.summary}`,
        href: `current-affairs/index.html?article=${article.id}`,
        tags: `${article.category} ${article.syllabus} current affairs`
      });
    });

    (assessment.quizzes || []).forEach((quiz) => {
      items.push({
        type: "quiz",
        title: quiz.title,
        description: `${quiz.questions.length} sample questions · ${quiz.subtitle}`,
        href: `quizzes/quiz.html?quiz=${quiz.id}`,
        tags: `${quiz.category} ${quiz.level} quiz practice test`
      });
    });

    const pyqs = pyqBank && typeof pyqBank.all === "function" ? pyqBank.all() : (assessment.pyqs || []);
    pyqs.forEach((paper) => {
      const isPreviousYear = paper.kind === "previous-year";
      items.push({
        type: "pyq",
        title: paper.title,
        description: isPreviousYear
          ? `Practice test: ${paper.examLabel} · ${paper.subject} · Previous-year question · Hindi + English`
          : `Practice test: ${paper.examLabel} ${paper.year} · ${paper.subject} · ${paper.type === "MCQ" ? "Sample questions" : "Descriptive practice"}`,
        href: `pyq/index.html?paper=${paper.id}`,
        tags: `${paper.exam} ${paper.year} ${paper.subject} ${paper.paper} ${paper.keywords || ""} previous year questions`
      });
    });

    [
      ["Student dashboard", "Track bookmarks, quiz scores and local study progress.", "dashboard/index.html", "dashboard progress bookmarks"],
      ["About Vidhyajan Classes", "Our mission, educational approach and content standards.", "about.html", "about mission vision standards"],
      ["Contact and corrections", "Send a content correction or platform message.", "contact.html", "contact corrections help"],
      ["Bihar government exam portal", "BPSC, Bihar Police, BSSC, teaching and other exams.", "bihar-exams/index.html", "bihar bpsc police bssc teaching"],
      ["Study materials library", "All subjects and chapter-wise notes.", "study-materials/index.html", "notes subjects study materials"],
      ["NCERT books by class", "Class 1 to 8 and Class 10 to 12 subject and book map, with Class 1 to Class 5 digital PDF libraries.", "ncert/index.html", "ncert class 1 2 3 4 5 6 7 8 10 11 12 books school pdf read online download"],
      ["Current affairs library", "Curated explainers for BPSC, Bihar and other competitive exams.", "current-affairs/index.html", "current affairs daily news"],
      ["Previous year questions", "Choose an exam, pick years and subjects, attempt a practice test and review answers with explanations.", "pyq/index.html", "pyq previous year papers bpsc 64th 2018 ancient history hindi english"],
      ["Practice tests", "Daily, subject and exam-wise quizzes.", "quizzes/index.html", "quiz mock test practice"],
      ["Privacy policy", "How local demo data is stored.", "privacy.html", "privacy data localstorage"],
      ["Terms and conditions", "Platform use and educational limitations.", "terms.html", "terms conditions"],
      ["Disclaimer", "Official verification and accuracy notice.", "disclaimer.html", "disclaimer official verification"]
    ].forEach(([title, description, href, tags]) => {
      items.push({ type: "page", title, description, href, tags });
    });

    return items.map((item) => {
      const titleHi = translate(item.title, "hi");
      const descriptionHi = translate(item.description, "hi");
      const tagsHi = translate(item.tags, "hi");
      return {
        ...item,
        titleHi,
        descriptionHi,
        haystack: `${item.title} ${item.description} ${item.tags} ${titleHi} ${descriptionHi} ${tagsHi}`.toLowerCase()
      };
    });
  }

  function escapeRegex(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, query) {
    const raw = String(text || "");
    const terms = query
      .trim()
      .split(/\s+/)
      .filter((term) => term.length > 1)
      .map(escapeRegex);
    if (!terms.length) return window.VC.escapeHtml(raw);
    const regex = new RegExp(`(${terms.join("|")})`, "gi");
    return raw
      .split(regex)
      .map((part, indexPart) =>
        indexPart % 2 === 1
          ? `<mark>${window.VC.escapeHtml(part)}</mark>`
          : window.VC.escapeHtml(part)
      )
      .join("");
  }

  function scoreEntry(entry, query) {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return 0;
    if (!terms.every((term) => entry.haystack.includes(term))) return 0;
    let score = 0;
    const title = entry.title.toLowerCase();
    terms.forEach((term) => {
      if (title === term) score += 80;
      else if (title.startsWith(term)) score += 50;
      else if (title.includes(term)) score += 34;
      if (entry.tags.toLowerCase().includes(term)) score += 10;
      if (entry.description.toLowerCase().includes(term)) score += 6;
    });
    const order = { exam: 6, note: 5, affairs: 4, pyq: 3, quiz: 2, page: 1 };
    return score + (order[entry.type] || 0);
  }

  function localizeEntry(entry) {
    const isHindi = currentLang() === "hi";
    return {
      ...entry,
      title: isHindi ? entry.titleHi : entry.title,
      description: isHindi ? entry.descriptionHi : entry.description
    };
  }

  function renderEmpty(query) {
    const heading = t('No results for "{query}"', { query });
    resultsEl.innerHTML = `
      <div class="search-empty">
        ${window.VC.icon("search")}
        <h3>${window.VC.escapeHtml(heading)}</h3>
        <p>${window.VC.escapeHtml(t("Try a shorter phrase, check the spelling, or browse the study materials library."))}</p>
        <p><a class="link-arrow" href="${window.VC.url("study-materials/index.html")}">${window.VC.escapeHtml(t("Browse study materials"))} ${window.VC.icon("arrow-right")}</a></p>
      </div>`;
    clearBtn.hidden = false;
  }

  function renderSuggestions() {
    const shortcuts = [
      ["Daily mixed quiz", "5 minutes", "quizzes/quiz.html?quiz=daily", "target"],
      ["Indian Polity notes", "Constitution and rights", "study-materials/subject.html?subject=polity", "scale"],
      ["BPSC preparation", "Bihar PSC portal", "bihar-exams/bpsc.html", "scale"],
      ["Current affairs", "Curated exam explainers", "current-affairs/index.html", "newspaper"],
      ["PYQ library", "Choose exam, years and subjects", "pyq/index.html", "file-text"]
    ];
    resultsEl.innerHTML = `
      <div class="search-results__meta"><span>${window.VC.escapeHtml(t("Quick links"))} ${window.VC.escapeHtml(t("to start with"))}</span></div>
      ${shortcuts.map(([title, description, href, iconName]) => `
        <a class="search-result" href="${window.VC.url(href)}">
          <span class="search-result__icon">${window.VC.icon(iconName)}</span>
          <span class="search-result__body">
            <span class="search-result__top">
              <span class="search-result__title">${window.VC.escapeHtml(translate(title))}</span>
              <span class="search-result__type">${window.VC.escapeHtml(t("Shortcut"))}</span>
            </span>
            <span class="search-result__desc">${window.VC.escapeHtml(translate(description))}</span>
          </span>
        </a>`).join("")}`;
    clearBtn.hidden = true;
  }

  function localizeFilters() {
    filters.forEach((filter) => {
      const key = filter.dataset.searchType;
      if (key === "all") filter.textContent = t("All");
      else if (key === "exam") filter.textContent = t("Exams");
      else if (key === "note") filter.textContent = t("Notes");
      else if (key === "affairs") filter.textContent = t("Current affairs");
      else if (key === "pyq") filter.textContent = t("PYQs");
      else if (key === "quiz") filter.textContent = t("Quizzes");
    });
  }

  function render(query) {
    const trimmed = query.trim();
    if (!trimmed) {
      renderSuggestions();
      return;
    }

    const filtered = index
      .filter((entry) => activeType === "all" || entry.type === activeType)
      .map((entry) => ({ entry, score: scoreEntry(entry, trimmed) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14)
      .map((item) => localizeEntry(item.entry));

    clearBtn.hidden = false;

    if (!filtered.length) {
      renderEmpty(trimmed);
      return;
    }

    const resultMeta = t("{count} result for “{query}”", { count: filtered.length, query: trimmed });
    const resultMetaLabel = currentLang() === "hi" && filtered.length !== 1
      ? t("{count} results for “{query}”", { count: filtered.length, query: trimmed })
      : resultMeta;

    resultsEl.innerHTML = `
      <div class="search-results__meta">
        <span>${window.VC.escapeHtml(resultMetaLabel)}</span>
        <span>${window.VC.escapeHtml(activeType === "all" ? t("All content") : t(typeLabels[activeType]))}</span>
      </div>
      ${filtered.map((entry) => `
        <a class="search-result" href="${window.VC.url(entry.href)}"${entry.external ? ' target="_blank" rel="noopener"' : ""}>
          <span class="search-result__icon">${window.VC.icon(typeIcons[entry.type] || "layers")}</span>
          <span class="search-result__body">
            <span class="search-result__top">
              <span class="search-result__title">${highlight(entry.title, trimmed)}</span>
              <span class="search-result__type">${window.VC.escapeHtml(t(typeLabels[entry.type] || "Content"))}</span>
            </span>
            <span class="search-result__desc">${highlight(entry.description, trimmed)}</span>
          </span>
        </a>`).join("")}`;
  }

  function openSearch(initialQuery) {
    window.VC.closeMobileNav();
    overlay.hidden = false;
    document.body.classList.add("modal-open");
    if (typeof initialQuery === "string" && initialQuery.trim()) {
      input.value = initialQuery.trim();
      render(input.value);
    } else {
      input.value = "";
      render("");
    }
    window.setTimeout(() => input.focus(), 20);
  }

  function closeSearch() {
    overlay.hidden = true;
    document.body.classList.remove("modal-open");
    const trigger = document.querySelector("[data-open-search]");
    if (trigger) trigger.focus();
  }

  index = buildIndex();
  localizeFilters();
  window.VC.searchIndex = index;

  document.addEventListener("vc:languagechange", () => {
    index = buildIndex();
    localizeFilters();
    window.VC.searchIndex = index;
    if (!overlay.hidden) render(input.value);
    else renderSuggestions();
  });

  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-search]");
    if (openTrigger) {
      event.preventDefault();
      openSearch();
      return;
    }
    if (event.target.closest("[data-close-search]")) {
      event.preventDefault();
      closeSearch();
      return;
    }
    if (event.target.closest(".search-result")) {
      closeSearch();
    }
  });

  input.addEventListener("input", () => render(input.value));

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const first = resultsEl.querySelector(".search-result");
      if (first) {
        event.preventDefault();
        window.location.href = first.getAttribute("href");
      }
    }
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    input.focus();
    render("");
  });

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeType = filter.dataset.searchType;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
      render(input.value);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) {
      closeSearch();
      return;
    }
    const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
    const isTyping = ["input", "textarea", "select"].includes(tag) || document.activeElement.isContentEditable;
    if (event.key === "/" && !isTyping && overlay.hidden) {
      event.preventDefault();
      openSearch();
    }
  });

  window.VC.openSearch = openSearch;
  window.VC.closeSearch = closeSearch;
})();
