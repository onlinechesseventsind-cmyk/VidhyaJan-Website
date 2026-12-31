/* =========================================================
   Vidhyajan Classes — NCERT hub and class pages
   ========================================================= */

(function () {
  "use strict";

  const VC = window.VC;
  const data = window.VC_NCERT;

  if (!VC || !data) return;

  const html = VC.escapeHtml;
  const byId = new Map((data.classes || []).map((entry) => [entry.id, entry]));

  function groupOf(entry) {
    return (data.groups || []).find((group) => group.classes.includes(entry.id));
  }

  function libraryClassFor(entry) {
    return (data.library && data.library.classes && data.library.classes[String(entry.id)]) || null;
  }

  function classCard(entry) {
    const isSenior = entry.group === "senior";
    const libraryClass = libraryClassFor(entry);
    const pdfCount = libraryClass
      ? libraryClass.subjects.reduce((sum, subject) => sum + ((subject.chapters && subject.chapters.length) || 0), 0)
      : 0;
    const linkCount = libraryClass
      ? libraryClass.subjects.filter((subject) => subject.href && !(subject.chapters && subject.chapters.length)).length
      : 0;
    const footLabel = libraryClass
      ? `${libraryClass.subjects.length} subjects · ${pdfCount} PDFs${linkCount ? ` · ${linkCount} NCERT link` : ""}`
      : `${entry.subjects.length} subject${entry.subjects.length === 1 ? "" : "s"}`;
    return `
      <article class="hub-card${libraryClass ? " hub-card--library" : ""}">
        <div class="hub-card__top">
          <span class="icon-tile${isSenior ? " icon-tile--saffron" : ""}">${VC.icon(isSenior ? "graduation-cap" : "book-open")}</span>
          <span class="hub-card__badges">
            <span class="badge badge--neutral">${html(entry.stage)}</span>
            ${libraryClass ? '<span class="badge badge--saffron">PDF library</span>' : ""}
          </span>
        </div>
        <h3><a href="class.html?class=${entry.id}">Class ${entry.id}</a></h3>
        <p>${html(entry.blurb)}</p>
        <div class="hub-card__foot">
          <span>${html(footLabel)}</span>
          ${VC.icon("arrow-right")}
        </div>
      </article>`;
  }

  function subjectCard(entry, subject) {
    const isHindiEdition = subject.medium === "Hindi" && subject.name !== "Hindi";
    const title = isHindiEdition ? `${subject.name} (Hindi)` : subject.name;
    const meta = [subject.stream, subject.book].filter(Boolean).join(" · ");
    const search = [title, subject.name, subject.id, subject.book, subject.stream, subject.medium, `Class ${entry.id}`]
      .filter(Boolean)
      .join(" · ");
    return `
      <a class="subject-link-card" href="${html(subject.href || data.official.url)}" target="_blank" rel="noopener" data-stream="${html(subject.stream || "")}" data-search="${html(search)}">
        <span class="subject-link-card__icon">${VC.icon(subject.icon || "book-open")}</span>
        <span class="subject-link-card__body">
          <h4>${html(title)}</h4>
          <p>${html(meta)}</p>
        </span>
      </a>`;
  }

  function initSubjectSearch(grid, view) {
    const wrap = view.search;
    const input = view.searchInput;
    const count = view.searchCount;
    const clear = view.searchClear;
    const empty = view.searchEmpty;
    if (!wrap || !input) return;

    const cards = Array.from(grid.children).filter((node) => node.nodeType === 1);
    const entries = cards.map((card) => {
      const raw = card.dataset.search || "";
      const hindi = typeof VC.translateText === "function" ? VC.translateText(raw, "hi") : "";
      return { card, raw: raw.toLowerCase(), hindi: hindi.toLowerCase() };
    });

    function apply() {
      const query = input.value.trim().toLowerCase();
      const tokens = query.split(/\s+/).filter(Boolean);
      let shown = 0;
      entries.forEach(({ card, raw, hindi }) => {
        const haystack = `${raw} ${hindi} ${(card.textContent || "").toLowerCase()}`;
        const match = tokens.every((token) => haystack.includes(token));
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (clear) clear.hidden = !query;
      if (count) {
        count.textContent = query
          ? `Showing ${shown} of ${cards.length} subjects`
          : `${cards.length} subject${cards.length === 1 ? "" : "s"}`;
      }
      if (empty) empty.hidden = !query || shown > 0;
    }

    wrap.hidden = false;
    input.value = "";
    input.addEventListener("input", apply);
    input.addEventListener("search", apply);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && input.value) {
        event.preventDefault();
        input.value = "";
        apply();
      }
    });
    if (clear) {
      clear.addEventListener("click", () => {
        input.value = "";
        apply();
        input.focus();
      });
    }
    document.addEventListener("vc:languagechange", apply);
    apply();
  }

  function initHub() {
    (data.groups || []).forEach((group) => {
      const grid = document.getElementById(`ncertGrid-${group.id}`);
      if (!grid) return;
      grid.innerHTML = group.classes
        .map((id) => byId.get(id))
        .filter(Boolean)
        .map(classCard)
        .join("");
    });
  }

  function initClassPage() {
    const grid = document.getElementById("ncertSubjectGrid");
    if (!grid) return;

    const view = {
      crumb: document.getElementById("ncertCrumb"),
      eyebrow: document.getElementById("ncertEyebrow"),
      title: document.getElementById("ncertTitle"),
      lead: document.getElementById("ncertLead"),
      count: document.getElementById("ncertSubjectCount"),
      stage: document.getElementById("ncertStage"),
      heading: document.getElementById("ncertGridHeading"),
      gridEyebrow: document.getElementById("ncertGridEyebrow"),
      notice: document.getElementById("ncertNoticeText"),
      asideSource: document.getElementById("ncertAsideSource"),
      asideMode: document.getElementById("ncertAsideMode"),
      empty: document.getElementById("ncertSubjectEmpty"),
      filters: document.getElementById("ncertStreamFilters"),
      search: document.getElementById("ncertSubjectSearchWrap"),
      searchInput: document.getElementById("ncertSubjectSearch"),
      searchClear: document.getElementById("ncertSubjectSearchClear"),
      searchCount: document.getElementById("ncertSubjectSearchCount"),
      searchEmpty: document.getElementById("ncertSubjectSearchEmpty"),
      related: document.getElementById("ncertRelated"),
      relatedGrid: document.getElementById("ncertRelatedGrid")
    };

    const requested = Number(new URLSearchParams(window.location.search).get("class"));
    const entry = byId.get(requested);

    if (!entry) {
      document.title = "NCERT class not found — Vidhyajan Classes";
      if (view.title) view.title.textContent = "Class not found";
      if (view.lead) view.lead.textContent = "This map covers Classes 1 to 12.";
      if (view.crumb) view.crumb.textContent = "Not found";
      if (view.count) view.count.textContent = "No subjects to show";
      if (view.stage) view.stage.textContent = "—";
      if (view.heading) view.heading.textContent = "Nothing listed for this class";
      grid.hidden = true;
      if (view.search) view.search.hidden = true;
      if (view.searchEmpty) view.searchEmpty.hidden = true;
      if (view.empty) view.empty.hidden = false;
      return;
    }

    const group = groupOf(entry);
    const libraryClass = libraryClassFor(entry);
    const library = window.VC_NCERT_LIBRARY;
    const usesLibrary = Boolean(libraryClass && library && typeof library.renderClassPage === "function");
    const total = usesLibrary ? libraryClass.subjects.length : entry.subjects.length;
    document.title = usesLibrary
      ? `NCERT Class ${entry.id} Digital Library — Vidhyajan Classes`
      : `NCERT Class ${entry.id} Books — Vidhyajan Classes`;

    if (usesLibrary) {
      library.renderClassPage(entry, libraryClass, view, grid);
    } else {
      if (view.crumb) view.crumb.textContent = `Class ${entry.id}`;
      if (view.eyebrow) view.eyebrow.textContent = `${entry.stage}${group ? ` · ${group.title}` : ""}`;
      if (view.title) view.title.textContent = `NCERT Class ${entry.id} subjects and books`;
      if (view.lead) view.lead.textContent = entry.blurb;
      if (view.count) view.count.textContent = `${total} subject${total === 1 ? "" : "s"} mapped`;
      if (view.stage) view.stage.textContent = entry.stage;
      if (view.heading) view.heading.textContent = `${total} subject${total === 1 ? "" : "s"} in Class ${entry.id}`;

      grid.innerHTML = entry.subjects.map((subject) => subjectCard(entry, subject)).join("");

      const streams = Array.from(new Set(entry.subjects.map((subject) => subject.stream).filter(Boolean)));

      if (view.filters && streams.length > 1) {
        const options = ["All", ...streams];
        view.filters.hidden = false;
        view.filters.innerHTML = options
          .map((option, index) => `<button class="search-filter" type="button" data-stream-filter="${html(option)}" aria-pressed="${index === 0}">${html(option)}</button>`)
          .join("");

        view.filters.addEventListener("click", (event) => {
          const chip = event.target.closest("[data-stream-filter]");
          if (!chip) return;
          const value = chip.dataset.streamFilter;
          view.filters.querySelectorAll("[data-stream-filter]").forEach((item) =>
            item.setAttribute("aria-pressed", String(item === chip))
          );
          grid.querySelectorAll("[data-stream]").forEach((card) => {
            card.hidden = value !== "All" && card.dataset.stream !== value;
          });
        });
      }
    }

    const classId = Number(entry.id);
    if (classId >= 4 && classId <= 12) {
      initSubjectSearch(grid, view);
    }

    if (view.related && view.relatedGrid && group) {
      const siblings = group.classes
        .filter((id) => id !== entry.id)
        .map((id) => byId.get(id))
        .filter(Boolean);
      if (siblings.length) {
        view.relatedGrid.innerHTML = siblings.map(classCard).join("");
        view.related.hidden = false;
      }
    }
  }

  initHub();
  initClassPage();
})();
