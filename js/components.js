/* =========================================================
   Vidhyajan Classes — shared UI, icons, header and footer
   ========================================================= */

(function () {
  "use strict";

  const root = document.body.dataset.root || ".";
  const page = document.body.dataset.page || "";
  const logoSvg = `
    <svg class="brand__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="13" fill="#142B4A"/>
      <path d="M10 16.5c6.5-2.7 11.6-2.2 14 1v18c-2.8-2.5-7.4-3-14-.6z" fill="#FFFFFF"/>
      <path d="M24 17.5c2.4-3.2 7.5-3.7 14-1v18.4c-6.6-2.4-11.2-1.9-14 .6z" fill="#F7F9FC"/>
      <path d="M24 18.4v17.1" stroke="#2457A7" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M15 23h4.5M15 27h6M28.5 23H33M28.5 27H34.5" stroke="#9DB5D1" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M34 9.5c3.7 1.7 6 5 6 8.9" fill="none" stroke="#F39A36" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="35.2" cy="9.2" r="1.8" fill="#F39A36"/>
    </svg>`;

  const icons = {
    "book-open": '<path d="M12 6.5C10.2 5.1 7.8 4.5 4 5v14c3.8-.5 6.2.1 8 1.5 1.8-1.4 4.2-2 8-1.5V5c-3.8-.5-6.2.1-8 1.5Z"/><path d="M12 6.5v14"/>',
    landmark: '<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3 3 7.5h18L12 3Z"/>',
    scale: '<path d="M12 3v18M5 7h14M7 7l-3 6h6L7 7ZM17 7l-3 6h6l-3-6ZM8 21h8"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
    flask: '<path d="M9 3h6M10 3v5l-5 9a2.3 2.3 0 0 0 2 3.4h10a2.3 2.3 0 0 0 2-3.4l-5-9V3"/><path d="M7.5 15h9"/>',
    leaf: '<path d="M20 4C12 4 5 8 5 15a5 5 0 0 0 5 5c7 0 10-7 10-16Z"/><path d="M4 21c2-5 6-8 12-10"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    brain: '<path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.5A3.5 3.5 0 0 0 4.5 15a3.5 3.5 0 0 0 3 5.5h.5a3 3 0 0 0 4-2.8V7.5a3 3 0 0 0-2.5-3Z"/><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v.5a3.5 3.5 0 0 1 1.5 6.5 3.5 3.5 0 0 1-3 5.5h-.5a3 3 0 0 1-4-2.8V7.5a3 3 0 0 1 2.5-3Z"/>',
    languages: '<path d="m5 5 6 16M3 8h9M10 8c0 3-2.5 6-6 8"/><path d="m14 12 3-7 3 7M15.5 17h5M11 21l2-4"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    "map-pin": '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    newspaper: '<path d="M4 5h16v15H4z"/><path d="M8 9h8M8 13h8M8 17h5M4 5V3h16v2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
    "graduation-cap": '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a2 2 0 0 1 2 2v10M2 21h20M8 7h1M8 11h1M8 15h1M12 7h1M12 11h1M12 15h1"/>',
    train: '<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 7h8M8 21l2-4M16 21l-2-4M9 17h6"/>',
    wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h16v13H5a2 2 0 0 1-2-2V5"/><path d="M16 12h4v4h-4a2 2 0 0 1 0-4Z"/>',
    spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A8.6 8.6 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "skip-forward": '<path d="m5 4 10 8-10 8V4Z"/><path d="M19 5v14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 002.8 2.8"/><path d="M9.9 5.2A10.5 10.5 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.2M6.3 6.3A17.5 17.5 0 002 12s3.5 7 10 7a10 10 0 004.7-1.1"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-2 9 5-3 5 3-2-9"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    quote: '<path d="M10 11H6a4 4 0 0 1 4-4v8a4 4 0 0 1-4 4M20 11h-4a4 4 0 0 1 4-4v8a4 4 0 0 1-4 4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
lightbulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
    "alert-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
    "external-link": '<path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-6h6v6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 8a7 7 0 0 1 11.3-2.4L20 8M4 16l2.6 2.4A7 7 0 0 0 17.9 16"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    "x-circle": '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    "minus-circle": '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/>',
    "zoom-in": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/>',
    "zoom-out": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3M16 3v3a2 2 0 0 0 2 2h3M21 16h-3a2 2 0 0 0-2 2v3M3 16h3a2 2 0 0 1 2 2v3"/>',
    "fit-width": '<path d="M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3"/>',
    "more-horizontal": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  };

  function icon(name, className) {
    const path = icons[name] || icons.info;
    return `<svg${className ? ` class="${className}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function setStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function removeStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      /* Storage can be unavailable in private or restricted contexts. */
    }
  }

  function getUser() {
    return getStorage("vcUser", null);
  }

  function initials(name) {
    const parts = String(name || "Vidhyajan Learner").trim().split(/\s+/);
    return parts.slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("") || "VL";
  }

  function url(path) {
    if (!path) return root;
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
    if (path === "index.html") return `${root}/index.html`;
    return `${root}/${path.replace(/^\.?\//, "")}`;
  }

  function toast(message, type) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = `toast${type === "error" ? " toast--error" : ""}`;
    el.setAttribute("role", "status");
    el.innerHTML = `${icon(type === "error" ? "alert-circle" : "check-circle")}<span>${escapeHtml(message)}</span>`;
    document.body.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      window.setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function updateAuthUI() {
    const user = getUser();
    const authArea = document.getElementById("desktopAuth");
    const mobileAuth = document.getElementById("mobileAuth");
    if (authArea) {
      authArea.innerHTML = user
        ? `<a class="nav-user" href="${url("dashboard/index.html")}"><span class="nav-user__avatar">${escapeHtml(initials(user.name))}</span><span>My dashboard</span></a>`
        : `<a class="nav-login" href="${url("login.html")}">Login</a>
           <a class="btn btn--accent btn--sm nav-register" href="${url("register.html")}">Register</a>`;
    }
    if (mobileAuth) {
      mobileAuth.innerHTML = user
        ? `<a class="btn btn--accent btn--block" href="${url("dashboard/index.html")}">${icon("user")} My dashboard</a>
           <button class="btn btn--outline" type="button" data-demo-logout>Logout</button>`
        : `<a class="btn btn--accent" href="${url("register.html")}">Create account</a>
           <a class="btn btn--outline" href="${url("login.html")}">Login</a>`;
    }
  }

  const THEME_KEY = "vcTheme";

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function storedTheme() {
    try {
      const value = window.localStorage.getItem(THEME_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function syncThemeUI() {
    const dark = getTheme() === "dark";
    const label = dark ? "Switch to day mode" : "Switch to night mode";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#081120" : "#f7f9fc");
  }

  function applyTheme(theme, persist) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Storage can be unavailable in private or restricted contexts. */
      }
    }
    syncThemeUI();
    document.dispatchEvent(new CustomEvent("vc:themechange", { detail: { theme: next } }));
    return next;
  }

  function toggleTheme() {
    return applyTheme(getTheme() === "dark" ? "light" : "dark", true);
  }

  function bindTheme() {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      if (button.dataset.themeBound === "true") return;
      button.dataset.themeBound = "true";
      button.addEventListener("click", toggleTheme);
    });
    syncThemeUI();
    if (window.matchMedia) {
      const query = window.matchMedia("(prefers-color-scheme: dark)");
      const onSchemeChange = (event) => {
        if (!storedTheme()) applyTheme(event.matches ? "dark" : "light", false);
      };
      if (typeof query.addEventListener === "function") query.addEventListener("change", onSchemeChange);
      else if (typeof query.addListener === "function") query.addListener(onSchemeChange);
    }
  }

  function navGroup(label, id, items, viewAll) {
    const active = page === id;
    return `
      <li class="nav-item nav-item--dropdown${active ? " is-active" : ""}">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
          ${label} ${icon("chevron-down")}
        </button>
        <div class="nav-dropdown" role="menu">
          <div class="nav-dropdown__head">${label}</div>
          ${items.map((item) => `
            <a href="${url(item.href)}" role="menuitem">
              <span class="nav-dropdown__icon">${icon(item.icon || "arrow-right")}</span>
              <span class="nav-dropdown__copy">
                <span class="nav-dropdown__title">${escapeHtml(item.title)}</span>
                <span class="nav-dropdown__desc">${escapeHtml(item.desc || "")}</span>
              </span>
            </a>`).join("")}
          ${viewAll ? `<a class="nav-dropdown__all" href="${url(viewAll.href)}" role="menuitem">${escapeHtml(viewAll.label)} ${icon("arrow-right")}</a>` : ""}
        </div>
      </li>`;
  }

  function navGroupSections(label, id, sections, viewAll) {
    const active = page === id;
    return `
      <li class="nav-item nav-item--dropdown${active ? " is-active" : ""}">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
          ${label} ${icon("chevron-down")}
        </button>
        <div class="nav-dropdown nav-dropdown--mega" role="menu">
          <div class="nav-mega">
            ${sections.map((section) => `
              <div class="nav-mega__col">
                <div class="nav-dropdown__head">${escapeHtml(section.title)}</div>
                ${section.items.map((item) => `
                  <a href="${url(item.href)}" role="menuitem">
                    <span class="nav-dropdown__icon">${icon(item.icon || "arrow-right")}</span>
                    <span class="nav-dropdown__copy">
                      <span class="nav-dropdown__title">${escapeHtml(item.title)}</span>
                      <span class="nav-dropdown__desc">${escapeHtml(item.desc || "")}</span>
                    </span>
                  </a>`).join("")}
                ${section.note ? `<p class="nav-mega__note">${escapeHtml(section.note)}</p>` : ""}
              </div>`).join("")}
          </div>
          ${viewAll ? `<a class="nav-dropdown__all" href="${url(viewAll.href)}" role="menuitem">${escapeHtml(viewAll.label)} ${icon("arrow-right")}</a>` : ""}
        </div>
      </li>`;
  }

  const headerMarkup = `
    <div class="topbar">
      <div class="container topbar__inner">
        <p class="topbar__note">${icon("shield")} Original notes · Official-source links · No fabricated notices</p>
        <a class="topbar__link" href="${url("about.html#content-standards")}">Our content standards ${icon("arrow-up-right")}</a>
      </div>
    </div>
    <header class="site-header" id="site-header">
      <div class="container nav-shell">
        <a class="brand" href="${url("index.html")}" aria-label="Vidhyajan Classes home">
          ${logoSvg}
          <span class="brand__text">
            <span class="brand__name">Vidhyajan</span>
            <span class="brand__sub">Classes</span>
          </span>
        </a>
        <nav class="primary-nav" aria-label="Primary navigation">
          <ul>
            <li class="nav-item${page === "home" ? " is-active" : ""}"><a class="nav-link" href="${url("index.html")}">Home</a></li>
            ${navGroup("BPSC", "bihar", [
              { title: "BPSC preparation hub", icon: "scale", href: "bihar-exams/bpsc.html", desc: "Prelims, mains and Bihar GK" },
              { title: "Selection stages", icon: "target", href: "bihar-exams/bpsc.html#stages", desc: "Prelims, mains and interview" },
              { title: "Syllabus areas", icon: "file-text", href: "bihar-exams/bpsc.html#syllabus", desc: "General studies plus Bihar-specific topics" },
              { title: "Preparation strategy", icon: "edit", href: "bihar-exams/bpsc.html#strategy", desc: "A layered study plan" },
              { title: "Bihar General Knowledge", icon: "map-pin", href: "study-materials/subject.html?subject=bihar-gk", desc: "History, geography and state governance" }
            ], { label: "Open the BPSC guide", href: "bihar-exams/bpsc.html" })}
            ${navGroup("Bihar Exams", "bihar", [
              { title: "Bihar exam portal", icon: "map-pin", href: "bihar-exams/index.html", desc: "BPSC, police, BSSC and teaching" },
              { title: "BPSC", icon: "scale", href: "bihar-exams/bpsc.html", desc: "Prelims, mains and Bihar GK" },
              { title: "Bihar Police", icon: "shield", href: "bihar-exams/bihar-police.html", desc: "Constable, SI and physical tests" },
              { title: "Bihar SSC", icon: "file-text", href: "bihar-exams/bihar-ssc.html", desc: "BSSC examinations and guidance" },
              { title: "Teaching examinations", icon: "graduation-cap", href: "bihar-exams/teaching-exams.html", desc: "TRE, STET, CTET and aptitude" }
            ], { label: "Explore all Bihar exams", href: "bihar-exams/index.html" })}
            ${navGroup("Study Materials", "materials", [
              { title: "All study materials", icon: "book-open", href: "study-materials/index.html", desc: "Every subject in one library" },
              { title: "Indian Polity", icon: "scale", href: "study-materials/subject.html?subject=polity", desc: "Constitution, rights and governance" },
              { title: "History", icon: "landmark", href: "study-materials/subject.html?subject=history", desc: "Ancient to modern India" },
              { title: "Geography", icon: "map", href: "study-materials/subject.html?subject=geography", desc: "Physical, climate and world" },
              { title: "Indian Economy", icon: "chart", href: "study-materials/subject.html?subject=economy", desc: "Growth, inflation and policy" },
              { title: "Bihar General Knowledge", icon: "map-pin", href: "study-materials/subject.html?subject=bihar-gk", desc: "State-focused revision" }
            ], { label: "Browse the full library", href: "study-materials/index.html" })}
            ${navGroupSections("NCERT", "ncert", [
              {
                title: "Classes 1 to 8",
                items: [
                  { title: "Class 1", icon: "book-open", href: "ncert/class.html?class=1", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 2", icon: "book-open", href: "ncert/class.html?class=2", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 3", icon: "book-open", href: "ncert/class.html?class=3", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 4", icon: "book-open", href: "ncert/class.html?class=4", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 5", icon: "book-open", href: "ncert/class.html?class=5", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 6", icon: "book-open", href: "ncert/class.html?class=6", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 7", icon: "book-open", href: "ncert/class.html?class=7", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 8", icon: "book-open", href: "ncert/class.html?class=8", desc: "Digital library · read online or download PDFs" }
                ]
              },
              {
                title: "Classes 9 to 12",
                items: [
                  { title: "Class 9", icon: "book-open", href: "ncert/class.html?class=9", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 10", icon: "book-open", href: "ncert/class.html?class=10", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 11", icon: "book-open", href: "ncert/class.html?class=11", desc: "Digital library · read online or download PDFs" },
                  { title: "Class 12", icon: "book-open", href: "ncert/class.html?class=12", desc: "Digital library · read online or download PDFs" }
                ]
              }
            ], { label: "Open the NCERT library", href: "ncert/index.html" })}
            <li class="nav-item${page === "current-affairs" ? " is-active" : ""}"><a class="nav-link" href="${url("current-affairs/index.html")}">Current Affairs</a></li>
            ${navGroup("Test Series", "quizzes", [
              { title: "All test series", icon: "target", href: "quizzes/index.html", desc: "Daily, subject and exam tests" },
              { title: "Daily quiz", icon: "spark", href: "quizzes/quiz.html?quiz=daily", desc: "A quick mixed warm-up" },
              { title: "General Studies practice", icon: "landmark", href: "quizzes/quiz.html?quiz=general-studies", desc: "Polity, geography, economy and environment" },
              { title: "BPSC practice", icon: "scale", href: "quizzes/quiz.html?quiz=bpsc", desc: "Bihar-focused questions" },
              { title: "Reasoning practice", icon: "brain", href: "quizzes/quiz.html?quiz=reasoning", desc: "Speed and accuracy drills" }
            ], { label: "Browse all test series", href: "quizzes/index.html" })}
            <li class="nav-item${page === "pyqs" ? " is-active" : ""}"><a class="nav-link" href="${url("pyq/index.html")}">PYQs</a></li>
            <li class="nav-item${page === "about" ? " is-active" : ""}"><a class="nav-link" href="${url("about.html")}">About Us</a></li>
          </ul>
        </nav>
        <div class="nav-actions">
          <button class="lang-toggle" type="button" data-lang-toggle aria-pressed="false" aria-label="Switch to Hindi" title="Switch to Hindi" data-no-i18n>
            <span class="lang-toggle__track" aria-hidden="true">
              <span class="lang-toggle__thumb"></span>
              <span class="lang-toggle__opt lang-toggle__opt--en" lang="en">EN</span>
              <span class="lang-toggle__opt lang-toggle__opt--hi" lang="hi">हिं</span>
            </span>
          </button>
          <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch to night mode" title="Switch to night mode">
            <span class="theme-toggle__track" aria-hidden="true">
              <span class="theme-toggle__thumb">
                ${icon("sun", "theme-toggle__icon theme-toggle__icon--sun")}
                ${icon("moon", "theme-toggle__icon theme-toggle__icon--moon")}
              </span>
            </span>
          </button>
          <button class="icon-button" type="button" data-open-search aria-label="Search the website">
            ${icon("search")}
          </button>
          <span id="desktopAuth"></span>
          <button class="icon-button nav-toggle" type="button" id="navToggle" aria-expanded="false" aria-controls="mobileNav" aria-label="Open navigation menu">
            ${icon("menu")}
          </button>
        </div>
      </div>
      <div class="mobile-panel" id="mobileNav" hidden>
        <div class="mobile-panel__inner">
          <div class="mobile-search">
            ${icon("search")}
            <input type="search" id="mobileSearchInput" placeholder="Search exams, subjects and notes..." aria-label="Search the website" autocomplete="off">
          </div>
          <nav aria-label="Mobile navigation">
            <ul class="mobile-nav">
              <li><a class="${page === "home" ? "is-active" : ""}" href="${url("index.html")}">Home</a></li>
              <li>
                <details>
                  <summary class="${page === "bihar" ? "is-active" : ""}">BPSC</summary>
                  <div class="mobile-sub">
                    <a href="${url("bihar-exams/bpsc.html")}">BPSC preparation hub</a>
                    <a href="${url("bihar-exams/bpsc.html#stages")}">Selection stages</a>
                    <a href="${url("bihar-exams/bpsc.html#syllabus")}">Syllabus areas</a>
                    <a href="${url("bihar-exams/bpsc.html#strategy")}">Preparation strategy</a>
                    <a href="${url("study-materials/subject.html?subject=bihar-gk")}">Bihar General Knowledge</a>
                  </div>
                </details>
              </li>
              <li>
                <details>
                  <summary class="${page === "bihar" ? "is-active" : ""}">Bihar Exams</summary>
                  <div class="mobile-sub">
                    <a href="${url("bihar-exams/index.html")}">Bihar exam portal</a>
                    <a href="${url("bihar-exams/bpsc.html")}">BPSC</a>
                    <a href="${url("bihar-exams/bihar-police.html")}">Bihar Police</a>
                    <a href="${url("bihar-exams/bihar-ssc.html")}">Bihar SSC</a>
                    <a href="${url("bihar-exams/teaching-exams.html")}">Teaching exams</a>
                  </div>
                </details>
              </li>
              <li>
                <details>
                  <summary class="${page === "materials" ? "is-active" : ""}">Study Materials</summary>
                  <div class="mobile-sub">
                    <a href="${url("study-materials/index.html")}">All study materials</a>
                    <a href="${url("study-materials/subject.html?subject=polity")}">Indian Polity</a>
                    <a href="${url("study-materials/subject.html?subject=history")}">History</a>
                    <a href="${url("study-materials/subject.html?subject=geography")}">Geography</a>
                    <a href="${url("study-materials/subject.html?subject=economy")}">Indian Economy</a>
                    <a href="${url("study-materials/subject.html?subject=bihar-gk")}">Bihar General Knowledge</a>
                  </div>
                </details>
              </li>
              <li>
                <details>
                  <summary class="${page === "ncert" ? "is-active" : ""}">NCERT</summary>
                  <div class="mobile-sub">
                    <p class="mobile-sub__label">Classes 1 to 8</p>
                    <a href="${url("ncert/class.html?class=1")}">Class 1</a>
                    <a href="${url("ncert/class.html?class=2")}">Class 2</a>
                    <a href="${url("ncert/class.html?class=3")}">Class 3</a>
                    <a href="${url("ncert/class.html?class=4")}">Class 4</a>
                    <a href="${url("ncert/class.html?class=5")}">Class 5</a>
                    <a href="${url("ncert/class.html?class=6")}">Class 6</a>
                    <a href="${url("ncert/class.html?class=7")}">Class 7</a>
                    <a href="${url("ncert/class.html?class=8")}">Class 8</a>
                    <p class="mobile-sub__label">Classes 9 to 12</p>
                    <a href="${url("ncert/class.html?class=9")}">Class 9</a>
                    <a href="${url("ncert/class.html?class=10")}">Class 10</a>
                    <a href="${url("ncert/class.html?class=11")}">Class 11</a>
                    <a href="${url("ncert/class.html?class=12")}">Class 12</a>
                    <a href="${url("ncert/index.html")}">Open the NCERT library</a>
                  </div>
                </details>
              </li>
              <li><a class="${page === "current-affairs" ? "is-active" : ""}" href="${url("current-affairs/index.html")}">Current Affairs</a></li>
              <li>
                <details>
                  <summary class="${page === "quizzes" ? "is-active" : ""}">Test Series</summary>
                  <div class="mobile-sub">
                    <a href="${url("quizzes/index.html")}">All test series</a>
                    <a href="${url("quizzes/quiz.html?quiz=daily")}">Daily quiz</a>
                    <a href="${url("quizzes/quiz.html?quiz=general-studies")}">General Studies practice</a>
                    <a href="${url("quizzes/quiz.html?quiz=bpsc")}">BPSC practice</a>
                    <a href="${url("pyq/index.html")}">Previous year questions</a>
                  </div>
                </details>
              </li>
              <li><a class="${page === "pyqs" ? "is-active" : ""}" href="${url("pyq/index.html")}">PYQs</a></li>
              <li><a class="${page === "about" ? "is-active" : ""}" href="${url("about.html")}">About Us</a></li>
              <li><a href="${url("dashboard/index.html")}">Student dashboard</a></li>
            </ul>
          </nav>
          <div class="mobile-auth" id="mobileAuth"></div>
        </div>
      </div>
    </header>`;

  const footerMarkup = `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand" href="${url("index.html")}" aria-label="Vidhyajan Classes home">
              ${logoSvg}
              <span class="brand__text">
                <span class="brand__name">Vidhyajan</span>
                <span class="brand__sub">Classes</span>
              </span>
            </a>
            <p>Structured, original study resources for Bihar government and other competitive examination aspirants. Learn with clear notes, deliberate practice and official-source verification.</p>
            <a class="footer-official" href="https://www.india.gov.in/" target="_blank" rel="noopener">${icon("external-link")} National Portal of India</a>
            <div class="footer-social" aria-label="Social profiles not yet published">
              <span title="YouTube profile will be added after verification">YT</span>
              <span title="Telegram channel will be added after verification">TG</span>
              <span title="Instagram profile will be added after verification">IG</span>
              <span title="X profile will be added after verification">X</span>
            </div>
            <p class="footer-note">Official social profiles will be listed only after verification.</p>
          </div>
          <div class="footer-col">
            <h2>Explore</h2>
            <ul class="footer-links">
              <li><a href="${url("bihar-exams/bpsc.html")}">BPSC preparation</a></li>
              <li><a href="${url("bihar-exams/index.html")}">Bihar government exams</a></li>
              <li><a href="${url("study-materials/index.html")}">Study materials</a></li>
              <li><a href="${url("current-affairs/index.html")}">Current affairs</a></li>
              <li><a href="${url("quizzes/index.html")}">Test series</a></li>
              <li><a href="${url("pyq/index.html")}">Previous year questions</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2>Learn</h2>
            <ul class="footer-links">
              <li><a href="${url("study-materials/subject.html?subject=general-studies")}">General Studies</a></li>
              <li><a href="${url("study-materials/subject.html?subject=polity")}">Indian Polity</a></li>
              <li><a href="${url("study-materials/subject.html?subject=history")}">History</a></li>
              <li><a href="${url("study-materials/subject.html?subject=geography")}">Geography</a></li>
              <li><a href="${url("study-materials/subject.html?subject=economy")}">Indian Economy</a></li>
              <li><a href="${url("study-materials/subject.html?subject=bihar-gk")}">Bihar General Knowledge</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2>Support</h2>
            <ul class="footer-links">
              <li><a href="${url("about.html")}">About us</a></li>
              <li><a href="${url("contact.html")}">Contact</a></li>
              <li><a href="${url("privacy.html")}">Privacy policy</a></li>
              <li><a href="${url("terms.html")}">Terms and conditions</a></li>
              <li><a href="${url("disclaimer.html")}">Disclaimer</a></li>
              <li><a href="${url("dashboard/index.html")}">Student dashboard</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container footer-bottom__inner">
          <div>
            <p>© <span id="footerYear">2026</span> Vidhyajan Classes. All rights reserved.</p>
            <p class="footer-disclaimer">Educational demonstration platform. Always verify dates, eligibility, vacancies and results on the relevant official government website.</p>
          </div>
          <div class="footer-bottom__links">
            <a href="${url("disclaimer.html")}">Disclaimer</a>
            <a href="${url("privacy.html")}">Privacy</a>
            <a href="${url("terms.html")}">Terms</a>
            <a href="${url("contact.html")}">Corrections</a>
          </div>
        </div>
      </div>
    </footer>`;

  const searchMarkup = `
    <div class="search-modal" id="searchOverlay" hidden>
      <button class="search-modal__backdrop" type="button" data-close-search aria-label="Close search"></button>
      <section class="search-panel" role="dialog" aria-modal="true" aria-labelledby="searchTitle">
        <div class="search-panel__head">
          <div class="search-input-wrap">
            ${icon("search")}
            <input class="search-input" id="globalSearchInput" type="search" placeholder="Search exams, subjects, notes, PYQs or current affairs..." autocomplete="off" aria-label="Search the website">
            <button class="search-clear" type="button" id="searchClear" aria-label="Clear search" hidden>${icon("close")}</button>
          </div>
          <button class="icon-button search-close" type="button" data-close-search aria-label="Close search">${icon("close")}</button>
        </div>
        <div class="search-filters" role="group" aria-label="Filter search results">
          <button class="search-filter" type="button" data-search-type="all" aria-pressed="true">All</button>
          <button class="search-filter" type="button" data-search-type="exam" aria-pressed="false">Exams</button>
          <button class="search-filter" type="button" data-search-type="note" aria-pressed="false">Notes</button>
          <button class="search-filter" type="button" data-search-type="affairs" aria-pressed="false">Current affairs</button>
          <button class="search-filter" type="button" data-search-type="pyq" aria-pressed="false">PYQs</button>
          <button class="search-filter" type="button" data-search-type="quiz" aria-pressed="false">Quizzes</button>
        </div>
        <div class="search-results" id="searchResults" aria-live="polite">
          <div class="search-results__meta"><span>Start typing to search the full library.</span></div>
          <div class="search-empty">
            ${icon("search")}
            <h3>What are you preparing for?</h3>
            <p>Try “polity”, “BPSC”, “current affairs”, “percentage” or “Bihar Police”.</p>
          </div>
        </div>
        <div class="search-foot">
          <span>Press <kbd>/</kbd> to search · <kbd>Esc</kbd> to close</span>
          <span>Content is indexed locally on this device.</span>
        </div>
      </section>
    </div>`;

  function bindNavigation() {
    const navToggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");
    const header = document.getElementById("site-header");

    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        navToggle.innerHTML = icon(isOpen ? "menu" : "close");
        mobileNav.hidden = isOpen;
        document.body.classList.toggle("nav-open", !isOpen);
      });

      mobileNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Open navigation menu");
          navToggle.innerHTML = icon("menu");
          mobileNav.hidden = true;
          document.body.classList.remove("nav-open");
        }
      });
    }

    document.querySelectorAll(".nav-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".nav-item");
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll(".nav-item.is-open").forEach((openItem) => {
          openItem.classList.remove("is-open");
          const btn = openItem.querySelector(".nav-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-item--dropdown")) {
        document.querySelectorAll(".nav-item.is-open").forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".nav-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        document.querySelectorAll(".nav-item.is-open").forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".nav-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
        if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
          navToggle.click();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1120 && navToggle && navToggle.getAttribute("aria-expanded") === "true") {
        navToggle.click();
      }
    });

    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-demo-logout]")) {
        removeStorage("vcUser");
        updateAuthUI();
        toast("Demo session cleared on this device.");
      }
    });

    const mobileSearch = document.getElementById("mobileSearchInput");
    if (mobileSearch) {
      mobileSearch.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          const query = mobileSearch.value.trim();
          if (window.VC && typeof window.VC.openSearch === "function") {
            window.VC.closeMobileNav();
            window.VC.openSearch(query);
          }
        }
      });
    }
  }

  function closeMobileNav() {
    const navToggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
      navToggle.click();
    } else if (mobileNav) {
      mobileNav.hidden = true;
      document.body.classList.remove("nav-open");
    }
  }

  const headerTarget = document.getElementById("site-header");
  if (headerTarget) headerTarget.outerHTML = headerMarkup;
  const footerTarget = document.getElementById("site-footer");
  if (footerTarget) footerTarget.outerHTML = footerMarkup;
  document.body.insertAdjacentHTML("beforeend", searchMarkup);

  function hydrateIcons(scope) {
    (scope || document).querySelectorAll("[data-icon]").forEach((el) => {
      if (el.querySelector("svg")) return;
      el.innerHTML = icon(el.dataset.icon);
    });
  }

  updateAuthUI();
  bindNavigation();
  bindTheme();
  if (window.VC && window.VC.i18n && typeof window.VC.i18n.bindToggle === "function") {
    window.VC.i18n.bindToggle();
  }
  hydrateIcons();

  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  window.VC = Object.assign(window.VC || {}, {
    root,
    page,
    icon,
    icons,
    escapeHtml,
    getStorage,
    setStorage,
    removeStorage,
    getUser,
    initials,
    url,
    toast,
    getTheme,
    applyTheme,
    toggleTheme,
    setTheme: (theme) => applyTheme(theme, true),
    updateAuthUI,
    hydrateIcons,
    closeMobileNav,
    logo: logoSvg
  });
})();
