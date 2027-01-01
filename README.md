# Vidhyajan Classes

A premium, multi-page study platform for **Bihar government and other competitive examination** aspirants, built with **HTML5, CSS3 and vanilla JavaScript** only. There is no framework, build step, bundler, database or backend.

The site is an educational demonstration. It provides original study notes, sample practice tests, curated current-affairs explainers and official-source links. It deliberately does **not** invent notifications, vacancies, cut-offs, results, testimonials or awards. The one set of downloadable files is the NCERT Class 1 to Class 12 digital libraries, which serve the real textbook PDFs kept in the project's own textbook repositories (`NCERT_Books`, `NCERT-11TH-CLASS` and `NCERT-12TH-CLASS`).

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

The root `serve.json` keeps `npx serve` compatible with the site's `.html` links. By default `serve` rewrites `/ncert/class.html?class=1` to `/ncert/class`, which drops the query string, and redirects `/ncert/index.html` to `/ncert`, which makes its relative links resolve from the site root (so `class.html?class=1` becomes the 404 `/class`). The config allows clean URLs only for `/` and redirects `/ncert` and `/ncert/` to `/ncert/index.html`, so every page keeps its full `.html?query` URL. If a `serve` process was already running before this file was added, restart it.

Then open the printed local URL. Use the full file URLs (for example `http://localhost:3000/ncert/index.html`) rather than extension-less addresses. Opening `index.html` directly from the file system mostly works too, but a local server is recommended so that all relative paths, query parameters and browser storage behave consistently.

No install, compilation, API key or environment variable is required.

---

## Site map

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage: hero search, exam filters, subject library, notification watch, current affairs, quiz spotlight and PYQ preview |
| `ncert/index.html` | NCERT hub: class cards for Classes 1 to 12 |
| `ncert/class.html?class=<id>` | Class page: every class from 1 to 12 is a digital library of subject cards |
| `ncert/chapters.html?class=<id>&subject=<id>` | Subject chapters and files with independent read-online and download actions |
| `ncert/reader.html?class=<id>&subject=<id>&file=<name>` | In-page PDF reader (vertical scroll, zoom, page jump, fit to width, full screen, download) |
| `bihar-exams/index.html` | Bihar examination portal |
| `bihar-exams/bpsc.html` | BPSC guidance |
| `bihar-exams/bihar-police.html` | Constable and sub-inspector guidance |
| `bihar-exams/bihar-ssc.html` | BSSC Inter Level and Graduate Level guidance |
| `bihar-exams/teaching-exams.html` | TRE, STET and CTET guidance |
| `exams/index.html` | Filterable catalogue of 14 examination pathways |
| `exams/detail.html?exam=<id>` | Generic exam detail page for SSC, railway, banking and other-state entries |
| `study-materials/index.html` | Searchable subject library |
| `study-materials/subject.html?subject=<id>&chapter=<id>` | Full notes reader |
| `quizzes/index.html` | Filterable practice-test catalogue |
| `quizzes/quiz.html?quiz=<id>` | Quiz runner with practice/exam modes, timer, palette and results |
| `pyq/index.html?paper=<id>` | Guided PYQ test builder: choose an exam, multi-select years and subjects, attempt the test, submit and review answers with explanations |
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
- Site-wide day/night mode from the animated sun/moon switch in the header. The choice is saved locally; until one is made the site follows the device's `prefers-color-scheme`, and printing always uses the light palette.
- Bookmarks, completion tracking and a “continue where you left off” record.
- Print-friendly notes layout using the browser print dialog.
- Site-wide English/Hindi language switch in the header, mirroring the day/night toggle. The choice is saved locally (`vcLang`) and converts every page, including notes, practice questions, explanations, current affairs and interface copy.

