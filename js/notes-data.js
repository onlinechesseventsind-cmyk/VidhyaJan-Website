/* =========================================================
   Vidhyajan Classes — study notes dataset
   Original educational summaries. Syllabus-sensitive details
   should always be checked against the current official notice.
   ========================================================= */

(function () {
  "use strict";

  const notes = [
    {
      id: "general-studies",
      title: "General Studies",
      hindi: "सामान्य अध्ययन",
      icon: "book-open",
      description: "A practical framework for building an integrated GS foundation across BPSC and other state examinations.",
      chapters: [
        {
          id: "gs-foundation",
          title: "Building a General Studies Foundation",
          time: "9 min",
          level: "Foundation",
          summary: "General Studies rewards understanding and connection-making, not isolated fact collection. Start with the syllabus, choose a small source set, and revise through active recall.",
          points: [
            "Treat the official syllabus as the scope document for every subject.",
            "Use one primary source per topic and add one current-affairs layer.",
            "Convert passive reading into recall through questions and short notes.",
            "Connect static concepts with current events and maps.",
            "Plan revision before adding new material."
          ],
          sections: [
            {
              heading: "Start with the syllabus, not the newspaper",
              html: `<p>The syllabus is the boundary of the examination. For every subject, make a one-page checklist from the official syllabus and mark topics as <strong>not started</strong>, <strong>read once</strong>, <strong>revised</strong> or <strong>tested</strong>. This prevents random reading and makes gaps visible.</p>
              <p>A useful source pyramid is: NCERT or a standard textbook for concepts, the official syllabus for scope, a reliable newspaper or PIB for current links, and practice questions for retrieval. More sources do not automatically produce better preparation.</p>`
            },
            {
              heading: "Use active recall and connected notes",
              html: `<p>After reading a topic, close the book and write down its core idea, three supporting facts and one likely exam angle. Then attempt five questions. This short cycle is more effective than highlighting pages repeatedly.</p>
              <p>Link static topics to geography and current affairs. For example, a polity topic on federalism can be connected to inter-state water disputes, Finance Commission recommendations and disaster management. Revision becomes easier when facts sit inside a structure.</p>
              <div class="callout"><p><strong>Weekly rhythm:</strong> learn two new topics, revise two older topics, take one mixed test and review every incorrect answer. Adjust the number to your available study time.</p></div>`
            }
          ]
        }
      ]
    },
    {
      id: "history",
      title: "History",
      hindi: "इतिहास",
      icon: "landmark",
      description: "Ancient, medieval and modern India, the freedom struggle, art and culture, and exam-focused timelines.",
      chapters: [
        {
          id: "ancient-india",
          title: "Ancient India: Indus Valley and Vedic Foundations",
          titleHi: "प्राचीन भारत: सिंधु घाटी और वैदिक आधार",
          time: "12 min",
          level: "Foundation",
          summary: "The Indus Valley Civilisation was an urban, trade-oriented culture. The Vedic period saw the growth of pastoral and agricultural settlements, early political organisation and a rich textual tradition.",
          summaryHi: "सिंधु घाटी सभ्यता एक नगरीय और व्यापार-प्रधान संस्कृति थी। वैदिक काल में पशुपालन और कृषि आधारित बस्तियों, प्रारंभिक राजनीतिक संगठन तथा समृद्ध साहित्यिक परंपरा का विकास हुआ।",
          points: [
            "Harappa, Mohenjo-daro, Dholavira, Lothal and Rakhigarhi are important Harappan sites.",
            "Town planning, drainage, standardized bricks and seals are defining features.",
            "The Rigveda is the oldest of the four Vedas.",
            "Later Vedic society saw the growth of varna divisions and larger territorial states.",
            "Use maps and chronological sequences to remember the transition."
          ],
          pointsHi: [
            "हड़प्पा, मोहनजोदड़ो, धोलावीरा, लोथल और राखीगढ़ी महत्वपूर्ण हड़प्पा स्थल हैं।",
            "नगर-योजना, जल-निकासी, मानकीकृत ईंटें और मुहरें इस सभ्यता की विशेषताएँ हैं।",
            "ऋग्वेद चार वेदों में सबसे प्राचीन है।",
            "उत्तर वैदिक काल में वर्ण-व्यवस्था और बड़े क्षेत्रीय राज्यों का विकास हुआ।",
            "संक्रमण को समझने के लिए मानचित्र और कालक्रम का प्रयोग करें।"
          ],
          source: { label: "NCERT textbooks", url: "https://ncert.nic.in/textbook.php" },
          hi: {
            title: "प्राचीन भारत: सिंधु घाटी और वैदिक आधार",
            summary: "सिंधु घाटी सभ्यता एक नगरीय, व्यापार-प्रधान संस्कृति थी। वैदिक काल में पशुपालन और कृषि आधारित बस्तियों, प्रारंभिक राजनीतिक संगठन तथा समृद्ध साहित्यिक परंपरा का विकास हुआ।",
            points: [
              "हड़प्पा, मोहनजोदड़ो, धोलावीरा, लोथल और राखीगढ़ी प्रमुख हड़प्पा स्थल हैं।",
              "नगर-योजना, जल-निकासी, मानकीकृत ईंटें और मुहरें इस सभ्यता की पहचान हैं।",
              "ऋग्वेद चारों वेदों में सबसे प्राचीन है।",
              "उत्तर वैदिक काल में वर्ण-व्यवस्था और बड़े राज्यों का विकास हुआ।"
            ],
            sections: [
              {
                heading: "सिंधु घाटी सभ्यता की मुख्य विशेषताएँ",
                html: `<p>सिंधु घाटी सभ्यता लगभग 2600 ईसा पूर्व से 1900 ईसा पूर्व तक अपने परिपक्व नगरीय चरण में थी। हड़प्पा, मोहनजोदड़ो, धोलावीरा, लोथल और राखीगढ़ी जैसे स्थलों से नगर-योजना, नालियों, अनाज भंडारों, सार्वजनिक स्नानागारों और मुहरों के प्रमाण मिलते हैं।</p>
              <p>व्यापार और शिल्प इस अर्थव्यवस्था के महत्वपूर्ण अंग थे। लोथल को बंदरगाह से जोड़ा जाता है और धोलावीरा में जल-प्रबंधन की उल्लेखनीय व्यवस्था मिलती है। हड़प्पा लिपि अभी तक पढ़ी नहीं जा सकी है, इसलिए इतिहासकार मुख्य रूप से पुरातात्विक साक्ष्यों पर निर्भर हैं।</p>
              <div class="callout"><p><strong>परीक्षा दृष्टि:</strong> स्थल और राज्य का मिलान, नगर-योजना की विशेषताएँ तथा सभ्यता के पतन के कारणों पर बहुविकल्पीय प्रश्न बनते हैं।</p></div>`
              },
              {
                heading: "वैदिक काल और प्रारंभिक राज्य",
                html: `<p>ऋग्वेद में सप्त सिंधु क्षेत्र का उल्लेख है। प्रारंभिक वैदिक समाज में पशुपालन प्रमुख था और सभा तथा समिति जैसी संस्थाओं का उल्लेख मिलता है। उत्तर वैदिक काल में लोहे के उपयोग, कृषि के विस्तार और जनपदों के उदय से राजनीतिक संगठन अधिक जटिल हुआ।</p>
              <p>वैदिक ग्रंथ, ब्राह्मण, आरण्यक और उपनिषद भारतीय दर्शन और सामाजिक इतिहास के महत्वपूर्ण स्रोत हैं। इन्हें पुरातात्विक साक्ष्यों के साथ पढ़ना अधिक संतुलित समझ देता है।</p>`
              }
            ]
          },
          sections: [
            {
              heading: "Harappan urbanism",
              html: `<p>The mature Harappan phase is dated roughly to 2600–1900 BCE. Its cities show planned streets, citadel and lower-town areas, drainage systems, standardised bricks and public structures. Harappa, Mohenjo-daro, Dholavira, Lothal and Rakhigarhi are frequently asked locations.</p>
              <p>The economy combined agriculture, animal husbandry, craft production and long-distance trade. Seals, beads, weights and raw materials indicate exchange networks reaching Mesopotamia and regions within the subcontinent. The script remains undeciphered, so interpretations rely heavily on archaeology.</p>
              <div class="callout"><p><strong>Exam angle:</strong> match sites to features; distinguish Harappan urban planning from later settlement patterns; and evaluate decline theories such as climate change, river shifts and trade disruption without treating any single cause as conclusive.</p></div>`
            },
            {
              heading: "Vedic society and early states",
              html: `<p>The Rigveda is the earliest Vedic text and refers to the Sapta Sindhu region. Early Vedic society was largely pastoral, with clans and assemblies such as the sabha and samiti. In the later Vedic period, iron use, agricultural expansion and the growth of janapadas produced larger territorial entities.</p>
              <p>The Vedic corpus—Samhitas, Brahmanas, Aranyakas and Upanishads—is a major source for religion, philosophy and social history. It should be read alongside archaeology rather than as a complete record of every social group.</p>
              <table><caption>Quick comparison</caption><thead><tr><th>Theme</th><th>Early Vedic</th><th>Later Vedic</th></tr></thead><tbody><tr><td>Economy</td><td>Pastoral emphasis</td><td>Agriculture expands</td></tr><tr><td>Polity</td><td>Clan assemblies prominent</td><td>Territorial states grow</td></tr><tr><td>Society</td><td>More fluid divisions</td><td>Varna hierarchy hardens</td></tr></tbody></table>`
            }
          ]
        },
        {
          id: "mauryan-gupta",
          title: "Mauryan and Gupta Empires",
          time: "11 min",
          level: "Foundation",
          summary: "The Mauryan Empire created an extensive administrative system while the Gupta period is associated with important developments in science, literature, art and temple architecture.",
          points: [
            "Chandragupta Maurya founded the Mauryan Empire; Kautilya's Arthashastra is a key source.",
            "Ashoka's dhamma policy followed the Kalinga war and was communicated through edicts.",
            "The Gupta period saw achievements in mathematics, astronomy, literature and art.",
            "Nalanda became a major centre of learning in the early medieval period.",
            "Avoid treating the Gupta age as uniformly golden; regional diversity continued."
          ],
          source: { label: "NCERT textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "Mauryan administration and Ashoka",
              html: `<p>Chandragupta Maurya established a large empire with its capital at Pataliputra. The Arthashastra, Ashokan edicts, Megasthenes' account and later texts provide evidence about administration, taxation and provincial control. Ashoka's edicts are the most reliable inscriptional source for his reign and policies.</p>
              <p>The Kalinga war led Ashoka to adopt dhamma, a policy emphasising ethical conduct, tolerance and welfare. Dhamma was not simply a religion and should not be equated mechanically with Buddhism, although Buddhist ideas influenced it.</p>`
            },
            {
              heading: "Gupta achievements and limits",
              html: `<p>The Gupta period is known for works in mathematics, astronomy, literature and temple architecture. Aryabhata, Kalidasa and Varahamihira are associated with this era. Temple building became more elaborate, and the concept of a centralised North Indian state influenced later political imagination.</p>
              <p>The label “Golden Age” is debated because it can obscure regional variation, social hierarchy and the experiences of ordinary people. For exams, remember achievements and also the limits of the label.</p>`
            }
          ]
        },
        {
          id: "medieval-india",
          title: "Medieval India: Sultanates, Mughals and Regional Powers",
          time: "12 min",
          level: "Foundation",
          summary: "Medieval India was shaped by the Delhi Sultanate, Vijayanagara, the Mughal Empire, regional kingdoms and the spread of Bhakti and Sufi traditions.",
          points: [
            "The Delhi Sultanate comprised five major dynasties from 1206 to 1526.",
            "Alauddin Khalji and Muhammad bin Tughlaq are associated with major administrative experiments.",
            "Vijayanagara and Bahmani were important southern powers.",
            "Akbar's administration included mansabdari and a policy of sulh-i kul.",
            "Bhakti and Sufi movements encouraged devotional practices and cultural exchange."
          ],
          source: { label: "NCERT textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "Delhi Sultanate and regional states",
              html: `<p>The Delhi Sultanate is conventionally divided into the Slave, Khalji, Tughlaq, Sayyid and Lodi dynasties. Its rulers faced challenges of legitimacy, Mongol pressure, provincial rebellion and revenue management. Market regulations under Alauddin Khalji and Muhammad bin Tughlaq's experiments are often asked topics.</p>
              <p>In the south, Vijayanagara and the Bahmani Sultanate emerged as major powers. Their rivalry shaped Deccan politics, while trade, temple patronage and fort architecture connected the region to wider Indian Ocean networks.</p>`
            },
            {
              heading: "Mughals, culture and devotion",
              html: `<p>The Mughal Empire expanded through military campaigns and administrative integration. Akbar's mansabdari system, revenue reforms associated with Todar Mal and policy of sulh-i kul promoted a complex imperial structure. Shah Jahan's architecture and Aurangzeb's Deccan policy are important themes.</p>
              <p>Bhakti and Sufi traditions produced literature and music that crossed political boundaries. Kabir, Mirabai and Guru Nanak are associated with devotional approaches, while Sufi khanqahs supported new forms of spiritual authority.</p>
              <table><caption>Key political sequence</caption><thead><tr><th>Period</th><th>Major power</th></tr></thead><tbody><tr><td>1206–1526</td><td>Delhi Sultanate</td></tr><tr><td>1336–1646</td><td>Vijayanagara Empire</td></tr><tr><td>1526–1857</td><td>Mughal Empire</td></tr></tbody></table>`
            }
          ]
        },
        {
          id: "freedom-struggle",
          title: "The Indian Freedom Struggle",
          time: "13 min",
          level: "Core",
          summary: "The freedom struggle combined mass movements, constitutional politics, peasant and labour struggles, and revolutionary resistance. Dates matter, but causes and consequences matter more.",
          points: [
            "The Revolt of 1857 was a major anti-colonial uprising with diverse local grievances.",
            "The Indian National Congress was founded in 1885.",
            "Gandhian mass movements included Non-Cooperation, Civil Disobedience and Quit India.",
            "The Cabinet Mission, Mountbatten Plan and Indian Independence Act shaped partition and transfer of power.",
            "Women, workers, peasants and tribal communities participated actively in the national movement."
          ],
          source: { label: "National Archives of India", url: "https://www.nationalarchives.nic.in/" },
          sections: [
            {
              heading: "From 1857 to the mass phase",
              html: `<p>The Revolt of 1857 began with military grievances and linked to wider dissatisfaction among princes, peasants and townspeople. It led to the end of Company rule and direct Crown administration, along with a reorganisation of the army and a more cautious approach to social reform.</p>
              <p>The Indian National Congress, founded in 1885, began with moderate constitutional demands. The Swadeshi movement after the partition of Bengal in 1905 brought mass mobilisation, boycott and indigenous enterprise into nationalist politics. Revolutionary groups also emerged, willing to use armed action.</p>`
            },
            {
              heading: "Gandhian politics and independence",
              html: `<p>Gandhi's techniques of satyagraha, non-violence and mass civil disobedience transformed the Congress. The Non-Cooperation Movement, Civil Disobedience Movement and Quit India Movement mobilised large sections of society, though each had different demands and outcomes.</p>
              <p>The Second World War, the Cripps Mission, the Cabinet Mission and post-war political negotiations shaped the final transfer of power. Independence in 1947 was accompanied by partition, a human tragedy that must be studied alongside the achievement of sovereignty.</p>
              <div class="callout"><p><strong>Timeline tip:</strong> Remember events in clusters: constitutional politics, mass movements, revolutionary activity, peasant and labour movements, and the final negotiations.</p></div>`
            }
          ]
        },
        {
          id: "art-culture",
          title: "Indian Art and Culture: A Concise Revision",
          time: "10 min",
          level: "Foundation",
          summary: "Art and culture connects architecture, sculpture, painting, music, dance, theatre, festivals and craft traditions. Focus on distinct styles and their historical contexts.",
          points: [
            "Harappan seals and bronze figurines provide early evidence of artistic production.",
            "Stupa, rock-cut, temple and Indo-Islamic architecture represent different traditions.",
            "Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri and Mohiniyattam are classical dance forms.",
            "Hindustani and Carnatic traditions are major classical music systems.",
            "UNESCO listings are useful but do not replace understanding of the art form itself."
          ],
          source: { label: "Ministry of Culture", url: "https://www.indiaculture.gov.in/" },
          sections: [
            {
              heading: "Architecture and visual arts",
              html: `<p>Indian architecture includes stupas, chaityas, viharas, rock-cut caves, structural temples and Indo-Islamic buildings. The Great Stupa at Sanchi, the caves of Ajanta and Ellora, and temples at Khajuraho illustrate different purposes and patronage systems.</p>
              <p>Painting traditions range from ancient murals to Mughal miniatures, Rajput schools and regional folk forms such as Madhubani. When studying a form, note its region, materials, themes and patron communities.</p>`
            },
            {
              heading: "Performance traditions",
              html: `<p>Classical dance forms combine narrative, rhythm, gesture and expression. Their present-day forms have histories of revival and institutionalisation, so avoid treating them as unchanging ancient traditions.</p>
              <p>Music, theatre and festivals often carry local knowledge and social meanings. For exams, map forms to states and communities, and remember representative artists or texts where relevant.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "polity",
      title: "Indian Polity",
      hindi: "भारतीय राजव्यवस्था",
      icon: "scale",
      description: "Constitutional foundations, rights, Parliament, judiciary, federalism and governance explained simply.",
      chapters: [
        {
          id: "constitution-foundations",
          title: "The Constitution of India: Foundations",
          titleHi: "भारत का संविधान: आधार",
          time: "12 min",
          level: "Core",
          summary: "The Constitution establishes a democratic republic with a parliamentary system, federal structure and a commitment to justice, liberty, equality and fraternity. The Constituent Assembly adopted it on 26 November 1949 and it came into force on 26 January 1950.",
          summaryHi: "संविधान एक लोकतांत्रिक गणराज्य की स्थापना करता है जिसमें संसदीय व्यवस्था, संघीय ढाँचा तथा न्याय, स्वतंत्रता, समता और बंधुत्व के प्रति प्रतिबद्धता है। संविधान सभा ने इसे 26 नवंबर 1949 को अपनाया और यह 26 जनवरी 1950 से लागू हुआ।",
          points: [
            "The Constituent Assembly first met on 9 December 1946.",
            "Dr B. R. Ambedkar chaired the Drafting Committee.",
            "The Preamble declares India a sovereign, socialist, secular, democratic republic.",
            "The basic structure doctrine emerged in the Kesavananda Bharati case (1973).",
            "The Constitution combines rigidity and flexibility through different amendment procedures."
          ],
          pointsHi: [
            "संविधान सभा की पहली बैठक 9 दिसंबर 1946 को हुई।",
            "डॉ. बी. आर. आंबेडकर प्रारूप समिति के अध्यक्ष थे।",
            "प्रस्तावना भारत को संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य घोषित करती है।",
            "आधारभूत संरचना सिद्धांत केशवानंद भारती मामले (1973) में सामने आया।",
            "संविधान में कठोर और लचीली संशोधन प्रक्रियाओं का मिश्रण है।"
          ],
          source: { label: "Legislative Department — Constitution of India", url: "https://legislative.gov.in/constitution-of-india/" },
          hi: {
            title: "भारत का संविधान: आधार",
            summary: "संविधान एक लोकतांत्रिक गणराज्य की स्थापना करता है जिसमें संसदीय व्यवस्था, संघीय ढाँचा तथा न्याय, स्वतंत्रता, समता और बंधुत्व के प्रति प्रतिबद्धता है। संविधान सभा ने इसे 26 नवंबर 1949 को अपनाया और यह 26 जनवरी 1950 से लागू हुआ।",
            points: [
              "संविधान सभा की पहली बैठक 9 दिसंबर 1946 को हुई।",
              "डॉ. बी. आर. आंबेडकर प्रारूप समिति के अध्यक्ष थे।",
              "प्रस्तावना में भारत को संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य कहा गया है।",
              "आधारभूत संरचना सिद्धांत केशवानंद भारती मामले (1973) से जुड़ा है।"
            ],
            sections: [
              {
                heading: "संविधान सभा और संविधान का निर्माण",
                html: `<p>संविधान सभा की पहली बैठक 9 दिसंबर 1946 को हुई। सभा ने उद्देश्य प्रस्ताव पारित किया और विभिन्न समितियों के माध्यम से संविधान का प्रारूप तैयार किया। डॉ. बी. आर. आंबेडकर की अध्यक्षता वाली प्रारूप समिति ने मसौदे को अंतिम रूप देने में महत्वपूर्ण भूमिका निभाई।</p>
              <p>संविधान 26 नवंबर 1949 को अपनाया गया और 26 जनवरी 1950 को लागू हुआ। यह तिथि इसलिए चुनी गई क्योंकि 1930 में इसी दिन पूर्ण स्वराज का प्रस्ताव पारित किया गया था।</p>`
              },
              {
                heading: "प्रस्तावना और मूल भावना",
                html: `<p>प्रस्तावना संविधान की भावना और उद्देश्यों को व्यक्त करती है। यह भारत को संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य घोषित करती है और नागरिकों को न्याय, स्वतंत्रता, समता तथा बंधुत्व प्रदान करने का संकल्प दोहराती है।</p>
              <p>प्रस्तावना संविधान का हिस्सा है, लेकिन यह स्वतंत्र रूप से शक्तियाँ नहीं देती। केशवानंद भारती मामले में सर्वोच्च न्यायालय ने आधारभूत संरचना सिद्धांत को स्पष्ट किया।</p>
              <div class="callout"><p><strong>याद रखें:</strong> प्रस्तावना में 42वें संविधान संशोधन द्वारा ‘समाजवादी’, ‘धर्मनिरपेक्ष’ और ‘अखंडता’ शब्द जोड़े गए।</p></div>`
              }
            ]
          },
          sections: [
            {
              heading: "How the Constitution was made",
              html: `<p>The Constituent Assembly first met on 9 December 1946. It adopted the Objectives Resolution, worked through committees and debated the draft prepared by the Drafting Committee chaired by Dr B. R. Ambedkar. The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950.</p>
              <p>The document drew on multiple traditions: parliamentary government from Britain, fundamental rights and judicial review from the United States, directive principles from Ireland, emergency provisions from the Weimar Constitution and federal ideas from several systems. These influences were adapted to Indian conditions rather than copied mechanically.</p>`
            },
            {
              heading: "Preamble, features and basic structure",
              html: `<p>The Preamble describes India as a sovereign, socialist, secular, democratic republic committed to justice, liberty, equality and fraternity. The words “socialist”, “secular” and “integrity” were added by the 42nd Amendment in 1976.</p>
              <p>Key features include parliamentary democracy, federalism with a strong centre, independent judiciary, fundamental rights, directive principles, single citizenship and an independent constitutional authority in the Election Commission. The basic structure doctrine, developed in the Kesavananda Bharati case, holds that Parliament cannot destroy essential features of the Constitution.</p>
              <table><caption>Amendment pathways</caption><thead><tr><th>Type</th><th>Requirement</th></tr></thead><tbody><tr><td>Simple majority</td><td>Ordinary legislative process</td></tr><tr><td>Special majority</td><td>Two-thirds of members present and voting in each House, plus majority of total membership</td></tr><tr><td>Special majority plus states</td><td>Also ratified by at least half the state legislatures</td></tr></tbody></table>`
            }
          ]
        },
        {
          id: "fundamental-rights",
          title: "Fundamental Rights and Duties",
          time: "11 min",
          level: "Core",
          summary: "Part III of the Constitution guarantees six categories of fundamental rights. They are enforceable in courts, subject to reasonable restrictions, while fundamental duties are non-justiciable moral obligations.",
          points: [
            "Articles 12 to 35 deal with fundamental rights.",
            "The right to equality, freedom, against exploitation, freedom of religion, cultural and educational rights, and constitutional remedies are covered.",
            "The right to property was removed as a fundamental right by the 44th Amendment.",
            "Writs include habeas corpus, mandamus, prohibition, certiorari and quo warranto.",
            "Fundamental duties were added by the 42nd Amendment on the recommendation of the Swaran Singh Committee."
          ],
          source: { label: "Legislative Department — Constitution of India", url: "https://legislative.gov.in/constitution-of-india/" },
          sections: [
            {
              heading: "The six rights at a glance",
              html: `<p>Part III protects equality before law (Article 14), prohibits discrimination (Article 15) and provides equality of opportunity in public employment (Article 16). Articles 19–22 protect freedoms, life and personal liberty, and safeguards in arrest. Articles 23–24 prohibit human trafficking, forced labour and child labour in hazardous work.</p>
              <p>Articles 25–28 protect freedom of religion; Articles 29–30 protect cultural and educational rights of minorities; and Article 32 provides the right to constitutional remedies. Dr Ambedkar described Article 32 as the “heart and soul” of the Constitution.</p>`
            },
            {
              heading: "Reasonable restrictions and remedies",
              html: `<p>Most fundamental rights are not absolute. The Constitution allows reasonable restrictions in the interests of public order, decency, morality, national security and other specified grounds. Courts decide whether a restriction is reasonable and proportionate.</p>
              <p>Under Article 32, the Supreme Court can issue writs for enforcement of fundamental rights. High Courts have similar power under Article 226, which is wider in scope. Fundamental duties under Article 51A remind citizens of responsibilities but are not directly enforceable by courts.</p>
              <div class="callout"><p><strong>Exam trap:</strong> The right to property is now a legal right under Article 300A, not a fundamental right.</p></div>`
            }
          ]
        },
        {
          id: "parliament",
          title: "Parliament and the Legislative Process",
          time: "11 min",
          level: "Core",
          summary: "Parliament consists of the President, Lok Sabha and Rajya Sabha. It legislates, controls finance, debates national policy and holds the executive accountable.",
          points: [
            "Lok Sabha members are directly elected; Rajya Sabha members are elected by state and UT legislatures.",
            "A money bill can be introduced only in the Lok Sabha and requires the President's recommendation.",
            "Parliamentary committees improve scrutiny and detailed examination of policy.",
            "The anti-defection law is contained in the Tenth Schedule.",
            "The President's assent is required before a bill becomes law."
          ],
          source: { label: "Parliament of India", url: "https://sansad.in/" },
          sections: [
            {
              heading: "Composition and functions",
              html: `<p>Parliament consists of the President, the Council of States (Rajya Sabha) and the House of the People (Lok Sabha). Its functions include legislation, representation, financial control, deliberation and accountability of the executive. Question Hour, Zero Hour, motions and debates are important accountability tools.</p>
              <p>The Rajya Sabha represents states and union territories and has special powers over state matters. The Lok Sabha has a decisive role in money bills and confidence in the government.</p>`
            },
            {
              heading: "Bills and committees",
              html: `<p>An ordinary bill can be introduced in either House and must pass both Houses before receiving presidential assent. A money bill is introduced only in the Lok Sabha. A constitutional amendment follows the procedure in Article 368, which may require ratification by states.</p>
              <p>Departmentally related standing committees examine demands for grants, bills and policy. The anti-defection law disqualifies legislators who voluntarily give up party membership or vote against the party whip in specified circumstances, subject to exceptions such as a merger.</p>`
            }
          ]
        },
        {
          id: "judiciary",
          title: "The Indian Judiciary",
          time: "10 min",
          level: "Core",
          summary: "An independent judiciary protects the rule of law and constitutional values. The Supreme Court is the guardian of fundamental rights and the final interpreter of the Constitution.",
          points: [
            "The Supreme Court consists of the Chief Justice of India and other judges.",
            "Judges are appointed by the President under the constitutional framework.",
            "Judicial review allows courts to examine the constitutionality of laws and executive action.",
            "Public interest litigation has expanded access to justice.",
            "The Supreme Court's jurisdiction includes original, appellate, advisory and writ matters."
          ],
          source: { label: "Supreme Court of India", url: "https://www.sci.gov.in/" },
          sections: [
            {
              heading: "Structure and independence",
              html: `<p>The judiciary consists of the Supreme Court, High Courts and subordinate courts. The Constitution provides security of tenure, fixed salaries, difficult removal procedures and restrictions on post-retirement practice to protect independence. The Supreme Court is the court of record and can punish for contempt.</p>
              <p>Judicial review is the power to test legislative and executive action against the Constitution. The basic structure doctrine limits the amending power of Parliament. Collegium-based appointments remain a contested area of constitutional practice.</p>`
            },
            {
              heading: "Access and accountability",
              html: `<p>Public interest litigation allows individuals and organisations to approach courts on behalf of affected communities, especially where access is otherwise difficult. It has produced important environmental, welfare and human-rights decisions, while also raising concerns about frivolous petitions and judicial overreach.</p>
              <p>Judicial accountability is maintained through reasoned judgments, public hearings, appointments processes, parliamentary removal procedures and internal institutional norms. Balance between independence and accountability is a recurring constitutional theme.</p>`
            }
          ]
        },
        {
          id: "federalism-governance",
          title: "Federalism, Local Government and Governance",
          time: "10 min",
          level: "Core",
          summary: "Indian federalism distributes powers between the Union and states while retaining a strong central authority. Local governments add a third tier, and good governance depends on transparency, accountability and participation.",
          points: [
            "The Seventh Schedule divides subjects into the Union, State and Concurrent Lists.",
            "The Finance Commission recommends devolution of taxes between the Union and states.",
            "The 73rd and 74th Amendments gave constitutional status to panchayats and municipalities.",
            "Inter-state councils and zonal councils support cooperative federalism.",
            "Transparency tools include RTI, social audit and e-governance."
          ],
          source: { label: "Ministry of Panchayati Raj", url: "https://panchayat.gov.in/" },
          sections: [
            {
              heading: "Distribution of powers",
              html: `<p>The Union List includes defence, foreign affairs, currency and railways. The State List includes police, public health and agriculture, while the Concurrent List includes education, forests and criminal law. Residuary powers rest with the Union. The Constitution is federal in structure but has strong centralising features.</p>
              <p>The Finance Commission recommends vertical and horizontal devolution of taxes. The Goods and Services Council supports cooperative fiscal arrangements, although its decisions and composition are debated. Article 356 allows central intervention in state administration in specified circumstances.</p>`
            },
            {
              heading: "Local government and accountability",
              html: `<p>The 73rd and 74th Amendments created panchayats and municipalities with constitutional status, regular elections and reservations. Gram sabhas and ward committees are intended to deepen participation. Their effectiveness varies with resources, capacity and political support.</p>
              <p>Good governance combines transparency, responsiveness, rule of law and efficiency. The RTI Act, citizen charters, e-governance, social audits and grievance redressal are practical tools. Ethical conduct by public officials is essential for institutions to work.</p>`
            }
          ]
        },
        {
          id: "social-justice",
          title: "Social Justice and Inclusive Policy",
          time: "9 min",
          level: "Core",
          summary: "Social justice aims to remove inequality and ensure dignity, opportunity and access for historically disadvantaged groups. Constitutional principles, directive principles and welfare policies work together.",
          points: [
            "Article 46 directs the state to promote educational and economic interests of Scheduled Castes, Scheduled Tribes and weaker sections.",
            "Directive Principles of State Policy are not directly enforceable but guide governance.",
            "Reservation and affirmative action operate within constitutional safeguards.",
            "The approach to vulnerable groups must be context-specific and evidence-based.",
            "Social justice also includes gender equality, disability inclusion and access to basic services."
          ],
          source: { label: "Ministry of Social Justice and Empowerment", url: "https://socialjustice.gov.in/" },
          sections: [
            {
              heading: "Constitutional foundation",
              html: `<p>The Preamble, fundamental rights and directive principles together create a constitutional commitment to social transformation. Equality before law and prohibition of discrimination are paired with special provisions such as Article 15(4) and Article 16(4) to address historical disadvantage.</p>
              <p>Directive principles direct the state towards welfare, livelihood, health, education and protection of vulnerable groups. Courts have used them to interpret fundamental rights, especially the right to life with dignity.</p>`
            },
            {
              heading: "Policy design and inclusion",
              html: `<p>Effective social policy identifies barriers, sets measurable goals and ensures access without stigma. Education, health, nutrition, housing and social security are interlinked. A scheme may fail if delivery systems are weak, data are poor or exclusion errors occur.</p>
              <p>Representation and participation give affected communities a voice in design and monitoring. Policies should be reviewed for intersectional disadvantage, including gender, disability and regional inequality. Social justice is both a constitutional value and a practical governance test.</p>`
            }
          ]
        },
        {
          id: "international-relations",
          title: "India and International Relations",
          time: "10 min",
          level: "Core",
          summary: "India's foreign policy combines national interest, strategic autonomy, development cooperation and support for a rules-based international order. Neighbourhood relations and major-power ties are central.",
          points: [
            "Panchsheel and non-alignment shaped early post-independence foreign policy.",
            "India is a member of the United Nations, G20, BRICS, SCO and other groupings.",
            "Neighbourhood policy involves trade, connectivity, security and people-to-people links.",
            "India's strategic autonomy involves issue-based partnerships rather than automatic alignment.",
            "Diaspora, energy security and climate diplomacy are important dimensions."
          ],
          source: { label: "Ministry of External Affairs", url: "https://www.mea.gov.in/" },
          sections: [
            {
              heading: "Principles and institutions",
              html: `<p>India's foreign policy has evolved from non-alignment to a more flexible pursuit of strategic autonomy. Core interests include territorial integrity, security, economic development, energy access and the welfare of the diaspora. India participates in multilateral institutions and ad-hoc coalitions depending on the issue.</p>
              <p>Relations with neighbours require attention to sovereignty, connectivity, water sharing and cross-border movement. Major-power relationships with the United States, Russia, China and the European Union involve different areas of cooperation and friction.</p>`
            },
            {
              heading: "Global challenges",
              html: `<p>India engages with climate change, terrorism, maritime security, health security and reform of global institutions. The G20 presidency in 2022–23 highlighted issues such as digital public infrastructure, food security and multilateral development bank reform.</p>
              <p>International relations questions often test the ability to distinguish stated principles from actual policy choices. Use examples carefully and avoid presenting a single relationship as permanently fixed.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "geography",
      title: "Geography",
      hindi: "भूगोल",
      icon: "map",
      description: "Physical geography, climate, world regions, resources and map-based understanding for GS and state exams.",
      chapters: [
        {
          id: "physical-india",
          title: "Physical Features of India",
          time: "11 min",
          level: "Foundation",
          summary: "India has six major physiographic divisions: the Himalayas, northern plains, peninsular plateau, Indian desert, coastal plains and islands. Relief influences climate, agriculture and settlement.",
          points: [
            "The Himalayas include the greater, lesser and outer ranges.",
            "The northern plains are formed by alluvial deposits of the Indus, Ganga and Brahmaputra systems.",
            "The peninsular plateau is a stable block of old rocks rich in minerals.",
            "The western and eastern coastal plains differ in width and river systems.",
            "The Andaman and Nicobar Islands and Lakshadweep have distinct ecological contexts."
          ],
          source: { label: "Survey of India", url: "https://surveyofindia.gov.in/" },
          sections: [
            {
              heading: "Mountains, plains and plateau",
              html: `<p>The Himalayas form a young fold mountain system and act as a climatic barrier. The northern plains are fertile and densely populated, shaped by alluvial deposition. The peninsular plateau includes the Deccan Trap, Chota Nagpur and Malwa regions and is geologically older and more stable.</p>
              <p>The Thar Desert lies in the northwest, while the coastal plains support ports, agriculture and settlements. Island groups have strategic and ecological significance. Relate relief to rainfall, drainage and cropping patterns.</p>`
            },
            {
              heading: "Rivers, soils and regions",
              html: `<p>The Himalayan rivers are perennial and snow-fed; peninsular rivers are mostly rain-fed and seasonal. The Ganga, Brahmaputra and Indus systems dominate northern drainage, while the Godavari, Krishna, Kaveri and Mahanadi drain the peninsula.</p>
              <p>Soils differ by parent material and climate: alluvial, black, red, laterite, arid and mountain soils. Soil erosion, salinity and depletion are major challenges. Map practice is essential for drainage, passes, plateaus and coastal features.</p>`
            }
          ]
        },
        {
          id: "monsoon-climate",
          title: "The Indian Monsoon and Climate",
          time: "10 min",
          level: "Foundation",
          summary: "The monsoon is a seasonal reversal of winds driven by differential heating, pressure gradients and the movement of the ITCZ, with important influences from the Himalayas, oceans and El Niño–Southern Oscillation.",
          points: [
            "The southwest monsoon brings most annual rainfall between June and September.",
            "The northeast monsoon supplies winter rain to parts of south India.",
            "El Niño is associated with weaker monsoon rainfall in many years, but the relationship is not deterministic.",
            "The Intertropical Convergence Zone shifts northward during summer.",
            "Climate change is increasing rainfall variability and extreme events."
          ],
          source: { label: "India Meteorological Department", url: "https://mausam.imd.gov.in/" },
          sections: [
            {
              heading: "Mechanism and seasonality",
              html: `<p>During summer, land heats faster than the ocean, creating low pressure over the subcontinent. Moist air from the Indian Ocean moves landward, influenced by the ITCZ, the Tibetan Plateau and the Himalayas. The sudden onset of monsoon is called the burst, followed by active and break periods.</p>
              <p>The southwest monsoon delivers about three-fourths of annual rainfall. The retreating monsoon and northeast monsoon affect southern India during October–December. Western disturbances bring winter precipitation to northern India.</p>`
            },
            {
              heading: "Variability and impacts",
              html: `<p>Monsoon variability affects agriculture, water supply, power generation and food prices. El Niño and the Indian Ocean Dipole are important drivers, but forecasts are probabilistic. Regional differences matter: a normal national average can hide drought or flood conditions locally.</p>
              <p>Climate change is altering rainfall intensity, heatwaves and cyclone patterns. Adaptation requires water storage, drought-resistant crops, flood planning and early-warning systems. For exams, connect physical geography with economy and disaster management.</p>`
            }
          ]
        },
        {
          id: "world-geography",
          title: "World Geography Essentials",
          time: "9 min",
          level: "Foundation",
          summary: "World geography examines location, climate, landforms, oceans, resources and regional interdependence. Map literacy is more useful than isolated lists.",
          points: [
            "Latitude, longitude, rotation and revolution explain seasons and time zones.",
            "Major climate types include tropical, arid, temperate, polar and Mediterranean.",
            "Ocean currents redistribute heat and influence coastal climates.",
            "Major mountain systems and river basins shape settlement and trade.",
            "Geopolitical chokepoints and maritime routes have strategic significance."
          ],
          source: { label: "National Geographic Education", url: "https://education.nationalgeographic.org/" },
          sections: [
            {
              heading: "Climate and biomes",
              html: `<p>Climate is shaped by latitude, altitude, distance from the sea, winds, ocean currents and relief. Tropical rainforests, savannas, deserts, temperate forests, grasslands and tundra support different ecosystems. Human activity and climate change are modifying these zones.</p>
              <p>The Coriolis effect deflects winds and currents, shaping circulation patterns. Monsoon systems occur in several regions, not only India. Compare regions to understand why similar latitudes can have different climates.</p>`
            },
            {
              heading: "Oceans and strategic geography",
              html: `<p>Oceans regulate temperature and carbon, support fisheries and carry most global trade. Warm and cold currents influence coastal conditions. Chokepoints such as the Strait of Malacca, Suez, Hormuz and Bab-el-Mandeb matter for energy and trade security.</p>
              <p>India's peninsular location and island territories give it a significant Indian Ocean role. Map practice should include major seas, straits, canals, mountain ranges and river basins. Avoid memorising without understanding spatial relationships.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "economy",
      title: "Indian Economy",
      hindi: "भारतीय अर्थव्यवस्था",
      icon: "chart",
      description: "Core economic concepts, inflation, monetary policy, agriculture, budgets and inclusive growth.",
      chapters: [
        {
          id: "economy-basics",
          title: "Indian Economy: Core Concepts",
          titleHi: "भारतीय अर्थव्यवस्था: मूल अवधारणाएँ",
          time: "11 min",
          level: "Core",
          summary: "Economic growth measures the expansion of output, while development includes health, education, equality and sustainability. GDP, inflation, employment and fiscal balance are key indicators.",
          summaryHi: "आर्थिक वृद्धि उत्पादन के विस्तार को मापती है, जबकि विकास में स्वास्थ्य, शिक्षा, समानता और स्थिरता भी शामिल हैं। जीडीपी, महंगाई, रोजगार और राजकोषीय संतुलन प्रमुख संकेतक हैं।",
          points: [
            "GDP measures the market value of final goods and services produced in a period.",
            "Real GDP adjusts for inflation; nominal GDP does not.",
            "The primary sector includes agriculture and mining, secondary manufacturing, and tertiary services.",
            "Inflation reduces purchasing power and affects different groups unevenly.",
            "Fiscal policy uses taxation and spending; monetary policy is managed by the RBI."
          ],
          pointsHi: [
            "जीडीपी एक अवधि में उत्पादित अंतिम वस्तुओं और सेवाओं का बाजार मूल्य मापता है।",
            "वास्तविक जीडीपी महंगाई को समायोजित करती है; नाममात्र जीडीपी नहीं।",
            "प्राथमिक क्षेत्र में कृषि और खनन, द्वितीयक में विनिर्माण और तृतीयक में सेवाएँ आती हैं।",
            "महंगाई क्रय शक्ति घटाती है और विभिन्न समूहों पर अलग प्रभाव डालती है।",
            "राजकोषीय नीति में कर और व्यय, मौद्रिक नीति में आरबीआई की भूमिका होती है।"
          ],
          source: { label: "Reserve Bank of India", url: "https://www.rbi.org.in/" },
          hi: {
            title: "भारतीय अर्थव्यवस्था: मूल अवधारणाएँ",
            summary: "आर्थिक वृद्धि उत्पादन के विस्तार को मापती है, जबकि विकास में स्वास्थ्य, शिक्षा, समानता और स्थिरता भी शामिल हैं। जीडीपी, महंगाई, रोजगार और राजकोषीय संतुलन प्रमुख संकेतक हैं।",
            points: [
              "जीडीपी एक अवधि में उत्पादित अंतिम वस्तुओं और सेवाओं का बाजार मूल्य है।",
              "वास्तविक जीडीपी महंगाई को समायोजित करती है।",
              "कृषि प्राथमिक, विनिर्माण द्वितीयक और सेवाएँ तृतीयक क्षेत्र में आती हैं।",
              "महंगाई क्रय शक्ति घटाती है।"
            ],
            sections: [
              {
                heading: "वृद्धि और विकास में अंतर",
                html: `<p>वृद्धि का अर्थ उत्पादन और आय में वृद्धि से है। विकास एक व्यापक अवधारणा है जिसमें जीवन-प्रत्याशा, शिक्षा, स्वास्थ्य, समानता और पर्यावरणीय स्थिरता जैसे आयाम शामिल होते हैं। केवल जीडीपी बढ़ना यह नहीं दिखाता कि लाभ समाज के सभी वर्गों तक पहुँचा है।</p>
              <p>वास्तविक जीडीपी में महंगाई का समायोजन होता है, जबकि नाममात्र जीडीपी वर्तमान कीमतों पर आधारित होती है। प्रति व्यक्ति आय और मानव विकास संकेतक विकास की अधिक संतुलित तस्वीर देते हैं।</p>`
              },
              {
                heading: "महत्वपूर्ण आर्थिक संकेतक",
                html: `<p>उपभोक्ता मूल्य सूचकांक खुदरा महंगाई दिखाता है, जबकि थोक मूल्य सूचकांक थोक स्तर पर कीमतों का मापन करता है। बेरोजगारी दर श्रम बाजार की स्थिति बताती है। राजकोषीय घाटा सरकार के व्यय और आय के अंतर को दर्शाता है।</p>
              <p>नीतियों का मूल्यांकन करते समय यह देखना चाहिए कि संकेतक किस अवधि, किस आधार वर्ष और किस पद्धति से मापे गए हैं। एक ही आँकड़ा अलग-अलग संदर्भों में भिन्न अर्थ दे सकता है।</p>
              <div class="callout"><p><strong>परीक्षा दृष्टि:</strong> जीडीपी, जीएनपी, राजकोषीय घाटा, चालू खाता घाटा और मुद्रास्फीति की परिभाषाओं को स्पष्ट रूप से समझें।</p></div>`
              }
            ]
          },
          sections: [
            {
              heading: "Growth, development and output",
              html: `<p>Gross Domestic Product is the market value of final goods and services produced within a country during a period. Real GDP adjusts for inflation and is better for comparing output over time. Per-capita income divides output by population, but it still does not capture distribution, health or environmental costs.</p>
              <p>The primary sector includes agriculture, forestry and mining; the secondary sector includes manufacturing and construction; the tertiary sector includes services. Structural transformation describes the shifting share of these sectors in output and employment.</p>`
            },
            {
              heading: "Prices, jobs and policy",
              html: `<p>Inflation is a sustained rise in the general price level. It affects purchasing power, savings, investment and the real value of debt. Fiscal policy uses government spending and taxation, while monetary policy manages money supply and interest rates through the RBI.</p>
              <p>Employment quality matters alongside the unemployment rate. Underemployment, informal work and low productivity can persist even when headline unemployment appears moderate. A balanced policy approach considers growth, inflation, fiscal sustainability and inclusion together.</p>
              <table><caption>Basic indicators</caption><thead><tr><th>Indicator</th><th>What it shows</th></tr></thead><tbody><tr><td>Real GDP</td><td>Inflation-adjusted output</td></tr><tr><td>CPI</td><td>Retail price changes</td></tr><tr><td>Fiscal deficit</td><td>Government borrowing requirement</td></tr><tr><td>Current account deficit</td><td>External trade and income gap</td></tr></tbody></table>`
            }
          ]
        },
        {
          id: "inflation-rbi",
          title: "Inflation and Monetary Policy",
          time: "10 min",
          level: "Core",
          summary: "The Reserve Bank of India manages monetary policy with a flexible inflation-targeting framework. Repo rate, liquidity and reserve requirements influence credit and demand.",
          points: [
            "CPI inflation is the headline measure used in India's flexible inflation-targeting framework.",
            "The Monetary Policy Committee sets the policy repo rate.",
            "Raising the repo rate generally reduces demand and can cool inflation over time.",
            "Supply shocks require a careful balance because monetary policy cannot grow food directly.",
            "Core inflation excludes volatile food and fuel components."
          ],
          source: { label: "Reserve Bank of India — Monetary Policy", url: "https://www.rbi.org.in/Scripts/BS_ViewMonetaryPolicy.aspx" },
          sections: [
            {
              heading: "How policy transmission works",
              html: `<p>The RBI's Monetary Policy Committee decides the repo rate, the rate at which banks borrow short-term funds from the RBI. Changes influence lending rates, credit demand and asset prices. The reverse repo, standing deposit facility and liquidity operations help manage short-term liquidity.</p>
              <p>Inflation targeting aims to keep CPI inflation within a specified band over time. The framework does not ignore growth; it balances price stability with macroeconomic conditions. Supply-side shocks, such as food-price spikes, are harder for monetary policy to address directly.</p>`
            },
            {
              heading: "Reading inflation data",
              html: `<p>Headline CPI includes food and fuel; core inflation excludes them. Food inflation affects household expectations strongly in India, even when core inflation is stable. WPI is a wholesale measure and is not the target variable under the current framework.</p>
              <p>High inflation hurts fixed-income earners and savers, while borrowers may benefit if nominal incomes rise faster than debt costs. Persistent inflation can erode competitiveness and investment. For exams, distinguish fiscal, monetary and supply-side responses.</p>`
            }
          ]
        },
        {
          id: "agriculture-economy",
          title: "Agriculture and Rural Economy",
          time: "10 min",
          level: "Core",
          summary: "Agriculture supports livelihoods, food security and rural demand. Productivity, irrigation, market access, credit and climate resilience are key policy concerns.",
          points: [
            "Kharif crops are grown in the monsoon season; rabi crops in winter.",
            "Minimum Support Price is announced for specified crops.",
            "Irrigation reduces dependence on rainfall but can create water and soil problems.",
            "Food security involves availability, access, utilisation and stability.",
            "Farmer producer organisations can improve market bargaining."
          ],
          source: { label: "Ministry of Agriculture and Farmers Welfare", url: "https://agriwelfare.gov.in/" },
          sections: [
            {
              heading: "Cropping and risks",
              html: `<p>Indian agriculture is diverse, ranging from subsistence farming to commercial horticulture. Kharif, rabi and zaid seasons have different crops and water needs. Small and marginal holdings dominate, making access to credit, machinery and markets challenging.</p>
              <p>Risks include monsoon variability, pest attacks, price volatility and soil degradation. Irrigation, crop insurance, extension services and better storage can reduce vulnerability. Policy must consider groundwater depletion and the ecological cost of intensive input use.</p>`
            },
            {
              heading: "Markets and food security",
              html: `<p>Agricultural markets involve mandis, direct procurement, contract farming and electronic platforms. MSP supports specified crops but does not automatically benefit every farmer. Market reform debates must balance farmer income, consumer prices and fiscal costs.</p>
              <p>Food security requires adequate availability, household access and nutritional quality. Public distribution, fortification, nutrition programmes and diversification of diets are complementary. Climate-resilient agriculture is central to long-term food security.</p>`
            }
          ]
        },
        {
          id: "budget-fiscal",
          title: "Union Budget and Fiscal Policy",
          time: "9 min",
          level: "Core",
          summary: "The Union Budget presents receipts and expenditure, explains deficits and signals policy priorities. Fiscal policy supports growth and redistribution but must remain sustainable.",
          points: [
            "Revenue receipts do not create liabilities; capital receipts may include borrowing.",
            "The fiscal deficit is total expenditure minus total receipts excluding borrowings.",
            "The revenue deficit measures the gap between revenue expenditure and revenue receipts.",
            "Capital expenditure can create assets and support long-term growth.",
            "Fiscal rules and debt sustainability shape budgeting choices."
          ],
          source: { label: "Union Budget of India", url: "https://www.indiabudget.gov.in/" },
          sections: [
            {
              heading: "Reading the budget",
              html: `<p>The budget combines revenue and expenditure accounts with policy announcements. Revenue expenditure includes salaries, subsidies and interest; capital expenditure includes infrastructure and asset creation. Tax and non-tax receipts fund expenditure, with borrowing covering the remaining gap.</p>
              <p>Deficit measures are interrelated. A high revenue deficit can indicate borrowing for consumption, while a fiscal deficit includes all borrowing needs. Public debt sustainability depends on growth, interest rates and the primary balance.</p>`
            },
            {
              heading: "Policy trade-offs",
              html: `<p>Counter-cyclical spending can support demand during a slowdown, but it may raise deficits. Subsidies can protect vulnerable households yet need targeting and efficiency. Capital spending can crowd in private investment if projects are well chosen.</p>
              <p>Fiscal federalism adds another layer: the Union collects major taxes and transfers resources to states. The Finance Commission recommends devolution, while centrally sponsored schemes shape spending priorities. Read budgets for direction, not just headline allocations.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "science",
      title: "General Science",
      hindi: "सामान्य विज्ञान",
      icon: "flask",
      description: "Physics, chemistry, biology and science-technology developments relevant to competitive examinations.",
      chapters: [
        {
          id: "science-tech",
          title: "Science and Technology: Space, Biotech and Digital Systems",
          time: "10 min",
          level: "Foundation",
          summary: "Science and technology questions link basic scientific principles with applications in space, health, agriculture, computing and national security.",
          points: [
            "PSLV and GSLV are major Indian launch vehicles with different payload capabilities.",
            "Chandrayaan, Mangalyaan and Aditya-L1 are important ISRO missions.",
            "Biotechnology applications include vaccines, diagnostics, crop improvement and gene editing.",
            "Semiconductors are foundational to electronics, computing and modern manufacturing.",
            "Artificial intelligence raises opportunities and concerns around bias, privacy and accountability."
          ],
          source: { label: "ISRO", url: "https://www.isro.gov.in/" },
          sections: [
            {
              heading: "Space and biotechnology",
              html: `<p>ISRO's launch vehicles, satellites and applications in communication, navigation and remote sensing are important. Chandrayaan-3 achieved a soft landing near the lunar south polar region in 2023. Aditya-L1 was launched in 2023 to study the Sun from the Sun–Earth Lagrange point L1.</p>
              <p>Biotechnology supports vaccine development, diagnostics, crop improvement and industrial processes. Gene-editing tools offer precision but raise ethical, ecological and regulatory questions. Public health applications require rigorous testing and transparent communication.</p>`
            },
            {
              heading: "Digital and emerging technologies",
              html: `<p>Semiconductors, quantum technologies, artificial intelligence, robotics and green hydrogen are shaping the next phase of industrial policy. Digital public infrastructure in India includes identity, payments and data-exchange systems, which raise questions of access and privacy.</p>
              <p>Technological capability depends on research funding, skilled human resources, intellectual property and manufacturing ecosystems. For exams, connect technology to governance, economy and security rather than memorising isolated launches.</p>`
            }
          ]
        },
        {
          id: "general-science",
          title: "General Science Fundamentals",
          time: "10 min",
          level: "Foundation",
          summary: "A concise revision of human biology, basic physics, chemistry and everyday science concepts that frequently appear in general awareness sections.",
          points: [
            "The human body has interconnected systems for circulation, digestion, respiration and control.",
            "Newton's three laws describe motion and force.",
            "pH measures acidity and alkalinity on a scale from 0 to 14.",
            "Vitamins and minerals are required in small quantities for normal body function.",
            "Sound needs a medium; light can travel through a vacuum."
          ],
          source: { label: "NCERT Science textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "Human body and health",
              html: `<p>The circulatory system transports oxygen, nutrients and hormones. The respiratory system exchanges oxygen and carbon dioxide in the lungs. The digestive system breaks down food and absorbs nutrients, while the nervous and endocrine systems coordinate responses.</p>
              <p>Deficiency diseases illustrate the role of micronutrients: vitamin C deficiency causes scurvy, vitamin D deficiency affects bone health, and iodine deficiency can cause goitre. A balanced diet and clean water are fundamental to public health.</p>`
            },
            {
              heading: "Physics, chemistry and everyday science",
              html: `<p>Force changes motion; inertia resists change; and every action has an equal and opposite reaction. Water boils at lower temperatures at high altitude because atmospheric pressure decreases. Light bends when it passes between media of different optical density.</p>
              <p>Acids have a pH below 7 and bases above 7 at standard conditions. Neutralisation produces salt and water. Common examples include baking soda as a mild base and lemon juice as an acid. Always relate a scientific fact to its daily application or phenomenon.</p>
              <table><caption>Quick facts</caption><thead><tr><th>Concept</th><th>Key point</th></tr></thead><tbody><tr><td>Speed of light</td><td>About 3 × 10⁸ m/s in vacuum</td></tr><tr><td>pH 7</td><td>Neutral at standard conditions</td></tr><tr><td>Red blood cells</td><td>Carry oxygen using haemoglobin</td></tr><tr><td>Vaccines</td><td>Train the immune system to respond</td></tr></tbody></table>`
            }
          ]
        }
      ]
    },
    {
      id: "environment",
      title: "Environment & Ecology",
      hindi: "पर्यावरण और पारिस्थितिकी",
      icon: "leaf",
      description: "Ecosystems, biodiversity, climate change, conservation frameworks and sustainable development.",
      chapters: [
        {
          id: "ecology",
          title: "Ecology and Ecosystem Basics",
          time: "10 min",
          level: "Foundation",
          summary: "An ecosystem includes living organisms and their physical environment interacting as a system. Energy flows through food chains while nutrients cycle through air, water, soil and organisms.",
          points: [
            "Producers convert sunlight into chemical energy through photosynthesis.",
            "Consumers transfer energy; decomposers recycle nutrients.",
            "Only about 10% of energy typically transfers between trophic levels.",
            "Ecological pyramids can represent numbers, biomass or energy.",
            "Ecosystem services include provisioning, regulating, cultural and supporting services."
          ],
          source: { label: "Ministry of Environment, Forest and Climate Change", url: "https://moef.gov.in/" },
          sections: [
            {
              heading: "Energy flow and nutrient cycling",
              html: `<p>Solar energy enters ecosystems through producers. Herbivores consume plants, carnivores consume herbivores and decomposers break down dead matter. Energy is lost as heat at every transfer, which limits the number of trophic levels. Food webs are more realistic than simple linear chains because species interact in multiple ways.</p>
              <p>Carbon, nitrogen, phosphorus and water cycle through biotic and abiotic components. Human activities can alter these cycles: fossil-fuel burning changes the carbon cycle, and excess fertiliser use disrupts nitrogen and phosphorus flows.</p>`
            },
            {
              heading: "Ecosystem services and threats",
              html: `<p>Forests regulate water, prevent erosion and store carbon. Wetlands recharge groundwater, absorb floodwater and support biodiversity. Pollinators support food production. These services are often undervalued because they are not directly traded in markets.</p>
              <p>Habitat loss, pollution, invasive species, overexploitation and climate change are major threats. Conservation requires protected areas, sustainable resource use, restoration and community participation. A single intervention is rarely sufficient.</p>`
            }
          ]
        },
        {
          id: "biodiversity",
          title: "Biodiversity and Conservation",
          time: "10 min",
          level: "Core",
          summary: "Biodiversity includes genetic, species and ecosystem diversity. India is a megadiverse country and uses protected areas, legal frameworks and community institutions for conservation.",
          points: [
            "The Western Ghats, Himalaya, Indo-Burma and Sundaland are among the world's biodiversity hotspots connected to India.",
            "The IUCN Red List categorises species by extinction risk.",
            "Protected areas include national parks, wildlife sanctuaries, conservation reserves and community reserves.",
            "The Wildlife Protection Act, Biological Diversity Act and Forest Conservation Act provide legal frameworks.",
            "Conservation must balance ecological integrity with local livelihoods and rights."
          ],
          source: { label: "IUCN Red List", url: "https://www.iucnredlist.org/" },
          sections: [
            {
              heading: "Levels and hotspots",
              html: `<p>Genetic diversity allows populations to adapt; species diversity measures variety of species; ecosystem diversity captures different habitats and ecological processes. Hotspots are regions with exceptional endemism and significant habitat loss.</p>
              <p>India's biogeographic zones include the Himalayas, Western Ghats, Gangetic plains, Northeast, islands and arid regions. Species such as the tiger, snow leopard, great Indian bustard, Gangetic dolphin and Himalayan yew illustrate different conservation challenges.</p>`
            },
            {
              heading: "Conservation tools",
              html: `<p>Protected areas are central but not sufficient. Wildlife corridors connect fragmented habitats. Biosphere reserves combine conservation, research and sustainable use. Community reserves and sacred groves show how local institutions can support conservation.</p>
              <p>International frameworks include the Convention on Biological Diversity and CITES. The Kunming–Montreal Global Biodiversity Framework sets global targets for protecting nature. India also uses species recovery programmes and wetland conservation schemes. Enforcement, funding and monitoring determine whether plans become outcomes.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "mathematics",
      title: "Mathematics",
      hindi: "गणित",
      icon: "calculator",
      description: "Quantitative aptitude for SSC, railway, banking, CSAT and state examinations, with worked examples.",
      chapters: [
        {
          id: "percentages-profit-loss",
          title: "Percentages, Profit and Loss",
          time: "10 min",
          level: "Core",
          summary: "Percentage problems convert changes and comparisons into a common base of 100. Profit and loss apply percentage change to cost price, selling price and marked price.",
          points: [
            "Percentage change = (change ÷ original value) × 100.",
            "Profit percentage is based on cost price unless stated otherwise.",
            "Discount is usually calculated on marked price.",
            "Successive percentage changes are not simply added.",
            "Convert percentages to fractions to speed up calculations."
          ],
          source: { label: "NCERT Mathematics textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "Core formulas and solved examples",
              html: `<p>If a value increases from 250 to 300, the percentage increase is (50 ÷ 250) × 100 = 20%. If 15% of a number is 36, the number is 36 ÷ 0.15 = 240. For successive changes, multiply the factors: a 20% increase followed by a 10% decrease gives 1.2 × 0.9 = 1.08, a net increase of 8%.</p>
              <p>For profit and loss, cost price (CP) is the base. If CP is ₹400 and selling price (SP) is ₹460, profit is ₹60 and profit percentage is 15%. If marked price is ₹800 with a 20% discount, SP is ₹640. If CP is ₹500, the profit is ₹140, or 28%.</p>
              <div class="callout"><p><strong>Speed tip:</strong> Learn common conversions: 12.5% = 1/8, 16⅔% = 1/6, 20% = 1/5, 25% = 1/4. Fraction conversion often removes long decimal calculations.</p></div>`
            },
            {
              heading: "Practice approach",
              html: `<p>Identify the base value first. Marked price is the base for discount; cost price is the base for profit percentage; original value is the base for percentage change. Write the relationship in a single equation before calculating.</p>
              <p>In exam conditions, estimate the answer to eliminate impossible options. For percentage questions with two changes, use multiplying factors rather than adding or subtracting percentages. Recheck whether the question asks for profit amount or profit percentage.</p>`
            }
          ]
        },
        {
          id: "time-speed-distance",
          title: "Time, Speed and Distance",
          time: "9 min",
          level: "Core",
          summary: "Speed is distance divided by time. Relative speed, unit conversion and train problems are common in quantitative aptitude tests.",
          points: [
            "Speed = distance ÷ time; distance = speed × time.",
            "1 km/h = 5/18 m/s and 1 m/s = 18/5 km/h.",
            "When moving in opposite directions, relative speed is the sum.",
            "When moving in the same direction, relative speed is the difference.",
            "A train passing a pole covers its own length; passing a platform covers train length plus platform length."
          ],
          source: { label: "NCERT Mathematics textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "Basic and relative speed",
              html: `<p>If a car covers 90 km in 1.5 hours, its average speed is 60 km/h. If two vehicles move towards each other at 40 km/h and 50 km/h, their relative speed is 90 km/h. If they move in the same direction, the relative speed is 10 km/h.</p>
              <p>For train problems, use metres and seconds consistently. A 120 m train travelling at 54 km/h (15 m/s) passes a pole in 120 ÷ 15 = 8 seconds. To cross a 180 m platform, the distance is 120 + 180 = 300 m, so time is 300 ÷ 15 = 20 seconds.</p>`
            },
            {
              heading: "Boats, streams and average speed",
              html: `<p>Downstream speed equals boat speed plus stream speed; upstream speed equals boat speed minus stream speed. If a boat's speed in still water is 10 km/h and the stream is 2 km/h, downstream speed is 12 km/h and upstream speed is 8 km/h.</p>
              <p>Average speed over equal distances is not always the arithmetic mean of the two speeds. If a journey has equal distances at speeds a and b, average speed is 2ab ÷ (a + b). Convert all units before applying formulas.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "reasoning",
      title: "Reasoning",
      hindi: "तर्कशक्ति",
      icon: "brain",
      description: "Series, coding-decoding, syllogisms, blood relations and puzzle-solving strategies.",
      chapters: [
        {
          id: "series-coding",
          title: "Number Series and Coding-Decoding",
          time: "9 min",
          level: "Foundation",
          summary: "Series questions test pattern recognition; coding-decoding tests the ability to identify and apply a rule consistently.",
          points: [
            "Check differences, ratios, squares, cubes and alternating patterns.",
            "For alphabet codes, note forward and backward positions.",
            "Apply the same rule to the target word before choosing an option.",
            "Sometimes two operations alternate between positions.",
            "Write patterns on paper instead of doing everything mentally."
          ],
          source: { label: "Sample practice module", url: "#" },
          sections: [
            {
              heading: "Number and letter series",
              html: `<p>In the series 2, 6, 12, 20, 30, the differences are 4, 6, 8, 10, so the next difference is 12 and the next term is 42. Series can also use squares, cubes, primes, alternating operations or digit-based patterns.</p>
              <p>For alphabet series, remember positions: A=1, E=5, J=10, O=15, T=20, Y=25; Z=26. Reverse positions can be found by subtracting from 27. Write down a small position table when a question uses multiple letters.</p>`
            },
            {
              heading: "Coding patterns",
              html: `<p>If CAT is coded as DBU, every letter is shifted one place forward. If PEN is coded as QFO, the same rule applies. More complex codes may reverse the word, shift alternate letters or use positional sums.</p>
              <p>A reliable method is to compare the first letters of the input and output, then the second, and so on. Test the inferred rule on every letter before applying it to the question word. Avoid choosing an answer after checking only one letter.</p>
              <div class="callout"><p><strong>Common trap:</strong> Some codes use different shifts for different positions. If one shift does not explain all letters, look for an alternating or position-specific rule.</p></div>`
            }
          ]
        },
        {
          id: "logical-reasoning",
          title: "Logical Reasoning and Puzzles",
          time: "10 min",
          level: "Core",
          summary: "Logical reasoning requires drawing only valid conclusions from stated premises. Diagramming and structured elimination reduce errors in syllogisms and seating puzzles.",
          points: [
            "In syllogisms, do not add real-world knowledge that is not stated.",
            "Use Venn diagrams for statements involving 'all', 'some' and 'no'.",
            "For blood relations, draw a family tree with clear gender labels.",
            "For seating puzzles, fix one position and build constraints step by step.",
            "Eliminate options that rely on possibility when the question asks for certainty."
          ],
          source: { label: "Sample practice module", url: "#" },
          sections: [
            {
              heading: "Syllogism and blood relations",
              html: `<p>Consider: “All roses are flowers. Some flowers are red.” A valid conclusion is that some flowers are roses, because all roses are flowers. We cannot conclude that some roses are red, because the red flowers may be outside the rose category.</p>
              <p>In blood relations, draw a tree rather than trying to hold the entire chain in memory. Mark gender with symbols, distinguish spouse, sibling, parent and child relationships, and apply each statement one at a time. Questions often contain a reversed relationship intended to confuse the reader.</p>`
            },
            {
              heading: "Puzzles and arrangement",
              html: `<p>For linear or circular arrangements, list all positions and use the most restrictive clue first. If a person sits between two named people, the block can often be placed in only a few ways. Keep two possible diagrams if the information is insufficient.</p>
              <p>For ranking and direction questions, draw a simple map. For inequality questions, write a chain and determine which conclusions are definitely true. In every reasoning question, separate what is certain from what is merely possible.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "english",
      title: "English",
      hindi: "अंग्रेज़ी",
      icon: "languages",
      description: "Grammar, comprehension, vocabulary and writing accuracy for SSC, banking, teaching and other competitive exams.",
      chapters: [
        {
          id: "grammar-tenses",
          title: "English Grammar: Tenses and Common Errors",
          time: "10 min",
          level: "Foundation",
          summary: "Tenses place actions in time and show aspect: simple, continuous, perfect and perfect continuous. Clear subject–verb agreement and preposition use make written English more accurate.",
          points: [
            "Simple present describes habits, facts and scheduled events.",
            "Present perfect connects a past action to the present.",
            "Past perfect shows which of two past actions happened first.",
            "Subject–verb agreement follows the subject, not an intervening phrase.",
            "Use 'since' with a point in time and 'for' with a duration."
          ],
          source: { label: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/" },
          sections: [
            {
              heading: "A tense framework",
              html: `<p>Present simple: “She studies every morning.” Present continuous: “She is studying now.” Present perfect: “She has completed the chapter.” Past simple: “She studied yesterday.” Past continuous: “She was studying when I called.” Past perfect: “She had completed the chapter before the test.”</p>
              <p>Future forms include “will”, “going to” and present continuous for arrangements. Choose the tense according to meaning, not only the time word. For example, “I have been reading since noon” emphasises an action continuing from a past point to the present.</p>
              <table><caption>Common tense markers</caption><thead><tr><th>Tense</th><th>Typical markers</th></tr></thead><tbody><tr><td>Present simple</td><td>always, usually, every day</td></tr><tr><td>Present perfect</td><td>already, yet, since, for</td></tr><tr><td>Past simple</td><td>yesterday, last year, in 2020</td></tr><tr><td>Past perfect</td><td>before, after (in a past sequence)</td></tr></tbody></table>`
            },
            {
              heading: "Errors to watch",
              html: `<p>Watch for subject–verb agreement: “The list of items is ready,” not “are ready”. Use “fewer” for countable nouns and “less” for uncountable nouns. Use “among” for more than two and “between” for two. Avoid double comparatives such as “more better”.</p>
              <p>Prepositions often decide meaning: “good at”, “interested in”, “composed of”, “depends on”. Read a sentence as a whole instead of checking isolated words. In error-spotting questions, examine subject–verb agreement, tense consistency, pronouns, prepositions and parallel structure.</p>`
            }
          ]
        },
        {
          id: "comprehension",
          title: "Reading Comprehension and Summary",
          time: "8 min",
          level: "Core",
          summary: "Comprehension tests the ability to identify main ideas, supporting details, inferences and the author's tone without adding outside assumptions.",
          points: [
            "Read the passage once for the main argument before answering questions.",
            "Locate evidence for each answer in the passage.",
            "Distinguish an inference from a directly stated fact.",
            "Pay attention to contrast words such as however, although and therefore.",
            "Eliminate options that are extreme, unrelated or partially true."
          ],
          source: { label: "NCERT English textbooks", url: "https://ncert.nic.in/textbook.php" },
          sections: [
            {
              heading: "A repeatable method",
              html: `<p>Start with a quick first pass to identify the topic and the author's purpose. Then read the questions and return to the relevant paragraphs. For main-idea questions, choose the option that covers the passage as a whole, not one interesting detail.</p>
              <p>Inference questions require a conclusion that follows logically from the text. If an option introduces a claim the passage never supports, reject it even if it is generally true. Words such as “must”, “never”, “all” and “only” often make an option too extreme.</p>`
            },
            {
              heading: "Summary writing",
              html: `<p>A summary restates the central argument and key supporting points in fewer words without changing the meaning. It should not include new examples unless essential. Begin by identifying the thesis, then group related points and remove repetition.</p>
              <p>Use your own words where possible, but retain technical terms that carry precise meaning. Check that the summary preserves the author's stance. In exams, a concise and accurate summary scores better than a long paraphrase that misses the central idea.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "hindi",
      title: "Hindi Language",
      hindi: "हिंदी भाषा",
      icon: "languages",
      description: "Hindi grammar, sandhi, samas, prefixes-suffixes, idioms and writing skills.",
      chapters: [
        {
          id: "hindi-vyakaran",
          title: "Hindi Grammar: Sandhi and Samas",
          titleHi: "हिंदी व्याकरण: संधि और समास",
          time: "10 min",
          level: "Foundation",
          summary: "Sandhi is the process of forming a new sound or form by joining two sounds or letters, while Samas forms a compact word by combining two or more words. Identification, examples and splitting are important for exams.",
          summaryHi: "संधि दो ध्वनियों या वर्णों के मेल से नए रूप की प्रक्रिया है, जबकि समास में दो या अधिक शब्दों के मेल से एक संक्षिप्त पद बनता है। परीक्षा में पहचान, उदाहरण और विच्छेद महत्वपूर्ण हैं।",
          points: [
            "Vowel sandhi, consonant sandhi and visarga sandhi are the three main types of sandhi.",
            "Tatpurusha, Karmadharaya, Dvigu, Dvandva, Bahuvrihi and Avyayibhava are the main types of samas.",
            "In sandhi-viccheda, words are separated into their original forms.",
            "In samas-vigraha, a compound word is expanded into a phrase.",
            "Learning rules with examples is more useful."
          ],
          pointsHi: [
            "स्वर, व्यंजन और विसर्ग संधि के तीन प्रमुख भेद हैं।",
            "तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, बहुव्रीहि और अव्ययीभाव समास के भेद हैं।",
            "संधि-विच्छेद और समास-विग्रह परीक्षा में महत्वपूर्ण हैं।"
          ],
          source: { label: "Central Hindi Institute", url: "https://khsindia.org/" },
          hi: {
            title: "हिंदी व्याकरण: संधि और समास",
            summary: "संधि दो ध्वनियों या वर्णों के मेल से नए रूप की प्रक्रिया है, जबकि समास में दो या अधिक शब्दों के मेल से एक संक्षिप्त पद बनता है। परीक्षा में पहचान, उदाहरण और विच्छेद महत्वपूर्ण हैं।",
            points: [
              "स्वर, व्यंजन और विसर्ग संधि के तीन प्रमुख भेद हैं।",
              "तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, बहुव्रीहि और अव्ययीभाव समास के प्रमुख भेद हैं।",
              "संधि-विच्छेद में शब्दों को मूल रूप में अलग करना होता है।",
              "समास-विग्रह में समस्त पद का वाक्यांश में विस्तार किया जाता है।"
            ],
            sections: [
              {
                heading: "संधि: परिभाषा और उदाहरण",
                html: `<p>जब दो वर्णों के मेल से एक नया वर्ण या ध्वनि उत्पन्न होती है, तो उसे संधि कहते हैं। जैसे विद्या + आलय = विद्यालय (स्वर संधि), सत् + जन = सज्जन (व्यंजन संधि), और निः + चय = निश्चय (विसर्ग संधि)।</p>
              <p>परीक्षा में शब्द दिए जाते हैं और संधि-विच्छेद पूछा जाता है। नियम रटने से पहले स्वरों के मेल को पहचानें। दीर्घ संधि, गुण संधि, वृद्धि संधि और यण संधि के उदाहरण अभ्यास करें।</p>`
              },
              {
                heading: "समास: भेद और पहचान",
                html: `<p>समास में दो या अधिक शब्द मिलकर एक संक्षिप्त पद बनाते हैं। राजा + पुत्र = राजपुत्र तत्पुरुष समास का उदाहरण है, जबकि नील + कमल = नीलकमल में कर्मधारय समास है। द्वंद्व में दोनों पद प्रधान होते हैं, जैसे माता-पिता।</p>
              <p>बहुव्रीहि में कोई अन्य अर्थ प्रधान होता है, जैसे दशानन का अर्थ दस सिर वाला रावण। अव्ययीभाव में पूर्व पद अव्यय होता है, जैसे प्रतिदिन। विग्रह करके समास का भेद स्पष्ट करें।</p>
              <div class="callout"><p><strong>स्मरण रखें:</strong> संधि और समास दोनों में शब्द-निर्माण होता है, लेकिन संधि ध्वनि-स्तर पर और समास अर्थ/पद-स्तर पर कार्य करता है।</p></div>`
              }
            ]
          },
          sections: [
            {
              heading: "Sandhi: sound junctions",
              html: `<p>Sandhi is the change that occurs when two sounds meet. Examples include vidyā + ālaya = vidyālaya and sat + jana = sajjana. Common types are vowel sandhi, consonant sandhi and visarga sandhi. In exams, you may be asked to identify the type or split a word.</p>
              <p>Practise by grouping examples under each rule instead of memorising a long undifferentiated list. Always verify the split by joining the parts again.</p>`
            },
            {
              heading: "Samasa: compound words",
              html: `<p>Samasa forms a single compact expression from two or more words. Tatpurusha, karmadharaya, dvigu, dvandva, bahuvrihi and avyayibhava are major categories. For example, rāja + putra = rājaputra is a tatpurusha compound, while nīla + kamala = nīlakamala is karmadharaya.</p>
              <p>In a dvandva compound both members are equally important, as in mātā-pitā. A bahuvrihi compound refers to someone or something possessing the stated quality. Learn to expand the compound into a phrase (vigraha) before identifying the category.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "computer",
      title: "Computer Knowledge",
      hindi: "कंप्यूटर ज्ञान",
      icon: "monitor",
      description: "Computer fundamentals, hardware, software, internet basics and digital safety for government exams.",
      chapters: [
        {
          id: "computer-fundamentals",
          title: "Computer Fundamentals",
          time: "8 min",
          level: "Foundation",
          summary: "A computer processes data into information using hardware and software. Input, processing, storage and output are core functions.",
          points: [
            "CPU, memory, input devices and output devices are major hardware components.",
            "RAM is volatile; ROM is non-volatile.",
            "System software manages the computer; application software performs user tasks.",
            "The internet is a network of networks; the web is a service built on it.",
            "Use strong passwords, updates and two-factor authentication for basic safety."
          ],
          source: { label: "National Institute of Electronics and Information Technology", url: "https://www.nielit.gov.in/" },
          sections: [
            {
              heading: "Hardware and memory",
              html: `<p>The central processing unit executes instructions and coordinates components. Primary memory is directly accessible to the CPU, while secondary storage holds data for the longer term. RAM loses its contents when power is switched off; ROM retains stored instructions.</p>
              <p>Input devices include keyboards, mice, scanners and microphones. Output devices include monitors, printers and speakers. Storage capacity is measured in bytes and their multiples. A bit is a binary digit; eight bits form a byte.</p>`
            },
            {
              heading: "Software, internet and safety",
              html: `<p>Operating systems manage files, memory, processes and devices. Application software includes word processors, spreadsheets, browsers and multimedia tools. Utility software helps with backup, antivirus and system maintenance.</p>
              <p>Common internet services include email, the World Wide Web, search engines and cloud storage. HTTPS encrypts communication between browser and server. Phishing, malware and weak passwords are common risks. Avoid sharing one-time passwords and check URLs before logging in.</p>
              <table><caption>Common shortcuts</caption><thead><tr><th>Shortcut</th><th>Action</th></tr></thead><tbody><tr><td>Ctrl + C</td><td>Copy</td></tr><tr><td>Ctrl + V</td><td>Paste</td></tr><tr><td>Ctrl + Z</td><td>Undo</td></tr><tr><td>Ctrl + S</td><td>Save</td></tr></tbody></table>`
            }
          ]
        }
      ]
    },
    {
      id: "bihar-gk",
      title: "Bihar General Knowledge",
      hindi: "बिहार सामान्य ज्ञान",
      icon: "map-pin",
      description: "Bihar history, geography, polity, economy and culture for BPSC, CSBC, BSSC and teaching examinations.",
      chapters: [
        {
          id: "bihar-history",
          title: "Bihar: A Historical Overview",
          titleHi: "बिहार: ऐतिहासिक परिचय",
          time: "12 min",
          level: "Core",
          summary: "Bihar has been a major centre of political power, learning and religious change. Ancient Magadha, Nalanda, the freedom struggle and the state's modern formation are essential themes.",
          summaryHi: "बिहार राजनीतिक शक्ति, शिक्षा और धार्मिक परिवर्तन का प्रमुख केंद्र रहा है। प्राचीन मगध, नालंदा, स्वतंत्रता संग्राम और राज्य के आधुनिक गठन को समझना आवश्यक है।",
          points: [
            "Magadha was a major mahajanapada and the base of the Mauryan Empire.",
            "Nalanda and Vikramashila were renowned centres of learning.",
            "Kunwar Singh played an important role in the Revolt of 1857 in Bihar.",
            "The Champaran Satyagraha of 1917 was an early Gandhian mass movement.",
            "Bihar was separated from Bengal in 1912 and became a separate province; Bihar Diwas is observed on 22 March."
          ],
          pointsHi: [
            "मगध एक प्रमुख महाजनपद और मौर्य साम्राज्य का आधार था।",
            "नालंदा और विक्रमशिला शिक्षा के प्रसिद्ध केंद्र थे।",
            "1857 के विद्रोह में बिहार में कुंवर सिंह की महत्वपूर्ण भूमिका रही।",
            "1917 का चंपारण सत्याग्रह गांधीजी का प्रारंभिक जन-आंदोलन था।",
            "1912 में बिहार बंगाल से अलग हुआ; 22 मार्च को बिहार दिवस मनाया जाता है।"
          ],
          source: { label: "Government of Bihar", url: "https://bihar.gov.in/" },
          hi: {
            title: "बिहार: ऐतिहासिक परिचय",
            summary: "बिहार राजनीतिक शक्ति, शिक्षा और धार्मिक परिवर्तन का प्रमुख केंद्र रहा है। प्राचीन मगध, नालंदा, स्वतंत्रता संग्राम और राज्य के आधुनिक गठन को समझना आवश्यक है।",
            points: [
              "मगध एक प्रमुख महाजनपद और मौर्य साम्राज्य का आधार था।",
              "नालंदा और विक्रमशिला शिक्षा के प्रसिद्ध केंद्र थे।",
              "1857 के विद्रोह में कुंवर सिंह की महत्वपूर्ण भूमिका रही।",
              "1917 का चंपारण सत्याग्रह गांधीजी का प्रारंभिक जन-आंदोलन था।",
              "22 मार्च को बिहार दिवस मनाया जाता है।"
            ],
            sections: [
              {
                heading: "प्राचीन मगध और शिक्षा के केंद्र",
                html: `<p>प्राचीन मगध में बिंबिसार और अजातशत्रु के समय में राजनीतिक विस्तार हुआ। बाद में मौर्य साम्राज्य की राजधानी पाटलिपुत्र बनी। यह क्षेत्र बौद्ध और जैन परंपराओं के विकास का भी महत्वपूर्ण केंद्र था।</p>
              <p>नालंदा महाविहार गुप्त काल में विकसित हुआ और विक्रमशिला विश्वविद्यालय की स्थापना पाल शासक धर्मपाल से जुड़ी है। ये संस्थान भारत और विदेश के विद्यार्थियों को आकर्षित करते थे।</p>`
              },
              {
                heading: "स्वतंत्रता संग्राम और आधुनिक बिहार",
                html: `<p>1857 के विद्रोह में बाबू कुंवर सिंह ने महत्वपूर्ण नेतृत्व किया। 1917 में चंपारण में नील किसानों की समस्याओं पर गांधीजी के सत्याग्रह ने राष्ट्रीय आंदोलन को नई दिशा दी। 1942 के भारत छोड़ो आंदोलन में भी बिहार की व्यापक भागीदारी रही।</p>
              <p>1912 में बिहार बंगाल से अलग हुआ और 1936 में उड़ीसा अलग प्रांत बना। स्वतंत्रता के बाद बिहार का राजनीतिक और प्रशासनिक विकास हुआ। 2000 में झारखंड बिहार से अलग राज्य बना।</p>
              <div class="callout"><p><strong>याद रखें:</strong> बिहार दिवस 22 मार्च को मनाया जाता है। 1857 विद्रोह, चंपारण सत्याग्रह और भारत छोड़ो आंदोलन की तिथियों को अलग-अलग याद रखें।</p></div>`
              }
            ]
          },
          sections: [
            {
              heading: "Magadha, empires and centres of learning",
              html: `<p>Magadha emerged as a powerful mahajanapada under rulers such as Bimbisara and Ajatashatru. Pataliputra became the capital of the Mauryan Empire. The region was also a major centre of Buddhist and Jain traditions and of early state formation.</p>
              <p>Nalanda Mahavihara developed under Gupta patronage, while Vikramashila is associated with the Pala ruler Dharmapala. These institutions attracted students from across Asia and are important examples of India's historical knowledge networks.</p>`
            },
            {
              heading: "Freedom struggle and modern statehood",
              html: `<p>During the Revolt of 1857, Kunwar Singh led resistance in Bihar. In 1917, Gandhi's Champaran Satyagraha addressed the grievances of indigo cultivators and became an important early mass movement. Bihar also participated extensively in the Quit India Movement of 1942.</p>
              <p>Bihar was separated from Bengal in 1912. Odisha became a separate province in 1936, and Jharkhand was carved out of Bihar in 2000. Bihar Diwas is observed on 22 March. Keep administrative and movement chronologies distinct to avoid confusion in objective tests.</p>
              <table><caption>Bihar timeline</caption><thead><tr><th>Year</th><th>Event</th></tr></thead><tbody><tr><td>1857</td><td>Kunwar Singh's resistance</td></tr><tr><td>1912</td><td>Bihar separated from Bengal</td></tr><tr><td>1917</td><td>Champaran Satyagraha</td></tr><tr><td>1942</td><td>Quit India Movement</td></tr><tr><td>2000</td><td>Jharkhand created</td></tr></tbody></table>`
            }
          ]
        },
        {
          id: "bihar-geography",
          title: "Bihar Geography and River Systems",
          time: "10 min",
          level: "Core",
          summary: "Bihar lies in the eastern Gangetic plain and is drained by the Ganga and its northern and southern tributaries. Floods, agriculture and dense settlement are central themes.",
          points: [
            "Patna is the capital of Bihar.",
            "The Ganga flows across the state from west to east.",
            "North Bihar tributaries include the Gandak, Bagmati, Kosi and Mahananda.",
            "The Kosi is known for shifting course and flood hazards.",
            "Bihar is predominantly an agricultural state with alluvial soils."
          ],
          source: { label: "Bihar State Disaster Management Authority", url: "https://bsdma.bihar.gov.in/" },
          sections: [
            {
              heading: "Location and drainage",
              html: `<p>Bihar shares international borders with Nepal and domestic borders with Uttar Pradesh, Jharkhand and West Bengal. The state lies mainly in the fertile Gangetic plain. The Ganga flows eastward and receives numerous tributaries.</p>
              <p>North of the Ganga, rivers such as the Gandak, Bagmati, Kosi and Mahananda descend from the Himalayas. South of the Ganga, the Son, Punpun and Falgu drain parts of the southern plateau and plains. The Kosi's shifting course has earned it the popular description “sorrow of Bihar”, though flood risk involves multiple rivers.</p>`
            },
            {
              heading: "Climate, agriculture and floods",
              html: `<p>The climate is monsoon-dominated, with a hot summer, rainy season and cool winter. Alluvial soils support rice, wheat, maize, pulses, sugarcane, oilseeds and horticultural crops. Makhana and litchi are associated with specific parts of the state.</p>
              <p>Flooding results from heavy rainfall, transboundary river flows, embankments and drainage congestion. Drought affects parts of south Bihar in some years. Flood forecasting, embankment management, drainage improvement and community preparedness are ongoing challenges.</p>`
            }
          ]
        },
        {
          id: "bihar-polity-economy",
          title: "Bihar Polity and Economy",
          time: "9 min",
          level: "Core",
          summary: "Bihar has a bicameral state legislature and a multi-party political system. Agriculture, food processing, manufacturing and services shape its economy, which also depends heavily on migration and public investment.",
          points: [
            "Bihar has a Legislative Assembly and a Legislative Council.",
            "The state is divided into divisions and districts for administration.",
            "Panchayats and urban local bodies form the local government tier.",
            "Agriculture remains a major source of employment.",
            "Food processing, light manufacturing, tourism and services offer diversification opportunities."
          ],
          source: { label: "Finance Department, Government of Bihar", url: "https://finance.bihar.gov.in/" },
          sections: [
            {
              heading: "Political and administrative structure",
              html: `<p>Bihar has a bicameral legislature consisting of the Legislative Assembly and the Legislative Council. The Governor is the constitutional head, while the Chief Minister and Council of Ministers exercise executive authority. The state is divided into divisions and districts for administration.</p>
              <p>Local government includes panchayati raj institutions and urban local bodies. Elections are conducted under the supervision of the Election Commission of India for the state legislature and the State Election Commission for local bodies.</p>`
            },
            {
              heading: "Economic structure and priorities",
              html: `<p>Bihar's economy is closely tied to agriculture and allied activities, with substantial seasonal migration for employment. Food processing, agro-based industries, manufacturing and services are important for diversification. Connectivity, power, skills and credit affect investment.</p>
              <p>Public investment in roads, bridges, education and health can improve productivity. Flood resilience, irrigation and market linkages are central to rural incomes. Exam answers should distinguish between potential and current outcomes, and avoid unsupported statistical claims.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "society",
      title: "Indian Society",
      hindi: "भारतीय समाज",
      icon: "users",
      description: "Social structure, diversity, family change, urbanisation and contemporary social issues for general studies and state examinations.",
      chapters: [
        {
          id: "indian-society",
          title: "Indian Society: Diversity and Change",
          time: "10 min",
          level: "Core",
          summary: "Indian society is characterised by linguistic, religious, regional and occupational diversity, alongside persistent inequalities. Family, caste, class, gender and urbanisation are key analytical themes.",
          points: [
            "Diversity is expressed through language, religion, food, dress and regional traditions.",
            "Caste is a complex social institution that intersects with class and politics.",
            "Family structures are changing due to migration, education and urban employment.",
            "Urbanisation creates opportunities but also housing, sanitation and informality challenges.",
            "Social change is uneven and must be analysed in context."
          ],
          source: { label: "Census of India", url: "https://censusindia.gov.in/" },
          sections: [
            {
              heading: "Diversity and social institutions",
              html: `<p>India's diversity is reflected in its languages, religious traditions, regional cultures and community practices. The Constitution recognises equality while allowing protection of cultural identities. Diversity is not merely a list of differences; it involves power relations and historical inequalities.</p>
              <p>Family, kinship, caste and religion continue to shape social life, but their forms vary across regions and communities. Education, migration, women's employment and legal change have altered traditional roles, often unevenly.</p>`
            },
            {
              heading: "Urbanisation and contemporary issues",
              html: `<p>Urban growth brings employment, education and cultural exchange, but also informal housing, congestion, pollution and unequal access to services. Urban governance involves municipal finance, planning capacity and citizen participation.</p>
              <p>Gender inequality, communal tension, regional disparities and social exclusion require institutional responses as well as social change. Avoid generalising about entire communities; use evidence and distinguish between normative claims and observed trends.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "ethics",
      title: "Ethics & Integrity",
      hindi: "नैतिकता और सत्यनिष्ठा",
      icon: "compass",
      description: "Ethical concepts, human values, emotional intelligence, aptitude and case-study approaches for general studies and state examinations.",
      chapters: [
        {
          id: "ethics-basics",
          title: "Ethics and Human Interface",
          titleHi: "नैतिकता और मानवीय संबंध",
          time: "10 min",
          level: "Core",
          summary: "Ethics examines right and wrong conduct, values and responsibilities. For public administration, it connects personal integrity with impartiality, accountability and service to the public.",
          summaryHi: "नैतिकता सही और गलत आचरण, मूल्यों तथा जिम्मेदारियों का अध्ययन है। लोक प्रशासन में यह व्यक्तिगत सत्यनिष्ठा को निष्पक्षता, जवाबदेही और जनसेवा से जोड़ती है।",
          points: [
            "Ethics provides principles for evaluating conduct; morality refers to widely shared norms.",
            "Values such as honesty, integrity and compassion guide decisions.",
            "Attitude influences how a person responds to people and situations.",
            "Civil servants must balance rules, empathy and public interest.",
            "Probity requires integrity plus accountability in public life."
          ],
          pointsHi: [
            "नैतिकता आचरण के सिद्धांत देती है; नैतिक मूल्य समाज की स्वीकृत मान्यताएँ हैं।",
            "ईमानदारी, सत्यनिष्ठा और करुणा जैसे मूल्य निर्णयों का मार्गदर्शन करते हैं।",
            "अभिवृत्ति व्यक्ति के व्यवहार और प्रतिक्रिया को प्रभावित करती है।",
            "लोक सेवक को नियम, सहानुभूति और जनहित के बीच संतुलन बनाना होता है।",
            "सत्यनिष्ठा और जवाबदेही मिलकर लोक जीवन में ईमानदारी सुनिश्चित करते हैं।"
          ],
          source: { label: "NCERT textbooks", url: "https://ncert.nic.in/textbook.php" },
          hi: {
            title: "नैतिकता और मानवीय संबंध",
            summary: "नैतिकता सही और गलत आचरण, मूल्यों तथा जिम्मेदारियों का अध्ययन है। लोक प्रशासन में यह व्यक्तिगत सत्यनिष्ठा को निष्पक्षता, जवाबदेही और जनसेवा से जोड़ती है।",
            points: [
              "नैतिकता आचरण के सिद्धांत देती है।",
              "ईमानदारी, सत्यनिष्ठा और करुणा महत्वपूर्ण मूल्य हैं।",
              "अभिवृत्ति व्यवहार और निर्णय को प्रभावित करती है।",
              "लोक सेवक को नियम और जनहित का संतुलन बनाना होता है।"
            ],
            sections: [
              {
                heading: "नैतिकता, मूल्य और अभिवृत्ति",
                html: `<p>नैतिकता सही और गलत के सिद्धांतों पर विचार करती है। मूल्य वे विश्वास हैं जिन्हें व्यक्ति महत्वपूर्ण मानता है, जैसे ईमानदारी, न्याय और करुणा। अभिवृत्ति किसी व्यक्ति, वस्तु या स्थिति के प्रति स्थायी मानसिक प्रवृत्ति है जो व्यवहार को दिशा देती है।</p>
              <p>लोक प्रशासन में नैतिक आचरण केवल व्यक्तिगत ईमानदारी नहीं है। इसमें निष्पक्षता, पारदर्शिता, जवाबदेही, सार्वजनिक संसाधनों का सदुपयोग और कमजोर वर्गों के प्रति संवेदनशीलता शामिल है।</p>`
              },
              {
                heading: "सत्यनिष्ठा और लोक सेवा",
                html: `<p>सत्यनिष्ठा का अर्थ है सिद्धांतों के प्रति निरंतर निष्ठा, चाहे परिस्थिति कठिन हो। लोक सेवा में यह भ्रष्टाचार के प्रति शून्य सहनशीलता, निर्णयों में पारदर्शिता और निजी स्वार्थ से ऊपर जनहित रखने में दिखती है।</p>
              <p>नैतिक निर्णय में तथ्य, हितधारक, विकल्प, परिणाम और मूल्य सभी महत्वपूर्ण हैं। केवल नियम-पालन पर्याप्त नहीं जब नियम का कठोर प्रयोग अन्याय पैदा करे; लेकिन सहानुभूति के नाम पर मनमानी भी उचित नहीं।</p>
              <div class="callout"><p><strong>परीक्षा दृष्टि:</strong> उत्तर में परिभाषा, उदाहरण, प्रशासनिक अनुप्रयोग और संतुलित निष्कर्ष शामिल करें।</p></div>`
              }
            ]
          },
          sections: [
            {
              heading: "Values, attitudes and public service",
              html: `<p>Ethics is the systematic study of right conduct, duties and the good life. Morality refers to norms shared by a community. Values such as honesty, justice, compassion and courage guide choices, while attitudes shape how people interpret and respond to situations.</p>
              <p>In public service, ethical conduct combines personal integrity with impartiality, accountability, transparency and respect for the rule of law. A civil servant must serve citizens without discrimination and manage conflicting pressures with reasoned judgment.</p>`
            },
            {
              heading: "Integrity and probity",
              html: `<p>Integrity is consistency between stated values and actual behaviour, especially under pressure. Probity is a stronger public standard: it requires not only avoiding corruption but actively demonstrating accountability and proper use of public resources.</p>
              <p>Ethical decisions often involve trade-offs between efficiency, equity, privacy and due process. A defensible decision considers relevant facts, stakeholder impact, legal authority and long-term public trust. Ethical reasoning should be transparent, not merely assertive.</p>
              <div class="callout"><p><strong>GS IV tip:</strong> Use examples from administration, but do not invent successful initiatives. A plausible hypothetical example is acceptable if clearly presented as illustrative.</p></div>`
            }
          ]
        },
        {
          id: "emotional-intelligence",
          title: "Emotional Intelligence and Aptitude",
          time: "9 min",
          level: "Core",
          summary: "Emotional intelligence involves recognising, understanding and managing emotions in oneself and others. It supports empathy, communication, resilience and ethical decision-making.",
          points: [
            "Self-awareness is the foundation of emotional intelligence.",
            "Self-regulation helps manage impulses and stress.",
            "Empathy improves understanding of citizens' experiences.",
            "Social skills support teamwork and conflict resolution.",
            "High emotional intelligence can strengthen but never replace integrity."
          ],
          source: { label: "Sample ethics module", url: "#" },
          sections: [
            {
              heading: "Components and importance",
              html: `<p>Emotional intelligence includes self-awareness, self-regulation, motivation, empathy and social skills. In administration, it helps officials communicate in clear and respectful language, de-escalate tension and recognise when a process is excluding vulnerable people.</p>
              <p>Empathy does not mean agreeing with every demand. It means understanding another person's perspective before making a decision within the legal and ethical framework. Emotional self-control is particularly important during emergencies and public criticism.</p>`
            },
            {
              heading: "Developing EI for public-service roles",
              html: `<p>Practise active listening, reflect on emotional triggers, seek feedback and separate facts from assumptions. In stressful situations, pause before responding and consider the likely impact on individuals and public trust.</p>
              <p>Aptitude refers to a capacity to learn or perform in a domain. For administrative and public-service roles, it includes problem-solving, decision-making and the ability to apply values consistently. Emotional intelligence is a supporting capability, not a justification for arbitrary action.</p>`
            }
          ]
        },
        {
          id: "case-studies",
          title: "Ethics Case Studies: A Decision Framework",
          time: "8 min",
          level: "Advanced",
          summary: "Case studies test the ability to identify ethical issues, weigh stakeholders and justify a practical decision under constraints. A structured approach produces clearer answers.",
          points: [
            "Read the case carefully and identify the central dilemma.",
            "List stakeholders and the impact of each possible action.",
            "Separate facts from assumptions.",
            "Consider legal, ethical and administrative dimensions.",
            "End with an implementable decision and safeguards."
          ],
          source: { label: "Sample ethics module", url: "#" },
          sections: [
            {
              heading: "A six-step approach",
              html: `<p><strong>Step 1:</strong> Identify the main issue and the values in conflict. <strong>Step 2:</strong> Map stakeholders and their legitimate interests. <strong>Step 3:</strong> List possible options, including inaction. <strong>Step 4:</strong> Evaluate each option against law, ethics, efficiency and public trust. <strong>Step 5:</strong> Choose an option and explain the trade-offs. <strong>Step 6:</strong> Add safeguards, communication and monitoring.</p>
              <p>For example, if a senior official pressures you to approve an unsafe contract, the ethical response is to document concerns, seek legal advice, follow the prescribed escalation process and protect the public interest. A good answer acknowledges the risk of retaliation and how to manage it without compromising integrity.</p>`
            },
            {
              heading: "Writing a balanced answer",
              html: `<p>State the dilemma in one or two sentences. Do not invent facts outside the case. Use the facts to support your reasoning. Consider the effect on affected citizens, colleagues, the institution and broader public trust.</p>
              <p>Avoid extreme solutions such as resignation when a lawful remedy exists. Avoid purely idealistic answers that ignore administrative feasibility. Ethical conduct is often about carefully applying the right process while maintaining empathy and courage.</p>`
            }
          ]
        }
      ]
    },
    {
      id: "security",
      title: "Security & Disaster Management",
      hindi: "सुरक्षा और आपदा प्रबंधन",
      icon: "shield",
      description: "Internal security challenges, border management, cyber security, disaster preparedness and institutional frameworks.",
      chapters: [
        {
          id: "internal-security",
          title: "Internal Security: Concepts and Challenges",
          time: "10 min",
          level: "Core",
          summary: "Internal security involves protecting the state and citizens from threats such as terrorism, insurgency, organised crime and cyber attacks while preserving democratic freedoms.",
          points: [
            "Terrorism uses violence or threat to achieve political goals.",
            "Left-wing extremism is concentrated in several forested and resource-rich districts.",
            "Cyber security protects information systems and critical infrastructure.",
            "Border management involves guarding, intelligence and development.",
            "Security responses must comply with law and protect human rights."
          ],
          source: { label: "Ministry of Home Affairs", url: "https://www.mha.gov.in/" },
          sections: [
            {
              heading: "Threat landscape",
              html: `<p>Internal security threats include terrorism, regional insurgencies, Left-wing extremism, organised crime, communal tension, narcotics trafficking and cyber attacks. Their causes are often social, economic and political as well as security-related.</p>
              <p>A comprehensive response combines intelligence, policing, development, legal accountability and community engagement. Excessive or indiscriminate force can deepen alienation and undermine long-term security. Civil liberties and security have to be balanced through law and oversight.</p>`
            },
            {
              heading: "Institutions and coordination",
              html: `<p>State police forces have primary jurisdiction over public order, supported by central agencies and intelligence organisations. Border-guarding forces and coastal security infrastructure protect national boundaries. Cyber security involves CERT-In, critical-sector agencies and private operators.</p>
              <p>Inter-agency coordination, modern equipment, training and data protection are essential. Development of remote regions, grievance redressal and transparent governance address underlying causes. Strategy should be measured by durable security and citizen trust, not only short-term operations.</p>`
            }
          ]
        },
        {
          id: "disaster-management",
          title: "Disaster Management in India",
          time: "10 min",
          level: "Core",
          summary: "India's disaster management framework emphasises prevention, mitigation, preparedness, response and recovery. The Disaster Management Act, 2005 created national, state and district institutions.",
          points: [
            "The National Disaster Management Authority is chaired by the Prime Minister.",
            "State and district authorities coordinate planning and response.",
            "Disaster risk reduction reduces vulnerability before an event occurs.",
            "Early warning, evacuation and community awareness save lives.",
            "Climate change is increasing the frequency of some extreme events."
          ],
          source: { label: "National Disaster Management Authority", url: "https://ndma.gov.in/" },
          sections: [
            {
              heading: "The DM framework",
              html: `<p>The Disaster Management Act, 2005 established the NDMA, National Executive Committee, State Disaster Management Authorities and District Disaster Management Authorities. The National Disaster Response Force supports specialised response, while state police, fire services, health workers and civil society play frontline roles.</p>
              <p>Disaster management covers both natural hazards—floods, cyclones, earthquakes, droughts, landslides and heatwaves—and human-made or biological events. Disaster risk is shaped by exposure, vulnerability and capacity, not only by the hazard itself.</p>`
            },
            {
              heading: "Preparedness and resilience",
              html: `<p>Preparedness includes risk mapping, early-warning systems, evacuation plans, stockpiles, drills and trained volunteers. Mitigation includes flood embankments, drainage, earthquake-resistant construction and land-use regulation. Recovery must restore livelihoods, not just physical assets.</p>
              <p>Community participation is essential, particularly for vulnerable groups such as women, children, older persons and people with disabilities. International frameworks such as the Sendai Framework for Disaster Risk Reduction emphasise understanding risk, strengthening governance and investing in resilience.</p>`
            }
          ]
        }
      ]
    }
  ];

  window.VC_NOTES = notes;
})();
