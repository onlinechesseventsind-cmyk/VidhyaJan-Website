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
    classEntry(9, "Secondary", "senior",
      "The first secondary year bridges middle school and the Class 10 board course. Every subject gets a dedicated NCERT volume.",
      [
        { name: "English", book: "Beehive + Moments", icon: "languages" },
        { name: "Hindi", book: "Kshitij-1 + Sparsh-1 + Kritika-1 + Sanchayan-1", icon: "languages", lang: "Hindi" },
        { name: "Mathematics", book: "Mathematics — Class IX", icon: "calculator" },
        { name: "Science", book: "Science — Class IX", icon: "flask" },
        { name: "History", book: "India and the Contemporary World — I", icon: "landmark" },
        { name: "Geography", book: "Contemporary India — I", icon: "map" },
        { name: "Civics", book: "Democratic Politics — I", icon: "scale" },
        { name: "Economics", book: "Economics — Class IX", icon: "chart" }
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
      title: "Classes 9 to 12",
      description: "The secondary and senior secondary years — the board courses and stream specialisation that competitive syllabi are built on.",
      classes: [9, 10, 11, 12]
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
      },
      6: {
        id: 6,
        root: "6TH-CLASS",
        label: "Class 6",
        subjects: [
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 4475925 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 2644793 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 6059204 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 2429127 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 4, size: 1863314 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 5, size: 1463615 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 3406928 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 1501233 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 8, size: 1821800 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 5123787 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 4, size: 834567 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 3, size: 1498063 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 14, size: 7376039 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 6, size: 1703735 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 1439987 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 8, size: 1108499 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 15, size: 5992650 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 14, size: 3659186 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 4, size: 1064841 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 9, size: 2419598 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 3, size: 853763 },
              { file: "CHAPTER-21.pdf", label: "Chapter 21", kind: "chapter", number: 21, pages: 4, size: 567246 },
              { file: "CHAPTER-22.pdf", label: "Chapter 22", kind: "chapter", number: 22, pages: 12, size: 995293 }
            ]
          },
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 3204162 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 38, size: 14040235 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 36, size: 12342631 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 28, size: 9782731 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 28, size: 5811425 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 34, size: 9571559 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 5640282 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 2743223 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 2278969 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 8, size: 2791671 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 2351735 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 1380580 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 9, size: 2006132 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 15, size: 2869931 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 19, size: 3797748 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 11, size: 2404608 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 17, size: 3061891 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 6, size: 1621132 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 17, size: 4209807 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 24, size: 3922407 }
            ]
          },
          {
            id: "math",
            name: "Mathematics",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 2983798 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 17, size: 665543 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 53, size: 3569854 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 32, size: 1732246 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 44, size: 4925332 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 33, size: 1114610 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 29, size: 1047151 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 50, size: 1642774 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 38, size: 1640009 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 40, size: 4421915 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 56, size: 1986132 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 4171050 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 13, size: 11185881 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 27, size: 12473428 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 35, size: 12316595 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 33, size: 14666446 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 102, size: 12379914 }
            ]
          },
          {
            id: "sanskrit",
            name: "Sanskrit",
            folder: "SANSKRIT",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 7582535 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 24, size: 5180028 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 2372061 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 9179223 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 6398900 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 9, size: 4050349 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 5458027 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 4292105 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 5943715 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 4469417 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 6, size: 3229855 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 3138573 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 6164720 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 11, size: 7292735 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 11, size: 4233735 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 8, size: 4811382 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 9, size: 5169333 }
            ]
          },
          {
            id: "science",
            name: "Science",
            folder: "SCIENCE",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 3089282 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 2844408 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 26, size: 8906024 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 26, size: 9464094 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 7462076 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 5706898 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 22, size: 7125762 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 6982652 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 7233382 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 20, size: 7587586 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 24, size: 8490293 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 24, size: 9826670 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 24, size: 7208237 }
            ]
          },
          {
            id: "social-science",
            name: "Social Science",
            folder: "SOCIAL SCIENCE",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 23733031 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 26, size: 14307817 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 9514510 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 11184728 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 13231874 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 15864814 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 20, size: 5136035 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 11834343 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 15219790 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 12, size: 15129493 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 14, size: 8132842 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 10, size: 8118760 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 11464809 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 12, size: 10525096 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 14, size: 17935855 },
              { file: "Glossary.pdf", label: "Glossary", kind: "extra", pages: 12, size: 6819188 }
            ]
          },
          {
            id: "vocational",
            name: "Vocational Education",
            folder: "VOCATIONAL",
            icon: "building",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 28, size: 3707704 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 33, size: 4688603 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 21, size: 2904539 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 26, size: 5433709 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 22, size: 2626800 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 4339709 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 5091218 },
              { file: "Annexure.pdf", label: "Annexure", kind: "extra", pages: 20, size: 2438126 }
            ]
          }
        ]
      },
      7: {
        id: 7,
        root: "7TH CLASS",
        label: "Class 7",
        subjects: [
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 8805716 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 19, size: 9919888 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 3337231 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 5320719 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 3621802 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 3422273 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 3113039 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 4434415 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 4088608 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 2619295 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 13, size: 6272071 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 14, size: 3910381 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 7, size: 2803164 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 3, size: 1179230 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 9, size: 2898616 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 14, size: 8200195 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 10, size: 3110319 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 10, size: 3897615 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 8, size: 4570172 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 10, size: 3880045 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 5, size: 3956079 }
            ]
          },
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 4291509 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 42, size: 17923438 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 48, size: 19017415 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 48, size: 19127215 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 40, size: 14069517 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 48, size: 18413716 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 8335716 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 13, size: 6736985 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 15, size: 4156179 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 12, size: 4069640 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 6604969 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 4538021 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 3651565 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 4946329 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 5851251 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 12, size: 20949586 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 27, size: 9109439 }
            ]
          },
          {
            id: "math",
            name: "Mathematics — Part I",
            folder: "MATH",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 2727751 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 38, size: 3514664 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 40, size: 1680261 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 55, size: 4401928 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 41, size: 1730609 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 34, size: 1504627 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 32, size: 1967442 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 34, size: 1485430 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 39, size: 2083116 }
            ]
          },
          {
            id: "math-ii",
            name: "Mathematics — Part II",
            folder: "MATH-II",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 2830369 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 23, size: 2307220 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 23, size: 2699950 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 2123328 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 30, size: 3156942 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 39, size: 5384815 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 2954966 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 35, size: 3414240 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 4143560 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 11735006 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 28, size: 13435065 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 30, size: 12754405 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 32, size: 12024332 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 36, size: 11921702 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 94, size: 14341279 },
              { file: "WARM UP.pdf", label: "Warm-up", kind: "warmup", pages: 6, size: 1951142 }
            ]
          },
          {
            id: "sanskrit",
            name: "Sanskrit",
            folder: "SANSKRIT",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 5978661 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 9116791 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 10364523 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 9418161 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 5481956 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 5206176 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 10587193 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 7977684 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 11, size: 8075790 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 3247112 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 11, size: 7898246 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 12, size: 12284652 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 6339339 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 12, size: 4508868 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 1170205 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 7, size: 1666954 }
            ]
          },
          {
            id: "science",
            name: "Science",
            folder: "SCIENCE",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 4268625 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 6, size: 1568750 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 3265878 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 4685046 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 3552187 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 3314791 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 4289180 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 4037640 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 4208057 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 4329765 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 16, size: 3907214 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 16, size: 4456260 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 20, size: 5281311 }
            ]
          },
          {
            id: "social-science-i",
            name: "Social Science — Part I",
            folder: "SOCIAL SCIENCE - I",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 16408301 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 26, size: 7101583 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 4150588 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 11860550 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 4148851 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 34, size: 8550057 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 8809669 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 22, size: 6171010 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 18, size: 3678076 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 24, size: 4078842 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 20, size: 5546673 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 18, size: 3166540 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 26, size: 9254599 },
              { file: "GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 18, size: 5783452 }
            ]
          },
          {
            id: "social-science-ii",
            name: "Social Science — Part II",
            folder: "SOCIAL SCIENCE - II",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 12045380 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 4464038 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 32, size: 6665780 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 36, size: 6071444 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 28, size: 5772974 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 3277629 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 26, size: 3903890 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 24, size: 8413648 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 3851456 },
              { file: "GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 12, size: 8292146 }
            ]
          },
          {
            id: "vocational",
            name: "Vocational Education",
            folder: "VOCATIONAL",
            icon: "building",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 3291602 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 24, size: 4257961 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 24, size: 3353451 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 34, size: 5030937 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 24, size: 2794811 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 31, size: 3773373 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 23, size: 2594117 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 3, size: 1070234 },
              { file: "Annexure 1.pdf", label: "Annexure 1", kind: "extra", pages: 31, size: 3231974 }
            ]
          }
        ]
      },
      8: {
        id: 8,
        root: "8TH CLASS",
        label: "Class 8",
        subjects: [
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 7151958 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 7991932 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 5218273 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 19, size: 9685975 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 4033628 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 5855408 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 9, size: 3341262 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 3516637 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 3333657 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 2634056 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 18, size: 11662864 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 12, size: 3963276 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 3536529 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 8, size: 2922218 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 10, size: 3913199 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 15, size: 6215198 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 9, size: 3295330 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 12, size: 6007815 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 9, size: 3991299 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 8, size: 3306200 }
            ]
          },
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 3789780 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 48, size: 10594080 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 52, size: 12025465 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 54, size: 15028159 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 50, size: 16872106 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 48, size: 11709119 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 4613258 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 4617289 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 23, size: 6432881 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 2731273 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 5139117 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 13, size: 3443245 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 15, size: 4469623 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 3999399 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 21, size: 4785585 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 14, size: 4974858 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 23, size: 4329821 }
            ]
          },
          {
            id: "math-i",
            name: "Mathematics — Part I",
            folder: "MATH-I",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2847866 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 22, size: 2253242 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 38, size: 5533884 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 46, size: 7088188 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 39, size: 2260046 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 37, size: 3266092 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 35, size: 2132751 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 30, size: 2537413 }
            ]
          },
          {
            id: "math-ii",
            name: "Mathematics — Part II",
            folder: "MATH-II",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 5503192 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 32, size: 9551589 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 22, size: 8217864 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 3752993 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 33, size: 12320504 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 32, size: 11519953 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 5378116 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 29, size: 3912355 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 12741433 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 11968344 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 22, size: 14524910 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 36, size: 13209634 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 42, size: 13399491 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 32, size: 14480067 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 78, size: 13868360 },
              { file: "WARM UP.pdf", label: "Warm-up", kind: "warmup", pages: 6, size: 2155958 }
            ]
          },
          {
            id: "sanskrit",
            name: "Sanskrit",
            folder: "SANSKRIT",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 8895531 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 6139303 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 8620088 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 12, size: 8219151 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 8153664 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 7098153 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 7749785 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 10, size: 5695284 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 8268633 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 14, size: 8745617 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 13, size: 10876517 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 13, size: 8899223 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 6032766 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 13, size: 7535888 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 3025706 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 7, size: 2531613 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 8, size: 2135612 }
            ]
          },
          {
            id: "science",
            name: "Science",
            folder: "SCIENCE",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 3676711 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 1697788 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 4249386 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 4296386 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 3473059 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 3623485 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 4528853 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 18, size: 4310087 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 18, size: 3401991 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 18, size: 3366845 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 18, size: 3596854 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 20, size: 3177304 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 20, size: 5151891 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 19, size: 5778779 }
            ]
          },
          {
            id: "social-science-i",
            name: "Social Science — Part I",
            folder: "SOCIAL SCIENCE - I",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 9116051 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 5723202 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 40, size: 10425083 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 5394984 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 34, size: 6218582 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 4272852 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 24, size: 3476052 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 32, size: 8941486 },
              { file: "GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 11, size: 3705428 }
            ]
          },
          {
            id: "social-science-ii",
            name: "Social Science — Part II",
            folder: "SOCIAL SCIENCE - II",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 6887941 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 34, size: 8248862 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 50, size: 5391964 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 40, size: 9246943 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 3466058 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 24, size: 6144187 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 24, size: 4149598 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 24, size: 4767259 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 35, size: 5823357 },
              { file: "GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 9, size: 3448336 }
            ]
          },
          {
            id: "vocational",
            name: "Vocational Education",
            folder: "VOCATIONAL",
            icon: "building",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 3651030 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 30, size: 4791590 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 28, size: 4700545 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 24, size: 5222357 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 24, size: 3899755 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 28, size: 4109227 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 27, size: 4831714 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 3, size: 1035036 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 38, size: 5264666 }
            ]
          }
        ]
      },
      9: {
        id: 9,
        root: "9TH CLASS",
        label: "Class 9",
        subjects: [
          {
            id: "art",
            name: "Art",
            folder: "ART",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 2996680 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 38, size: 9023677 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 2260725 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 1765989 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 2024782 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 15, size: 2484829 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 3256178 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 8, size: 1580012 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 2440694 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 1931434 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 19, size: 3816855 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 6, size: 1549873 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 1817722 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 1909251 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 14, size: 2263011 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 15, size: 3748406 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 9, size: 1705832 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 7, size: 1231216 },
              { file: "Annexure.pdf", label: "Annexure", kind: "extra", pages: 3, size: 565731 }
            ]
          },
          {
            id: "english",
            name: "English",
            folder: "ENGLISH",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 4754203 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 32, size: 4828926 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 36, size: 4515578 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 28, size: 3987773 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 40, size: 4701865 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 32, size: 3584686 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 34, size: 3474066 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 28, size: 3627243 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 28, size: 4514440 },
              { file: "Appendix.pdf", label: "Appendix", kind: "extra", pages: 20, size: 4014161 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 3658595 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 29, size: 3825273 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 15, size: 2310922 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 3139305 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 22, size: 2806423 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 2476224 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 20, size: 2616778 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 23, size: 3833663 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 10, size: 2005159 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 13, size: 2019202 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 1999899 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 18, size: 3449817 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 13, size: 2271257 }
            ]
          },
          {
            id: "math-i",
            name: "Mathematics — Part I",
            folder: "MATH-I",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 2787821 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 15, size: 1497655 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 25, size: 2875060 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 27, size: 2489935 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 24, size: 2254660 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 26, size: 2191396 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 37, size: 3325755 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 19, size: 1799139 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 27, size: 2726466 }
            ]
          },
          {
            id: "math-ii",
            name: "Mathematics — Part II",
            folder: "MATH-II",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 3136735 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 897066 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 29, size: 2491590 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 1596404 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 34, size: 3617750 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 38, size: 3193269 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 42, size: 3717036 }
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
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 4695012 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 11114223 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 46, size: 10022190 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 3891012 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 41, size: 6828378 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 3314851 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 60, size: 9826486 }
            ]
          },
          {
            id: "sanskrit-r2",
            name: "Sanskrit — R2",
            folder: "SANSKRIT - R2",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 12224377 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 10, size: 17327841 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 11, size: 32830663 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 12, size: 19979221 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 11, size: 19480330 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 24818148 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 23615368 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 20162231 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 19, size: 25168210 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 12, size: 17738856 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 24, size: 25784946 }
            ]
          },
          {
            id: "sanskrit-shardha",
            name: "Sanskrit — Shardha",
            folder: "SANSKRIT-SHARDHA",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 10565167 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 11915114 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 13, size: 15170715 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 21044223 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 21152224 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 11605059 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 20513082 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 16011897 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 14269375 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 15, size: 19242350 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 18, size: 15997042 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 16, size: 12483865 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 6, size: 6495817 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 6839751 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 6469063 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 15, size: 7002311 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 8, size: 9280585 }
            ]
          },
          {
            id: "science",
            name: "Science",
            folder: "SCIENCE",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 20, size: 9506968 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 3601705 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 11024748 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 13793111 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 24, size: 7393239 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 11737442 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 22, size: 7413450 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 24, size: 7711075 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 22, size: 5780286 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 22, size: 6766201 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 24, size: 14325226 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 20, size: 10808712 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 24, size: 15495811 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 21, size: 15306165 }
            ]
          },
          {
            id: "skill-education",
            name: "Skill Education",
            folder: "SKILL EDUCATION",
            icon: "building",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 28, size: 7855061 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 3131548 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 2878394 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 3087746 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 1344429 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 3884070 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 22, size: 3166575 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 3684631 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 8, size: 1216140 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 22, size: 3905771 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 22, size: 3483802 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 22, size: 3344471 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 1623974 }
            ]
          },
          {
            id: "social-science-i",
            name: "Social Science — Part I",
            folder: "SOCIAL SCIENCE - I",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 11838106 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 2124125 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 26, size: 21129721 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 15986941 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 34, size: 8837251 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 42, size: 6124480 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 24, size: 2529682 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 22, size: 2741125 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1540875 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 26, size: 7568176 }
            ]
          },
          {
            id: "social-science-ii",
            name: "Social Science — Part II",
            folder: "SOCIAL SCIENCE - II",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 18568532 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 14513466 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 24, size: 18278356 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 36, size: 6552247 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 26, size: 3465612 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 2001009 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 7450654 }
            ]
          }
        ]
      },
      10: {
        id: 10,
        root: "10TH CLASS",
        label: "Class 10",
        subjects: [
          {
            id: "english-words-and-expressions",
            name: "English — Words and Expressions",
            folder: "ENGLISH - WORDS AND EXPRESSIONS",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2123341 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 2535165 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 2536302 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 2490145 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 2364968 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 2872022 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 20, size: 3388017 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 2975521 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 15, size: 2559814 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 19, size: 3070888 }
            ]
          },
          {
            id: "english-first-flight",
            name: "English — First Flight",
            folder: "ENGLISH-FIRST FLIGHT",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1516355 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 15, size: 2134196 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 2177329 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 2324820 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 1954669 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 2114261 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 1944893 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 17, size: 2406051 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 1546451 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 21, size: 2434690 }
            ]
          },
          {
            id: "english-foot-prints-without-feet",
            name: "English — Footprints Without Feet",
            folder: "ENGLISH-FOOT-PRINTS WITHOUT FEET",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1925309 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 2652517 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 2284460 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 2490292 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 2287341 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 2359246 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 2419429 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 8, size: 2758349 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 2878483 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 15, size: 4077029 }
            ]
          },
          {
            id: "hindi-kritika",
            name: "Hindi — Kritika",
            folder: "HINDI-KRITIKA",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1434750 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 1050928 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1311668 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 503374 },
              { file: "B-WRITER INFO.pdf", label: "Writer Info", kind: "extra", pages: 2, size: 175335 }
            ]
          },
          {
            id: "hindi-sanchay",
            name: "Hindi — Sanchay",
            folder: "HINDI-SANCHAY",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1617413 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 19, size: 2254812 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 1920384 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 13, size: 1813507 },
              { file: "B-WRITIER INTRODUCTION.pdf", label: "Writers Introduction", kind: "extra", pages: 4, size: 941748 }
            ]
          },
          {
            id: "hindi-sheetij",
            name: "Hindi — Sheetij",
            folder: "HINDI-SHEETIJ",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2154067 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 1071027 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 7, size: 758840 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 457768 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 739044 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 7, size: 691227 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 8, size: 1018107 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 857578 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 836354 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 6, size: 613122 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 12, size: 1301708 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 12, size: 1079393 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 8, size: 714974 }
            ]
          },
          {
            id: "hindi-sparsh",
            name: "Hindi — Sparsh",
            folder: "HINDI-SPARSH",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1872908 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 1354948 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 5, size: 1123727 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 7, size: 1212060 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 1159929 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 5, size: 1036148 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 5, size: 1087751 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 5, size: 1277690 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 17, size: 2088386 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 1394757 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 12, size: 1492464 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 10, size: 1375055 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 8, size: 1355776 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 1466922 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 10, size: 1503932 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATHS",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1969484 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 1534149 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1686285 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 2084232 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 11, size: 1499207 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 24, size: 2357823 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 26, size: 2799087 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 2152902 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 2230227 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 11, size: 1838085 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 1366412 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 7, size: 1310079 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 1620005 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 31, size: 2803743 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 16, size: 1847788 },
              { file: "B-ANSWER SHINTS.pdf", label: "Answer Hints", kind: "extra", pages: 13, size: 1561426 },
              { file: "C-MATHEMATICAL MODELLING A2.pdf", label: "Mathematical Modelling A2", kind: "extra", pages: 11, size: 1452288 },
              { file: "D-PROOFS IN MATHEMATICS A1.pdf", label: "Proofs in Mathematics A1", kind: "extra", pages: 21, size: 2024250 }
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
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1025946 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 10, size: 2025466 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 2539181 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 12, size: 2232858 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 17, size: 6689724 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 25, size: 10285590 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 34, size: 8162298 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 22, size: 3769466 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 32, size: 4594393 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 2696885 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 12, size: 2919978 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 12, size: 3428354 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 10, size: 2146397 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 2654293 }
            ]
          },
          {
            id: "sanskrit-abhayaaswaayan",
            name: "Sanskrit — Abhayaaswaayan",
            folder: "SANSKRIT-ABHAYAASWAAYAN",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1597414 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 10, size: 1026071 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 7, size: 782831 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 3, size: 488817 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 2210970 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 7, size: 797684 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 1045523 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 972138 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 19, size: 1735258 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 5, size: 634572 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 3, size: 478678 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 5, size: 706403 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 5, size: 647116 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 7, size: 767918 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 830962 },
              { file: "B-व्यवहार-वाकयाठन.pdf", label: "Vyavahar Vakyatana", kind: "extra", pages: 11, size: 1066066 }
            ]
          },
          {
            id: "sanskrit-semushi",
            name: "Sanskrit — Semushi",
            folder: "SANSKRIT-SEMUSHI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 2457029 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1077442 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 833752 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 855993 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 675858 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 8, size: 654748 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 860315 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 803863 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 580818 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 8, size: 757221 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 9, size: 719024 }
            ]
          },
          {
            id: "sanskrit-wayaakaranwithi",
            name: "Sanskrit — Wayaakaranwithi",
            folder: "SANSKRIT-WAYAAKARANWITHI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1980298 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 1155582 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 4, size: 835334 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 2166880 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 974361 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 8, size: 1140436 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 5, size: 924559 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 7, size: 1032619 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 40, size: 3525554 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 9, size: 1200826 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 14, size: 1571728 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 5, size: 898581 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 25, size: 2441622 },
              { file: "B-I. शब्‍दरूपाणि.pdf", label: "Shabdarupani I", kind: "extra", pages: 25, size: 2382573 },
              { file: "C-II. धातुरूपाणि.pdf", label: "Dhaturupani II", kind: "extra", pages: 52, size: 4325083 }
            ]
          },
          {
            id: "science",
            name: "Science",
            folder: "SCIENCE",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 3429027 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 4161216 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 3958510 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 21, size: 2891263 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 21, size: 12420418 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 21, size: 9022079 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 2378288 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 15, size: 4057580 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 18120968 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 27, size: 2745224 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 1725226 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 24, size: 2595813 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 13, size: 2215684 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 10, size: 4194929 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 3, size: 825615 }
            ]
          },
          {
            id: "social-science-ii-india-and-the-contemporary-world",
            name: "Social Science — India and the Contemporary World II",
            folder: "SOCIAL SCIENCE - II - INDIA AND THE CONTEMPORARY WORLD",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1952381 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 5649051 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 22, size: 5057222 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 28, size: 6060574 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 24, size: 6015785 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 26, size: 5466596 }
            ]
          },
          {
            id: "social-science-understanding-economic-development",
            name: "Social Science — Understanding Economic Development",
            folder: "SOCIAL SCIENCE - UNDERSTANDING ECONOMIC DEVELOPMENT",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 13, size: 1886551 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 2484758 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 2697302 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 3375236 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 20, size: 3584392 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 19, size: 3184018 }
            ]
          },
          {
            id: "social-science-i",
            name: "Social Science — Part I",
            folder: "SOCIAL SCIENCE-I",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1563608 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1799171 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 1586082 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 1984576 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 2251016 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 2698946 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 1643551 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 13, size: 2201818 },
              { file: "B-Appendix-I.pdf", label: "Appendix I", kind: "extra", pages: 5, size: 449784 }
            ]
          },
          {
            id: "social-scienec-democratic-policts-ii",
            name: "Social Science — Democratic Politics II",
            folder: "SOCIAL SCIENEC - DEMOCRATIC POLICTS-II",
            icon: "globe",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2115669 },
              { file: "B-PRELIMS.pdf", label: "Prelims B", kind: "prelims", pages: 14, size: 2115669 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1865598 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 2696611 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 2358657 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 17, size: 3555972 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 2164380 }
            ]
          }
        ]
      },
      11: {
        id: 11,
        repo: "onlinechesseventsind-cmyk/NCERT-11TH-CLASS",
        root: "11TH CLASS",
        label: "Class 11",
        subjects: [
          {
            id: "accountancy-ii",
            name: "Accountancy — Part II",
            folder: "ACCOUNTANCY-II",
            icon: "wallet",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1073117 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 41, size: 3163174 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 71, size: 890410 }
            ]
          },
          {
            id: "accounting-i",
            name: "Accountancy — Part I",
            folder: "ACCOUNTING-I",
            icon: "wallet",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1585314 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 24, size: 2501285 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 21, size: 2188183 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 53, size: 3964354 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 61, size: 5009498 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 1814603 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 46, size: 3544329 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 51, size: 3910880 }
            ]
          },
          {
            id: "biology",
            name: "Biology",
            folder: "BIOLOGY",
            icon: "leaf",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2951992 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 2263862 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 13, size: 3293573 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 5180471 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 6218080 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 3431444 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 8, size: 1899888 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 1012169 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 19, size: 6985475 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 1851950 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 11, size: 2488691 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 22, size: 2676946 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 13, size: 1652489 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 15, size: 1921695 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 12, size: 2051478 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 12, size: 3105390 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 12, size: 1772375 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 13, size: 4499800 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 9, size: 4252755 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 14, size: 2129866 }
            ]
          },
          {
            id: "biotechnology",
            name: "Biotechnology",
            folder: "BIOTECHNOLOGY",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2202058 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 22, size: 3402828 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 27, size: 12158891 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 35, size: 4998201 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2493293 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 42, size: 6183464 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 21, size: 5036515 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 51, size: 8516293 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 2647640 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 23, size: 3172920 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 14, size: 2061406 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 1666492 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 38, size: 4677993 }
            ]
          },
          {
            id: "business-studies",
            name: "Business Studies",
            folder: "BUSINESS STUDIES",
            icon: "building",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1005516 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 25, size: 1968175 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 31, size: 2409624 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 1735224 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 34, size: 2690463 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 1954583 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 1442619 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 1572014 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 26, size: 2210033 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 17, size: 1330214 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 31, size: 2428011 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 38, size: 3201911 }
            ]
          },
          {
            id: "chemistry-i",
            name: "Chemistry — Part I",
            folder: "CHEMISTRY-I",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2228753 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 4007589 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 45, size: 5484319 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 26, size: 3442597 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 36, size: 4543597 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 32, size: 5123690 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 53, size: 5673525 },
              { file: "B-answers.pdf", label: "Answers", kind: "extra", pages: 6, size: 1004028 },
              { file: "C-Appendix.pdf", label: "Appendix", kind: "extra", pages: 14, size: 1629935 }
            ]
          },
          {
            id: "chesmistry-ii",
            name: "Chemistry — Part II",
            folder: "CHESMISTRY-II",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1612754 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 21, size: 1929426 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 39, size: 4461600 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 33, size: 3296381 },
              { file: "B-Answer to Some Selected Problems.pdf", label: "Answer to Some Selected Problems", kind: "extra", pages: 5, size: 491449 }
            ]
          },
          {
            id: "computer-science",
            name: "Computer Science",
            folder: "COMPUTER SCIENCE",
            icon: "monitor",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2424016 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 26, size: 2907302 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 2159869 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 2398996 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 26, size: 3306722 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 34, size: 3410164 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 22, size: 2596999 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 32, size: 3067300 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 1620920 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 18, size: 1925256 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 22, size: 2255804 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 24, size: 2946115 }
            ]
          },
          {
            id: "creative-writing-srijan-i",
            name: "Creative Writing — Srijan I",
            folder: "CREATIVE WRITING - SRIJAN-I",
            icon: "edit",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 3501282 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 30, size: 5270311 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 54, size: 9895815 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 76, size: 11963544 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 52, size: 9481967 }
            ]
          },
          {
            id: "economic-indian-development",
            name: "Economics — Indian Economic Development",
            folder: "ECONOMIC - INDIAN DEVELOPMENT",
            icon: "chart",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2343424 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 15, size: 2236190 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 2528814 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 21, size: 2919439 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2940292 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 3122347 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 23, size: 2210661 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 17, size: 4319039 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 19, size: 2780725 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 10, size: 1196569 }
            ]
          },
          {
            id: "economics-statistics",
            name: "Economics — Statistics",
            folder: "ECONOMICS-STATISTICS",
            icon: "chart",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1892051 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 1301308 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 13, size: 1821938 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 2165595 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2287486 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 1384553 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 1964131 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 15, size: 1201974 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 1890976 }
            ]
          },
          {
            id: "english-hornbill",
            name: "English — Hornbill",
            folder: "ENGLISH-HORNBILL",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 4509569 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 1496644 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 1273674 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 1904694 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 8, size: 1190268 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 14, size: 1610268 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 13, size: 1624715 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 7, size: 1195491 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 4, size: 893381 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 3, size: 821168 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 5, size: 1094847 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 1247373 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 3, size: 821126 }
            ]
          },
          {
            id: "english-snapshots",
            name: "English — Snapshots",
            folder: "ENGLISH-SNAPSHOTS",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2527903 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 1217662 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 5, size: 928303 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 2201871 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 5, size: 934375 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 8, size: 1275197 }
            ]
          },
          {
            id: "english-woven-words",
            name: "English — Woven Words",
            folder: "ENGLISH-WOVEN WORDS",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1253466 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 1126008 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 1241756 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 1709277 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 19, size: 1772438 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 925260 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 23, size: 2040233 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 1571936 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 985247 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 3, size: 729439 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 2, size: 653773 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 3, size: 719282 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 3, size: 725644 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 2, size: 656940 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 2, size: 654294 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 3, size: 752456 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 5, size: 1107937 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 3, size: 719481 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 3, size: 727819 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 5, size: 872728 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 4, size: 767874 },
              { file: "CHAPTER-21.pdf", label: "Chapter 21", kind: "chapter", number: 21, pages: 6, size: 973829 },
              { file: "CHAPTER-22.pdf", label: "Chapter 22", kind: "chapter", number: 22, pages: 3, size: 722812 },
              { file: "CHAPTER-23.pdf", label: "Chapter 23", kind: "chapter", number: 23, pages: 8, size: 1055456 },
              { file: "CHAPTER-24.pdf", label: "Chapter 24", kind: "chapter", number: 24, pages: 13, size: 1857751 },
              { file: "CHAPTER-25.pdf", label: "Chapter 25", kind: "chapter", number: 25, pages: 8, size: 1053891 },
              { file: "CHAPTER-26.pdf", label: "Chapter 26", kind: "chapter", number: 26, pages: 6, size: 922113 },
              { file: "CHAPTER-27.pdf", label: "Chapter 27", kind: "chapter", number: 27, pages: 11, size: 1243784 }
            ]
          },
          {
            id: "geography-fundamental",
            name: "Geography — Fundamentals of Physical Geography",
            folder: "GEOGRAPHY-FUNDAMENTAL",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1679226 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 1209297 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 656847 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 1076780 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 9, size: 914729 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 11, size: 953177 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 1511136 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 4, size: 412485 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 917211 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 10, size: 1141566 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 5, size: 487225 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 8, size: 1250723 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 980507 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 6, size: 640870 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 7, size: 660142 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 6, size: 464399 }
            ]
          },
          {
            id: "geography-india",
            name: "Geography — India Physical Environment",
            folder: "GEOGRAPHY-INDIA",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1743717 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 6, size: 1009811 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1051256 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 980864 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 2025865 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 1715086 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 21, size: 3089981 }
            ]
          },
          {
            id: "geography-practical-work",
            name: "Geography — Practical Work in Geography",
            folder: "GEOGRAPHY-PRACTICAL WORK",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1421280 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 2784365 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 850847 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 1014383 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 1521586 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 3066282 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 24, size: 3833903 }
            ]
          },
          {
            id: "hindi-antar",
            name: "Hindi — Antar",
            folder: "HINDI-ANTAR",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2063900 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 22, size: 2057301 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 1487739 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 8, size: 1108609 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 11, size: 1360953 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 8, size: 1115317 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 17, size: 1732214 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 1606791 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1331137 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 1018900 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 5, size: 867491 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 5, size: 861509 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 1123790 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 5, size: 881338 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 8, size: 1064298 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 6, size: 942759 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 5, size: 868995 }
            ]
          },
          {
            id: "hindi-antral",
            name: "Hindi — Antral",
            folder: "HINDI-ANTRAL",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2215613 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 2056758 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 44, size: 3421568 }
            ]
          },
          {
            id: "hindi-aroh",
            name: "Hindi — Aroh",
            folder: "HINDI-AROH",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1587969 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 19, size: 1994382 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 11, size: 1413261 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 13, size: 1472071 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 1244732 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 14, size: 1572794 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 21, size: 1990733 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 1487763 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 936085 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 6, size: 1006065 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 4, size: 827019 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 7, size: 1170291 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 6, size: 977252 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 5, size: 862328 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 4, size: 797923 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 6, size: 931139 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 6, size: 967438 }
            ]
          },
          {
            id: "hindi-vitan",
            name: "Hindi — Vitan",
            folder: "HINDI-VITAN",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1638118 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 1180798 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 12, size: 1768269 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 38, size: 3307895 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 1596811 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 2, size: 693828 }
            ]
          },
          {
            id: "history-themes-in-world-history",
            name: "History — Themes in World History",
            folder: "HISTORY-THEMES IN WORLD HISTORY",
            icon: "landmark",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 6700629 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 3791345 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 48, size: 6147230 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 1797020 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 20, size: 3101174 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 2157034 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 30, size: 3691877 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 36, size: 3736350 }
            ]
          },
          {
            id: "home-science-i",
            name: "Home Science — Part I",
            folder: "HOME SCIENCE - I",
            icon: "home",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1649660 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 4, size: 813446 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 23, size: 2391230 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 19, size: 2178068 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 1427156 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 16, size: 1924729 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 2168849 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 60, size: 4111416 }
            ]
          },
          {
            id: "home-science-ii",
            name: "Home Science — Part II",
            folder: "HOME SCIENCE - II",
            icon: "home",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1603146 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 2207799 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 1927065 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 1858921 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 1997030 }
            ]
          },
          {
            id: "indian-art-i",
            name: "Indian Art — Part I",
            folder: "INDIAN ART - I",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 11, size: 10601296 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 6696613 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 9807755 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 8, size: 18397475 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 34, size: 58191158 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 7, size: 6276190 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 35, size: 61441291 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 7289699 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 24, size: 24256639 }
            ]
          },
          {
            id: "information-practices",
            name: "Information Practices",
            folder: "INFORMATION PRACTICES",
            icon: "monitor",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 3440882 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 2081633 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 2633151 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 24, size: 2750555 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 26, size: 2629735 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 14, size: 1937000 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 2864938 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 2607148 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 32, size: 3368749 }
            ]
          },
          {
            id: "knowledge-traditions-practices-of-india",
            name: "Knowledge Traditions and Practices of India",
            folder: "KNOWLEDGE TRADITIONS PRACTICES OF INDIA",
            icon: "book-open",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2420746 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 18, size: 9400123 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 4430176 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 24, size: 16490894 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 8347097 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 4428620 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 3914364 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 4758552 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 18, size: 3975661 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 6359053 }
            ]
          },
          {
            id: "maths",
            name: "Mathematics",
            folder: "MATHS",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1933522 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 23, size: 2223290 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 19, size: 2048256 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 33, size: 3036342 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 1559701 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 11, size: 1361673 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 26, size: 2407476 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 1286287 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 1721128 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 25, size: 2468017 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 32, size: 3045392 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 1256066 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 40, size: 3426516 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 32, size: 2851701 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 25, size: 2329163 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 22, size: 2129910 },
              { file: "C-Appendix.pdf", label: "Appendix", kind: "extra", pages: 9, size: 1213857 },
              { file: "D-Appendix-II.pdf", label: "Appendix II", kind: "extra", pages: 12, size: 1489582 },
              { file: "E-SUPPLEMENTARY MATERIAL.pdf", label: "Supplementary Material", kind: "extra", pages: 8, size: 1217113 }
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
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1394580 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 2574894 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 17, size: 2955608 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 2832950 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 80, size: 9688034 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 81, size: 9433781 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 41, size: 6163855 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 21, size: 3155077 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 16, size: 3188254 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 12, size: 2525476 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 28, size: 3787877 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 11, size: 2777566 }
            ]
          },
          {
            id: "physics-i",
            name: "Physics — Part I",
            folder: "PHYSICS-I",
            icon: "compass",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1890608 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1131750 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1428396 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 2199149 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 22, size: 2107298 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 21, size: 1989036 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 35, size: 4225580 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 17, size: 1803762 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 9, size: 700119 },
              { file: "C-APPENDICES.pdf", label: "Appendices", kind: "extra", pages: 16, size: 3782697 }
            ]
          },
          {
            id: "physics-ii",
            name: "Physics — Part II",
            folder: "PHYSICS-II",
            icon: "compass",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1443978 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 13, size: 1223622 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 22, size: 2186730 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 24, size: 2259386 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 1810896 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 15, size: 1478476 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 19, size: 1595588 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 22, size: 2026091 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 15, size: 1082761 }
            ]
          },
          {
            id: "political-science-indian-constitution-at-work",
            name: "Political Science — Indian Constitution at Work",
            folder: "POLITICAL SCIENCE - INDIAN CONSTITUTION AT WORK",
            icon: "scale",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2573926 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 25, size: 2901658 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 25, size: 2952859 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 27, size: 3215871 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 22, size: 2863400 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 24, size: 3140019 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 26, size: 3060417 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 26, size: 3582494 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 2719865 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 24, size: 2613189 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 23, size: 2537542 }
            ]
          },
          {
            id: "political-science-theory",
            name: "Political Science — Political Theory",
            folder: "POLITICAL SCIENCE - THEORY",
            icon: "scale",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1021661 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 1774587 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 2077214 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 2916793 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 2039898 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 1840677 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 2573692 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 2710837 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 18, size: 2309489 }
            ]
          },
          {
            id: "psychology",
            name: "Psychology",
            folder: "PSYCHOLOGY",
            icon: "brain",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2468176 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 18, size: 1926666 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 21, size: 2123658 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 2088306 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 17, size: 1956024 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 1939481 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 1663541 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 17, size: 2325509 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1499436 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 11, size: 1260800 }
            ]
          },
          {
            id: "sangeet",
            name: "Sangeet",
            folder: "SANGEET",
            icon: "spark",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 22, size: 4168719 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 3103831 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 8, size: 2735859 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 2415547 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 10, size: 2943447 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 3160744 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 3044407 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 3827769 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 2807255 },
              { file: "B-WRITERS INTRODUCTION.pdf", label: "Writers Introduction", kind: "extra", pages: 21, size: 4326789 }
            ]
          },
          {
            id: "sangeet-ii",
            name: "Sangeet — Part II",
            folder: "SANGEET - II",
            icon: "spark",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 3846258 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 15, size: 2955330 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 13, size: 2812551 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 3042011 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 2307429 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 2724393 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 72, size: 7022403 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 11, size: 2070928 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 28, size: 4829009 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 18, size: 2907783 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 20, size: 3929037 }
            ]
          },
          {
            id: "sanskrit-bhaswati",
            name: "Sanskrit — Bhaswati",
            folder: "SANSKRIT-BHASWATI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 40, size: 3272543 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 6, size: 909409 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 5, size: 841000 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 910474 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 929462 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 7, size: 996935 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 6, size: 922290 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 899332 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 1030126 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 1038033 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 6, size: 925308 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 11, size: 1238063 }
            ]
          },
          {
            id: "sanskrit-shashwati",
            name: "Sanskrit — Shashwati",
            folder: "SANSKRIT-SHASHWATI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 40, size: 3694306 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 5, size: 851941 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 7, size: 3277272 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 5, size: 1601126 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 926304 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 5, size: 1802591 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 1514457 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 6, size: 2767878 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1304334 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 5, size: 2786748 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 9, size: 1529120 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 17, size: 1608935 }
            ]
          },
          {
            id: "sociology-intro",
            name: "Sociology — Introducing Sociology",
            folder: "SOCIOLOGY-INTRO",
            icon: "users",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1300699 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 23, size: 4474983 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 1947272 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 23, size: 4587847 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 19, size: 2593612 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 21, size: 1895827 }
            ]
          },
          {
            id: "sociology-understanding-society",
            name: "Sociology — Understanding Society",
            folder: "SOCIOLOGY-UNDERSTANDING SOCIETY",
            icon: "users",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1670402 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 2118404 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 29, size: 2839790 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 1811005 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 17, size: 2241957 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 21, size: 2415918 }
            ]
          }
        ]
      },
      12: {
        id: 12,
        repo: "onlinechesseventsind-cmyk/NCERT-12TH-CLASS",
        root: "12TH CLASS",
        label: "Class 12",
        subjects: [
          {
            id: "accountancy",
            name: "Accountancy — Part I",
            folder: "ACCOUNTANCY",
            icon: "wallet",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 2116295 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 47, size: 3624975 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 59, size: 4382260 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 49, size: 3749936 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 39, size: 3055845 }
            ]
          },
          {
            id: "accountancy-computerised",
            name: "Accountancy — Computerised",
            folder: "ACCOUNTANCY-COMPUTERISED",
            icon: "wallet",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 937002 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 16, size: 1233932 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 70, size: 9379661 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 2826450 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 20, size: 2820879 }
            ]
          },
          {
            id: "accountancy-ii",
            name: "Accountancy — Part II",
            folder: "ACCOUNTANCY-II",
            icon: "wallet",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1684905 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 74, size: 5566363 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 69, size: 5226291 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 27, size: 2423321 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 23, size: 2175289 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 47, size: 3770109 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 46, size: 3722022 }
            ]
          },
          {
            id: "biology",
            name: "Biology",
            folder: "BIOLOGY",
            icon: "leaf",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 573875 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 25, size: 36802891 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 15, size: 64451743 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 1257758 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 28, size: 19209703 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 31, size: 4133881 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 17, size: 12722180 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 22, size: 4502597 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 12940104 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 16, size: 3136998 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 11, size: 1493323 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 17, size: 1555427 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 11, size: 2415025 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 13, size: 2344750 }
            ]
          },
          {
            id: "biotechnology",
            name: "Biotechnology",
            folder: "BIOTECHNOLOGY",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1676207 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 879863 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 2613002 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 40, size: 5853733 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 44, size: 5412686 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 30, size: 3985241 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 26, size: 2797249 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 18, size: 2005073 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 24, size: 3347662 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 22, size: 2606842 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 22, size: 2609558 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 36, size: 3503635 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 34, size: 3695748 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 20, size: 1733841 }
            ]
          },
          {
            id: "business-studies-i",
            name: "Business Studies — Part I",
            folder: "BUSINESS STUDIES - I",
            icon: "building",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 2851720 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 29, size: 2822372 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 39, size: 3490574 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 22, size: 2328608 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 1992276 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 30, size: 2964716 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 30, size: 2915161 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 32, size: 3024689 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 1841680 }
            ]
          },
          {
            id: "business-studies-ii",
            name: "Business Studies — Part II",
            folder: "BUSINESS STUDIES - II",
            icon: "building",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 2681633 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 27, size: 2921632 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 47, size: 4419582 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 2219285 }
            ]
          },
          {
            id: "chemistry-i",
            name: "Chemistry — Part I",
            folder: "CHEMISTRY - I",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2854404 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 30, size: 3944788 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 30, size: 4383876 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 28, size: 3984702 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 29, size: 4187695 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 23, size: 3698309 },
              { file: "B-Answers.pdf", label: "Answers", kind: "extra", pages: 5, size: 949452 },
              { file: "C-APPENDIX.pdf", label: "Appendix", kind: "extra", pages: 13, size: 1507101 }
            ]
          },
          {
            id: "chemistry-ii",
            name: "Chemistry — Part II",
            folder: "CHEMISTRY - II",
            icon: "flask",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2388903 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 34, size: 4346904 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 34, size: 4595173 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 32, size: 4386923 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 22, size: 2920268 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 22, size: 3124512 },
              { file: "B-ANWERS.pdf", label: "Answers", kind: "extra", pages: 6, size: 1132192 }
            ]
          },
          {
            id: "computer-science",
            name: "Computer Science",
            folder: "COMPUTER SCIENCE",
            icon: "monitor",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1359494 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 18, size: 1815052 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 20, size: 1767361 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 1449522 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 1685005 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 14, size: 1576140 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 1424894 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 14, size: 1413781 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 1808033 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 50, size: 4205504 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 22, size: 2858006 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 20, size: 3778574 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 18, size: 2020123 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 8, size: 776240 }
            ]
          },
          {
            id: "creative-writing-srijan",
            name: "Creative Writing — Srijan",
            folder: "CREATIVE WRITING - SRIJAN",
            icon: "edit",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 12982890 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 74, size: 18742747 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 50, size: 17235797 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 40, size: 9791661 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 26, size: 7064520 }
            ]
          },
          {
            id: "economics-intro-macro",
            name: "Economics — Introductory Macroeconomics",
            folder: "ECONOMICS - INTRO MACRO",
            icon: "chart",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1569596 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 1042990 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 27, size: 2243542 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 1623051 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 1556618 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 19, size: 2191693 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 15, size: 1363711 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 7, size: 569408 }
            ]
          },
          {
            id: "economics-intro-micro",
            name: "Economics — Introductory Microeconomics",
            folder: "ECONOMICS - INTRO MICRO",
            icon: "chart",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 2071475 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 1290029 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 28, size: 4066289 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 17, size: 2154687 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2462352 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 2253618 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 3, size: 370885 }
            ]
          },
          {
            id: "english-flamingo",
            name: "English — Flamingo",
            folder: "ENGLISH-FLAMINGO",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1989663 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1746415 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1598602 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 747434 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 13, size: 1628832 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 11, size: 1556236 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 1459971 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 1357932 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1562142 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 3, size: 553397 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 3, size: 704941 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 2, size: 461182 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 3, size: 405159 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 5, size: 647399 }
            ]
          },
          {
            id: "english-kaleidoscope",
            name: "English — Kaleidoscope",
            folder: "ENGLISH-KALEIDOSCOPE",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1289867 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 1443726 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 1388965 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 1906870 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 32, size: 2819235 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 19, size: 2101330 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 4, size: 996575 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 3, size: 896882 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 2659268 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 4, size: 966184 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 2, size: 852619 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 2, size: 815166 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 2, size: 856706 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 5, size: 1023717 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 18, size: 1893577 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 13, size: 1538959 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 16, size: 1893122 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 11, size: 1442177 },
              { file: "CHAPTER-18.pdf", label: "Chapter 18", kind: "chapter", number: 18, pages: 15, size: 1698076 },
              { file: "CHAPTER-19.pdf", label: "Chapter 19", kind: "chapter", number: 19, pages: 12, size: 1506037 },
              { file: "CHAPTER-20.pdf", label: "Chapter 20", kind: "chapter", number: 20, pages: 21, size: 2085124 },
              { file: "CHAPTER-21.pdf", label: "Chapter 21", kind: "chapter", number: 21, pages: 15, size: 1789493 }
            ]
          },
          {
            id: "english-vistas",
            name: "English — Vistas",
            folder: "ENGLISH-VISTAS",
            icon: "languages",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 4159684 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 1429454 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1654688 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 1279463 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 23, size: 2548205 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 15, size: 2003462 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 1387791 }
            ]
          },
          {
            id: "fine-art-ii",
            name: "Fine Art — Part II",
            folder: "FINE ART - II",
            icon: "edit",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 3943053 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 2584807 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 25, size: 7321742 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 5316239 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 6007229 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 5448169 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 14, size: 3167283 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 28, size: 5042007 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 17, size: 5316460 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 9, size: 1383100 }
            ]
          },
          {
            id: "geography-fundamental",
            name: "Geography — Fundamentals of Human Geography",
            folder: "GEOGRAPHY-FUNDAMENTAL",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1715803 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 6, size: 2469187 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 1666522 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 9, size: 1048869 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 5575426 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 9, size: 2603065 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 9, size: 2099855 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 4694337 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 7, size: 2208987 },
              { file: "B-APPENDIX.pdf", label: "Appendix", kind: "extra", pages: 3, size: 243989 },
              { file: "C-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 3, size: 831768 }
            ]
          },
          {
            id: "geography-indian-eco",
            name: "Geography — India: People and Economy",
            folder: "GEOGRAPHY-INDIAN ECO",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1670270 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 1939644 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 727003 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 20, size: 2549691 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 12, size: 1788698 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 13, size: 1813942 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 9, size: 1184837 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 11, size: 1615599 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 9, size: 1227568 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 11, size: 1650346 },
              { file: "B-Appendix.pdf", label: "Appendix", kind: "extra", pages: 12, size: 981155 }
            ]
          },
          {
            id: "geography-practical-work-ii",
            name: "Geography — Practical Work in Geography II",
            folder: "GEOGRAPHY-PRACTICAL WORK II",
            icon: "map",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1828900 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 1341273 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1040520 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 23, size: 3242527 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 19, size: 2263733 }
            ]
          },
          {
            id: "hiind-antral-ii",
            name: "Hindi — Antral II",
            folder: "HIIND-ANTRAL II",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2079602 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 11, size: 1294141 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 9, size: 846817 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 12, size: 1243059 }
            ]
          },
          {
            id: "hindi-antra",
            name: "Hindi — Antra",
            folder: "HINDI-ANTRA",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1479940 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 7, size: 812139 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 693011 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 673785 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 7, size: 738677 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 6, size: 639885 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 7, size: 688011 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 7, size: 729320 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 6, size: 659822 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 4, size: 469681 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 1379791 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 9, size: 1093389 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 12, size: 1288393 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 11, size: 1162222 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 9, size: 1179982 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 8, size: 1264867 },
              { file: "CHAPTER-16.pdf", label: "Chapter 16", kind: "chapter", number: 16, pages: 13, size: 1279308 },
              { file: "CHAPTER-17.pdf", label: "Chapter 17", kind: "chapter", number: 17, pages: 12, size: 1234174 }
            ]
          },
          {
            id: "hindi-aroh",
            name: "Hindi — Aroh",
            folder: "HINDI-AROH",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1985781 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 8, size: 2762480 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 6, size: 1331287 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 6, size: 1364412 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 6, size: 1267255 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 5, size: 1155786 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 6, size: 1332765 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 11, size: 1876820 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 5, size: 1130921 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 5, size: 1178439 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 17, size: 2917378 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 13, size: 2220560 },
              { file: "CHAPTER-12.pdf", label: "Chapter 12", kind: "chapter", number: 12, pages: 9, size: 1727608 },
              { file: "CHAPTER-13.pdf", label: "Chapter 13", kind: "chapter", number: 13, pages: 12, size: 2038094 },
              { file: "CHAPTER-14.pdf", label: "Chapter 14", kind: "chapter", number: 14, pages: 10, size: 1988430 },
              { file: "CHAPTER-15.pdf", label: "Chapter 15", kind: "chapter", number: 15, pages: 9, size: 1444509 }
            ]
          },
          {
            id: "hindi-vitan",
            name: "Hindi — Vitan",
            folder: "HINDI-VITAN",
            icon: "languages",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 3806743 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 20, size: 1642368 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1315468 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 966923 },
              { file: "B-WRITING INTRODUCTION.pdf", label: "Writing Introduction", kind: "extra", pages: 2, size: 219940 }
            ]
          },
          {
            id: "history-i",
            name: "History — Themes in Indian History I",
            folder: "HISTORY-I",
            icon: "landmark",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2258845 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 27, size: 4431949 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 25, size: 3994083 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 29, size: 4221355 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 33, size: 9299015 }
            ]
          },
          {
            id: "history-ii",
            name: "History — Themes in Indian History II",
            folder: "HISTORY-II",
            icon: "landmark",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 7210704 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 25, size: 3521329 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 30, size: 4555758 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 26, size: 5130389 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 31, size: 4839791 }
            ]
          },
          {
            id: "history-iii",
            name: "History — Themes in Indian History III",
            folder: "HISTORY-III",
            icon: "landmark",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 2427559 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 31, size: 3688788 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 28, size: 3510317 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 30, size: 4258469 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 29, size: 3012822 }
            ]
          },
          {
            id: "home-science-i",
            name: "Home Science — Part I",
            folder: "HOME SCIENCE - I",
            icon: "home",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 3099059 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 28, size: 2992819 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 17, size: 1868236 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 2000072 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 14, size: 1789166 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 24, size: 3147918 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 17, size: 1985701 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 37, size: 3322166 }
            ]
          },
          {
            id: "home-science-ii",
            name: "Home Science — Part II",
            folder: "HOME SCIENCE - II",
            icon: "home",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 24, size: 3016974 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 23, size: 4746335 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1675249 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 1769160 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 17, size: 2026865 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 19, size: 2150669 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 15, size: 1874680 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 33, size: 3036249 }
            ]
          },
          {
            id: "informatics-practices",
            name: "Informatics Practices",
            folder: "INFORMATICS PRACTICES",
            icon: "monitor",
            accent: "blue",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 10, size: 1602774 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 26, size: 2892855 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 36, size: 3381235 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 42, size: 3860952 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 32, size: 4033208 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 30, size: 4449562 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 28, size: 3314437 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 2019552 }
            ]
          },
          {
            id: "math-i",
            name: "Mathematics — Part I",
            folder: "MATH-I",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 1975316 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 17, size: 1405041 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 1433383 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 42, size: 3437138 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 28, size: 2053094 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 43, size: 3221347 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 40, size: 3282999 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 17, size: 1263154 },
              { file: "C-Appendix.pdf", label: "Appendix", kind: "extra", pages: 9, size: 707655 },
              { file: "D-Appendix-II.pdf", label: "Appendix II", kind: "extra", pages: 12, size: 1099978 }
            ]
          },
          {
            id: "math-ii",
            name: "Mathematics — Part II",
            folder: "MATH-II",
            icon: "calculator",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 1969919 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 67, size: 5662676 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 8, size: 1395951 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 38, size: 3378135 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 39, size: 5008653 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 2062481 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 12, size: 1567810 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 33, size: 2922597 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 20, size: 2259848 }
            ]
          },
          {
            id: "physics-i",
            name: "Physics — Part I",
            folder: "PHYSICS-I",
            icon: "compass",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2611580 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 44, size: 3950051 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 36, size: 3877189 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 26, size: 2164963 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 29, size: 3693096 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 1920361 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 23, size: 2389063 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 24, size: 2407491 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 14, size: 1363968 },
              { file: "B-ANSWERS.pdf", label: "Answers", kind: "extra", pages: 6, size: 580793 }
            ]
          },
          {
            id: "physics-ii",
            name: "Physics — Part II",
            folder: "PHYSICS-II",
            icon: "compass",
            accent: "green",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 1718367 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 34, size: 3392485 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 19, size: 2682100 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 1791818 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 2055114 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 17, size: 1830495 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 21, size: 1883124 },
              { file: "B-APPENDICES.pdf", label: "Appendices", kind: "extra", pages: 11, size: 1661628 }
            ]
          },
          {
            id: "political-science-contemporary-world-politics",
            name: "Political Science — Contemporary World Politics",
            folder: "POLITICAL SCIENCE - CONTEMPORARY WORLD POLITICS",
            icon: "scale",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 12, size: 2301858 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 1544944 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 14, size: 1920344 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 16, size: 1891093 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2026489 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 18, size: 2306990 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 3247690 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 28677112 }
            ]
          },
          {
            id: "political-science-politics-in-india-since-independence",
            name: "Political Science — Politics in India Since Independence",
            folder: "POLITICAL SCIENCE - POLITICS IN INDIA SINCE INDEPENDENCE",
            icon: "scale",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 13, size: 1311373 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 24, size: 8590016 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 18, size: 4004239 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 2623518 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 5434691 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 20, size: 4592315 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 20, size: 5516000 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 24, size: 6006492 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 25, size: 5996965 }
            ]
          },
          {
            id: "psychology",
            name: "Psychology",
            folder: "PSYCHOLOGY",
            icon: "brain",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 2849227 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 22, size: 2216812 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 27, size: 2596859 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 19, size: 2029955 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 20, size: 2031469 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 15, size: 1658601 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 16, size: 2006108 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 1599792 },
              { file: "B-Glossary.pdf", label: "Glossary", kind: "extra", pages: 13, size: 1463084 }
            ]
          },
          {
            id: "sangeet-hind",
            name: "Sangeet — Hindustani",
            folder: "SANGEET - HIND",
            icon: "spark",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 34, size: 4319375 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 24, size: 3593958 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 10, size: 1937219 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 14, size: 2348394 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2754337 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 8, size: 1756555 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 49, size: 6300462 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 16, size: 3719749 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 12, size: 1859557 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 15, size: 2273675 }
            ]
          },
          {
            id: "sangeet-tabla",
            name: "Sangeet — Tabla",
            folder: "SANGEET - TABLA",
            icon: "spark",
            accent: "saffron",
            medium: "Hindi",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 26, size: 10130230 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 12, size: 6049424 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 15, size: 4343014 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 15, size: 5205219 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 15, size: 7652479 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 14, size: 5412155 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 8, size: 6024574 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 19, size: 7489536 }
            ]
          },
          {
            id: "sanskrit-bhaswi",
            name: "Sanskrit — Bhaswi",
            folder: "SANSKRIT-BHASWI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 16, size: 1298086 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 5, size: 365090 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 11, size: 836881 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 7, size: 585585 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 9, size: 675282 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 9, size: 739615 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 11, size: 822550 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 9, size: 706661 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 10, size: 819324 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 7, size: 486862 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 10, size: 716114 }
            ]
          },
          {
            id: "sanskrit-shashwati",
            name: "Sanskrit — Shashwati",
            folder: "SANSKRIT-SHASHWATI",
            icon: "languages",
            accent: "saffron",
            medium: "Sanskrit",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 18, size: 1469301 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 9, size: 680658 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 1249572 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 11, size: 974786 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 11, size: 943170 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 10, size: 852340 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 10, size: 719750 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 7, size: 690349 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 8, size: 750579 },
              { file: "CHAPTER-9.pdf", label: "Chapter 9", kind: "chapter", number: 9, pages: 6, size: 544588 },
              { file: "CHAPTER-10.pdf", label: "Chapter 10", kind: "chapter", number: 10, pages: 8, size: 596216 },
              { file: "CHAPTER-11.pdf", label: "Chapter 11", kind: "chapter", number: 11, pages: 18, size: 1222244 }
            ]
          },
          {
            id: "sociology-indian-society",
            name: "Sociology — Indian Society",
            folder: "SOCIOLOGY - INDIAN SOCIETY",
            icon: "users",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 3015565 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 4, size: 1184914 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 30, size: 3881686 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 18, size: 2247794 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 16, size: 2238759 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 28, size: 3187605 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 20, size: 2590592 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 12, size: 1857477 },
              { file: "B-Glossary.pdf", label: "Glossary", kind: "extra", pages: 10, size: 1409056 }
            ]
          },
          {
            id: "sociology-social-change-and-development-in-india",
            name: "Sociology — Social Change and Development in India",
            folder: "SOCIOLOGY - SOCIAL CHANGE AND DEVELOPMENT IN INDIA",
            icon: "users",
            accent: "saffron",
            medium: "English",
            chapters: [
              { file: "A-PRELIMS.pdf", label: "Prelims", kind: "prelims", pages: 14, size: 3729723 },
              { file: "CHAPTER-1.pdf", label: "Chapter 1", kind: "chapter", number: 1, pages: 14, size: 2637688 },
              { file: "CHAPTER-2.pdf", label: "Chapter 2", kind: "chapter", number: 2, pages: 16, size: 2276943 },
              { file: "CHAPTER-3.pdf", label: "Chapter 3", kind: "chapter", number: 3, pages: 10, size: 1708638 },
              { file: "CHAPTER-4.pdf", label: "Chapter 4", kind: "chapter", number: 4, pages: 18, size: 2553899 },
              { file: "CHAPTER-5.pdf", label: "Chapter 5", kind: "chapter", number: 5, pages: 12, size: 2015331 },
              { file: "CHAPTER-6.pdf", label: "Chapter 6", kind: "chapter", number: 6, pages: 18, size: 2588317 },
              { file: "CHAPTER-7.pdf", label: "Chapter 7", kind: "chapter", number: 7, pages: 20, size: 2633781 },
              { file: "CHAPTER-8.pdf", label: "Chapter 8", kind: "chapter", number: 8, pages: 20, size: 2720653 },
              { file: "B-GLOSSARY.pdf", label: "Glossary", kind: "extra", pages: 2, size: 783902 }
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
