# Vidhyajan Classes

A premium, multi-page study platform for **UPSC** and **Bihar government examination** aspirants, built with **HTML5, CSS3 and vanilla JavaScript** only. There is no framework, build step, bundler, database or backend.

The site is an educational demonstration. It provides original study notes, sample practice tests, curated current-affairs explainers and official-source links. It deliberately does **not** invent notifications, vacancies, cut-offs, results, testimonials, awards or downloadable PDFs.

---

## Quick start

### Option 1 — VS Code Live Server

1. Open the project folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site opens at a local address such as `http://127.0.0.1:5500/`.

### Option 2 — any simple static server

From the project root:

```bash
npx serve .
# or
npx http-server . -p 5500
```

Then open the printed local URL. Opening `index.html` directly from the file system mostly works too, but a local server is recommended so that all relative paths, query parameters and browser storage behave consistently.

No install, compilation, API key or environment variable is required.

---

## Site map

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage: hero search, exam filters, subject library, notification watch, current affairs, quiz spotlight and PYQ preview |
| `upsc/index.html` | UPSC preparation hub |
| `upsc/syllabus.html` | UPSC stages, papers and indicative pattern |
| `upsc/prelims.html` | Prelims study loop, GS I and CSAT guidance |
| `upsc/mains.html` | Mains answer writing, GS papers, essay and ethics |
| `upsc/subjects.html` | Subject-wise UPSC study links |
| `bihar-exams/index.html` | Bihar examination portal |
| `bihar-exams/bpsc.html` | BPSC guidance |
| `bihar-exams/bihar-police.html` | Constable and sub-inspector guidance |
| `bihar-exams/bihar-ssc.html` | BSSC Inter Level and Graduate Level guidance |
| `bihar-exams/teaching-exams.html` | TRE, STET and CTET guidance |
| `exams/index.html` | Filterable catalogue of 15 examination pathways |
| `exams/detail.html?exam=<id>` | Generic exam detail page for SSC, railway, banking and other-state entries |
| `study-materials/index.html` | Searchable subject library |
| `study-materials/subject.html?subject=<id>&chapter=<id>` | Full notes reader |
| `quizzes/index.html` | Filterable practice-test catalogue |
| `quizzes/quiz.html?quiz=<id>` | Quiz runner with practice/exam modes, timer, palette and results |
| `pyq/index.html?paper=<id>` | PYQ practice library with filters and answer reveal |
| `current-affairs/index.html?article=<id>` | Current-affairs archive and article dialog |
| `dashboard/index.html` | Local dashboard for progress, bookmarks, quiz history and daily targets |
| `login.html` | Local demo login |
| `register.html` | Local demo account creation |
| `about.html` | Mission, values, content standards and limitations |
| `contact.html` | Local correction-message builder (no email is sent) |
| `privacy.html` | Privacy notice |
| `terms.html` | Terms and conditions |
| `disclaimer.html` | Official-verification disclaimer |

---

## Features

### Study experience
- 16 subject libraries with chapter-wise notes and revision points.
- Chapter navigation, previous/next chapter links, contents drawer and reading progress.
- Reading text-size controls and light/dark reading themes.
- Bookmarks, completion tracking and a “continue where you left off” record.
- Print-friendly notes layout using the browser print dialog.
- Genuine Hindi translations for selected chapters. The Hindi option is **disabled** where a complete translation does not exist; no machine placeholder text is used.

### Practice
- 8 original sample quizzes across daily, UPSC, BPSC, Bihar Police, mathematics, reasoning, English and general knowledge.
- Practice mode shows the answer and explanation immediately; exam mode withholds feedback until submission.
- Countdown timer, question palette, answered/unanswered state and submission confirmation.
- Result screen with score, correct/wrong/skipped counts, time taken and a full review.
- 7 sample PYQ practice sets with exam, year, subject and type filters, expandable questions and answer reveal.
- Official previous-paper and source links rather than fabricated files.

