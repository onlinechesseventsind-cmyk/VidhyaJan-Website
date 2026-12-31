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
    },
    {
      id: "bpsc-69th-prelims-2023-bharatiya-itihas-prachin-bharat",
      exam: "BPSC",
      examLabel: "69th BPSC (Pre) 2023",
      year: 2023,
      subject: "Bharatiya Itihas — Prachin Bharat",
      paper: "General Studies",
      type: "MCQ",
      kind: "previous-year",
      title: "Bharatiya Itihas — Prachin Bharat — 69th BPSC (Pre) 2023",
      note: "Previous-year questions from the 69th BPSC (Pre) 2023 examination (General Studies), reproduced with detailed bilingual explanations. This set contains four questions, not the complete official paper.",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      sourceName: "Bihar Public Service Commission",
      keywords: "Ashtapradhan Ashta Pradhan Maratha Shivaji 1674 Bodhisattva Padmapani Ajanta Ellora Badami Bagh Fa-Hien Fahien Hiuen Tsang Chandragupta II Harsha Charaka Brahmagupta Varahamihira Vishakhadatta Charaka Samhita Mudrarakshasa अष्टप्रधान मराठा शिवाजी बोधिसत्व पद्मपाणि अजंता एलोरा बादामी बाग फाहियान ह्वेनसांग चरक ब्रह्मगुप्त वराहमिहिर विशाखदत्त",
      pdfAvailable: false,
      questions: [
        {
          id: "bpsc-69th-prelims-2023-ashtapradhan",
          q: {
            hi: "'अष्टप्रधान' मंत्रिपरिषद थी—",
            en: "The 'Ashta Pradhan' council of ministers existed in—"
          },
          options: {
            hi: [
              "चोल प्रशासन में",
              "मराठा प्रशासन में",
              "विजयनगर प्रशासन में",
              "गुप्त प्रशासन में"
            ],
            en: [
              "the Chola administration",
              "the Maratha administration",
              "the Vijayanagara administration",
              "the Gupta administration"
            ]
          },
          answer: 1,
          explanation: {
            hi: "मराठा प्रशासन के तहत अष्ट प्रधान की संकल्पना मंत्रिपरिषद के रूप में की गई थी। इसके तहत आठ प्रमुख अधिकारियों को अष्ट प्रधान के रूप में जाना जाता था। परिषद का गठन वर्ष 1674 में छत्रपति शिवाजी ने किया था। अष्ट प्रधान के प्रमुख: • पेशवा — प्रधान मंत्री; • अमात्य / मजुमदार — वित्त मंत्री; • पंडितराव — उच्च पुजारी, आंतरिक धार्मिक मामलों का प्रबंधन; • सुमंत / दबीर — विदेश मंत्री; • वकिया-नवीस — गृह मंत्री; • सचिव — शाही आदेशों को तैयार करना; • सर-ए-नौबत या सेनापति — प्रधान सेनापति, साम्राज्य की सेना और रक्षा का प्रबंधन; • न्यायाधीश — मुख्य न्यायाधीश, दीवानी और फौजदारी मामलों में न्याय प्रदान करना।",
            en: "Under the Maratha administration, the Ashta Pradhan was conceived as a council of ministers. It consisted of eight principal officers known as the Ashta Pradhan. The council was constituted in 1674 by Chhatrapati Shivaji. The principal members of the Ashta Pradhan were: • Peshwa — Prime Minister; • Amatya / Majumdar — Finance Minister; • Panditrao — high priest, managing internal religious matters; • Sumant / Dabir — Foreign Minister; • Wakiya-Navis — Home Minister; • Sachiv — preparing royal orders; • Sar-i-Naubat or Senapati — Commander-in-Chief, managing the army and defence of the empire; • Nyayadhish — Chief Justice, administering justice in civil and criminal matters."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-bodhisattva-padmapani",
          q: {
            hi: "'बोधिसत्व पद्मपाणि' की पेंटिंग स्थित है",
            en: "The painting of 'Bodhisattva Padmapani' is located at—"
          },
          options: {
            hi: [
              "एलोरा में",
              "अजंता में",
              "बादामी में",
              "बाग में"
            ],
            en: [
              "Ellora",
              "Ajanta",
              "Badami",
              "Bagh"
            ]
          },
          answer: 1,
          explanation: {
            hi: "बौद्ध धर्म में बोधिसत्व उसे कहते हैं जो बुद्ध बनने की इच्छा रखता है। पद्मपाणि का शाब्दिक अर्थ कमल धारण करने से होता है। बोधिसत्व पद्मपाणि की चित्र अजंता की गुफाओं में सबसे प्रसिद्ध है। एलोरा की गुफाएं: • एलोरा विश्व की सबसे बड़ी रॉक-कट हिंदू मंदिर गुफा परिसरों में से एक है, जिसमें 600–1000 ई. की अवधि की कलाकृतियां हैं। बादामी गुफाएं: • कर्नाटक के उत्तरी भाग में बादामी (बागलकोट जिले का एक शहर) में स्थित हिंदू और जैन गुफा मंदिरों का एक परिसर है।",
            en: "In Buddhism, a Bodhisattva is one who aspires to become a Buddha. Literally, Padmapani means 'one who holds a lotus'. The painting of Bodhisattva Padmapani is most famous in the caves of Ajanta. Ellora caves: • Ellora is one of the largest rock-cut Hindu temple cave complexes in the world, with artworks dating from 600–1000 CE. Badami caves: • A complex of Hindu and Jain cave temples located at Badami (a town in Bagalkot district) in the northern part of Karnataka."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-fahien-hiuen-tsang",
          q: {
            hi: "निम्नलिखित कथनों पर विचार कीजिए: 1. फाहियान एक चीनी तीर्थयात्री था, जो हर्ष के शासनकाल के दौरान भारत आया था। 2. ह्वेनसांग एक चीनी, बौद्ध भिक्षु थे, जिन्होंने चंद्रगुप्त द्वितीय के शासनकाल के दौरान भारत का दौरा किया था। उपर्युक्त में से कौन-सा/से कथन सही है/हैं?",
            en: "Consider the following statements: 1. Fa-Hien was a Chinese pilgrim who visited India during the reign of Harsha. 2. Hiuen Tsang was a Chinese Buddhist monk who visited India during the reign of Chandragupta II. Which of the statements given above is/are correct?"
          },
          options: {
            hi: [
              "1 और 2 दोनों",
              "केवल 2",
              "केवल 1",
              "उपर्युक्त में से कोई नहीं"
            ],
            en: [
              "Both 1 and 2",
              "Only 2",
              "Only 1",
              "Neither of the above"
            ]
          },
          answer: 3,
          explanation: {
            hi: "फाहियान: • यह गुप्तशासक चंद्रगुप्त द्वितीय के शासन काल में भारत आया (पाँचवीं सदी के प्रारंभ में)। • उसने 'फू-को-की' (fu-ko-ki) की रचना की, जिसमें गुप्त काल में भारत के सामाजिक, आर्थिक व धार्मिक स्थिति पर प्रकाश डाला। ह्वेनसांग: • 629 ई. में यह हर्षवर्धन के समय भारत आया और सी-यू-की (si-yu-ki) की रचना की। • इसमें ह्वेनसांग ने तत्कालीन 138 देशों (तत्कालीन देशी राज्यों का) का विवरण प्रस्तुत किया है। • इसने हर्षकालीन राजनीति के साथ-साथ धर्म, रीति-रिवाज एवं समाज का वर्णन किया है। • वाटर्स के अनुसार वह भारत को इन-टू (अर्द्धचन्द्राकार) नाम देता है।",
            en: "Fa-Hien: • He visited India during the reign of the Gupta ruler Chandragupta II (in the early fifth century CE). • He wrote the 'Fu-ko-ki' (fu-ko-ki), which sheds light on the social, economic and religious conditions of India during the Gupta period. Hiuen Tsang: • He visited India in 629 CE during the time of Harshavardhana and wrote the 'Si-yu-ki' (si-yu-ki). • In it, Hiuen Tsang presented an account of the 138 countries (contemporary regional states) of that time. • He described the politics of Harsha's reign as well as religion, customs and society. • According to Watters, he calls India 'In-tu' (crescent-shaped)."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-list-matching",
          q: {
            hi: "सूची-I को सूची-II से सुमेलित कीजिए: सूची-I: (a) चरक (b) ब्रह्मगुप्त (c) वराहमिहिर (d) विशाखदत्त। सूची-II: 1. गणित 2. चिकित्सा 3. नाटककार 4. ज्योतिष। नीचे दिए गए कूट का प्रयोग कर सही उत्तर चुनिए।",
            en: "Match List-I with List-II: List-I: (a) Charaka (b) Brahmagupta (c) Varahamihira (d) Vishakhadatta. List-II: 1. Mathematics 2. Medicine 3. Playwright 4. Astrology. Select the correct answer using the code given below."
          },
          options: {
            hi: [
              "a b c d — 1 2 3 4",
              "a b c d — 3 2 4 1",
              "a b c d — 1 4 3 2",
              "a b c d — 2 1 4 3"
            ],
            en: [
              "a b c d — 1 2 3 4",
              "a b c d — 3 2 4 1",
              "a b c d — 1 4 3 2",
              "a b c d — 2 1 4 3"
            ]
          },
          answer: 3,
          explanation: {
            hi: "सूची-I तथा सूची-II का सही मिलान इस प्रकार है: • चरक — चिकित्सा; • ब्रह्मगुप्त — गणित; • वराहमिहिर — ज्योतिष; • विशाखदत्त — नाटककार। अतः सही कूट (D) a-2, b-1, c-4, d-3 है।",
            en: "The correct matching between List-I and List-II is: • Charaka — Medicine; • Brahmagupta — Mathematics; • Varahamihira — Astrology; • Vishakhadatta — Playwright. Therefore, the correct code is (D): a-2, b-1, c-4, d-3."
          }
        }
      ]
    }
  ];

  papers.forEach((paper) => registry.addPaper("bpsc", paper));
})();
