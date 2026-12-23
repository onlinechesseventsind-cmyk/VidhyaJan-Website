/* =========================================================
   Vidhyajan Classes — NCERT class and subject map
   Book titles are listed for orientation only. They are not
   reproduced here; always confirm the current edition on the
   official NCERT textbook portal.
   ========================================================= */

(function () {
  "use strict";

  const classEntry = (id, stage, group, blurb, subjects) => ({ id, stage, group, blurb, subjects });

  const classes = [
    classEntry(1, "Primary", "foundation",
      "The first year of school builds early reading, writing and number sense. Keep sessions short and repeat aloud.",
      [
        { name: "English", book: "Marigold — Book 1", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?aemr1=0-9" },
        { name: "Hindi", book: "Rimjhim — Bhag 1", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?ahsr1=0-19" },
        { name: "Mathematics", book: "Math-Magic — Book 1", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?aejm1=0-13" },
        { name: "Mathematics", book: "Ganit ka Jadu — Book 1", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?ahjm1=0-13" }
      ]),
    classEntry(2, "Primary", "foundation",
      "Reading fluency and basic arithmetic widen here. Picture-based exercises do most of the teaching.",
      [
        { name: "English", book: "Marigold — Book 2", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?bemr1=0-13" },
        { name: "Hindi", book: "Rimjhim — Bhag 2", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?bhsr1=0-26" },
        { name: "Mathematics", book: "Math-Magic — Book 2", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?bejm1=0-11" },
        { name: "Mathematics", book: "Ganit ka Jadu — Book 2", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?bhjm1=0-11" }
      ]),
    classEntry(3, "Primary", "foundation",
      "Reading, writing and number work continue, with Art and Yoga alongside the core subjects. Keep sessions short and repeat aloud.",
      [
        { name: "English", book: "Santoor — Book 3", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?cesa1=0-12" },
        { name: "Hindi", book: "Veena — Bhag 3", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?chve1=0-18" },
        { name: "Mathematics", book: "Maths Mela — Book 3", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?cemm1=0-14" },
        { name: "Mathematics", book: "Maths Mela — Book 3", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?chmm1=0-14" },
        { name: "Environmental Studies", book: "The World Around Us — Book 3", icon: "leaf", medium: "English", href: "https://ncert.nic.in/textbook.php?ceev1=0-12" },
        { name: "Art", book: "Art — Class 3", icon: "edit", medium: "English", href: "https://ncert.nic.in/textbook.php?cebu1=1-20" },
        { name: "Yoga", book: "Khel Yoga — Class 3", icon: "trophy", medium: "English", href: "https://ncert.nic.in/textbook.php?ceky1=0-7" }
      ]),
    classEntry(4, "Primary", "foundation",
      "Longer passages, multi-step sums and observation-based EVS activities form the core of this year.",
      [
        { name: "English", book: "Santoor — Book 4", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?desa1=0-12" },
        { name: "Hindi", book: "Veena — Bhag 4", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?dhve1=0-13" },
        { name: "Mathematics", book: "Math-Mela — Book 4", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?demm1=0-14" },
        { name: "Mathematics", book: "Ganit Mela — Book 4", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?dhmm1=0-14" },
        { name: "Environmental Studies", book: "Our Wonderous World — Book 4", icon: "leaf", medium: "English", href: "https://ncert.nic.in/textbook.php?deev1=0-10" },
        { name: "Art", book: "Bansuri — Class 4", icon: "edit", medium: "English", href: "https://ncert.nic.in/textbook.php?debu1=0-18" },
        { name: "Physical Education", book: "Khel Yoga — Class 4", icon: "trophy", medium: "English", href: "https://ncert.nic.in/textbook.php?deky1=0-3" }
      ]),
    classEntry(5, "Primary", "foundation",
      "The final primary year consolidates the basics before subject-wise teaching begins in middle school.",
      [
        { name: "English", book: "Santoor — Book 5", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?eesa1=0-10" },
        { name: "Hindi", book: "Veena — Bhag 5", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?ehve1=0-12" },
        { name: "Mathematics", book: "Math-Mela — Book 5", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?eemm1=0-15" },
        { name: "Mathematics", book: "Ganit-Mela — Book 5", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?ehmm1=0-15" },
        { name: "Environmental Studies", book: "Our Wonderous World — Book 5", icon: "leaf", medium: "English", href: "https://ncert.nic.in/textbook.php?eeev1=0-10" },
        { name: "Art", book: "Bansuri — Class 5", icon: "edit", medium: "English", href: "https://ncert.nic.in/textbook.php?eebu1=0-19" },
        { name: "Physical Education", book: "Khel Yoga — Class 5", icon: "trophy", medium: "English", href: "https://ncert.nic.in/textbook.php?eeky1=0-3" }
      ]),
    classEntry(6, "Middle school", "foundation",
      "Science and social science split into separate books. History, geography and civics each get their own volume.",
      [
        { name: "English", book: "Honeysuckle + A Pact with the Sun", icon: "languages" },
        { name: "Hindi", book: "Vasant — Bhag 1 + Bal Ram Katha", icon: "languages", lang: "Hindi" },
        { name: "Mathematics", book: "Mathematics — Class VI", icon: "calculator" },
        { name: "Science", book: "Science — Class VI", icon: "flask" },
        { name: "History", book: "Our Pasts — I", icon: "landmark" },
        { name: "Geography", book: "Our Environment", icon: "map" },
        { name: "Civics", book: "Social and Political Life — I", icon: "scale" }
      ]),
    classEntry(7, "Middle school", "foundation",
      "The same subject structure continues with a deeper look at medieval India and Indian geography.",
      [
        { name: "English", book: "Honeycomb + An Alien Hand", icon: "languages" },
        { name: "Hindi", book: "Vasant — Bhag 2 + Mahabharat", icon: "languages", lang: "Hindi" },
        { name: "Mathematics", book: "Mathematics — Class VII", icon: "calculator" },
        { name: "Science", book: "Science — Class VII", icon: "flask" },
        { name: "History", book: "Our Pasts — II", icon: "landmark" },
        { name: "Geography", book: "Our Environment", icon: "map" },
        { name: "Civics", book: "Social and Political Life — II", icon: "scale" }
      ]),
    classEntry(8, "Middle school", "foundation",
      "The last middle-school year prepares students for the secondary stage and the first board examination.",
      [
        { name: "English", book: "Honeydew + It So Happened", icon: "languages" },
        { name: "Hindi", book: "Vasant — Bhag 3 + Bharat ki Khoj", icon: "languages", lang: "Hindi" },
        { name: "Mathematics", book: "Mathematics — Class VIII", icon: "calculator" },
        { name: "Science", book: "Science — Class VIII", icon: "flask" },
        { name: "History", book: "Our Pasts — III", icon: "landmark" },
        { name: "Geography", book: "Resources and Development", icon: "map" },
        { name: "Civics", book: "Social and Political Life — III", icon: "scale" }
      ]),
    classEntry(10, "Secondary", "senior",
      "The first board year. NCERT books here are the base text for most state and central competitive syllabi.",
      [
        { name: "English", book: "First Flight + Footprints Without Feet", icon: "languages" },
        { name: "Hindi", book: "Kshitij-2 / Sparsh-2 + Kritika-2 / Sanchayan-2", icon: "languages", lang: "Hindi" },
        { name: "Mathematics", book: "Mathematics — Class X", icon: "calculator" },
        { name: "Science", book: "Science — Class X", icon: "flask" },
        { name: "History", book: "India and the Contemporary World — II", icon: "landmark" },
        { name: "Geography", book: "Contemporary India — II", icon: "map" },
        { name: "Civics", book: "Democratic Politics — II", icon: "scale" },
        { name: "Economics", book: "Understanding Economic Development", icon: "chart" }
      ]),
    classEntry(11, "Senior secondary", "senior",
      "Streams begin here. Science, commerce and humanities each branch into specialised volumes.",
      [
        { name: "English", book: "Hornbill + Snapshots", icon: "languages" },
        { name: "Hindi", book: "Aaroh + Vitan", icon: "languages", lang: "Hindi" },
        { name: "Physics", book: "Physics — Part I and II", icon: "compass", stream: "Science" },
        { name: "Chemistry", book: "Chemistry — Part I and II", icon: "flask", stream: "Science" },
        { name: "Biology", book: "Biology — Class XI", icon: "leaf", stream: "Science" },
        { name: "Mathematics", book: "Mathematics — Class XI", icon: "calculator", stream: "Science" },
        { name: "Accountancy", book: "Financial Accounting — Part I and II", icon: "wallet", stream: "Commerce" },
        { name: "Business Studies", book: "Business Studies — Class XI", icon: "building", stream: "Commerce" },
        { name: "Economics", book: "Indian Economic Development + Statistics for Economics", icon: "chart", stream: "Commerce" },
        { name: "History", book: "Themes in World History", icon: "landmark", stream: "Humanities" },
        { name: "Geography", book: "Fundamentals of Physical Geography + India Physical Environment", icon: "map", stream: "Humanities" },
        { name: "Political Science", book: "Indian Constitution at Work + Political Theory", icon: "scale", stream: "Humanities" },
        { name: "Sociology", book: "Introducing Sociology + Understanding Society", icon: "users", stream: "Humanities" },
        { name: "Psychology", book: "Psychology — Class XI", icon: "brain", stream: "Humanities" }
      ]),
    classEntry(12, "Senior secondary", "senior",
      "The final school year. Selection tests and entrance syllabi usually assume this level as the baseline.",
      [
        { name: "English", book: "Flamingo + Vistas", icon: "languages" },
        { name: "Hindi", book: "Aaroh-2 + Vitan-2", icon: "languages", lang: "Hindi" },
        { name: "Physics", book: "Physics — Part I and II", icon: "compass", stream: "Science" },
        { name: "Chemistry", book: "Chemistry — Part I and II", icon: "flask", stream: "Science" },
        { name: "Biology", book: "Biology — Class XII", icon: "leaf", stream: "Science" },
        { name: "Mathematics", book: "Mathematics — Part I and II", icon: "calculator", stream: "Science" },
        { name: "Accountancy", book: "Company Accounts + Analysis of Financial Statements", icon: "wallet", stream: "Commerce" },
        { name: "Business Studies", book: "Business Studies — Part I and II", icon: "building", stream: "Commerce" },
        { name: "Economics", book: "Introductory Microeconomics + Introductory Macroeconomics", icon: "chart", stream: "Commerce" },
        { name: "History", book: "Themes in Indian History — I, II and III", icon: "landmark", stream: "Humanities" },
        { name: "Geography", book: "Fundamentals of Human Geography + India People and Economy", icon: "map", stream: "Humanities" },
        { name: "Political Science", book: "Contemporary World Politics + Politics in India Since Independence", icon: "scale", stream: "Humanities" },
        { name: "Sociology", book: "Indian Society + Social Change and Development in India", icon: "users", stream: "Humanities" },
        { name: "Psychology", book: "Psychology — Class XII", icon: "brain", stream: "Humanities" }
      ])
  ];

  const groups = [
    {
      id: "foundation",
      eyebrow: "Primary and middle school",
      title: "Classes 1 to 8",
      description: "Build the base — reading, arithmetic, EVS, then science and social science from Class 6.",
      classes: [1, 2, 3, 4, 5, 6, 7, 8]
    },
    {
      id: "senior",
      eyebrow: "Secondary and senior secondary",
      title: "Classes 10 to 12",
      description: "The board years and stream specialisation — the books most competitive syllabi are built on.",
      classes: [10, 11, 12]
    }
  ];

  /* -----------------------------------------------------------
     Digital textbook library
     Chapter entries mirror the files that exist in the source
     repository. Labels are derived from the real filenames only
     ("CHAPTER-1.pdf" -> "Chapter 1", "Prelims.pdf" -> "Prelims");
     no chapter titles are invented. Page counts and byte sizes
     were measured from the same files. Other classes can be added
     under library.classes without changing the UI code.
     ----------------------------------------------------------- */

  const library = {
    repo: "onlinechesseventsind-cmyk/NCERT_Books",
    branch: "main",
    jsdelivrBase: "https://cdn.jsdelivr.net/gh",
    rawBase: "https://raw.githubusercontent.com",
    jsdelivrMaxBytes: 20 * 1024 * 1024,
    classes: {
      1: {
        id: 1,
        root: "1st Class",
        label: "Class 1",
        subjects: [
          {
            id: "english",
            name: "English",
            folder: "English",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "Prelims.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 6129702 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 2942807 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 32, size: 9934479 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 7, size: 2657337 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 21, size: 5088811 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 9, size: 3202700 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 3328443 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 8, size: 1469801 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 2368620 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 1367477 }
            ]
          },
          {
            id: "hindi",
            name: "Hindi",
            folder: "HINDI",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 6265490 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 5767249 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 3, size: 3281634 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 5480502 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 9, size: 6220411 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 9, size: 8269320 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 9, size: 6085914 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 3, size: 1997940 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 8, size: 3702638 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 6, size: 4033063 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 7, size: 3665534 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 3, size: 3536173 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 8, size: 4916915 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 7, size: 3372534 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 2, size: 3107331 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 4, size: 4337366 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 3, size: 2851480 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 4, size: 2649562 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 5, size: 4077700 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 12, size: 6131645 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 7878625 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 3921503 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 8, size: 2909738 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 24517554 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 12896677 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 17104368 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 8, size: 11463546 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 12525793 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 3675287 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 2820781 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 6, size: 2782648 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 4, size: 1553174 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 5, size: 1917383 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 11, size: 3002330 }
            ]
          }
        ]
      },
      2: {
        id: 2,
        root: "2ND CLASS",
        label: "Class 2",
        subjects: [
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2812044 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 1306355 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 2707837 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 2769177 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 2079828 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 5, size: 1334821 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 6, size: 1190065 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 1001491 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 1880662 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 1595383 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 8, size: 1526527 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 8, size: 1718174 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 7, size: 1744298 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 20, size: 5627972 }
            ]
          },
          {
            id: "hindi",
            name: "Hindi",
            folder: "HINDI",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 6689678 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 6, size: 4259785 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 2, size: 2892916 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 3592021 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 2, size: 2098438 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 4, size: 3794087 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 3, size: 3427150 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 4, size: 3148613 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 3700283 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 2, size: 3214174 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 4, size: 4783537 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 6, size: 4942816 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 6, size: 4962388 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 8, size: 6508525 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 2, size: 3203436 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 5, size: 3949861 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 3, size: 3368096 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 7, size: 7047895 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 10, size: 4743188 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 9, size: 6335901 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 7, size: 5090420 },
              { file: "CHAPTER-21.pdf", label: "Chapter 21", kind: "chapter", number: 21, pages: 6, size: 4681599 },
              { file: "CHAPTER-22.pdf", label: "Chapter 22", kind: "chapter", number: 22, pages: 2, size: 1689211 },
              { file: "CHAPTER-23.pdf", label: "Chapter 23", kind: "chapter", number: 23, pages: 3, size: 3022937 },
              { file: "CHAPTER-24.pdf", label: "Chapter 24", kind: "chapter", number: 24, pages: 2, size: 2447571 },
              { file: "CHAPTER-25.pdf", label: "Chapter 25", kind: "chapter", number: 25, pages: 6, size: 3966133 },
              { file: "CHAPTER-26.pdf", label: "Chapter 26", kind: "chapter", number: 26, pages: 11, size: 6887925 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 3855895 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 15, size: 18510236 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 7, size: 3246886 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 1975931 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 2852153 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 1601310 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 21, size: 23239557 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 4004355 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 15, size: 4397879 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 15, size: 21215150 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 2570404 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 16, size: 6832883 }
            ]
          }
        ]
      },
      3: {
        id: 3,
        root: "3RD CLASS",
        label: "Class 3",
        subjects: [
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1956951 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 3263824 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 2367893 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 2412913 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 2842560 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 3203588 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 2368169 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 10, size: 2652446 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 10, size: 2626966 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 14, size: 2944512 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 7, size: 2725854 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 2342338 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 11, size: 2112778 }
            ]
          },
          {
            id: "hindi",
            name: "Hindi",
            folder: "HINDI",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 5004139 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 3750161 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 5, size: 2644119 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 9270807 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 4996601 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 13, size: 4567026 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 3397150 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 7, size: 1785151 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 10, size: 4755682 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 2617032 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 12, size: 6446440 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 8, size: 5035012 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 8, size: 2973242 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 6, size: 2538632 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 8, size: 4927232 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 7, size: 2862712 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 9, size: 2216908 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 9, size: 3239335 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 8, size: 3881001 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIM.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 7201002 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 4195750 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 7, size: 3957838 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 13, size: 4228316 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 6233450 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 7099849 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 8714855 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 25, size: 7369427 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 10, size: 6159112 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 11, size: 5279895 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 11, size: 4472104 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 11, size: 4162065 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 15, size: 6648952 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 12, size: 4585128 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 32, size: 9052975 }
            ]
          },
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 3370480 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 6405340 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 3974900 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 8, size: 2677495 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 5, size: 904703 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 1699055 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 4, size: 3418496 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 2256150 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 696166 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 2238613 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 8, size: 1748924 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 4859526 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 5, size: 875794 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 5, size: 1476018 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 5, size: 2437891 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 15, size: 5700838 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 6, size: 1258505 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 4, size: 1390829 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 9, size: 2349060 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 2, size: 523125 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 6, size: 935547 }
            ]
          },
{
            id: "yoga",
            name: "Yoga",
            folder: "YOGA",
            icon: "trophy",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 2232191 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 25485902 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 13377162 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 14255922 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 13057340 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 24, size: 13825715 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 3355190 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 54, size: 14329786 }
            ]
          }
        ]
      },
4: {
        id: 4,
        root: "4TH CLASS",
        label: "Class 4",
        subjects: [
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELISM.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 9151946 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 4059119 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 9036520 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 4160397 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 3802890 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 11517159 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 4439131 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 3814252 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 7326334 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 14, size: 7368936 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 8, size: 4148214 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 14, size: 7953564 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 12, size: 6842984 }
            ]
          },
          {
            id: "hindi",
            name: "Hindi",
            folder: "HINDI",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 3061671 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 8654244 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 3536636 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 13, size: 6672397 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 11, size: 6670710 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 11, size: 6747860 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 15, size: 10087996 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 8520527 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 15, size: 6861768 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 11, size: 2608308 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 11, size: 6300864 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 12, size: 3006356 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 15, size: 4954219 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 19, size: 3166213 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2913002 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 23, size: 6307610 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 3891523 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 1473015 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 23, size: 4210420 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 2835444 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 15, size: 3207736 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 3432639 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 13, size: 3690347 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 21, size: 2849050 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 15, size: 2765691 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 11, size: 2197893 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 1507022 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 19, size: 2290600 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 22, size: 2380415 }
            ]
          },
          {
            id: "evs",
            name: "Environmental Studies",
            folder: "THE WORLD AROUND US",
            icon: "leaf",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 8967069 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 6663587 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 3053630 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 24, size: 9195138 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 4933578 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 4759949 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 17, size: 5291724 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 15, size: 3809712 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 11, size: 2349918 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 24, size: 9020281 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 13, size: 2224088 }
            ]
          },
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 4316223 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 17, size: 10802845 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 8, size: 11088636 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 3297758 },
              { file: "CHAPTER-04.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 3371179 },
              { file: "CHAPTER-05.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 10342828 },
              { file: "CHAPTER-06.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 10917797 },
              { file: "CHAPTER-07.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 8007191 },
              { file: "CHAPTER-08.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 8454393 },
              { file: "CHAPTER-09.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 6157077 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 8, size: 4788543 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 7, size: 1605583 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 12, size: 8130748 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 5030371 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 13, size: 9526645 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 7, size: 15140752 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 13, size: 22546882 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 5, size: 9792806 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 6, size: 1826535 }
            ]
          },
          {
            id: "physical-education",
            name: "Physical Education",
            folder: "PHYSICAL EDUCATION",
            icon: "trophy",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 3056929 },
              { file: "CHAPTER-01.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 46, size: 10902216 },
              { file: "CHAPTER-02.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 4676712 },
              { file: "CHAPTER-03.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 70, size: 9194694 },
              { file: "WARM-UP.pdf", label: "Warm-up", kind: "warmup", pages: 8, size: 1594730 }
            ]
          }
        ]
      },
5: {
        id: 5,
        root: "5TH CLASS",
        label: "Class 5",
        subjects: [
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 4469179 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 10, size: 2744399 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 6250521 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 6043545 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 6959567 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 4647957 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 5242339 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 3046460 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 7504563 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 14, size: 6627436 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 22, size: 8702168 }
            ]
          },
          {
            id: "hindi",
            name: "Hindi",
            folder: "HINDI",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 6411262 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 2571695 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 6233621 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 6416657 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 8905863 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 15, size: 7214959 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 10873876 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 10, size: 5221823 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 5193159 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 18, size: 6483613 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 12, size: 6307830 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 14, size: 7481443 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 18, size: 7405888 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2347315 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 1967931 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 15, size: 1744656 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 2437324 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 1761160 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 13, size: 1681510 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 22, size: 2223791 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 1677462 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 15, size: 2094850 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 17, size: 1816610 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 6, size: 1238160 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 13, size: 1828193 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 1308713 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 7, size: 1109526 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 8, size: 6795431 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 22, size: 3061117 }
            ]
          },
          {
            id: "evs",
            name: "Environmental Studies",
            folder: "THE WORLD AROUND US",
            icon: "leaf",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2914002 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 6144756 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 17, size: 4542056 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 5194810 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2785002 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 21, size: 5548144 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 3387928 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 19, size: 3110187 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 3554808 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 4580322 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 24, size: 4403925 }
            ]
          },
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 4398747 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 3333339 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1815181 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 1294872 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 1397267 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 1329313 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 2767018 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 1464117 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 3248597 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 2224388 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 9, size: 2437805 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 5, size: 2252960 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 7, size: 2273761 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 11, size: 2103263 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 8, size: 1905067 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 11, size: 2191718 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 10, size: 2349407 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 5, size: 1036101 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 8, size: 2301836 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 7, size: 2476933 }
            ]
          },
          {
            id: "physical-education",
            name: "Physical Education",
            folder: "PHYSICAL EDUCATION",
            icon: "trophy",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 4562078 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 62, size: 14790252 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 30, size: 8761255 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 94, size: 14451992 },
              { file: "WARM-UP.pdf", label: "Warm-up", kind: "warmup", pages: 8, size: 3470025 }
            ]
          }
        ]
      }
    }
  };

  window.VC_NCERT = {
    official: {
      label: "Official NCERT textbook portal",
      url: "https://ncert.nic.in/textbook.php"
    },
    groups,
    classes,
    library
  };
})();