### Discovery and personalisation
- Global search overlay with type filters across exams, notes, current affairs, PYQs, quizzes and pages.
- Exam catalogue filters: UPSC, Bihar, Central, Railways, Banking, Teaching and other states.
- Current-affairs category filters, date sorting and deep-linkable article dialogs.
- Local dashboards for guest users and demo accounts.
- Daily target checklist, weekly study-day goal and subject progress bars.
- Demo authentication that personalises the greeting but never stores or transmits a password.

### Accessibility and responsiveness
- Skip link, visible focus states, semantic landmarks and labelled controls.
- Keyboard support for search (`/` to open, `Esc` to close), navigation dropdowns and dialogs.
- Responsive layouts tested at approximately 360, 390, 768, 1024 and 1440 px.
- `prefers-reduced-motion` support for reveal animations.
- No third-party analytics, advertising trackers or fonts beyond Google Fonts.

---

## Project structure

```text
.
├── index.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── disclaimer.html
├── login.html
├── register.html
├── assets/
│   └── images/
│       ├── favicon.svg
│       └── hero-education.svg
├── css/
│   ├── style.css          # Tokens, reset, base typography and layout primitives
│   ├── components.css     # Header, footer, navigation, buttons, cards, search, forms
│   ├── pages.css          # Page-specific layouts
│   └── responsive.css     # Breakpoint adjustments
├── js/
│   ├── data.js            # Exam catalogue, notification watch, current affairs
│   ├── notes-data.js      # All subjects, chapters and selected Hindi translations
│   ├── assessment-data.js # Sample quizzes and PYQ practice sets
│   ├── exam-data.js       # Generic exam detail content
│   ├── components.js      # Icons, header/footer, search markup, storage and UI helpers
│   ├── search.js          # Global search index and interaction
│   ├── main.js            # Homepage, exam catalogue, materials index and shared UI
│   ├── notes.js           # Notes reader
│   ├── quizzes.js         # Practice-test catalogue
│   ├── quiz.js            # Quiz runner and local result history
│   ├── pyq.js             # PYQ filters and answer reveal
│   ├── affairs.js         # Current-affairs filters and article dialog
│   ├── dashboard.js       # Local progress dashboard
│   ├── auth.js            # Demo login/register behaviour
│   ├── contact.js         # Local correction-message builder
│   └── exam-detail.js     # Generic exam detail renderer
├── exams/
├── upsc/
├── bihar-exams/
├── study-materials/
├── current-affairs/
├── pyq/
├── quizzes/
└── dashboard/
```

Every page declares its relative path and active section on the `<body>` element:

```html
<body data-root=".." data-page="quizzes">
```

Shared scripts resolve links with `VC.url(...)`, so the same header and footer work from the root and from subdirectories.

---

## Editing content

### Exams, notification watch and current affairs
Edit `js/data.js`:

- `exams` — catalogue cards. Keep `href` pointed at a real internal hub or `exams/detail.html?exam=<id>`.
- `updates` — official-source verification pointers. Do not turn these into invented live notices.
- `currentAffairs` — article title, category, summary, sections, examination relevance, published date and source.

### Notes
Edit `js/notes-data.js`. Each subject has an `id`, title, description, icon and chapters. A chapter may include a `hi` object with `title`, `summary`, `sections` and `points`.

If you add a partial Hindi translation, do not leave the Hindi button enabled. The reader enables it only when `chapter.hi.sections` exists and is non-empty.

### Quizzes and PYQs
Edit `js/assessment-data.js`:

- Each quiz needs `id`, `title`, `subtitle`, `category`, `icon`, `duration` (seconds), `level`, `description` and `questions`.
- Each question needs a unique `id`, `q`, four `options`, a zero-based `answer`, `explanation`, `subject`, `topic`, `exam` and `difficulty`.
- Keep all sample material clearly labelled as original practice, never as an official paper.

### Generic exam pages
Edit `js/exam-data.js`. Each entry supplies overview, status notice, official source, eligibility, selection stages, pattern rows, syllabus areas, study links and strategy.

### Design tokens
Edit the CSS custom properties at the top of `css/style.css`. The palette used throughout is:

