/* =========================================================
   Vidhyajan Classes — NCERT digital library URL manager
   Builds jsDelivr and raw.githubusercontent.com URLs from the
   repository config and resolves Class -> Subject -> Chapter.
   Files above jsDelivr's 20 MB limit are served from the raw
   GitHub host first, with jsDelivr kept as a fallback.
   ========================================================= */

(function () {
  "use strict";

  const data = window.VC_NCERT || {};
  const library = data.library || { classes: {} };
  const DEFAULT_LIMIT = 20 * 1024 * 1024;

  function encodePath(parts) {
    return parts.map((part) => encodeURIComponent(String(part))).join("/");
  }

  function getClass(classId) {
    if (!library.classes) return null;
    return library.classes[String(classId)] || null;
  }

  function getClasses() {
    return Object.values(library.classes || {});
  }

  function getSubject(classId, subjectId) {
    const entry = getClass(classId);
    if (!entry) return null;
    const wanted = String(subjectId || "").toLowerCase();
    return (
      entry.subjects.find(
        (subject) => subject.id.toLowerCase() === wanted || subject.folder.toLowerCase() === wanted
      ) || null
    );
  }

  function isExternalSubject(subject) {
    return Boolean(subject && subject.href && !(Array.isArray(subject.chapters) && subject.chapters.length));
  }

  function getChapter(subject, file) {
    if (!subject) return null;
    const wanted = String(file || "");
    return (
      subject.chapters.find((chapter) => chapter.file === wanted) ||
      subject.chapters.find((chapter) => chapter.file.toLowerCase() === wanted.toLowerCase()) ||
      null
    );
  }

  function buildUrls(entry, subject, chapter) {
    const repo = (entry && entry.repo) || library.repo;
    const branch = (entry && entry.branch) || library.branch || "main";
    const jsdelivrBase = (library.jsdelivrBase || "https://cdn.jsdelivr.net/gh").replace(/\/$/, "");
    const rawBase = (library.rawBase || "https://raw.githubusercontent.com").replace(/\/$/, "");
    const path = encodePath([entry.root, subject.folder, chapter.file]);
    return {
      jsdelivr: `${jsdelivrBase}/${repo}@${branch}/${path}`,
      raw: `${rawBase}/${repo}/${branch}/${path}`
    };
  }

  function pagesHref(classId) {
    return `class.html?class=${encodeURIComponent(classId)}`;
  }

  function chaptersHref(classId, subjectId) {
    return `chapters.html?class=${encodeURIComponent(classId)}&subject=${encodeURIComponent(subjectId)}`;
  }

  function readerHref(classId, subjectId, file) {
    return `reader.html?class=${encodeURIComponent(classId)}&subject=${encodeURIComponent(subjectId)}&file=${encodeURIComponent(file)}`;
  }

  function resolve(classId, subjectId, file) {
    const entry = getClass(classId);
    if (!entry) return null;
    const subject = getSubject(classId, subjectId);
    if (!subject) return null;
    const chapter = getChapter(subject, file);
    if (!chapter) return null;

    const urls = buildUrls(entry, subject, chapter);
    const limit = Number(library.jsdelivrMaxBytes) || DEFAULT_LIMIT;
    const overLimit = Number(chapter.size) > limit;
    return {
      classId: entry.id,
      classEntry: entry,
      subject,
      chapter,
      urls,
      overLimit,
      primary: overLimit ? urls.raw : urls.jsdelivr,
      mirror: overLimit ? urls.jsdelivr : urls.raw,
      downloadName: `Class-${entry.id}_${subject.folder}_${chapter.file}`,
      classHref: pagesHref(entry.id),
      chaptersHref: chaptersHref(entry.id, subject.id),
      readerHref: readerHref(entry.id, subject.id, chapter.file)
    };
  }

  function subjectSummary(subject) {
    const list = (subject && subject.chapters) || [];
    return {
      total: list.length,
      chapters: list.filter((chapter) => !chapter.kind || chapter.kind === "chapter").length,
      prelims: list.filter((chapter) => chapter.kind === "prelims").length,
      extras: list.filter((chapter) => chapter.kind && chapter.kind !== "prelims" && chapter.kind !== "chapter").length,
      pages: list.reduce((sum, chapter) => sum + (Number(chapter.pages) || 0), 0)
    };
  }

  function classSummary(entry) {
    const subjects = (entry && entry.subjects) || [];
    return {
      subjects: subjects.length,
      files: subjects.reduce((sum, subject) => sum + ((subject && subject.chapters) || []).length, 0),
      links: subjects.filter(isExternalSubject).length,
      chapters: subjects.reduce((sum, subject) => sum + subjectSummary(subject).chapters, 0)
    };
  }

  function formatBytes(bytes) {
    const value = Number(bytes) || 0;
    if (value >= 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`;
    if (value >= 1024) return `${Math.round(value / 1024)} KB`;
    return `${value} B`;
  }

  function plural(count, singular, pluralForm) {
    return `${count} ${count === 1 ? singular : pluralForm || `${singular}s`}`;
  }

  function summaryLine(subject) {
    const summary = subjectSummary(subject);
    const extras = ((subject && subject.chapters) || []).filter(
      (chapter) => chapter.kind && chapter.kind !== "prelims" && chapter.kind !== "chapter"
    );
    const parts = [plural(summary.chapters, "chapter")];
    extras.forEach((chapter) => parts.push(chapter.label.toLowerCase()));
    if (summary.prelims) parts.push("prelims");
    return parts.join(" + ");
  }

  window.VC_NCERT_URLS = {
    library,
    getClasses,
    getClass,
    getSubject,
    isExternalSubject,
    getChapter,
    resolve,
    buildUrls,
    href: {
      classPage: pagesHref,
      chapters: chaptersHref,
      reader: readerHref
    },
    summary: {
      subject: subjectSummary,
      class: classSummary
    },
    summaryLine,
    formatBytes,
    plural
  };
})();
