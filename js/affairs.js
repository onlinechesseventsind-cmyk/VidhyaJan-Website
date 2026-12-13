/* =========================================================
   Vidhyajan Classes — current affairs library
   ========================================================= */

(function () {
  "use strict";

  const grid = document.getElementById("affairsGrid");
  if (!grid) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const data = window.VC_DATA || {};
  const articles = Array.isArray(data.currentAffairs) ? data.currentAffairs.slice() : [];
  const filters = document.getElementById("affairsFilters");
  const sortSelect = document.getElementById("affairsSort");
  const empty = document.getElementById("affairsEmpty");
  const dialog = document.getElementById("articleDialog");
  const dialogBody = document.getElementById("articleDialogBody");
  const dialogTitle = document.getElementById("articleDialogTitle");
  const dialogCategory = document.getElementById("articleDialogCategory");
  const dialogDate = document.getElementById("articleDialogDate");
  const asideCount = document.getElementById("affairsAsideCount");

  let activeCategory = "All";
  let sortOrder = "newest";

  if (asideCount) {
    asideCount.textContent = `${articles.length} curated explainers`;
  }

  const categories = ["All"].concat(
    Array.from(new Set(articles.map((article) => article.category)))
  );

  function renderFilters() {
    if (!filters) return;
    filters.innerHTML = categories.map((category) =>
      `<button class="chip${category === activeCategory ? " is-active" : ""}" type="button" data-category="${html(category)}" aria-pressed="${category === activeCategory}">${html(category)}</button>`
    ).join("");
  }

  function visibleArticles() {
    const filtered = activeCategory === "All"
      ? articles.slice()
      : articles.filter((article) => article.category === activeCategory);
    filtered.sort((a, b) => {
      const first = a.sortDate || "";
      const second = b.sortDate || "";
      return sortOrder === "oldest"
        ? first.localeCompare(second)
        : second.localeCompare(first);
    });
    return filtered;
  }

  function articleCard(article) {
    return `
      <article class="article-card" data-article-card="${html(article.id)}">
        <div class="article-card__head">
          <span class="badge badge--neutral">${html(article.category)}</span>
          <span class="article-card__date">${html(article.published)}</span>
        </div>
        <h2><button type="button" data-article-open="${html(article.id)}">${html(article.title)}</button></h2>
        <p>${html(article.summary)}</p>
        <div class="article-card__foot">
          <span>${VC.icon("target")} ${html(article.syllabus.split("—")[0].trim())}</span>
          <span>Read explainer ${VC.icon("arrow-right")}</span>
        </div>
      </article>`;
  }

  function render() {
    const list = visibleArticles();
    grid.innerHTML = list.map(articleCard).join("");
    if (empty) empty.hidden = list.length > 0;
    if (asideCount) {
      asideCount.textContent = activeCategory === "All"
        ? `${articles.length} curated explainers`
        : `${list.length} in ${activeCategory}`;
    }
  }

  function findArticle(id) {
    return articles.find((article) => article.id === id) || null;
  }

  function sourceBox(article) {
    const source = article.source;
    if (!source) return "";
    return `
      <div class="source-box">
        <strong>Official source:</strong>
        <a href="${html(source.url)}" target="_blank" rel="noopener">${html(source.name)} ${VC.icon("external-link")}</a><br>
        Last reviewed by this platform: ${html(article.lastVerified)}. Open the official page to confirm current information.
      </div>`;
  }

  function openArticle(id) {
    const article = findArticle(id);
    if (!article || !dialog) return false;

    dialogCategory.textContent = article.category;
    dialogTitle.textContent = article.title;
    dialogDate.textContent = `${article.published} · Last reviewed ${article.lastVerified}`;

    dialogBody.innerHTML = `
      <p><strong>Why it matters:</strong> ${html(article.why)}</p>
      <p><strong>Syllabus connection:</strong> ${html(article.syllabus)}</p>
      <h3>Key facts to remember</h3>
      <ul>${article.facts.map((fact) => `<li>${html(fact)}</li>`).join("")}</ul>
      <h3>Background and analysis</h3>
      ${article.detail.map((paragraph) => `<p>${html(paragraph)}</p>`).join("")}
      <p><strong>Revision prompt:</strong> Write a short note explaining ${html(article.title).toLowerCase()} and one argument for and one against the current arrangement. Then check the official source for any updated detail.</p>
      ${sourceBox(article)}`;

    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
      document.body.classList.add("modal-open");
    } else if (!dialog.open) {
      dialog.setAttribute("open", "");
    }

    const url = new URL(window.location.href);
    url.searchParams.set("article", article.id);
    window.history.replaceState({ article: article.id }, "", url);
    return true;
  }

  function closeArticle() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    document.body.classList.remove("modal-open");
    const url = new URL(window.location.href);
    url.searchParams.delete("article");
    window.history.replaceState({}, "", url);
  }

  if (filters) {
    filters.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (!chip) return;
      activeCategory = chip.dataset.category;
      filters.querySelectorAll("[data-category]").forEach((button) => {
        const active = button === chip;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortOrder = sortSelect.value === "oldest" ? "oldest" : "newest";
      render();
    });
  }

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-article-open]");
    if (trigger) openArticle(trigger.dataset.articleOpen);
  });

  const closeButton = document.getElementById("articleDialogClose");
  if (closeButton) closeButton.addEventListener("click", closeArticle);

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeArticle();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      const url = new URL(window.location.href);
      url.searchParams.delete("article");
      window.history.replaceState({}, "", url);
    });
  }

  renderFilters();
  render();

  const requested = new URLSearchParams(window.location.search).get("article");
  if (requested) {
    window.setTimeout(() => openArticle(requested), 40);
  }
})();
