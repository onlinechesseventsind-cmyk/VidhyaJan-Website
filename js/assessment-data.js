/* =========================================================
   Vidhyajan Classes — sample quizzes and PYQ practice sets
   All question sets are original practice material and are
   clearly labelled as samples, not official question papers.
   ========================================================= */

(function () {
  "use strict";

  const quizzes = [
    {
      id: "daily",
      title: "Daily Mixed Quiz",
      subtitle: "Five-minute warm-up across polity, geography, science and maths.",
      category: "Daily",
      icon: "spark",
      duration: 300,
      level: "Beginner",
      description: "A short mixed quiz to build a daily practice habit.",
      questions: [
        {
          id: "daily-1",
          q: "Which Article of the Indian Constitution empowers the Supreme Court to issue writs for the enforcement of fundamental rights?",
          options: ["Article 14", "Article 19", "Article 32", "Article 44"],
          answer: 2,
          explanation: "Article 32 provides the right to constitutional remedies and empowers the Supreme Court to issue writs. Dr B. R. Ambedkar called it the heart and soul of the Constitution.",
          subject: "Polity",
          topic: "Fundamental Rights",
          exam: "UPSC / BPSC",
          difficulty: "Easy"
        },
        {
          id: "daily-2",
          q: "Which river is the longest river flowing entirely within India?",
          options: ["Ganga", "Godavari", "Narmada", "Brahmaputra"],
          answer: 1,
          explanation: "The Godavari is the longest river entirely within India. The Ganga is the longest river in India overall, but it continues into Bangladesh.",
          subject: "Geography",
          topic: "Indian rivers",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "daily-3",
          q: "Patna is the capital city of which Indian state?",
          options: ["Jharkhand", "Uttar Pradesh", "Bihar", "West Bengal"],
          answer: 2,
          explanation: "Patna is the capital of Bihar and is located on the southern bank of the Ganga.",
          subject: "Bihar GK",
          topic: "Bihar basics",
          exam: "BPSC / CSBC",
          difficulty: "Easy"
        },
        {
          id: "daily-4",
          q: "Which is the largest planet in the solar system?",
          options: ["Saturn", "Jupiter", "Neptune", "Earth"],
          answer: 1,
          explanation: "Jupiter is the largest planet in the solar system. It has a strong magnetic field and numerous moons.",
          subject: "Science",
          topic: "Solar system",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "daily-5",
          q: "National Sports Day in India is observed on which date?",
          options: ["29 August", "5 September", "2 October", "14 November"],
          answer: 0,
          explanation: "National Sports Day is observed on 29 August, the birth anniversary of hockey legend Major Dhyan Chand.",
          subject: "General Knowledge",
          topic: "Important days",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "daily-6",
          q: "What is 15% of 200?",
          options: ["20", "25", "30", "35"],
          answer: 2,
          explanation: "15% of 200 = 0.15 × 200 = 30.",
          subject: "Mathematics",
          topic: "Percentage",
          exam: "SSC / Railway",
          difficulty: "Easy"
        }
      ]
    },
    {
      id: "gk",
      title: "General Knowledge Quiz",
      subtitle: "Constitution, geography, world affairs and everyday awareness.",
      category: "GK",
      icon: "globe",
      duration: 300,
      level: "Beginner",
      description: "A mixed general awareness set for all government exam aspirants.",
      questions: [
        {
          id: "gk-1",
          q: "Who chaired the Drafting Committee of the Constituent Assembly?",
          options: ["Rajendra Prasad", "Jawaharlal Nehru", "B. R. Ambedkar", "Sardar Patel"],
          answer: 2,
          explanation: "Dr B. R. Ambedkar chaired the Drafting Committee. Dr Rajendra Prasad was the President of the Constituent Assembly.",
          subject: "Polity",
          topic: "Making of the Constitution",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "gk-2",
          q: "Who was the first woman President of India?",
          options: ["Sarojini Naidu", "Pratibha Patil", "Droupadi Murmu", "Sucheta Kriplani"],
          answer: 1,
          explanation: "Pratibha Patil served as the first woman President of India from 2007 to 2012.",
          subject: "General Knowledge",
          topic: "Indian leaders",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "gk-3",
          q: "The currency of Japan is the:",
          options: ["Won", "Yuan", "Yen", "Ringgit"],
          answer: 2,
          explanation: "Japan uses the yen. The won is used in South Korea, the yuan in China and the ringgit in Malaysia.",
          subject: "General Knowledge",
          topic: "Currencies",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "gk-4",
          q: "The headquarters of UNESCO is located in:",
          options: ["Geneva", "New York", "Paris", "Vienna"],
          answer: 2,
          explanation: "UNESCO is headquartered in Paris, France. The UN headquarters is in New York and the WHO is in Geneva.",
          subject: "International Organisations",
          topic: "UN agencies",
          exam: "General",
          difficulty: "Medium"
        },
        {
          id: "gk-5",
          q: "The ozone layer is mainly found in which layer of the atmosphere?",
          options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
          answer: 1,
          explanation: "The ozone layer is concentrated in the stratosphere. It absorbs most harmful ultraviolet radiation from the Sun.",
          subject: "Environment",
          topic: "Atmosphere",
          exam: "General",
          difficulty: "Easy"
        },
        {
          id: "gk-6",
          q: "Which of these words was not part of the Preamble when the Constitution was adopted in 1949?",
          options: ["Sovereign", "Socialist", "Democratic", "Republic"],
          answer: 1,
          explanation: "The words 'socialist', 'secular' and 'integrity' were added by the 42nd Constitutional Amendment Act in 1976.",
          subject: "Polity",
          topic: "Preamble",
          exam: "UPSC / BPSC",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "upsc-prelims",
      title: "UPSC Prelims Practice",
      subtitle: "Concept-checking questions modelled on the GS Paper I syllabus.",
      category: "UPSC",
      icon: "landmark",
      duration: 420,
      level: "Intermediate",
      description: "A six-question sample set covering polity, geography, economy and environment.",
      questions: [
        {
          id: "upsc-1",
          q: "The basic structure doctrine was laid down by the Supreme Court in which case?",
          options: ["Golaknath case", "Kesavananda Bharati case", "Minerva Mills case", "Maneka Gandhi case"],
          answer: 1,
          explanation: "The basic structure doctrine was laid down in Kesavananda Bharati v. State of Kerala (1973). It holds that Parliament cannot amend the essential features of the Constitution.",
          subject: "Polity",
          topic: "Constitutional law",
          exam: "UPSC",
          difficulty: "Medium"
        },
        {
          id: "upsc-2",
          q: "President's rule in a state is primarily associated with which Article of the Constitution?",
          options: ["Article 352", "Article 356", "Article 360", "Article 365"],
          answer: 1,
          explanation: "Article 356 deals with President's rule when the constitutional machinery in a state fails. Article 352 concerns a national emergency and Article 360 a financial emergency.",
          subject: "Polity",
          topic: "Emergency provisions",
          exam: "UPSC",
          difficulty: "Medium"
        },
        {
          id: "upsc-3",
          q: "Black soil in India is particularly suitable for which crop?",
          options: ["Cotton", "Tea", "Jute", "Saffron"],
          answer: 0,
          explanation: "Black soil, also called regur, has good moisture retention and is well suited to cotton. It is common in parts of the Deccan plateau.",
          subject: "Geography",
          topic: "Soils",
          exam: "UPSC",
          difficulty: "Easy"
        },
        {
          id: "upsc-4",
          q: "The International Monetary Fund was established at the Bretton Woods Conference of:",
          options: ["1919", "1944", "1950", "1971"],
          answer: 1,
          explanation: "The IMF and the International Bank for Reconstruction and Development were established through the Bretton Woods Conference of 1944.",
          subject: "Economy",
          topic: "International institutions",
          exam: "UPSC",
          difficulty: "Medium"
        },
        {
          id: "upsc-5",
          q: "Which one of the following is a Directive Principle of State Policy?",
          options: ["Right to equality before law", "Right to constitutional remedies", "Promotion of international peace and security", "Protection of life and personal liberty"],
          answer: 2,
          explanation: "Article 51 directs the state to promote international peace and security. It is a Directive Principle, while the other options are fundamental rights.",
          subject: "Polity",
          topic: "Directive Principles",
          exam: "UPSC",
          difficulty: "Medium"
        },
        {
          id: "upsc-6",
          q: "Which of the following is a cold ocean current?",
          options: ["Gulf Stream", "Kuroshio Current", "Labrador Current", "Agulhas Current"],
          answer: 2,
          explanation: "The Labrador Current is a cold current in the North Atlantic. The Gulf Stream, Kuroshio and Agulhas are warm currents.",
          subject: "Geography",
          topic: "Ocean currents",
          exam: "UPSC",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "bpsc",
      title: "BPSC Practice Quiz",
      subtitle: "Bihar-focused questions on history, geography and state administration.",
      category: "BPSC",
      icon: "scale",
      duration: 420,
      level: "Intermediate",
      description: "A sample Bihar-focused quiz for combined competitive examination preparation.",
      questions: [
        {
          id: "bpsc-1",
          q: "Bihar Diwas is observed on which date?",
          options: ["15 August", "22 March", "1 April", "2 October"],
          answer: 1,
          explanation: "Bihar Diwas is observed on 22 March. It commemorates the separation of Bihar from Bengal in 1912.",
          subject: "Bihar GK",
          topic: "Bihar history",
          exam: "BPSC",
          difficulty: "Easy"
        },
        {
          id: "bpsc-2",
          q: "Who was the first Chief Minister of Bihar?",
          options: ["Karpoori Thakur", "Shri Krishna Singh", "S. K. Sinha", "Binodanand Jha"],
          answer: 1,
          explanation: "Shri Krishna Singh, popularly known as Bihar Vibhuti, was the first Chief Minister of Bihar after independence.",
          subject: "Bihar GK",
          topic: "Bihar polity",
          exam: "BPSC",
          difficulty: "Medium"
        },
        {
          id: "bpsc-3",
          q: "The ancient Nalanda Mahavihara is located in which present-day district?",
          options: ["Gaya", "Nalanda", "Patna", "Bhagalpur"],
          answer: 1,
          explanation: "Nalanda Mahavihara is located in Nalanda district. It was a major centre of learning in ancient India and is a UNESCO World Heritage Site.",
          subject: "Bihar GK",
          topic: "Ancient Bihar",
          exam: "BPSC",
          difficulty: "Easy"
        },
        {
          id: "bpsc-4",
          q: "Bihar shares its border with how many Indian states?",
          options: ["Two", "Three", "Four", "Five"],
          answer: 1,
          explanation: "Bihar shares borders with three Indian states: Uttar Pradesh, Jharkhand and West Bengal. It also shares an international border with Nepal.",
          subject: "Bihar GK",
          topic: "Bihar geography",
          exam: "BPSC",
          difficulty: "Medium"
        },
        {
          id: "bpsc-5",
          q: "Which river is popularly known as the 'sorrow of Bihar'?",
          options: ["Son", "Kosi", "Punpun", "Falgu"],
          answer: 1,
          explanation: "The Kosi is popularly called the sorrow of Bihar because of its shifting course and history of severe flooding. Flood risk in Bihar is not limited to this river alone.",
          subject: "Bihar GK",
          topic: "Rivers",
          exam: "BPSC",
          difficulty: "Easy"
        },
        {
          id: "bpsc-6",
          q: "The Champaran Satyagraha took place in which year?",
          options: ["1905", "1917", "1930", "1942"],
          answer: 1,
          explanation: "The Champaran Satyagraha took place in 1917. It addressed the grievances of indigo cultivators and was an important early Gandhian movement in India.",
          subject: "History",
          topic: "Freedom struggle",
          exam: "BPSC",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "bihar-police",
      title: "Bihar Police Practice",
      subtitle: "State awareness and general studies for constable-level recruitment.",
      category: "Bihar Police",
      icon: "shield",
      duration: 300,
      level: "Beginner",
      description: "A sample quiz for Bihar Police written-examination practice.",
      questions: [
        {
          id: "bp-1",
          q: "Which body is associated with constable recruitment in Bihar?",
          options: ["BPSC", "CSBC", "BSSC", "BSEB"],
          answer: 1,
          explanation: "The Central Selection Board of Constable (CSBC) conducts recruitment for constable posts in Bihar. Always verify the current advertisement on its official website.",
          subject: "Bihar GK",
          topic: "Bihar administration",
          exam: "Bihar Police",
          difficulty: "Easy"
        },
        {
          id: "bp-2",
          q: "What is the state animal of Bihar?",
          options: ["Tiger", "Gaur", "Elephant", "Leopard"],
          answer: 1,
          explanation: "The Gaur (Indian bison) is the state animal of Bihar. The house sparrow is the state bird.",
          subject: "Bihar GK",
          topic: "State symbols",
          exam: "Bihar Police",
          difficulty: "Easy"
        },
        {
          id: "bp-3",
          q: "Which is the largest district of Bihar by geographical area?",
          options: ["Patna", "Gaya", "West Champaran", "Muzaffarpur"],
          answer: 2,
          explanation: "West Champaran is the largest district of Bihar by area. Patna is among the most populous districts.",
          subject: "Bihar GK",
          topic: "Bihar geography",
          exam: "Bihar Police",
          difficulty: "Medium"
        },
        {
          id: "bp-4",
          q: "In which year was Bihar separated from Bengal?",
          options: ["1905", "1912", "1936", "1947"],
          answer: 1,
          explanation: "Bihar was separated from Bengal in 1912. Odisha became a separate province in 1936.",
          subject: "Bihar GK",
          topic: "Modern Bihar",
          exam: "Bihar Police",
          difficulty: "Medium"
        },
        {
          id: "bp-5",
          q: "Which of the following is not a river of Bihar?",
          options: ["Gandak", "Kosi", "Son", "Godavari"],
          answer: 3,
          explanation: "The Godavari flows through central and southern India, not Bihar. The Gandak, Kosi and Son are associated with Bihar's drainage.",
          subject: "Bihar GK",
          topic: "Rivers",
          exam: "Bihar Police",
          difficulty: "Easy"
        }
      ]
    },
    {
      id: "maths",
      title: "Mathematics Practice",
      subtitle: "Percentages, ratios, averages, speed and time-and-work.",
      category: "Mathematics",
      icon: "calculator",
      duration: 360,
      level: "Beginner",
      description: "A short quantitative aptitude set with step-by-step explanations.",
      questions: [
        {
          id: "math-1",
          q: "What is 20% of 250?",
          options: ["40", "45", "50", "55"],
          answer: 2,
          explanation: "20% of 250 = 0.20 × 250 = 50.",
          subject: "Mathematics",
          topic: "Percentage",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "math-2",
          q: "Two numbers are in the ratio 3:5 and their sum is 64. What is the smaller number?",
          options: ["20", "24", "27", "30"],
          answer: 1,
          explanation: "Total parts = 3 + 5 = 8. One part = 64 ÷ 8 = 8. The smaller number = 3 × 8 = 24.",
          subject: "Mathematics",
          topic: "Ratio",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "math-3",
          q: "A 180 m long train is travelling at 36 km/h. How long will it take to pass a pole?",
          options: ["12 seconds", "15 seconds", "18 seconds", "20 seconds"],
          answer: 2,
          explanation: "36 km/h = 36 × 5/18 = 10 m/s. Time = 180 ÷ 10 = 18 seconds.",
          subject: "Mathematics",
          topic: "Time and speed",
          exam: "SSC / Railway",
          difficulty: "Medium"
        },
        {
          id: "math-4",
          q: "An item bought for ₹500 is sold for ₹600. What is the profit percentage?",
          options: ["10%", "15%", "20%", "25%"],
          answer: 2,
          explanation: "Profit = 600 − 500 = 100. Profit percentage = (100 ÷ 500) × 100 = 20%.",
          subject: "Mathematics",
          topic: "Profit and loss",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "math-5",
          q: "What is the average of the first 10 natural numbers?",
          options: ["5", "5.5", "6", "6.5"],
          answer: 1,
          explanation: "The sum of the first 10 natural numbers is 55. Average = 55 ÷ 10 = 5.5.",
          subject: "Mathematics",
          topic: "Average",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "math-6",
          q: "A can complete a task in 10 days and B in 15 days. Working together, they will complete it in:",
          options: ["5 days", "6 days", "7 days", "8 days"],
          answer: 1,
          explanation: "Combined work per day = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. They take 6 days.",
          subject: "Mathematics",
          topic: "Time and work",
          exam: "SSC / Railway",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "reasoning",
      title: "Reasoning Practice",
      subtitle: "Series, coding, syllogism, relations and logical deduction.",
      category: "Reasoning",
      icon: "brain",
      duration: 360,
      level: "Intermediate",
      description: "A sample reasoning set designed for speed and accuracy practice.",
      questions: [
        {
          id: "reason-1",
          q: "Find the next number in the series: 2, 6, 12, 20, ?",
          options: ["28", "30", "32", "36"],
          answer: 1,
          explanation: "The differences are 4, 6, 8. The next difference is 10, so 20 + 10 = 30.",
          subject: "Reasoning",
          topic: "Number series",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "reason-2",
          q: "If CAT is coded as DBU, how is DOG coded?",
          options: ["EPH", "EOF", "EPG", "DPH"],
          answer: 0,
          explanation: "Each letter shifts one place forward: D→E, O→P, G→H. Therefore DOG becomes EPH.",
          subject: "Reasoning",
          topic: "Coding-decoding",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "reason-3",
          q: "Which number is the odd one out? 3, 5, 7, 9, 11",
          options: ["3", "5", "9", "11"],
          answer: 2,
          explanation: "3, 5, 7 and 11 are prime numbers. 9 is composite because it is divisible by 3.",
          subject: "Reasoning",
          topic: "Classification",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "reason-4",
          q: "A is B's sister. C is B's mother. How is A related to C?",
          options: ["Mother", "Sister", "Daughter", "Aunt"],
          answer: 2,
          explanation: "If A is B's sister and C is B's mother, then A is also C's daughter.",
          subject: "Reasoning",
          topic: "Blood relations",
          exam: "SSC / Railway",
          difficulty: "Easy"
        },
        {
          id: "reason-5",
          q: "All roses are flowers. All flowers are plants. Which conclusion follows?",
          options: ["All plants are roses", "All roses are plants", "Some roses are not plants", "No flowers are roses"],
          answer: 1,
          explanation: "The two universal statements form a chain: roses → flowers → plants. Therefore, all roses are plants.",
          subject: "Reasoning",
          topic: "Syllogism",
          exam: "Banking / SSC",
          difficulty: "Medium"
        },
        {
          id: "reason-6",
          q: "Complete the letter series: A, C, F, J, O, ?",
          options: ["T", "U", "V", "W"],
          answer: 1,
          explanation: "The gaps are +2, +3, +4, +5. The next gap is +6, so O (15) + 6 = U (21).",
          subject: "Reasoning",
          topic: "Letter series",
          exam: "SSC / Railway",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "english",
      title: "English Practice",
      subtitle: "Grammar, vocabulary, prepositions and sentence correction.",
      category: "English",
      icon: "languages",
      duration: 300,
      level: "Beginner",
      description: "A compact English language quiz for SSC, banking and teaching exams.",
      questions: [
        {
          id: "eng-1",
          q: "Choose the correct option: She ____ to school every day.",
          options: ["go", "goes", "going", "gone"],
          answer: 1,
          explanation: "In the simple present tense, a third-person singular subject takes the verb with -s or -es. Therefore, 'She goes' is correct.",
          subject: "English",
          topic: "Tenses",
          exam: "SSC / Teaching",
          difficulty: "Easy"
        },
        {
          id: "eng-2",
          q: "He has been working here ____ 2020.",
          options: ["for", "since", "from", "at"],
          answer: 1,
          explanation: "Use 'since' with a specific starting point in time and 'for' with a duration.",
          subject: "English",
          topic: "Prepositions",
          exam: "SSC / Teaching",
          difficulty: "Easy"
        },
        {
          id: "eng-3",
          q: "Choose the synonym of 'abundant'.",
          options: ["Scarce", "Plentiful", "Tiny", "Difficult"],
          answer: 1,
          explanation: "'Abundant' means existing in large quantities; 'plentiful' is the closest synonym.",
          subject: "English",
          topic: "Vocabulary",
          exam: "SSC / Teaching",
          difficulty: "Easy"
        },
        {
          id: "eng-4",
          q: "Choose the antonym of 'scarce'.",
          options: ["Rare", "Limited", "Plentiful", "Small"],
          answer: 2,
          explanation: "'Scarce' means insufficient or rare. Its opposite is 'plentiful' or abundant.",
          subject: "English",
          topic: "Vocabulary",
          exam: "SSC / Teaching",
          difficulty: "Easy"
        },
        {
          id: "eng-5",
          q: "Choose the correct passive voice form: The teacher teaches us.",
          options: ["We are taught by the teacher.", "We were taught by the teacher.", "We have taught the teacher.", "The teacher is taught by us."],
          answer: 0,
          explanation: "The active sentence is in the simple present. Its passive form is 'We are taught by the teacher.'",
          subject: "English",
          topic: "Active and passive voice",
          exam: "SSC / Teaching",
          difficulty: "Medium"
        },
        {
          id: "eng-6",
          q: "Choose the grammatically correct sentence.",
          options: ["One of my friend is a doctor.", "One of my friends is a doctor.", "One of my friends are a doctor.", "One of my friend are a doctor."],
          answer: 1,
          explanation: "'One of' is followed by a plural noun, but the verb agrees with the singular subject 'one'. The correct sentence is 'One of my friends is a doctor.'",
          subject: "English",
          topic: "Subject-verb agreement",
          exam: "SSC / Teaching",
          difficulty: "Medium"
        }
      ]
    }
  ];

  const pyqs = [
    {
      id: "upsc-prelims-2024-sample",
      exam: "UPSC",
      examLabel: "UPSC Civil Services (Prelims)",
      year: 2024,
      subject: "Polity",
      paper: "Prelims",
      type: "MCQ",
      title: "Polity concept practice set",
      note: "Original sample questions written for practice. This is not an official UPSC paper.",
      sourceUrl: "https://upsc.gov.in/examinations/previous-question-papers",
      sourceName: "UPSC previous question papers",
      pdfAvailable: false,
      questions: [
        {
          q: "The writ of habeas corpus is primarily used to:",
          options: ["Quash a lower court order", "Produce a detained person before the court", "Compel a public authority to perform a duty", "Prevent a court from exceeding jurisdiction"],
          answer: 1,
          explanation: "Habeas corpus literally means 'you may have the body'. It is used to challenge unlawful detention and requires the detaining authority to produce the person before the court."
        },
        {
          q: "Which Article of the Constitution deals with the procedure for amendment?",
          options: ["Article 356", "Article 368", "Article 32", "Article 44"],
          answer: 1,
          explanation: "Article 368 provides the procedure for amendment of the Constitution. Different amendments require different majorities and, in some cases, state ratification."
        },
        {
          q: "The distribution of legislative subjects between the Union and states is given in which Schedule?",
          options: ["Fifth Schedule", "Sixth Schedule", "Seventh Schedule", "Eighth Schedule"],
          answer: 2,
          explanation: "The Seventh Schedule contains the Union List, State List and Concurrent List. The Fifth and Sixth Schedules deal with scheduled areas and tribal areas, while the Eighth Schedule lists languages."
        }
      ]
    },
    {
      id: "upsc-mains-2023-sample",
      exam: "UPSC",
      examLabel: "UPSC Civil Services (Mains)",
      year: 2023,
      subject: "General Studies",
      paper: "Mains",
      type: "Descriptive",
      title: "GS Paper II answer-writing prompts",
      note: "Original descriptive prompts and model answer outlines for practice. Not an official question paper.",
      sourceUrl: "https://upsc.gov.in/examinations/previous-question-papers",
      sourceName: "UPSC previous question papers",
      pdfAvailable: false,
      questions: [
        {
          q: "Discuss the significance of the basic structure doctrine in protecting constitutional democracy in India. (250 words)",
          answerOutline: "Define the doctrine and its origin in Kesavananda Bharati. Explain its role in limiting destructive amendments and protecting rights, federalism and judicial review. Mention criticisms of judicial discretion. Conclude with the need for a balanced relationship between Parliament and the judiciary."
        },
        {
          q: "Cooperative federalism is essential for effective disaster management in India. Examine with examples. (250 words)",
          answerOutline: "Explain cooperative federalism and the constitutional division of responsibilities. Discuss the Disaster Management Act, NDMA, state authorities and inter-agency coordination. Use examples such as cyclone preparedness or flood response without inventing statistics. Note challenges of finance, capacity and data sharing. Suggest a way forward."
        }
      ]
    },
    {
      id: "bpsc-2024-sample",
      exam: "BPSC",
      examLabel: "BPSC Combined Competitive Exam",
      year: 2024,
      subject: "Bihar GK",
      paper: "Prelims",
      type: "MCQ",
      title: "Bihar awareness practice set",
      note: "Original sample questions for practice. This is not an official BPSC paper.",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      sourceName: "Bihar Public Service Commission",
      pdfAvailable: false,
      questions: [
        {
          q: "Who was the first woman Chief Minister of Bihar?",
          options: ["Rabri Devi", "Sucheta Kriplani", "Sarojini Naidu", "Vijaya Raje Scindia"],
          answer: 0,
          explanation: "Rabri Devi became the first woman Chief Minister of Bihar in 1997. Sucheta Kriplani was the first woman Chief Minister of Uttar Pradesh."
        },
        {
          q: "Which of the following states does not share a border with Bihar?",
          options: ["Uttar Pradesh", "Jharkhand", "West Bengal", "Odisha"],
          answer: 3,
          explanation: "Bihar shares domestic borders with Uttar Pradesh, Jharkhand and West Bengal. Odisha does not border Bihar."
        },
        {
          q: "Which river is a major northern tributary of the Ganga in Bihar?",
          options: ["Son", "Punpun", "Falgu", "Gandak"],
          answer: 3,
          explanation: "The Gandak is a major northern tributary of the Ganga. The Son, Punpun and Falgu are southern tributaries or associated with the southern side of the Ganga."
        },
        {
          q: "Bihar Diwas commemorates the separation of Bihar from:",
          options: ["Bengal", "Odisha", "Jharkhand", "Uttar Pradesh"],
          answer: 0,
          explanation: "Bihar was separated from Bengal in 1912. Bihar Diwas is observed on 22 March."
        }
      ]
    },
    {
      id: "bihar-police-2023-sample",
      exam: "Bihar Police",
      examLabel: "Bihar Police Constable",
      year: 2023,
      subject: "General Awareness",
      paper: "Prelims",
      type: "MCQ",
      title: "Bihar and general awareness practice set",
      note: "Original sample questions for practice. Not an official CSBC question paper.",
      sourceUrl: "https://csbc.bihar.gov.in/",
      sourceName: "Central Selection Board of Constable",
      pdfAvailable: false,
      questions: [
        {
          q: "Which of the following is not a district of Bihar?",
          options: ["Bhagalpur", "Gaya", "Muzaffarpur", "Ranchi"],
          answer: 3,
          explanation: "Ranchi is the capital of Jharkhand. Bhagalpur, Gaya and Muzaffarpur are districts of Bihar."
        },
        {
          q: "What is the state bird of Bihar?",
          options: ["House sparrow", "Peacock", "Koel", "Parrot"],
          answer: 0,
          explanation: "The house sparrow is the state bird of Bihar. The peacock is the national bird of India."
        },
        {
          q: "The Kosi river is often associated with which major problem in Bihar?",
          options: ["Desertification", "Flooding", "Salinity", "Volcanic activity"],
          answer: 1,
          explanation: "The Kosi is associated with severe flooding and a shifting course. Flood management in Bihar involves multiple rivers and drainage systems."
        }
      ]
    },
    {
      id: "bihar-si-2022-sample",
      exam: "Bihar SI",
      examLabel: "Bihar Police Sub Inspector",
      year: 2022,
      subject: "Reasoning",
      paper: "Prelims",
      type: "MCQ",
      title: "Reasoning practice set",
      note: "Original sample questions for practice. Not an official Bihar SI paper.",
      sourceUrl: "https://csbc.bihar.gov.in/",
      sourceName: "Bihar recruitment official portals",
      pdfAvailable: false,
      questions: [
        {
          q: "Find the next number: 3, 8, 15, 24, ?",
          options: ["33", "34", "35", "36"],
          answer: 2,
          explanation: "Differences are 5, 7, 9. The next difference is 11, so 24 + 11 = 35."
        },
        {
          q: "If BIHAR is coded as CJIBS, how will PATNA be coded using the same rule?",
          options: ["QBUOB", "QBUPA", "OBUOB", "QATNA"],
          answer: 0,
          explanation: "Each letter moves one place forward: P→Q, A→B, T→U, N→O, A→B. PATNA becomes QBUOB."
        },
        {
          q: "P is the brother of Q. Q is the sister of R. R is the son of S. How is P related to S?",
          options: ["Father", "Uncle", "Son", "Brother"],
          answer: 2,
          explanation: "P, Q and R are siblings. If R is the son of S, then P is also a son of S."
        }
      ]
    },
    {
      id: "ssc-cgl-2023-sample",
      exam: "SSC",
      examLabel: "SSC Combined Graduate Level",
      year: 2023,
      subject: "Mathematics",
      paper: "Tier I",
      type: "MCQ",
      title: "Quantitative aptitude practice set",
      note: "Original sample questions for practice. Not an official SSC paper.",
      sourceUrl: "https://ssc.gov.in/",
      sourceName: "Staff Selection Commission",
      pdfAvailable: false,
      questions: [
        {
          q: "What is 25% of 800?",
          options: ["160", "180", "200", "220"],
          answer: 2,
          explanation: "25% of 800 = 0.25 × 800 = 200."
        },
        {
          q: "An article bought for ₹600 is sold for ₹720. What is the profit percentage?",
          options: ["10%", "15%", "20%", "25%"],
          answer: 2,
          explanation: "Profit = 720 − 600 = 120. Profit percentage = (120 ÷ 600) × 100 = 20%."
        },
        {
          q: "Find the average of 4, 8, 10 and 14.",
          options: ["8", "9", "10", "11"],
          answer: 1,
          explanation: "Sum = 4 + 8 + 10 + 14 = 36. Average = 36 ÷ 4 = 9."
        }
      ]
    },
    {
      id: "rrb-ntpc-2022-sample",
      exam: "Railway",
      examLabel: "RRB NTPC",
      year: 2022,
      subject: "General Awareness",
      paper: "CBT 1",
      type: "MCQ",
      title: "General awareness practice set",
      note: "Original sample questions for practice. Not an official RRB paper.",
      sourceUrl: "https://indianrailways.gov.in/",
      sourceName: "Indian Railways",
      pdfAvailable: false,
      questions: [
        {
          q: "What is the national bird of India?",
          options: ["House sparrow", "Peacock", "Parrot", "Koel"],
          answer: 1,
          explanation: "The Indian peafowl is the national bird of India."
        },
        {
          q: "Which is the largest Indian state by area?",
          options: ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"],
          answer: 2,
          explanation: "Rajasthan is the largest Indian state by area. Uttar Pradesh is the most populous state."
        },
        {
          q: "The currency of the United Kingdom is the:",
          options: ["Euro", "Pound sterling", "Dollar", "Franc"],
          answer: 1,
          explanation: "The United Kingdom uses the pound sterling. Several other European countries use the euro."
        }
      ]
    }
  ];

  window.VC_ASSESSMENT = { quizzes, pyqs };
})();
