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

  function classCard(entry) {
    const isSenior = entry.group === "senior";
    return `
      <article class="hub-card">
        <div class="hub-card__top">
          <span class="icon-tile${isSenior ? " icon-tile--saffron" : ""}">${VC.icon(isSenior ? "graduation-cap" : "book-open")}</span>
          <span class="badge badge--neutral">${html(entry.stage)}</span>
        </div>
        <h3><a href="class.html?class=${entry.id}">Class ${entry.id}</a></h3>
        <p>${html(entry.blurb)}</p>
        <div class="hub-card__foot">
          <span>${entry.subjects.length} subject${entry.subjects.length === 1 ? "" : "s"}</span>
          ${VC.icon("arrow-right")}
        </div>
      </article>`;
  }

  function subjectCard(entry, subject) {
    const isHindiEdition = subject.medium === "Hindi" && subject.name !== "Hindi";
    const title = isHindiEdition ? `${subject.name} (Hindi)` : subject.name;
    const meta = [subject.stream, subject.book].filter(Boolean).join(" · ");
    return `
      <a class="subject-link-card" href="${html(subject.href || data.official.url)}" target="_blank" rel="noopener" data-stream="${html(subject.stream || "")}">
        <span class="subject-link-card__icon">${VC.icon(subject.icon || "book-open")}</span>
        <span class="subject-link-card__body">
          <h4>${html(title)}</h4>
          <p>${html(meta)}</p>
        </span>
      </a>`;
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
      empty: document.getElementById("ncertSubjectEmpty"),
      filters: document.getElementById("ncertStreamFilters"),
      related: document.getElementById("ncertRelated"),
      relatedGrid: document.getElementById("ncertRelatedGrid")
    };

    const requested = Number(new URLSearchParams(window.location.search).get("class"));
    const entry = byId.get(requested);

    if (!entry) {
      document.title = "NCERT class not found — Vidhyajan Classes";
      if (view.title) view.title.textContent = "Class not found";
      if (view.lead) view.lead.textContent = "This map covers Classes 1 to 8 and Classes 10 to 12.";
      if (view.crumb) view.crumb.textContent = "Not found";
      if (view.count) view.count.textContent = "No subjects to show";
      if (view.stage) view.stage.textContent = "—";
      if (view.heading) view.heading.textContent = "Nothing listed for this class";
      grid.hidden = true;
      if (view.empty) view.empty.hidden = false;
      return;
    }

    const group = groupOf(entry);
    const total = entry.subjects.length;
    document.title = `NCERT Class ${entry.id} Books — Vidhyajan Classes`;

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
