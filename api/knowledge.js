// Milr knowledge bank — verified Bangladesh chunks, server-side retrieval.
// Keyword matching BN/EN/Banglish; relevant chunks injected into system
// prompt by api/chat.js so the client prompt limit no longer caps knowledge.
// Add chunks here (id, topic, keywords, text, source). Fees/dates/rules
// marked CHECK must be confirmed on official site by the user.
const CHUNKS = [
 {
  "id": "gov-nid",
  "topic": "gov",
  "keywords": [
   "NID",
   "জাতীয় পরিচয়পত্র",
   "ভোটার আইডি",
   "সংশোধন",
   "correction",
   "হারানো কার্ড",
   "reissue",
   "nid card harale",
   "nid songshodhon"
  ],
  "text": "- Official portal: services.nidw.gov.bd (Election Commission NID Wing). Registered voters register an account there to apply for correction, address/voter-area change, reprint of lost card, download copy, and track application status. Corrections can also be filed at upazila/ thana/district election office or NID Registration Wing. - Helpline 105 (also +88 01708-501261), Sun–Thu 9am–5pm; email info@nidw.gov.bd. Expatriate applicants get verification codes by email. - Name/date-of-birth correction proof: SSC/equivalent certificate first; otherwise service book/MPO (govt employees) or attested passport, birth registration, driving licence, trade licence or marriage certificate. - Fees change: CHECK OFFICIAL fee calculator on the portal before paying; pay only through official channels (bKash/Nagad/Rocket Govt Fees). Never pay a broker, never share OTP/password.",
  "source": "https://sydney.mofa.gov.bd/pages/static-pages/national-identity-registration-nid-kr4j2g-69e5817e78cad8785864c514 (gov.bd consulate page listing portal/helpline); portal FAQ summaries checked Dec 2026."
 },
 {
  "id": "gov-birth-registration",
  "topic": "gov",
  "keywords": [
   "জন্ম নিবন্ধন",
   "birth certificate",
   "BDRIS",
   "১৭ ডিজিট",
   "jonmo nibondhon"
  ],
  "text": "- Official portal: bdris.gov.bd — apply online, print application, submit printout + original documents at chosen registrar office (Union Parishad / Pourashava / City Corporation / Cantonment Board / Bangladesh mission abroad). Process starts online, finishes at office. - Verify certificate: everify.bdris.gov.bd (17-digit number + date of birth). - Correction route exists on same portal; verify after receiving. - Fees (Births and Deaths Registration Rules 2018, reported consistently Dec 2026): free within 45 days of birth; Tk 25 (46 days–5 years); Tk 50 (after 5 years). CHECK OFFICIAL — payment method (online vs office) has changed at times, UNCERTAIN; confirm at registrar office. - Documents by age: within 45 days EPI card or hospital/discharge certificate; later EPI/vaccinator certificate; after 5 years exam certificate (PEC/JSC/SSC) or MBBS age certificate; parents' NID and address proof generally needed. Office may ask more.",
  "source": "bdris.gov.bd / everify.bdris.gov.bd as cited in Dec 2026 guides checked against official portal; fee rules 2018."
 },
 {
  "id": "gov-epassport",
  "topic": "gov",
  "keywords": [
   "পাসপোর্ট",
   "e-passport",
   "epassport",
   "পুলিশ ভেরিফিকেশন",
   "passport korbo"
  ],
  "text": "- Official portal: epassport.gov.bd only. Steps: Apply Online, choose district/police station (office assigned), create account (email, NID or birth registration, mobile), fill form exactly matching NID/BRC, pay fee via portal options, book biometric appointment, attend passport office in person for photo/fingerprints, collect from same office. - Police verification removed for e-passport by Home Ministry Security Services Division circular 18 Feb 2025; issued based on NID information (reported UNB/TBS). If office asks otherwise, check current circular. - Fees/times vary by pages (48/64), validity (5/10 years), speed (Regular/Express/Super Express): CHECK OFFICIAL fee page before paying; fees generally non-refundable, so check spelling against NID first. - Hotline 16445 (passport), 333 govt info. Never apply via Facebook page or look-alike site; never share password/OTP.",
  "source": "epassport.gov.bd instructions/fees as reported Dec 2026; UNB report on 18 Feb 2025 circular."
 },
 {
  "id": "gov-land-mutation",
  "topic": "gov",
  "keywords": [
   "নামজারি",
   "mutation",
   "খারিজ",
   "জমি",
   "খতিয়ান",
   "DCR",
   "AC Land",
   "namjari",
   "jomir namjari"
  ],
  "text": "- Mutation (namjari/kharij) = land office updates record of rights (khatian) to new owner after sale/gift/inheritance/decree. It is NOT deed registration (that is sub-registry); both steps matter. - Official portal: mutation.land.gov.bd. Register with NID + mobile, new application, enter mouza/khatian/dag exactly as deed + latest khatian, upload deed/khatian/khajna receipt/NID/photo, pay online, union land office report, AC (Land) hearing (notice by SMS), approval, pay remaining fee online, download QR-coded khatian + DCR. - Official fee total Tk 1,170 (Tk 70 at filing: 20 court + 50 notice; Tk 1,100 after approval: 1,000 record correction + 100 khatian), Ministry of Land citizen charter / Feb 2026 directive. Target 28 days for complete application. Land helpline 16122. CHECK OFFICIAL — rules/fees can change; confirm portal/AC Land office. Pay online only, no cash to brokers.",
  "source": "mutation.land.gov.bd; Ministry of Land citizen charter summaries checked Nov–Dec 2026."
 },
 {
  "id": "gov-egp-tender",
  "topic": "gov",
  "keywords": [
   "e-GP",
   "টেন্ডার",
   "tender",
   "সরকারি ক্রয়",
   "eprocure"
  ],
  "text": "- e-GP = national electronic Government Procurement portal, eprocure.gov.bd, owned/operated by Bangladesh Public Procurement Authority (BPPA), IME Division, Ministry of Planning. - Single online platform for public procurement: procuring entities publish tenders (IFT/REOI/RFP/RFQ), tenderers register, buy documents, submit bids, evaluation, contract award/management online. - Anyone can search/read tender notices without login; registration needed to buy documents and submit bid. Follow portal Help manuals (Bangla/English) for registration documents.",
  "source": "https://eprocure.gov.bd/aboutUs.jsp (official About e-GP)."
 },
 {
  "id": "gov-helplines",
  "topic": "gov",
  "keywords": [
   "জরুরি",
   "999",
   "333",
   "হেল্পলাইন",
   "ফায়ার সার্ভিস",
   "অ্যাম্বুলেন্স"
  ],
  "text": "- 999: National Emergency Service — police, fire service, ambulance; free, 24 hours. - 333: government information/services and complaints (09666789333 from landline/abroad). - 102 Fire Service; 109 violence against women/children; 1098 child helpline; 16263 Shasthyo Batayon health advice; 1090 disaster early warning. Numbers can change — in emergency call 999 first.",
  "source": "Bangladesh National Portal emergency hotlines as checked Oct–Nov 2026."
 },
 {
  "id": "education-boards",
  "topic": "education",
  "keywords": [
   "SSC",
   "HSC",
   "বোর্ড",
   "দাখিল",
   "আলিম",
   "vocational",
   "রেজাল্ট"
  ],
  "text": "- 11 education boards run SSC/HSC and equivalents: 9 general boards (Dhaka, Rajshahi, Cumilla, Jashore, Chattogram, Barishal, Sylhet, Dinajpur, Mymensingh) + Madrasah Education Board (Dakhil/Alim) + Technical Education Board (SSC/HSC Vocational, diploma/polytechnic). - SSC/Dakhil/SSC Vocational at end of class 10; HSC/Alim/HSC Vocational at end of class 12. Streams: general, madrasah, technical-vocational. - Results official: educationboardresults.gov.bd / eduboardresults.gov.bd. Exam dates/routines change yearly — CHECK OFFICIAL board notice, never guess dates.",
  "source": "BANBEIS Bangladesh Education Statistics 2025 summary; Wikipedia list of BISE boards."
 },
 {
  "id": "study-ssc-hsc-bcs",
  "topic": "study",
  "keywords": [
   "পড়াশোনা",
   "SSC প্রস্তুতি",
   "HSC প্রস্তুতি",
   "BCS",
   "MCQ",
   "bcs prostuti",
   "ssc prostuti"
  ],
  "text": "- Study method (general guidance): syllabus checklist, textbook first, board/past questions, timed model tests, revise after 1 day/1 week, weak-topic notebook, sleep before exam. Milr gives practice MCQ one at a time with explanation; if unsure of an answer, say so. - BCS (Bangladesh Public Service Commission, bpsc.gov.bd): preliminary = 200 MCQ, 200 marks, 2 hours, 0.50 deducted per wrong answer. 50th BCS distribution (BPSC syllabus Dec 2025): Bangla 30, English 30, Bangladesh affairs 25, International affairs 25, Geography/environment/ disaster 10, General science 15, Computer/IT 15, Mathematical reasoning 20, Mental ability 15, Ethics/values/good governance 15. Distribution can change per circular — CHECK OFFICIAL circular for the specific BCS; older cycles differed (Bangla/English 35 each).",
  "source": "Prothom Alo/bdnews24 reporting BPSC 50th BCS syllabus, Dec 2025."
 },
 {
  "id": "tangail-district",
  "topic": "tangail",
  "keywords": [
   "টাঙ্গাইল",
   "Tangail",
   "উপজেলা",
   "মধুপুর",
   "যমুনা সেতু",
   "টাঙ্গাইল শাড়ি",
   "tangail upazila koyti"
  ],
  "text": "- Tangail district, Dhaka Division, central Bangladesh, west bank flanked by Jamuna River. Area about 3,414 sq km. Population 4,037,316 (2022 Census). District website tangail.gov.bd. - 12 upazilas: Tangail Sadar, Sakhipur, Basail, Madhupur, Ghatail, Kalihati, Bhuapur, Delduar, Dhanbari, Gopalpur, Mirzapur, Nagarpur. - Rivers: Jamuna, Dhaleshwari, Jhenai/Jhinai, Bangshi, Louhajang/ Lohajang, Turag and others. - Famous: Tangail handloom saree (GI product of Bangladesh, recognised Feb 2024; weaving villages Pathrail/Delduar), Porabari chomchom sweet (GI), Madhupur pineapple (GI), Madhupur sal forest/National Park, Jamuna Bridge at Bhuapur linking to Sirajganj/north-west, zamindar houses (Mohera, Pakutia, Dhanbari), Atia Mosque.",
  "source": "https://en.wikipedia.org/wiki/Tangail_District (2022 Census figures); https://en.banglapedia.org/index.php/Tangail_District; Financial Express GI list; UNB Tangail saree GI Feb 2024."
 },
 {
  "id": "agriculture-rice",
  "topic": "agriculture",
  "keywords": [
   "ধান",
   "আমন",
   "বোরো",
   "আউশ",
   "কৃষি",
   "ফসল"
  ],
  "text": "- Bangladesh rice has three seasons: Boro (winter, irrigated, planted Dec–Jan, harvested Apr–May, largest production share), Aus (pre-monsoon, planted around Apr–May, harvested Aug–Sep), Aman (monsoon, planted around Jul–Sep, harvested Nov–Dec, largest area, mainly rainfed). Exact months vary by variety/region/year — for a specific crop problem advise local agriculture office/DAE, do not prescribe pesticide/fertiliser dosage from memory.",
  "source": "USDA FAS Grain and Feed reports on Bangladesh based on DAE data (2022, 2025, 2026); IRRI rice cropping patterns."
 },
 {
  "id": "health-general",
  "topic": "health",
  "keywords": [
   "স্বাস্থ্য",
   "খাবার",
   "ব্যায়াম",
   "ঘুম",
   "পানি"
  ],
  "text": "- General habits only, not diagnosis/prescription: WHO guidance — adults 150–300 min/week moderate activity (or 75–150 vigorous), children/youth 60 min/day; at least 400g fruit/vegetables daily; limit salt (<5g/day), free sugars and unhealthy fats; safe water, handwashing, cover food. Emergency: 999; health advice line 16263. Always end health answers with consult-a-doctor note.",
  "source": "WHO physical activity and healthy diet guidance summaries."
 },
 {
  "id": "daily-life-safety",
  "topic": "daily",
  "keywords": [
   "OTP",
   "প্রতারণা",
   "scam",
   "বিকাশ",
   "পাসওয়ার্ড",
   "নিরাপত্তা"
  ],
  "text": "- Never share OTP, PIN, password with anyone — bank/bKash/Nagad/govt office never asks. Beware fake lottery/prize, fake job, look-alike govt sites: type official .gov.bd address yourself. Keep documents (NID, birth certificate, certificates, deeds) scanned safely backed up; originals safe. For govt services pay only official fees through official channels, keep receipt/application number.",
  "source": ""
 },
 {
  "id": "tangail-polytechnic",
  "topic": "education",
  "keywords": [
   "টাঙ্গাইল পলিটেকনিক",
   "tangail polytechnic",
   "tangail polytech",
   "পলিটেকনিক টাঙ্গাইল"
  ],
  "text": "Tangail Polytechnic Institute: government institute, established 1991, Deula, Tangail-Mymensingh Road, Tangail 1900. 7 technologies: Electrical, Electronics, Computer, Construction, Telecommunication, Mechanical, Civil. Diploma in Engineering under BTEB; admission central online after SSC — CHECK official notice for dates/rules. Website tangail.polytech.gov.bd.",
  "source": "en/bn Wikipedia verified 2026-12-17"
 },
 {
  "id": "tangail-technical-school",
  "topic": "education",
  "keywords": [
   "টাঙ্গাইল সরকারি টেকনিক্যাল",
   "টাঙ্গাইল টেকনিক্যাল স্কুল",
   "tangail technical school",
   "tangail govt technical",
   "tangail government technical",
   "tsc.tangail",
   "tangailtsc",
   "133685",
   "১৩৩৬৮৫",
   "54029",
   "tangail tsc",
   "টাঙ্গাইল টিএসসি"
  ],
  "text": "Tangail Government Technical School and College (টাঙ্গাইল সরকারি টেকনিক্যাল স্কুল ও কলেজ) — VERIFIED profile, answer institution questions in this structure (table: name/type/district/upazila/address/EIIN/code/postcode, then classes, admission, official site, sources; any field not here = say plainly it could not be confirmed, never fill from another institution): Type: government technical school and college, co-education, under Directorate of Technical Education (DTE) / Bangladesh Technical Education Board (BTEB). District: Tangail. Upazila: Tangail Sadar. Address: Bajitpur Road, Adi Tangail, Tangail Sadar, Tangail 1900. EIIN: 133685. BTEB institute code: 54029. Postcode: 1900. Official websites: tsc.tangail.gov.bd and tangailtsc.gov.bd. Classes/courses: JSC (Vocational), SSC (Vocational) and HSC (Vocational) — general education with vocational/technical subjects under BTEB. Admission is reported in classes 6, 7, 8, 9 and 11 subject to vacant seats at the board-fixed time — CHECK the current official admission notice for dates, seats, trades and fees; do not invent them. Establishment year and current trades/contact numbers: not verified here — say so plainly and point to the official site. It is NOT Tangail Polytechnic Institute (tangail.polytech.gov.bd, established 1991, Deula, 7 diploma technologies) and NOT Textile Institute Tangail or Tangail Technical Training Centre — never use their facts for this school.",
  "source": "EIIN 133685 + Bajitpur Road/Adi Tangail/Ward 12: locator.eduportalbd.com/institutes/?ins=133685 (BANBEIS-register directory) and bn.wikipedia govt TSC list (EIIN 133685, tangailtsc.gov.bd); BTEB institute code 54029 + address Adi Tangail, Bajitpur Road: btebcbt.gov.bd institute list; classes JSC/SSC/HSC (Voc) + admission classes 6/7/8/9/11 subject to seats: institution description via Instagram location page — CHECK official notice. Researched/verified 2026-12-17."
 },
 {
  "id": "bd-history-language-movement",
  "keywords": [
   "ভাষা আন্দোলন",
   "একুশে ফেব্রুয়ারি",
   "শহীদ দিবস",
   "language movement",
   "Ekushey February",
   "21 February 1952",
   "bhasha andolon",
   "ekushe february",
   "shohid dibosh",
   "আন্তর্জাতিক মাতৃভাষা দিবস"
  ],
  "source": "https://en.banglapedia.org/index.php/Language_Movement",
  "text": "The Language Movement (ভাষা আন্দোলন) demanded Bangla as a state language of Pakistan. It began in 1948 and reached its climax on 21 February 1952, when police in Dhaka fired on students defying a ban on gatherings; Rafiq Uddin Ahmed, Abdul Jabbar and Abul Barkat were fatally wounded, and Abdus Salam died later. Bangla was later recognised as a state language. UNESCO proclaimed 21 February International Mother Language Day on 17 November 1999.",
  "topic": "Bangladesh history: Language Movement and Ekushey February"
 },
 {
  "id": "bd-history-liberation-war",
  "keywords": [
   "মুক্তিযুদ্ধ",
   "স্বাধীনতা যুদ্ধ",
   "১৯৭১",
   "liberation war",
   "mukti juddho",
   "muktijuddho",
   "1971 war",
   "মুক্তিবাহিনী",
   "Mukti Bahini",
   "Operation Searchlight",
   "অপারেশন সার্চলাইট"
  ],
  "source": "https://en.wikipedia.org/wiki/Bangladeshi_Independence_Day",
  "text": "The Bangladesh Liberation War (মুক্তিযুদ্ধ) lasted from 26 March to 16 December 1971. It began after the Pakistan Army launched Operation Searchlight on the night of 25 March 1971 against people in East Pakistan. Bengali freedom fighters organised as the Mukti Bahini, later supported by India. On 16 December 1971 Pakistani forces surrendered in Dhaka, ending the nine-month war and establishing independent Bangladesh. 16 December is Victory Day (বিজয় দিবস).",
  "topic": "Bangladesh history: Liberation War 1971"
 },
 {
  "id": "bd-history-independence-key-dates",
  "keywords": [
   "স্বাধীনতা দিবস",
   "বিজয় দিবস",
   "২৬ মার্চ",
   "১৬ ডিসেম্বর",
   "independence day Bangladesh",
   "victory day",
   "26 March",
   "16 December",
   "shadhinota dibosh",
   "bijoy dibosh",
   "স্বাধীনতার ঘোষণা"
  ],
  "source": "https://en.banglapedia.org/index.php/Mujibnagar_Government",
  "text": "Key dates: 21 February 1952 Language Movement martyrs; February 1966 Six-Point programme; 7 March 1971 Sheikh Mujibur Rahman's Race Course speech in Dhaka; night of 25 March 1971 Operation Searchlight; 26 March 1971 declaration of independence, observed as Independence Day; 17 April 1971 Mujibnagar government oath; 16 December 1971 surrender in Dhaka, observed as Victory Day. Do not confuse 26 March (declaration) with 16 December (final victory).",
  "topic": "Bangladesh history: independence and key dates"
 },
 {
  "id": "bd-history-six-point-mujibnagar",
  "keywords": [
   "ছয় দফা",
   "৭ মার্চের ভাষণ",
   "মুজিবনগর সরকার",
   "six point",
   "chhoy dofa",
   "7 March speech",
   "shat marcher bhashon",
   "Mujibnagar",
   "mujibnagar sarkar",
   "তাজউদ্দীন আহমদ",
   "Tajuddin Ahmad"
  ],
  "source": "https://en.banglapedia.org/index.php/Mujibnagar_Government",
  "text": "In February 1966 Sheikh Mujibur Rahman presented the Six-Point programme at Lahore, demanding wide autonomy for East Pakistan. On 7 March 1971 he addressed a huge crowd at Dhaka's Race Course, urging preparation for struggle for freedom. The Provisional Government of Bangladesh was formed on 10 April 1971 and took oath on 17 April at Baidyanathtala in Meherpur, renamed Mujibnagar, with Mujib as president in absentia and Tajuddin Ahmad as prime minister.",
  "topic": "Bangladesh history: Six Points, 7 March speech and Mujibnagar government"
 },
 {
  "id": "bd-geography-overview",
  "keywords": [
   "বাংলাদেশের ভূগোল",
   "রাজধানী ঢাকা",
   "আয়তন",
   "Bangladesh geography",
   "capital Dhaka",
   "area 147570",
   "bangladesher bhugol",
   "rajdhani dhaka",
   "বঙ্গোপসাগর",
   "Bay of Bengal"
  ],
  "source": "https://en.banglapedia.org/index.php?title=Bangladesh_Geography",
  "text": "Bangladesh is in South Asia, covering 147,570 sq km. Its capital and largest city is Dhaka. India borders it to the west, north and east, Myanmar to the southeast, and the Bay of Bengal lies to the south. Most of the country is a low-lying alluvial delta formed by the Ganges-Padma, Brahmaputra-Jamuna and Meghna rivers, described as the great combined Ganges-Brahmaputra-Meghna delta, crisscrossed by many rivers and streams.",
  "topic": "Bangladesh geography: location, area and capital"
 },
 {
  "id": "bd-geography-divisions-districts",
  "keywords": [
   "বিভাগ",
   "জেলা",
   "৮ বিভাগ",
   "৬৪ জেলা",
   "divisions Bangladesh",
   "districts Bangladesh",
   "bibhag",
   "jela",
   "koita bibhag",
   "koita jela",
   "ঢাকা বিভাগ",
   "ময়মনসিংহ বিভাগ"
  ],
  "source": "https://en.wikipedia.org/wiki/Divisions_of_Bangladesh",
  "text": "Bangladesh has 8 divisions and 64 districts (জেলা). The divisions are Dhaka, Chattogram, Rajshahi, Khulna, Barishal, Sylhet, Rangpur and Mymensingh. Dhaka Division has the most districts, 13, including Dhaka, Gazipur, Narayanganj and Tangail. Chattogram has 11, Khulna 10, Rajshahi and Rangpur 8 each, Barishal 6, and Sylhet and Mymensingh 4 each. Mymensingh is the newest division, formed in 2015 from districts of Dhaka Division.",
  "topic": "Bangladesh geography: divisions and districts"
 },
 {
  "id": "bd-geography-rivers",
  "keywords": [
   "নদী",
   "পদ্মা",
   "যমুনা",
   "মেঘনা",
   "ব্রহ্মপুত্র",
   "rivers of Bangladesh",
   "Padma",
   "Jamuna",
   "Meghna",
   "Brahmaputra",
   "nodi",
   "podda nodi",
   "jomuna nodi",
   "কর্ণফুলী",
   "Karnafuli"
  ],
  "source": "https://en.banglapedia.org/index.php?title=River_and_Drainage_System",
  "text": "Bangladesh has four major river systems: Brahmaputra-Jamuna, Ganges-Padma, Surma-Meghna and the Chattogram region system, whose main river is the Karnafuli. The Ganges becomes the Padma in Bangladesh; the Brahmaputra's main channel becomes the Jamuna. The Jamuna meets the Ganges/Padma near Goalandaghat, the Padma joins the Meghna at Chandpur, and the combined flow reaches the Bay of Bengal. River counts vary by source, so avoid one exact total.",
  "topic": "Bangladesh geography: major rivers"
 },
 {
  "id": "bd-geography-sundarbans-coxsbazar",
  "keywords": [
   "সুন্দরবন",
   "কক্সবাজার",
   "সমুদ্র সৈকত",
   "Sundarbans",
   "Cox's Bazar",
   "shundorbon",
   "cox bazar",
   "shomudro shoikot",
   "রয়েল বেঙ্গল টাইগার",
   "Royal Bengal tiger",
   "mangrove"
  ],
  "source": "https://en.banglapedia.org/index.php?title=Bangladesh_Geography",
  "text": "The Sundarbans in southwest Bangladesh is a huge mangrove forest, shared with India, described as the world's largest mangrove forest and home of the Royal Bengal tiger. Cox's Bazar on the Bay of Bengal has an unbroken sandy beach about 120 km long from Cox's Bazar to Teknaf, described in Banglapedia and government material as the world's longest unbroken beach. Both are major natural landmarks and tourist places of Bangladesh.",
  "topic": "Bangladesh geography: Sundarbans and Cox's Bazar"
 },
 {
  "id": "bd-people-sheikh-mujibur-rahman",
  "keywords": [
   "শেখ মুজিবুর রহমান",
   "বঙ্গবন্ধু",
   "জাতির পিতা",
   "Sheikh Mujibur Rahman",
   "Bangabandhu",
   "bongobondhu",
   "jatir pita",
   "father of the nation",
   "টুঙ্গিপাড়া",
   "Tungipara"
  ],
  "source": "https://en.banglapedia.org/index.php/Rahman,_Bangabandhu_Sheikh_Mujibur",
  "text": "Bangabandhu Sheikh Mujibur Rahman (1920-1975) is regarded as Father of the Nation and first president of Bangladesh. He was born on 17 March 1920 in Tungipara, then under Gopalganj subdivision. He announced the Six-Point programme in 1966, received the title Bangabandhu (Friend of the Bengalis) in 1969, led the Awami League to victory in the December 1970 election, and was president in absentia during 1971. He was assassinated on 15 August 1975.",
  "topic": "Famous people: Sheikh Mujibur Rahman (Bangabandhu)"
 },
 {
  "id": "bd-people-nazrul-tagore",
  "keywords": [
   "কাজী নজরুল ইসলাম",
   "জাতীয় কবি",
   "রবীন্দ্রনাথ ঠাকুর",
   "আমার সোনার বাংলা",
   "Kazi Nazrul Islam",
   "national poet",
   "Rabindranath Tagore",
   "amar sonar bangla",
   "jatiyo kobi",
   "bidrohi kobi",
   "জাতীয় সংগীত"
  ],
  "source": "https://en.wikipedia.org/wiki/Kazi_Nazrul_Islam",
  "text": "Kazi Nazrul Islam (1899-1976), known as the Rebel Poet (বিদ্রোহী কবি), is Bangladesh's national poet; his revolutionary writing inspired resistance to injustice. Rabindranath Tagore (1861-1941) won the Nobel Prize in Literature in 1913, the first non-European to do so. Tagore wrote Amar Sonar Bangla, whose first ten lines were adopted as Bangladesh's national anthem; he also wrote India's national anthem, Jana Gana Mana.",
  "topic": "Famous people: Kazi Nazrul Islam and Rabindranath Tagore"
 },
 {
  "id": "bd-people-begum-rokeya",
  "keywords": [
   "বেগম রোকেয়া",
   "রোকেয়া সাখাওয়াত হোসেন",
   "সুলতানার স্বপ্ন",
   "Begum Rokeya",
   "Rokeya Sakhawat Hossain",
   "Sultana's Dream",
   "begum rokeya",
   "নারী শিক্ষা",
   "women education",
   "রোকেয়া দিবস"
  ],
  "source": "https://en.wikipedia.org/wiki/Begum_Rokeya",
  "text": "Begum Rokeya, full name Rokeya Sakhawat Hossain (1880-1932), was a writer, educationist and social reformer who pioneered awakening and education for Muslim women. Born on 9 December 1880 at Pairaband in Rangpur, she learned Bangla and English at home. She founded Sakhawat Memorial Girls' School, first in 1909 and then in Calcutta in 1911, and wrote works including Sultana's Dream. Bangladesh observes Rokeya Day on 9 December.",
  "topic": "Famous people: Begum Rokeya"
 },
 {
  "id": "bd-people-muhammad-yunus",
  "keywords": [
   "মুহাম্মদ ইউনূস",
   "ডক্টর ইউনূস",
   "গ্রামীণ ব্যাংক",
   "নোবেল পুরস্কার",
   "Muhammad Yunus",
   "Dr Yunus",
   "Grameen Bank",
   "Nobel Peace Prize",
   "yunus",
   "gramin bank",
   "ক্ষুদ্রঋণ",
   "microcredit"
  ],
  "source": "https://www.nobelprize.org/prizes/peace/2006/yunus/facts/",
  "text": "Muhammad Yunus, born 28 June 1940 in Chattogram (then Chittagong), founded Grameen Bank, established in 1983 to give poor people small loans on easy terms, known as microcredit. In 2006 Yunus and Grameen Bank jointly received the Nobel Peace Prize for efforts to create economic and social development from below. The Nobel citation recognised microcredit as an instrument in the struggle against poverty in Bangladesh and other countries.",
  "topic": "Famous people: Muhammad Yunus and Grameen Bank"
 },
 {
  "id": "life-govt-brta-driving-licence",
  "keywords": [
   "ড্রাইভিং লাইসেন্স",
   "শিক্ষানবিস লাইসেন্স",
   "বিআরটিএ",
   "driving licence",
   "learner licence",
   "BRTA",
   "BSP",
   "driving license fee",
   "gadi chalano license",
   "learner license koto taka",
   "smart card license"
  ],
  "source": "BRTA Service Portal https://bsp.brta.gov.bd (learner fee 518/748 BDT cross-checked in BRTA-based guides, Dec 2026); confirm smart-card fee shown in BSP before paying",
  "text": "বাংলাদেশে ড্রাইভিং লাইসেন্সের আবেদন BRTA Service Portal (bsp.brta.gov.bd)-এ NID, জন্মতারিখ ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলে করতে হয়। প্রথমে শিক্ষানবিস (learner) লাইসেন্স নিতে হয়, তারপর নির্ধারিত BRTA সার্কেল অফিসে লিখিত, মৌখিক ও ব্যবহারিক পরীক্ষা দিতে হয়; পাস করলে স্মার্ট কার্ড লাইসেন্সের জন্য আবেদন ও ফি দিতে হয়। শিক্ষানবিস ফি এক শ্রেণির জন্য (যেমন শুধু মোটরসাইকেল বা শুধু হালকা যান) ৫১৮ টাকা এবং দুই শ্রেণির জন্য ৭৪৮ টাকা (ভ্যাটসহ) বলে BRTA-ভিত্তিক তথ্যে পাওয়া যায়। স্মার্ট কার্ডের ফি অ-পেশাদার ও পেশাদার অনুযায়ী আলাদা এবং সময়ে সময়ে বদলায়, তাই পরিশোধের আগে BSP পোর্টালে নিজের আবেদনে দেখানো সঠিক অঙ্কটাই যাচাই করতে হবে; দালালের বলা অঙ্ক বিশ্বাস করা যাবে না। ফি অনলাইনে পরিশোধ করতে হয়। আবেদনের সময় ছবি, NID, মেডিকেল সনদসহ পোর্টালে চাওয়া কাগজপত্র লাগতে পারে।",
  "topic": "সরকারি সেবা: BRTA ড্রাইভিং লাইসেন্স"
 },
 {
  "id": "life-govt-trade-licence",
  "keywords": [
   "ট্রেড লাইসেন্স",
   "ব্যবসার লাইসেন্স",
   "সিটি কর্পোরেশন",
   "পৌরসভা",
   "ইউনিয়ন পরিষদ",
   "trade licence",
   "trade license",
   "business license",
   "e-trade licence",
   "dokane license",
   "bebsha license",
   "trade license renewal"
  ],
  "source": "DNCC e-Revenue erevenue.dncc.gov.bd; national e-Trade License portal etradelicense.gov.bd; City Corporation Model Tax Schedule 2016 (fee varies by category/authority)",
  "text": "ট্রেড লাইসেন্স দেয় ব্যবসার ঠিকানা অনুযায়ী সংশ্লিষ্ট সিটি কর্পোরেশন, পৌরসভা বা ইউনিয়ন পরিষদ। ঢাকাসহ অনেক জায়গায় অনলাইনে আবেদন করা যায় (যেমন DNCC-এর e-Revenue পোর্টাল erevenue.dncc.gov.bd এবং জাতীয় e-Trade License পোর্টাল etradelicense.gov.bd), অন্য এলাকায় স্থানীয় কর্তৃপক্ষের অফিস বা তাদের ওয়েবসাইটে আবেদন করতে হয়। সাধারণত মালিকের NID, ছবি, e-TIN, দোকান/অফিসের ভাড়ার চুক্তি বা মালিকানার প্রমাণ এবং হোল্ডিং ট্যাক্সের রসিদ লাগে; কোম্পানির ক্ষেত্রে নিগম সনদসহ অতিরিক্ত কাগজ লাগে। ফি সারা দেশে এক নয়—ব্যবসার ধরন ও কর্তৃপক্ষের তফসিল অনুযায়ী বদলায় এবং এর সঙ্গে ভ্যাট ও অন্যান্য কর যুক্ত হতে পারে, তাই নিজের এলাকার অফিসিয়াল পোর্টালে দেখানো অঙ্ক যাচাই করতে হবে। লাইসেন্স সাধারণত এক অর্থবছরের (১ জুলাই–৩০ জুন) জন্য হয় এবং প্রতি বছর নবায়ন করতে হয়। শুধু .gov.bd ঠিকানার অফিসিয়াল পোর্টাল ব্যবহার করতে হবে, ভুয়া কপি সাইট থেকে সাবধান।",
  "topic": "সরকারি সেবা: ট্রেড লাইসেন্স"
 },
 {
  "id": "life-govt-etin-tax",
  "keywords": [
   "ই-টিন",
   "টিন সার্টিফিকেট",
   "আয়কর",
   "এনবিআর",
   "e-TIN",
   "TIN certificate",
   "NBR",
   "income tax",
   "tax return",
   "etin kivabe khulbo",
   "tin number",
   "আয়কর রিটার্ন"
  ],
  "source": "NBR e-TIN portal https://secure.incometax.gov.bd and e-Return etaxnbr.gov.bd (nbr.gov.bd); registration free, 12-digit TIN",
  "text": "e-TIN হলো জাতীয় রাজস্ব বোর্ড (NBR) দেওয়া ১২ অঙ্কের করদাতা শনাক্তকরণ নম্বর। ব্যক্তিগত e-TIN অনলাইনে সম্পূর্ণ বিনামূল্যে পাওয়া যায়: অফিসিয়াল পোর্টাল secure.incometax.gov.bd-এ মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলে, NID নম্বর ও জন্মতারিখ দিয়ে আবেদন করলে সিস্টেম নির্বাচন কমিশনের তথ্যের সঙ্গে মিলিয়ে সঙ্গে সঙ্গে e-TIN সনদ (PDF) দেয়। মোবাইল নম্বরটি নিজের NID-এর বিপরীতে নিবন্ধিত হলে OTP পেতে সুবিধা হয়। e-TIN থাকা মানেই সবসময় কর দিতে হবে এমন নয়; আয় করমুক্ত সীমার বেশি হলে বা আইনে বাধ্যতামূলক হলে আয়কর রিটার্ন জমা দিতে হয়, যা অনলাইনে etaxnbr.gov.bd-এর মাধ্যমে করা যায়। করের হার, করমুক্ত সীমা ও রিটার্নের শেষ তারিখ প্রতি বাজেটে বদলাতে পারে, তাই NBR-এর ওয়েবসাইট (nbr.gov.bd) বা কর উপদেষ্টার কাছে হালনাগাদ নিয়ম যাচাই করতে হবে। কেউ e-TIN খুলে দেওয়ার জন্য টাকা চাইলে সাবধান—সরকারি ফি নেই।",
  "topic": "সরকারি সেবা: e-TIN ও আয়কর"
 },
 {
  "id": "life-govt-land-khajna",
  "keywords": [
   "খাজনা",
   "ভূমি উন্নয়ন কর",
   "দাখিলা",
   "খতিয়ান",
   "হোল্ডিং",
   "land tax",
   "khajna",
   "ldtax",
   "dakhila",
   "jomir khajna online",
   "khajna kivabe dibo"
  ],
  "source": "Ministry of Land land development tax portal https://ldtax.gov.bd / land.gov.bd; Land Development Tax Act 2023 (tax year 1 July-30 June); helpline 16122",
  "text": "জমির খাজনার সরকারি নাম ভূমি উন্নয়ন কর, যা এখন অনলাইনে ভূমি মন্ত্রণালয়ের পোর্টাল ldtax.gov.bd-এ (land.gov.bd থেকেও যাওয়া যায়) পরিশোধ করা হয়; ভূমি অফিসে নগদ টাকা নেওয়া হয় না। ধাপগুলো হলো: মোবাইল নম্বর, NID ও জন্মতারিখ দিয়ে নাগরিক নিবন্ধন করা, জেলা-উপজেলা-মৌজা ও খতিয়ান নম্বর দিয়ে হোল্ডিং যোগ করা, ইউনিয়ন ভূমি অফিস হোল্ডিং অনুমোদন করলে দাবির পরিমাণ দেখে বিকাশ/নগদ/রকেট/কার্ডসহ পোর্টালের মাধ্যমে টাকা দেওয়া, তারপর QR কোডসহ অনলাইন দাখিলা ডাউনলোড করে সংরক্ষণ করা। করবছর ১ জুলাই থেকে ৩০ জুন; চলতি বছরের কর ৩০ জুনের মধ্যে দিলে জরিমানা এড়ানো যায়। দাবির পরিমাণ বা জমির তথ্য ভুল মনে হলে টাকা দেওয়ার আগেই আপত্তি জানাতে হয়। সাহায্যের জন্য ভূমি সেবা হটলাইন ১৬১২২।",
  "topic": "সরকারি সেবা: জমির খাজনা (ভূমি উন্নয়ন কর)"
 },
 {
  "id": "life-govt-birth-death-registration",
  "keywords": [
   "জন্ম নিবন্ধন",
   "জন্ম সনদ",
   "মৃত্যু নিবন্ধন",
   "মৃত্যু সনদ",
   "birth registration",
   "birth certificate",
   "death registration",
   "bdris",
   "jonmo nibondhon",
   "jonmo sonod fee"
  ],
  "source": "BDRIS https://bdris.gov.bd and everify.bdris.gov.bd; fee schedule on gov.bd local authority pages (Cumilla City Corporation cocc.portal.gov.bd): free within 45 days, 25 BDT up to 5 years, 50 BDT after",
  "text": "জন্ম ও মৃত্যু নিবন্ধন হয় সরকারি BDRIS সিস্টেমে (bdris.gov.bd); অনলাইনে আবেদন করে প্রিন্ট/আবেদন নম্বর ও প্রয়োজনীয় কাগজপত্র নিয়ে সংশ্লিষ্ট ইউনিয়ন পরিষদ, পৌরসভা, সিটি কর্পোরেশন বা ক্যান্টনমেন্ট বোর্ডের নিবন্ধকের অফিসে যেতে হয়। জন্ম বা মৃত্যুর ৪৫ দিনের মধ্যে নিবন্ধন সম্পূর্ণ বিনামূল্যে। ৪৫ দিনের পর থেকে ৫ বছর পর্যন্ত সরকারি ফি ২৫ টাকা এবং ৫ বছরের পর ৫০ টাকা (বিদেশ থেকে আবেদনে ১ মার্কিন ডলার)। জন্ম নিবন্ধন সনদ বয়স প্রমাণের মূল দলিল—স্কুলে ভর্তি, পাসপোর্ট, NID, ভোটার তালিকাসহ অনেক কাজে লাগে, তাই শিশুর জন্মের পরপরই নিবন্ধন করা উচিত। মৃত্যু নিবন্ধনের জন্য মৃত ব্যক্তির জন্ম নিবন্ধন/NID এবং হাসপাতাল/চিকিৎসক বা কবরস্থান/শ্মশানের মৃত্যুর প্রমাণ লাগতে পারে। সনদ যাচাই করা যায় everify.bdris.gov.bd-এ। অফিসে সরকারি ফির বেশি টাকা চাইলে রসিদ চাইতে হবে।",
  "topic": "সরকারি সেবা: জন্ম ও মৃত্যু নিবন্ধন"
 },
 {
  "id": "life-govt-voter-nid",
  "keywords": [
   "নতুন ভোটার",
   "ভোটার নিবন্ধন",
   "জাতীয় পরিচয়পত্র",
   "এনআইডি",
   "নির্বাচন কমিশন",
   "new voter",
   "NID card",
   "voter registration",
   "nidw",
   "voter hobo kivabe",
   "nid card fee"
  ],
  "source": "Election Commission NID service portal https://services.nidw.gov.bd (ec.gov.bd); age 18, Form-2, biometrics at upazila/thana election office, first NID free, helpline 105",
  "text": "বাংলাদেশি নাগরিকের বয়স ১৮ বছর পূর্ণ হলে ভোটার হিসেবে নিবন্ধন করে জাতীয় পরিচয়পত্র (NID) পাওয়া যায়; ভোটার নিবন্ধন আর NID একই প্রক্রিয়া। আবেদন শুরু হয় নির্বাচন কমিশনের NID সেবা পোর্টাল services.nidw.gov.bd-এ নতুন নিবন্ধন ফরম পূরণ করে; ফরমের প্রিন্ট ও কাগজপত্র নিয়ে উপজেলা বা থানা নির্বাচন অফিসে গিয়ে ছবি, আঙুলের ছাপ ও চোখের আইরিস (বায়োমেট্রিক) দিতে হয়। সাধারণত অনলাইন জন্ম নিবন্ধন সনদ, SSC/সমমানের সনদ (থাকলে), ঠিকানার প্রমাণ (বিদ্যুৎ বিল/ভাড়ার রসিদ/হোল্ডিং ট্যাক্স রসিদ) এবং বাবা-মায়ের NID-এর কপি লাগে। প্রথমবার ভোটার নিবন্ধন ও NID বিনামূল্যে। আগে নিবন্ধিত হয়ে থাকলে আবার আবেদন করা যাবে না—দ্বৈত নিবন্ধন শাস্তিযোগ্য। নিবন্ধন শেষ হলে SMS আসে এবং পোর্টাল থেকে অনলাইন NID কপি ডাউনলোড করা যায়। সাহায্যের জন্য নির্বাচন কমিশনের হেল্পলাইন ১০৫।",
  "topic": "সরকারি সেবা: নতুন ভোটার ও NID"
 },
 {
  "id": "life-education-system-structure",
  "keywords": [
   "শিক্ষাব্যবস্থা",
   "প্রাথমিক শিক্ষা",
   "মাধ্যমিক",
   "উচ্চমাধ্যমিক",
   "এসএসসি",
   "এইচএসসি",
   "education system Bangladesh",
   "primary secondary",
   "SSC HSC",
   "shikkha bebostha",
   "class 1 to 12"
  ],
  "source": "Ministry of Education / BANBEIS Bangladesh Education Statistics (structure 1-5, 6-8, 9-10 SSC, 11-12 HSC; 11 boards incl. madrasah and technical)",
  "text": "বাংলাদেশের সাধারণ শিক্ষার ধাপ হলো: প্রাক-প্রাথমিক (৫+ বছর বয়সে), প্রাথমিক ১ম–৫ম শ্রেণি, নিম্নমাধ্যমিক ৬ষ্ঠ–৮ম শ্রেণি, মাধ্যমিক ৯ম–১০ম শ্রেণি (শেষে SSC পরীক্ষা), উচ্চমাধ্যমিক ১১শ–১২শ শ্রেণি (শেষে HSC পরীক্ষা), তারপর বিশ্ববিদ্যালয়/কলেজে স্নাতক ও স্নাতকোত্তর। এর পাশাপাশি মাদরাসা ধারা (ইবতেদায়ি, দাখিল, আলিম, ফাজিল, কামিল) এবং কারিগরি-বৃত্তিমূলক ধারা আছে। প্রাথমিক শিক্ষা দেখে প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়, আর মাধ্যমিক থেকে উচ্চশিক্ষা, মাদরাসা ও কারিগরি শিক্ষা দেখে শিক্ষা মন্ত্রণালয়। SSC ও HSC পরীক্ষা নেয় শিক্ষা বোর্ডগুলো (সাধারণ বোর্ড, মাদরাসা বোর্ড ও কারিগরি বোর্ড মিলিয়ে ১১টি বোর্ড)। পাঠ্যক্রম ও পাঠ্যবই তৈরি করে NCTB। SSC-র পর কলেজে একাদশ শ্রেণি বা পলিটেকনিকে ডিপ্লোমা—দুই পথই খোলা; HSC-র পর বিশ্ববিদ্যালয়ে ভর্তি হওয়া যায়।",
  "topic": "শিক্ষা: বাংলাদেশের শিক্ষাব্যবস্থার ধাপ"
 },
 {
  "id": "life-education-xi-admission",
  "keywords": [
   "একাদশ শ্রেণি ভর্তি",
   "কলেজ ভর্তি",
   "এইচএসসি ভর্তি",
   "XI class admission",
   "college admission",
   "xiclassadmission",
   "ssc er por college vorti",
   "ekadosh vorti"
  ],
  "source": "Ministry of Education XI class admission portal https://xiclassadmission.gov.bd; 2026-27 policy: no admission test, merit on SSC result, application fee 220 BDT",
  "text": "SSC বা সমমান পাসের পর একাদশ শ্রেণিতে (HSC প্রথম বর্ষ) ভর্তি সারা দেশে একটিমাত্র অফিসিয়াল ওয়েবসাইট xiclassadmission.gov.bd দিয়ে অনলাইনে হয়; কোনো ভর্তি পরীক্ষা নেই, SSC ফলাফলের মেধার ভিত্তিতে কলেজ পাওয়া যায়। আবেদনে SSC রোল, রেজিস্ট্রেশন নম্বর, বোর্ড, পাসের বছর ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলে পছন্দের কলেজের তালিকা দিতে হয় এবং অনলাইনে আবেদন ফি পরিশোধ করতে হয় (২০২৬-২৭ শিক্ষাবর্ষে আবেদন ফি ছিল ২২০ টাকা)। মেধাতালিকা প্রকাশের পর নির্ধারিত সময়ে নিশ্চায়ন ফি দিয়ে ভর্তি নিশ্চিত করতে হয়, নইলে আসন বাতিল হয়ে যায়। আবেদনের তারিখ প্রতি বছর SSC ফলের পর শিক্ষা মন্ত্রণালয়ের ভর্তি নীতিমালায় ঘোষণা করা হয়, তাই শুধু xiclassadmission.gov.bd-এর নোটিশ দেখে আবেদন করতে হবে; একই রকম দেখতে ভুয়া ওয়েবসাইটে টাকা দেওয়া যাবে না।",
  "topic": "শিক্ষা: একাদশ শ্রেণিতে ভর্তি (SSC-র পর)"
 },
 {
  "id": "life-education-polytechnic-bteb",
  "keywords": [
   "পলিটেকনিক",
   "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং",
   "কারিগরি শিক্ষা বোর্ড",
   "polytechnic admission",
   "diploma engineering",
   "BTEB",
   "btebadmission",
   "polytechnic vorti",
   "diploma vorti joggota"
  ],
  "source": "Bangladesh Technical Education Board https://bteb.gov.bd and admission portal https://btebadmission.gov.bd; 2026-27 policy (4-year diploma after SSC, engineering GPA 3.00)",
  "text": "SSC বা সমমান পাসের পর সরকারি ও বেসরকারি পলিটেকনিক ইনস্টিটিউটে ৪ বছর মেয়াদি ডিপ্লোমা (ইঞ্জিনিয়ারিং, টেক্সটাইল, কৃষি, মেরিনসহ বিভিন্ন টেকনোলজি) পড়া যায়। ভর্তি হয় বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) কেন্দ্রীয় অনলাইন ব্যবস্থায় btebadmission.gov.bd ওয়েবসাইটে: SSC বোর্ড, রোল, রেজিস্ট্রেশন ও পাসের বছর দিয়ে আবেদন করে পছন্দের ইনস্টিটিউট, শিফট ও টেকনোলজির তালিকা দিতে হয়। যোগ্যতা প্রোগ্রাম অনুযায়ী আলাদা; যেমন ২০২৬-২৭ শিক্ষাবর্ষে সরকারি ডিপ্লোমা ইন ইঞ্জিনিয়ারিংয়ে ন্যূনতম GPA ৩.০০ লেগেছিল এবং সরকারি প্রতিষ্ঠানে ভর্তি পরীক্ষা হয়েছিল। আবেদনের তারিখ, ফি, GPA শর্ত ও পরীক্ষার নিয়ম প্রতি বছর BTEB-এর ভর্তি নীতিমালায় বদলাতে পারে, তাই আবেদনের আগে bteb.gov.bd ও btebadmission.gov.bd-এর সর্বশেষ বিজ্ঞপ্তি দেখতে হবে। ডিপ্লোমা শেষে চাকরির পাশাপাশি প্রকৌশল বিশ্ববিদ্যালয়ে উচ্চশিক্ষার পথও থাকে।",
  "topic": "শিক্ষা: পলিটেকনিক ও BTEB ডিপ্লোমা ভর্তি"
 },
 {
  "id": "life-education-university-gst-admission",
  "keywords": [
   "বিশ্ববিদ্যালয় ভর্তি",
   "গুচ্ছ ভর্তি",
   "জিএসটি",
   "university admission",
   "GST cluster",
   "gstadmission",
   "biswabidyaloy vorti",
   "guccho vorti",
   "HSC er por vorti"
  ],
  "source": "GST integrated admission portal https://gstadmission.ac.bd; 2026-27 circular/revised notice (application 15 Dec 2026-15 Jan 2027, unit GPA rules)",
  "text": "HSC পাসের পর পাবলিক বিশ্ববিদ্যালয়ে ভর্তির একটি বড় পথ হলো GST (General, Science and Technology) গুচ্ছভিত্তিক সমন্বিত ভর্তি পরীক্ষা, যেখানে একটি পরীক্ষা দিয়েই অনেকগুলো পাবলিক বিশ্ববিদ্যালয়ে আবেদন করা যায়; আবেদন হয় অফিসিয়াল ওয়েবসাইট gstadmission.ac.bd-এ। ইউনিট HSC-র বিভাগ অনুযায়ী: A ইউনিট বিজ্ঞান, B ইউনিট মানবিক, C ইউনিট ব্যবসায় শিক্ষা। ২০২৬-২৭ শিক্ষাবর্ষে আবেদন চলেছে ১৫ ডিসেম্বর ২০২৬ থেকে ১৫ জানুয়ারি ২০২৭ পর্যন্ত; যোগ্যতায় SSC ও HSC-তে ন্যূনতম GPA লেগেছে (A ইউনিটে প্রতিটিতে ৩.০০ ও মোট ৬.৫০; B ও C ইউনিটে প্রতিটিতে ২.৭৫ ও মোট ৬.০০, চতুর্থ বিষয়সহ)। তারিখ, ফি ও GPA শর্ত প্রতি বছর বদলায় এবং মাঝপথে সংশোধনীও আসতে পারে, তাই আবেদন ও টাকা দেওয়ার আগে gstadmission.ac.bd-এর সর্বশেষ নোটিশ যাচাই করতে হবে। এ ছাড়া ঢাকা বিশ্ববিদ্যালয়সহ কিছু বিশ্ববিদ্যালয়ের নিজস্ব ভর্তি পরীক্ষা এবং জাতীয় বিশ্ববিদ্যালয়ের অধীনে কলেজে অনার্স ভর্তির আলাদা ব্যবস্থা আছে।",
  "topic": "শিক্ষা: বিশ্ববিদ্যালয় ভর্তি ও GST গুচ্ছ"
 },
 {
  "id": "life-health-where-to-get-care",
  "keywords": [
   "স্বাস্থ্য বাতায়ন",
   "কমিউনিটি ক্লিনিক",
   "উপজেলা স্বাস্থ্য কমপ্লেক্স",
   "সরকারি হাসপাতাল",
   "Shastho Batayon 16263",
   "community clinic",
   "upazila health complex",
   "doctor helpline",
   "chikitsha kothay pabo",
   "jor hole ki korbo"
  ],
  "source": "DGHS Shastho Batayon 16263 (resumed 10 Dec 2026 after suspension, reported by bdnews24/Financial Express); emergency 999",
  "text": "অসুস্থ হলে প্রথমে কাছের কমিউনিটি ক্লিনিক বা ইউনিয়ন স্বাস্থ্যকেন্দ্রে প্রাথমিক চিকিৎসা, টিকা ও পরিবার পরিকল্পনা সেবা পাওয়া যায়; বেশি প্রয়োজনে উপজেলা স্বাস্থ্য কমপ্লেক্স, তারপর জেলা হাসপাতাল বা মেডিকেল কলেজ হাসপাতালে যেতে হয়। ফোনে চিকিৎসকের পরামর্শের জন্য সরকারি স্বাস্থ্য বাতায়ন হেল্পলাইন ১৬২৬৩ বিনামূল্যে ২৪ ঘণ্টা চালু আছে (২০২৬ সালের নভেম্বরে কিছুদিন বন্ধ থাকার পর ডিসেম্বরে আবার চালু হয়েছে); সেখান থেকে বাসায় কী করা যাবে আর কখন হাসপাতালে যেতে হবে তা জানা যায়। জরুরি অবস্থায় (যেমন অজ্ঞান হওয়া, শ্বাসকষ্ট, বুকে ব্যথা, বেশি রক্তপাত) দেরি না করে নিকটস্থ হাসপাতালে যেতে হবে বা জাতীয় জরুরি সেবা ৯৯৯-এ কল করতে হবে। Milr সাধারণ তথ্য দিতে পারে, কিন্তু রোগ নির্ণয় বা ওষুধের ডোজের জন্য অবশ্যই নিবন্ধিত চিকিৎসকের পরামর্শ নিতে হবে; নিজে নিজে অ্যান্টিবায়োটিক খাওয়া উচিত নয়।",
  "topic": "স্বাস্থ্য: কোথায় চিকিৎসা পাবেন ও স্বাস্থ্য বাতায়ন ১৬২৬৩"
 },
 {
  "id": "life-health-epi-vaccination",
  "keywords": [
   "শিশুর টিকা",
   "ইপিআই",
   "টিকা কার্ড",
   "child vaccination",
   "EPI schedule",
   "BCG",
   "pentavalent",
   "MR vaccine",
   "shishur tika",
   "tika kokhon dite hoy"
  ],
  "source": "DGHS Expanded Programme on Immunization (EPI) national schedule via WHO/UNICEF reporting; TCV at 15 months in routine EPI from 1 Aug 2026",
  "text": "বাংলাদেশে শিশুদের নিয়মিত টিকা দেওয়া হয় সরকারি EPI কর্মসূচিতে, সম্পূর্ণ বিনামূল্যে—কমিউনিটি ক্লিনিক, উপজেলা স্বাস্থ্য কমপ্লেক্স, সরকারি হাসপাতাল ও নির্ধারিত টিকাদান কেন্দ্রে। মূল সূচি হলো: জন্মের পর যত তাড়াতাড়ি সম্ভব BCG (যক্ষ্মা); ৬, ১০ ও ১৪ সপ্তাহ বয়সে পেন্টাভ্যালেন্ট (ডিপথেরিয়া, হুপিং কাশি, ধনুষ্টংকার, হেপাটাইটিস বি ও Hib), মুখে খাওয়ার পোলিও (OPV) এবং PCV টিকার ডোজগুলো, সঙ্গে নির্ধারিত বয়সে ইনজেকশন পোলিও (fIPV); ৯ মাসে MR-১ এবং ১৫ মাসে MR-২ (হাম ও রুবেলা); ২০২৬ সালের ১ আগস্ট থেকে ১৫ মাস বয়সে টাইফয়েডের TCV টিকাও নিয়মিত সূচিতে যুক্ত হয়েছে। কোনো ডোজের তারিখ মিস হয়ে গেলে ভয় না পেয়ে টিকা কার্ড নিয়ে নিকটস্থ EPI কেন্দ্রে গেলে স্বাস্থ্যকর্মী পরের তারিখ ঠিক করে দেবেন। টিকা কার্ড যত্নে রাখতে হবে এবং কার্ডে লেখা তারিখই চূড়ান্ত—সূচি বদলালে কেন্দ্র থেকে জানা যাবে।",
  "topic": "স্বাস্থ্য: শিশুর টিকা (EPI) সূচি"
 },
 {
  "id": "life-agriculture-rice-seasons",
  "keywords": [
   "ধান",
   "আউশ",
   "আমন",
   "বোরো",
   "rice seasons Bangladesh",
   "aus aman boro",
   "dhan chash",
   "boro dhan kokhon",
   "aman dhan"
  ],
  "source": "USDA Foreign Agricultural Service Grain and Feed reports for Bangladesh, based on DAE data (boro Dec-Jan/Apr-May, aus Apr-May/Aug-Sep, aman Jul-Aug/Nov-Dec)",
  "text": "বাংলাদেশে ধান হয় তিন মৌসুমে। বোরো শীতকালীন ধান: ডিসেম্বর–জানুয়ারিতে রোপণ, এপ্রিল–মে মাসে কাটা হয়; এটি সেচনির্ভর এবং বছরের সবচেয়ে বেশি ধান বোরো থেকেই আসে। আউশ প্রাক-বর্ষার ধান: এপ্রিল–মে মাসে বপন/রোপণ, আগস্ট–সেপ্টেম্বরে কাটা হয়; তিন মৌসুমের মধ্যে আউশ সবচেয়ে ছোট। আমন বর্ষার ধান: জুলাই–আগস্টে রোপণ, নভেম্বর–ডিসেম্বরে কাটা হয়; আমনের আবাদি জমি সবচেয়ে বেশি এবং এটি মূলত বৃষ্টিনির্ভর। এলাকা, জাত ও আবহাওয়া অনুযায়ী রোপণ-কাটার সময় কিছুটা এগোতে-পিছোতে পারে। কোন জাতে কখন বীজতলা, সার ও সেচ দিতে হবে তা জানতে উপজেলা কৃষি অফিস বা কৃষি কল সেন্টার ১৬১২৩-এ পরামর্শ নেওয়া যায়।",
  "topic": "কৃষি: ধানের তিন মৌসুম (আউশ, আমন, বোরো)"
 },
 {
  "id": "life-agriculture-fertilizer-advice",
  "keywords": [
   "সার",
   "ইউরিয়া",
   "টিএসপি",
   "ডিএপি",
   "এমওপি",
   "কৃষি কল সেন্টার",
   "fertilizer price Bangladesh",
   "urea price",
   "krishi call centre 16123",
   "sarer dam",
   "krishoker janala"
  ],
  "source": "Ministry of Agriculture fertilizer price order 10 Apr 2023 via moa.gov.bd (urea/TSP 27, DAP 21, MOP 20 BDT/kg at farmer level); DAE Krishi Call Centre 16123",
  "text": "কৃষকের জন্য ইউরিয়া, TSP, DAP ও MOP সারের দাম সরকার নির্ধারণ করে দেয়। ২০২৩ সালের ১০ এপ্রিলের কৃষি মন্ত্রণালয়ের আদেশ অনুযায়ী কৃষক পর্যায়ে প্রতি কেজি ইউরিয়া ২৭ টাকা, TSP ২৭ টাকা, DAP ২১ টাকা এবং MOP (পটাশ) ২০ টাকা; এই দাম পরবর্তী আদেশ না আসা পর্যন্ত কার্যকর বলে জানানো হয়েছে, তবে কেনার আগে কৃষি মন্ত্রণালয়ের ওয়েবসাইট (moa.gov.bd) বা উপজেলা কৃষি অফিসে হালনাগাদ দাম যাচাই করা উচিত। সার কিনতে হয় অনুমোদিত ডিলার/খুচরা বিক্রেতার কাছ থেকে; বেশি দাম চাইলে উপজেলা কৃষি অফিসে অভিযোগ করা যায়। ফসলের রোগ-পোকা, সারের পরিমাণ ও চাষের পরামর্শের জন্য কৃষি সম্প্রসারণ অধিদপ্তরের (DAE) কৃষি কল সেন্টার ১৬১২৩-এ কল করা যায়, আর মাঠপর্যায়ে সাহায্য করেন ইউনিয়নের উপসহকারী কৃষি কর্মকর্তা। মাটি পরীক্ষা করে সার দিলে খরচ কমে ও ফলন ভালো হয়; বৃষ্টির ঠিক আগে সার দিলে তা ধুয়ে নষ্ট হতে পারে।",
  "topic": "কৃষি: সারের সরকারি দাম ও কৃষি পরামর্শ"
 },
 {
  "id": "culture-pohela-boishakh",
  "topic": "culture/festivals",
  "keywords": [
   "পহেলা বৈশাখ",
   "বাংলা নববর্ষ",
   "মঙ্গল শোভাযাত্রা",
   "Pohela Boishakh",
   "Bengali New Year",
   "Mangal Shobhajatra",
   "pohela boishakh kobe",
   "bangla noboborsho",
   "mongol shovajatra"
  ],
  "text": "Pohela Boishakh is the Bengali New Year, celebrated in Bangladesh on 14 April every year. People wear festive clothes (often white with red), visit Boishakhi fairs (mela), eat traditional food, and greet each other with 'Shubho Noboborsho'. In Dhaka, Chhayanaut sings at Ramna Batamul at dawn, and Dhaka University Faculty of Fine Art students/teachers organise the colourful Mangal Shobhajatra procession with large masks and floats. UNESCO inscribed 'Mangal Shobhajatra on Pahela Baishakh' in 2016 on the Representative List of the Intangible Cultural Heritage of Humanity; UNESCO notes the tradition began in 1989. The procession's official name/arrangements can change by year — CHECK current-year announcements before stating a new name or route.",
  "source": "UNESCO ICH https://ich.unesco.org/en/RL/mangal-shobhajatra-on-pahela-baishakh-01091 ; https://en.wikipedia.org/wiki/Bengali_New_Year"
 },
 {
  "id": "culture-religious-festivals",
  "topic": "culture/festivals",
  "keywords": [
   "ঈদুল ফিতর",
   "ঈদুল আজহা",
   "দুর্গাপূজা",
   "বুদ্ধ পূর্ণিমা",
   "বড়দিন",
   "Eid ul Fitr",
   "Eid ul Adha",
   "Durga Puja",
   "Buddha Purnima",
   "Christmas Bangladesh",
   "eid kobe",
   "durga puja kobe",
   "puja chuti"
  ],
  "text": "Bangladesh is Muslim-majority with Hindu, Buddhist, Christian and other communities. Major religious festivals include Eid-ul-Fitr (after Ramadan fasting), Eid-ul-Adha (Qurbani Eid), Durga Puja (largest Hindu festival, ending with Bijoya Dashami), Buddha Purnima, Janmashtami and Christmas (Borodin). Eid dates follow the Hijri lunar calendar and moon sighting, so they move about 11 days earlier each Gregorian year and can shift by a day; Durga Puja, Buddha Purnima and Janmashtami dates also move year to year. Never guess a festival or holiday date from memory — CHECK the current-year official government holiday list (Ministry of Public Administration) and moon-sighting announcement. Greet respectfully: Eid Mubarak, Sharadiya Shubhechha for Puja, Merry Christmas / Borodiner Shubhechha.",
  "source": "Daily Star report on official 2026 holiday list https://online-d11.thedailystar.net/news/bangladesh/news/govt-announces-official-list-public-holidays-2026-4031596 (moon-sighting note); general festival facts cross-checked Dec 2026"
 },
 {
  "id": "culture-food-hilsa-pitha",
  "topic": "culture/food",
  "keywords": [
   "ইলিশ",
   "জাতীয় মাছ",
   "পিঠা",
   "কাচ্চি বিরিয়ানি",
   "ভর্তা",
   "hilsa ilish",
   "national fish Bangladesh",
   "pitha",
   "kacchi biryani",
   "bhorta",
   "ilish mach",
   "pitha utshob",
   "machhe bhate bangali"
  ],
  "text": "A saying sums up Bangladeshi food: 'Machhe-bhate Bangali' (fish and rice make a Bengali). Rice is the base of most meals, with fish curry/jhol, dal, vegetables, bhaji and bhorta (mashed vegetables/fish with mustard oil, onion and chilli). Hilsa, called ilish, is the national fish; favourite dishes include shorshe ilish (in mustard paste) and bhapa ilish. Ilish became a Geographical Indication (GI) product of Bangladesh in 2017, the second GI after Jamdani saree. Other loved foods: Old Dhaka kacchi biryani, bhuna khichuri, Chattogram mezban beef, Sylhet satkora beef, winter pitha (rice cakes such as bhapa, chitoi, patishapta, often with date-palm molasses), mishti doi, roshogolla, chomchom and milk tea. Bangladesh has no single official national dish — do not claim one. Prices and hilsa ban/season rules change — CHECK current Department of Fisheries notices.",
  "source": "https://wikibangla.org/bangladeshi-cuisine ; https://www.countryspec.com/country/bangladesh/culture (hilsa GI 2017, pitha, bhorta)"
 },
 {
  "id": "culture-craft-music-heritage",
  "topic": "culture/heritage",
  "keywords": [
   "জামদানি",
   "বাউল গান",
   "নকশি কাঁথা",
   "রিকশা পেইন্টিং",
   "টাঙ্গাইল শাড়ি",
   "Jamdani weaving",
   "Baul songs",
   "nakshi kantha",
   "rickshaw painting Dhaka",
   "Tangail saree",
   "jamdani shari",
   "baul gaan",
   "rickshaw art"
  ],
  "text": "Bangladesh has UNESCO Intangible Cultural Heritage entries including Baul songs (inscribed 2008), traditional art of Jamdani weaving (2013), Mangal Shobhajatra (2016), Shital Pati weaving of Sylhet (2017) and rickshaws/rickshaw painting in Dhaka (2023). Jamdani is a fine hand-woven patterned muslin saree made mainly around Dhaka (Rupganj/Sonargaon area, by the Shitalakshya river); motifs are added by hand on the loom and a fine saree can take a long time. Baul singers are mystic folk minstrels of rural Bengal. Nakshi kantha is embroidered quilt work, and colourful rickshaw painting is a famous Dhaka folk art. Tangail handloom saree is a GI product of Bangladesh (recognised Feb 2024). Do not invent UNESCO years beyond those listed — CHECK ich.unesco.org for the full current list.",
  "source": "https://www.countryspec.com/country/bangladesh/culture ; https://collectivestudioltd.com/research/bangladesh/culture ; UNESCO Mangal Shobhajatra page in culture-pohela-boishakh"
 },
 {
  "id": "economy-garments-rmg",
  "topic": "economy/garments",
  "keywords": [
   "পোশাক শিল্প",
   "গার্মেন্টস",
   "রপ্তানি",
   "ready-made garments RMG",
   "garments export Bangladesh",
   "BGMEA",
   "poshak shilpo",
   "garments roptani",
   "rmg export koto"
  ],
  "text": "Ready-made garments (RMG: knitwear + woven garments) are Bangladesh's main export earner by far. CHECK/year: in FY2024-25 RMG exports were about US$39.35 billion, about 81.5% of total merchandise exports of about US$48.28 billion (Export Promotion Bureau / BGMEA figures reported in BBS Statistical Pocketbook 2025). That share changes every year — always give the fiscal year and tell users to CHECK the latest EPB/BGMEA/Bangladesh Bank figures for the current year, never present an old share as today's. RMG factories are concentrated around Dhaka, Gazipur, Narayanganj and Chattogram and employ a large, mostly female workforce; exact worker/factory counts change — CHECK BGMEA for current numbers. Main buyers include the EU, USA and UK (shares change yearly).",
  "source": "BBS Statistical Pocketbook 2025 (BGMEA table: FY2024-25 RMG US$39,346.97m, 81.49%) https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2026/5/7ae37666-1a95-4407-aaeb-abbf742236d1.pdf ; Bangladesh Bank BoP https://www.bb.org.bd/econdata/bopgraph/bop_yearly.pdf"
 },
 {
  "id": "economy-remittance",
  "topic": "economy/remittance",
  "keywords": [
   "রেমিট্যান্স",
   "প্রবাসী আয়",
   "প্রবাসী বাংলাদেশি",
   "remittance Bangladesh",
   "wage earners remittance",
   "expatriate income",
   "remittance koto",
   "probashi ay",
   "bidesh theke taka"
  ],
  "text": "Remittance — money sent home by Bangladeshi workers abroad (probashi) — is one of Bangladesh's two big foreign-currency earners, alongside garments. CHECK/year: Bangladesh Bank recorded workers' remittance inflows of about US$30.33 billion in FY2024-25. Monthly and yearly totals change a lot, so always state the period and tell users to CHECK Bangladesh Bank's latest remittance statistics for current figures; never quote a monthly figure from memory as current. Remittance should be sent through legal banking/mobile-banking channels (bank, bKash/Nagad etc. via authorised agents) so families get it safely and the country records it; warn against hundi/illegal channels and never share OTP/PIN with anyone claiming to 'release' remittance money.",
  "source": "Bangladesh Bank Balance of Payments yearly table (workers' remittances FY2024-25 US$30,329m) https://www.bb.org.bd/econdata/bopgraph/bop_yearly.pdf"
 },
 {
  "id": "economy-overview-sectors",
  "topic": "economy/overview",
  "keywords": [
   "বাংলাদেশের অর্থনীতি",
   "কৃষি",
   "পাট",
   "চা",
   "চিংড়ি",
   "Bangladesh economy",
   "agriculture jute tea shrimp",
   "GDP sectors",
   "orthoniti",
   "krishi",
   "pat cha chingri"
  ],
  "text": "Bangladesh's economy rests on services, industry (led by garments) and agriculture. CHECK/year: BBS figures for FY2024-25 put services at about 51.6% of GDP, industry about 37.4% and agriculture about 10.9% — shares, GDP size, growth and inflation change every year, so date every figure and CHECK BBS/Bangladesh Bank/World Bank for the latest. Agriculture still employs many people: rice (Aus, Aman, Boro seasons), jute ('golden fibre'), tea (mainly Sylhet/Sreemangal gardens), mango, vegetables, fish and shrimp. Other exports besides RMG include jute goods, leather/footwear, frozen fish/shrimp, pharmaceuticals, home textiles and tea — values change yearly (CHECK EPB). Never present GDP, per-capita income, inflation or poverty figures without a year and source.",
  "source": "BBS sector shares FY2024-25 as reported https://www.nexorabd.org/article/bangladesh-economy-how-it-works ; Bangladesh Bank BoP commodity exports https://www.bb.org.bd/econdata/bopgraph/bop_yearly.pdf"
 },
 {
  "id": "sports-cricket",
  "topic": "sports/cricket",
  "keywords": [
   "ক্রিকেট",
   "টাইগার্স",
   "টেস্ট স্ট্যাটাস",
   "বাংলাদেশ ক্রিকেট বোর্ড",
   "Bangladesh cricket team Tigers",
   "Test status 2000",
   "BCB",
   "cricket khela",
   "tigers cricket",
   "test status kobe"
  ],
  "text": "Cricket is Bangladesh's most followed sport today; the men's national team is nicknamed the Tigers and is run by the Bangladesh Cricket Board (BCB). Bangladesh became an ICC Associate Member in 1977, won the ICC Trophy in 1997 to reach its first Cricket World Cup in 1999, and on 26 June 2000 became the 10th Test-playing nation (ICC Full Member). The first Test was against India in Dhaka on 10-13 November 2000; Aminul Islam Bulbul scored 145, the first Bangladeshi Test century. First Test win came against Zimbabwe in 2005. The women's team won the Women's T20 Asia Cup in 2018, beating India in the final in Kuala Lumpur. Rankings, captains, squads and records change constantly — CHECK ICC/BCB for current rankings, fixtures and scores; never state a live score or current captain from memory.",
  "source": "https://en.wikipedia.org/wiki/Bangladesh_national_cricket_team ; Prothom Alo 20 years of Test status https://en.prothomalo.com/amp/story/sports/cricket/bangladesh-celebrates-20-years-of-test-status ; Daily Star women's Asia Cup 2018 https://www.thedailystar.net/life-living/news/celebrating-the-women-who-redefined-bangladesh-sports-3765721"
 },
 {
  "id": "sports-football",
  "topic": "sports/football",
  "keywords": [
   "ফুটবল",
   "সাফ চ্যাম্পিয়নশিপ",
   "মহিলা ফুটবল",
   "সাবিনা খাতুন",
   "Bangladesh football",
   "SAFF Championship",
   "women football Sabina Khatun",
   "football khela",
   "saff champion",
   "mohila football"
  ],
  "text": "Football was historically Bangladesh's most popular sport and is still deeply loved, with famous Dhaka clubs such as Abahani and Mohammedan. The men's national team won the SAFF Championship once, in Dhaka in 2003. The women's national football team won the SAFF Women's Championship twice in a row — beating hosts Nepal 3-1 in Kathmandu in 2022 and 2-1 in Kathmandu in 2024 — captained by Sabina Khatun, and in July 2025 qualified for the AFC Women's Asian Cup finals for the first time. League standings, national-team rankings, coaches and squads change — CHECK BFF/AFC/FIFA for current information; never invent a fixture result. Kabaddi is the national sport of Bangladesh (ha-du-du), also played traditionally in villages.",
  "source": "Daily Star https://www.thedailystar.net/life-living/news/celebrating-the-women-who-redefined-bangladesh-sports-3765721 ; https://en.wikipedia.org/wiki/Sport_in_Bangladesh (SAFF 2022, AFC qualification July 2025)"
 },
 {
  "id": "transport-overview",
  "topic": "transport",
  "keywords": [
   "যাতায়াত",
   "রিকশা",
   "বাস",
   "ট্রেন",
   "লঞ্চ",
   "সিএনজি",
   "transport Bangladesh",
   "rickshaw bus train launch CNG",
   "jatayat",
   "launch bhromon",
   "train ticket"
  ],
  "text": "Bangladesh moves by road, rail, river and air. In towns: cycle-rickshaws (often colourfully painted) for short trips, CNG auto-rickshaws, local buses, and ride-hailing cars/bikes in big cities — agree CNG/rickshaw fare before starting where there is no meter/app fare. Between districts: intercity buses (AC and non-AC) from Dhaka and divisional cities, Bangladesh Railway intercity trains, and river launches/steamers, famous on southern routes such as overnight Dhaka-Barishal from Sadarghat. Main seaports are Chattogram (largest, handles most external trade), Mongla and Payra; main international airports are Hazrat Shahjalal (Dhaka), Shah Amanat (Chattogram) and Osmani (Sylhet). Fares, train times, launch schedules and ticket rules change — CHECK eticket.railway.gov.bd for trains and the operator/BIWTA for launches; travel early in Eid holidays and avoid overloaded boats in bad weather.",
  "source": "https://ask-bangladesh.com/transport ; https://www.visaja.com/bangladesh/getting-around (modes, Sadarghat launches, airports); port facts cross-checked Dec 2026"
 },
 {
  "id": "transport-metro-padma-bridges",
  "topic": "transport/infrastructure",
  "keywords": [
   "মেট্রোরেল",
   "পদ্মা সেতু",
   "যমুনা সেতু",
   "Dhaka Metro Rail MRT Line 6",
   "Padma Bridge",
   "Jamuna Bridge",
   "metrorail",
   "podda shetu",
   "jomuna shetu"
  ],
  "text": "Dhaka Metro Rail MRT Line 6 is Bangladesh's first rapid-transit (metro) line: the Uttara North-Agargaon section opened in December 2022 and Agargaon-Motijheel in November 2023, about 20.1 km operational with 16 elevated stations; extensions/other lines are under construction — CHECK dmtcl.gov.bd for current stations, hours and fares. Padma Bridge (Padma Multipurpose Bridge), about 6.15 km road-and-rail bridge over the Padma river between Mawa (Munshiganj) and Janjira (Shariatpur), opened on 25 June 2022 and directly linked the south-west with Dhaka. Jamuna Bridge (Bangabandhu Bridge) over the Jamuna at Bhuapur, Tangail-Sirajganj, links the north-west with the capital. Tolls and train services over these bridges change — CHECK official notices for current toll/fare.",
  "source": "https://en.wikipedia.org/wiki/MRT_Line_6 ; https://en.wikipedia.org/wiki/Dhaka_Metro ; Padma Bridge opening/length cross-checked https://admissiontestbd.com/medical-admission/study/bangladesh-affairs/current-affairs"
 },
 {
  "id": "districts-divisions-overview",
  "topic": "districts/divisions",
  "keywords": [
   "বিভাগ",
   "জেলা",
   "৮ বিভাগ ৬৪ জেলা",
   "divisions districts Bangladesh",
   "8 divisions 64 districts",
   "bibhag jela",
   "koita bibhag",
   "koita jela"
  ],
  "text": "Bangladesh has 8 divisions (bibhag) and 64 districts (zila). Dhaka Division (13): Dhaka, Faridpur, Gazipur, Gopalganj, Kishoreganj, Madaripur, Manikganj, Munshiganj, Narayanganj, Narsingdi, Rajbari, Shariatpur, Tangail. Chattogram (11): Bandarban, Brahmanbaria, Chandpur, Chattogram, Cox's Bazar, Cumilla, Feni, Khagrachhari, Lakshmipur, Noakhali, Rangamati. Khulna (10): Bagerhat, Chuadanga, Jashore, Jhenaidah, Khulna, Kushtia, Magura, Meherpur, Narail, Satkhira. Rajshahi (8): Bogura, Chapai Nawabganj, Joypurhat, Naogaon, Natore, Pabna, Rajshahi, Sirajganj. Rangpur (8): Dinajpur, Gaibandha, Kurigram, Lalmonirhat, Nilphamari, Panchagarh, Rangpur, Thakurgaon. Barishal (6): Barguna, Barishal, Bhola, Jhalokati, Patuakhali, Pirojpur. Sylhet (4): Habiganj, Moulvibazar, Sunamganj, Sylhet. Mymensingh (4): Jamalpur, Mymensingh, Netrokona, Sherpur. Districts divide into upazilas, then unions. Proposals for new divisions/districts appear from time to time — CHECK official gazette before claiming any change; current count remains 8 and 64 until officially changed.",
  "source": "https://en.wikipedia.org/wiki/Administrative_geography_of_Bangladesh ; UK PCGN Bangladesh Toponymic Factfile 2023 https://assets.publishing.service.gov.uk/media/650462386771b90014fdab66/Bangladesh_Toponymic_Factfile_July_2023_update2.pdf ; district lists cross-checked with milr-knowledge.md"
 },
 {
  "id": "tourism-famous-places-coast",
  "topic": "tourism/famous-places",
  "keywords": [
   "কক্সবাজার",
   "সেন্টমার্টিন",
   "সুন্দরবন",
   "কুয়াকাটা",
   "Cox's Bazar beach",
   "Saint Martin island",
   "Sundarbans tiger",
   "Kuakata",
   "cox bazar somudro soikot",
   "sundarban bhromon",
   "saint martin dip"
  ],
  "text": "Famous coastal/nature places: Cox's Bazar has a very long unbroken sandy sea beach (about 120 km, often described as the world's longest natural sandy sea beach) on the Bay of Bengal. Saint Martin's Island, south of Teknaf, is Bangladesh's only coral island — small, with clear water; visitor caps, overnight rules and seasonal closures have been imposed to protect it, so CHECK current government rules before advising a trip. The Sundarbans in the south-west is the world's largest mangrove forest, a UNESCO World Heritage Site (1997), home of the Royal Bengal tiger, spotted deer and sundari trees — visit only with authorised tour operators/forest permission. Kuakata beach in Patuakhali is known for seeing both sunrise and sunset over the sea. Weather, sea conditions, entry fees and restrictions change — CHECK Bangladesh Tourism Board/Parjatan and local administration notices.",
  "source": "https://en.wikipedia.org/wiki/Tourism_in_Bangladesh ; https://wikibangla.org/tourism-industry-in-bangladesh (Cox's Bazar ~120km, Sundarbans UNESCO 1997, Saint Martin coral island, Kuakata)"
 },
 {
  "id": "tourism-heritage-hills-tea",
  "topic": "tourism/heritage",
  "keywords": [
   "সাজেক",
   "বান্দরবান",
   "শ্রীমঙ্গল চা বাগান",
   "ষাট গম্বুজ মসজিদ",
   "পাহাড়পুর",
   "Sajek Valley",
   "Bandarban hills",
   "Sreemangal tea garden",
   "Sixty Dome Mosque Bagerhat",
   "Paharpur Somapura",
   "sajek bhromon",
   "cha bagan",
   "shat gombuj"
  ],
  "text": "Hill, tea and heritage places: Sajek Valley in Rangamati (Chattogram Hill Tracts) is famous for clouds over green hills; Bandarban and Rangamati have hills, waterfalls and Kaptai Lake — some hill areas need administration permission for foreign visitors and access rules can change, CHECK before travel. Sreemangal in Moulvibazar, Sylhet division, is known for tea gardens and Lawachara rainforest; Sylhet also has haor wetlands (such as Tanguar Haor) and Jaflong/Ratargul. Bangladesh has three UNESCO World Heritage Sites: the Sundarbans (1997), Historic Mosque City of Bagerhat with the Sixty Dome Mosque (1985), and Ruins of the Buddhist Vihara at Paharpur/Somapura Mahavihara (1985). In Dhaka visitors see Lalbagh Fort, Ahsan Manzil by the Buriganga, National Parliament House and Shaheed Minar. Entry fees/opening hours change — CHECK site authorities.",
  "source": "https://wikibangla.org/tourism-industry-in-bangladesh (three UNESCO sites, Bagerhat/Paharpur 1985, Sajek/Bandarban/Kaptai, hill permit note) ; https://en.wikipedia.org/wiki/Tourism_in_Bangladesh"
 },
{
 "id": "ssc-hsc-routine-result",
 "topic": "education/exams",
 "keywords": [
  "SSC routine",
  "HSC routine",
  "এসএসসি রুটিন",
  "এইচএসসি রুটিন",
  "SSC পরীক্ষা কবে",
  "HSC পরীক্ষা কবে",
  "SSC result",
  "HSC result",
  "এসএসসি রেজাল্ট",
  "পরীক্ষার রুটিন",
  "ssc routine kobe",
  "hsc routine"
 ],
 "text": "SSC/HSC routine is published by the Inter-Education Board Coordination Committee and posted on each education board website (9 general boards: Dhaka dhakaeducationboard.gov.bd, Rajshahi, Cumilla, Jashore, Chattogram, Barishal, Sylhet, Dinajpur, Mymensingh; Madrasah board bmeb.gov.bd for Dakhil/Alim; Technical board bteb.gov.bd for Vocational). Same routine for all general boards. DSHE (dshe.gov.bd) also posts notices. Results official: educationboardresults.gov.bd — choose exam, year, board, enter roll + registration number; also SMS/board site methods in board notice. Routine/result DATES change and can be revised — CHECK OFFICIAL board notice; never state an exam or result date unless it is in current search results from a board/official source, and even then tell user to confirm on their board site.",
 "source": "dhakaeducationboard.gov.bd, dshe.gov.bd, educationboardresults.gov.bd (reachable, checked 2026-12-17); 11 boards per education-boards chunk"
},
{
 "id": "gold-dollar-price-bd",
 "topic": "economy/prices",
 "keywords": [
  "সোনার দাম",
  "gold price",
  "ভরি সোনা",
  "BAJUS",
  "ডলারের দাম",
  "dollar rate",
  "USD BDT",
  "sonar dam",
  "dollarer dam"
 ],
 "text": "Gold shop price in Bangladesh is per bhori (1 bhori = 11.664 grams) for 22K/21K/18K/traditional grades, announced by BAJUS (Bangladesh Jewellers Association, bajus.org) and changed with the market; making charge and VAT are added when buying jewellery, and selling back usually gets less. International spot conversion differs from BAJUS shop rate — say which one a search result shows. USD/BDT: reference rate differs slightly from bank/money-changer buying-selling rates; Bangladesh Bank (bb.org.bd) is the official source. Prices/rates change daily — state the date of any rate from search results, never quote an old rate as today's.",
 "source": "BAJUS role/bhori 11.664g cross-checked in Dec 2026 gold-price reporting; bb.org.bd official"
},
{
 "id": "tangail-institutions-overview",
 "topic": "education/tangail",
 "keywords": [
  "টাঙ্গাইলের প্রতিষ্ঠান",
  "tangail institutions",
  "টাঙ্গাইল টেক্সটাইল",
  "textile institute tangail",
  "tangail textile",
  "টাঙ্গাইল টিটিসি",
  "tangail ttc",
  "technical training centre tangail",
  "টেকনিক্যাল ট্রেনিং সেন্টার টাঙ্গাইল",
  "136245",
  "133683",
  "titangail"
 ],
 "text": "Tangail Sadar government technical institutions — FOUR different institutions, never mix their facts: (1) Tangail Polytechnic Institute — Diploma in Engineering (4-year, after SSC), est. 1991, Deula, Tangail-Mymensingh Road, EIIN 132682, tangail.polytech.gov.bd. (2) Tangail Government Technical School and College (TSC) — JSC/SSC/HSC (Vocational), Bajitpur Road, Adi Tangail, EIIN 133685, BTEB code 54029, tsc.tangail.gov.bd. (3) Textile Institute, Tangail — government textile diploma institute under Department of Textiles (dot.gov.bd), Bajitpur Road, Tangail Sadar, EIIN 136245, website titangail.gov.bd; diploma courses reported include Textile Engineering and Jute Technology (also Wet Processing/Apparel Manufacturing in BTEB admission lists) — CHECK current dot.gov.bd/BTEB admission circular for courses, seats, dates. (4) Tangail Technical Training Centre (TTC) — government skills training centre under BMET (Bureau of Manpower, Employment and Training), Nagor Jalfai, Tangail Sadar, EIIN 133683, BTEB code 54096; short skills courses (e.g. welding, electrical installation, graphics design, IT support, driving in SEIP/BMET lists) for jobs/overseas work — CHECK BMET/TTC notice for current courses and admission. Admission dates/fees/seats for all: CHECK official notice, never invent.",
 "source": "EIINs: locator.eduportalbd.com ins=136245 (Textile, Bazidpur) + ins=133683 (TTC, Nagor Jalfai) + Tangail Sadar EIIN list (Polytechnic 132682, TSC 133685); Textile Bajitpur Road/titangail.gov.bd/dot.gov.bd diploma circular reports; TTC BMET partner + Nagor Jalfai: sp.seip-fd.gov.bd course pages, BTEB code 54096 btebcbt.gov.bd. Verified 2026-12-17."
},
{
 "id": "bd-technical-education-system",
 "topic": "education",
 "keywords": [
  "কারিগরি শিক্ষা",
  "technical education",
  "vocational",
  "ভোকেশনাল",
  "tsc ki",
  "পলিটেকনিক কি",
  "diploma ki",
  "ডিপ্লোমা",
  "bteb",
  "কারিগরি শিক্ষা বোর্ড",
  "techedu",
  "dte",
  "ssc vocational",
  "hsc vocational",
  "jsc vocational",
  "karigori shikkha"
 ],
 "text": "Bangladesh technical education (TVET) — who does what: Directorate of Technical Education (DTE, techedu.gov.bd, est. 1980, under Technical and Madrasah Education Division, Ministry of Education) runs government technical institutions. Bangladesh Technical Education Board (BTEB, bteb.gov.bd) sets curriculum, gives affiliation, governs admission, conducts exams and awards certificates for SSC (Vocational), HSC (Vocational/BM) and 4-year Diploma programmes (Engineering, Textile, Agriculture, Medical Technology etc.). Institution types: Technical School and College (TSC) = school/college level JSC (Vocational, class 6-8 in TSCs), SSC (Vocational, class 9-10, entry after class 8) and HSC (Vocational, class 11-12) — general subjects + practical trade subjects. Polytechnic Institute = 4-year Diploma in Engineering after SSC, central online admission through btebadmission.gov.bd. Textile Institute = diploma in textile/jute under Department of Textiles (dot.gov.bd) + BTEB. Technical Training Centre (TTC) = short skills courses under BMET, mainly job/overseas-employment oriented, not SSC/HSC/diploma. HSC (BM/BMT) is business management at higher-secondary level, mostly private MPO institutions. Admission dates, GPA rules, fees and seats change yearly — CHECK official BTEB/DTE/DOT/BMET notice; never guess.",
 "source": "en.banglapedia.org Technical and Vocational Education and Training (DTE 1980, TSC/Polytechnic counts, JSC Voc from 2021, SSC/HSC Voc structure); en.wikipedia Bangladesh Technical Education Board (curriculum/affiliation/admission/exams). Verified 2026-12-17."
},
{
 "id": "eiin-banbeis",
 "topic": "education",
 "keywords": [
  "eiin",
  "ইআইআইএন",
  "banbeis",
  "ব্যানবেইস",
  "eiin number ki",
  "eiin ki",
  "প্রতিষ্ঠান যাচাই",
  "institution verify"
 ],
 "text": "EIIN = Educational Institution Identification Number: a unique six-digit number BANBEIS (Bangladesh Bureau of Educational Information and Statistics, banbeis.gov.bd, under Ministry of Education) assigns to recognised secondary/higher-secondary schools, colleges, madrasahs and technical institutions (not primary schools/kindergartens — they use other IDs). One institution, one EIIN; it stays even if the name changes. EIIN appears on admit/registration cards, board institution-result lookup (educationboardresults.gov.bd: exam + year + board + EIIN) and government circulars. To verify an institution: search its EIIN/name on BANBEIS/EMIS (apps.emis.gov.bd) or the board list and match name + district + upazila (many institutions share similar names); EIIN alone says nothing about quality. If an institution cannot be found by EIIN/name in official lists, say so plainly and advise checking with the education office before admission/payment.",
 "source": "en.wikipedia Educational Institute Identification Number (BANBEIS, Ministry of Education, scope/exclusions); BANBEIS role/EIIN service summaries checked 2026-12-17."
},
{
 "id": "gov-police-gd",
 "topic": "gov",
 "keywords": [
  "জিডি",
  "gd korbo",
  "online gd",
  "থানায় জিডি",
  "হারানো ফোন",
  "phone harano",
  "document harano",
  "general diary",
  "gd.police"
 ],
 "text": "Online GD (General Diary) — Bangladesh Police: gd.police.gov.bd or the official Online GD app (publisher: Bangladesh Police). Register once with NID number + date of birth, live photo, mobile OTP; then choose GD type (lost/found document, phone, certificate etc.), district + police station, describe date/time/place/details, attach evidence if any, submit; accepted GD gives a digital copy with GD number + investigating officer details, downloadable/trackable in the account. All GD types at every police station online since September 2025 (Police Headquarters announcement). No government fee for a GD — online or at the station; never pay anyone. Help: 01320-001428, gd@police.gov.bd. A GD records information; a criminal case (FIR) is different — for theft/assault/cognizable offence or any emergency, go to the police station / call 999 first. Keep the GD copy for NID/passport/phone replacement steps.",
 "source": "Bangladesh Police Online GD announcements reported BSS/Dhaka Tribune/bdnews24 + jagonews24 guide (gd.police.gov.bd, NID+mobile+live photo, digital copy), checked 2026-12-17."
},
{
 "id": "gov-union-upazila-services",
 "topic": "gov",
 "keywords": [
  "ইউনিয়ন পরিষদ",
  "union parishad",
  "নাগরিক সনদ",
  "citizen certificate",
  "চেয়ারম্যান সনদ",
  "উপজেলা পরিষদ",
  "upazila parishad",
  "ওয়ারিশ সনদ",
  "warish",
  "union porishod"
 ],
 "text": "Union Parishad (village) / Pourashava (municipality) / City Corporation ward offices give local certificates: nationality/citizen certificate, character certificate, family/warish (inheritance) certificate, birth/death registration (registrar office — start at bdris.gov.bd, finish at the office), trade licence and holding-tax related services. Typical proof: NID or birth registration number + ward member clearance; fees and time are in the office citizen charter (সিটিজেন চার্টার) posted at the office — CHECK that chart and always take a money receipt; fees vary by union/pourashava, never quote a fee from memory. Upazila Parishad/UNO office coordinates upazila-level government offices (education, health, agriculture, land AC office, social services); many services now start online (bdris, mutation, NID, passport) and finish at the named office. Govt info/complaints helpline 333. Never pay a broker for a certificate; if asked extra money, ask for the citizen charter + receipt.",
 "source": "Union Parishad citizen charters (e.g. mathiuraup.com citizen charter: nationality/character/family certificates, documents, 1-2 days) + BDRIS registrar-office process; checked 2026-12-17. Fees deliberately not quoted — they vary."
},
{
 "id": "railway-ticket-refund",
 "topic": "travel",
 "keywords": [
  "ট্রেন টিকিট ফেরত",
  "ticket refund",
  "train ticket cancel",
  "টিকিট বাতিল",
  "railway refund",
  "train er ticket ferot"
 ],
 "text": "Bangladesh Railway domestic e-ticket refund (official e-ticket terms, eticket.railway.gov.bd / Rail Sheba app): deduction from fare by time before departure — 48h or more: Tk 40 or 10% (whichever more); 24-48h: Tk 40 or 25%; 12-24h: Tk 40 or 50%; 6-12h: Tk 40 or 75%; under 6h: no refund. Online service charge is never refunded. Eid advance tickets are non-refundable. Online cancel only for tickets bought online/app and NOT printed at a counter (printed/counter tickets: refund counter at departure station). Cancel in account Purchase History with OTP; confirming releases the seat. Refund goes back to the original payment method (bKash/Nagad/Rocket/card), up to 8 business days. Rules change, especially Eid — CHECK eticket.railway.gov.bd terms before cancelling; support@eticket.railway.gov.bd for e-ticket problems.",
 "source": "Bangladesh Railway e-ticketing terms (train.shohoz.com terms page + eticket.railway.gov.bd refund table as read Nov-Dec 2026): deduction slabs, service charge, Eid non-refundable, 8 working days."
},
{
 "id": "emergency-fire-ambulance",
 "topic": "gov/safety",
 "keywords": [
  "আগুন লেগেছে",
  "fire service",
  "ফায়ার সার্ভিস",
  "অ্যাম্বুলেন্স ডাকব",
  "ambulance",
  "জরুরি নম্বর",
  "emergency number",
  "16163"
 ],
 "text": "Fire/rescue/ambulance in Bangladesh: call 999 first (National Emergency Service — police, fire, ambulance; free, 24 hours) or Fire Service and Civil Defence hotline 102 (16163 also reaches Fire Service). Say clearly: what happened, exact place/address with landmark, anyone trapped/injured, your mobile number; do not hang up until the operator says so. Move people away from fire/smoke first, do not use lift in a burning building, do not re-enter for belongings. Ambulance itself may charge even though the 999 call is free — ask the operator. Health advice line 16263 (Shasthyo Batayon). Website fireservice.gov.bd for station information.",
 "source": "National Portal/Fire Service emergency numbers (999, 102) as checked Oct-Dec 2026; 16163 Fire Service direct line in emergency guides. Existing gov-helplines chunk has the full list."
},
{
 "id": "mobile-banking-safety",
 "topic": "money/safety",
 "keywords": [
  "বিকাশ প্রতারণা",
  "bkash scam",
  "nagad scam",
  "নগদ প্রতারণা",
  "pin chaiche",
  "otp chaiche",
  "bkash pin",
  "mobile banking safety"
 ],
 "text": "bKash/Nagad/Rocket safety: the company, bank or government NEVER calls/SMS asking for PIN, OTP or password — anyone asking is a fraud, hang up. Never dial a code someone tells you to 'receive' money, never send money to 'verify' an account, beware fake prize/lottery/job and look-alike Facebook pages. Check the number carefully before sending; money sent to a wrong number is hard to recover — contact the official helpline from the app/website immediately (type the official address yourself). Keep PIN secret, use app lock, update the app from Play Store/App Store only. If scammed: call official helpline at once, file a GD (gd.police.gov.bd / police station) with number, time, amount and screenshots, and call 999 if threatened.",
 "source": "General mobile-banking fraud pattern + Bangladesh Bank/operator safety guidance; GD route gd.police.gov.bd. No fees/numbers quoted from memory — helpline from official app/site."
}
];
function norm(s){return String(s||'').toLowerCase().replace(/[\u200c\u200d]/g,'');}
function retrieveKnowledge(query, maxChunks){
  const q=norm(query); if(!q.trim()) return [];
  const scored=[];
  for(const c of CHUNKS){
    let score=0;
    for(const k of c.keywords||[]){
      const kk=norm(k).trim(); if(!kk) continue;
      if(q.includes(kk)) score+= kk.length>=6?3:2;
      else { // partial word overlap for banglish variants
        const words=kk.split(/\s+/).filter(w=>w.length>=4);
        for(const w of words) if(q.includes(w)) score+=1;
      }
    }
    if(score>0) scored.push({c,score});
  }
  scored.sort((a,b)=>b.score-a.score);
  // Tangail Technical School vs Tangail Polytechnic: partial word overlap
  // ("টাঙ্গাইল") pulled the Polytechnic chunk into Technical School
  // questions and the model conflated the two institutions (2026-12-17).
  // Unless the user named both, never inject the other institution.
  const asksTechSchool=/(টেকনিক্যাল স্কুল|technical school|tsc\.tangail|tangailtsc|133685)/.test(q);
  const asksPolytechnic=/(পলিটেকনিক|polytechnic|polytech)/.test(q);
  const asksTextile=/(টেক্সটাইল|textile|titangail|136245)/.test(q);
  const asksTtc=/(টিটিসি|\bttc\b|technical training cent|টেকনিক্যাল ট্রেনিং|133683)/.test(q);
  const tangailNamed=[asksTechSchool,asksPolytechnic,asksTextile,asksTtc].filter(Boolean).length;
  let hits=scored;
  // One named Tangail institution: drop the other single-institution
  // chunks (overview chunk may stay — it separates all four explicitly).
  if(tangailNamed===1){
    if(!asksTechSchool) hits=hits.filter(x=>x.c.id!=='tangail-technical-school');
    if(!asksPolytechnic) hits=hits.filter(x=>x.c.id!=='tangail-polytechnic');
  }
  return hits.slice(0,maxChunks||3).map(x=>x.c);
}
function knowledgeContext(query){
  const hits=retrieveKnowledge(query,3);
  if(!hits.length) return '';
  return '\nVERIFIED KNOWLEDGE (use these facts first; if marked CHECK, tell user to confirm on official site; cite official site/helpline where given; do not invent beyond this):\n'+
    hits.map(c=>'- ['+c.id+'] '+c.text).join('\n');
}
module.exports={CHUNKS,retrieveKnowledge,knowledgeContext};
