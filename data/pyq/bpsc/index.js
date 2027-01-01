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
      note: "Previous-year questions from the 69th BPSC (Pre) 2023 examination (General Studies), reproduced with detailed bilingual explanations. This set contains ten questions, not the complete official paper.",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      sourceName: "Bihar Public Service Commission",
      keywords: "Ashtapradhan Ashta Pradhan Maratha Shivaji 1674 Bodhisattva Padmapani Ajanta Ellora Badami Bagh Fa-Hien Fahien Hiuen Tsang Chandragupta II Harsha Charaka Brahmagupta Varahamihira Vishakhadatta Charaka Samhita Mudrarakshasa Nathpanthi Siddha Yogi Bhakti Nayanar Adi Shankaracharya Rajgriha Rajgir Pataliputra Magadha Nitisara Kamandak Kamandaki Kautilya Meghavarman Samudragupta Allahabad pillar Harishena Stupa Chaitya Vihara Buddhist architecture Horse Indus Valley Civilisation Surkotada Kutch Gujarat A.K. Sharma J.B. Joshi domestication अष्टप्रधान मराठा शिवाजी बोधिसत्व पद्मपाणि अजंता एलोरा बादामी बाग फाहियान ह्वेनसांग चरक ब्रह्मगुप्त वराहमिहिर विशाखदत्त नाथपंथी सिद्ध योगी भक्ति नयनार आदि शंकराचार्य राजगृह पाटलिपुत्र मगध नीतिसार कामन्दक कौटिल्य मेघवर्मन समुद्रगुप्त प्रयाग स्तंभ हरिषेण स्तूप चैत्य विहार बौद्ध वास्तुकला घोड़ा सिंधु घाटी सभ्यता सुरकोटडा कच्छ गुजरात पालतू पशु",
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
            hi: "सूची-I तथा सूची-II का सही मिलान इस प्रकार है: • चरक — चिकित्सा; • ब्रह्मगुप्त — गणित; • वराहमिहिर — ज्योतिष; • विशाखदत्त — नाटककार। अतः सही कूट a-2, b-1, c-4, d-3 है।",
            en: "The correct matching between List-I and List-II is: • Charaka — Medicine; • Brahmagupta — Mathematics; • Varahamihira — Astrology; • Vishakhadatta — Playwright. Therefore, the correct code is: a-2, b-1, c-4, d-3."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-nathpanthi-bhakti",
          q: {
            hi: "नाथपंथियों, सिद्धों और योगियों ने भक्ति धर्म को किस क्षेत्र में लोकप्रिय बनाया?",
            en: "In which region did the Nathpanthis, Siddhas and Yogis make the Bhakti religion popular?"
          },
          options: {
            hi: [
              "दक्षिण भारत",
              "पूर्व भारत",
              "पश्चिम भारत",
              "उत्तर भारत"
            ],
            en: [
              "South India",
              "Eastern India",
              "Western India",
              "North India"
            ]
          },
          answer: 3,
          explanation: {
            hi: "• नाथपंथियों, सिद्धों और योगियों ने भक्ति धर्म को उत्तर भारत में लोकप्रिय बनाया। • नयनार तमिल कवि-संतों ने 5वीं–10वीं शताब्दी के दौरान दक्षिण भारत में भक्ति आंदोलन के प्रचार में अहम भूमिका निभाई थी, जबकि 12वीं शताब्दी के प्रारंभ में रामानंद द्वारा यह आंदोलन दक्षिण भारत से उत्तर भारत में लाया गया। • चैतन्य महाप्रभु, नामदेव, तुकाराम, जयदेव आदि ने भक्ति आंदोलन को अधिक मुखरता प्रदान की। आदि शंकराचार्य: • 11 मई, 788 ई. को आदि शंकराचार्य का जन्म कोच्चि, केरल के पास कलाडी नामक स्थान पर हुआ था। • उन्होंने अद्वैतवाद के सिद्धांत को प्रतिपादित किया और संस्कृत में वैदिक सिद्धांतों पर अनेकों टिप्पणियाँ लिखीं। • इनके द्वारा सनातन धर्म के प्रचार के लिए श्रृंगेरी, पुरी, द्वारका और बद्रीनाथ में भारत के चारों कोनों पर चार मठों की स्थापना की गई थी।",
            en: "• Nathpanthis, Siddhas and Yogis made the Bhakti religion popular in North India. • Nayanar Tamil poet-saints played an important role in spreading the Bhakti movement in South India during the 5th–10th centuries, while in the early 12th century this movement was brought from South India to North India by Ramananda. • Chaitanya Mahaprabhu, Namdev, Tukaram, Jayadeva and others gave the Bhakti movement greater momentum. Adi Shankaracharya: • Adi Shankaracharya was born on 11 May 788 CE at a place called Kaladi near Kochi, Kerala. • He propounded the doctrine of Advaita (non-dualism) and wrote several commentaries on Vedic principles in Sanskrit. • To propagate Sanatana Dharma, he established four mathas at the four corners of India — Sringeri, Puri, Dwarka and Badrinath."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-magadha-capital",
          q: {
            hi: "प्रारंभिक वैदिक काल के दौरान कौन-सा शहर प्राचीन मगध साम्राज्य की राजधानी के रूप में कार्य करता था?",
            en: "During the early Vedic period, which city served as the capital of the ancient Magadha kingdom?"
          },
          options: {
            hi: [
              "चम्पा",
              "वैशाली",
              "पाटलिपुत्र",
              "राजगृह"
            ],
            en: [
              "Champa",
              "Vaishali",
              "Pataliputra",
              "Rajgriha"
            ]
          },
          answer: 3,
          explanation: {
            hi: "• प्रारंभिक वैदिक काल के दौरान राजगृह या (वर्तमान राजगीर) मगध की प्रथम राजधानी थी। • प्रारंभिक वैदिक काल में पाटलिपुत्र भारत का एक शहर था जिसे गंगा नदी के पास एक छोटे किले के रूप में मगध शासक उदयिन (466–444 ई. पू.) द्वारा बनाया गया था। • पाटलिपुत्र नंद वंश, शिशुनाग वंश, मौर्य वंश और गुप्त वंश की राजधानी थी। • अफगानी-तुर्क शासक शेरशाह सूरी ने पाटलिपुत्र का नाम बदलकर पटना रखा था। • मौर्य काल में स्थित पाटलिपुत्र विश्व के सबसे बड़े शहरों में से एक बन गया। • मगध को 16 महाजनपदों में सर्वाधिक महत्वपूर्ण महाजनपद माना जाता था।",
            en: "• During the early Vedic period, Rajgriha (present-day Rajgir) was the first capital of Magadha. • In the early Vedic period, Pataliputra was a city in India built as a small fort near the Ganga river by the Magadha ruler Udayin (466–444 BCE). • Pataliputra was the capital of the Nanda, Shishunaga, Maurya and Gupta dynasties. • The Afghan–Turk ruler Sher Shah Suri changed the name of Pataliputra to Patna. • Situated in the Mauryan period, Pataliputra became one of the largest cities in the world. • Magadha was considered the most important of the 16 Mahajanapadas."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-nitisara-kamandak",
          q: {
            hi: "राजनीति की प्रारंभिक पुस्तक, 'नीतिसार', किसके द्वारा लिखी गई थी?",
            en: "Who wrote 'Nitisara', an early book on politics?"
          },
          options: {
            hi: [
              "चरक",
              "कामन्दक",
              "कौटिल्य",
              "इनमें से कोई नहीं"
            ],
            en: [
              "Charaka",
              "Kamandak",
              "Kautilya",
              "None of these"
            ]
          },
          answer: 1,
          explanation: {
            hi: "• 'नीतिसार' राज्यशास्त्र का एक संस्कृत ग्रंथ है जो कौटिल्य के अर्थशास्त्र पर आधारित है। इसके रचयिता 'कामन्दक' अथवा 'कामन्दकी' हैं। यह रचना साधारणतः 'कामन्दकीय' नाम से प्रसिद्ध है। • इसमें गुप्तकालीन भारत में प्राचीन काल के राजनीतिक जीवन, कूटनीति और राजकीय चिंतन को दर्शाया गया है। रचना एवं रचनाकार: • अर्थशास्त्र — कौटिल्य • राजतरंगिणी — कल्हण • पृथ्वीराज रासो — चन्दबरदाई • हर्षचरित — बाणभट्ट • मुद्राराक्षस — विशाखदत्त • अभिज्ञानशाकुन्तलम् — कालिदास • स्वप्नवासवदत्ता — भास",
            en: "• 'Nitisara' is a Sanskrit treatise on statecraft based on Kautilya's Arthashastra. Its author is 'Kamandak' or 'Kamandaki'. The work is commonly known as 'Kamandakiya'. • It reflects the political life, diplomacy and royal thought of ancient India during the Gupta period. Works and authors: • Arthashastra — Kautilya • Rajatarangini — Kalhana • Prithviraj Raso — Chandbardai • Harshacharita — Banabhatta • Mudrarakshasa — Vishakhadatta • Abhijnanashakuntalam — Kalidasa • Swapnavasavadatta — Bhasa"
          }
        },
        {
          id: "bpsc-69th-prelims-2023-meghavarman-samudragupta",
          q: {
            hi: "चीनी स्रोत के अनुसार, श्रीलंका के शासक मेघवर्मन ने गया में बौद्ध मंदिर बनाने की अनुमति के लिए निम्नलिखित में से किस गुप्त राजा के पास एक मिशनरी भेजा था?",
            en: "According to Chinese sources, Meghavarman, the ruler of Sri Lanka, sent a missionary to which of the following Gupta kings for permission to build a Buddhist temple at Gaya?"
          },
          options: {
            hi: [
              "चंद्रगुप्त द्वितीय",
              "समुद्रगुप्त",
              "चंद्रगुप्त प्रथम",
              "इनमें से कोई नहीं"
            ],
            en: [
              "Chandragupta II",
              "Samudragupta",
              "Chandragupta I",
              "None of these"
            ]
          },
          answer: 1,
          explanation: {
            hi: "• गुप्त सम्राट समुद्रगुप्त ने श्रीलंका (सीलोन) के बौद्ध राजा मेघवर्मन को बोधगया में एक मठ बनाने की अनुमति दी। इस कार्य के लिए समुद्रगुप्त को अनुकंपवन (करुणा से भरा) कहा गया। समुद्रगुप्त (335–375 ई.): • समुद्रगुप्त, गुप्त साम्राज्य के एक प्रसिद्ध शासक थे जो गुप्त वंश के चौथा राजा और चंद्रगुप्त प्रथम के उत्तराधिकारी थे। • समुद्रगुप्त से संबंधित इलाहाबाद स्तंभ शिलालेख उनके दरबारी कवि हरिषेण द्वारा रचित प्रशस्ति लेख है जिसमें समुद्रगुप्त के सैन्य विजयों का वर्णन है।",
            en: "• The Gupta emperor Samudragupta permitted Meghavarman, the Buddhist king of Sri Lanka (Ceylon), to build a monastery at Bodh Gaya. For this act, Samudragupta was called Anukampavana (filled with compassion). Samudragupta (335–375 CE): • Samudragupta was a famous ruler of the Gupta empire, the fourth king of the Gupta dynasty and the successor of Chandragupta I. • The Allahabad Pillar inscription relating to Samudragupta is a prashasti composed by his court poet Harishena, describing Samudragupta's military conquests."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-stupa-chaitya-vihara",
          q: {
            hi: "भारतीय कला में स्तूप, चैत्य और विहार का निर्माण निम्नलिखित में से किससे संबंधित है?",
            en: "In Indian art, the construction of stupas, chaityas and viharas is associated with which of the following?"
          },
          options: {
            hi: [
              "वैष्णव सम्प्रदाय",
              "बौद्ध धर्म",
              "शैव सम्प्रदाय",
              "आजीवक सम्प्रदाय"
            ],
            en: [
              "Vaishnava sect",
              "Buddhism",
              "Shaiva sect",
              "Ajivika sect"
            ]
          },
          answer: 1,
          explanation: {
            hi: "• भारतीय कला में स्तूप, चैत्य और विहारों को बौद्ध वास्तुकला के रूप में देखा जा सकता है। • चैत्य: बौद्ध धर्म में पूजा स्थल के लिए चैत्यों का निर्माण किया गया था। • विहार: विहारों का निर्माण बौद्ध भिक्षुओं के रहने के उद्देश्य से किया गया था। वे भिक्षुओं के निवास स्थान हैं। • स्तूप: स्तूप बौद्ध संतों की उपासना के लिए प्रयोग किये जाने वाले एक अनुष्ठानिक स्थल के रूप में होता है जो एक कब्र के समान दिखता है।",
            en: "• In Indian art, stupas, chaityas and viharas can be seen as Buddhist architecture. • Chaitya: In Buddhism, chaityas were built as places of worship. • Vihara: Viharas were built for the purpose of residence of Buddhist monks. They are the dwelling places of monks. • Stupa: A stupa serves as a ritual site used for the veneration of Buddhist saints, resembling a grave."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-indus-valley-horse",
          q: {
            hi: "निम्नलिखित में से कौन-सा जानवर सिंधु घाटी सभ्यता के लोगों को नहीं पता था?",
            en: "Which of the following animals was not known to the people of the Indus Valley Civilisation?"
          },
          options: {
            hi: [
              "हाथी",
              "घोड़ा",
              "बैल",
              "उपर्युक्त में से कोई नहीं"
            ],
            en: [
              "Elephant",
              "Horse",
              "Bull",
              "None of the above"
            ]
          },
          answer: 1,
          explanation: {
            hi: "• सुरकोटडा गुजरात के कच्छ जिले में स्थित सिंधु घाटी सभ्यता से संबंधित पुरातात्विक स्थल है। यहाँ घोड़े की हड्डियों के अवशेष और कुछ संबंधित कलाकृतियाँ मिली हैं, हालाँकि सिंधु घाटी सभ्यता के लोगों को घोड़े के संबंध में पूर्णतः ज्ञान नहीं था। • ए. के. शर्मा और जे. बी. जोशी ने 2100–1700 ईसा पूर्व के दौरान घोड़े की हड्डियों के निष्कर्षों से सिंधु घाटी सभ्यता में इसकी मौजूदगी की सूचना दी। सिंधु घाटी सभ्यता: • इस सभ्यता के लोगों ने कई जानवरों को पालतू बनाया था। इसका प्रमाण यहाँ से प्राप्त मुहरों और दफनाने की विधि से मिलता है। • इन पालतू जानवरों में कुबड़ और सींग वाले मवेशी, कुत्ते और बिल्ली आदि शामिल थे। • एशियाई हाथी को भी पालतू बनाया गया था और इसके हाथी दांत का स्वतंत्र रूप से उपयोग किया गया था।",
            en: "• Surkotada, located in Kutch district of Gujarat, is an archaeological site associated with the Indus Valley Civilisation. Remains of horse bones and some related artefacts have been found here; however, the people of the Indus Valley Civilisation did not have complete knowledge about the horse. • A. K. Sharma and J. B. Joshi reported the presence of the horse in the Indus Valley Civilisation on the basis of findings of horse bones dated to 2100–1700 BCE. Indus Valley Civilisation: • The people of this civilisation domesticated several animals. Evidence of this comes from the seals and burial practices found here. • These domesticated animals included humped and horned cattle, dogs and cats, etc. • The Asian elephant was also domesticated, and its ivory was used independently."
          }
        }
      ]
    },
    {
      id: "bpsc-69th-prelims-2023-bharatiya-itihas-madhyakalin-bharat",
      exam: "BPSC",
      examLabel: "69th BPSC (Pre) 2023",
      year: 2023,
      subject: "Bharatiya Itihas — Madhyakalin Bharat",
      paper: "General Studies",
      type: "MCQ",
      kind: "previous-year",
      title: "Bharatiya Itihas — Madhyakalin Bharat — 69th BPSC (Pre) 2023",
      note: "Previous-year questions from the 69th BPSC (Pre) 2023 examination (General Studies), reproduced with detailed bilingual explanations. This set contains three questions, not the complete official paper.",
      sourceUrl: "https://bpsc.bihar.gov.in/",
      sourceName: "Bihar Public Service Commission",
      keywords: "Babur Timurid Mughal Panipat Khanwa Chanderi Ghagra Balban Nowruz Sijda Paibos Diwan-i-Arz Zill-i-Ilahi Futa-hat-e-Alamgiri Ishwardas Nagar Jahanara Baburnama Humayunnama Ain-e-Akbari Akbarnama बाबर तैमूरिद मुगल पानीपत खानवा चंदेरी घाघरा बलबन नौरोज सिजदा पैबोस दीवान-ए-अर्ज जिल्ल-ए-इलाही फुतुहात-ए-आलमगीरी ईश्वरदास नागर मध्यकालीन भारत",
      pdfAvailable: false,
      questions: [
        {
          id: "bpsc-69th-prelims-2023-babur-arrival",
          q: {
            hi: "निम्नलिखित कथनों पर विचार कीजिए: भारत में बाबर के आगमन के कारण 1. उपमहाद्वीप में बारूद का आगमन हुआ 2. क्षेत्र की वास्तुकला में मेहराब और गुंबद का परिचय हुआ 3. प्रदेश में तैमूरिद राजवंश की स्थापना हुई 4. युद्ध में तोपों की शुरुआत हुई उपर्युक्त में से कौन-सा/से कथन सही है/हैं?",
            en: "Consider the following statements: Because of Babur's arrival in India 1. Gunpowder was introduced into the subcontinent 2. Arches and domes were introduced into the region's architecture 3. The Timurid dynasty was established in the region 4. Cannons were introduced in warfare Which of the statements given above is/are correct?"
          },
          options: {
            hi: [
              "3 और 4",
              "1, 2 और 3",
              "केवल 1 और 2",
              "उपर्युक्त में से कोई नहीं"
            ],
            en: [
              "3 and 4",
              "1, 2 and 3",
              "Only 1 and 2",
              "None of the above"
            ]
          },
          answer: 0,
          explanation: {
            hi: "• बाबर के आगमन से पूर्व भारत में गन पाउडर (बारूद) मौजूद था। उसके आगमन के पूर्व भी मेहराब और गुंबद विद्यमान थे। • अतः प्रश्न में दिए गए विकल्प 1 और 2 असत्य हैं जबकि विकल्प 3 और 4 सही हैं। बाबर (1526–30 ई.): • जहीरुद्दीन मुहम्मद बाबर का जन्म 14 फरवरी 1483 को फरगना में हुआ, जो कालांतर में मुगल साम्राज्य का संस्थापक बना। वह पितृ वंश की ओर से तैमूर का वंशज एवं मातृ वंश की ओर से चेंगेज खाँ का वंशज था। • 11 वर्ष की आयु में बाबर फरगना की गद्दी (1494 ई.) पर बैठा। बाबर का भारत पर आक्रमण: → बाबर काबुल दर्रा से होकर भारत आया और इसने अपने प्रथम आक्रमण (1519 ई.) में बाजौरा तथा भेरा को जीता। → पानीपत का प्रथम युद्ध — 21 अप्रैल, 1526 ई. → खानवा का युद्ध — 17 मार्च, 1527 ई. → चंदेरी का युद्ध — 29 जनवरी, 1528 ई. → घाघरा का युद्ध — 6 मई, 1529 ई.",
            en: "• Gunpowder was already present in India before Babur's arrival. Arches and domes also existed before his arrival. • Therefore, statements 1 and 2 given in the question are false, while statements 3 and 4 are correct. Babur (1526–30 CE): • Zahir-ud-din Muhammad Babur was born on 14 February 1483 in Fergana; he later became the founder of the Mughal Empire. On his father's side he was a descendant of Timur, and on his mother's side a descendant of Genghis Khan. • At the age of 11, Babur ascended the throne of Fergana (1494 CE). Babur's invasions of India: → Babur entered India through the Khyber Pass and in his first invasion (1519 CE) captured Bajaur and Bhera. → First Battle of Panipat — 21 April 1526 CE. → Battle of Khanwa — 17 March 1527 CE. → Battle of Chanderi — 29 January 1528 CE. → Battle of Ghaghra — 6 May 1529 CE."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-balban-nowruz",
          q: {
            hi: "इनमें से किसने भारत में फारसी त्यौहार नौरोज की शुरुआत की?",
            en: "Who among the following started the Persian festival Nowruz in India?"
          },
          options: {
            hi: [
              "अलाउद्दीन खिलजी",
              "बलबन",
              "इल्तुतमिश",
              "फिरोज शाह तुगलक"
            ],
            en: [
              "Alauddin Khalji",
              "Balban",
              "Iltutmish",
              "Firuz Shah Tughlaq"
            ]
          },
          answer: 1,
          explanation: {
            hi: "• बलबन ने ईरानी त्यौहार नौरोज आरंभ किया था। इसने कई ईरानी परंपराएँ जैसे सिजदा (भूमि पर लेटकर अभिवादन) एवं पैबोस (सुल्तान के चरणों को चूमना) प्रारंभ करवाया था। • इसने इल्तुतमिश के समय गठित चालीस तुर्क सरदारों के गुट की समाप्ति कर दी। • बलबन ने 'रक्त व लौह' की नीति का पालन किया। वह स्वयं को फिरदौस के शाहनामा में वर्णित अफरासियाब वंश से जोड़ता था। • बलबन ने एक पृथक सैन्य विभाग 'दीवान-ए-अर्ज' की स्थापना की। • बलबन ने जिल्ल-ए-इलाही (ईश्वर का प्रतिबिम्ब) की उपाधि धारण की थी।",
            en: "• Balban started the Iranian festival Nowruz in India. He introduced several Iranian traditions such as sijda (prostration on the ground) and paibos (kissing the Sultan's feet). • He put an end to the group of forty Turkic nobles (Chalisa) formed during the time of Iltutmish. • Balban followed the policy of 'blood and iron'. He traced his descent to the Afrasiyab dynasty described in Firdausi's Shahnameh. • Balban established a separate military department, 'Diwan-i-Arz'. • Balban assumed the title Zill-i-Ilahi (Shadow of God)."
          }
        },
        {
          id: "bpsc-69th-prelims-2023-futuh-al-alamgiri",
          q: {
            hi: "फुतुहात-ए-आलमगीरी किसके द्वारा लिखी गई थी?",
            en: "Who wrote 'Futuh al-Alamgiri'?"
          },
          options: {
            hi: [
              "हरिदास",
              "भीमसेन",
              "ईश्वरदास नागर",
              "इनमें से कोई नहीं"
            ],
            en: [
              "Haridas",
              "Bhimsena",
              "Ishwardas Nagar",
              "None of these"
            ]
          },
          answer: 2,
          explanation: {
            hi: "लेखक एवं पुस्तक: • फुतुहात-ए-आलमगीरी — ईश्वरदास नागर • तुजुक-ए-बाबरी (तुर्की भाषा में आत्मकथा) — बाबर • तुजुक-ए-जहाँगीरी (आत्मकथा) — जहाँगीर • हुमायूँनामा (फारसी) — गुलबदन बेगम • आइन-ए-अकबरी तथा अकबरनामा — अबुल फजल • आलमगीर नामा — मिर्जा मोहम्मद • तारीख-ए-शेरशाही — अब्बास खाँ शेरवानी • नामा-ए-जहाँगीरी — मुतमिद खाँ • मासीर-ए-जहाँगीरी — ख्वाजा कामगार • पादशाहनामा — अब्दुल हमीद • तबाकत-ए-अकबरी — निजामुद्दीन अहमद • शाहजहाँनामा — इनायत खाँ",
            en: "Authors and books: • Futuh al-Alamgiri — Ishwardas Nagar • Tuzuk-i-Baburi (autobiography in Turkish) — Babur • Tuzuk-i-Jahangiri (autobiography) — Jahangir • Humayunnama (Persian) — Gulbadan Begum • Ain-i-Akbari and Akbarnama — Abul Fazl • Alamgirnama — Mirza Muhammad • Tarikh-i-Sher Shahi — Abbas Khan Sarwani • Nama-i-Jahangiri — Mutamid Khan • Maasir-i-Jahangiri — Khwaja Kamgar • Padshahnama — Abdul Hamid • Tabaqat-i-Akbari — Nizamuddin Ahmad • Shahjahannama — Inayat Khan"
          }
        }
      ]
    }
  ];

  papers.forEach((paper) => registry.addPaper("bpsc", paper));
})();
