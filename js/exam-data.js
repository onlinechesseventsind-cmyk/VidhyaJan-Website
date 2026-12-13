/* =========================================================
   Generic exam detail data
   Indicative information only. Current official notices are
   the authoritative source for dates, eligibility and pattern.
   ========================================================= */

(function () {
  "use strict";

  const examDetails = {
    "ssc-cgl": {
      id: "ssc-cgl",
      name: "SSC Combined Graduate Level Examination",
      shortName: "SSC CGL",
      icon: "building",
      eyebrow: "Central government • Graduate level",
      overview: "The Staff Selection Commission conducts the Combined Graduate Level Examination for recruitment to various Group B and Group C posts in central government departments and organisations. Post names, pay levels and departmental requirements vary by cycle.",
      status: "This demo does not reproduce an active notification. Check the current SSC notice for vacancies, dates, age limits and post-specific eligibility.",
      official: { name: "Staff Selection Commission", url: "https://ssc.gov.in/" },
      eligibility: [
        "A bachelor's degree from a recognised university is generally required, but specific posts may have additional requirements.",
        "Age limits and relaxations vary by post and category; always use the current notice.",
        "Some posts require proficiency in typing, computer knowledge or other skills.",
        "Candidates should verify citizenship, educational qualification cut-off dates and document requirements."
      ],
      selection: [
        "Tier I computer-based examination.",
        "Tier II computer-based examination with modules that vary by post and cycle.",
        "Skill test, typing test or computer proficiency test where applicable.",
        "Document verification and medical or other post-specific requirements."
      ],
      pattern: [
        ["Tier I", "Computer-based objective examination with General Intelligence and Reasoning, General Awareness, Quantitative Aptitude and English Comprehension."],
        ["Tier II", "Computer-based examination; module structure and paper requirements depend on the post and current notification."],
        ["Skill tests", "DEST, typing or computer proficiency tests may apply to specific posts."],
        ["Final stage", "Document verification and other requirements prescribed in the notice."]
      ],
      syllabus: [
        "General Intelligence and Reasoning: analogies, series, coding-decoding, syllogism, spatial reasoning and problem-solving.",
        "General Awareness: current affairs, Indian polity, history, geography, economy, science and static general knowledge.",
        "Quantitative Aptitude: number system, percentages, ratio, averages, algebra, geometry, mensuration, trigonometry and data interpretation.",
        "English Comprehension: grammar, vocabulary, sentence correction, reading comprehension and writing ability."
      ],
      notes: [
        { label: "Quantitative aptitude notes", href: "study-materials/subject.html?subject=mathematics" },
        { label: "Reasoning notes", href: "study-materials/subject.html?subject=reasoning" },
        { label: "English grammar notes", href: "study-materials/subject.html?subject=english" }
      ],
      strategy: [
        "Check the current notification before planning eligibility or post preferences.",
        "Build speed through sectional practice rather than random full tests.",
        "Maintain an error log for quantitative and reasoning mistakes.",
        "Read current affairs regularly but keep it concise and revision-friendly.",
        "Take full-length mocks closer to the exam and review them thoroughly."
      ]
    },
    "ssc-chsl": {
      id: "ssc-chsl",
      name: "SSC Combined Higher Secondary Level Examination",
      shortName: "SSC CHSL",
      icon: "building",
      eyebrow: "Central government • 10+2 level",
      overview: "The Combined Higher Secondary Level Examination is conducted for posts such as Lower Division Clerk, Junior Secretariat Assistant and Data Entry Operator, subject to the current notification. Post requirements and skill tests can differ.",
      status: "No active vacancy is shown here. Verify the latest CHSL notice, post list and eligibility on the official SSC website.",
      official: { name: "Staff Selection Commission", url: "https://ssc.gov.in/" },
      eligibility: [
        "Pass in the 12th standard or equivalent from a recognised board is generally required.",
        "Age limits and relaxations depend on the post and current notice.",
        "Typing speed or other skill requirements may apply to specific posts.",
        "Candidates must satisfy document and citizenship requirements stated in the notice."
      ],
      selection: [
        "Tier I computer-based objective examination.",
        "Tier II computer-based examination, with modules depending on the current pattern.",
        "Typing test or skill test for applicable posts.",
        "Document verification and other post-specific formalities."
      ],
      pattern: [
        ["Tier I", "Objective computer-based paper covering reasoning, general awareness, quantitative aptitude and English."],
        ["Tier II", "Computer-based examination; subject modules and skill requirements are prescribed by the current notice."],
        ["Skill test", "Typing or data-entry speed test for applicable posts."],
        ["Verification", "Document and eligibility verification."]
      ],
      syllabus: [
        "General Intelligence: series, coding, analogies, classification and logical reasoning.",
        "General Awareness: current events, polity, geography, history, science and static awareness.",
        "Quantitative Aptitude: arithmetic, number system, mensuration, algebra and data interpretation.",
        "English Language: grammar, vocabulary, error detection, sentence improvement and comprehension."
      ],
      notes: [
        { label: "English notes", href: "study-materials/subject.html?subject=english" },
        { label: "Mathematics notes", href: "study-materials/subject.html?subject=mathematics" },
        { label: "General Studies notes", href: "study-materials/subject.html?subject=general-studies" }
      ],
      strategy: [
        "Master typing speed only after confirming the requirement for your target post.",
        "Practise Tier I with sectional time limits to improve accuracy.",
        "Revise static general awareness through short weekly tests.",
        "Use the official notification to confirm the Tier II module structure.",
        "Keep documents ready before the verification stage."
      ]
    },
    "rrb-ntpc": {
      id: "rrb-ntpc",
      name: "Railway Recruitment Board — Non-Technical Popular Categories",
      shortName: "RRB NTPC",
      icon: "train",
      eyebrow: "Indian Railways • Multiple post levels",
      overview: "RRB NTPC recruitment covers undergraduate and graduate-level non-technical posts. The applicable post, qualification and pay level depend on the specific centralized employment notice.",
      status: "This is a general preparation page, not a live vacancy notice. Verify the current CEN, post qualifications and dates on the relevant RRB website.",
      official: { name: "Indian Railways", url: "https://indianrailways.gov.in/" },
      eligibility: [
        "Educational qualification varies by post level; both 12th-pass and graduate-level posts have appeared in past cycles.",
        "Age limits and relaxations are specified in the current centralized employment notice.",
        "Medical standards and post-specific requirements apply.",
        "Candidates should read the RRB and post preferences instructions carefully."
      ],
      selection: [
        "Computer-based test stage 1.",
        "Computer-based test stage 2.",
        "Typing skill test or computer-based aptitude test where applicable.",
        "Document verification, medical examination and final empanelment."
      ],
      pattern: [
        ["CBT 1", "Objective test covering Mathematics, General Intelligence and Reasoning, and General Awareness."],
        ["CBT 2", "Objective test with subject-wise sections; exact structure is prescribed in the notice."],
        ["Skill test", "Typing or aptitude test for specified posts."],
        ["Final stages", "Document verification and medical examination."]
      ],
      syllabus: [
        "Mathematics: number system, arithmetic, algebra, geometry, mensuration and data interpretation.",
        "General Intelligence and Reasoning: analogies, coding, series, syllogism, puzzles and decision-making.",
        "General Awareness: current affairs, Indian history, geography, polity, economy, science and static GK.",
        "Post-specific typing or computer aptitude requirements where notified."
      ],
      notes: [
        { label: "Mathematics notes", href: "study-materials/subject.html?subject=mathematics" },
        { label: "Reasoning notes", href: "study-materials/subject.html?subject=reasoning" },
        { label: "General awareness notes", href: "study-materials/subject.html?subject=bihar-gk" }
      ],
      strategy: [
        "Select the target post only after checking its educational qualification.",
        "Use sectional tests to balance speed across mathematics and reasoning.",
        "Revise static GK and current affairs in short cycles.",
        "Practise the prescribed typing or aptitude skill if applicable.",
        "Track RRB notices only through official regional portals."
      ]
    },
    "rrb-group-d": {
      id: "rrb-group-d",
      name: "Railway Recruitment Board — Group D",
      shortName: "RRB Group D",
      icon: "train",
      eyebrow: "Indian Railways • Level 1 posts",
      overview: "Group D recruitment is conducted for Level 1 posts in Indian Railways through a centralized employment notice. The current notification is the authoritative source for posts, qualifications and physical standards.",
      status: "No active Group D notice is shown. Check the official RRB and Indian Railways portals for the current recruitment cycle.",
      official: { name: "Indian Railways", url: "https://indianrailways.gov.in/" },
      eligibility: [
        "The minimum educational qualification is usually 10th pass or ITI or equivalent, as specified in the notice.",
        "Age limits and category relaxations are prescribed in the notice.",
        "Candidates must meet the physical efficiency and medical standards for the post.",
        "Other conditions such as domicile or service requirements may apply if notified."
      ],
      selection: [
        "Computer-based test.",
        "Physical efficiency test.",
        "Document verification.",
        "Medical examination and final empanelment."
      ],
      pattern: [
        ["CBT", "Objective test covering Mathematics, General Intelligence and Reasoning, General Science, and General Awareness."],
        ["PET", "Physical efficiency test with qualifying standards prescribed by the railway recruitment notice."],
        ["Verification", "Document and eligibility checks."],
        ["Medical", "Medical examination according to the post's medical classification."]
      ],
      syllabus: [
        "Mathematics: arithmetic, number system, percentages, ratio, time, work, speed and mensuration.",
        "General Intelligence and Reasoning: series, coding, analogies, classification, puzzles and spatial reasoning.",
        "General Science: basic physics, chemistry, biology and everyday science.",
        "General Awareness: current affairs, Indian history, geography, polity and static GK."
      ],
      notes: [
        { label: "General Science notes", href: "study-materials/subject.html?subject=science" },
        { label: "Mathematics notes", href: "study-materials/subject.html?subject=mathematics" },
        { label: "Reasoning notes", href: "study-materials/subject.html?subject=reasoning" }
      ],
      strategy: [
        "Train for the physical efficiency test alongside written preparation.",
        "Do not begin physical training without checking medical and safety guidance.",
        "Focus on accuracy in mathematics and general science.",
        "Use short daily revision for static awareness.",
        "Confirm the current PET standards on the official portal."
      ]
    },
    banking: {
      id: "banking",
      name: "Banking Examinations",
      shortName: "Banking exams",
      icon: "wallet",
      eyebrow: "Banking sector • Multiple institutions",
      overview: "Banking recruitment includes examinations conducted by IBPS, SBI and other institutions for probationary officer, clerk, specialist officer and related roles. Eligibility and selection vary by institution and post.",
      status: "This is an indicative overview. Check the specific recruiting bank's notification before applying.",
      official: { name: "IBPS", url: "https://www.ibps.in/" },
      eligibility: [
        "A bachelor's degree is generally required for officer and clerk roles.",
        "Age limits differ by post; reserved categories may receive relaxations.",
        "Computer literacy and language proficiency requirements vary.",
        "Specialist officer posts may require relevant qualifications or experience."
      ],
      selection: [
        "Preliminary examination for many posts.",
        "Main examination.",
        "Interview for officer-level posts where applicable.",
        "Language proficiency test and document verification."
      ],
      pattern: [
        ["Prelims", "Objective paper with reasoning, quantitative aptitude or English, depending on the post."],
        ["Mains", "Subject-specific and general sections, including reasoning, English, quantitative aptitude, general awareness or professional knowledge."],
        ["Interview", "Conducted for specified officer posts and may include a language test."],
        ["Final stage", "Document verification and joining formalities."]
      ],
      syllabus: [
        "Reasoning: puzzles, seating arrangement, syllogism, inequality, coding and logical reasoning.",
        "Quantitative Aptitude: arithmetic, data interpretation, series, approximation and simplification.",
        "English: grammar, vocabulary, error detection, cloze test and comprehension.",
        "General Awareness: banking and financial awareness, economy and current affairs.",
        "Professional knowledge for specialist officer posts."
      ],
      notes: [
        { label: "Indian economy notes", href: "study-materials/subject.html?subject=economy" },
        { label: "Reasoning notes", href: "study-materials/subject.html?subject=reasoning" },
        { label: "English notes", href: "study-materials/subject.html?subject=english" }
      ],
      strategy: [
        "Check the exact institution and post notification before preparing.",
        "Build puzzle and data-interpretation speed with timed sets.",
        "Read banking and financial news with a focus on concepts, not only headlines.",
        "Practise sectional tests and maintain a calculation-speed routine.",
        "Prepare for the interview and language test early if applicable."
      ]
    },
    "other-state": {
      id: "other-state",
      name: "Other State Government Examinations",
      shortName: "State PSC exams",
      icon: "map",
      eyebrow: "State-wise • Varies by commission",
      overview: "State public service commissions and state recruitment boards conduct examinations for administrative, police, teaching, technical and other posts. The syllabus, eligibility and selection process differ substantially across states and posts.",
      status: "No single state's notification is represented here. Use the relevant state commission's official website and current advertisement.",
      official: { name: "State government portals", url: "https://www.india.gov.in/" },
      eligibility: [
        "Eligibility changes with the state, post and recruitment cycle.",
        "Educational qualifications may range from 10th pass to postgraduate level.",
        "Age limits, domicile conditions and local language requirements can apply.",
        "Candidates should read the official advertisement in full before applying."
      ],
      selection: [
        "Preliminary or screening examination where applicable.",
        "Main written examination.",
        "Physical, skill or trade test for specified posts.",
        "Interview and document verification where prescribed."
      ],
      pattern: [
        ["Stage 1", "Preliminary or screening exam, objective in most state PSC cycles."],
        ["Stage 2", "Main written exam with descriptive or objective papers depending on the state and post."],
        ["Stage 3", "Physical, skill, trade or interview requirements where applicable."],
        ["Final stage", "Document verification and medical or other formalities."]
      ],
      syllabus: [
        "State-specific history, geography, culture, polity and economy.",
        "General Studies, current affairs and aptitude.",
        "Optional or subject-specific papers for some state services.",
        "Language and comprehension requirements where prescribed."
      ],
      notes: [
        { label: "Bihar General Knowledge", href: "study-materials/subject.html?subject=bihar-gk" },
        { label: "General Studies framework", href: "study-materials/subject.html?subject=general-studies" },
        { label: "Current affairs library", href: "current-affairs/index.html" }
      ],
      strategy: [
        "Identify the exact state and post before choosing sources.",
        "Prepare state-specific static topics alongside general studies.",
        "Use the current syllabus and previous official papers where available.",
        "Check language requirements and local reservation rules carefully.",
        "Avoid carrying over eligibility assumptions from another state."
      ]
    }
  };

  window.VC_EXAM_DETAILS = examDetails;
})();
