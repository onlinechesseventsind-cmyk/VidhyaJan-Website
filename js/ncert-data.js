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
      "Environmental Studies appears from this class, connecting science and social science through the child's surroundings.",
      [
        { name: "English", book: "Santoor — Book 3", icon: "languages", medium: "English", href: "https://ncert.nic.in/textbook.php?cesa1=0-12" },
        { name: "Hindi", book: "Veena — Bhag 3", icon: "languages", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?chve1=0-18" },
        { name: "Mathematics", book: "Maths Mela — Book 3", icon: "calculator", medium: "English", href: "https://ncert.nic.in/textbook.php?cemm1=0-14" },
        { name: "Mathematics", book: "Maths Mela — Book 3", icon: "calculator", medium: "Hindi", lang: "Hindi", href: "https://ncert.nic.in/textbook.php?chmm1=0-14" },
        { name: "Environmental Studies", book: "The World Around Us — Book 3", icon: "leaf", medium: "English", href: "https://ncert.nic.in/textbook.php?ceev1=0-12" },
        { name: "Art", book: "Art — Class 3", icon: "edit", medium: "English", href: "https://ncert.nic.in/textbook.php?cebu1=1-20" },
        { name: "Physical Education", book: "Physical Education — Class 3", icon: "trophy", medium: "English", href: "https://ncert.nic.in/textbook.php?ceky1=0-7" }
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
