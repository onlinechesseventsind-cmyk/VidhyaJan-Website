/* =========================================================
   Vidhyajan Classes — global language engine (English / Hindi)
   ---------------------------------------------------------
   - One site-wide language, persisted in localStorage as "vcLang".
   - English is the source language in the HTML/JS/data files.
   - Hindi dictionaries and dynamic pattern rules live in
     js/i18n/locales/hi/*.js and register themselves here.
   - Static and dynamically rendered text, placeholders, titles,
     aria-labels, alt text and meta descriptions are translated
     automatically. New DOM is handled by a MutationObserver.
   - Pages with language-specific data (notes, bilingual PYQs)
     listen for "vc:languagechange" and re-render their content.
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "vcLang";
  const SUPPORTED = ["en", "hi"];
  const documentElement = document.documentElement;

  const catalogs = { en: Object.create(null), hi: Object.create(null) };
  const rules = { en: [], hi: [] };
  const textState = new WeakMap();
  const attrState = new WeakMap();

  const SKIP_SELECTOR = "script, style, noscript, code, pre, svg, [translate='no'], [data-no-i18n], .notranslate";
  const ATTR_NAMES = ["placeholder", "aria-label", "title", "alt"];
  const ATTR_SELECTOR = "[placeholder], [aria-label], [title], [alt], meta[name='description'], input[type='submit'][value], input[type='button'][value], input[type='reset'][value]";

  const TOGGLE_COPY = {
    en: { toHi: "Switch to Hindi", toEn: "Switch to English" },
    hi: { toHi: "हिंदी में बदलें", toEn: "अंग्रेज़ी में बदलें" }
  };

  function normalizeLang(value) {
    return value === "hi" ? "hi" : "en";
  }

  function readStoredLang() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "hi" || stored === "en" ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function persistLang(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* Storage can be unavailable in private or restricted contexts. */
    }
  }

  const initialLang = normalizeLang(
    readStoredLang() || documentElement.getAttribute("data-lang") || documentElement.getAttribute("lang")
  );
  let lang = initialLang;
  let observer = null;
  let started = false;

  function normalizeText(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  /**
   * Register a locale dictionary and optional dynamic pattern rules.
   * Called by js/i18n/locales/<lang>/<domain>.js files.
   */
  function register(targetLang, payload) {
    const code = normalizeLang(targetLang);
    if (!payload || typeof payload !== "object") return;
    const strings = payload.strings || {};
    Object.keys(strings).forEach((source) => {
      const key = normalizeText(source);
      const value = strings[source];
      if (key && typeof value === "string" && value) catalogs[code][key] = value;
    });
    if (Array.isArray(payload.rules)) {
      payload.rules.forEach((rule) => {
        if (!rule || !(rule.pattern instanceof RegExp)) return;
        rules[code].push(rule);
      });
    }
  }

  function applyRule(text, rule) {
    rule.pattern.lastIndex = 0;
    if (!rule.pattern.test(text)) return null;
    rule.pattern.lastIndex = 0;
    let output;
    if (typeof rule.replace === "function") output = rule.replace(text);
    else output = text.replace(rule.pattern, rule.replacement);
    if (typeof output !== "string" || !output) return null;
    return output === text ? null : output;
  }

  function translatePhrase(text, targetLang, depth) {
    const table = catalogs[targetLang];
    if (hasOwn(table, text)) return table[text];

    const list = rules[targetLang];
    for (let index = 0; index < list.length; index += 1) {
      const result = applyRule(text, list[index]);
      if (result !== null) return result;
    }

    const level = depth || 0;
    if (level < 3 && / [·•+] /.test(text)) {
      const pieces = text.split(/( [·•+] )/);
      let changed = false;
      const mapped = pieces.map((piece, index) => {
        if (index % 2 === 1) return piece;
        const trimmed = piece.trim();
        if (!trimmed || /^\d+$/.test(trimmed)) return trimmed;
        const translated = translatePhrase(trimmed, targetLang, level + 1);
        if (translated !== null) {
          changed = true;
          return translated;
        }
        return trimmed;
      });
      if (changed) return mapped.join("");
    }

    if (level >= 1 && level < 4 && /, /.test(text)) {
      const parts = text.split(", ");
      const mapped = parts.map((part) => {
        const trimmed = part.trim();
        if (!trimmed) return null;
        return translatePhrase(trimmed, targetLang, level + 1);
      });
      if (mapped.every((part) => part !== null)) return mapped.join(", ");
    }

    return null;
  }

  /**
   * Translate a complete plain string into the active (or requested) language.
   * Useful for dynamic titles, native confirm/alert copy and search indexing.
   */
  function translateText(value, targetLang) {
    const raw = String(value == null ? "" : value);
    const target = normalizeLang(targetLang || lang);
    if (target === "en") return raw;
    const key = normalizeText(raw);
    if (!key) return raw;
    const translated = translatePhrase(key, target, 0);
    return translated == null ? raw : translated;
  }

  /** Translate a phrase (often a template containing {placeholders}). */
  function t(value, vars) {
    let output = translateText(value, lang);
    if (vars && typeof vars === "object") {
      output = output.replace(/\{(\w+)\}/g, (match, name) =>
        hasOwn(vars, name) && vars[name] != null ? String(vars[name]) : match
      );
    }
    return output;
  }

  function leadingWhitespace(raw) {
    return (raw.match(/^\s*/) || [""])[0];
  }

  function trailingWhitespace(raw) {
    return (raw.match(/\s*$/) || [""])[0];
  }

  function applyToRaw(raw, targetLang) {
    const normalized = normalizeText(raw);
    if (!normalized) return raw;
    const translated = translatePhrase(normalized, targetLang, 0);
    if (translated === null || translated === normalized) return raw;
    return leadingWhitespace(raw) + translated + trailingWhitespace(raw);
  }

  function isSkipped(node) {
    const element = node && node.nodeType === 1 ? node : node && node.parentElement;
    if (!element || typeof element.closest !== "function") return true;
    return Boolean(element.closest(SKIP_SELECTOR));
  }

  function processTextNode(node, force) {
    if (!node || node.nodeType !== 3 || isSkipped(node)) return;
    // Textarea content is user/input state, but its placeholder and labels
    // still need translation through processAttribute().
    if (node.parentElement && node.parentElement.closest("textarea")) return;
    const current = node.nodeValue || "";
    if (!normalizeText(current)) return;

    const record = textState.get(node);
    let source;
    if (record && current === record.last) {
      if (!force) return;
      source = record.source;
    } else {
      source = current;
    }

    const next = lang === "hi" ? applyToRaw(source, "hi") : source;
    textState.set(node, { source, last: next });
    if (current !== next) node.nodeValue = next;
  }

  function attrsFor(element) {
    const attrs = [];
    if (element.tagName === "META" && (element.getAttribute("name") || "").toLowerCase() === "description") {
      if (element.hasAttribute("content")) attrs.push("content");
      return attrs;
    }
    if (element.tagName === "INPUT" && /^(submit|button|reset)$/i.test(element.type || "") && element.hasAttribute("value")) {
      attrs.push("value");
    }
    ATTR_NAMES.forEach((name) => {
      if (element.hasAttribute(name)) attrs.push(name);
    });
    return attrs;
  }

  function processAttribute(element, name, force) {
    if (!element || element.nodeType !== 1 || isSkipped(element)) return;
    if (name === "content" && !(element.tagName === "META" && (element.getAttribute("name") || "").toLowerCase() === "description")) return;
    if (name === "value" && !(element.tagName === "INPUT" && /^(submit|button|reset)$/i.test(element.type || ""))) return;
    if (ATTR_NAMES.indexOf(name) === -1 && name !== "content" && name !== "value") return;

    const current = element.getAttribute(name);
    if (current == null || !normalizeText(current)) return;

    let records = attrState.get(element);
    if (!records) {
      records = Object.create(null);
      attrState.set(element, records);
    }
    const record = records[name];
    let source;
    if (record && current === record.last) {
      if (!force) return;
      source = record.source;
    } else {
      source = current;
    }

    const next = lang === "hi" ? applyToRaw(source, "hi") : source;
    records[name] = { source, last: next };
    if (current !== next) element.setAttribute(name, next);
  }

  function collectAttributeElements(root) {
    const list = [];
    if (root.nodeType === 1 && root.matches && root.matches(ATTR_SELECTOR)) list.push(root);
    if (root.querySelectorAll) {
      root.querySelectorAll(ATTR_SELECTOR).forEach((element) => list.push(element));
    }
    return list;
  }

  function translateElementTree(root, force) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root, force);
      return;
    }
    if (root.nodeType !== 1) return;
    if (isSkipped(root)) return;

    collectAttributeElements(root).forEach((element) => {
      if (isSkipped(element)) return;
      attrsFor(element).forEach((name) => processAttribute(element, name, force));
    });

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      processTextNode(node, force);
      node = walker.nextNode();
    }
  }

  function translateDocument(force) {
    translateElementTree(document.documentElement, force);
  }

  function handleMutations(mutations) {
    if (!started) return;
    mutations.forEach((mutation) => {
      if (mutation.type === "childList") {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 3) processTextNode(node, false);
          else if (node.nodeType === 1) translateElementTree(node, false);
        });
      } else if (mutation.type === "characterData") {
        processTextNode(mutation.target, false);
      } else if (mutation.type === "attributes") {
        processAttribute(mutation.target, mutation.attributeName, false);
      }
    });
  }

  function syncLanguageUI() {
    const copy = TOGGLE_COPY[lang];
    const isHindi = lang === "hi";
    const label = isHindi ? copy.toEn : copy.toHi;
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(isHindi));
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.dataset.lang = lang;
    });
    document.querySelectorAll("[data-lang-label]").forEach((element) => {
      const key = element.dataset.langLabel;
      const labels = { en: "English", hi: "हिंदी" };
      element.textContent = labels[key] || labels.en;
    });
  }

  function syncDocumentLanguage() {
    documentElement.setAttribute("lang", lang);
    documentElement.setAttribute("data-lang", lang);
    documentElement.classList.remove("i18n-pending");
  }

  function applyLanguage(nextLang, options) {
    const settings = options || {};
    const next = normalizeLang(nextLang);
    const previous = lang;
    lang = next;
    if (settings.persist !== false) persistLang(lang);
    syncDocumentLanguage();
    if (started) {
      translateDocument(true);
      syncLanguageUI();
    }
    if (previous !== lang && settings.silent !== true) {
      document.dispatchEvent(new CustomEvent("vc:languagechange", {
        detail: { lang, previous, source: settings.source || "ui" }
      }));
    }
    return lang;
  }

  function setLang(nextLang) {
    return applyLanguage(nextLang, { persist: true, source: "ui" });
  }

  function toggleLang() {
    return setLang(lang === "hi" ? "en" : "hi");
  }

  function getLang() {
    return lang;
  }

  function bindLanguageToggle() {
    const buttons = document.querySelectorAll("[data-lang-toggle]");
    buttons.forEach((button) => {
      if (button.dataset.langBound === "true") return;
      button.dataset.langBound = "true";
      button.addEventListener("click", toggleLang);
    });
    syncLanguageUI();
  }

  function start() {
    if (started) return;
    started = true;
    syncDocumentLanguage();
    observer = new MutationObserver(handleMutations);
    observer.observe(documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "aria-label", "title", "alt", "content", "value"]
    });
    translateDocument(true);
    syncLanguageUI();
    bindLanguageToggle();
    document.dispatchEvent(new CustomEvent("vc:i18nready", { detail: { lang } }));
  }

  // Keep language in sync across tabs/windows.
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    applyLanguage(normalizeLang(event.newValue), { persist: false, silent: false, source: "storage" });
  });

  // Reflect the pre-paint language immediately, even before dictionaries load.
  documentElement.setAttribute("lang", lang);
  documentElement.setAttribute("data-lang", lang);

  window.VC_I18N_REGISTER = register;

  const api = {
    storageKey: STORAGE_KEY,
    supported: SUPPORTED.slice(),
    register,
    getLang,
    lang: getLang,
    setLang,
    toggleLang,
    t,
    translate: translateText,
    translateText,
    bindToggle: bindLanguageToggle,
    syncUI: syncLanguageUI,
    catalog: catalogs,
    rules,
    start,
    get started() {
      return started;
    },
    _normalizeText: normalizeText
  };

  window.VC = Object.assign(window.VC || {}, {
    i18n: api,
    getLang,
    lang: getLang,
    setLang,
    toggleLang,
    t,
    translateText
  });

  // Deferred locale scripts execute in order before DOMContentLoaded, when
  // document.readyState is already "interactive". Wait for DOMContentLoaded
  // (not just "loading") so every dictionary and page script has registered
  // before the first full-page translation pass.
  if (document.readyState === "complete") {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
  window.addEventListener("load", () => {
    if (!started) start();
  }, { once: true });
})();