### NCERT digital library
- Classes 1 to 12 open as digital textbook libraries: NCERT → Class → subject cards → chapter list → online reader.
- All 1,811 PDFs across Classes 1 to 12 are listed with page counts and file sizes measured from the real files: 326 files for Classes 1–5 and 681 for Classes 6–10 from `onlinechesseventsind-cmyk/NCERT_Books`, 412 for Class 11 from `onlinechesseventsind-cmyk/NCERT-11TH-CLASS`, and 392 for Class 12 from `onlinechesseventsind-cmyk/NCERT-12TH-CLASS` (including prelims, warm-up, glossary, appendix, answer and other supplementary files that exist in the repositories). Chapter labels come from filenames only — no chapter titles are invented.
- The repository no longer contains the former `3RD CLASS/THE WORLD AROUND US` folder, so Class 3 lists only the five subjects whose files are present in the repository.
- Files are loaded straight from the repository through jsDelivr; files above jsDelivr's 20 MB limit (for example `1st Class/MATH/CHAPTER-3.pdf`, `2ND CLASS/MATH/CHAPTER-06.pdf`, `2ND CLASS/MATH/CHAPTER-09.pdf`, `3RD CLASS/YOGA/CHAPTER-1.pdf` and `4TH CLASS/ART/CHAPTER-16.pdf`) are served from `raw.githubusercontent.com` first, with the other host kept as an automatic fallback. Classes 11 and 12 use their own repository coordinates via per-class `repo` overrides.
- Every chapter row has two independent actions: **Read online** opens the built-in reader, **Download** saves the original PDF as `Class-<id>_<Folder>_<FILE>.pdf`.
- The reader is powered by PDF.js 3.11.174, loaded from a CDN only on `ncert/reader.html` (no build step or bundler). It offers continuous vertical scrolling with lazy page rendering, zoom in/out, page navigation, jump-to-page, fit to width, full screen, download, a back link to the chapter list, and loading/error states.
- The library is data-driven: `js/ncert-data.js` holds the repository configuration and class/subject/chapter metadata, so another class can be added without changing the UI code.

### Practice
- 8 original sample quizzes across daily, general knowledge, general studies, BPSC, Bihar Police, mathematics, reasoning and English.
- Practice mode shows the answer and explanation immediately; exam mode withholds feedback until submission.
- Countdown timer, question palette, answered/unanswered state and submission confirmation.
- Result screen with score, correct/wrong/skipped counts, time taken and a full review.
- Guided PYQ test builder: an exam chooser (BPSC, Bihar Police, Bihar SI, Railway, SSC and an upcoming UPSC bank), exam-specific multi-select year/subject/format filters, an attempt runner with a question palette, submission confirmation, and a scored review. Every review question shows its exam, year and subject, an explanation with an icon, the correct answer and the user's answer.
- 4 original sample PYQ practice sets plus the exam-wise previous-year question bank under `data/pyq/bpsc/`, starting with the 64th BPSC (Pre) 2018 Ancient History question (original paper Q81). Questions follow the site-wide language mode (English or Hindi) during the test and in the review.
- Official previous-paper and source links rather than fabricated files.

### Discovery and personalisation
- Global search overlay with type filters across exams, notes, current affairs, PYQs, quizzes and pages.
- Exam catalogue filters: Bihar, Central, Railways, Banking, Teaching and other states.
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
│       ├── hero-education.svg
│       └── hero-education-dark.svg
├── css/
│   ├── style.css          # Tokens, reset, base typography and layout primitives
│   ├── components.css     # Header, footer, navigation, buttons, cards, search, forms
│   ├── pages.css          # Page-specific layouts
│   ├── ncert-library.css  # NCERT digital library: subject cards, chapter rows, PDF reader
│   ├── responsive.css     # Breakpoint adjustments
│   └── theme.css          # Day/night theme tokens and dark-mode overrides (screen media only)
├── data/
│   └── pyq/
│       ├── index.js       # PYQ bank registry: combines sample sets with exam-wise banks
│       └── bpsc/
│           └── index.js   # BPSC previous-year paper & question bank (Hindi + English)
├── js/
│   ├── data.js            # Exam catalogue, notification watch, current affairs
│   ├── notes-data.js      # All subjects and chapters (English source; Hindi lives in js/i18n)
│   ├── assessment-data.js # Sample quizzes and original PYQ practice sets
│   ├── exam-data.js       # Generic exam detail content
│   ├── ncert-data.js      # NCERT class/subject/book map and the digital library manifest
│   ├── ncert-urls.js      # NCERT library URL builder (jsDelivr / raw fallback) and resolver
│   ├── ncert-download.js  # NCERT PDF download and fallback helpers
│   ├── ncert-library.js   # NCERT subject cards and chapter list renderer
│   ├── ncert-reader.js    # NCERT online PDF reader (loads PDF.js on demand)
│   ├── ncert.js           # NCERT hub, class pages and related-class cards
│   ├── components.js      # Icons, header/footer, search markup, storage and UI helpers
│   ├── search.js          # Global search index and interaction
│   ├── main.js            # Homepage, exam catalogue, materials index and shared UI
│   ├── notes.js           # Notes reader
│   ├── quizzes.js         # Practice-test catalogue
│   ├── quiz.js            # Quiz runner and local result history
│   ├── pyq.js             # PYQ exam chooser, test builder, runner, palette and bilingual review
│   ├── affairs.js         # Current-affairs filters and article dialog
│   ├── dashboard.js       # Local progress dashboard
│   ├── auth.js            # Demo login/register behaviour
│   ├── contact.js         # Local correction-message builder
│   └── exam-detail.js     # Generic exam detail renderer
├── exams/
├── ncert/                 # NCERT hub, class, chapters and reader pages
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

