/* =========================================================
   Vidhyajan Classes - Hindi dictionary: dynamic patterns
   ---------------------------------------------------------
   This file holds Hindi copy for strings that are generated at
   runtime (counts, dates, progress sentences, confirm dialogs,
   search summaries and other templates that cannot live as a
   fixed DOM text key). String overrides for newly added UI copy
   live here too so the domain dictionaries stay stable.
   ========================================================= */

(function () {
  "use strict";

  function translateWithEngine(value, target) {
    var VC = window.VC;
    if (VC && typeof VC.translateText === "function") {
      return VC.translateText(value, target || "hi");
    }
    return value;
  }

  var MONTHS = {
    Jan: "जनवरी", Feb: "फ़रवरी", Mar: "मार्च", Apr: "अप्रैल", May: "मई", Jun: "जून",
    Jul: "जुलाई", Aug: "अगस्त", Sep: "सितंबर", Oct: "अक्टूबर", Nov: "नवंबर", Dec: "दिसंबर"
  };

  var NCERT_FILENAME_TOKENS = {
    "prelims": "प्रारंभिक",
    "prelim": "प्रारंभिक",
    "prelism": "प्रारंभिक",
    "warm up": "वार्म-अप",
    "warm-up": "वार्म-अप",
    "annexure": "परिशिष्ट",
    "annexure 1": "परिशिष्ट 1",
    "appendix": "परिशिष्ट",
    "appendix-i": "परिशिष्ट-I",
    "appendix-ii": "परिशिष्ट-II",
    "appendices": "परिशिष्ट",
    "glossary": "शब्दावली",
    "answers": "उत्तर",
    "anwers": "उत्तर",
    "answer shints": "उत्तर संकेत",
    "answer to some selected problems": "कुछ चयनित प्रश्नों के उत्तर",
    "writer info": "लेखक जानकारी",
    "writers introduction": "लेखकों का परिचय",
    "writier introduction": "लेखकों का परिचय",
    "writing introduction": "लेखन का परिचय",
    "mathematical modelling a2": "गणितीय मॉडलिंग A2",
    "proofs in mathematics a1": "गणित में प्रमाण A1",
    "supplementary material": "पूरक सामग्री"
  };

  function translateNcertFilename(text) {
    var m = text.match(/^(?:([A-E])-)?([\s\S]+)\.pdf$/i);
    if (!m) return null;
    var prefix = m[1] ? m[1].toUpperCase() + "-" : "";
    var token = NCERT_FILENAME_TOKENS[m[2].trim().toLowerCase()];
    if (!token) return null;
    var output = prefix + token + ".pdf";
    return output === text ? null : output;
  }

  function translateDateText(text) {
    return text.replace(/^(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+(\d{4}))?$/, function (match, day, month, year) {
      return day + " " + MONTHS[month] + (year ? " " + year : "");
    });
  }

  window.VC_I18N_REGISTER && window.VC_I18N_REGISTER("hi", {
    strings: {
      "Switch to day mode": "दिन मोड पर स्विच करें",
      "Switch to night mode": "रात्रि मोड पर स्विच करें",
      "Close navigation menu": "नेविगेशन मेनू बंद करें",
      "Demo session cleared on this device.": "इस डिवाइस पर डेमो सत्र साफ़ कर दिया गया।",
      "Close navigation panel": "नेविगेशन पैनल बंद करें",
      "Bookmark removed.": "बुकमार्क हटा दिया गया।",
      "Chapter bookmarked on this device.": "अध्याय इस डिवाइस पर बुकमार्क किया गया।",
      "Chapter marked complete.": "अध्याय पूर्ण चिह्नित किया गया।",
      "Chapter marked incomplete.": "अध्याय अपूर्ण चिह्नित किया गया।",
      "Reading size updated.": "पठन आकार अपडेट किया गया।",
      "Bookmarked": "बुकमार्क किया गया",
      "Completed": "पूर्ण",
      "Marked complete": "पूर्ण चिह्नित",
      "Strong attempt": "शानदार प्रयास",
      "A useful attempt": "एक उपयोगी प्रयास",
      "All years": "सभी वर्ष",
      "All formats": "सभी प्रारूप",
      "No results for \"{query}\"": "\"{query}\" के लिए कोई परिणाम नहीं मिला",
      "{count} result for “{query}”": "“{query}” के लिए {count} परिणाम",
      "{count} results for “{query}”": "“{query}” के लिए {count} परिणाम",
      "You still have {count} unanswered questions. Submit the test anyway?": "आपके पास अभी भी {count} अनुत्तरित प्रश्न हैं। क्या आप फिर भी परीक्षा सबमिट करना चाहते हैं?",
      "Exit this test? Your current answers will be cleared.": "यह परीक्षा छोड़ें? आपके वर्तमान उत्तर साफ़ हो जाएँगे।",
      "Each question shows its exam, year and subject, and every answer includes an explanation.": "प्रत्येक प्रश्न अपनी परीक्षा, वर्ष और विषय दिखाता है, और हर उत्तर में व्याख्या शामिल है।",
      "No question matches this combination. Try All years or All subjects.": "इस संयोजन से कोई प्रश्न मेल नहीं खाता। सभी वर्ष या सभी विषय आज़माएँ।",
      "Test submitted. Review your answers and explanations below.": "परीक्षा सबमिट हो गई। नीचे अपने उत्तर और व्याख्याएँ जाँचें।",
      "Test started with {count} question.": "{count} प्रश्न के साथ परीक्षा शुरू हुई।",
      "Test started with {count} questions.": "{count} प्रश्नों के साथ परीक्षा शुरू हुई।",
      "Skip question": "प्रश्न छोड़ें",
      "Question skipped. You can review skipped questions after submitting.": "प्रश्न छोड़ दिया गया। सबमिट करने के बाद आप छोड़े गए प्रश्नों की समीक्षा कर सकते हैं।",
      "Question skipped. Submit the test to review skipped questions.": "प्रश्न छोड़ दिया गया। छोड़े गए प्रश्नों की समीक्षा के लिए परीक्षा सबमिट करें।",
      "Showing {count} of {total} questions": "{total} में से {count} प्रश्न दिखाए जा रहे हैं",
      "No questions match this filter. Choose another card above.": "इस फ़िल्टर से कोई प्रश्न मेल नहीं खाता। ऊपर कोई दूसरा कार्ड चुनें।",
      "Read online, switch text size and reading theme, bookmark a chapter, or print a clean copy. Every page is also available in Hindi from the language switch in the header.": "ऑनलाइन पढ़ें, टेक्स्ट का आकार और पढ़ने की थीम बदलें, अध्याय बुकमार्क करें या साफ़ प्रति प्रिंट करें। हेडर में भाषा स्विच से हर पृष्ठ हिंदी में भी उपलब्ध है।",
      "Fully bilingual, end to end.": "पूरी तरह द्विभाषी, आदि से अंत तक।",
      "Switch the entire site between English and Hindi — navigation, notes, practice questions, explanations and current affairs — from the header.": "हेडर से पूरी वेबसाइट को अंग्रेजी और हिंदी के बीच बदलें — नेविगेशन, नोट्स, अभ्यास प्रश्न, व्याख्याएँ और करेंट अफेयर्स।",
      "Choose your exam, pick any years and subjects you want, then start a practice test. After you submit, every question shows its correct answer, a clear explanation with an icon, its year and subject. Use the language switch in the header to read the whole test in English or Hindi. Practice sets are original samples; previous-year questions are individually labelled with their exam and year.": "अपनी परीक्षा चुनें, कोई भी वर्ष और विषय चुनें, फिर अभ्यास परीक्षा शुरू करें। सबमिट करने के बाद हर प्रश्न अपना सही उत्तर, आइकन सहित स्पष्ट व्याख्या, अपना वर्ष और विषय दिखाता है। पूरी परीक्षा अंग्रेजी या हिंदी में पढ़ने के लिए हेडर में भाषा स्विच का उपयोग करें। अभ्यास सेट मूल नमूने हैं; पिछले वर्ष के प्रश्नों पर उनकी परीक्षा और वर्ष अलग से अंकित होते हैं।",
      "How do I switch the website to Hindi?": "वेबसाइट को हिंदी में कैसे बदलें?",
      "Use the EN/HI switch in the header. Your choice is saved on this device and applies across every page — navigation, notes, questions, explanations and current affairs.": "हेडर में EN / हिं स्विच का उपयोग करें। आपकी पसंद इस डिवाइस पर सहेजी जाती है और हर पृष्ठ पर लागू होती है — नेविगेशन, नोट्स, प्रश्न, व्याख्याएँ और करेंट अफेयर्स।",
      "Study notes:": "अध्ययन नोट्स:",
      "original educational summaries. The whole site, including every chapter, practice question and explanation, can be read in English or Hindi using the language switch in the header.": "मूल शैक्षिक सारांश। हेडर में भाषा स्विच का उपयोग करके पूरी वेबसाइट, हर अध्याय, अभ्यास प्रश्न और व्याख्या सहित, अंग्रेजी या हिंदी में पढ़ी जा सकती है।",
      "Hindi mode": "हिंदी मोड",
      "The EN/HI switch in the header converts the whole website — navigation, notes, practice questions, explanations and current-affairs explainers — between English and Hindi. Hindi wording is prepared for this project, and the choice is remembered on your device.": "हेडर में EN / हिं स्विच पूरी वेबसाइट को — नेविगेशन, नोट्स, अभ्यास प्रश्न, व्याख्याएँ और करेंट-अफेयर्स व्याख्याएँ — अंग्रेजी और हिंदी के बीच बदलता है। हिंदी शब्दावली इस परियोजना के लिए तैयार की गई है, और आपकी पसंद आपके डिवाइस पर याद रहती है।",
      "Full English and Hindi reading mode": "पूर्ण अंग्रेजी और हिंदी पठन मोड",
      "Read chapter-wise study notes for BPSC, Bihar government and other competitive exams with revision points, print support and complete English and Hindi reading modes.": "BPSC, बिहार सरकार और अन्य प्रतियोगी परीक्षाओं के लिए पुनरावृत्ति बिंदुओं, प्रिंट सुविधा और पूर्ण अंग्रेजी व हिंदी पठन मोड के साथ अध्यायवार अध्ययन नोट्स पढ़ें।",
      "Build an exam-wise PYQ practice test: choose an exam, pick any years and subjects, attempt the test, then review answers with explanations, year and subject labels in English or Hindi.": "परीक्षावार PYQ अभ्यास परीक्षा बनाएँ: परीक्षा चुनें, कोई भी वर्ष और विषय चुनें, परीक्षा का प्रयास करें, फिर अंग्रेजी या हिंदी में व्याख्याओं, वर्ष और विषय लेबल सहित उत्तरों की समीक्षा करें।",
      "Full English and Hindi test mode": "पूर्ण अंग्रेजी और हिंदी परीक्षा मोड",
      "Choose your exam, pick any years and subjects, then attempt a practice test. Submit to review every answer with an explanation, year and subject labels, in fully English or Hindi mode. Samples stay labelled as samples and previous-year questions carry their exam and year; use the official commission website for complete genuine papers.": "अपनी परीक्षा चुनें, कोई भी वर्ष और विषय चुनें, फिर अभ्यास परीक्षा का प्रयास करें। सबमिट करने पर हर उत्तर व्याख्या, वर्ष और विषय लेबल के साथ पूर्ण अंग्रेजी या हिंदी मोड में दिखाई देगा। नमूने नमूने के रूप में चिह्नित रहते हैं और पिछले वर्ष के प्रश्नों पर उनकी परीक्षा व वर्ष अंकित रहता है; पूरे असली पेपरों के लिए आधिकारिक आयोग की वेबसाइट का उपयोग करें।",
      "Curated current-affairs explainers for UPSC and BPSC, with syllabus relevance and official source links. Not a live news feed.": "UPSC और BPSC के लिए पाठ्यक्रम प्रासंगिकता और आधिकारिक स्रोत लिंक सहित चयनित करेंट-अफेयर्स व्याख्याएँ। यह लाइव न्यूज़ फ़ीड नहीं है।",
      "Saved to your local study progress.": "आपकी स्थानीय अध्ययन प्रगति में सहेजा गया।",
      "Removed from your completed chapters.": "आपके पूर्ण अध्यायों से हटा दिया गया।",
      "Hide password": "पासवर्ड छिपाएँ",
      "Demo account created in this browser. Redirecting…": "इस ब्राउज़र में डेमो अकाउंट बन गया। रीडायरेक्ट किया जा रहा है…",
      "Demo login successful. Redirecting to your dashboard…": "डेमो लॉगिन सफल रहा। आपके डैशबोर्ड पर रीडायरेक्ट किया जा रहा है…",
      "Demo session cleared. You can sign in again.": "डेमो सत्र साफ़ हो गया। आप फिर से साइन इन कर सकते हैं।",
      "Please complete each field and accept the demo limitation.": "कृपया प्रत्येक फ़ील्ड भरें और डेमो की सीमा स्वीकार करें।",
      "Please correct the highlighted fields before continuing.": "आगे बढ़ने से पहले कृपया हाइलाइट किए गए फ़ील्ड ठीक करें।",
      "Vidhyajan Classes — content correction / feedback": "Vidhyajan Classes — सामग्री सुधार / प्रतिक्रिया",
      "From:": "प्रेषक:",
      "Topic:": "विषय:",
      "Prepared with the Vidhyajan Classes demo contact form.": "Vidhyajan Classes डेमो संपर्क फ़ॉर्म से तैयार किया गया।",
      "Note: this message was not transmitted by the website.": "नोट: यह संदेश वेबसाइट द्वारा नहीं भेजा गया।",
      "Message copied to the clipboard.": "संदेश क्लिपबोर्ड पर कॉपी कर दिया गया।",
      "Select the preview and copy it manually.": "प्रीव्यू चुनें और इसे मैन्युअल रूप से कॉपी करें।",
      "Clipboard API unavailable": "क्लिपबोर्ड API उपलब्ध नहीं है",
      "Feedback": "प्रतिक्रिया",
      "General query": "सामान्य प्रश्न",
      "Broken link": "टूटा लिंक",
      "Accessibility issue": "सुगम्यता संबंधी समस्या",
      "Exam detail clarification": "परीक्षा विवरण स्पष्टीकरण",
      "General feedback": "सामान्य प्रतिक्रिया",
      "Last opened on this device": "इस डिवाइस पर अंतिम बार खोला गया",
      "No quiz result has been saved yet. Attempt the daily mixed quiz to create your first local record.": "अभी तक कोई प्रश्नोत्तरी परिणाम सहेजा नहीं गया है। अपना पहला स्थानीय रिकॉर्ड बनाने के लिए दैनिक मिश्रित प्रश्नोत्तरी का प्रयास करें।",
      "Start the daily quiz": "दैनिक प्रश्नोत्तरी शुरू करें",
      "Try the daily mixed quiz": "दैनिक मिश्रित प्रश्नोत्तरी आज़माएँ",
      "Today's targets updated.": "आज के लक्ष्य अपडेट हो गए।",
      "Bookmark removed from this device.": "इस डिवाइस से बुकमार्क हटा दिया गया।",
      "Saved attempt": "सहेजा गया प्रयास",
      "Good morning": "सुप्रभात",
      "Good afternoon": "शुभ दोपहर",
      "Good evening": "शुभ संध्या",
      "learner": "अध्येता",
      "practice mode": "अभ्यास मोड",
      "exam mode": "परीक्षा मोड",
      "State": "राज्य",
      "Exam": "परीक्षा",
      "Official textbook": "आधिकारिक पाठ्यपुस्तक",
      "Clear answer": "उत्तर साफ़ करें",
      "Change filters": "फ़िल्टर बदलें",
      "answered": "उत्तर दिए",
      "unanswered": "अनुत्तरित",
      "not answered": "उत्तर नहीं दिया",
      "Q": "प्रश्न",
      "Track bookmarks, quiz scores and local study progress.": "बुकमार्क, प्रश्नोत्तरी स्कोर और स्थानीय अध्ययन प्रगति ट्रैक करें।",
      "Our mission, educational approach and content standards.": "हमारा उद्देश्य, शैक्षिक दृष्टिकोण और सामग्री मानक।",
      "Send a content correction or platform message.": "सामग्री सुधार या प्लेटफ़ॉर्म संदेश भेजें।",
      "BPSC, Bihar Police, BSSC, teaching and other exams.": "BPSC, बिहार पुलिस, BSSC, शिक्षक और अन्य परीक्षाएँ।",
      "Study materials library": "अध्ययन सामग्री लाइब्रेरी",
      "All subjects and chapter-wise notes.": "सभी विषय और अध्यायवार नोट्स।",
      "NCERT books by class": "कक्षा के अनुसार NCERT पुस्तकें",
      "Class 1 to 12 subject and book map, with digital PDF libraries for every class.": "कक्षा 1 से 12 का विषय व पुस्तक मानचित्र, हर कक्षा के लिए डिजिटल PDF लाइब्रेरी के साथ।",
      "Curated explainers for BPSC, Bihar and other competitive exams.": "BPSC, बिहार और अन्य प्रतियोगी परीक्षाओं के लिए चयनित व्याख्याएँ।",
      "Daily, subject and exam-wise quizzes.": "दैनिक, विषयवार और परीक्षावार प्रश्नोत्तरी।",
      "How local demo data is stored.": "स्थानीय डेमो डेटा कैसे संग्रहीत होता है।",
      "Platform use and educational limitations.": "प्लेटफ़ॉर्म का उपयोग और शैक्षिक सीमाएँ।",
      "Official verification and accuracy notice.": "आधिकारिक सत्यापन और सटीकता सूचना।",
      "Official NCERT textbook · opens on the official NCERT portal": "आधिकारिक NCERT पाठ्यपुस्तक · आधिकारिक NCERT पोर्टल पर खुलती है",
      "PDFs · read online or download the original file": "PDF · मूल फ़ाइल ऑनलाइन पढ़ें या डाउनलोड करें",

      // Quiz runner and results.
      "Answers stay hidden until you submit.": "सबमिट करने तक उत्तर छिपे रहते हैं।",
      "No backend: this is a front-end demo. Scores, bookmarks and history use your browser's localStorage and are not linked to any account server.": "कोई बैकएंड नहीं: यह एक फ्रंट-एंड डेमो है। स्कोर, बुकमार्क और इतिहास आपके ब्राउज़र के localStorage में रहते हैं और किसी खाता सर्वर से जुड़े नहीं हैं।",
      "Answer explanations": "उत्तर व्याख्याएँ",
      "Practice mode": "अभ्यास मोड",
      "Exam mode": "परीक्षा मोड",
      "Clear": "साफ़ करें",
      "Exit test": "परीक्षा छोड़ें",
      "Resume": "फिर से शुरू करें",
      "Overall library": "पूरी लाइब्रेरी",
      "Current streak": "लगातार अध्ययन दिन",
      "Open Indian Polity": "भारतीय राजव्यवस्था खोलें",
      "Correct.": "सही।",
      "Not quite. The correct answer is A.": "बिलकुल सही नहीं। सही उत्तर A है।",
      "Not quite. The correct answer is B.": "बिलकुल सही नहीं। सही उत्तर B है।",
      "Not quite. The correct answer is C.": "बिलकुल सही नहीं। सही उत्तर C है।",
      "Not quite. The correct answer is D.": "बिलकुल सही नहीं। सही उत्तर D है।",
      "Time is up. Your test will be submitted.": "समय समाप्त हो गया है। आपकी परीक्षा सबमिट की जाएगी।",
      "Test started in practice mode.": "अभ्यास मोड में परीक्षण प्रारंभ हुआ।",
      "Test started in exam mode.": "परीक्षा मोड में परीक्षण प्रारंभ हुआ।",
      "Result saved on this device.": "परिणाम इस डिवाइस पर सहेजा गया।",
      "Result saved on this device (time expired).": "परिणाम इस डिवाइस पर सहेजा गया (समय समाप्त)।",
      "You answered {correct} of {total} questions correctly in {time}. Review the explanations before your next attempt.": "आपने {time} में {total} में से {correct} प्रश्न सही हल किए। अगले प्रयास से पहले व्याख्याओं की समीक्षा करें।",
      "You still have {count} unanswered question. Submit the test anyway?": "आपके पास अभी भी {count} अनुत्तरित प्रश्न है। क्या आप फिर भी परीक्षा सबमिट करना चाहते हैं?",
      "You still have {count} unanswered questions. Submit the test anyway?": "आपके पास अभी भी {count} अनुत्तरित प्रश्न हैं। क्या आप फिर भी परीक्षा सबमिट करना चाहते हैं?",
      "Static GK": "स्थैतिक GK",
      "Moderate": "मध्यम",
      "Hard": "कठिन",
      "Mixed": "मिश्रित",
      "General Studies / BPSC": "सामान्य अध्ययन / BPSC",
      "General": "सामान्य",
      "General Knowledge": "सामान्य ज्ञान",
      "SSC / Railway": "SSC / रेलवे",
      "International Organisations": "अंतर्राष्ट्रीय संगठन",
      "Banking / SSC": "बैंकिंग / SSC",
      "SSC / Teaching": "SSC / शिक्षण",
      "Notification watch": "अधिसूचना निगरानी",
      "Bihar recruitment official portals": "बिहार भर्ती आधिकारिक पोर्टल",

      // PYQ builder, test runner and review.
      "Step 1 · Choose exam": "चरण 1 · परीक्षा चुनें",
      "Step 2 · Build your test": "चरण 2 · अपनी परीक्षा बनाएँ",
      "Step 3 · Attempt the test": "चरण 3 · परीक्षा का प्रयास करें",
      "Only the years, subjects and formats available for {exam} are shown below.": "केवल {exam} के लिए उपलब्ध वर्ष, विषय और प्रारूप नीचे दिखाए गए हैं।",
      "Years": "वर्ष",
      "Subjects": "विषय",
      "Format": "प्रारूप",
      "Pick one year, several years, or all years.": "एक वर्ष, कई वर्ष या सभी वर्ष चुनें।",
      "Pick one subject, several subjects, or all subjects.": "एक विषय, कई विषय या सभी विषय चुनें।",
      "Choose the question format for your test.": "अपनी परीक्षा के लिए प्रश्न प्रारूप चुनें।",
      "Reset choices": "विकल्प रीसेट करें",
      "All exams": "सभी परीक्षाएँ",
      "Practice test:": "अभ्यास परीक्षा:",
      "This is a descriptive practice question. Write your answer, then submit to compare the answer outline.": "यह एक वर्णनात्मक अभ्यास प्रश्न है। अपना उत्तर लिखें, फिर उत्तर रूपरेखा से तुलना करने के लिए सबमिट करें।",
      "Previous-year question": "पिछले वर्ष का प्रश्न",
      "Sample practice": "नमूना अभ्यास",
      "Not answered yet": "अभी उत्तर नहीं दिया",
      "Your choices": "आपके विकल्प",
      "Answer key & review": "उत्तर कुंजी और समीक्षा",
      "Attempted": "प्रयास किया",
      "Correct answer": "सही उत्तर",
      "Your answer": "आपका उत्तर",
      "Explanation": "व्याख्या",
      "Show explanation": "व्याख्या दिखाएँ",
      "Hide explanation": "व्याख्या छिपाएँ",
      "Close explanation": "व्याख्या बंद करें",
      "Not answered": "उत्तर नहीं दिया",
      "Your answer is correct": "आपका उत्तर सही है",
      "No explanation is available for this question.": "इस प्रश्न के लिए व्याख्या उपलब्ध नहीं है।",
      "Answer outline": "उत्तर रूपरेखा",
      "Official source": "आधिकारिक स्रोत",
      "Question palette and test summary": "प्रश्न पैलेट और परीक्षा सारांश",
      "Answer options": "उत्तर विकल्प",
      "Answer options and correct answer": "उत्तर विकल्प और सही उत्तर",
      "Back to exam selection": "परीक्षा चयन पर वापस जाएँ",
      "Change exam": "परीक्षा बदलें",
      "Choose another exam": "कोई अन्य परीक्षा चुनें",
      "Descriptive practice question — compare your written answer with the outline below.": "वर्णनात्मक अभ्यास प्रश्न — अपने लिखित उत्तर की तुलना नीचे दी गई रूपरेखा से करें।",
      "Exam practice": "परीक्षा अभ्यास",
      "Practice questions for this examination.": "इस परीक्षा के लिए अभ्यास प्रश्न।",
      "You answered {correct} of {total} questions correctly in {time}. Review every answer and explanation below before your next attempt.": "आपने {time} में {total} में से {correct} प्रश्न सही हल किए। अगले प्रयास से पहले नीचे हर उत्तर और व्याख्या की समीक्षा करें।",
      "Question {number}": "प्रश्न {number}",
      "{count} questions": "{count} प्रश्न",
      "{count} questions in this subject": "इस विषय में {count} प्रश्न",
      "Showing {count} of {total} in this subject": "इस विषय में {total} में से {count} दिखाए जा रहे हैं",

      // NCERT digital library and reader.
      "Choose a subject in Class {number}": "कक्षा {number} में एक विषय चुनें",
      "Showing {shown} of {total} files": "{total} में से {shown} फ़ाइलें दिखाई जा रही हैं",
      "{count} files in {subject}": "{subject} में {count} फ़ाइलें",
      "Official NCERT textbook": "आधिकारिक NCERT पाठ्यपुस्तक",
      "Open on NCERT": "NCERT पर खोलें",
      "NCERT link": "NCERT लिंक",
      "Open on the official NCERT portal": "आधिकारिक NCERT पोर्टल पर खोलें",
      "Opens on ncert.nic.in": "ncert.nic.in पर खुलता है",
      "Opens on the official NCERT portal in a new tab": "नए टैब में आधिकारिक NCERT पोर्टल पर खुलता है",
      "English medium": "अंग्रेजी माध्यम",
      "Hindi medium": "हिंदी माध्यम",
      "Downloading": "डाउनलोड हो रहा है",
      "Downloading…": "डाउनलोड हो रहा है…",
      "Direct download was blocked, so the PDF was opened in a new tab. Save it from there.": "सीधा डाउनलोड अवरुद्ध हो गया, इसलिए PDF नए टैब में खोल दिया गया। वहीं से इसे सहेजें।",
      "Download failed": "डाउनलोड विफल रहा",
      "Empty response": "खाली प्रतिक्रिया",
      "Loading PDF engine…": "PDF इंजन लोड हो रहा है…",
      "Loading PDF…": "PDF लोड हो रहा है…",
      "Primary source unavailable — trying the backup source…": "प्राथमिक स्रोत उपलब्ध नहीं है — बैकअप स्रोत आज़माया जा रहा है…",
      "The PDF engine did not initialise.": "PDF इंजन प्रारंभ नहीं हो सका।",
      "Could not load the PDF engine.": "PDF इंजन लोड नहीं हो सका।",
      "The PDF could not be loaded.": "PDF लोड नहीं हो सका।",
      "This PDF could not be opened": "यह PDF खोला नहीं जा सका",
      "Both the primary and backup sources failed. Check your internet connection and try again, or open the original PDF directly.": "प्राथमिक और बैकअप दोनों स्रोत विफल रहे। अपना इंटरनेट कनेक्शन जाँचें और फिर प्रयास करें, या मूल PDF सीधे खोलें।",
      "PDF download started.": "PDF डाउनलोड शुरू हुआ।",
      "Something went wrong": "कुछ गड़बड़ हो गई",
      "Try again": "फिर प्रयास करें",
      "Open PDF": "PDF खोलें",
      "Page {number} could not be drawn": "पृष्ठ {number} नहीं बनाया जा सका",
      "Enter full screen": "पूर्ण स्क्रीन शुरू करें",
      "Exit full screen": "पूर्ण स्क्रीन से बाहर निकलें",
      "Full screen": "पूर्ण स्क्रीन",
      "Source:": "स्रोत:",
      "Read online or download": "ऑनलाइन पढ़ें या डाउनलोड करें",
      "chapter": "अध्याय",
      "prelims": "प्रारंभिक",
      "warmup": "वार्म-अप",
      "foundation": "आधार",
      "primary": "प्राथमिक",
      "middle": "मध्य",
      "secondary": "माध्यमिक",
      "senior secondary": "उच्च माध्यमिक"
    },
    rules: [
      // Date strings used by current affairs and dashboard history.
      {
        pattern: /^\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+\d{4})?$/,
        replace: function (text) { return translateDateText(text); }
      },
      {
        pattern: /^Last reviewed (.+)$/,
        replace: function (text) {
          var m = text.match(/^Last reviewed (.+)$/);
          return "अंतिम समीक्षा " + translateDateText(m[1]);
        }
      },
      {
        pattern: /^(\d{1,2} \w{3} \d{4}) · Last reviewed (.+)$/,
        replace: function (text) {
          var m = text.match(/^(\d{1,2} \w{3} \d{4}) · Last reviewed (.+)$/);
          return translateDateText(m[1]) + " · अंतिम समीक्षा " + translateDateText(m[2]);
        }
      },

      // Letter-prefixed answer options shown in quiz result summaries.
      {
        pattern: /^([A-D])\. (.+)$/,
        replace: function (text) {
          var m = text.match(/^([A-D])\. (.+)$/);
          var label = translateWithEngine(m[2]);
          return label && label !== m[2] ? m[1] + ". " + label : null;
        }
      },

      // Counts and short generated labels.
      { pattern: /^(\d+) questions? selected$/, replacement: "$1 प्रश्न चयनित" },
      { pattern: /^(\d+) questions? ready$/, replacement: "$1 प्रश्न तैयार" },
      { pattern: /^(\d+) chapters?$/, replacement: "$1 अध्याय" },
      { pattern: /^(\d+) questions?$/, replacement: "$1 प्रश्न" },
      { pattern: /^(\d+) exams?$/, replacement: "$1 परीक्षाएँ" },
      { pattern: /^(\d+) results?$/, replacement: "$1 परिणाम" },
      { pattern: /^(\d+) resources?$/, replacement: "$1 संसाधन" },
      { pattern: /^(\d+) sample questions?$/, replacement: "$1 नमूना प्रश्न" },
      { pattern: /^(\d+) PDFs?$/, replacement: "$1 PDF" },
      { pattern: /^(\d+) subjects?$/, replacement: "$1 विषय" },
      { pattern: /^(\d+) subject libraries$/, replacement: "$1 विषय पुस्तकालय" },
      { pattern: /^(\d+) tests?$/, replacement: "$1 टेस्ट" },
      { pattern: /^(\d+) days?$/, replacement: "$1 दिन" },
      { pattern: /^(\d+) min(?:ute)?s? read$/, replacement: "$1 मिनट पढ़ें" },
      { pattern: /^(\d+) min(?:ute)?s?$/, replacement: "$1 मिनट" },
      { pattern: /^(\d+) saved$/, replacement: "$1 सहेजे गए" },
      { pattern: /^(\d+) curated explainers$/, replacement: "$1 चयनित व्याख्याएँ" },
      { pattern: /^(\d+) of 7 days active$/, replacement: "7 में से $1 दिन सक्रिय" },
      { pattern: /^Chapter (\d+) of (\d+)$/, replacement: "अध्याय $1 / $2" },
      { pattern: /^Question (\d+)$/, replacement: "प्रश्न $1" },
      { pattern: /^(\d+) Q$/, replacement: "$1 प्रश्न" },
      { pattern: /^(\d+) in (.+)$/, replace: function (text) { var m = text.match(/^(\d+) in (.+)$/); return m[1] + " · " + translateWithEngine(m[2]); } },
      { pattern: /^(\d+) pages?$/, replacement: "$1 पृष्ठ" },
      {
        pattern: /^(\d+(?:\.\d+)?) (MB|KB|B)$/,
        replace: function (text) {
          var m = text.match(/^(\d+(?:\.\d+)?) (MB|KB|B)$/);
          var unit = { MB: "एमबी", KB: "केबी", B: "बाइट" }[m[2]];
          return m[1] + " " + unit;
        }
      },

      // Class labels used across NCERT navigation.
      { pattern: /^Class (\d+)$/, replacement: "कक्षा $1" },
      { pattern: /^Classes (\d+) to (\d+)$/, replacement: "कक्षा $1 से $2" },
      { pattern: /^Class (\d+) to Class (\d+)$/, replacement: "कक्षा $1 से कक्षा $2" },
      { pattern: /^Open Class (\d+)$/, replacement: "कक्षा $1 खोलें" },
      { pattern: /^Open Class (\d+) digital library$/, replacement: "कक्षा $1 डिजिटल लाइब्रेरी खोलें" },
      { pattern: /^Open Class (\d+) library$/, replacement: "कक्षा $1 पुस्तकालय खोलें" },
      { pattern: /^NCERT Class (\d+) digital library$/, replacement: "NCERT कक्षा $1 डिजिटल पुस्तकालय" },
      {
        pattern: /^NCERT Class (\d+) (.+) chapters$/,
        replace: function (text) { var m = text.match(/^NCERT Class (\d+) (.+) chapters$/); return "NCERT कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " अध्याय"; }
      },

      // Search result summaries built from data.
      {
        pattern: /^Practice test: (.+) · (.+) · Previous-year question · Hindi \+ English$/,
        replace: function (text) {
          var m = text.match(/^Practice test: (.+) · (.+) · Previous-year question · Hindi \+ English$/);
          return "अभ्यास परीक्षा: " + translateWithEngine(m[1]) + " · " + translateWithEngine(m[2]) + " · पिछले वर्ष का प्रश्न · हिंदी + अंग्रेजी";
        }
      },
      {
        pattern: /^Practice test: (.+) · (.+) · (Sample questions|Descriptive practice)$/,
        replace: function (text) {
          var m = text.match(/^Practice test: (.+) · (.+) · (Sample questions|Descriptive practice)$/);
          return "अभ्यास परीक्षा: " + translateWithEngine(m[1]) + " · " + translateWithEngine(m[2]) + " · " + translateWithEngine(m[3]);
        }
      },
      {
        pattern: /^(\d+) result for “(.+)”$/,
        replacement: "“$2” के लिए $1 परिणाम"
      },
      {
        pattern: /^(\d+) results for “(.+)”$/,
        replacement: "“$2” के लिए $1 परिणाम"
      },

      // Personalized dashboard, bookmark and history strings.
      {
        pattern: /^(Good morning|Good afternoon|Good evening), (.+)\.$/,
        replace: function (text) {
          var m = text.match(/^(Good morning|Good afternoon|Good evening), (.+)\.$/);
          return translateWithEngine(m[1]) + ", " + translateWithEngine(m[2]) + ".";
        }
      },
      {
        pattern: /^Remove bookmark for (.+)$/,
        replace: function (text) {
          var m = text.match(/^Remove bookmark for (.+)$/);
          return "बुकमार्क हटाएँ: " + translateWithEngine(m[1]);
        }
      },
      {
        pattern: /^Continue (.+)$/,
        replace: function (text) {
          var m = text.match(/^Continue (.+)$/);
          return translateWithEngine(m[1]) + " जारी रखें";
        }
      },
      {
        pattern: /^(\d+) PDFs? · read online or download the original file$/,
        replacement: "$1 PDF · मूल फ़ाइल ऑनलाइन पढ़ें या डाउनलोड करें"
      },

      // Quiz and PYQ generated strings.
      { pattern: /^(\d+) minute limit$/, replacement: "$1 मिनट की सीमा" },
      { pattern: /^(\d+) sets?$/, replacement: "$1 सेट" },
      { pattern: /^(\d+) NCERT links?$/, replacement: "$1 NCERT लिंक" },
      {
        pattern: /^Q(\d+)\. (.+)$/,
        replace: function (text) {
          var m = text.match(/^Q(\d+)\. (.+)$/);
          return "प्रश्न " + m[1] + ". " + translateWithEngine(m[2]);
        }
      },
      {
        pattern: /^Question (\d+), (answered|unanswered|not answered)$/,
        replace: function (text) {
          var m = text.match(/^Question (\d+), (answered|unanswered|not answered)$/);
          var status = { answered: "उत्तर दिया", unanswered: "अनुत्तरित", "not answered": "उत्तर नहीं दिया" };
          return "प्रश्न " + m[1] + ", " + status[m[2]];
        }
      },
      {
        pattern: /^(.+) practice test$/,
        replace: function (text) {
          var m = text.match(/^(.+) practice test$/);
          return translateWithEngine(m[1]) + " अभ्यास परीक्षा";
        }
      },
      {
        pattern: /^Already signed in as (.+)\.$/,
        replace: function (text) {
          var m = text.match(/^Already signed in as (.+)\.$/);
          return m[1] + " के रूप में पहले से साइन इन हैं।";
        }
      },
      { pattern: /^Test started with (\d+) question\.?$/, replacement: "$1 प्रश्न के साथ परीक्षा शुरू हुई।" },
      { pattern: /^Test started with (\d+) questions\.?$/, replacement: "$1 प्रश्नों के साथ परीक्षा शुरू हुई।" },
      {
        pattern: /^(.+) practice result$/,
        replace: function (text) {
          var m = text.match(/^(.+) practice result$/);
          return translateWithEngine(m[1]) + " अभ्यास परिणाम";
        }
      },
      {
        pattern: /^(.+) — Practice Test — Vidhyajan Classes$/,
        replace: function (text) {
          var m = text.match(/^(.+) — Practice Test — Vidhyajan Classes$/);
          return translateWithEngine(m[1]) + " — अभ्यास परीक्षण — Vidhyajan Classes";
        }
      },
      {
        pattern: /^(.+) — Exam Guide — Vidhyajan Classes$/,
        replace: function (text) {
          var m = text.match(/^(.+) — Exam Guide — Vidhyajan Classes$/);
          return translateWithEngine(m[1]) + " — परीक्षा गाइड — Vidhyajan Classes";
        }
      },
      {
        pattern: /^(.+): indicative eligibility, selection stages, pattern, syllabus and preparation strategy, with official source links\.$/,
        replace: function (text) {
          var m = text.match(/^(.+): indicative eligibility, selection stages, pattern, syllabus and preparation strategy, with official source links\.$/);
          return translateWithEngine(m[1]) + ": अनुमानित पात्रता, चयन चरण, प्रारूप, पाठ्यक्रम और तैयारी रणनीति, आधिकारिक स्रोत लिंक सहित।";
        }
      },

      // NCERT library and reader generated strings.
      { pattern: /^Choose a subject in Class (\d+)$/, replacement: "कक्षा $1 में एक विषय चुनें" },
      { pattern: /^Showing (\d+) of (\d+) files$/, replacement: "$2 में से $1 फ़ाइलें दिखाई जा रही हैं" },
      { pattern: /^Showing (\d+) of (\d+) subjects$/, replacement: "$2 में से $1 विषय दिखाए जा रहे हैं" },
      {
        pattern: /^(\d+) files in (.+)$/,
        replace: function (text) {
          var m = text.match(/^(\d+) files in (.+)$/);
          return translateWithEngine(m[2]) + " में " + m[1] + " फ़ाइलें";
        }
      },
      { pattern: /^Downloading (\d+)%$/, replacement: "डाउनलोड हो रहा है $1%" },
      { pattern: /^Downloading ([\d.]+) MB$/, replacement: "डाउनलोड हो रहा है $1 MB" },
      {
        pattern: /^Download started: Class (\d+) (.+) — (.+)$/,
        replace: function (text) {
          var m = text.match(/^Download started: Class (\d+) (.+) — (.+)$/);
          return "डाउनलोड शुरू हुआ: कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " — " + translateWithEngine(m[3]);
        }
      },
      {
        pattern: /^Back to Class (\d+) (.+?) chapters$/,
        replace: function (text) {
          var m = text.match(/^Back to Class (\d+) (.+?) chapters$/);
          return "कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " के अध्यायों पर वापस जाएँ";
        }
      },
      {
        pattern: /^(.+) PDF download started\.$/,
        replace: function (text) {
          var m = text.match(/^(.+) PDF download started\.$/);
          return translateWithEngine(m[1]) + " PDF डाउनलोड शुरू हुआ।";
        }
      },
      { pattern: /^Loading PDF… (\d+)%$/, replacement: "PDF लोड हो रहा है… $1%" },
      { pattern: /^Loading PDF… ([\d.]+) MB$/, replacement: "PDF लोड हो रहा है… $1 MB" },
      { pattern: /^Page (\d+) of (\d+)$/, replacement: "पृष्ठ $1 / $2" },
      { pattern: /^Page (\d+)$/, replacement: "पृष्ठ $1" },
      { pattern: /^Page (\d+) could not be drawn$/, replacement: "पृष्ठ $1 नहीं बनाया जा सका" },
      { pattern: /^Class (\d+) library$/, replacement: "कक्षा $1 लाइब्रेरी" },
      { pattern: /^Class (\d+) digital library:$/, replacement: "कक्षा $1 डिजिटल लाइब्रेरी:" },
      {
        pattern: /^(.+) medium$/,
        replace: function (text) {
          if (/ [·•+] /.test(text)) return null;
          var m = text.match(/^(.+) medium$/);
          return translateWithEngine(m[1]) + " माध्यम";
        }
      },
      {
        pattern: /^(.+) — Class (\d+) on NCERT$/,
        replace: function (text) {
          var m = text.match(/^(.+) — Class (\d+) on NCERT$/);
          return translateWithEngine(m[1]) + " — कक्षा " + m[2] + " NCERT पर";
        }
      },
      {
        pattern: /^(.+) — Class (\d+) chapters$/,
        replace: function (text) {
          var m = text.match(/^(.+) — Class (\d+) chapters$/);
          return translateWithEngine(m[1]) + " — कक्षा " + m[2] + " अध्याय";
        }
      },
      {
        pattern: /^(.+) chapters and PDFs$/,
        replace: function (text) {
          var m = text.match(/^(.+) chapters and PDFs$/);
          return translateWithEngine(m[1]) + " अध्याय और PDF";
        }
      },
      {
        pattern: /^Read Chapter (\d+) online$/,
        replacement: "अध्याय $1 ऑनलाइन पढ़ें"
      },
      {
        pattern: /^Read (.+) online$/,
        replace: function (text) {
          var m = text.match(/^Read (.+) online$/);
          var label = translateWithEngine(m[1]);
          return label && label !== m[1] ? label + " ऑनलाइन पढ़ें" : null;
        }
      },
      {
        pattern: /^Download Chapter (\d+) PDF$/,
        replacement: "अध्याय $1 PDF डाउनलोड करें"
      },
      {
        pattern: /^Download (.+) PDF$/,
        replace: function (text) {
          var m = text.match(/^Download (.+) PDF$/);
          var label = translateWithEngine(m[1]);
          return label && label !== m[1] ? label + " PDF डाउनलोड करें" : null;
        }
      },
      {
        pattern: /^PRELIMS?\.pdf$/i,
        replacement: "प्रारंभिक.pdf"
      },
      {
        pattern: /^CHAPTER-(\d+)\.pdf$/i,
        replacement: "अध्याय-$1.pdf"
      },
      {
        pattern: /^(?:[A-E]-)?[\s\S]+\.pdf$/i,
        replace: function (text) { return translateNcertFilename(text); }
      },
      {
        pattern: /^Download (.+\.pdf)$/,
        replacement: "$1 डाउनलोड करें"
      },
      {
        pattern: /^Class (\d+) (.+) chapters and PDFs: read each file online or download the original PDF\.$/,
        replace: function (text) {
          var m = text.match(/^Class (\d+) (.+) chapters and PDFs: read each file online or download the original PDF\.$/);
          return "कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " के अध्याय और PDFs: प्रत्येक फ़ाइल को ऑनलाइन पढ़ें या मूल PDF डाउनलोड करें।";
        }
      },
      {
        pattern: /^Class (\d+) (.+): open the current textbook on the official NCERT portal\.$/,
        replace: function (text) {
          var m = text.match(/^Class (\d+) (.+): open the current textbook on the official NCERT portal\.$/);
          return "कक्षा " + m[1] + " " + translateWithEngine(m[2]) + ": आधिकारिक NCERT पोर्टल पर वर्तमान पाठ्यपुस्तक खोलें।";
        }
      },
      {
        pattern: /^Class (\d+) (.+)$/,
        replace: function (text) {
          var m = text.match(/^Class (\d+) (.+)$/);
          if (/ [·•+] /.test(m[2])) return null;
          var subject = translateWithEngine(m[2]);
          return subject && subject !== m[2] ? "कक्षा " + m[1] + " " + subject : null;
        }
      },
      {
        pattern: /^(.+) \(Hindi\)$/,
        replace: function (text) {
          var m = text.match(/^(.+) \(Hindi\)$/);
          var name = translateWithEngine(m[1]);
          return name && name !== m[1] ? name + " (हिंदी)" : null;
        }
      },
      {
        pattern: /^(.+) on NCERT$/,
        replace: function (text) {
          var m = text.match(/^(.+) on NCERT$/);
          var name = translateWithEngine(m[1]);
          return name && name !== m[1] ? name + " NCERT पर" : null;
        }
      },
      {
        pattern: /^NCERT Class (\d+)$/,
        replacement: "NCERT कक्षा $1"
      },
      {
        pattern: /^NCERT Class (\d+) Digital Library$/,
        replacement: "NCERT कक्षा $1 डिजिटल पुस्तकालय"
      },
      {
        pattern: /^NCERT Class (\d+) Books$/,
        replacement: "NCERT कक्षा $1 पुस्तकें"
      },
      {
        pattern: /^NCERT Class (\d+) subjects and books$/,
        replacement: "NCERT कक्षा $1 के विषय और पुस्तकें"
      },
      {
        pattern: /^(\d+) subjects mapped$/,
        replacement: "$1 विषय मैप किए गए"
      },
      {
        pattern: /^(\d+) subjects? in Class (\d+)$/,
        replacement: "कक्षा $2 में $1 विषय"
      },
      {
        pattern: /^(\d+) subjects? · (\d+) PDFs?(?: · (\d+) NCERT links?)?$/,
        replace: function (text) {
          var m = text.match(/^(\d+) subjects? · (\d+) PDFs?(?: · (\d+) NCERT links?)?$/);
          return m[1] + " विषय · " + m[2] + " PDF" + (m[3] ? " · " + m[3] + " NCERT लिंक" : "");
        }
      },
      {
        pattern: /^NCERT Class (\d+) (.+?) — Chapters & PDFs — Vidhyajan Classes$/,
        replace: function (text) {
          var m = text.match(/^NCERT Class (\d+) (.+?) — Chapters & PDFs — Vidhyajan Classes$/);
          return "NCERT कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " — अध्याय और PDF — Vidhyajan Classes";
        }
      },
      {
        pattern: /^NCERT Class (\d+) (.+?) — Official NCERT link — Vidhyajan Classes$/,
        replace: function (text) {
          var m = text.match(/^NCERT Class (\d+) (.+?) — Official NCERT link — Vidhyajan Classes$/);
          return "NCERT कक्षा " + m[1] + " " + translateWithEngine(m[2]) + " — आधिकारिक NCERT लिंक — Vidhyajan Classes";
        }
      },
      {
        pattern: /^(.+) · Class (\d+) (.+)$/,
        replace: function (text) {
          var m = text.match(/^(.+) · Class (\d+) (.+)$/);
          return translateWithEngine(m[1]) + " · कक्षा " + m[2] + " " + translateWithEngine(m[3]);
        }
      },
      {
        pattern: /^(.+) — Vidhyajan Classes$/,
        replace: function (text) {
          var m = text.match(/^(.+) — Vidhyajan Classes$/);
          return translateWithEngine(m[1]) + " — Vidhyajan Classes";
        }
      },
      {
        pattern: /^NCERT Class (\d+) (.+)$/,
        replace: function (text) { var m = text.match(/^NCERT Class (\d+) (.+)$/); return "NCERT कक्षा " + m[1] + " " + translateWithEngine(m[2]); }
      }
    ]
  });
})();
