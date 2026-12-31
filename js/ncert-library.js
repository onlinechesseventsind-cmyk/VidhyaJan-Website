/* =========================================================
   Vidhyajan Classes — NCERT digital library UI
   Renders the subject cards inside the existing class page
   and the chapter list (with independent read and download
   actions) on the chapters page. All content comes from
   window.VC_NCERT.library through window.VC_NCERT_URLS.
   ========================================================= */

(function () {
  "use strict";

  const VC = window.VC;
  const URLs = window.VC_NCERT_URLS;
  if (!VC || !URLs) return;

  const html = VC.escapeHtml;

  function hydrate(scope) {
    if (typeof VC.hydrateIcons === "function") VC.hydrateIcons(scope);
  }

  function stageFor(entry) {
    if (entry && entry.stage) return entry.stage;
    const classes = (window.VC_NCERT && window.VC_NCERT.classes) || [];
    const match = classes.find((item) => String(item.id) === String(entry && entry.id));
    return (match && match.stage) || "NCERT";
  }

  /* ---------- Class page: subject cards ---------- */

  function subjectCard(libraryClass, subject) {
    const title = subject.name;
    const search = [
      title,
      subject.id,
      subject.book,
      subject.stream,
      subject.medium,
      "Class " + libraryClass.id,
      "Official NCERT textbook",
      "NCERT link",
      "PDF"
    ]
      .filter(Boolean)
      .join(" · ");
    if (URLs.isExternalSubject(subject)) {
      return `
      <a class="library-subject-card library-subject-card--external" href="${html(subject.href)}" target="_blank" rel="noopener" data-accent="${html(subject.accent || "saffron")}" data-subject="${html(subject.id)}" data-search="${html(search)}" aria-label="${html(title)} — open on the official NCERT portal (opens in a new tab)">
        <span class="library-subject-card__top">
          <span class="library-subject-card__icon">${VC.icon(subject.icon || "external-link")}</span>
          <span class="badge badge--saffron">NCERT link</span>
        </span>
        <h3>${html(title)}</h3>
        <p class="library-subject-card__meta">Official NCERT textbook${subject.medium ? ` · ${html(subject.medium)} medium` : ""}</p>
        <span class="library-subject-card__stats">
          <span class="library-stat">${VC.icon("external-link")}ncert.nic.in</span>
          <span class="library-stat">${VC.icon("globe")}Official textbook</span>
        </span>
        <span class="library-subject-card__foot">
          <span>Open on NCERT</span>
          ${VC.icon("external-link")}
        </span>
      </a>`;
    }
    const stats = URLs.summary.subject(subject);
    return `
      <a class="library-subject-card" href="${html(URLs.href.chapters(libraryClass.id, subject.id))}" data-accent="${html(subject.accent || "blue")}" data-subject="${html(subject.id)}" data-search="${html(search)}">
        <span class="library-subject-card__top">
          <span class="library-subject-card__icon">${VC.icon(subject.icon || "book-open")}</span>
          <span class="badge badge--neutral">Class ${html(libraryClass.id)}</span>
        </span>
        <h3>${html(title)}</h3>
        <p class="library-subject-card__meta">${html(URLs.summaryLine(subject))} · ${html(subject.medium)} medium</p>
        <span class="library-subject-card__stats">
          <span class="library-stat">${VC.icon("file-text")}${html(URLs.plural(stats.total, "PDF"))}</span>
          <span class="library-stat">${VC.icon("book-open")}${html(URLs.plural(stats.pages, "page"))}</span>
        </span>
        <span class="library-subject-card__foot">
          <span>Open chapters</span>
          ${VC.icon("arrow-right")}
        </span>
      </a>`;
  }

  function renderClassPage(entry, libraryClass, view, grid) {
    const stats = URLs.summary.class(libraryClass);

    const stage = stageFor(entry);
    if (view.crumb) view.crumb.textContent = `Class ${entry.id}`;
    if (view.eyebrow) view.eyebrow.textContent = `${stage} · Digital textbook library`;
    if (view.title) view.title.textContent = `NCERT Class ${entry.id} digital library`;
    if (view.lead) {
      view.lead.textContent = stats.links
        ? "Choose a subject to open its chapter list. PDF files can be read in the online PDF reader or downloaded as the original; subjects hosted on NCERT open on the official textbook portal."
        : "Choose a subject to open its chapter list. Every file can be read in the online PDF reader or downloaded as the original PDF.";
    }
    if (view.count) {
      view.count.textContent = `${stats.subjects} subjects · ${stats.files} PDFs${stats.links ? ` · ${stats.links} NCERT link` : ""}`;
    }
    if (view.stage) view.stage.textContent = stage;
    if (view.heading) view.heading.textContent = `Choose a subject in Class ${entry.id}`;
    if (view.gridEyebrow) view.gridEyebrow.textContent = "Subjects";
    if (view.notice) {
      view.notice.innerHTML =
        `<strong>Class ${html(entry.id)} digital library:</strong> files are loaded from the project’s textbook repositories on GitHub. Select a subject, then use the eye icon to read online or the download icon to save the original PDF.${stats.links ? " Subjects marked <em>NCERT link</em> open on the official NCERT textbook portal." : ""}`;
    }
    if (view.asideSource) {
      view.asideSource.innerHTML = `${VC.icon("eye")}<span>Read chapters online</span>`;
    }
    if (view.asideMode) {
      view.asideMode.innerHTML = `${VC.icon("download")}<span>Download original PDFs</span>`;
    }
    if (view.filters) view.filters.hidden = true;

    grid.classList.add("library-subject-grid");
    grid.innerHTML = libraryClass.subjects.map((subject) => subjectCard(libraryClass, subject)).join("");
  }

  /* ---------- Chapters page ---------- */

  function showChaptersError(message) {
    document.title = "NCERT chapters not found — Vidhyajan Classes";
    document.querySelectorAll("[data-chapter-ui]").forEach((element) => {
      element.hidden = true;
    });
    const loading = document.getElementById("chapterLoading");
    if (loading) loading.hidden = true;
    const error = document.getElementById("chapterError");
    if (!error) return;
    error.hidden = false;
    error.innerHTML = `
      <span data-icon="alert-circle"></span>
      <h3>We couldn’t find those chapters</h3>
      <p>${html(message)}</p>
      <p class="library-empty-actions">
        <a class="btn btn--outline btn--sm" href="index.html">NCERT hub</a>
        <a class="btn btn--blue btn--sm" href="class.html?class=1">Open Class 1 library</a>
      </p>`;
    hydrate(error);
  }

  function chapterRow(entry, subject, chapter) {
    const resolved = URLs.resolve(entry.id, subject.id, chapter.file);
    if (!resolved) return "";
    const isPrelims = chapter.kind === "prelims";
    const isWarmup = chapter.kind === "warmup";
    const rowClass = isPrelims ? "chapter-row chapter-row--prelims" : "chapter-row";
    const metaParts = [
      chapter.file,
      URLs.plural(chapter.pages || 0, "page"),
      URLs.formatBytes(chapter.size)
    ];
    const meta = metaParts.map((part) => `<span>${html(part)}</span>`).join("");
    const search = `${chapter.label} ${chapter.file} ${chapter.kind}`.toLowerCase();

    return `
      <article class="${rowClass}" data-chapter-row data-file="${html(chapter.file)}" data-search="${html(search)}">
        <span class="chapter-row__icon">${VC.icon(isPrelims ? "file-text" : isWarmup ? "spark" : "book-open")}</span>
        <div class="chapter-row__body">
          <h3><a class="chapter-row__title" href="${html(resolved.readerHref)}">${html(chapter.label)}</a></h3>
          <p class="chapter-row__meta">${meta}</p>
        </div>
        <div class="chapter-row__actions">
          <a class="chapter-action chapter-action--read" href="${html(resolved.readerHref)}" aria-label="Read ${html(chapter.label)} online">
            ${VC.icon("eye")}<span>Read online</span>
          </a>
          <a class="chapter-action chapter-action--download" href="${html(resolved.primary)}" download="${html(resolved.downloadName)}" data-download-chapter data-class="${html(entry.id)}" data-subject="${html(subject.id)}" data-file="${html(chapter.file)}" aria-label="Download ${html(chapter.label)} PDF">
            ${VC.icon("download")}<span class="chapter-action__label">Download</span>
          </a>
        </div>
      </article>`;
  }

  function bindDownload(list) {
    const Download = window.VC_NCERT_DOWNLOAD;
    if (!Download) return;

    list.addEventListener("click", async (event) => {
      const trigger = event.target.closest("[data-download-chapter]");
      if (!trigger) return;
      event.preventDefault();
      if (trigger.classList.contains("is-busy")) return;

      const { class: classId, subject: subjectId, file } = trigger.dataset;
      const resolved = URLs.resolve(classId, subjectId, file);
      if (!resolved) return;

      const label = trigger.querySelector(".chapter-action__label");
      const initialLabel = label ? label.textContent : "";
      trigger.classList.add("is-busy");
      trigger.setAttribute("aria-busy", "true");
      if (label) label.textContent = "Downloading…";

      try {
        await Download.download(resolved, {
          filename: resolved.downloadName,
          onProgress(loaded, total) {
            if (!label) return;
            label.textContent = total
              ? `Downloading ${Math.min(100, Math.round((loaded / total) * 100))}%`
              : `Downloading ${(loaded / (1024 * 1024)).toFixed(1)} MB`;
          }
        });
        if (typeof VC.toast === "function") {
          VC.toast(`Download started: Class ${resolved.classId} ${resolved.subject.name} — ${resolved.chapter.label}`);
        }
      } catch (error) {
        Download.fallbackOpen(resolved);
        if (typeof VC.toast === "function") {
          VC.toast("Direct download was blocked, so the PDF was opened in a new tab. Save it from there.", "error");
        }
      } finally {
        trigger.classList.remove("is-busy");
        trigger.removeAttribute("aria-busy");
        if (label) label.textContent = initialLabel;
      }
    });
  }

  function externalPanel(entry, subject) {
    return `
      <article class="library-external-card" data-external-subject="${html(subject.id)}">
        <span class="library-external-card__icon">${VC.icon(subject.icon || "external-link")}</span>
        <p class="eyebrow">Official NCERT portal</p>
        <h3>${html(subject.name)} — Class ${html(entry.id)}</h3>
        <p>${html(subject.name)} is not stored in the project PDF library. Open it on NCERT’s official textbook portal to read the current edition.</p>
        <a class="btn btn--blue library-external-card__cta" href="${html(subject.href)}" target="_blank" rel="noopener">
          Open ${html(subject.name)} on NCERT ${VC.icon("external-link")}
        </a>
      </article>`;
  }

  function initChaptersPage() {
    const list = document.getElementById("chapterList");
    if (!list) return;

    const params = new URLSearchParams(window.location.search);
    const classId = params.get("class") || "";
    const subjectId = params.get("subject") || "";
    const entry = URLs.getClass(classId);
    const subject = URLs.getSubject(classId, subjectId);

    if (!entry || !subject) {
      showChaptersError(
        "That class or subject is not part of the digital library yet. Open the NCERT hub to choose an available class."
      );
      return;
    }

    const stats = URLs.summary.subject(subject);
    const external = URLs.isExternalSubject(subject);
    const pageTitle = external
      ? `NCERT Class ${entry.id} ${subject.name} — Official NCERT link — Vidhyajan Classes`
      : `NCERT Class ${entry.id} ${subject.name} — Chapters & PDFs — Vidhyajan Classes`;
    document.title = pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        external
          ? `Class ${entry.id} ${subject.name}: open the current textbook on the official NCERT portal.`
          : `Class ${entry.id} ${subject.name} chapters and PDFs: read each file online or download the original PDF.`
      );
    }

    const crumb = document.getElementById("chapterCrumb");
    if (crumb) {
      crumb.innerHTML = `
        <a href="../index.html">Home</a>
        <span data-icon="chevron-right"></span>
        <a href="index.html">NCERT</a>
        <span data-icon="chevron-right"></span>
        <a href="${html(URLs.href.classPage(entry.id))}">Class ${html(entry.id)}</a>
        <span data-icon="chevron-right"></span>
        <span aria-current="page">${html(subject.name)}</span>`;
      hydrate(crumb);
    }

    const eyebrow = document.getElementById("chapterEyebrow");
    if (eyebrow) eyebrow.textContent = `Class ${entry.id} · ${stageFor(entry)} · Digital library`;
    const title = document.getElementById("chapterTitle");
    if (title) title.textContent = external ? `${subject.name} — Class ${entry.id} on NCERT` : `${subject.name} — Class ${entry.id} chapters`;
    const lead = document.getElementById("chapterLead");
    if (lead) {
      lead.textContent = external
        ? `${subject.name} is hosted on the official NCERT textbook portal rather than in the project PDF library. Open the link below for the current edition.`
        : "Choose the eye icon to read a file in the built-in PDF reader, or the download icon to save the original PDF. Both actions open the same file.";
    }

    const aside = document.getElementById("chapterAside");
    if (aside) {
      aside.innerHTML = external
        ? `
        <div class="page-hero__aside-item">${VC.icon("book-open")}<span>Official NCERT textbook</span></div>
        <div class="page-hero__aside-item">${VC.icon("languages")}<span>${html(subject.medium || "English")} medium</span></div>
        <div class="page-hero__aside-item">${VC.icon("external-link")}<span>Opens on ncert.nic.in</span></div>`
        : `
        <div class="page-hero__aside-item">${VC.icon("book-open")}<span>${html(URLs.summaryLine(subject))}</span></div>
        <div class="page-hero__aside-item">${VC.icon("file-text")}<span>${html(URLs.plural(stats.total, "PDF"))} · ${html(URLs.plural(stats.pages, "page"))}</span></div>
        <div class="page-hero__aside-item">${VC.icon("eye")}<span>Read online or download</span></div>`;
      aside.hidden = false;
    }

    const tabs = document.getElementById("subjectTabs");
    if (tabs) {
      tabs.innerHTML = entry.subjects
        .map((item) => {
          const active = item.id === subject.id;
          const itemExternal = URLs.isExternalSubject(item);
          const count = itemExternal
            ? `<span class="library-subject-tab__count library-subject-tab__count--icon" aria-hidden="true">${VC.icon("external-link")}</span>`
            : `<span class="library-subject-tab__count">${html(item.chapters.length)}</span>`;
          const href = itemExternal ? item.href : URLs.href.chapters(entry.id, item.id);
          const linkAttrs = itemExternal
            ? ` target="_blank" rel="noopener" title="Opens on the official NCERT portal in a new tab"`
            : active
              ? ' aria-current="page"'
              : "";
          return `<a class="library-subject-tab${active ? " is-active" : ""}${itemExternal ? " library-subject-tab--external" : ""}" href="${html(href)}"${linkAttrs}>
            <span>${html(item.name)}</span>
            ${count}
          </a>`;
        })
        .join("");
      tabs.hidden = false;
    }

    list.innerHTML = external
      ? externalPanel(entry, subject)
      : subject.chapters.map((chapter) => chapterRow(entry, subject, chapter)).join("");

    const toolbarHeading = document.getElementById("chapterToolbarHeading");
    if (toolbarHeading) toolbarHeading.textContent = external ? `${subject.name} on NCERT` : `${subject.name} chapters and PDFs`;

    const loading = document.getElementById("chapterLoading");
    if (loading) loading.hidden = true;

    if (external) {
      const filterWrap = document.getElementById("chapterFilterWrap");
      if (filterWrap) filterWrap.hidden = true;
      const empty = document.getElementById("chapterEmpty");
      if (empty) empty.hidden = true;
      hydrate(list);
      return;
    }

    const count = document.getElementById("chapterCount");
    const filterWrap = document.getElementById("chapterFilterWrap");
    const filterInput = document.getElementById("chapterFilter");
    const rows = Array.from(list.querySelectorAll("[data-chapter-row]"));

    function applyFilter() {
      const query = filterInput ? filterInput.value.trim().toLowerCase() : "";
      const tokens = query.split(/\s+/).filter(Boolean);
      let shown = 0;
      rows.forEach((row) => {
        const haystack = row.dataset.search || "";
        const match = tokens.every((token) => haystack.includes(token));
        row.hidden = !match;
        if (match) shown += 1;
      });
      if (count) {
        count.textContent = query
          ? `Showing ${shown} of ${rows.length} files`
          : `${rows.length} files in ${subject.name}`;
      }
      const empty = document.getElementById("chapterEmpty");
      if (empty) empty.hidden = shown !== 0;
    }

    if (filterWrap) filterWrap.hidden = false;
    if (filterInput) {
      filterInput.value = "";
      filterInput.addEventListener("input", applyFilter);
    }
    if (count) count.textContent = `${rows.length} files in ${subject.name}`;

    bindDownload(list);
  }

  window.VC_NCERT_LIBRARY = {
    subjectCard,
    renderClassPage,
    initChaptersPage
  };

  initChaptersPage();
})();
