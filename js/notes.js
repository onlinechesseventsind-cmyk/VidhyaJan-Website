/* =========================================================
   Vidhyajan Classes — notes reader
   ========================================================= */

(function () {
  "use strict";

  const app = document.getElementById("notesApp");
  if (!app) return;

  const notes = window.VC_NOTES || [];
  const VC = window.VC;
  const html = VC.escapeHtml;

  const params = new URLSearchParams(window.location.search);
  let subject = notes.find((item) => item.id === params.get("subject")) || notes[0];
  if (!subject) {
    app.innerHTML = `<div class="container section"><div class="empty-state"><h2>Study materials are unavailable</h2><p>Please return to the study materials library.</p></div></div>`;
    return;
  }

  let chapter = subject.chapters.find((item) => item.id === params.get("chapter")) || subject.chapters[0];
  let currentLang = "en";
  let readerSettings = VC.getStorage("vcReaderSettings", { sizeStep: 0, theme: "light" });
  if (!readerSettings || typeof readerSettings !== "object") {
    readerSettings = { sizeStep: 0, theme: "light" };
  }
  readerSettings.sizeStep = Math.max(-2, Math.min(3, Number(readerSettings.sizeStep) || 0));
  readerSettings.theme = readerSettings.theme === "dark" ? "dark" : "light";
  if (VC.getTheme && VC.getTheme() === "dark") readerSettings.theme = "dark";
  readerSettings.lang = readerSettings.lang === "hi" ? "hi" : "en";

  const quizMap = {
    "general-studies": "daily",
    history: "bpsc",
    polity: "upsc-prelims",
    geography: "upsc-prelims",
    economy: "upsc-prelims",
    science: "gk",
    environment: "upsc-prelims",
    mathematics: "maths",
    reasoning: "reasoning",
    english: "english",
    hindi: "daily",
    computer: "gk",
    "bihar-gk": "bpsc",
    society: "upsc-prelims",
    ethics: "upsc-prelims",
    security: "upsc-prelims"
  };

  const subjectIndex = notes.findIndex((item) => item.id === subject.id);
  const chapterIndex = subject.chapters.findIndex((item) => item.id === chapter.id);
  const prevChapter = chapterIndex > 0 ? subject.chapters[chapterIndex - 1] : null;
  const nextChapter = chapterIndex < subject.chapters.length - 1 ? subject.chapters[chapterIndex + 1] : null;

  function chapterUrl(chapterId) {
    return VC.url(`study-materials/subject.html?subject=${subject.id}&chapter=${chapterId}`);
  }

  function hasTranslation() {
    return Boolean(chapter.hi && chapter.hi.sections && chapter.hi.sections.length);
  }

  if (readerSettings.lang === "hi" && hasTranslation()) currentLang = "hi";

  function localized() {
    if (currentLang === "hi" && hasTranslation()) return chapter.hi;
    return {
      title: chapter.title,
      summary: chapter.summary,
      sections: chapter.sections,
      points: chapter.points || []
    };
  }

  function completedIds() {
    const value = VC.getStorage("vcCompletedNotes", []);
    return Array.isArray(value) ? value : [];
  }

  function isCompleted() {
    return completedIds().includes(`${subject.id}:${chapter.id}`);
  }

  function bookmarks() {
    const value = VC.getStorage("vcBookmarks", []);
    return Array.isArray(value) ? value : [];
  }

  function isBookmarked() {
    return bookmarks().some((item) => item.id === `${subject.id}:${chapter.id}`);
  }

  function saveLastLesson() {
    VC.setStorage("vcLastLesson", {
      subject: subject.title,
      subjectId: subject.id,
      chapter: chapter.title,
      chapterId: chapter.id,
      href: `study-materials/subject.html?subject=${subject.id}&chapter=${chapter.id}`,
      viewedAt: new Date().toISOString()
    });
  }

  function saveStudyDay() {
    const today = new Date().toISOString().slice(0, 10);
    const days = VC.getStorage("vcStudyDays", []);
    const list = Array.isArray(days) ? days : [];
    if (!list.includes(today)) {
      list.push(today);
      VC.setStorage("vcStudyDays", list.slice(-60));
    }
  }

  function chapterNavHtml() {
    return subject.chapters.map((item) => {
      const done = completedIds().includes(`${subject.id}:${item.id}`);
      return `
        <li>
          <a class="${item.id === chapter.id ? "is-active" : ""}" href="${chapterUrl(item.id)}" ${item.id === chapter.id ? 'aria-current="page"' : ""}>
            <span class="chapter-dot" aria-hidden="true"></span>
            <span>${html(item.title)}</span>
            ${done ? `<span class="chapter-status" title="Marked complete">✓</span>` : ""}
          </a>
        </li>`;
    }).join("");
  }

  function subjectOptionsHtml() {
    return notes.map((item) =>
      `<option value="${html(item.id)}" ${item.id === subject.id ? "selected" : ""}>${html(item.title)}</option>`
    ).join("");
  }

  function controlsHtml() {
    const hindiDisabled = !hasTranslation();
    return `
      <div class="lang-switch" role="group" aria-label="Reading language">
        <button type="button" data-reader-lang="en" class="${currentLang === "en" ? "is-active" : ""}" aria-pressed="${currentLang === "en"}">English</button>
        <button type="button" data-reader-lang="hi" class="${currentLang === "hi" ? "is-active" : ""}" aria-pressed="${currentLang === "hi"}" ${hindiDisabled ? `disabled title="Hindi translation is not available for this chapter yet"` : ""}>हिंदी</button>
      </div>
      <div class="control-group" role="group" aria-label="Text size">
        <button class="control-btn" type="button" data-font-action="decrease" aria-label="Decrease text size">A−</button>
        <button class="control-btn" type="button" data-font-action="reset" aria-label="Reset text size">A</button>
        <button class="control-btn" type="button" data-font-action="increase" aria-label="Increase text size">A+</button>
      </div>
      <div class="control-group" role="group" aria-label="Reading theme">
        <button class="control-btn ${readerSettings.theme === "light" ? "is-active" : ""}" type="button" data-reader-theme="light" aria-label="Light reading mode" aria-pressed="${readerSettings.theme === "light"}">${VC.icon("sun")}</button>
        <button class="control-btn ${readerSettings.theme === "dark" ? "is-active" : ""}" type="button" data-reader-theme="dark" aria-label="Dark reading mode" aria-pressed="${readerSettings.theme === "dark"}">${VC.icon("moon")}</button>
      </div>
      <button class="btn btn--outline btn--sm" type="button" id="bookmarkButton" aria-pressed="${isBookmarked()}">
        ${VC.icon("bookmark")} <span>${isBookmarked() ? "Bookmarked" : "Bookmark"}</span>
      </button>
      <button class="btn btn--outline btn--sm" type="button" id="printButton">${VC.icon("printer")} Print</button>`;
  }

  function heroHtml() {
    const localizedChapter = localized();
    return `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${VC.url("index.html")}">Home</a>
          ${VC.icon("chevron-right")}
          <a href="${VC.url("study-materials/index.html")}">Study materials</a>
          ${VC.icon("chevron-right")}
          <a href="${VC.url(`study-materials/subject.html?subject=${subject.id}`)}">${html(subject.title)}</a>
          ${VC.icon("chevron-right")}
          <span aria-current="page">${html(localizedChapter.title)}</span>
        </nav>
        <div class="notes-hero__top">
          <div>
            <span class="badge badge--saffron">${html(subject.title)} · ${html(chapter.level)}</span>
            <h1 id="chapterHeading">${html(localizedChapter.title)}</h1>
            <div class="notes-hero__meta">
              <span>${VC.icon("clock")} ${html(chapter.time)} read</span>
              <span>${VC.icon("layers")} Chapter ${chapterIndex + 1} of ${subject.chapters.length}</span>
              <span>${VC.icon("file-text")} Original study note</span>
              ${hasTranslation() ? `<span>${VC.icon("languages")} Bilingual note</span>` : ""}
            </div>
          </div>
          <div class="reader-controls" id="readerControls">${controlsHtml()}</div>
        </div>
        <div class="mobile-reader-toggles">
          <button class="btn btn--outline btn--sm" type="button" data-open-drawer="chapters">${VC.icon("list")} Chapters</button>
          <button class="btn btn--outline btn--sm" type="button" data-open-drawer="toc">${VC.icon("layers")} On this page</button>
        </div>
      </div>`;
  }

  function articleHtml() {
    const localizedChapter = localized();
    const lang = currentLang === "hi" && hasTranslation() ? "hi" : "en";
    const pointsTitle = lang === "hi" ? "मुख्य पुनरावृत्ति बिंदु" : "Key revision points";
    const source = chapter.source;
    const points = localizedChapter.points || [];

    const sections = localizedChapter.sections.map((section, index) => `
      <h2 id="section-${index}">${html(section.heading)}</h2>
      ${section.html}
    `).join("");

    return `
      <article class="reader" id="readerContent" data-reader-theme="${readerSettings.theme}" lang="${lang}" style="--reader-size:${1 + readerSettings.sizeStep * 0.05}rem">
        <p class="lead">${html(localizedChapter.summary)}</p>
        ${sections}
        ${points.length ? `
          <div class="key-points">
            <h3>${pointsTitle}</h3>
            <ul>${points.map((point) => `<li>${html(point)}</li>`).join("")}</ul>
          </div>` : ""}
        <div class="source-note">
          <strong>${lang === "hi" ? "स्रोत और सत्यापन:" : "Source and verification:"}</strong>
          ${source && source.url && source.url !== "#"
            ? ` <a href="${html(source.url)}" target="_blank" rel="noopener">${html(source.label)} ${VC.icon("external-link")}</a>.`
            : " Original educational summary prepared for Vidhyajan Classes."}
          ${lang === "hi"
            ? " परीक्षा-संबंधी तिथियों, पात्रता और पाठ्यक्रम के लिए वर्तमान आधिकारिक अधिसूचना देखें।"
            : " Always verify exam dates, eligibility and the current syllabus against the relevant official notification."}
          <br><span>PDF download is not available for this chapter.</span>
        </div>
      </article>`;
  }

  function toolbarHtml() {
    const done = isCompleted();
    return `
      <div class="reader-toolbar-bottom ${readerSettings.theme === "dark" ? "is-dark" : ""}" id="readerToolbar">
        <div class="reader-toolbar-bottom__status">
          <button class="btn ${done ? "btn--blue" : "btn--outline"} btn--sm" type="button" id="completeButton" aria-pressed="${done}">
            ${VC.icon("check")} ${done ? "Completed" : "Mark complete"}
          </button>
          <span id="completeStatus">${done ? "Saved to your local study progress." : "Progress is stored on this device only."}</span>
        </div>
        <div class="reader-toolbar-bottom__nav">
          ${prevChapter
            ? `<a class="btn btn--outline btn--sm" href="${chapterUrl(prevChapter.id)}">${VC.icon("chevron-left")} Previous</a>`
            : `<button class="btn btn--outline btn--sm" type="button" disabled>${VC.icon("chevron-left")} Previous</button>`}
          ${nextChapter
            ? `<a class="btn btn--blue btn--sm" href="${chapterUrl(nextChapter.id)}">Next chapter ${VC.icon("chevron-right")}</a>`
            : `<a class="btn btn--blue btn--sm" href="${VC.url(`study-materials/subject.html?subject=${subject.id}`)}">Back to subject ${VC.icon("arrow-right")}</a>`}
        </div>
      </div>`;
  }

  function tocHtml() {
    const localizedChapter = localized();
    return `
      <div class="notes-toc" id="notesToc">
        <div class="notes-sidebar__head">
          <h2>On this page</h2>
          <button class="control-btn" type="button" data-close-drawer aria-label="Close contents">${VC.icon("close")}</button>
        </div>
        <ul class="toc-list">
          ${localizedChapter.sections.map((section, index) =>
            `<li><a href="#section-${index}">${html(section.heading)}</a></li>`
          ).join("")}
        </ul>
        <div class="toc-important">
          <h3>${currentLang === "hi" ? "महत्वपूर्ण बिंदु" : "Important topics"}</h3>
          <ul>${(localizedChapter.points || []).slice(0, 4).map((point) => `<li>${html(point)}</li>`).join("")}</ul>
        </div>
        <div class="related-resources">
          <h2>Keep practising</h2>
          <a href="${VC.url(`quizzes/quiz.html?quiz=${quizMap[subject.id] || "daily"}`)}">${VC.icon("target")} Attempt a related practice test</a>
          <a href="${VC.url("pyq/index.html")}">${VC.icon("file-text")} Browse previous year questions</a>
          <a href="${VC.url("current-affairs/index.html")}">${VC.icon("newspaper")} Read current-affairs explainers</a>
          <a href="${VC.url("upsc/subjects.html")}">${VC.icon("landmark")} UPSC subject-wise notes</a>
        </div>
      </div>`;
  }

  function layoutHtml() {
    return `
      ${heroHtml()}
      <div class="container">
        <div class="notes-layout">
          <aside class="notes-sidebar" id="notesSidebar" aria-label="Chapter navigation">
            <div class="notes-sidebar__head">
              <h2>${html(subject.title)}</h2>
              <button class="control-btn" type="button" data-close-drawer aria-label="Close chapter navigation">${VC.icon("close")}</button>
            </div>
            <ul class="notes-chapter-nav">${chapterNavHtml()}</ul>
            <div class="notes-sidebar__subjects">
              <label class="field-label" for="subjectSwitcher">Switch subject</label>
              <select id="subjectSwitcher">${subjectOptionsHtml()}</select>
            </div>
          </aside>
          <div class="reader-shell">
            ${articleHtml()}
            ${toolbarHtml()}
          </div>
          ${tocHtml()}
        </div>
      </div>`;
  }

  function renderPage() {
    document.title = `${chapter.title} | ${subject.title} | Vidhyajan Classes`;
    app.innerHTML = layoutHtml();
    saveLastLesson();
    saveStudyDay();
    setupReader();
    updateReadingProgress();
  }

  function rerenderLocalized() {
    const heading = document.getElementById("chapterHeading");
    if (heading) heading.textContent = localized().title;
    const readerShell = document.querySelector(".reader-shell");
    if (readerShell) {
      readerShell.innerHTML = `${articleHtml()}${toolbarHtml()}`;
    }
    const tocContainer = document.querySelector(".notes-toc");
    if (tocContainer) tocContainer.outerHTML = tocHtml();
    const controls = document.getElementById("readerControls");
    if (controls) controls.innerHTML = controlsHtml();
    setupReader();
    bindDrawerLinks();
    updateReadingProgress();
  }

  function setupReader() {
    const reader = document.getElementById("readerContent");
    const printButton = document.getElementById("printButton");
    if (printButton) {
      printButton.addEventListener("click", () => window.print());
    }
    if (reader) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduceMotion) {
        reader.style.scrollMarginTop = "110px";
      }
    }
    bindReaderButtons();
    bindTocObserver();
  }

  function updateThemeUI() {
    const reader = document.getElementById("readerContent");
    const toolbar = document.getElementById("readerToolbar");
    if (reader) {
      reader.dataset.readerTheme = readerSettings.theme;
      reader.style.setProperty("--reader-size", `${1 + readerSettings.sizeStep * 0.05}rem`);
    }
    if (toolbar) toolbar.classList.toggle("is-dark", readerSettings.theme === "dark");
    document.querySelectorAll("[data-reader-theme]").forEach((button) => {
      if (button.classList.contains("control-btn")) {
        const active = button.dataset.readerTheme === readerSettings.theme;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      }
    });
  }

  document.addEventListener("vc:themechange", (event) => {
    readerSettings.theme = event.detail && event.detail.theme === "dark" ? "dark" : "light";
    VC.setStorage("vcReaderSettings", readerSettings);
    updateThemeUI();
  });

  function setLanguage(lang) {
    if (lang === "hi" && !hasTranslation()) return;
    currentLang = lang;
    readerSettings.lang = lang;
    VC.setStorage("vcReaderSettings", readerSettings);
    rerenderLocalized();
  }

  function toggleBookmark() {
    const id = `${subject.id}:${chapter.id}`;
    let items = bookmarks();
    const exists = items.some((item) => item.id === id);
    if (exists) {
      items = items.filter((item) => item.id !== id);
      VC.toast("Bookmark removed.");
    } else {
      items.push({
        id,
        title: chapter.title,
        subject: subject.title,
        href: `study-materials/subject.html?subject=${subject.id}&chapter=${chapter.id}`,
        savedAt: new Date().toISOString()
      });
      VC.toast("Chapter bookmarked on this device.");
    }
    VC.setStorage("vcBookmarks", items);
    const button = document.getElementById("bookmarkButton");
    if (button) {
      button.setAttribute("aria-pressed", String(!exists));
      button.innerHTML = `${VC.icon("bookmark")} <span>${!exists ? "Bookmarked" : "Bookmark"}</span>`;
    }
  }

  function toggleComplete() {
    const id = `${subject.id}:${chapter.id}`;
    let list = completedIds();
    const exists = list.includes(id);
    if (exists) {
      list = list.filter((item) => item !== id);
    } else {
      list.push(id);
    }
    VC.setStorage("vcCompletedNotes", list);
    const button = document.getElementById("completeButton");
    const status = document.getElementById("completeStatus");
    if (button) {
      button.classList.toggle("btn--blue", !exists);
      button.classList.toggle("btn--outline", exists);
      button.setAttribute("aria-pressed", String(!exists));
      button.innerHTML = `${VC.icon("check")} ${!exists ? "Completed" : "Mark complete"}`;
    }
    if (status) {
      status.textContent = !exists
        ? "Saved to your local study progress."
        : "Removed from your completed chapters.";
    }
    const nav = document.querySelector(`.notes-chapter-nav a[href*="chapter=${chapter.id}"]`);
    if (nav) {
      const existingStatus = nav.querySelector(".chapter-status");
      if (!exists && !existingStatus) {
        nav.insertAdjacentHTML("beforeend", `<span class="chapter-status" title="Marked complete">✓</span>`);
      } else if (exists && existingStatus) {
        existingStatus.remove();
      }
    }
    VC.toast(!exists ? "Chapter marked complete." : "Chapter marked incomplete.");
  }

  function bindReaderButtons() {
    const bookmarkButton = document.getElementById("bookmarkButton");
    if (bookmarkButton) bookmarkButton.addEventListener("click", toggleBookmark);

    const completeButton = document.getElementById("completeButton");
    if (completeButton) completeButton.addEventListener("click", toggleComplete);

    document.querySelectorAll("[data-font-action]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.fontAction === "increase") readerSettings.sizeStep = Math.min(3, readerSettings.sizeStep + 1);
        if (button.dataset.fontAction === "decrease") readerSettings.sizeStep = Math.max(-2, readerSettings.sizeStep - 1);
        if (button.dataset.fontAction === "reset") readerSettings.sizeStep = 0;
        VC.setStorage("vcReaderSettings", readerSettings);
        updateThemeUI();
        VC.toast("Reading size updated.");
      });
    });

    document.querySelectorAll("[data-reader-theme].control-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const next = button.dataset.readerTheme === "dark" ? "dark" : "light";
        /* In night mode the light reading option returns the whole site to
           day mode so the article and its toolbar stay on one palette. */
        if (next === "light" && VC.getTheme && VC.getTheme() === "dark" && VC.setTheme) {
          VC.setTheme("light");
          return;
        }
        readerSettings.theme = next;
        VC.setStorage("vcReaderSettings", readerSettings);
        updateThemeUI();
      });
    });

    document.querySelectorAll("[data-reader-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        setLanguage(button.dataset.readerLang);
      });
    });

    const subjectSwitcher = document.getElementById("subjectSwitcher");
    if (subjectSwitcher) {
      subjectSwitcher.addEventListener("change", () => {
        window.location.href = VC.url(`study-materials/subject.html?subject=${subjectSwitcher.value}`);
      });
    }

    document.querySelectorAll("[data-open-drawer]").forEach((button) => {
      button.addEventListener("click", () => openDrawer(button.dataset.openDrawer));
    });

    document.querySelectorAll("[data-close-drawer]").forEach((button) => {
      button.addEventListener("click", closeDrawers);
    });

    updateThemeUI();
  }

  let backdrop = null;
  function openDrawer(type) {
    closeDrawers();
    const target = document.getElementById(type === "toc" ? "notesToc" : "notesSidebar");
    if (!target) return;
    target.classList.add("is-mobile-open");
    target.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    backdrop = document.createElement("button");
    backdrop.type = "button";
    backdrop.className = "reader-drawer-backdrop";
    backdrop.setAttribute("aria-label", "Close navigation panel");
    backdrop.addEventListener("click", closeDrawers);
    document.body.appendChild(backdrop);
    const closeBtn = target.querySelector("[data-close-drawer]");
    if (closeBtn) window.setTimeout(() => closeBtn.focus(), 20);
  }

  function closeDrawers() {
    document.querySelectorAll(".notes-sidebar.is-mobile-open, .notes-toc.is-mobile-open").forEach((el) => {
      el.classList.remove("is-mobile-open");
      el.setAttribute("aria-hidden", "true");
    });
    if (backdrop) {
      backdrop.remove();
      backdrop = null;
    }
    document.body.classList.remove("modal-open");
  }

  function bindDrawerLinks() {
    document.querySelectorAll(".notes-sidebar.is-mobile-open a, .notes-toc.is-mobile-open a").forEach((link) => {
      link.addEventListener("click", () => {
        if (link.getAttribute("href").startsWith("#")) closeDrawers();
      });
    });
  }

  let tocObserver = null;
  function bindTocObserver() {
    if (tocObserver) tocObserver.disconnect();
    const headings = Array.from(document.querySelectorAll(".reader h2[id]"));
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a"));
    if (!headings.length || !tocLinks.length || !("IntersectionObserver" in window)) return;
    tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tocLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    headings.forEach((heading) => tocObserver.observe(heading));
  }

  let progressFrame = null;
  function updateReadingProgress() {
    const bar = document.getElementById("readingProgress");
    if (!bar) return;
    if (progressFrame) cancelAnimationFrame(progressFrame);
    progressFrame = requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = `${progress}%`;
    });
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawers();
  });

  renderPage();
})();