Additional Hindi chapter translations live in `js/i18n/locales/hi/notes-content.js` under `window.VC_NOTES_HI`, keyed as `"<subjectId>:<chapterId>"`, and take precedence over `chapter.hi`. The notes reader follows the global English/Hindi switch; there is no per-reader language button.

### Quizzes and PYQs
Edit `js/assessment-data.js` for sample material:

- Each quiz needs `id`, `title`, `subtitle`, `category`, `icon`, `duration` (seconds), `level`, `description` and `questions`.
- Each sample question needs a unique `id`, `q`, four `options`, a zero-based `answer`, `explanation`, `subject`, `topic`, `exam` and `difficulty`.
- Keep all sample material clearly labelled as original practice, never as an official paper.

Previous-year questions live in separate exam folders under `data/pyq/<exam>/` and register through `data/pyq/index.js`:

- A paper entry has `id`, `exam`, `examLabel`, `year`, `subject`, `paper`, `type`, `kind: "previous-year"`, `title`, `note`, `sourceUrl`, `sourceName`, `keywords` and `questions`.
- A bilingual question stores `q`, `options` and `explanation` as `{ hi, en }` objects, plus a zero-based `answer` and an optional `originalNumber` from the source paper. The PYQ runner follows the site-wide English/Hindi switch in both the attempt and the review; there is no per-question flip button.
- BPSC papers are split by subject/topic so no single file becomes huge: `data/pyq/bpsc/ancient-history.js`, `data/pyq/bpsc/bharatiya-itihas-prachin-bharat.js` and `data/pyq/bpsc/bharatiya-itihas-madhyakalin-bharat.js`. Add a new paper (or more questions to an existing paper) in the file for its subject/topic, or create a new file named after the subject/topic and include it in the pages that need it (alongside the other BPSC subject scripts). Each file calls `registry.addPaper("bpsc", paper)`, so every page that loads it picks up the addition automatically. A new exam gets its own `data/pyq/<exam>/index.js` (or subject files under that folder), which must also be included on the pages that need it.
- Collections, filters, search and the PYQ test builder pick up the new entries through the registry. Questions are never shown on initial page load: the PYQ page starts with the exam chooser, then exam-specific filters, and only opens the runner when the user starts the test. An exam with no papers (currently UPSC) is listed as coming soon.
- Keep previous-year entries labelled as individual questions with their exam and year; never present them as a complete official paper or official answer key.

### Generic exam pages
Edit `js/exam-data.js`. Each entry supplies overview, status notice, official source, eligibility, selection stages, pattern rows, syllabus areas, study links and strategy.

### NCERT digital library
Edit `js/ncert-data.js`:

