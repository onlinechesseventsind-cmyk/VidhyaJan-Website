/* =========================================================
   Vidhyajan Classes — core platform data
   Notifications and live news are deliberately not fabricated.
   Official source links are provided for verification.
   ========================================================= */

(function () {
  "use strict";

  const exams = [
    {
      id: "upsc-cse",
      title: "UPSC Civil Services Examination",
      shortTitle: "UPSC CSE",
      group: "UPSC",
      icon: "landmark",
      description: "Civil Services preparation hub covering the syllabus, prelims, mains, optional subjects, notes, PYQs and current affairs.",
      href: "upsc/index.html",
      mode: "All India",
      eligibility: "Graduate"
    },
    {
      id: "bpsc",
      title: "BPSC Combined Competitive Examination",
      shortTitle: "BPSC",
      group: "Bihar",
      icon: "scale",
      description: "Bihar Public Service Commission preparation resources, including preliminary and mains guidance.",
      href: "bihar-exams/bpsc.html",
      mode: "Bihar",
      eligibility: "Graduate (as notified)"
    },
    {
      id: "bihar-police",
      title: "Bihar Police Recruitment",
      shortTitle: "Bihar Police",
      group: "Bihar",
      icon: "shield",
      description: "Constable and sub-inspector preparation resources with written exam, physical test and official source links.",
      href: "bihar-exams/bihar-police.html",
      mode: "Bihar",
      eligibility: "Varies by post"
    },
    {
      id: "bihar-si",
      title: "Bihar Police Sub Inspector",
      shortTitle: "Bihar SI",
      group: "Bihar",
      icon: "shield",
      description: "A focused entry point to Bihar SI eligibility, selection stages, syllabus areas and practice material.",
      href: "bihar-exams/bihar-police.html#si",
      mode: "Bihar",
      eligibility: "Graduate (as notified)"
    },
    {
      id: "bihar-ssc",
      title: "Bihar Staff Selection Commission",
      shortTitle: "Bihar SSC",
      group: "Bihar",
      icon: "file-text",
      description: "BSSC examinations including Inter Level, Graduate Level and other notified recruitments.",
      href: "bihar-exams/bihar-ssc.html",
      mode: "Bihar",
      eligibility: "Varies by exam"
    },
    {
      id: "bssc-inter",
      title: "BSSC Inter Level",
      shortTitle: "BSSC Inter Level",
      group: "Bihar",
      icon: "file-text",
      description: "Intermediate-level recruitment guidance, syllabus areas and practice resources for BSSC examinations.",
      href: "bihar-exams/bihar-ssc.html#inter-level",
      mode: "Bihar",
      eligibility: "10+2 level (as notified)"
    },
    {
      id: "bihar-tre",
      title: "Bihar Teacher Recruitment",
      shortTitle: "Bihar TRE",
      group: "Bihar",
      icon: "graduation-cap",
      description: "Teacher recruitment preparation covering eligibility, subject knowledge and official notification checks.",
      href: "bihar-exams/teaching-exams.html#tre",
      mode: "Bihar",
      eligibility: "As per current notification"
    },
    {
      id: "bihar-stet",
      title: "Bihar STET",
      shortTitle: "Bihar STET",
      group: "Bihar",
      icon: "graduation-cap",
      description: "State Teacher Eligibility Test resources, subject guidance and practice questions.",
      href: "bihar-exams/teaching-exams.html#stet",
      mode: "Bihar",
      eligibility: "Teacher eligibility norms"
    },
    {
      id: "ctet",
      title: "CTET",
      shortTitle: "CTET",
      group: "Teaching",
      icon: "graduation-cap",
      description: "Central Teacher Eligibility Test preparation across Paper I and Paper II.",
      href: "bihar-exams/teaching-exams.html#ctet",
      mode: "All India",
      eligibility: "As per CTET information bulletin"
    },
    {
      id: "ssc-cgl",
      title: "SSC Combined Graduate Level",
      shortTitle: "SSC CGL",
      group: "Central",
      icon: "building",
      description: "Combined Graduate Level exam guidance, indicative syllabus, pattern and practice material.",
      href: "exams/detail.html?exam=ssc-cgl",
      mode: "All India",
      eligibility: "Graduate (post-wise)"
    },
    {
      id: "ssc-chsl",
      title: "SSC Combined Higher Secondary Level",
      shortTitle: "SSC CHSL",
      group: "Central",
      icon: "building",
      description: "10+2 level SSC recruitment preparation with tier-wise guidance and practice questions.",
      href: "exams/detail.html?exam=ssc-chsl",
      mode: "All India",
      eligibility: "10+2 (post-wise)"
    },
    {
      id: "rrb-ntpc",
      title: "Railway RRB NTPC",
      shortTitle: "RRB NTPC",
      group: "Railway",
      icon: "train",
      description: "Non-technical popular categories preparation covering CBT stages, aptitude and general awareness.",
      href: "exams/detail.html?exam=rrb-ntpc",
      mode: "All India",
      eligibility: "Varies by post"
    },
    {
      id: "rrb-group-d",
      title: "Railway Group D",
      shortTitle: "RRB Group D",
      group: "Railway",
      icon: "train",
      description: "Railway Group D preparation with CBT, physical efficiency and document verification guidance.",
      href: "exams/detail.html?exam=rrb-group-d",
      mode: "All India",
      eligibility: "10th / ITI (as notified)"
    },
    {
      id: "banking",
      title: "Banking Examinations",
      shortTitle: "Banking",
      group: "Banking",
      icon: "wallet",
      description: "IBPS, SBI and other banking recruitment preparation with prelims, mains and skill-test guidance.",
      href: "exams/detail.html?exam=banking",
      mode: "All India",
      eligibility: "Graduate (post-wise)"
    },
    {
      id: "other-state",
      title: "Other State Government Exams",
      shortTitle: "Other State PSC",
      group: "Other",
      icon: "map",
      description: "A starting point for state public service commissions and state-level recruitment patterns.",
      href: "exams/detail.html?exam=other-state",
      mode: "State-wise",
      eligibility: "Varies by state"
    }
  ];

  const updates = [
    {
      type: "Notification watch",
      title: "UPSC Civil Services Examination",
      description: "Use the UPSC notification and annual calendar for the current cycle. Eligibility, vacancies and dates are published by UPSC.",
      date: "Reviewed 12 Dec 2026",
      source: "UPSC",
      sourceUrl: "https://upsc.gov.in/",
      href: "upsc/index.html",
      status: "Verify on official portal"
    },
    {
      type: "Notification watch",
      title: "BPSC Combined Competitive Examination",
      description: "Check the Bihar Public Service Commission for the latest examination cycle, corrigenda and admit-card notices.",
      date: "Reviewed 12 Dec 2026",
      source: "BPSC",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      href: "bihar-exams/bpsc.html",
      status: "Verify on official portal"
    },
    {
      type: "Notification watch",
      title: "Bihar Police and CSBC recruitments",
      description: "Recruitment notices are published by the Central Selection Board of Constable and related Bihar authorities.",
      date: "Reviewed 12 Dec 2026",
      source: "CSBC Bihar",
      sourceUrl: "https://csbc.bihar.gov.in/",
      href: "bihar-exams/bihar-police.html",
      status: "Verify on official portal"
    },
    {
      type: "Notification watch",
      title: "SSC CGL and CHSL",
      description: "Examination calendars, notices, application windows and result updates are published on the SSC website.",
      date: "Reviewed 12 Dec 2026",
      source: "Staff Selection Commission",
      sourceUrl: "https://ssc.gov.in/",
      href: "exams/detail.html?exam=ssc-cgl",
      status: "Verify on official portal"
    },
    {
      type: "Notification watch",
      title: "Railway Recruitment Board cycles",
      description: "Check the relevant RRB and Indian Railways portals for centralised employment notices and candidate updates.",
      date: "Reviewed 12 Dec 2026",
      source: "Indian Railways",
      sourceUrl: "https://indianrailways.gov.in/",
      href: "exams/detail.html?exam=rrb-ntpc",
      status: "Verify on official portal"
    },
    {
      type: "Notification watch",
      title: "CTET and Bihar teacher eligibility",
      description: "CTET bulletins and Bihar teacher recruitment notices should be checked on their respective official websites.",
      date: "Reviewed 12 Dec 2026",
      source: "CTET / BSEB",
      sourceUrl: "https://ctet.nic.in/",
      href: "bihar-exams/teaching-exams.html",
      status: "Verify on official portal"
    }
  ];

  const currentAffairs = [
    {
      id: "tenth-schedule",
      category: "Polity",
      published: "28 Nov 2025",
      sortDate: "2025-11-28",
      title: "The Tenth Schedule: how India's anti-defection law works",
      summary: "The anti-defection law sets conditions under which legislators can be disqualified for leaving their party or defying a whip.",
      why: "It connects constitutional design, parliamentary functioning and the debate between party discipline and legislators' freedom.",
      syllabus: "Indian Polity — Parliament, political parties, constitutional bodies.",
      source: { name: "Legislative Department, Government of India", url: "https://legislative.gov.in/constitution-of-india/" },
      lastVerified: "28 Nov 2025",
      facts: [
        "The Tenth Schedule was added by the 52nd Constitutional Amendment Act, 1985.",
        "Disqualification questions are referred to the Speaker or Chairman of the relevant House.",
        "A merger involving at least two-thirds of a party's legislators is protected under the Schedule."
      ],
      detail: [
        "The Tenth Schedule addresses defection by legislators. A member may be disqualified for voluntarily giving up membership of the political party on whose ticket they were elected, or for voting or abstaining contrary to a party whip in certain circumstances.",
        "The presiding officer of the House decides disqualification petitions. Courts have examined the timeline for such decisions and the scope of judicial review, while generally respecting the legislature's internal procedures.",
        "The law is intended to provide stability, but critics argue that it can reduce the legislator's ability to dissent and may strengthen party leadership excessively. Reform proposals often focus on limiting disqualification to votes of confidence and no-confidence, rather than every legislative vote."
      ]
    },
    {
      id: "constitution-day",
      category: "National",
      published: "26 Nov 2025",
      sortDate: "2025-11-26",
      title: "Constitution Day: remembering the foundations of the Republic",
      summary: "Constitution Day marks the adoption of the Constitution by the Constituent Assembly on 26 November 1949.",
      why: "It is a useful entry point for revising constitutional values, the Preamble, fundamental rights and the role of the Constituent Assembly.",
      syllabus: "Indian Polity — making of the Constitution, Preamble, constitutional values.",
      source: { name: "Ministry of Law and Justice", url: "https://lawmin.gov.in/" },
      lastVerified: "26 Nov 2025",
      facts: [
        "The Constituent Assembly adopted the Constitution on 26 November 1949.",
        "The Constitution came into force on 26 January 1950.",
        "Dr B. R. Ambedkar chaired the Drafting Committee."
      ],
      detail: [
        "The Constituent Assembly began its work in December 1946. It adopted the Objectives Resolution, debated fundamental principles and examined a draft prepared by the Drafting Committee.",
        "The Preamble commits the Republic to justice, liberty, equality and fraternity. These values are reflected in the fundamental rights, directive principles and the design of democratic institutions.",
        "Constitution Day is an occasion to discuss constitutional morality, rule of law and the responsibilities of citizens as well as institutions. It should not be treated only as a ceremonial date."
      ]
    },
    {
      id: "un-peacekeeping",
      category: "International",
      published: "20 Nov 2025",
      sortDate: "2025-11-20",
      title: "India and UN peacekeeping: a long-standing contribution",
      summary: "India has contributed personnel to United Nations peacekeeping operations for decades, supporting mandates in different regions.",
      why: "It illustrates India's multilateral engagement, defence diplomacy and the role of UN institutions in international security.",
      syllabus: "International Relations — United Nations, peace and security, India's foreign policy.",
      source: { name: "United Nations Peacekeeping", url: "https://peacekeeping.un.org/" },
      lastVerified: "20 Nov 2025",
      facts: [
        "UN peacekeeping operations are mandated by the Security Council.",
        "India is among the largest troop-contributing countries historically.",
        "Peacekeeping involves protection of civilians, ceasefire monitoring and support for political processes, depending on the mandate."
      ],
      detail: [
        "UN peacekeeping is a collective security instrument that deploys military, police and civilian personnel under a Security Council mandate. The principles of consent of the parties, impartiality and minimum use of force guide traditional operations, although complex mandates can stretch these principles.",
        "India's participation reflects both a commitment to multilateralism and practical experience in diverse environments. Indian personnel have served in medical, engineering and civilian roles as well as formed units.",
        "Policy debates concern mandate clarity, safety of peacekeepers, accountability and the relationship between peacekeeping and political solutions. The effectiveness of an operation depends on resources, local consent and a credible political process."
      ]
    },
    {
      id: "bihar-flood-preparedness",
      category: "Bihar",
      published: "15 Nov 2025",
      sortDate: "2025-11-15",
      title: "Bihar's flood calendar: why preparedness matters",
      summary: "Bihar's northern plains are exposed to riverine flooding, drainage congestion and embankment-related risks during the monsoon.",
      why: "Flood management connects geography, disaster management, agriculture and public administration—core themes for BPSC and UPSC.",
      syllabus: "Bihar Geography, Disaster Management, GS III.",
      source: { name: "Bihar State Disaster Management Authority", url: "https://bsdma.bihar.gov.in/" },
      lastVerified: "15 Nov 2025",
      facts: [
        "The Kosi is known for its shifting course and flood history.",
        "North Bihar receives multiple Himalayan-fed rivers.",
        "Flood risk depends on rainfall, transboundary flows, embankments and drainage capacity."
      ],
      detail: [
        "Bihar's flood risk is not caused by a single river. The Gandak, Bagmati, Kosi, Mahananda and other tributaries carry water from catchments in Nepal and the Himalayan region into the northern plains.",
        "Embankments protect large areas but can also trap water and alter drainage. The result is a complex management problem involving embankment maintenance, sluice gates, drainage channels and emergency response.",
        "Preparedness includes early warning, shelter planning, stockpiles, evacuation routes and community awareness. Long-term mitigation requires catchment-level cooperation, land-use planning and investment in drainage and resilience."
      ]
    },
    {
      id: "inflation-framework",
      category: "Economy",
      published: "10 Nov 2025",
      sortDate: "2025-11-10",
      title: "Reading India's inflation framework",
      summary: "India's monetary policy framework uses CPI inflation as the nominal anchor while the RBI's Monetary Policy Committee sets the policy rate.",
      why: "Inflation affects growth, household budgets, interest rates and government policy, making it a recurring GS and current-affairs theme.",
      syllabus: "Indian Economy — inflation, monetary policy, RBI.",
      source: { name: "Reserve Bank of India", url: "https://www.rbi.org.in/" },
      lastVerified: "10 Nov 2025",
      facts: [
        "CPI inflation is used as the target measure under the flexible inflation-targeting framework.",
        "The Monetary Policy Committee sets the policy repo rate.",
        "Food and fuel are volatile components of headline inflation."
      ],
      detail: [
        "Inflation targeting gives monetary policy a clear objective. The RBI aims to keep CPI inflation within a specified band over the medium term while responding to macroeconomic conditions.",
        "The repo rate influences borrowing costs and aggregate demand. Raising it can reduce demand pressures, but it cannot immediately increase the supply of food. Supply-side shocks therefore require coordination with fiscal, trade and agricultural policies.",
        "Communication is a key part of monetary policy. Clear guidance helps markets and households form expectations. Excessive uncertainty can itself affect investment and price-setting behaviour."
      ]
    },
    {
      id: "pm-vishwakarma",
      category: "Government Schemes",
      published: "05 Nov 2025",
      sortDate: "2025-11-05",
      title: "PM Vishwakarma and the artisan economy",
      summary: "PM Vishwakarma is a central scheme supporting traditional artisans and craftspeople through skilling, credit and market access measures.",
      why: "It is a useful example for questions on MSMEs, skill development, informal livelihoods and inclusive growth.",
      syllabus: "Government Schemes, Indian Economy, Social Justice.",
      source: { name: "PM Vishwakarma", url: "https://pmvishwakarma.gov.in/" },
      lastVerified: "05 Nov 2025",
      facts: [
        "The scheme was launched in 2023.",
        "It covers artisans and craftspeople in identified trades.",
        "Support includes skill training, toolkit incentives and access to collateral-free credit, subject to scheme rules."
      ],
      detail: [
        "Traditional artisans often face limited access to formal credit, modern tools, market linkages and branding. PM Vishwakarma attempts to address these constraints through a package of skilling, credit and digital support.",
        "Implementation involves registration, verification and training. Access barriers can include digital literacy, documentation and awareness. Monitoring should look at whether benefits reach women, remote-area artisans and weaker sections.",
        "The scheme illustrates the shift from broad welfare to livelihood support that combines finance, skills and market access. Evaluations should examine income effects and loan repayment, not only enrolment numbers."
      ]
    },
    {
      id: "green-hydrogen",
      category: "Environment",
      published: "30 Oct 2025",
      sortDate: "2025-10-30",
      title: "The National Green Hydrogen Mission explained",
      summary: "Green hydrogen can support decarbonisation in sectors where direct electrification is difficult, but production and cost challenges remain.",
      why: "It links energy transition, industrial policy, climate commitments and technology, making it useful across GS II and III.",
      syllabus: "Environment, Science and Technology, Economy — energy transition.",
      source: { name: "Ministry of New and Renewable Energy", url: "https://mnre.gov.in/" },
      lastVerified: "30 Oct 2025",
      facts: [
        "Green hydrogen is produced using renewable electricity and electrolysis.",
        "It can be used in refining, fertiliser production and some transport or industrial applications.",
        "Cost, storage and infrastructure are significant challenges."
      ],
      detail: [
        "Hydrogen is an energy carrier rather than a primary energy source. Green hydrogen is produced when water is split using electricity from renewable sources. The climate benefit depends on the emissions intensity of the electricity used and the full supply chain.",
        "India's mission supports electrolyser manufacturing, production capacity, pilot projects and research. Potential demand exists in refining and ammonia production, with longer-term possibilities in steel and heavy transport.",
        "Policy must manage water use, safety, infrastructure and cost. An energy transition strategy should prioritise direct electrification where feasible and reserve hydrogen for hard-to-abate uses."
      ]
    },
    {
      id: "aditya-l1",
      category: "Science & Technology",
      published: "25 Oct 2025",
      sortDate: "2025-10-25",
      title: "Aditya-L1: watching the Sun from L1",
      summary: "India's solar observatory at the Sun–Earth Lagrange point L1 studies the solar atmosphere and space weather drivers.",
      why: "It connects space technology, fundamental science and the effect of solar activity on satellites and power grids.",
      syllabus: "Science and Technology — space missions, solar physics.",
      source: { name: "ISRO", url: "https://www.isro.gov.in/" },
      lastVerified: "25 Oct 2025",
      facts: [
        "Aditya-L1 was launched in September 2023.",
        "L1 is about 1.5 million kilometres from Earth.",
        "The mission carries instruments to study the photosphere, chromosphere and corona."
      ],
      detail: [
        "The Sun–Earth L1 point allows continuous observation of the Sun without Earth occultation. Aditya-L1 carries remote-sensing and in-situ instruments to study different layers of the solar atmosphere and the space environment.",
        "Solar storms and coronal mass ejections can affect satellites, navigation and power infrastructure. Improved understanding supports space-weather forecasting.",
        "The mission reflects India's growing capacity for dedicated scientific observatories beyond Earth observation and communication satellites. Its outputs will depend on long-term data collection and analysis."
      ]
    },
    {
      id: "malabar-exercise",
      category: "Defence",
      published: "18 Oct 2025",
      sortDate: "2025-10-18",
      title: "Exercise Malabar and maritime cooperation",
      summary: "Malabar is a multilateral naval exercise involving India, the United States, Japan and Australia, focusing on interoperability and maritime security.",
      why: "It is relevant to India's Indo-Pacific strategy, defence diplomacy and the Quad security agenda.",
      syllabus: "International Relations, Defence and Security.",
      source: { name: "Indian Navy", url: "https://www.indiannavy.nic.in/" },
      lastVerified: "18 Oct 2025",
      facts: [
        "Malabar began as a bilateral India–US exercise.",
        "Japan and Australia later joined as participating navies.",
        "The exercise focuses on maritime operations, anti-submarine warfare and interoperability."
      ],
      detail: [
        "Malabar provides a platform for navies to practise coordination, communication and complex maritime operations. It is not a military alliance and should not be described as one.",
        "India's participation supports interoperability and confidence-building while maintaining its strategic autonomy. The Indo-Pacific is a framework for discussing connectivity, maritime security and rules-based order.",
        "Defence exercises are signals as well as practical training. Their significance depends on sustained cooperation, capability development and the broader diplomatic context."
      ]
    },
    {
      id: "bharat-ratna",
      category: "Awards",
      published: "10 Oct 2025",
      sortDate: "2025-10-10",
      title: "Bharat Ratna: India's highest civilian honour",
      summary: "The Bharat Ratna recognises exceptional service or performance of the highest order in any field of human endeavour.",
      why: "Awards and honours are occasional exam questions, and the distinction between national honours and other recognitions is useful general knowledge.",
      syllabus: "General Awareness, Indian Polity.",
      source: { name: "Ministry of Home Affairs", url: "https://www.mha.gov.in/" },
      lastVerified: "10 Oct 2025",
      facts: [
        "Bharat Ratna is India's highest civilian award.",
        "It was instituted in 1954.",
        "The award is not restricted to Indian citizens, though the eligibility conditions are governed by the award rules."
      ],
      detail: [
        "The Bharat Ratna recognises exceptional achievement and service. Recommendations are considered by the Prime Minister and the President, and the award is announced officially by the government.",
        "The decoration is not a title under Article 18 and does not confer special privileges. Recipients may use the award as a suffix within the prescribed rules.",
        "Other national awards include Padma Vibhushan, Padma Bhushan and Padma Shri. For exams, distinguish civilian awards from gallantry awards such as the Param Vir Chakra and Ashoka Chakra."
      ]
    },
    {
      id: "khelo-india",
      category: "Sports",
      published: "02 Oct 2025",
      sortDate: "2025-10-02",
      title: "Khelo India and the grassroots sports pipeline",
      summary: "Khelo India promotes sports participation, talent identification, infrastructure and athlete support at the grassroots level.",
      why: "It connects governance, youth development, public health and India's performance in international sport.",
      syllabus: "Government Schemes, Sports and Society.",
      source: { name: "Khelo India", url: "https://kheloindia.gov.in/" },
      lastVerified: "02 Oct 2025",
      facts: [
        "Khelo India was launched in 2018.",
        "The programme includes school and university games as well as athlete scholarships.",
        "Talent identification and support are central objectives."
      ],
      detail: [
        "A strong sports ecosystem needs participation at the base, qualified coaching, accessible facilities and a pathway for talented athletes. Khelo India attempts to connect these components through competitions, academies and scholarships.",
        "School and university games can increase participation, but retention requires local infrastructure and opportunities beyond urban centres. Monitoring should go beyond event participation to include athlete development and coaching quality.",
        "Sports policy also overlaps with health, education and inclusion. Access for girls, persons with disabilities and rural athletes is an important equity dimension."
      ]
    }
  ];

  window.VC_DATA = {
    exams,
    updates,
    currentAffairs
  };
})();
