/* =========================================================
   Vidhyajan Classes — PYQ bank registry
   Collects the original practice sets in js/assessment-data.js
   and the exam-wise previous-year question banks kept under
   data/pyq/<exam>/.
   ========================================================= */

(function () {
  "use strict";

  const registry = (window.VC_PYQ_BANK = window.VC_PYQ_BANK || { exams: {} });
  registry.exams = registry.exams || {};

  registry.addPaper = function (examId, paper) {
    const key = String(examId || "").trim().toLowerCase();
    if (!key || !paper) return;
    registry.exams[key] = registry.exams[key] || { id: key, papers: [] };
    if (!Array.isArray(registry.exams[key].papers)) registry.exams[key].papers = [];
    registry.exams[key].papers.push(paper);
  };

  registry.all = function () {
    const samples = (window.VC_ASSESSMENT && Array.isArray(window.VC_ASSESSMENT.pyqs))
      ? window.VC_ASSESSMENT.pyqs
      : [];
    const banked = Object.keys(registry.exams).reduce((papers, key) => {
      const bank = registry.exams[key];
      if (bank && Array.isArray(bank.papers)) bank.papers.forEach((paper) => papers.push(paper));
      return papers;
    }, []);
    return samples.concat(banked);
  };
})();
