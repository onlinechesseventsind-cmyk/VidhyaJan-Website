/* =========================================================
   Vidhyajan Classes — BPSC previous-year question bank
   Add new BPSC papers to the `papers` array (or questions to
   an existing paper's `questions` array). Every page that
   loads this file picks up the additions through
   data/pyq/index.js and js/pyq.js.

   Bilingual questions use { hi, en } objects for q, options
   and explanation, plus a zero-based `answer`.
   ========================================================= */

(function () {
  "use strict";

  const registry = window.VC_PYQ_BANK;
  if (!registry || typeof registry.addPaper !== "function") return;

  const papers = [
    {
      id: "bpsc-64th-prelims-2018",
      exam: "BPSC",
      examLabel: "64th BPSC (Pre) 2018",
      year: 2018,
      subject: "Ancient History",
      paper: "General Studies",
      type: "MCQ",
      kind: "previous-year",
      title: "Ancient Indian History — 64th BPSC (Pre) 2018",
      note: "Previous-year question (original paper Q81) from the 64th BPSC (Pre) 2018 examination, reproduced with a detailed bilingual explanation. This set contains one question, not the complete official paper.",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      sourceName: "Bihar Public Service Commission",
      keywords: "animal husbandry agriculture Mehrgarh Lahuradewa Koldihwa पशुपालन कृषि मेहरगढ़ लहुरादेव कोल्डिहवा",
      pdfAvailable: false,
      questions: [
        {
          id: "bpsc-64th-prelims-2018-q81",
          originalNumber: 81,
          q: {
            hi: "भारत में पशुपालन एवं कृषि के प्राचीनतम साक्ष्य प्राप्त हुए हैं—",
            en: "In India, the earliest evidence of animal husbandry and agriculture has been obtained from—"
          },
          options: {
            hi: [
              "अंजीरा से",
              "दम्ब सदात से",
              "किली गुल मोहम्मद से",
              "मेहरगढ़ से",
              "उपर्युक्त में से कोई नहीं/उपर्युक्त में से एक से अधिक"
            ],
            en: [
              "Anjira",
              "Damb Sadaat",
              "Kili Ghul Mohammad",
              "Mehrgarh",
              "None of the above / More than one of the above"
            ]
          },
          answer: 3,
          explanation: {
            hi: "भारतीय उपमहाद्वीप में पशुपालन एवं कृषि का प्राचीनतम स्थल मेहरगढ़ को माना जाता था, जो 7000–5500 ईसा पूर्व के मध्य मानव बसाव का क्षेत्र था। नवीनतम खोजों के आधार पर भारतीय उपमहाद्वीप में प्राचीनतम कृषि साक्ष्य वाला स्थल उत्तर प्रदेश के संत कबीर नगर जिले में स्थित लहुरादेव है। यहाँ से 9000 ई.पू. से 7000 ई.पू. के मध्य चावल के साक्ष्य प्राप्त हुए हैं। उल्लेखनीय है कि इस नवीनतम खोज के पूर्व भारतीय उपमहाद्वीप में प्राचीनतम कृषि साक्ष्य वाला स्थल मेहरगढ़ (पाकिस्तान के बलूचिस्तान में स्थित; यहाँ से 7000 ई.पू. के गेहूं के साक्ष्य मिले हैं), इसके साथ ही चावल के साक्ष्य वाला स्थल कोल्डिहवा (प्रयागराज जिले में बेलन नदी के तट पर स्थित; यहाँ से 6500 ई.पू. के धान की भूसी के साक्ष्य मिले हैं) माना जाता था।",
            en: "Mehrgarh was long regarded as the earliest site of animal husbandry and agriculture in the Indian subcontinent; it was an area of human settlement between 7000 and 5500 BCE. According to the latest discoveries, the site with the earliest evidence of agriculture in the Indian subcontinent is Lahuradewa, located in Sant Kabir Nagar district of Uttar Pradesh. Evidence of rice dating to between 9000 BCE and 7000 BCE has been found here. It is noteworthy that before this latest discovery, Mehrgarh (located in Balochistan, Pakistan; evidence of wheat dating to 7000 BCE has been found here) was considered the site with the earliest evidence of agriculture in the Indian subcontinent; alongside it, Koldihwa (situated on the bank of the Belan River in Prayagraj district; evidence of rice husk dating to 6500 BCE has been found here) was regarded as the site with evidence of rice."
          }
        }
      ]
    }
  ];

  papers.forEach((paper) => registry.addPaper("bpsc", paper));
})();