| Token | Value |
| --- | --- |
| Navy | `#142B4A` |
| Royal Blue | `#2457A7` |
| Saffron | `#F39A36` |
| Off-white | `#F7F9FC` |
| Card white | `#FFFFFF` |
| Text | `#17243A` |
| Muted | `#697586` |
| Green | `#198754` |

Fonts are Inter, Poppins and Noto Sans Devanagari, loaded from Google Fonts.

---

## Local data and privacy

The site uses `localStorage` only. There is no server-side account, database, analytics pipeline or message inbox.

| Key | Contents |
| --- | --- |
| `vcUser` | Demo display name, email and timestamp |
| `vcDemoAccounts` | Demo names and emails created on this device (no passwords) |
| `vcBookmarks` | Bookmarked chapters |
| `vcCompletedNotes` | Completed chapter identifiers |
| `vcLastLesson` | Last opened chapter, used for the continue card |
| `vcReaderSettings` | Text size, reading theme and preferred language |
| `vcQuizHistory` | Last 25 quiz results |
| `vcLastQuiz` | Most recent quiz result |
| `vcStudyDays` | Dates on which a chapter was opened or a quiz completed |
| `vcDailyTargets` | Per-day target checklist selections |

Clear site data in the browser to remove everything. Logging out removes only the demo session.

Passwords are validated in the form for interface realism but are **never stored or sent anywhere**. Do not enter a real or reused password.

---

## Honest limitations

This is a static front-end demonstration, not a coaching institute, government portal or production learning platform.

- **No backend:** login, registration, contact and password recovery are local interface demonstrations.
- **No live notifications:** examination dates, vacancies, fees, age limits, results and admit cards must be checked on the official authority's website.
- **No official question papers:** quizzes and PYQ sets are original sample practice material.
- **No PDF downloads:** the reader offers browser printing only. A “PDF not available” position is preferred to a broken or invented file.
- **No cloud sync:** bookmarks, scores and progress are tied to one browser profile.
- **No selection guarantee:** studying on this platform does not guarantee a score, rank or appointment.
- **Partial Hindi coverage:** only chapters with a complete prepared translation show an enabled Hindi option.

### Official verification links used

- UPSC — <https://upsc.gov.in/>
- BPSC — <https://bpsc.bihar.gov.in/>
- CSBC (Bihar Police constable) — <https://csbc.bihar.gov.in/>
- BPSSC (Bihar Police sub-inspector) — <https://bpssc.bihar.gov.in/>
- BSSC — <https://bssc.bihar.gov.in/>
- SSC — <https://ssc.gov.in/>
- Indian Railways — <https://indianrailways.gov.in/>
- CTET — <https://ctet.nic.in/>
- NCERT textbooks — <https://ncert.nic.in/textbook.php>
- Constitution of India — <https://legislative.gov.in/constitution-of-india/>
- Press Information Bureau — <https://www.pib.gov.in/>
- National Portal of India — <https://www.india.gov.in/>

External sites control their own content, availability and privacy practices.

---

## Verification performed

- `node --check` passed for every JavaScript file.
- All internal HTML links and hash anchors were checked against the project files.
- All subject, chapter, quiz and PYQ query parameters were checked against their data files.
- Icon names used in HTML and JavaScript were checked against the icon registry.
- Headless-browser smoke tests covered search, quiz start/answer/submit, result storage, dashboard history, notes bookmarks/completion, Hindi switching and persistence, current-affairs article dialogs, PYQ filtering/answer reveal, contact-message preparation, demo registration/logout and exam-detail fallback states.
- Layouts were reviewed at mobile, tablet and desktop widths.

---

## Browser support

Modern evergreen browsers: Chrome, Edge, Firefox and Safari. The site uses standard CSS custom properties, `dialog`-adjacent patterns, `localStorage`, `URLSearchParams`, `IntersectionObserver` and the Clipboard API where available. Where the Clipboard API is unavailable, the contact page falls back to selecting the message for manual copying.

---

## Educational use

Original notes, interface design and practice questions are provided for personal study and educational reference. Examination names, institutions and linked documents belong to their respective owners. Do not present this material as an official government publication or recruitment notice.
