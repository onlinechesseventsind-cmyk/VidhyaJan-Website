/* =========================================================
   Vidhyajan Classes — generic exam detail page
   Content is indicative; official links are always shown.
   ========================================================= */

(function () {
  "use strict";

  const app = document.getElementById("examDetailApp");
  if (!app) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const details = window.VC_EXAM_DETAILS || {};
  const params = new URLSearchParams(window.location.search);
  const exam = details[params.get("exam")] || null;

  if (!exam) {
    app.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="empty-state">
            ${VC.icon("search")}
            <h3>That exam guide was not found</h3>
            <p>The link may be incomplete or the guide may have moved. Browse the exam catalogue to choose an examination.</p>
            <p><a class="btn btn--blue" href="${VC.url("exams/index.html")}">Open the exam catalogue ${VC.icon("arrow-right")}</a></p>
          </div>
        </div>
      </section>`;
    return;
  }

  document.title = `${exam.shortName || exam.name} — Exam Guide — Vidhyajan Classes`;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", `${exam.shortName || exam.name}: indicative eligibility, selection stages, pattern, syllabus and preparation strategy, with official source links.`);
  }

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "eligibility", label: "Eligibility" },
    { id: "selection", label: "Selection stages" },
    { id: "pattern", label: "Exam pattern" },
    { id: "syllabus", label: "Syllabus areas" },
    { id: "strategy", label: "Preparation strategy" },
    { id: "notes", label: "Study links" }
  ];

  const list = (items) => `<ul class="detail-list">${items.map((item) =>
    `<li>${VC.icon("check")}<span>${html(item)}</span></li>`).join("")}</ul>`;

  const patternRows = exam.pattern.map(([label, description]) =>
    `<tr><td><strong>${html(label)}</strong></td><td>${html(description)}</td></tr>`).join("");

  const notes = exam.notes.map((note) =>
    `<a class="subject-link-card" href="${VC.url(note.href)}">
       <span class="subject-link-card__icon">${VC.icon("book-open")}</span>
       <span class="subject-link-card__body"><h4>${html(note.label)}</h4><p>Open the matching subject library and choose a chapter.</p></span>
     </a>`).join("");

  app.innerHTML = `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div>
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="${VC.url("index.html")}">Home</a>
            <span data-icon="chevron-right"></span>
            <a href="${VC.url("exams/index.html")}">Exam catalogue</a>
            <span data-icon="chevron-right"></span>
            <span aria-current="page">${html(exam.shortName || exam.name)}</span>
          </nav>
          <p class="eyebrow">${html(exam.eyebrow || "Examination guide")}</p>
          <h1>${html(exam.name)}</h1>
          <p class="page-hero__lead">${html(exam.overview)}</p>
          <div class="hero__actions">
            <a class="btn btn--accent" href="#eligibility">Check eligibility guidance ${VC.icon("arrow-right")}</a>
            <a class="btn btn--outline" href="${html(exam.official.url)}" target="_blank" rel="noopener">Official portal ${VC.icon("external-link")}</a>
          </div>
        </div>
        <div class="page-hero__aside">
          <div class="page-hero__aside-item">${VC.icon(exam.icon || "landmark")} ${html(exam.shortName || "Exam")} guide</div>
          <div class="page-hero__aside-item">${VC.icon("info")} Indicative, not a notification</div>
          <div class="page-hero__aside-item">${VC.icon("external-link")} Verify on the official site</div>
          <div class="page-hero__aside-item">${VC.icon("book-open")} Linked study material</div>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="exam-detail-grid">
        <div class="exam-detail-main">
          <div class="notice" style="margin-bottom:1rem;">
            ${VC.icon("alert-circle")}
            <span><strong>Important:</strong> ${html(exam.status)}</span>
          </div>

          <section class="detail-card" id="overview">
            <h2>${VC.icon("info")} About this examination</h2>
            <p>${html(exam.overview)}</p>
            <p>This guide is an educational orientation. The current official notification controls the post list, vacancies, eligibility, fees, dates, scheme of examination and selection process.</p>
            <p class="source-line">${VC.icon("external-link")} Official source: <a href="${html(exam.official.url)}" target="_blank" rel="noopener">${html(exam.official.name)}</a></p>
          </section>

          <section class="detail-card" id="eligibility">
            <h2>${VC.icon("check-circle")} Eligibility considerations</h2>
            <p>These are general considerations, not a substitute for the current advertisement.</p>
            ${list(exam.eligibility)}
            <p class="source-line">${VC.icon("alert-circle")} Age limits, relaxation and post-specific qualifications must be verified in the official notice.</p>
          </section>

          <section class="detail-card" id="selection">
            <h2>${VC.icon("layers")} Selection stages</h2>
            <p>The stages below describe the typical process. The number of papers and qualifying rules can change between cycles.</p>
            ${list(exam.selection)}
          </section>

          <section class="detail-card" id="pattern">
            <h2>${VC.icon("file-text")} Indicative examination pattern</h2>
            <table class="detail-table">
              <thead><tr><th>Stage / paper</th><th>What it generally covers</th></tr></thead>
              <tbody>${patternRows}</tbody>
            </table>
            <p class="source-line">${VC.icon("external-link")} Confirm the current pattern at <a href="${html(exam.official.url)}" target="_blank" rel="noopener">${html(exam.official.name)}</a>.</p>
          </section>

          <section class="detail-card" id="syllabus">
            <h2>${VC.icon("book-open")} Syllabus areas</h2>
            ${list(exam.syllabus)}
          </section>

          <section class="detail-card" id="strategy">
            <h2>${VC.icon("compass")} Preparation strategy</h2>
            <ol class="standards-list" style="list-style:decimal;padding-left:1.2rem;">
              ${exam.strategy.map((item) => `<li>${html(item)}</li>`).join("")}
            </ol>
          </section>

          <section class="detail-card" id="notes">
            <h2>${VC.icon("layers")} Study links on this platform</h2>
            <p>Use these subject libraries for the shared written-exam foundation. They are original study notes, not official syllabus documents.</p>
            <div class="hub-grid">${notes}</div>
            <div class="hero__actions" style="margin-top:1rem;">
              <a class="btn btn--blue btn--sm" href="${VC.url("quizzes/index.html")}">Practice tests ${VC.icon("arrow-right")}</a>
              <a class="btn btn--outline btn--sm" href="${VC.url("pyq/index.html")}">PYQ practice</a>
              <a class="btn btn--ghost btn--sm" href="${VC.url("exams/index.html")}">Back to catalogue</a>
            </div>
          </section>
        </div>

        <aside class="exam-side-nav" aria-label="On this page">
          <h2>On this page</h2>
          ${sections.map((section) => `<a href="#${section.id}">${section.label}</a>`).join("")}
          <a href="${html(exam.official.url)}" target="_blank" rel="noopener">Official website ${VC.icon("external-link")}</a>
        </aside>
      </div>
    </div>`;

  if (window.VC.hydrateIcons) VC.hydrateIcons(app);
})();