- `library` holds the repository coordinates (`repo`, `branch`, `jsdelivrBase`, `rawBase`, `jsdelivrMaxBytes`) and `library.classes`, keyed by class id. All 12 classes are present; each class has a `root` folder, an optional per-class `repo`/`branch` override (used by Classes 11 and 12), an `id`, a `label` and `subjects`.
- Each subject has an `id`, `name`, repository `folder`, `icon`, `accent` (blue, saffron or green) and a `chapters` list. Each chapter entry records `file` (the exact repository filename), `label` derived from that filename, `kind` (`chapter`, `prelims`, `warmup`, or `extra` for supplementary files such as glossaries and appendices) and the measured `pages` and `size` in bytes. `PRELIMS.pdf`, `PRELIM.pdf` and the repository's misspelled `PRELISM.pdf` are all labelled `Prelims`.
- A subject that is hosted externally instead of in the repository would carry an `href` and an empty `chapters` list and would be rendered as an NCERT link card and link panel with no reader or download actions; no current class uses this.
- Do not add a chapter unless the file exists in the repository, and keep `pages`/`size` in step with the real file. Files larger than `jsdelivrMaxBytes` are automatically routed to the raw GitHub host first.
- Add a new class by adding an entry under `library.classes`, and in the `classes` list above it with the same id if it should appear on the hub and search. The hub card, class page, chapter list, reader and search then pick it up without UI code changes.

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

Night-mode overrides live in `css/theme.css` under `html[data-theme="dark"]` and are wrapped in `@media screen` so print output keeps the light palette. A tiny inline script in each page's `<head>` applies the saved or system theme before first paint to avoid a flash; `js/components.js` owns the header switch and keeps `meta[name="theme-color"]` in sync.

---

## Local data and privacy

The site uses `localStorage` only. There is no server-side account, database, analytics pipeline or message inbox.

| Key | Contents |
| --- | --- |
| `vcTheme` | Saved day/night mode (`light` or `dark`); absent until the visitor uses the header switch |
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
- **No fabricated official papers:** quizzes and sample PYQ sets are original practice material. Previous-year questions are labelled with their exam and year as individual questions, not complete official papers or answer keys.
- **PDFs only where real files exist:** the study-notes reader offers browser printing only. The NCERT Class 1 to Class 12 libraries list and serve the 1,811 real textbook PDFs from the project's `NCERT_Books`, `NCERT-11TH-CLASS` and `NCERT-12TH-CLASS` repositories. Outside those libraries nothing is presented as a downloadable PDF.
- **No cloud sync:** bookmarks, scores and progress are tied to one browser profile.
- **No selection guarantee:** studying on this platform does not guarantee a score, rank or appointment.
- **Bilingual dictionaries:** English is the source language; Hindi strings live by domain in `js/i18n/locales/hi/`, with chapter translations in `notes-content.js` and dynamic patterns in `rules.js`. When adding new UI copy, add its Hindi entry to the matching domain file.

### Official verification links used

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
- Headless-browser smoke tests covered search, quiz start/answer/submit, result storage, dashboard history, notes bookmarks/completion, global English/Hindi switching and persistence, current-affairs article dialogs, the guided PYQ exam chooser → exam-specific year/subject filters → test runner → submit → scored review with explanations and global-language questions, contact-message preparation, demo registration/logout and exam-detail fallback states.
- Layouts were reviewed at mobile, tablet and desktop widths.
- The NCERT Classes 1 to 12 libraries were checked end to end: every subject route per class, every chapter row, file filtering, reader loading from jsDelivr and from the raw GitHub fallback for files above 20 MB (`1st Class/MATH/CHAPTER-3.pdf`, `2ND CLASS/MATH/CHAPTER-06.pdf`, `2ND CLASS/MATH/CHAPTER-09.pdf`, `3RD CLASS/YOGA/CHAPTER-1.pdf`, `4TH CLASS/ART/CHAPTER-16.pdf`), the `PRELISM.pdf` and `WARM-UP.pdf` entries, zoom, page navigation, fit to width, full screen, download, the not-found state and English/Hindi switching across all class, subject and chapter labels.

---

## Browser support

Modern evergreen browsers: Chrome, Edge, Firefox and Safari. The site uses standard CSS custom properties, `dialog`-adjacent patterns, `localStorage`, `URLSearchParams`, `IntersectionObserver` and the Clipboard API where available. Where the Clipboard API is unavailable, the contact page falls back to selecting the message for manual copying. The NCERT reader uses full screen where supported and falls back to an in-page full-window mode, and streams PDFs over the network.

---

## Educational use

Original notes, interface design and practice questions are provided for personal study and educational reference. Examination names, institutions and linked documents belong to their respective owners. Do not present this material as an official government publication or recruitment notice.
