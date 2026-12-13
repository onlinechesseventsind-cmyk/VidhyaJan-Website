/* =========================================================
   Vidhyajan Classes — local student dashboard
   ========================================================= */

(function () {
  "use strict";

  const statsEl = document.getElementById("dashStats");
  if (!statsEl) return;

  const VC = window.VC;
  const html = VC.escapeHtml;
  const notes = window.VC_NOTES || [];
  const assessment = window.VC_ASSESSMENT || { quizzes: [] };
  const user = VC.getUser();

  const completed = (() => {
    const value = VC.getStorage("vcCompletedNotes", []);
    return Array.isArray(value) ? value : [];
  })();
  const bookmarks = (() => {
    const value = VC.getStorage("vcBookmarks", []);
    return Array.isArray(value) ? value : [];
  })();
  const history = (() => {
    const value = VC.getStorage("vcQuizHistory", []);
    return Array.isArray(value) ? value : [];
  })();
  const studyDays = (() => {
    const value = VC.getStorage("vcStudyDays", []);
    return Array.isArray(value) ? value : [];
  })();

  const totalChapters = notes.reduce((sum, subject) => sum + subject.chapters.length, 0);
  const completionPercent = totalChapters ? Math.round((completed.length / totalChapters) * 100) : 0;

  function streak(days) {
    if (!days.length) return 0;
    const set = new Set(days);
    let count = 0;
    const cursor = new Date();
    for (let i = 0; i < 366; i += 1) {
      const key = cursor.toISOString().slice(0, 10);
      if (!set.has(key)) break;
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }

  const greetingEl = document.getElementById("dashGreeting");
  if (greetingEl) {
    const firstName = user && user.name ? String(user.name).trim().split(/\s+/)[0] : "learner";
    greetingEl.textContent = `${greeting()}, ${firstName}.`;
  }

  const subline = document.getElementById("dashSubline");
  if (subline) {
    subline.textContent = user
      ? "This is a local demo account. Your saved progress below is stored in this browser only."
      : "You are using the guest dashboard. Everything below is saved privately in this browser without an account.";
  }

  const actions = document.getElementById("dashActions");
  if (actions) {
    actions.innerHTML = user
      ? `<a class="btn btn--accent" href="${VC.url("study-materials/index.html")}">Continue studying ${VC.icon("arrow-right")}</a>
         <button class="btn btn--outline" type="button" data-demo-logout>${VC.icon("user")} Logout</button>`
      : `<a class="btn btn--accent" href="${VC.url("register.html")}">Create demo account ${VC.icon("arrow-right")}</a>
         <a class="btn btn--outline" href="${VC.url("login.html")}">Login</a>`;
  }

  const statItems = [
    { icon: "check-circle", value: `${completed.length}/${totalChapters}`, label: "Chapters complete" },
    { icon: "bookmark", value: String(bookmarks.length), label: "Bookmarks" },
    { icon: "target", value: String(history.length), label: "Quiz attempts" },
    { icon: "calendar", value: `${streak(studyDays)} day${streak(studyDays) === 1 ? "" : "s"}`, label: "Current streak" }
  ];
  statsEl.innerHTML = statItems.map((item) => `
    <div class="dash-stat">
      <span class="dash-stat__icon">${VC.icon(item.icon)}</span>
      <strong>${html(item.value)}</strong>
      <span>${html(item.label)}</span>
    </div>`).join("");

  const continueEl = document.getElementById("dashContinue");
  const lastLesson = VC.getStorage("vcLastLesson", null);
  if (continueEl) {
    if (lastLesson && lastLesson.href) {
      continueEl.innerHTML = `
        <div class="continue-card">
          <span class="continue-card__icon">${VC.icon("book-open")}</span>
          <div class="continue-card__body">
            <h3>${html(lastLesson.chapter)}</h3>
            <p>${html(lastLesson.subject)} · Last opened on this device</p>
          </div>
          <a class="btn btn--blue btn--sm" href="${VC.url(lastLesson.href)}">Resume ${VC.icon("arrow-right")}</a>
        </div>`;
    } else {
      continueEl.innerHTML = `
        <p class="dash-empty">No chapter has been opened yet. Start with a subject that matches your examination.</p>
        <div class="hero__actions" style="margin-top:0.8rem;">
          <a class="btn btn--blue btn--sm" href="${VC.url("study-materials/subject.html?subject=polity")}">Open Indian Polity</a>
          <a class="btn btn--outline btn--sm" href="${VC.url("study-materials/index.html")}">Browse subjects</a>
        </div>`;
    }
  }

  const bookmarkCount = document.getElementById("dashBookmarkCount");
  if (bookmarkCount) bookmarkCount.textContent = `${bookmarks.length} saved`;

  const bookmarkEl = document.getElementById("dashBookmarks");
  function renderBookmarks() {
    if (!bookmarkEl) return;
    if (!bookmarks.length) {
      bookmarkEl.innerHTML = `<p class="dash-empty">No bookmarks yet. Open any chapter and use the Bookmark button to save it here.</p>`;
      return;
    }
    bookmarkEl.innerHTML = `<div class="bookmark-list">${bookmarks.map((item) => `
      <div class="bookmark-row" data-bookmark-id="${html(item.id)}">
        <span class="bookmark-row__icon">${VC.icon("bookmark")}</span>
        <div class="bookmark-row__body">
          <a href="${VC.url(item.href)}">${html(item.title)}</a>
          <span>${html(item.subject)}</span>
        </div>
        <button class="bookmark-remove" type="button" data-remove-bookmark="${html(item.id)}" aria-label="Remove bookmark for ${html(item.title)}">${VC.icon("trash")}</button>
      </div>`).join("")}</div>`;
  }
  renderBookmarks();

  if (bookmarkEl) {
    bookmarkEl.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-bookmark]");
      if (!button) return;
      const id = button.dataset.removeBookmark;
      const list = VC.getStorage("vcBookmarks", []);
      const updated = (Array.isArray(list) ? list : []).filter((item) => item.id !== id);
      VC.setStorage("vcBookmarks", updated);
      const row = bookmarkEl.querySelector(`[data-bookmark-id="${CSS.escape(id)}"]`);
      if (row) row.remove();
      if (bookmarkCount) bookmarkCount.textContent = `${updated.length} saved`;
      if (!updated.length) renderBookmarks();
      VC.toast("Bookmark removed from this device.");
    });
  }

  const historyEl = document.getElementById("dashHistory");
  if (historyEl) {
    if (!history.length) {
      historyEl.innerHTML = `
        <p class="dash-empty">No quiz result has been saved yet. Attempt the daily mixed quiz to create your first local record.</p>
        <div class="hero__actions" style="margin-top:0.8rem;">
          <a class="btn btn--blue btn--sm" href="${VC.url("quizzes/quiz.html?quiz=daily")}">Start the daily quiz</a>
        </div>`;
    } else {
      historyEl.innerHTML = `<div class="history-list">${history.slice(0, 5).map((item) => {
        const date = item.date ? new Date(item.date) : null;
        const dateText = date && !Number.isNaN(date.getTime())
          ? date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
          : "Saved attempt";
        return `
          <div class="history-row">
            <div class="history-row__body">
              <a href="${VC.url(`quizzes/quiz.html?quiz=${item.id}`)}">${html(item.title)}</a>
              <span>${html(dateText)} · ${html(item.mode || "practice")} mode · ${item.correct}/${item.total}</span>
            </div>
            <span class="history-score">${item.percent}%</span>
          </div>`;
      }).join("")}</div>`;
    }
  }

  const progressEl = document.getElementById("dashProgress");
  if (progressEl) {
    const featured = ["polity", "history", "geography", "bihar-gk", "economy", "reasoning"];
    const items = featured
      .map((id) => notes.find((subject) => subject.id === id))
      .filter(Boolean)
      .map((subject) => {
        const done = subject.chapters.filter((chapter) => completed.includes(`${subject.id}:${chapter.id}`)).length;
        const pct = subject.chapters.length ? Math.round((done / subject.chapters.length) * 100) : 0;
        return `
          <div class="progress-item">
            <div class="progress-item__head">
              <strong>${html(subject.title)}</strong>
              <span>${done}/${subject.chapters.length}</span>
            </div>
            <div class="progress-item__bar"><span style="width:${pct}%"></span></div>
          </div>`;
      });
    progressEl.innerHTML = items.join("") + `
      <div class="progress-item">
        <div class="progress-item__head">
          <strong>Overall library</strong>
          <span>${completionPercent}%</span>
        </div>
        <div class="progress-item__bar"><span style="width:${completionPercent}%"></span></div>
      </div>`;
  }

  const targetsEl = document.getElementById("dashTargets");
  const today = new Date().toISOString().slice(0, 10);
  const targetStore = VC.getStorage("vcDailyTargets", {});
  const targetState = targetStore && typeof targetStore === "object" ? targetStore : {};
  const savedTargets = Array.isArray(targetState[today]) ? targetState[today] : [];
  const targetOptions = [
    { id: "read", label: "Read one study chapter" },
    { id: "quiz", label: "Attempt one practice test" },
    { id: "affairs", label: "Revise one current-affairs explainer" },
    { id: "review", label: "Review yesterday's mistakes" }
  ];
  if (targetsEl) {
    targetsEl.innerHTML = targetOptions.map((target) => `
      <label class="target-row">
        <input type="checkbox" value="${target.id}" ${savedTargets.includes(target.id) ? "checked" : ""}>
        <span>${target.label}</span>
      </label>`).join("");
    targetsEl.addEventListener("change", () => {
      const checked = Array.from(targetsEl.querySelectorAll("input:checked")).map((input) => input.value);
      const latest = VC.getStorage("vcDailyTargets", {});
      const store = latest && typeof latest === "object" ? latest : {};
      store[today] = checked;
      VC.setStorage("vcDailyTargets", store);
      VC.toast("Today's targets updated.");
    });
  }

  const weeklyEl = document.getElementById("dashWeekly");
  if (weeklyEl) {
    const lastSeven = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toISOString().slice(0, 10);
      lastSeven.push({ key, active: studyDays.includes(key) });
    }
    const activeDays = lastSeven.filter((day) => day.active).length;
    const weeklyPercent = Math.round((activeDays / 7) * 100);
    weeklyEl.innerHTML = `
      <h2>Weekly study goal</h2>
      <p>Study on at least five days this week. Days are recorded when you open a chapter or finish a quiz.</p>
      <div class="weekly-goal__bar"><span style="width:${weeklyPercent}%"></span></div>
      <div class="weekly-goal__meta"><span>${activeDays} of 7 days active</span><span>${weeklyPercent}%</span></div>`;
  }

  const recommendEl = document.getElementById("dashRecommend");
  if (recommendEl) {
    const recommendations = [];
    if (!lastLesson) {
      recommendations.push(["Open Indian Polity notes", "study-materials/subject.html?subject=polity", "book-open"]);
    } else {
      recommendations.push([`Continue ${lastLesson.subject}`, lastLesson.href, "book-open"]);
    }
    if (!history.length) {
      recommendations.push(["Try the daily mixed quiz", "quizzes/quiz.html?quiz=daily", "target"]);
    } else {
      recommendations.push(["Retry a practice test", "quizzes/index.html", "target"]);
    }
    recommendations.push(["Read a current-affairs explainer", "current-affairs/index.html", "newspaper"]);
    recommendations.push(["Check the exam catalogue", "exams/index.html", "landmark"]);
    recommendations.push(["Review official PYQ sources", "pyq/index.html", "external-link"]);
    recommendEl.innerHTML = recommendations.map(([label, href, icon]) =>
      `<a class="recommend-row" href="${VC.url(href)}">${VC.icon(icon)} ${html(label)}</a>`
    ).join("");
  }

  const noticeEl = document.getElementById("dashAccountNotice");
  if (noticeEl) {
    if (!user) {
      noticeEl.innerHTML = `
        <div class="dash-guest">
          ${VC.icon("info")}
          <span>This dashboard works without an account. <a href="${VC.url("login.html")}">Login</a> or <a href="${VC.url("register.html")}">register</a> only to personalise the greeting; no password is sent anywhere.</span>
        </div>`;
    } else {
      noticeEl.innerHTML = `
        <div class="dash-guest">
          ${VC.icon("check-circle")}
          <span>Signed in as <strong>${html(user.name)}</strong> (local demo).<br>Data is limited to this browser and can be cleared at any time.</span>
        </div>`;
    }
  }
})();
