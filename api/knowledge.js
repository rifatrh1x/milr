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
   "nid songshodhon",
   "lost nid",
   "nid reissue fee",
   "nid correction fee",
   "হারানো এনআইডি",
   "এনআইডি সংশোধন ফি",
   "nid gd",
   "nid download",
   "nid helpline 105"
  ],
  "text": "- Authority: Election Commission Secretariat, National Identity Registration Wing (NID Wing), Nirbachan Bhaban, Agargaon, Dhaka-1207; 514 upazila/thana election offices nationwide. Official portal services.nidw.gov.bd, site nidw.gov.bd. Helpline 105 (also +88 01708-501261), Sun-Thu 9am-5pm, email info@nidw.gov.bd. - Lost/damaged card reissue: GD at police station is NOT mandatory — EC removed the GD condition in September 2025 (decision 4 Sep, notice 9 Sep 2025); GD only optional for own protection against misuse. Steps: log in / claim account on portal (NID number + date of birth + mobile/email; NID Wallet face verification may be needed) -> reissue application -> choose regular/urgent, pay fee -> keep receipt -> approval message by mobile/email -> download online copy. - Reissue fees (EC letter 30 Jul 2026, incl. 15% VAT): 1st time regular Tk 115, urgent Tk 345; 2nd time regular 345, urgent 575; 3rd time onwards regular 575, urgent 1,150. - Correction fees (same 30 Jul 2026 letter, VAT incl.): printed/visible info (name, parents name, date of birth) 1st Tk 230, 2nd 345, later 460; non-printed info (profession, education etc.) 1st 115, 2nd 230, later 345. - Lost-card reissue and correction cannot be done together: reissue first, then correction. - Correction categories: office order 5 Jul 2026 stopped correction service at Dhaka Electoral Training Institute building for categories Ka-1, Ka, Kha-1, Kha, Ga-1, Ga (only Gha category stays with Director General); those categories are now settled by field officers (assistant upazila/thana, upazila/thana, additional district, district, additional regional, regional election officers) — service is NOT closed, go to own area election office / apply online. Applications that can be done online are no longer taken as hard copy. Whether central ETI service resumed: নিশ্চিত না — check 105 or local election office. - Name/date-of-birth correction proof: SSC/equivalent certificate first; otherwise service book/MPO (govt employees) or attested passport, birth registration, driving licence, trade licence or marriage certificate. - Online copy download from services.nidw.gov.bd is free; use only this official portal, never look-alike sites/apps. - Penalty (nidw.gov.bd offences page): false information or taking more than one NID — up to 1 year imprisonment or Tk 20,000 fine or both. - Safety: never share OTP, password or NID number/photo with anyone who asks by phone/Facebook; EC never asks OTP. Pay only official channels (bKash/Nagad/Rocket Govt Fees), never a broker. - For any fee/rule/date answer end with: official site-এ যাচাই করে নিন: services.nidw.gov.bd. - Myths: GD ছাড়া হারানো কার্ড তোলা যায় না = ভুল; হারানো ও সংশোধন একসাথে হয় = ভুল; যেকোনো সাইট থেকে NID ডাউনলোড নিরাপদ = ভুল; NID আর জন্ম নিবন্ধন একই সেবা = না, আলাদা.",
  "source": "services.nidw.gov.bd + nidw.gov.bd official (helpline 105, Agargaon, 514 offices, offences page); EC GD removal Sep 2025 + fee letter 30 Jul 2026 + correction office order 5 Jul 2026 reported Dhaka Tribune/Ittefaq/Daily Campus; verified 2026-12-17 against official + news, other-AI entry not added as-is."
 },
 {
  "id": "gov-birth-registration",
  "topic": "gov",
  "keywords": [
   "জন্ম নিবন্ধন",
   "জন্ম সনদ",
   "মৃত্যু নিবন্ধন",
   "মৃত্যু সনদ",
   "birth registration",
   "birth certificate",
   "death registration",
   "death certificate",
   "BDRIS",
   "bdris correction",
   "birth certificate correction fee",
   "english birth certificate",
   "জন্ম নিবন্ধন সংশোধন",
   "জন্ম নিবন্ধন ফি",
   "১৭ ডিজিট",
   "jonmo nibondhon",
   "jonmo sonod",
   "mrittu nibondhon",
   "birth certificate fee"
  ],
  "text": "- Authority: Office of the Registrar General, Birth and Death Registration (orgbdr.gov.bd), under Local Government Division; system BDRIS, portal bdris.gov.bd only. Registrars: Union Parishad, Pourashava, City Corporation, Cantonment Board, Bangladesh mission abroad. Govt info helpline 333.\n- Certificate number is 17-digit, printed Bangla+English; verify free at everify.bdris.gov.bd (17-digit number + date of birth). Online application alone is NOT the certificate — registrar office must verify/approve; until approved it is only a pending application.\n- New birth registration steps: bdris.gov.bd -> birth registration application -> fill child name Bangla+English, birth date/place, parents' info, permanent+present address, mobile -> submit, print/save application copy -> submit printout + original documents at chosen registrar office within the time shown (guides report 15 days) -> after approval collect certificate from office; verify on everify.\n- Documents: birth proof (hospital/clinic discharge certificate or EPI/vaccination card; later vaccinator certificate; after 5 years exam certificate PEC/JSC/SSC or MBBS age certificate), parents' NID or birth registration, address proof (holding tax/utility bill) where asked. Office may ask more; parents' identity is normally checked.\n- Fees (Births and Deaths Registration Rules 2018, Registrar General fee list updated 4 Apr 2026): birth OR death registration free within 45 days; Tk 25 (46 days-5 years); Tk 50 (after 5 years); abroad mission US$1 after 45 days. Original Bangla+English certificate free. Duplicate/reprint copy Tk 50 (abroad US$1). Pay at registrar office / official method shown, always take receipt; computer-shop service charge is NOT govt fee.\n- Correction: apply on bdris.gov.bd correction route with 17-digit number + date of birth, choose field (name, parents' name, address, date of birth), attach proof (NID, education certificate, parents' NID etc.), print and submit at the office where registration was done. Fees: date-of-birth correction Tk 100 (abroad US$2); other corrections Tk 50 (abroad US$1); corrected Bangla+English certificate copy free after approval. Adding English name/address to a Bangla-only record counts as correction (Tk 50). Birth-year change is checked strictly / higher approval (UNO/DC/Registrar General level reported) — নিশ্চিত না exact level for every case, ask registrar office.\n- Lost/damaged certificate: with 17-digit number, reprint/duplicate from original registrar office, Tk 50; signed certificate cannot be self-downloaded as PDF (everify is verification only).\n- Death registration: mandatory, within 45 days free, same late fees 25/50. Start bdris.gov.bd death application with deceased's 17-digit birth registration number + date of birth (death cannot be registered without prior birth registration), print + one death proof (hospital/doctor certificate, health worker attestation, post-mortem report, graveyard/crematorium receipt, UP member/councillor attestation) + deceased NID/birth cert if any + applicant NID/birth cert, submit at registrar office; late beyond 45 days needs written delay explanation. Rules say certificate within 7 working days if papers ok, office time may vary.\n- Uses: school admission, passport, NID/voter registration, marriage registration and other age-proof services need birth registration. Birth registration and NID are different services.\n- Safety: never share OTP/password; apply only on bdris.gov.bd, never look-alike sites/agents promising instant certificate. For any fee/rule/date answer end with: official site-এ যাচাই করে নিন: bdris.gov.bd.\n- Myths: অনলাইনে আবেদন করলেই সনদ কার্যকর = ভুল, অফিস অনুমোদন লাগে; জন্ম নিবন্ধন নম্বর ১৫ ডিজিট = ভুল, ১৭ ডিজিট; ইংরেজি কপির জন্য আলাদা বড় ফি = ভুল, নকল ৫০ টাকা / সংশোধনের পর ফ্রি.",
  "source": "bdris.gov.bd / everify.bdris.gov.bd; Office of Registrar General orgbdr.gov.bd fee list updated 4 Apr 2026 via Dec 2026 guides; Births and Deaths Registration Act 2004 + Rules 2018; Prothom Alo fee report; union parishad gov.bd death page. Other-AI entry verified claim by claim 17 Dec 2026, not added as-is."
 },
 {
  "id": "gov-epassport",
  "topic": "gov",
  "keywords": [
   "পাসপোর্ট",
   "ই-পাসপোর্ট",
   "e-passport",
   "epassport",
   "passport fee",
   "পাসপোর্ট ফি",
   "passport apply",
   "পাসপোর্ট আবেদন",
   "passport renewal",
   "পাসপোর্ট নবায়ন",
   "MRP",
   "এমআরপি",
   "passport status",
   "পাসপোর্ট স্ট্যাটাস",
   "পুলিশ ভেরিফিকেশন",
   "police verification passport",
   "passport korbo",
   "passport korte ki lage",
   "passport koto taka",
   "child passport",
   "শিশুর পাসপোর্ট",
   "probashi passport",
   "প্রবাসী পাসপোর্ট",
   "passport office",
   "পাসপোর্ট অফিস",
   "16445"
  ],
  "text": "- Authority: Department of Immigration and Passports (DIP), Ministry of Home Affairs (Security Services Division). Official portal epassport.gov.bd only; department site dip.gov.bd. Passport hotline 16445, govt info 333. - MRP: inside Bangladesh new/renewal issuance is e-Passport only — renewal means re-issue application on the portal, you get an e-Passport. An existing MRP stays valid until its printed expiry; reported: MRP issuance at missions abroad ends 31 Dec 2026. Never hide a previous passport (MRP/ePP) in the form — portal warns application is rejected and payment lost/non-refundable. - Identity document by age: under 18 = online-registered birth registration certificate (English version, 17-digit online-verifiable) + both parents' NID; age 18-20 = NID or online BRC (English); over 20 inside Bangladesh = NID mandatory. Expatriates/minors are verified on online BRC where applicable. Name, parents' names, date/place of birth must match NID/BRC exactly — mismatch stalls application; fix NID/BRC first. - Police verification: REMOVED for e-passport by Home Ministry Security Services Division circular 18 Feb 2025 (gazette 17 Feb 2025). Passports issued after online check of NID data (minors/expatriates: online BRC). Do not pay anyone for 'police verification'; if data does not match or documents look doubtful, authority may still check further. - Validity/pages: age 18-65 can choose 5 or 10 years; under 18 or over 65 = 5 years, 48 pages. 64-page fees are listed on official fee page BUT 64-page booklet delivery was halted from 15 Jan 2023 and resumption was NOT verified Dec 2026 — confirm 64-page availability on portal/passport office before paying for 64 pages. - Fees inside Bangladesh incl. 15% VAT (official epassport.gov.bd fee page, checked 17 Dec 2026): 48p/5yr Regular Tk 4,025, Express 6,325, Super Express 8,625; 48p/10yr 5,750 / 8,050 / 10,350; 64p/5yr 6,325 / 8,625 / 12,075; 64p/10yr 8,050 / 10,350 / 13,800. Delivery from biometric enrolment: Regular within 15 working days/21 days, Express 7 working/10 days, Super Express 2 working days (collect only from Divisional Passport and Visa Office, Agargaon, Dhaka-1207). Govt employees with NOC/PRL: Express at Regular fee, Super Express at Express fee. - Payment: online via A-Challan, DGePay, ShurjoPay (card/bKash/Nagad/Rocket etc. as portal shows) or offline at banks through A-Challan; keep payment slip. - Steps: epassport.gov.bd -> check e-Passport availability/office by district+police station -> Apply Online for e-Passport/Re-Issue -> create account with active email + NID/BRC + mobile, verify email -> choose type/pages/validity/delivery, fill form exactly as NID/BRC incl. present/permanent address, emergency contact, previous passport if any -> pay fee -> book biometric appointment -> attend passport office in person (photo, fingerprints, iris) with printed application summary+form, payment slip, original NID/BRC, previous passport if any, address proof (utility bill), profession proof/NOC/GO or marriage/divorce papers where applicable; child under 6: recent lab photo grey background -> keep delivery slip. - Tracking: portal Check Status with Application ID / Online Registration ID (on delivery slip) + date of birth; SMS updates may come to registered mobile. SMS shortcode formats circulating online were NOT official-verified — portal is the reliable check. Collect in person from enrolment office with delivery slip + NID (+ old passport); Super Express only Agargaon. - Expatriates: apply through Bangladesh embassy/high commission/consulate covering your area (mission process/appointment rules differ); mission fees in USD on official fee page (general 48p/5yr Regular USD 100, Express 150; labour/student lower, e.g. 48p/5yr 30/45) — CHECK OFFICIAL mission/fee page; no Super Express abroad. - Lost/stolen/damaged: see lost-passport rules — report online to DIP + GD at nearest police station immediately (Home Ministry circular 21 Sep 2026). - Safety: never share OTP, password or application ID with anyone; DIP never asks OTP by phone/Facebook. Apply only on epassport.gov.bd, never Facebook page/agent look-alike site; portal itself warns against fraudulent activities. For any fee/rule/date answer end with: official site-এ যাচাই করে নিন: epassport.gov.bd. - Myths: পুলিশ ভেরিফিকেশন ছাড়া পাসপোর্ট হয় না = ভুল (Feb 2025 থেকে নেই); MRP নবায়ন করে MRP-ই পাওয়া যাবে = ভুল, e-Passport পাবেন; সবার ফি এক = ভুল, মেয়াদ/পৃষ্ঠা/ডেলিভারি অনুযায়ী আলাদা; NID-এর সঙ্গে অমিল থাকলেও চলবে = ভুল.",
  "source": "epassport.gov.bd official fee page (fees/delivery/payment, crawled 17 Dec 2026), urgent-applications page (Super Express Agargaon), FAQ status check, 64-page halt notice 15 Jan 2023; Home Ministry circular 18 Feb 2025 police verification removal (UNB/New Age/BSS gazette report); age-document rules UNB/DIP checklist reports; MRP phase-out 31 Dec 2026 Daily Sun/Wego Sep 2026; hotline 16445 DIP/regional passport office. Other-AI entry verified claim by claim 17 Dec 2026, not added as-is."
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
   "jomir namjari",
   "নামজারি ফি",
   "নামজারি কত টাকা",
   "নামজারি নামঞ্জুর",
   "নামজারি আপিল",
   "ওয়ারিশ নামজারি",
   "mutation fee",
   "namjari koto taka",
   "namjari appeal",
   "warish namjari",
   "land mutation rejected"
  ],
  "text": "- Mutation (namjari/kharij) = land office updates record of rights (khatian) to new owner after sale/gift/inheritance/decree. It is NOT deed registration (that is sub-registry); both steps matter. - Official portal: mutation.land.gov.bd. Register with NID + mobile, new application, enter mouza/khatian/dag exactly as deed + latest khatian, upload deed/khatian/khajna receipt/NID/photo, pay online, union land office report, AC (Land) hearing (notice by SMS), approval, pay remaining fee online, download QR-coded khatian + DCR. - Official fee total Tk 1,170 (Tk 70 at filing: 20 court + 50 notice; Tk 1,100 after approval: 1,000 record correction + 100 khatian), Ministry of Land citizen charter / Feb 2026 directive. Target 28 working days for complete application (shorter targets expatriate/freedom fighter/priority industry; objection/paper mismatch takes longer); status on portal + SMS updates, keep application number. Documents: deed (sale/gift/heba/partition as applicable), latest/previous khatian, updated khajna dakhila, NID + photo; inheritance adds warish/succession certificate + partition deed if any; court decree cases decree copy. Hearing: attend AC (Land) office on SMS notice date with originals. Deed registration alone does NOT auto-mutate — separate application needed. If rejected: read AC (Land) order reason first; missing/wrong paper = fresh application; review to same AC (Land) or appeal to ADC (Revenue) within 30 days of order date, then Divisional Commissioner / Land Appeal Board stages — lawyer/AC Land guidance, deadlines count from order date. Wrong mutation in another name: mis case to AC (Land). Land helpline 16122 (24/7, not toll-free; abroad +8809612316122), complaint hotline.land.gov.bd. CHECK OFFICIAL — rules/fees can change; confirm portal/AC Land office. Pay online only, no cash to brokers.",
  "source": "mutation.land.gov.bd; Ministry of Land Jan/Feb 2026 fee directive (Tk 1,170 no extra), bhumipedia.land.gov.bd, bangladesh.gov.bd helpline 16122; appeal SAT Act stages, checked 17 Dec 2026."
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
   "অ্যাম্বুলেন্স",
   "emergency helpline",
   "emergency number",
   "national emergency",
   "helpline number",
   "joruri number",
   "emergency service bangladesh"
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
   "রেজাল্ট",
   "grading system",
   "গ্রেডিং",
   "A+ কত নম্বর",
   "GPA হিসাব",
   "gpa calculation",
   "চতুর্থ বিষয়",
   "4th subject",
   "golden A+",
   "মূল সনদ",
   "original certificate",
   "কয়টি শিক্ষা বোর্ড",
   "how many education boards",
   "ssc gpa kivabe"
  ],
  "text": "- 11 education boards run SSC/HSC and equivalents: 9 general boards (Dhaka, Rajshahi, Cumilla, Jashore, Chattogram, Barishal, Sylhet, Dinajpur, Mymensingh) + Madrasah Education Board (Dakhil/Alim) + Technical Education Board (SSC/HSC Vocational, diploma/polytechnic). - SSC/Dakhil/SSC Vocational at end of class 10; HSC/Alim/HSC Vocational at end of class 12. Streams: general, madrasah, technical-vocational. - Results official: educationboardresults.gov.bd / eduboardresults.gov.bd. Exam dates/routines change yearly — CHECK OFFICIAL board notice, never guess dates. Grading (SSC/HSC/Dakhil/Alim, 5.00 scale): A+ 80-100 = 5.00, A 70-79 = 4.00, A- 60-69 = 3.50, B 50-59 = 3.00, C 40-49 = 2.00, D 33-39 = 1.00, F 0-32 = 0.00; pass needs 33% in each subject/part as board rules state, two-paper subjects graded on combined marks. GPA: compulsory subjects points + 4th-subject bonus (4th point minus 2, only if positive), divided by number of compulsory subjects, capped at 5.00; F in a compulsory subject = overall fail/no GPA, failed 4th subject alone does not fail. \"Golden A+\" is a popular term, not printed on transcript. Original certificate/transcript are sent by board to own institution after result — collect from institution, not board counter first. For any fee/date answer end with: official site-এ যাচাই করে নিন: educationboardresults.gov.bd / own board site.",
  "source": "BANBEIS Bangladesh Education Statistics 2025 summary; Wikipedia list of BISE boards. Grading/4th-subject rule: Ministry of Education notifications 4 Jan 2003 + 2 Mar 2010 via board documents, checked 17 Dec 2026. Other-AI education entry verified claim by claim, not added as-is."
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
   "ssc prostuti",
   "BCS প্রিলিমিনারি নম্বর বণ্টন",
   "bcs preliminary marks distribution",
   "50th BCS syllabus marks",
   "বিসিএস কোন বিষয়ে কত নম্বর"
  ],
  "text": "- Study method (general guidance): syllabus checklist, textbook first, board/past questions, timed model tests, revise after 1 day/1 week, weak-topic notebook, sleep before exam. Milr gives practice MCQ one at a time with explanation; if unsure of an answer, say so. - BCS (Bangladesh Public Service Commission, bpsc.gov.bd): preliminary = 200 MCQ, 200 marks, 2 hours, 0.50 deducted per wrong answer. 50th BCS distribution (BPSC syllabus Dec 2025): Bangla 30, English 30, Bangladesh affairs 25, International affairs 25, Geography/environment/ disaster 10, General science 15, Computer/IT 15, Mathematical reasoning 20, Mental ability 15, Ethics/values/good governance 15. Distribution can change per circular — CHECK OFFICIAL circular for the specific BCS; older cycles differed (Bangla/English 35 each). - CORRECTION to older guides: other-AI 35/35/30/20 distribution is the OLD pattern. From 50th BCS (BPSC syllabus published 9 Dec 2025) it is Bangla 30, English 30, Bangladesh 25, International 25, Geography 10, Science 15, Computer 15, Maths 20, Mental ability 15, Ethics 15 = 200. Special BCS can differ. - Bank/primary/NTRCA: combined state-bank recruitment via Bangladesh Bank Bankers Selection Committee (BSC), its secretariat is called BSCS in notices — both names refer to same system, portal erecruitment.bb.org.bd; primary teacher DPE dpe.gov.bd; teacher registration NTRCA ntrca.gov.bd. Age/quota/fee/dates per circular CHECK OFFICIAL bpsc.gov.bd / erecruitment.bb.org.bd / dpe.gov.bd / ntrca.gov.bd. Guidebook alone is not enough: NCTB textbooks + constitution + past questions + timed mocks.",
  "source": "Prothom Alo/bdnews24 reporting BPSC 50th BCS syllabus, Dec 2025. 50th BCS distribution BPSC syllabus 9 Dec 2025 summaries; BSC/BSCS naming clarified from BB notices 2026-12-17."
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
   "টাঙ্গাইলের বিখ্যাত খাবার",
   "টাঙ্গাইলের বিখ্যাত মিষ্টি",
   "পোড়াবাড়ির চমচম",
   "পোড়াবাড়ি চমচম",
   "Tangail famous food",
   "Tangail famous sweet",
   "Porabari chomchom",
   "tangail er bikhyato khabar",
   "tangail bikhyato misti",
   "tangail upazila koyti",
   "মহেরা জমিদার বাড়ি মির্জাপুর",
   "Mohera Mirzapur Tangail",
   "Tangail Medical College"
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
   "ফসল",
   "rice season",
   "rice seasons",
   "boro aman aus",
   "when is boro harvested",
   "dhan er mousum",
   "rice cultivation bangladesh"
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
   "পানি",
   "general health",
   "health tips",
   "healthy habits",
   "exercise and sleep",
   "sustho thakar upay",
   "healthy diet",
   "সুস্থ থাকা",
   "সুস্থ থাকার উপায়",
   "ডাক্তার আসল কিনা",
   "BMDC যাচাই",
   "doctor verification Bangladesh",
   "bmdc verify",
   "জ্বরে অ্যান্টিবায়োটিক",
   "antibiotic jor hole",
   "IEDCR",
   "চিকুনগুনিয়া",
   "chikungunya Bangladesh"
  ],
  "text": "- General habits only, not diagnosis/prescription: WHO guidance — adults 150–300 min/week moderate activity (or 75–150 vigorous), children/youth 60 min/day; at least 400g fruit/vegetables daily; limit salt (<5g/day), free sugars and unhealthy fats; safe water, handwashing, cover food. Emergency: 999; health advice line 16263. Always end health answers with consult-a-doctor note. - Health system: Ministry of Health and Family Welfare (mohfw.gov.bd), DGHS (dghs.gov.bd), DGFP; disease outbreak info IEDCR (iedcr.gov.bd). Common seasonal problems include dengue, chikungunya, diarrhoea/cholera, typhoid, hepatitis/jaundice and non-communicable hypertension/diabetes/heart disease — general info only, Milr does NOT diagnose or prescribe dose; registered doctor decides. Fever myth: viral fever/dengue does not need antibiotic; self-starting antibiotic causes resistance and can hide illness. Verify a doctor: Bangladesh Medical & Dental Council registration search at verify.bmdc.org.bd (bmdc.org.bd) by registration number — name/degree/validity must match the person; no BMDC registration = do not trust as MBBS/BDS doctor. End health answers: general information, consult registered doctor / 16263, emergency 999.",
  "source": "WHO physical activity and healthy diet guidance summaries. | MOHFW/DGHS/IEDCR portals; BMDC verify.bmdc.org.bd checked 17 Dec 2026; other-AI health entry verified, not as-is."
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
   "টাঙ্গাইল টিএসসি",
   "টাঙ্গাইল টেকনিক্যাল স্কুল EIIN",
   "tangail technical school eiin"
  ],
  "text": "Tangail Government Technical School and College (টাঙ্গাইল সরকারি টেকনিক্যাল স্কুল ও কলেজ) — VERIFIED profile, answer institution questions in this structure (table: name/type/district/upazila/address/EIIN/code/postcode, then classes, admission, official site, sources; any field not here = say plainly it could not be confirmed, never fill from another institution): Type: government technical school and college, co-education, under Directorate of Technical Education (DTE) / Bangladesh Technical Education Board (BTEB). District: Tangail. Upazila: Tangail Sadar. Address: Bajitpur Road, Adi Tangail, Tangail Sadar, Tangail 1900. EIIN: 133685. BTEB institute code: 54029. Postcode: 1900. Official websites: tsc.tangail.gov.bd and tangailtsc.gov.bd. Classes/courses: JSC (Vocational), SSC (Vocational) and HSC (Vocational) — general education with vocational/technical subjects under BTEB. Admission is reported in classes 6, 7, 8, 9 and 11 subject to vacant seats at the board-fixed time — CHECK the current official admission notice for dates, seats, trades and fees; do not invent them. Establishment year and current trades/contact numbers: not verified here — say so plainly and point to the official site. It is NOT Tangail Polytechnic Institute (tangail.polytech.gov.bd, established 1991, Deula, 7 diploma technologies) and NOT Textile Institute Tangail or Tangail Technical Training Centre — never use their facts for this school. - Guard: Tangail Govt Technical School and College EIIN 133685 is a different institution from Tangail Polytechnic Institute and from Bindubasini/Saadat colleges.",
  "source": "EIIN 133685 + Bajitpur Road/Adi Tangail/Ward 12: locator.eduportalbd.com/institutes/?ins=133685 (BANBEIS-register directory) and bn.wikipedia govt TSC list (EIIN 133685, tangailtsc.gov.bd); BTEB institute code 54029 + address Adi Tangail, Bajitpur Road: btebcbt.gov.bd institute list; classes JSC/SSC/HSC (Voc) + admission classes 6/7/8/9/11 subject to seats: institution description via Instagram location page — CHECK official notice. Researched/verified 2026-12-17. Exact-phrase guard added 2026-12-17."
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
   "Karnafuli",
   "বাংলাদেশে নদী কয়টি",
   "how many rivers in Bangladesh",
   "nodi koyti",
   "1415 rivers",
   "জাতীয় দিবস",
   "national days bangladesh"
  ],
  "source": "https://en.banglapedia.org/index.php?title=River_and_Drainage_System | UNB parliament report 1415-river joint list 14 Apr 2025; bangladesh.gov.bd",
  "text": "Bangladesh has four major river systems: Brahmaputra-Jamuna, Ganges-Padma, Surma-Meghna and the Chattogram region system, whose main river is the Karnafuli. The Ganges becomes the Padma in Bangladesh; the Brahmaputra's main channel becomes the Jamuna. The Jamuna meets the Ganges/Padma near Goalandaghat, the Padma joins the Meghna at Chandpur, and the combined flow reaches the Bay of Bengal. River counts vary by source, so avoid one exact total. - River count: sources differ by definition; a joint list by Shipping/Water Resources ministries, NRCC, BWDB, DCs and river activists published 14 Apr 2025 lists 1,415 rivers (Shipping Minister in Parliament, UNB) — older agency counts (BWDB 405, NRCC 770 etc.) differ, so always say which list. CHECK OFFICIAL bwdb.gov.bd / bangladesh.gov.bd. - National days: 21 Feb Shaheed Dibosh/International Mother Language Day, 26 Mar Independence Day, 16 Dec Victory Day; holiday list CHECK OFFICIAL each year.",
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
   "khajna kivabe dibo",
   "খাজনা বকেয়া",
   "খাজনা জরিমানা",
   "২৫ বিঘা",
   "land tax arrears",
   "khajna bokeya",
   "dakhila download"
  ],
  "source": "Ministry of Land land development tax portal https://ldtax.gov.bd / land.gov.bd; Land Development Tax Act 2023 (tax year 1 July-30 June); helpline 16122",
  "text": "জমির খাজনার সরকারি নাম ভূমি উন্নয়ন কর, যা এখন অনলাইনে ভূমি মন্ত্রণালয়ের পোর্টাল ldtax.gov.bd-এ (land.gov.bd থেকেও যাওয়া যায়) পরিশোধ করা হয়; ভূমি অফিসে নগদ টাকা নেওয়া হয় না। ধাপগুলো হলো: মোবাইল নম্বর, NID ও জন্মতারিখ দিয়ে নাগরিক নিবন্ধন করা, জেলা-উপজেলা-মৌজা ও খতিয়ান নম্বর দিয়ে হোল্ডিং যোগ করা, ইউনিয়ন ভূমি অফিস হোল্ডিং অনুমোদন করলে দাবির পরিমাণ দেখে বিকাশ/নগদ/রকেট/কার্ডসহ পোর্টালের মাধ্যমে টাকা দেওয়া, তারপর QR কোডসহ অনলাইন দাখিলা ডাউনলোড করে সংরক্ষণ করা। করবছর ১ জুলাই থেকে ৩০ জুন; চলতি বছরের কর ৩০ জুনের মধ্যে দিলে জরিমানা এড়ানো যায়। দাবির পরিমাণ বা জমির তথ্য ভুল মনে হলে টাকা দেওয়ার আগেই আপত্তি জানাতে হয়। বকেয়া: ৩০ জুনের মধ্যে না দিলে বকেয়া; টানা তিন বছর বকেয়া থাকলে বার্ষিক ৬.২৫% জরিমানাসহ আদায় ও সার্টিফিকেট মামলা হতে পারে (ভূমি উন্নয়ন কর আইন ২০২৩), বকেয়া দাবি তামাদি হয় না। কৃষিনির্ভর ব্যক্তি/পরিবারের মোট কৃষিজমি ২৫ বিঘা (৮.২৫ একর) পর্যন্ত কর মওকুফ, বেশি হলে পুরো জমির কর; হার এলাকা/শ্রেণি অনুযায়ী পোর্টালই হিসাব দেখায়। দাখিলা হারালে ldtax অ্যাকাউন্টের দাখিলা মেনু থেকে আবার ডাউনলোড করা যায়; টাকা কেটে দাখিলা না এলে আবার না দিয়ে পেমেন্ট রিকনসিলিয়েশন। দাখিলা কর পরিশোধের প্রমাণ, একা মালিকানার চূড়ান্ত প্রমাণ নয়। ফি/হারের উত্তর শেষে: official site-এ যাচাই করে নিন: ldtax.gov.bd। সাহায্যের জন্য ভূমি সেবা হটলাইন ১৬১২২ (২৪/৭, টোল-ফ্রি নয়; বিদেশ থেকে +৮৮০৯৬১২৩১৬১২২)।",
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
   "nid card fee",
   "১৬ বছর",
   "১৭ বছর",
   "16 years nid",
   "17 years nid"
  ],
  "source": "Election Commission NID service portal https://services.nidw.gov.bd (ec.gov.bd); age 18, Form-2, biometrics at upazila/thana election office, first NID free, helpline 105",
  "text": "EC পরিপত্র ২২ ফেব্রুয়ারি ২০২৬ অনুযায়ী আবেদনের দিনে বয়স ১৬ বা ১৭ বছর পূর্ণ হলেও NID নিবন্ধন করে NID পাওয়া যায়; ভোট দেওয়া যাবে না, ১৮ বছর পূর্ণ হলে নাম স্বয়ংক্রিয়ভাবে ভোটার তালিকায় উঠবে। বাংলাদেশি নাগরিকের বয়স ১৮ বছর পূর্ণ হলে ভোটার হিসেবে নিবন্ধন করে জাতীয় পরিচয়পত্র (NID) পাওয়া যায়; ভোটার নিবন্ধন আর NID একই প্রক্রিয়া। আবেদন শুরু হয় নির্বাচন কমিশনের NID সেবা পোর্টাল services.nidw.gov.bd-এ নতুন নিবন্ধন ফরম পূরণ করে; ফরমের প্রিন্ট ও কাগজপত্র নিয়ে উপজেলা বা থানা নির্বাচন অফিসে গিয়ে ছবি, আঙুলের ছাপ ও চোখের আইরিস (বায়োমেট্রিক) দিতে হয়। সাধারণত অনলাইন জন্ম নিবন্ধন সনদ, SSC/সমমানের সনদ (থাকলে), ঠিকানার প্রমাণ (বিদ্যুৎ বিল/ভাড়ার রসিদ/হোল্ডিং ট্যাক্স রসিদ) এবং বাবা-মায়ের NID-এর কপি লাগে। প্রথমবার ভোটার নিবন্ধন ও NID বিনামূল্যে। আগে নিবন্ধিত হয়ে থাকলে আবার আবেদন করা যাবে না—দ্বৈত নিবন্ধন শাস্তিযোগ্য। নিবন্ধন শেষ হলে SMS আসে এবং পোর্টাল থেকে অনলাইন NID কপি ডাউনলোড করা যায়। সাহায্যের জন্য নির্বাচন কমিশনের হেল্পলাইন ১০৫।",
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
   "diploma vorti joggota",
   "পলিটেকনিক বিজ্ঞান বিভাগ",
   "diploma science lagbe",
   "DUET BSc",
   "ডিপ্লোমা সেমিস্টার",
   "diploma koy semester"
  ],
  "source": "Bangladesh Technical Education Board https://bteb.gov.bd and admission portal https://btebadmission.gov.bd; 2026-27 policy (4-year diploma after SSC, engineering GPA 3.00) Polytechnic any-group/semester/DUET: BTEB Admission Policy 2026 reports (GPA 3.00, Math 2.00, test 70+30) Dec 2026.",
  "text": "SSC বা সমমান পাসের পর সরকারি ও বেসরকারি পলিটেকনিক ইনস্টিটিউটে ৪ বছর মেয়াদি ডিপ্লোমা (ইঞ্জিনিয়ারিং, টেক্সটাইল, কৃষি, মেরিনসহ বিভিন্ন টেকনোলজি) পড়া যায়। ভর্তি হয় বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) কেন্দ্রীয় অনলাইন ব্যবস্থায় btebadmission.gov.bd ওয়েবসাইটে: SSC বোর্ড, রোল, রেজিস্ট্রেশন ও পাসের বছর দিয়ে আবেদন করে পছন্দের ইনস্টিটিউট, শিফট ও টেকনোলজির তালিকা দিতে হয়। যোগ্যতা প্রোগ্রাম অনুযায়ী আলাদা; যেমন ২০২৬-২৭ শিক্ষাবর্ষে সরকারি ডিপ্লোমা ইন ইঞ্জিনিয়ারিংয়ে ন্যূনতম GPA ৩.০০ লেগেছিল এবং সরকারি প্রতিষ্ঠানে ভর্তি পরীক্ষা হয়েছিল। আবেদনের তারিখ, ফি, GPA শর্ত ও পরীক্ষার নিয়ম প্রতি বছর BTEB-এর ভর্তি নীতিমালায় বদলাতে পারে, তাই আবেদনের আগে bteb.gov.bd ও btebadmission.gov.bd-এর সর্বশেষ বিজ্ঞপ্তি দেখতে হবে। ডিপ্লোমা শেষে চাকরির পাশাপাশি প্রকৌশল বিশ্ববিদ্যালয়ে উচ্চশিক্ষার পথও থাকে। Science group in SSC is NOT mandatory for Diploma in Engineering: any group (science/humanities/business) can apply if minimum GPA and Mathematics grade in the yearly BTEB policy are met (2026-27 govt: overall GPA 3.00, Mathematics GPA 2.00 reported; merit = admission test 70 + SSC result 30). Course is 4 years / 8 semesters. After diploma, BSc engineering path exists at DUET (govt, competitive) and approved private universities; diploma holders also apply for sub-assistant engineer and similar posts per circular. Short computer/skill courses: BTEB-approved centres / TTC / Youth Development — verify centre approval before paying.",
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
   "HSC er por vorti",
   "GST কয়টি বিশ্ববিদ্যালয়",
   "guccho koyti",
   "GST second time",
   "GST কয়টি বিশ্ববিদ্যালয় গুচ্ছ ভর্তি",
   "গুচ্ছ ভর্তি কয়টি বিশ্ববিদ্যালয়"
  ],
  "source": "GST integrated admission portal https://gstadmission.ac.bd; 2026-27 circular/revised notice (application 15 Dec 2026-15 Jan 2027, unit GPA rules) GST 20 universities/second-time: Daily Campus/New Age Jan 2026, Prothom Alo via reports.",
  "text": "HSC পাসের পর পাবলিক বিশ্ববিদ্যালয়ে ভর্তির একটি বড় পথ হলো GST (General, Science and Technology) গুচ্ছভিত্তিক সমন্বিত ভর্তি পরীক্ষা, যেখানে একটি পরীক্ষা দিয়েই অনেকগুলো পাবলিক বিশ্ববিদ্যালয়ে আবেদন করা যায়; আবেদন হয় অফিসিয়াল ওয়েবসাইট gstadmission.ac.bd-এ। ইউনিট HSC-র বিভাগ অনুযায়ী: A ইউনিট বিজ্ঞান, B ইউনিট মানবিক, C ইউনিট ব্যবসায় শিক্ষা। ২০২৬-২৭ শিক্ষাবর্ষে আবেদন চলেছে ১৫ ডিসেম্বর ২০২৬ থেকে ১৫ জানুয়ারি ২০২৭ পর্যন্ত; যোগ্যতায় SSC ও HSC-তে ন্যূনতম GPA লেগেছে (A ইউনিটে প্রতিটিতে ৩.০০ ও মোট ৬.৫০; B ও C ইউনিটে প্রতিটিতে ২.৭৫ ও মোট ৬.০০, চতুর্থ বিষয়সহ)। তারিখ, ফি ও GPA শর্ত প্রতি বছর বদলায় এবং মাঝপথে সংশোধনীও আসতে পারে, তাই আবেদন ও টাকা দেওয়ার আগে gstadmission.ac.bd-এর সর্বশেষ নোটিশ যাচাই করতে হবে। এ ছাড়া ঢাকা বিশ্ববিদ্যালয়সহ কিছু বিশ্ববিদ্যালয়ের নিজস্ব ভর্তি পরীক্ষা এবং জাতীয় বিশ্ববিদ্যালয়ের অধীনে কলেজে অনার্স ভর্তির আলাদা ব্যবস্থা আছে। GST member count changes by session (20 universities in 2025-26 after Naogaon University joined Jan 2026; some public universities — DU, JU, RU, CU, BUET, Jagannath, SUST, Khulna, Cumilla, Hajee Danesh — run own tests outside GST). Second-time (previous HSC year) candidates were allowed in 2025-26 GST — CHECK OFFICIAL gstadmission.ac.bd circular each session.",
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
   "jor hole ki korbo",
   "জলাতঙ্ক টিকা কোথায়",
   "rabies vaccine kothay pabo",
   "kukur kamrale tika",
   "সরকারি হাসপাতাল টিকিট",
   "outdoor ticket govt hospital",
   "eappointment dghs",
   "hospital ticket koto taka",
   "UHFWC",
   "union health centre"
  ],
  "source": "DGHS Shastho Batayon 16263 (resumed 10 Dec 2026 after suspension, reported by bdnews24/Financial Express); emergency 999 | DGHS facility structure; DGHS animal bite guideline 2021 (district rabies centres free vaccine/RIG, wash 15 min); Daily Star Nov 2025 shortage; eappointment.dghs.gov.bd reports Dec 2026; ticket ~Tk10 varies CHECK.",
  "text": "অসুস্থ হলে প্রথমে কাছের কমিউনিটি ক্লিনিক বা ইউনিয়ন স্বাস্থ্যকেন্দ্রে প্রাথমিক চিকিৎসা, টিকা ও পরিবার পরিকল্পনা সেবা পাওয়া যায়; বেশি প্রয়োজনে উপজেলা স্বাস্থ্য কমপ্লেক্স, তারপর জেলা হাসপাতাল বা মেডিকেল কলেজ হাসপাতালে যেতে হয়। ফোনে চিকিৎসকের পরামর্শের জন্য সরকারি স্বাস্থ্য বাতায়ন হেল্পলাইন ১৬২৬৩ বিনামূল্যে ২৪ ঘণ্টা চালু আছে (২০২৬ সালের নভেম্বরে কিছুদিন বন্ধ থাকার পর ডিসেম্বরে আবার চালু হয়েছে); সেখান থেকে বাসায় কী করা যাবে আর কখন হাসপাতালে যেতে হবে তা জানা যায়। জরুরি অবস্থায় (যেমন অজ্ঞান হওয়া, শ্বাসকষ্ট, বুকে ব্যথা, বেশি রক্তপাত) দেরি না করে নিকটস্থ হাসপাতালে যেতে হবে বা জাতীয় জরুরি সেবা ৯৯৯-এ কল করতে হবে। Milr সাধারণ তথ্য দিতে পারে, কিন্তু রোগ নির্ণয় বা ওষুধের ডোজের জন্য অবশ্যই নিবন্ধিত চিকিৎসকের পরামর্শ নিতে হবে; নিজে নিজে অ্যান্টিবায়োটিক খাওয়া উচিত নয়। - Care levels: Community Clinic (village primary care) -> Union Health & Family Welfare Centre (UHFWC) -> Upazila Health Complex -> District/General Hospital -> Medical College / specialised hospital. Govt outdoor ticket is nominal, often Tk 10 at large hospitals but varies by institute — CHECK counter/board; some hospitals take online outdoor appointment at eappointment.dghs.gov.bd. Listed essential medicines are free at govt facilities subject to stock; if stock out, prescription may need outside pharmacy — ask hospital dispensary, do not pay broker. Rabies (dog/cat bite): wash wound with soap + running water 15 minutes at once, then go same day to District Rabies Prevention & Control Centre at district hospital / IDH Mohakhali Dhaka / BITID Chattogram; many upazila complexes also give it. Govt rabies vaccine+RIG is supplied free, but stock shortages happen (reported Chattogram Nov 2025) — if unavailable there, ask referral immediately, do not wait at home. Doctor decides vaccine/RIG by wound category. General info only, not diagnosis.",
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
   "tika kokhon dite hoy",
   "HPV টিকা",
   "HPV vaccine Bangladesh",
   "গর্ভবতী টিকা",
   "pregnant vaccine Td",
   "Td tika",
   "tika card hariye gele",
   "vaccine card lost"
  ],
  "source": "DGHS Expanded Programme on Immunization (EPI) national schedule via WHO/UNICEF reporting; TCV at 15 months in routine EPI from 1 Aug 2026 | DGHS EPI schedule Dec 2024 + HPV girls 10 Jul 2025 + TCV 15mo 1 Aug 2026 via WHO/UNICEF/BSS reporting checked 17 Dec 2026.",
  "text": "বাংলাদেশে শিশুদের নিয়মিত টিকা দেওয়া হয় সরকারি EPI কর্মসূচিতে, সম্পূর্ণ বিনামূল্যে—কমিউনিটি ক্লিনিক, উপজেলা স্বাস্থ্য কমপ্লেক্স, সরকারি হাসপাতাল ও নির্ধারিত টিকাদান কেন্দ্রে। মূল সূচি হলো: জন্মের পর যত তাড়াতাড়ি সম্ভব BCG (যক্ষ্মা); ৬, ১০ ও ১৪ সপ্তাহ বয়সে পেন্টাভ্যালেন্ট (ডিপথেরিয়া, হুপিং কাশি, ধনুষ্টংকার, হেপাটাইটিস বি ও Hib), মুখে খাওয়ার পোলিও (OPV) এবং PCV টিকার ডোজগুলো, সঙ্গে নির্ধারিত বয়সে ইনজেকশন পোলিও (fIPV); ৯ মাসে MR-১ এবং ১৫ মাসে MR-২ (হাম ও রুবেলা); ২০২৬ সালের ১ আগস্ট থেকে ১৫ মাস বয়সে টাইফয়েডের TCV টিকাও নিয়মিত সূচিতে যুক্ত হয়েছে। কোনো ডোজের তারিখ মিস হয়ে গেলে ভয় না পেয়ে টিকা কার্ড নিয়ে নিকটস্থ EPI কেন্দ্রে গেলে স্বাস্থ্যকর্মী পরের তারিখ ঠিক করে দেবেন। টিকা কার্ড যত্নে রাখতে হবে এবং কার্ডে লেখা তারিখই চূড়ান্ত—সূচি বদলালে কেন্দ্র থেকে জানা যাবে। - Also in EPI: HPV single dose for girls aged 10 years (from Jul 2025, school/centre campaign as announced); Td (tetanus-diphtheria, older name TT) for women 15-49 years in 5-dose schedule and in pregnancy as health worker advises — card/centre date is final. Keep EPI card safely for school admission/travel proof; if card lost or dose missed, go to nearest EPI centre/community clinic with child — health worker checks record and sets catch-up date, do not restart from zero on own decision. EPI vaccines are free at govt centres; private vaccine price/brand is separate — CHECK centre.",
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
   "aman dhan",
   "খরিপ রবি মৌসুম",
   "kharif rabi mousum",
   "fosoler mousum",
   "crop seasons Bangladesh",
   "পাট মৌসুম",
   "jute season"
  ],
  "source": "USDA Foreign Agricultural Service Grain and Feed reports for Bangladesh, based on DAE data (boro Dec-Jan/Apr-May, aus Apr-May/Aug-Sep, aman Jul-Aug/Nov-Dec) | BBS/Banglapedia crop season definitions via agricultural studies; DAE crop calendar general.",
  "text": "বাংলাদেশে ধান হয় তিন মৌসুমে। বোরো শীতকালীন ধান: ডিসেম্বর–জানুয়ারিতে রোপণ, এপ্রিল–মে মাসে কাটা হয়; এটি সেচনির্ভর এবং বছরের সবচেয়ে বেশি ধান বোরো থেকেই আসে। আউশ প্রাক-বর্ষার ধান: এপ্রিল–মে মাসে বপন/রোপণ, আগস্ট–সেপ্টেম্বরে কাটা হয়; তিন মৌসুমের মধ্যে আউশ সবচেয়ে ছোট। আমন বর্ষার ধান: জুলাই–আগস্টে রোপণ, নভেম্বর–ডিসেম্বরে কাটা হয়; আমনের আবাদি জমি সবচেয়ে বেশি এবং এটি মূলত বৃষ্টিনির্ভর। এলাকা, জাত ও আবহাওয়া অনুযায়ী রোপণ-কাটার সময় কিছুটা এগোতে-পিছোতে পারে। কোন জাতে কখন বীজতলা, সার ও সেচ দিতে হবে তা জানতে উপজেলা কৃষি অফিস বা কৃষি কল সেন্টার ১৬১২৩-এ পরামর্শ নেওয়া যায়। - Crop seasons (approx, definitions vary slightly): Kharif-1 mid-Mar to mid-Jul (Aus rice, jute, sesame, summer vegetables, maize); Kharif-2 mid-Jul to mid-Oct/Nov (transplanted Aman rice, monsoon vegetables); Rabi mid-Oct/Nov to mid-Mar (Boro rice, wheat, maize, potato, mustard, lentil, onion, winter vegetables). Rice season months differ from crop-season boundaries because nursery/transplant/harvest extend beyond. Exact sowing date by variety/region/weather — DAE/upazila agriculture office advice first.",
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
   "krishoker janala",
   "মাটি পরীক্ষা",
   "mati porikkha",
   "soil test Bangladesh",
   "SRDI soil",
   "উপকারী পোকা",
   "upokari poka",
   "কীটনাশক সতর্কতা",
   "pesticide safety",
   "gypsum zinc fertilizer price"
  ],
  "source": "Ministry of Agriculture fertilizer price order 10 Apr 2023 via moa.gov.bd (urea/TSP 27, DAP 21, MOP 20 BDT/kg at farmer level); DAE Krishi Call Centre 16123 | MoA fertilizer order 10 Apr 2023 (4 fertilizers only); SRDI mobile soil lab Tk25 Nov 2024 Jagonews24; DAE pesticide/IPM guidance general.",
  "text": "কৃষকের জন্য ইউরিয়া, TSP, DAP ও MOP সারের দাম সরকার নির্ধারণ করে দেয়। ২০২৩ সালের ১০ এপ্রিলের কৃষি মন্ত্রণালয়ের আদেশ অনুযায়ী কৃষক পর্যায়ে প্রতি কেজি ইউরিয়া ২৭ টাকা, TSP ২৭ টাকা, DAP ২১ টাকা এবং MOP (পটাশ) ২০ টাকা; এই দাম পরবর্তী আদেশ না আসা পর্যন্ত কার্যকর বলে জানানো হয়েছে, তবে কেনার আগে কৃষি মন্ত্রণালয়ের ওয়েবসাইট (moa.gov.bd) বা উপজেলা কৃষি অফিসে হালনাগাদ দাম যাচাই করা উচিত। সার কিনতে হয় অনুমোদিত ডিলার/খুচরা বিক্রেতার কাছ থেকে; বেশি দাম চাইলে উপজেলা কৃষি অফিসে অভিযোগ করা যায়। ফসলের রোগ-পোকা, সারের পরিমাণ ও চাষের পরামর্শের জন্য কৃষি সম্প্রসারণ অধিদপ্তরের (DAE) কৃষি কল সেন্টার ১৬১২৩-এ কল করা যায়, আর মাঠপর্যায়ে সাহায্য করেন ইউনিয়নের উপসহকারী কৃষি কর্মকর্তা। মাটি পরীক্ষা করে সার দিলে খরচ কমে ও ফলন ভালো হয়; বৃষ্টির ঠিক আগে সার দিলে তা ধুয়ে নষ্ট হতে পারে। - Balanced fertilizer: urea (N), TSP/DAP (P; DAP also has N), MOP (K), gypsum (S), zinc etc. — more urea alone makes plants soft/lodging and pest/disease worse. Govt fixed farmer price covers urea/TSP/DAP/MOP only; gypsum/zinc/boron/mixed fertilizer has no fixed retail price in that order — market price, CHECK dealer/DAE. Soil test: SRDI (srdi.gov.bd) regional/mobile labs and upazila agriculture office route; mobile-lab campaign fee was reported Tk 25 subsidised in Nov 2024 round — current fee/schedule CHECK OFFICIAL SRDI/upazila office, do not quote old fee as today. Beneficial insects (ladybird, spider, damselfly) eat pests — do not spray without need; pesticide only registered product, label dose, protective gear, pre-harvest interval (PHI) wait before harvest, advice from SAAO/16123, never seller word alone.",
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
   "mongol shovajatra",
   "বাংলাদেশের উৎসব",
   "festivals of Bangladesh",
   "eid puja boishakh",
   "বৈসাবি",
   "Boisabi festival"
  ],
  "text": "Pohela Boishakh is the Bengali New Year, celebrated in Bangladesh on 14 April every year. People wear festive clothes (often white with red), visit Boishakhi fairs (mela), eat traditional food, and greet each other with 'Shubho Noboborsho'. In Dhaka, Chhayanaut sings at Ramna Batamul at dawn, and Dhaka University Faculty of Fine Art students/teachers organise the colourful Mangal Shobhajatra procession with large masks and floats. UNESCO inscribed 'Mangal Shobhajatra on Pahela Baishakh' in 2016 on the Representative List of the Intangible Cultural Heritage of Humanity; UNESCO notes the tradition began in 1989. The procession's official name/arrangements can change by year — CHECK current-year announcements before stating a new name or route. - Other major festivals: Eid-ul-Fitr, Eid-ul-Adha, Durga Puja, Buddha Purnima, Christmas, and hill peoples' Boisabi/Boisu/Sangrai/Bijhu new-year festivals. Pohela Boishakh follows Bengali calendar (14 April in Bangladesh), not a fixed English-calendar rule everywhere. CHECK OFFICIAL holiday list for dates each year (Eid dates depend on moon sighting).",
  "source": "UNESCO ICH https://ich.unesco.org/en/RL/mangal-shobhajatra-on-pahela-baishakh-01091 ; https://en.wikipedia.org/wiki/Bengali_New_Year | bangladesh.gov.bd/moca.gov.bd festival list verified 2026-12-17"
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
   "bidesh theke taka",
   "রেমিট্যান্স প্রণোদনা",
   "remittance incentive 2.5",
   "probashi taka pronodona",
   "হুন্ডি",
   "hundi taka pathano"
  ],
  "text": "Remittance — money sent home by Bangladeshi workers abroad (probashi) — is one of Bangladesh's two big foreign-currency earners, alongside garments. CHECK/year: Bangladesh Bank recorded workers' remittance inflows of about US$30.33 billion in FY2024-25. Monthly and yearly totals change a lot, so always state the period and tell users to CHECK Bangladesh Bank's latest remittance statistics for current figures; never quote a monthly figure from memory as current. Remittance should be sent through legal banking/mobile-banking channels (bank, bKash/Nagad etc. via authorised agents) so families get it safely and the country records it; warn against hundi/illegal channels and never share OTP/PIN with anyone claiming to 'release' remittance money. - Cash incentive: 2.5% government incentive on remittance through legal bank/exchange-house/licensed MFS channel (since 1 Jan 2022, continued in FY2026-27 budget) — Tk 1,00,000 legal remittance = extra Tk 2,500 to receiver, usually added with main amount, no separate application/documents needed for incentive since May 2022. Hundi is illegal, gets NO incentive and no protection if money lost. Rate can change by budget/Bangladesh Bank circular — CHECK OFFICIAL bb.org.bd/bank before large transfer. Never share OTP/PIN to 'release' remittance.",
  "source": "Bangladesh Bank Balance of Payments yearly table (workers' remittances FY2024-25 US$30,329m) https://www.bb.org.bd/econdata/bopgraph/bop_yearly.pdf | BB FE Circular Letter 01/2022 2.5%; FY2026-27 budget continuation Prothom Alo/BSS Jun 2026; no-documents May 2022."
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
   "train ticket",
   "BRTA",
   "বিআরটিএ",
   "BIWTA",
   "লঞ্চের টিকিট",
   "launch ticket",
   "ড্রাইভিং লাইসেন্স",
   "driving licence",
   "driving license",
   "ফিটনেস সার্টিফিকেট",
   "vehicle fitness",
   "সড়ক দুর্ঘটনা ক্ষতিপূরণ",
   "road accident compensation",
   "BRTA trustee board",
   "bsp.brta.gov.bd",
   "brta service portal",
   "jatayat ticket"
  ],
  "text": "Bangladesh moves by road, rail, river and air. In towns: cycle-rickshaws (often colourfully painted) for short trips, CNG auto-rickshaws, local buses, and ride-hailing cars/bikes in big cities — agree CNG/rickshaw fare before starting where there is no meter/app fare. Between districts: intercity buses (AC and non-AC) from Dhaka and divisional cities, Bangladesh Railway intercity trains, and river launches/steamers, famous on southern routes such as overnight Dhaka-Barishal from Sadarghat. Main seaports are Chattogram (largest, handles most external trade), Mongla and Payra; main international airports are Hazrat Shahjalal (Dhaka), Shah Amanat (Chattogram) and Osmani (Sylhet). Fares, train times, launch schedules and ticket rules change — CHECK eticket.railway.gov.bd for trains and the operator/BIWTA for launches; travel early in Eid holidays and avoid overloaded boats in bad weather. - Authorities: Bangladesh Railway railway.gov.bd / eticket.railway.gov.bd, helpline 131; BRTA brta.gov.bd + service portal bsp.brta.gov.bd (driving licence learner/smart/e-licence, vehicle registration, fitness, tax token, route permit — fees CHECK OFFICIAL bsp.brta.gov.bd); BIWTA biwta.gov.bd for launch/ferry ghats and river safety; BRTC + private buses. - Train tickets ONLY eticket.railway.gov.bd / Rail Sheba app (developer Bangladesh Railway) / authorised counter — never Facebook/black-market sellers; carry NID/birth registration/passport matching ticket. Fares/schedules/tolls CHECK OFFICIAL that day. - Launch: bad weather/cyclone signal can suspend sailings; do not board overloaded launch, use life jacket, follow BIWTA/ghat notice. - Road accident financial help: BRTA Trustee Board (Financial Assistance Fund, Road Transport Act 2018) — apply Form-32 to Trustee Board Chairman or online via BSP within 90 days of accident (BRTA announcement Nov 2026; older rules said 30 days, so do not delay and CHECK OFFICIAL brta.gov.bd); reported minimums death Tk 5 lakh, loss of limb/life-altering injury Tk 3 lakh, recoverable serious injury Tk 1 lakh; keep FIR, medical/death certificate, NID, heir proof. This is general information, not legal advice.",
  "source": "https://ask-bangladesh.com/transport ; https://www.visaja.com/bangladesh/getting-around (modes, Sadarghat launches, airports); port facts cross-checked Dec 2026 | railway.gov.bd/eticket 131; bsp.brta.gov.bd services; BIWTA; BRTA trustee 90-day/Form-32 bdnews Nov 2026 + Road Transport Rules amounts Daily Star; verified 2026-12-17, other-AI not as-is"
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
   "jomuna shetu",
   "কর্ণফুলী টানেল",
   "Karnaphuli Tunnel",
   "পদ্মা সেতু টোল",
   "Padma Bridge toll",
   "যমুনা সেতু টোল",
   "Jamuna Bridge toll",
   "বঙ্গবন্ধু সেতু নাম",
   "bridge toll koto",
   "shetu toll"
  ],
  "text": "Dhaka Metro Rail MRT Line 6 is Bangladesh's first rapid-transit (metro) line: the Uttara North-Agargaon section opened in December 2022 and Agargaon-Motijheel in November 2023, about 20.1 km operational with 16 elevated stations; extensions/other lines are under construction — CHECK dmtcl.gov.bd for current stations, hours and fares. Padma Bridge (Padma Multipurpose Bridge), about 6.15 km road-and-rail bridge over the Padma river between Mawa (Munshiganj) and Janjira (Shariatpur), opened on 25 June 2022 and directly linked the south-west with Dhaka. Jamuna Bridge (Bangabandhu Bridge) over the Jamuna at Bhuapur, Tangail-Sirajganj, links the north-west with the capital. Tolls and train services over these bridges change — CHECK official notices for current toll/fare. - Name correction: Bangabandhu Bridge was renamed Jamuna Bridge and Bangabandhu Sheikh Mujibur Rahman Tunnel renamed Karnaphuli Tunnel by Bridges Division circular 26 Feb 2025 — use Jamuna Bridge / Karnaphuli Tunnel as current names. Separate Jamuna Railway Bridge opened 2025. - Tolls differ by bridge/vehicle and change by gazette — CHECK OFFICIAL bba.gov.bd / toll plaza board before travel; last verified car rates (Nov 2026 guides from BBA rates): Padma Bridge car Tk 750, Jamuna Bridge car Tk 550, Karnaphuli Tunnel car Tk 200, per crossing; ETC tag lanes where available, do not assume bKash works at every plaza.",
  "source": "https://en.wikipedia.org/wiki/MRT_Line_6 ; https://en.wikipedia.org/wiki/Dhaka_Metro ; Padma Bridge opening/length cross-checked https://admissiontestbd.com/medical-admission/study/bangladesh-affairs/current-affairs | Bridges Division rename 26 Feb 2025 Daily Star; BBA toll rates via Nov 2026 toll guides CHECK bba.gov.bd"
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
   "gd.police",
   "জিডি ফি",
   "GD fee",
   "gd korte taka lage",
   "হারানো সার্টিফিকেট জিডি",
   "lost certificate gd",
   "police gd online"
  ],
  "text": "Online GD (General Diary) — Bangladesh Police: gd.police.gov.bd or the official Online GD app (publisher: Bangladesh Police). Register once with NID number + date of birth, live photo, mobile OTP; then choose GD type (lost/found document, phone, certificate etc.), district + police station, describe date/time/place/details, attach evidence if any, submit; accepted GD gives a digital copy with GD number + investigating officer details, downloadable/trackable in the account. All GD types at every police station online since September 2025 (Police Headquarters announcement). No government fee for a GD — online or at the station; never pay anyone. Help: 01320-001428, gd@police.gov.bd. A GD records information; a criminal case (FIR) is different — for theft/assault/cognizable offence or any emergency, go to the police station / call 999 first. Keep the GD copy for NID/passport/phone replacement steps. - GD is a record of information, NOT a criminal case/FIR and does not guarantee recovery; theft/assault/cognizable offence needs case at police station, emergency 999. No govt fee for GD online or station — anyone demanding fee is wrong. Lost NID reissue: GD is not mandatory since EC removed condition Sep 2025 (see NID chunk), GD optional for own protection. General information only, not legal advice; for a real case take advice from lawyer/legal aid 16699.",
  "source": "Bangladesh Police Online GD announcements reported BSS/Dhaka Tribune/bdnews24 + jagonews24 guide (gd.police.gov.bd, NID+mobile+live photo, digital copy), checked 2026-12-17. | police.gov.bd/gd.police.gov.bd; EC Sep 2025; verified 2026-12-17"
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
   "mobile banking safety",
   "বিকাশ ভুল নম্বরে টাকা",
   "bkash vul number taka",
   "wrong number bkash refund",
   "ব্যাংক অভিযোগ 16236",
   "bank ovijog kothay",
   "rocket helpline 16216",
   "upay helpline 16268",
   "ব্যাংক হিসাব খুলতে কি লাগে",
   "bank account khulte ki lage",
   "bank account open documents",
   "e-KYC bank account",
   "otp dibo na",
   "প্রতারণা লিংক",
   "scam link",
   "lottery scam"
  ],
  "text": "bKash/Nagad/Rocket safety: the company, bank or government NEVER calls/SMS asking for PIN, OTP or password — anyone asking is a fraud, hang up. Never dial a code someone tells you to 'receive' money, never send money to 'verify' an account, beware fake prize/lottery/job and look-alike Facebook pages. Check the number carefully before sending; money sent to a wrong number is hard to recover — contact the official helpline from the app/website immediately (type the official address yourself). Keep PIN secret, use app lock, update the app from Play Store/App Store only. If scammed: call official helpline at once, file a GD (gd.police.gov.bd / police station) with number, time, amount and screenshots, and call 999 if threatened. - Helplines (call yourself, never trust incoming caller): bKash 16247, Nagad 16167, Rocket 16216, Upay 16268. Wrong-number money: call provider helpline immediately with transaction ID, ask to freeze/return process, keep SMS/screenshot; if fraud/threat, GD at police station/gd.police.gov.bd + 999 if threatened. No 'security code/OTP' can refund money — anyone asking OTP/PIN to return money is fraud. Bank/MFS complaint: first provider branch/complaint cell, then Bangladesh Bank Customer Interest Protection Centre (CIPC) 16236 office hours working days, email bb.cipc@bb.org.bd, online form at bb.org.bd. - Bank account opening: NID (or passport / birth registration + photo ID), photos, nominee NID+photo, mobile, address proof (utility bill) and income source as bank asks; e-TIN where applicable / proof of return for large deposits. Many banks open by e-KYC in official app (NID + selfie face verification, Bangladesh Bank e-KYC guidelines 2026) with possible lower limits until full KYC. Account types: savings, current, FDR, DPS — charges/interest differ by bank, CHECK OFFICIAL bank schedule before opening. Never share PIN/OTP/password with bank/MFS/govt caller — they never ask. - Same OTP rule everywhere: lottery/prize/job/loan links asking OTP, PIN or advance fee are fraud. Verify by typing official site/app yourself.",
  "source": "General mobile-banking fraud pattern + Bangladesh Bank/operator safety guidance; GD route gd.police.gov.bd. No fees/numbers quoted from memory — helpline from official app/site. | BB CIPC bb.org.bd 16236 procedure; BB e-KYC guidelines Mar 2026; provider helplines official sites checked Dec 2026. | verified 2026-12-17"
 },
 {
  "id": "gov-legal-aid-16699",
  "topic": "gov",
  "keywords": [
   "আইনি সহায়তা",
   "ফ্রি আইনজীবী",
   "legal aid",
   "16430",
   "16699",
   "NLASO",
   "aini sohayota",
   "gorib aini sahajjo",
   "16430 old number",
   "legal aid helpline number",
   "আইনি সহায়তা হেল্পলাইন",
   "বিনামূল্যে আইনজীবী",
   "free lawyer bangladesh",
   "নারী নির্যাতন হেল্পলাইন 109",
   "child helpline 1098",
   "শিশু হেল্পলাইন",
   "balyo bibah helpline",
   "child marriage helpline"
  ],
  "text": "- Government free legal aid for poor/disadvantaged people: National Legal Aid Services Organisation (NLASO) under Law and Justice Division; district legal aid offices usually in district judge court premises. - IMPORTANT number change: old toll-free helpline 16430 was replaced by new toll-free 16699 (BSS report 18 Nov 2025, NLASO notification). Do not present 16430 as current without checking; CHECK OFFICIAL NLASO/judiciary.gov.bd site for current number before calling. - Helpline gives initial legal advice/information and directs to district legal aid office for lawyer/mediation help if eligible. Emergency violence/threat: call 999 first; violence against women/children 109. - CORRECTION of other-AI entry: 16430 is the OLD number. Current toll-free legal aid helpline is 16699 (NLASO notification, BSS 18 Nov 2025); do not give 16430 as current. District legal aid offices (judge court premises) + Supreme Court legal aid; eligibility for insolvent/disadvantaged people under Legal Aid Services Act, mediation may apply — CHECK OFFICIAL nlaso.gov.bd. - Women/children violence, dowry, child marriage: National Helpline 109 (MoWCA, toll-free 24h); child at risk/lost/abuse/labour: Child Helpline 1098; immediate danger 999 first. - This is general information, not legal advice for a specific case.",
  "source": "https://www.bssnews.net/news/333144 (BSS 18 Nov 2025: NLASO helpline changed 16430 to 16699); NLASO/judiciary.gov.bd district legal aid offices. | BSS 18 Nov 2025 NLASO 16430->16699; MoWCA 109 / DSS 1098 national portal; verified 2026-12-17"
 },
 {
  "id": "gov-marriage-registration-nikah",
  "topic": "gov",
  "keywords": [
   "বিবাহ নিবন্ধন",
   "নিকাহ",
   "কাবিননামা",
   "কাজী",
   "marriage registration",
   "nikah registrar",
   "kabinnama",
   "biye registration"
  ],
  "text": "- Muslim marriage registration is compulsory in Bangladesh (Muslim Marriages and Divorces (Registration) Act 1974): licensed Nikah Registrar (kazi) for the area registers it; if kazi solemnises, registers at once; if someone else solemnises, bridegroom must report to kazi within 30 days. Non-registration is an offence but does not by itself void the marriage — proof problems arise for dower (denmohor), inheritance, visa. - Kabinnama/nikahnama records dower and whether divorce power is delegated to wife (talaq-e-tafweez) — read that column carefully. Collect attested copy + fee receipt. Minimum marriage age: 21 men, 18 women (Child Marriage Restraint Act 2017). - Fees by dower amount and online registration rollout change: CHECK OFFICIAL Law and Justice Division / local kazi office fee before paying; no nationwide online nikahnama verification assumed — verify entry with registering kazi.",
  "source": "Muslim Marriages and Divorces (Registration) Act 1974 ss.3-5; Child Marriage Restraint Act 2017; fee/online rules CHECK OFFICIAL (2022/2025 amendments reported Dec 2026)."
 },
 {
  "id": "gov-divorce-talaq-notice-90days",
  "topic": "gov",
  "keywords": [
   "তালাক",
   "ডিভোর্স",
   "বিবাহ বিচ্ছেদ",
   "divorce",
   "talaq notice",
   "90 days",
   "talak notice chairman",
   "khula"
  ],
  "text": "- Muslim talaq in Bangladesh does NOT take effect when spoken (Muslim Family Laws Ordinance 1961 s.7): husband must give written notice as soon as possible to Union Parishad Chairman / Pourashava Chairman / City Corporation Mayor (wife's area) and copy to wife. Chairman forms Arbitration Council within 30 days for reconciliation. Talaq takes effect 90 days after Chairman receives notice (or end of pregnancy if later), unless revoked before. No notice = 90-day clock does not start and is an offence. - Wife routes: delegated right in kabinnama (tafweez), khula by agreement, or Family Court suit — same notice/90-day route generally applies. After effective, register divorce with Nikah Registrar and collect certified copy. Fees/process CHECK OFFICIAL; take legal advice for own case, legal aid 16699 (check current).",
  "source": "Muslim Family Laws Ordinance 1961 ss.7-8; Muslim Marriages and Divorces (Registration) Act 1974 s.6; Family Courts Act 2023."
 },
 {
  "id": "gov-land-khatian-types-porcha",
  "topic": "gov",
  "keywords": [
   "খতিয়ান",
   "পর্চা",
   "CS SA RS BS",
   "khatian types",
   "porcha",
   "jomir khatian",
   "dlrms",
   "e-porcha",
   "খতিয়ান অনলাইন",
   "পর্চা অনলাইন",
   "cs sa rs bs parthokko",
   "khatian online copy",
   "porcha kivabe pabo"
  ],
  "text": "- Khatian = record of rights for a mouza (who holds land, share, dag/plot numbers, class, area). Porcha in everyday speech = copy of khatian; strictly math porcha is draft copy given during survey for checking — final published/certified khatian counts. - Survey generations: CS Cadastral Survey (1888-1940, British, root record); SA State Acquisition (1956-early 1960s after zamindari abolition, many errors, not full field survey); RS Revisional Survey (from 1960s, district by district, often latest final); BS/BRS Bangladesh Survey (from 1990s, most recent in many districts, still finalising in places; Dhaka city survey separate). Mutation khatian is separate, opened by AC Land after transfer/inheritance. - Check/order copies: Ministry of Land DLRMS dlrms.land.gov.bd (older eporcha.gov.bd). District record room/settlement office also issues certified copies where online unavailable; copy fee CHECK OFFICIAL dlrms.land.gov.bd. Khatian alone is not deed of title — check deed chain + latest khatian + mutation + khajna before buying; take lawyer vetting for purchase.",
  "source": "https://dlrms.land.gov.bd (Ministry of Land DLRMS); DLRS survey history CS/SA/RS/BS as summarised Dec 2026."
 },
 {
  "id": "gov-deed-registration-vs-mutation",
  "topic": "gov",
  "keywords": [
   "দলিল রেজিস্ট্রি",
   "সাব রেজিস্ট্রি",
   "সাফ কবলা",
   "deed registration",
   "sub registry",
   "dolil registration",
   "namjari vs dolil"
  ],
  "text": "- Two separate systems, need BOTH in order: (1) Deed registration at Sub-Registry Office for area where land lies (Registration Act 1908) — sale deed (saf kabala)/gift deed registered makes transfer legally effective/public record; stamp duty + registration fee + local tax etc. are % of deed value, rates vary by area/type: CHECK OFFICIAL sub-registry schedule before paying, never trust broker total. (2) Mutation/namjari at AC Land office / mutation.land.gov.bd after registration updates khatian to buyer name (fixed official fee, see mutation chunk). - Registered deed without mutation leaves record in seller name (problems selling/mortgage/khajna); mutation without registered deed does not cure missing registration. Sub-Registrar records transaction, does not guarantee clean title — vet khatian chain/deeds before paying.",
  "source": "Registration Act 1908; mutation.land.gov.bd; sub-registry vs AC Land roles summarised Dec 2026, fees CHECK OFFICIAL."
 },
 {
  "id": "gov-warish-succession-certificate",
  "topic": "gov",
  "keywords": [
   "ওয়ারিশ সনদ",
   "উত্তরাধিকার",
   "warish certificate",
   "succession certificate",
   "warish sonod",
   "heir certificate"
  ],
  "text": "- Warish (heirship) certificate: lists deceased person's heirs, issued by Union Parishad Chairman / Pourashava / City Corporation ward councillor office for area where deceased last lived. Apply with death registration certificate, deceased NID/birth cert, every heir's NID/birth cert, family list — include daughters and spouse, leave nobody out. Some offices via Prottoyon prottoyon.gov.bd / Union Digital Centre if that office is onboard. Fee local/varies: CHECK OFFICIAL office charter, take receipt. Used for inherited land mutation, pension, small balances. - Different: court Succession Certificate (Succession Act 1925 Part X, District/Joint District Judge where deceased lived) authorises collecting specified debts/securities — bank deposits, sanchayapatra, shares, PF without nominee. Bank may demand court certificate, warish alone may not suffice. Disputed heirship = civil court decides.",
  "source": "https://prottoyon.gov.bd (warish service where onboard); Succession Act 1925 Part X ss.370-390; local office practice Dec 2026."
 },
 {
  "id": "gov-epassport-lost-reissue",
  "topic": "gov",
  "keywords": [
   "পাসপোর্ট হারানো",
   "lost passport",
   "passport reissue",
   "GD passport",
   "passport harale ki korbo",
   "পাসপোর্ট হারালে",
   "lost passport fee",
   "পাসপোর্ট হারালে কী করব",
   "lost passport gd",
   "passport lost gd",
   "হারানো পাসপোর্ট",
   "পাসপোর্ট হারিয়েছে",
   "হারালে কী করব",
   "হারানো পাসপোর্টের GD",
   "renewal passport"
  ],
  "text": "- Lost/stolen/damaged passport: report immediately online through Department of Immigration and Passports designated system AND file GD at nearest police station (Home Ministry circular 21 Sep, reported Sep 2026). Police verify GD and report within 72 hours; if not received, applicant may apply with GD copy after Lost Circular issued. Abroad: notify Bangladesh embassy/high commission, mission issues Lost Circular. - Re-issue via epassport.gov.bd (Apply Online for e-Passport/Re-Issue), biometric enrolment at passport office for present address, bring GD copy + previous passport copy if available + NID/birth cert. New passport marked previous passport reported lost; name/parents/DOB cannot be changed in lost reissue; recovered old passport is revoked, cannot travel on it. - Fees: normal e-passport fee CHECK OFFICIAL epassport.gov.bd fee page; reported circular: no extra penalty first loss, +Tk 10,000 from second loss onwards — CHECK OFFICIAL before paying. Renewal/expiry reissue also via same portal.",
  "source": "https://www.epassport.gov.bd/ (re-issue, fees, offices); Dhaka Tribune report of Home Ministry circular 21 Sep 2026 on lost passport GD/72h/Tk10,000 repeat penalty."
 },
 {
  "id": "gov-nid-voter-migration-form13",
  "topic": "gov",
  "keywords": [
   "ভোটার স্থানান্তর",
   "ঠিকানা পরিবর্তন",
   "Form 13",
   "voter migration",
   "nid address change",
   "voter elaka poriborton",
   "smart card nid"
  ],
  "text": "- Moved to different voter area: voter migration/transfer with Form-13 at upazila/thana election office of NEW area where you now live, or address/voter-area change from account at services.nidw.gov.bd. Same voter area spelling/house/road correction is normal NID correction, not Form-13. Never-registered person = new voter registration, not migration. - Documents: NID copy + proof of new residence (utility bill, rent agreement/receipt, holding tax receipt, chairman/councillor/mayor certificate as form lists). Keep acknowledgement, verify new ward/union/voter area after. Transfer changes where you vote; before election transfers may close for a period — CHECK OFFICIAL election office notice. Fees for reprint/smart card change: CHECK OFFICIAL portal fee calculator; helpline 105. Transfer alone may not auto-issue new card with new address — ask office / apply reissue if card needed.",
  "source": "https://services.nidw.gov.bd (Election Commission NID Wing, address/voter-area change); EC Form-13 voter transfer form."
 },
 {
  "id": "gov-birth-registration-correction-deep",
  "topic": "gov",
  "keywords": [
   "জন্ম নিবন্ধন সংশোধন",
   "birth certificate correction",
   "jonmo sonod vul",
   "bdris correction",
   "নাম ভুল জন্ম সনদ"
  ],
  "text": "- Do NOT register again for a mistake: correction application at bdris.gov.bd (Birth Registration correction, 17-digit number + date of birth), upload proof showing correct info (SSC/NID/passport/parents documents as applicable), get application ID, print and submit with originals at registrar office where birth was registered (Union Parishad/Pourashava/City Corporation/mission) within time stated on printout. - Fees reported under Births and Deaths Registration Rules 2018: Tk 100 date-of-birth correction, Tk 50 other corrections (name/parents/address); corrected copy free — CHECK OFFICIAL registrar/orgbdr.gov.bd before paying, payment channel varies. - Small spelling errors approved locally; day/month change higher approval (UNO/DC level), birth-year change Registrar General level and strict. Old handwritten/short-number certificate may need digitisation first; verify record at everify.bdris.gov.bd. Correction cannot freely override DOB already fixed on SSC/NID.",
  "source": "https://bdris.gov.bd (correction application) and https://everify.bdris.gov.bd; Births and Deaths Registration Rules 2018 fee schedule as reported Dec 2026, CHECK OFFICIAL."
 },
 {
  "id": "edu-ssc-hsc-form-fillup",
  "keywords": [
   "ফরম পূরণ",
   "ফরম ফিলাপ",
   "SSC form fill up",
   "HSC form fill up",
   "form fillup fee",
   "form fill up kobe",
   "নির্বাচনী পরীক্ষা",
   "টেস্ট পরীক্ষা",
   "বিলম্ব ফি",
   "কেন্দ্র ফি"
  ],
  "source": "Dhaka Education Board SSC 2027 form fill-up notice 17 Oct 2026 as reported on teachers.gov.bd (gov.bd) blog details/853962, 855970 — fees/dates labelled year/board-specific, CHECK own board notice.",
  "text": "SSC/HSC (দাখিল/আলিম/ভোকেশনালসহ) ফরম পূরণ নিজের শিক্ষাপ্রতিষ্ঠানের মাধ্যমে অনলাইনে হয়, বোর্ডের বিজ্ঞপ্তি অনুযায়ী। সাধারণ ধাপ: নির্বাচনী/টেস্ট পরীক্ষায় উত্তীর্ণদের সম্ভাব্য তালিকা বোর্ড প্রকাশ করে, তারপর বিলম্ব ফি ছাড়া একটি সময়, তারপর বিলম্ব ফিসহ সংক্ষিপ্ত সময় — তারিখ প্রতি বছর ও বোর্ডভেদে বদলায়, তাই নিজ বোর্ডের (যেমন dhakaeducationboard.gov.bd) সর্বশেষ বিজ্ঞপ্তিই চূড়ান্ত, অনুমান করে তারিখ বলা যাবে না। ফি বিভাগভেদে আলাদা (বোর্ড ফি + কেন্দ্র ফি, ব্যবহারিক থাকলে বেশি) এবং অনিয়মিত/জিপিএ উন্নয়ন পরীক্ষার্থীর হিসাব আলাদা; উদাহরণ হিসেবে ঢাকা বোর্ডের SSC 2027 বিজ্ঞপ্তিতে (অক্টোবর 2026) নিয়মিত বিজ্ঞান ২,৪৩৫ টাকা ও মানবিক/ব্যবসায় ২,৩১৫ টাকা, বিলম্ব ফি ১০০ টাকা ছিল — এটি শুধু ওই বছর/বোর্ডের উদাহরণ, CHECK OFFICIAL। ফরম পূরণের আগে নাম, বাবা-মায়ের নাম, জন্মতারিখ, বিষয় কোড ও ছবি রেজিস্ট্রেশন কার্ডের সঙ্গে মিলিয়ে নিতে হয়, কারণ ভুল থাকলে পরে সনদ সংশোধন কঠিন। বেতন/সেশন চার্জ বোর্ডের নির্ধারিত সীমার বেশি নেওয়া যাবে না বলে বিজ্ঞপ্তিতে থাকে; অতিরিক্ত টাকা চাইলে প্রতিষ্ঠান প্রধান/বোর্ডে লিখিত অভিযোগ ও রসিদ সংরক্ষণ করতে হবে।",
  "topic": "শিক্ষা: SSC/HSC ফরম পূরণ (form fill-up)"
 },
 {
  "id": "edu-board-challenge-rescrutiny",
  "keywords": [
   "বোর্ড চ্যালেঞ্জ",
   "খাতা চ্যালেঞ্জ",
   "পুনঃনিরীক্ষণ",
   "board challenge",
   "re-scrutiny",
   "rescrutiny",
   "RSC SMS",
   "khata challenge",
   "16222 challenge"
  ],
  "source": "educationboardresults.gov.bd SSC rescrutiny SMS method (RSC board roll subject code to 16222, Teletalk prepaid, PIN confirmation); teachers.gov.bd board-challenge guides Dec 2026 — fee conflicts noted, CHECK OFFICIAL.",
  "text": "বোর্ড চ্যালেঞ্জ মানে পুরো খাতা নতুন করে মূল্যায়ন নয়; বোর্ড মূলত যোগফল, নম্বর তোলা/বাদ পড়া, উত্তরপত্রের সব অংশ দেখা হয়েছে কি না — এসব যাচাই করে, তাই ফল বদলানো নিশ্চিত নয়। আবেদন ফল প্রকাশের পর বোর্ডের ঘোষিত সংক্ষিপ্ত সময়ে (সাধারণত প্রায় এক সপ্তাহ) শুধু Teletalk prepaid SIM থেকে SMS-এ হয়: প্রথমে RSC <বোর্ডের প্রথম ৩ অক্ষর> <রোল> <বিষয় কোড> লিখে 16222 নম্বরে, ফিরতি SMS-এ ফি ও PIN এলে RSC YES <PIN> <যোগাযোগের মোবাইল> লিখে আবার 16222-এ পাঠিয়ে নিশ্চিত করতে হয়; দ্বিতীয় SMS না পাঠালে আবেদন সম্পূর্ণ হয় না। ফি প্রতি পত্র হিসেবে কাটা হয়, দুই পত্রের বিষয়ে দুই পত্রের ফি লাগতে পারে; ফির অঙ্ক বছরভেদে বদলেছে (আগে প্রতি পত্র ১২৫ টাকা পাওয়া গেছে, পরে বেশি বলেও প্রতিবেদন আছে) — CHECK OFFICIAL বোর্ড বিজ্ঞপ্তি ও ফিরতি SMS-এ দেখানো অঙ্ক, ব্যালেন্সে ফির চেয়ে কিছু বেশি রাখতে হয়। পরিবর্তিত ফল বোর্ড ওয়েবসাইটে প্রকাশ হয়; ফল বদলালে নতুন মার্কশিট/সনদের জন্য প্রতিষ্ঠান/বোর্ডের নির্দেশনা মানতে হয়।",
  "topic": "শিক্ষা: বোর্ড চ্যালেঞ্জ / খাতা পুনঃনিরীক্ষণ"
 },
 {
  "id": "edu-result-web-sms",
  "keywords": [
   "রেজাল্ট দেখা",
   "SSC result",
   "HSC result",
   "result SMS",
   "educationboardresults",
   "eboardresults",
   "মার্কশিট",
   "result kivabe dekhbo",
   "16222 result"
  ],
  "source": "educationboardresults.gov.bd official portal; SMS format/board codes and 16222/16140 variation cross-checked in Dec 2026 result guides — number CHECK board notice each year.",
  "text": "SSC/HSC/দাখিল/আলিম/ভোকেশনালের অফিসিয়াল ফল দেখার ওয়েবসাইট educationboardresults.gov.bd (এবং eboardresults.com); পরীক্ষা, বোর্ড, বছর, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে Individual/Detailed Result-এ বিষয়ভিত্তিক গ্রেড/মার্কশিট দেখা যায়, এটি বিনামূল্যে। রেজিস্ট্রেশন নম্বর রেজিস্ট্রেশন কার্ডে থাকে, হারালে নিজ প্রতিষ্ঠান থেকে জানতে হয়। SMS-এ সংক্ষিপ্ত ফলের সাধারণ ফরম্যাট: SSC/HSC <বোর্ডের প্রথম ৩ অক্ষর> <রোল> <বছর> (যেমন SSC DHA 123456 2026; দাখিলে Dakhil MAD, ভোকেশনালে SSC TEC) পাঠাতে হয় বোর্ডের ঘোষিত নম্বরে — ঐতিহ্যগতভাবে 16222, কোনো কোনো বছরে 16140-ও ব্যবহৃত হয়েছে, তাই ফল প্রকাশের আগে বোর্ড বিজ্ঞপ্তিতে নম্বর মিলিয়ে নিতে হবে, CHECK OFFICIAL। SMS-এ সাধারণত GPA/পাস-ফেল আসে, পুরো মার্কশিট নয় এবং প্রতি SMS-এ অপারেটর চার্জ কাটতে পারে। ফলের দিন ভুয়া সাইটে রোল/রেজিস্ট্রেশন ছাড়া ব্যক্তিগত তথ্য বা টাকা দেওয়া যাবে না।",
  "topic": "শিক্ষা: SSC/HSC ফল ওয়েব ও SMS-এ দেখা"
 },
 {
  "id": "edu-xi-migration-release-slip",
  "keywords": [
   "মাইগ্রেশন",
   "অটো মাইগ্রেশন",
   "রিলিজ স্লিপ",
   "migration XI",
   "release slip",
   "college migration",
   "nishchayon",
   "নিশ্চায়ন",
   "xiclassadmission migration"
  ],
  "source": "xiclassadmission.gov.bd XI admission system; migration/release-slip mechanics cross-checked Dec 2026 guides against portal rules — dates/fees CHECK yearly policy.",
  "text": "একাদশ শ্রেণির কেন্দ্রীয় ভর্তিতে (xiclassadmission.gov.bd) মেধাতালিকায় কলেজ পেলে নির্ধারিত সময়ে নিশ্চায়ন ফি দিয়ে আসন নিশ্চিত করতে হয়; নিশ্চায়ন না করলে ওই আসন/আবেদন বাতিল হতে পারে। অটো-মাইগ্রেশন: নিশ্চায়ন করা শিক্ষার্থীর পছন্দক্রমের উপরের কোনো কলেজে আসন খালি হলে সিস্টেম নিজে থেকেই উপরের কলেজে তুলে দিতে পারে — মাইগ্রেশন শুধু উপরের দিকে, শুধু নিজের দেওয়া পছন্দতালিকার মধ্যেই, এবং নিশ্চিত আসন কেড়ে নেয় না; চাইলে পোর্টালে মাইগ্রেশন বন্ধ করা যায় কি না ও কয়টি মাইগ্রেশন হবে তা ওই বছরের নীতিমালা অনুযায়ী, CHECK OFFICIAL। যারা কোনো পর্যায়ে কলেজ পায়নি বা নিশ্চায়ন করেনি, তাদের জন্য পরের পর্যায়/রিলিজ স্লিপে শূন্য আসনে আবার পছন্দ দেওয়ার সুযোগ থাকতে পারে — তারিখ, ফি ও নিয়ম প্রতি বছর বদলায়। মাইগ্রেশনের পর চূড়ান্ত কলেজে গিয়ে মূল কাগজপত্র (SSC মার্কশিট/প্রশংসাপত্র, ছবি ইত্যাদি কলেজের তালিকা অনুযায়ী) দিয়ে ভর্তি সম্পন্ন করতে হয়; SMS দেরিতে আসতে পারে, পোর্টালের ফলই রেকর্ড।",
  "topic": "শিক্ষা: একাদশ ভর্তি মাইগ্রেশন ও রিলিজ স্লিপ"
 },
 {
  "id": "edu-university-admission-types-private-ugc",
  "keywords": [
   "বিশ্ববিদ্যালয় ভর্তি",
   "ঢাকা বিশ্ববিদ্যালয় ভর্তি",
   "BUET ভর্তি",
   "কৃষি গুচ্ছ",
   "agriculture cluster",
   "private university",
   "UGC list",
   "besorkari biswabidyaloy",
   "engineering cluster",
   "জাতীয় বিশ্ববিদ্যালয় ভর্তি",
   "National University admission",
   "NU admission",
   "second time admission",
   "সেকেন্ড টাইম",
   "উন্মুক্ত বিশ্ববিদ্যালয়",
   "BOU admission",
   "honours degree pass difference",
   "অনার্স ডিগ্রি পার্থক্য",
   "nu vorti"
  ],
  "source": "UGC private-university list ugc-universities.gov.bd/private-universities (approved courses via university name); UGC/public-university admission structure reporting Dec 2026 (GST, agriculture cluster, autonomous DU/BUET separate). NU test: NU notice 6 Mar 2025 (100 MCQ, merit 200, pass 35) + Prothom Alo/Daily Campus 2025-26 (fee 1000, no negative); second-time Daily Star/Daily Campus Jun 2026. Checked 17 Dec 2026.",
  "text": "বাংলাদেশে সবার জন্য একটিমাত্র বিশ্ববিদ্যালয় ভর্তি পরীক্ষা নেই। পাবলিক বিশ্ববিদ্যালয়ে মূলত: (১) GST গুচ্ছ (সাধারণ/বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়সমূহের সম্মিলিত পরীক্ষা, gstadmission.ac.bd), (২) কৃষি গুচ্ছ (কৃষি/ভেটেরিনারি বিশ্ববিদ্যালয়সমূহের সম্মিলিত পরীক্ষা), (৩) প্রকৌশল গুচ্ছ/আলাদা পরীক্ষা (CUET/KUET/RUET ইত্যাদি বছরভেদে), এবং (৪) স্বায়ত্তশাসিত/বড় বিশ্ববিদ্যালয়ের নিজস্ব পরীক্ষা — যেমন ঢাকা বিশ্ববিদ্যালয়, BUET, জাহাঙ্গীরনগর, রাজশাহী, চট্টগ্রাম — প্রতিটিতে আলাদা আবেদন, ফি ও তারিখ। GPA শর্ত, ইউনিট, সিলেবাস ও তারিখ প্রতি বছর বদলায়, CHECK OFFICIAL প্রতিটি বিশ্ববিদ্যালয়/গুচ্ছের বিজ্ঞপ্তি; কেউ আসন নিশ্চিত করার কথা বললে প্রতারণা। বেসরকারি বিশ্ববিদ্যালয়ে ভর্তির আগে UGC-এর অফিসিয়াল তালিকায় (ugc-universities.gov.bd / ugc.gov.bd) বিশ্ববিদ্যালয়টির নাম, অনুমোদিত ক্যাম্পাস ও অনুমোদিত প্রোগ্রাম/কোর্স আছে কি না যাচাই করতে হয় — শুধু বিশ্ববিদ্যালয়ের নিজের ওয়েবসাইট দেখলেই হবে না; অননুমোদিত ক্যাম্পাস/প্রোগ্রামে ভর্তি হলে ডিগ্রি নিয়ে ঝুঁকি থাকে এবং UGC দায় নেবে না বলে সতর্ক করেছে। National University (NU, nu.ac.bd/admissions) honours admission is NO LONGER GPA-only: since 2024-25 there is an admission test — 100 MCQ in 1 hour by HSC stream; merit total 200 = test 100 + SSC GPA weight 40 + HSC GPA weight 60 (4th subject included); pass mark in test 35; 2025-26 had no negative marking and application fee Tk 1,000 — CHECK OFFICIAL nu.ac.bd yearly circular for fee/dates/GPA. Honours = 4-year subject-specialised bachelor; Degree (Pass) = generally 3-year general bachelor. Second-time: Dhaka University, BUET, Jagannath and engineering universities (KUET/RUET/CUET/BUTEX) generally do NOT allow second attempt (specified HSC year only); GST cluster and medical allowed previous-year candidates in recent circulars with conditions/deductions — rule changes yearly, CHECK OFFICIAL circular before planning a gap year. Study gap/professionals: Bangladesh Open University (bou.ac.bd) offers SSC/HSC/bachelor/masters by distance learning. Only UGC-approved university + approved campus/programme degree is valid for govt jobs.",
  "topic": "শিক্ষা: বিশ্ববিদ্যালয় ভর্তির ধরন ও বেসরকারি বিশ্ববিদ্যালয় যাচাই"
 },
 {
  "id": "edu-medical-mbbs-bds-dgme",
  "keywords": [
   "মেডিকেল ভর্তি",
   "MBBS",
   "BDS",
   "DGME",
   "medical admission",
   "ডাক্তারি ভর্তি",
   "medical vorti GPA",
   "dgme.teletalk",
   "মেডিকেল নেগেটিভ মার্কিং",
   "medical negative marking",
   "second timer medical",
   "বেসরকারি মেডিকেল ফি",
   "private medical fee",
   "BMDC যাচাই",
   "doctor verify",
   "নার্সিং ভর্তি",
   "nursing admission",
   "medical pass mark"
  ],
  "source": "DGME MBBS/BDS admission circulars 2025-26/2026-27 via dgme.gov.bd and dgme.teletalk.com.bd, reported Dhaka Tribune/Daily Sun Dec 2026 — GPA/subject/merit formula, dates CHECK yearly circular. Medical marks/fees: Prothom Alo 2025-26 circular report (75 min, -0.25, pass 40, -3/-5, GPA x8/x12); private fee cap MOHFW notification via college fee pages 2025-26 (19.44L+1.8L+10k/mo, BDS 11L). Checked 17 Dec 2026.",
  "text": "সরকারি ও বেসরকারি মেডিকেল/ডেন্টাল কলেজে MBBS/BDS ভর্তি একটিমাত্র জাতীয় ভর্তি পরীক্ষায় হয়, পরিচালনা করে স্বাস্থ্য শিক্ষা অধিদপ্তর (DGME, dgme.gov.bd), আবেদন অনলাইনে dgme.teletalk.com.bd-তে এবং ফি সাধারণত Teletalk prepaid-এ দিতে হয়। সাধারণ যোগ্যতা (সাম্প্রতিক বিজ্ঞপ্তিগুলোতে): বিজ্ঞান বিভাগে HSC/সমমানে পদার্থ, রসায়ন ও জীববিজ্ঞান থাকতে হয়, SSC+HSC মিলিয়ে ন্যূনতম GPA ৮.৫০ ও HSC জীববিজ্ঞানে ন্যূনতম ৩.৫০ (পিছিয়ে পড়া/উপজাতি-পাহাড়ি প্রার্থীদের জন্য শিথিল শর্ত বিজ্ঞপ্তিতে থাকে)। পরীক্ষা সাধারণত ১০০ MCQ, ১০০ নম্বর, HSC সিলেবাসভিত্তিক — জীববিজ্ঞান ৩০, রসায়ন ২৫, পদার্থ ১৫, ইংরেজি ১৫, সাধারণ জ্ঞান/মানবিক গুণ ১৫; মেধা স্কোরে পরীক্ষার নম্বরের সঙ্গে SSC GPA×৮ (সর্বোচ্চ ৪০) + HSC GPA×১২ (সর্বোচ্চ ৬০) যোগ হয় এবং ভুল উত্তরে নম্বর কাটা ও ন্যূনতম পাস নম্বরের নিয়ম থাকে। আবেদনের বছর-সীমা, তারিখ, ফি, কাটা নম্বর (আগের বছরের HSC/সরকারিতে ভর্তি থাকলে) প্রতি বছর বদলায় — CHECK OFFICIAL DGME বিজ্ঞপ্তি, ফি ফেরতযোগ্য নয় ধরে যোগ্যতা যাচাই করে আবেদন করতে হয়। Test details (2025-26): 100 MCQ in 75 minutes, each wrong answer -0.25, pass mark 40 in the test itself — below 40 no MBBS/BDS admission anywhere, govt or private. Deductions from merit total: second-time candidate (previous HSC year) -3; already admitted to govt medical/dental last session -5 — amounts change yearly, CHECK OFFICIAL DGME circular. HSC Biology is mandatory; without Biology no MBBS/BDS application. Private colleges: same national test + pass 40 required, separate application round after govt allotment; govt-fixed fee cap (2025-26): MBBS admission fee Tk 19,44,000 + internship Tk 1,80,000 + tuition Tk 10,000/month (60 months Tk 6,00,000) = about Tk 27,24,000 core, hostel/food/books/exam fees extra; private BDS admission fee Tk 11,00,000. No college may charge above govt-fixed amount; pay through bank/official channel, keep receipts, CHECK OFFICIAL DGME private circular. Verify a doctor BMDC registration at bmdc.org.bd by registration number; only BMDC + ministry approved college degree + internship gives registration. Nursing admission is separate through BNMC (bnmc.gov.bd) circular. For any fee/date answer end with: official site-এ যাচাই করে নিন: dgme.gov.bd.",
  "topic": "শিক্ষা: মেডিকেল MBBS/BDS ভর্তি (DGME)"
 },
 {
  "id": "edu-madrasa-dakhil-alim-fazil-kamil",
  "keywords": [
   "মাদরাসা",
   "দাখিল",
   "আলিম",
   "ফাজিল",
   "কামিল",
   "ইবতেদায়ি",
   "madrasa",
   "dakhil alim",
   "fazil kamil",
   "ebmeb",
   "আলিম বিশ্ববিদ্যালয় ভর্তি",
   "alim equivalent",
   "কওমি আলিয়া পার্থক্য",
   "qawmi alia difference",
   "fazil result iau",
   "আলিম পাস করে বিশ্ববিদ্যালয় ভর্তি",
   "আলিম দিয়ে বিশ্ববিদ্যালয়"
  ],
  "source": "Bangladesh Madrasa Education Board (ebmeb.gov.bd) levels and Islamic Arabic University affiliation for Fazil/Kamil, cross-checked Dec 2026. Alim equivalence/Qawmi separation cross-checked Dec 2026.",
  "text": "আলিয়া মাদরাসা ধারার ধাপ: ইবতেদায়ি (প্রাথমিক, ১ম–৫ম), দাখিল (মাধ্যমিক, SSC-সমমান), আলিম (উচ্চমাধ্যমিক, HSC-সমমান), ফাজিল (স্নাতক-সমমান) ও কামিল (স্নাতকোত্তর-সমমান)। ইবতেদায়ি, দাখিল ও আলিম স্তর বাংলাদেশ মাদরাসা শিক্ষা বোর্ডের (ebmeb.gov.bd) অধীনে, আর ফাজিল ও কামিল স্তর ইসলামি আরবি বিশ্ববিদ্যালয়ের অধিভুক্ত। দাখিল/আলিমে কুরআন-হাদিস-আরবির পাশাপাশি বাংলা, ইংরেজি, গণিত, বিজ্ঞানসহ সাধারণ বিষয়ও পড়ানো হয়, তাই দাখিলের পর সাধারণ কলেজে একাদশে বা আলিমের পর বিশ্ববিদ্যালয়ে আবেদনের পথ যোগ্যতা অনুযায়ী খোলা থাকে। ভর্তি, ফরম পূরণ, ফল ও সনদ সংশোধনের নিয়ম মাদরাসা বোর্ড/ইসলামি আরবি বিশ্ববিদ্যালয়ের নিজ বিজ্ঞপ্তি অনুযায়ী — সাধারণ বোর্ডের তারিখ ধরে নেওয়া যাবে না, CHECK OFFICIAL। কওমি মাদরাসা আলিয়া ধারা থেকে আলাদা ব্যবস্থা; কোন সনদ কোথায় সমমান হিসেবে গৃহীত হবে তা নির্দিষ্ট ভর্তি/চাকরির বিজ্ঞপ্তিতে যাচাই করতে হয়। Alim is full HSC equivalent and Dakhil full SSC equivalent for university admission and govt jobs, subject to each circular GPA/subject conditions. Qawmi madrasa is a separate system under its own boards (e.g. Al-Haiatul Ulya Lil-Jamiatil Qawmia), NOT the Madrasah Education Board; equivalence of a Qawmi certificate is decided by the specific admission/job circular. Fazil/Kamil notices and results: Islamic Arabic University iau.edu.bd.",
  "topic": "শিক্ষা: মাদরাসা ধারা — দাখিল, আলিম, ফাজিল, কামিল"
 },
 {
  "id": "edu-stipend-upobritti-pm-fellowship",
  "keywords": [
   "উপবৃত্তি",
   "বৃত্তি",
   "stipend",
   "upobritti",
   "প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট",
   "PM fellowship",
   "প্রধানমন্ত্রী ফেলোশিপ",
   "মেধাবৃত্তি",
   "dshe stipend",
   "সমন্বিত উপবৃত্তি",
   "HSP stipend",
   "উপবৃত্তি ফি",
   "stipend fee",
   "বোর্ড বৃত্তি গেজেট",
   "board scholarship gazette",
   "ভর্তি সহায়তা",
   "admission assistance pmeat",
   "upobritti taka asheni"
  ],
  "source": "DSHE dshe.gov.bd scholarship/stipend notices (G2P EFT, MIS entry); PM Education Assistance Trust stipend reporting Dec 2026; pmfellowship.pmo.gov.bd portal — amounts/eligibility CHECK yearly notice. HSP/PMEAT G2P free application, board gazette, admission assistance amounts via PMEAT/BSS reports Nov-Dec 2026, amounts CHECK OFFICIAL.",
  "text": "উপবৃত্তি/বৃত্তি একটিমাত্র কর্মসূচি নয়: প্রাথমিকে প্রাথমিক শিক্ষা উপবৃত্তি, মাধ্যমিক-উচ্চমাধ্যমিকে সমন্বিত উপবৃত্তি ও DSHE-র রাজস্ব খাতের মেধা/সাধারণ বৃত্তি, এবং প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্টের মাধ্যমে স্কুল-কলেজ-মাদরাসার বিভিন্ন স্তরে দরিদ্র ও মেধাবী শিক্ষার্থীদের উপবৃত্তি — কোন স্তরে ছাত্রী/ছাত্র কারা পাবেন, পরিমাণ ও শর্ত কর্মসূচি ও বছরভেদে বদলায়। টাকা সাধারণত G2P/EFT-তে শিক্ষার্থী/অভিভাবকের ব্যাংক বা মোবাইল ব্যাংকিং হিসাবে যায়, তথ্য এন্ট্রি হয় নিজ প্রতিষ্ঠানের মাধ্যমে, তাই প্রথম যোগাযোগ নিজ স্কুল/কলেজ/মাদরাসা ও উপজেলা শিক্ষা অফিস; dshe.gov.bd-তে বৃত্তি সংক্রান্ত নোটিশ দেখতে হয়, CHECK OFFICIAL। কেউ উপবৃত্তি পাইয়ে দেওয়ার নামে টাকা/OTP চাইলে প্রতারণা। প্রধানমন্ত্রী ফেলোশিপ আলাদা: বিদেশের শীর্ষ বিশ্ববিদ্যালয়ে মাস্টার্স/পিএইচডির জন্য প্রধানমন্ত্রীর কার্যালয়ের ফেলোশিপ (pmfellowship.pmo.gov.bd), যার চক্র/বিজ্ঞপ্তি সব বছর খোলা থাকে না — বিজ্ঞপ্তি না থাকলে আবেদন চলছে ধরা যাবে না। Integrated stipend (HSP, class 6-12 incl. madrasa equivalents) is run by PM Education Assistance Trust (pmeat.gov.bd) through institutions/HSP-MIS — student does not apply alone online; institution lists, verification committee checks, money goes G2P to guardian/student bank or mobile banking account. Application is FREE: anyone asking money/PIN/OTP for stipend is fraud. If money does not arrive, usual causes are wrong birth-registration number, guardian NID or mobile-banking account mismatch/inactive account — correct through own institution. Board merit/general scholarship (SSC/HSC) needs no separate application form: boards publish gazette from results; account details are given through institution to receive money; gazette on own board website notice/scholarship section. Admission assistance (one-time, PMEAT, online application in notice window; reported Tk 4,000 secondary / 6,000 higher secondary / 8,000 bachelor — CHECK OFFICIAL pmeat.gov.bd). Generally double govt stipend at same time is not allowed — CHECK programme policy. Polytechnic/madrasa students have separate DTE/DME stipend programmes. For any amount/date answer end with: official site-এ যাচাই করে নিন: pmeat.gov.bd / dshe.gov.bd.",
  "topic": "শিক্ষা: উপবৃত্তি, বৃত্তি ও প্রধানমন্ত্রী ফেলোশিপ"
 },
 {
  "id": "edu-nctb-textbook-free-books",
  "keywords": [
   "NCTB",
   "পাঠ্যবই",
   "বিনামূল্যে বই",
   "textbook",
   "nctb book",
   "বোর্ড বই",
   "পাঠ্যসূচি",
   "syllabus NCTB"
  ],
  "source": "NCTB nctb.gov.bd homepage/functions pages (curriculum, free textbook distribution for declared levels, XI-XII marketed books) checked Dec 2026.",
  "text": "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB, nctb.gov.bd) প্রাক-প্রাথমিক থেকে উচ্চমাধ্যমিক পর্যন্ত শিক্ষাক্রম ও পাঠ্যবই তৈরি/পরিমার্জন করে। সরকার ঘোষিত শ্রেণি ও স্তরে (প্রাথমিক, মাধ্যমিক, ইবতেদায়ি, দাখিল, ভোকেশনালসহ) পাঠ্যবই বিনামূল্যে বিতরণ করা হয়, বই পাওয়া যায় নিজ শিক্ষাপ্রতিষ্ঠান থেকে; একাদশ-দ্বাদশের বই সাধারণত বাজার থেকে কিনতে হয় NCTB অনুমোদিত তালিকা অনুযায়ী। কোন বছরে কোন শ্রেণির পাঠ্যসূচি/বই বদলেছে তা NCTB-র নোটিশে জানানো হয়, তাই পুরনো বছরের বই/সিলেবাস ধরে পরীক্ষার প্রস্তুতি নেওয়ার আগে চলতি শিক্ষাবর্ষের পাঠ্যসূচি মিলিয়ে নিতে হয়, CHECK OFFICIAL nctb.gov.bd। পরীক্ষার প্রস্তুতিতে বোর্ড বই প্রথমে শেষ করে তারপর বোর্ড প্রশ্ন অনুশীলন করাই নিরাপদ পদ্ধতি; গাইড বই বোর্ড বইয়ের বিকল্প নয়। বই না পেলে প্রতিষ্ঠান প্রধান ও উপজেলা শিক্ষা অফিসে জানাতে হয়, বইয়ের জন্য কাউকে টাকা দেওয়ার কথা নয় যেখানে বিনামূল্যে বিতরণ ঘোষিত।",
  "topic": "শিক্ষা: NCTB পাঠ্যবই ও বিনামূল্যে বই"
 },
 {
  "id": "edu-certificate-correction-transcript-mofa-attestation",
  "keywords": [
   "সনদ সংশোধন",
   "নাম সংশোধন সার্টিফিকেট",
   "certificate correction",
   "transcript",
   "ট্রান্সক্রিপ্ট",
   "MOFA attestation",
   "সত্যায়ন",
   "apostille",
   "বিদেশে পড়াশোনা",
   "study abroad attestation",
   "ডুপ্লিকেট সনদ",
   "duplicate certificate",
   "সনদ হারিয়ে গেছে",
   "certificate hariye geche",
   "lost certificate",
   "দ্বি-নকল",
   "marksheet duplicate"
  ],
  "source": "Dhaka board certificate-correction process/fees via board citizen charter summaries Dec 2026; MOFA mission attestation pages (copenhagen/istanbul/manila.mofa.gov.bd: board/university → Ministry of Education → MOFA, e-Apostille since 29 July 2024) — CHECK own board/MOFA. Duplicate process/fees: Dhaka board online document form + posted fee list via Dec 2026 guides; GD/newspaper/institution papers cross-checked, board-specific CHECK.",
  "text": "SSC/HSC সনদে নাম, বাবা-মায়ের নাম বা জন্মতারিখ ভুল থাকলে সংশোধনের আবেদন যে বোর্ডে পরীক্ষা দিয়েছেন সেই বোর্ডেই, সাধারণত নিজ শিক্ষাপ্রতিষ্ঠানের মাধ্যমে বোর্ডের অনলাইন ব্যবস্থায় (প্রতিষ্ঠানের EIIN লগইন লাগতে পারে) করতে হয়। কাগজপত্র সংশোধনের ধরন অনুযায়ী লাগে: জন্ম নিবন্ধন, বাবা-মায়ের NID, আগের সনদ/রেজিস্ট্রেশন কার্ড, এফিডেভিট ও পত্রিকায় বিজ্ঞাপন ইত্যাদি; নাম ও জন্মতারিখ একসঙ্গে নয়, আলাদা আবেদন লাগতে পারে এবং বয়স সংশোধনে সময়সীমা থাকতে পারে। ফি বোর্ডভেদে আলাদা (ঢাকা বোর্ডে নাম সংশোধনে প্রতি পরীক্ষায় ৫০০ টাকা ও বয়স সংশোধনে ১,০০০ টাকার তথ্য পাওয়া গেছে) — CHECK OFFICIAL নিজ বোর্ডের সিটিজেন চার্টার/অনলাইন নির্দেশিকা। অনুমোদনের পর সংশোধিত সনদ/ট্রান্সক্রিপ্টের ফ্রেশ কপির জন্য আলাদা আবেদন লাগতে পারে। বিদেশে পড়াশোনা/কাজের জন্য শিক্ষাগত সনদ সত্যায়নের সাধারণ ক্রম: সংশ্লিষ্ট বোর্ড/বিশ্ববিদ্যালয় → শিক্ষা মন্ত্রণালয় → পররাষ্ট্র মন্ত্রণালয় (MOFA) কনস্যুলার বিভাগ; বাংলাদেশ Apostille Convention-এ যোগ দেওয়ার পর e-Apostille অনলাইন ব্যবস্থাও আছে (mygov.bd/MOFA পোর্টাল), তবে গন্তব্য দেশ apostille গ্রহণ করে কি না আগে যাচাই করতে হয়, CHECK OFFICIAL mofa.gov.bd। Lost/damaged certificate or transcript: apply for duplicate (দ্বি-নকল) only to the board that issued it (Madrasah/Technical certificates to those boards, not a general board). Usual papers: police GD copy for the loss, newspaper lost notice where the board asks, institution head recommendation/permission, exam year/roll/registration; many boards now take the application online (Dhaka: efile.dhakaeducationboard.gov.bd document form). Dhaka board posted fee list: duplicate/fresh/English/provisional Tk 500, triplicate/quadruplicate Tk 700 — fees differ by board and change, CHECK OFFICIAL own board before paying, pay only official channel.",
  "topic": "শিক্ষা: সনদ সংশোধন, ট্রান্সক্রিপ্ট ও বিদেশের জন্য সত্যায়ন"
 },
 {
  "id": "tangail-12-upazilas-details",
  "keywords": [
   "টাঙ্গাইল উপজেলা",
   "টাঙ্গাইলের ১২ উপজেলা",
   "Tangail upazila list",
   "Tangail 12 upazila",
   "tangail koyti upazila",
   "ঘাটাইল",
   "মধুপুর",
   "মির্জাপুর",
   "কালিহাতী",
   "সখিপুর"
  ],
  "source": "Banglapedia Tangail District https://en.banglapedia.org/index.php/Tangail_District ; Tangail District upazila/population 2022 table https://en.wikipedia.org/wiki/Tangail_District",
  "text": "টাঙ্গাইল জেলায় মোট ১২টি উপজেলা: টাঙ্গাইল সদর, বাসাইল, ভূঞাপুর, দেলদুয়ার, ধনবাড়ী, ঘাটাইল, গোপালপুর, কালিহাতী, মধুপুর, মির্জাপুর, নাগরপুর ও সখিপুর। বাংলাপিডিয়া অনুযায়ী ঘাটাইল আয়তনে জেলার সবচেয়ে বড় উপজেলা (প্রায় ৪৫০.৭১ বর্গকিমি)। ২০২২ সালের জনশুমারির তালিকায় টাঙ্গাইল সদর সবচেয়ে জনবহুল উপজেলা (৬,০১,১৮৫ জন), তারপর মির্জাপুর, কালিহাতী ও ঘাটাইল। উপজেলা-ভিত্তিক সেবা, ইউএনও অফিস ও ইউনিয়নের তথ্যের জন্য সংশ্লিষ্ট উপজেলা পোর্টাল (tangail.gov.bd থেকে লিংক করা) দেখতে হয়; কর্মকর্তার নাম বদলাতে পারে বলে নাম মুখস্থ না করে পোর্টালে যাচাই করা উচিত।",
  "topic": "Tangail local: 12 upazilas"
 },
 {
  "id": "tangail-medical-college-general-hospital",
  "keywords": [
   "টাঙ্গাইল মেডিকেল কলেজ",
   "টাঙ্গাইল জেনারেল হাসপাতাল",
   "Tangail Medical College",
   "Tangail General Hospital",
   "tangail medical college hospital",
   "কোদালিয়া হাসপাতাল",
   "শেখ হাসিনা মেডিকেল কলেজ টাঙ্গাইল",
   "টাঙ্গাইল ডায়াবেটিক হাসপাতাল",
   "Tangail hospital list",
   "tangail clinic phone"
  ],
  "source": "Tangail Medical College https://en.wikipedia.org/wiki/Tangail_Medical_College ; Daily Star on 250-bed General Hospital est.1974 https://online-d11.thedailystar.net/health/healthcare/hospitals/news/tangail-hospital-crippled-manpower-crisis-4001921 Unverified clinic phones excluded 2026-12-17.",
  "text": "টাঙ্গাইল মেডিকেল কলেজ সরকারি মেডিকেল কলেজ, প্রতিষ্ঠিত ২০১৪ সালে, টাঙ্গাইল শহরের কোদালিয়া এলাকায় অবস্থিত এবং ঢাকা বিশ্ববিদ্যালয়ের অধিভুক্ত। আগে এর নাম ছিল শেখ হাসিনা মেডিকেল কলেজ, টাঙ্গাইল; স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় ৩০ অক্টোবর ২০২৪-এ নাম বদলে টাঙ্গাইল মেডিকেল কলেজ করে। সরকারি মেডিকেল কলেজের তালিকায় এর আসন ১২৫ দেখানো হয়েছে (ভর্তির বছরে আসন বদলাতে পারে, DGME বিজ্ঞপ্তি দেখতে হবে)। আলাদাভাবে টাঙ্গাইলের ২৫০ শয্যার জেনারেল হাসপাতাল ১৯৭৪ সালে ৫০ শয্যা নিয়ে শুরু হয়ে পরে ১০০ ও ২৫০ শয্যায় উন্নীত হয় বলে সংবাদ প্রতিবেদনে বলা হয়েছে। জরুরি সেবা, ICU, বেড বা ডাক্তারের বর্তমান অবস্থা সময়ের সঙ্গে বদলায়—হাসপাতালে যাওয়ার আগে সরাসরি যাচাই করতে হবে; এখানে কোনো ফোন নম্বর দেওয়া হয়নি কারণ অফিসিয়াল প্রকাশিত নম্বর যাচাই করা যায়নি। - Private clinic/hospital phone numbers from other-AI lists were NOT official-verified and are not stored here; for emergency call 999, health advice 16263, and CHECK current hospital/clinic service and phone on dghs.gov.bd facility list or the institution itself before going. Do not invent a Tangail clinic phone number.",
  "topic": "Tangail local: medical college and general hospital"
 },
 {
  "id": "tangail-mbstu-santosh-university",
  "keywords": [
   "মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
   "ভাসানী বিশ্ববিদ্যালয় টাঙ্গাইল",
   "MBSTU",
   "Mawlana Bhashani Science and Technology University",
   "mbstu tangail santosh",
   "সন্তোষ বিশ্ববিদ্যালয়"
  ],
  "source": "MBSTU official SDG/about https://sdg.mbstu.ac.bd/ ; MBSTU history/departments https://en.wikipedia.org/wiki/Mawlana_Bhashani_Science_and_Technology_University",
  "text": "মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (MBSTU) টাঙ্গাইলের সন্তোষে অবস্থিত সরকারি বিশ্ববিদ্যালয়। ১৯৯৯ সালে সন্তোষে এর ভিত্তিপ্রস্তর স্থাপন হয় এবং ২৫ অক্টোবর ২০০৩-এ কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE) ও ইনফরমেশন অ্যান্ড কমিউনিকেশন টেকনোলজি (ICT)—এই দুই বিভাগে ৮৩ জন শিক্ষার্থী ও ৫ জন শিক্ষক নিয়ে পাঠদান শুরু হয়। পরে টেক্সটাইল ইঞ্জিনিয়ারিং, বায়োটেকনোলজি, ফার্মেসি, পরিবেশ বিজ্ঞান, ক্রিমিনোলজি, ব্যবসায় প্রশাসন, অর্থনীতি, ইংরেজিসহ অনেক বিভাগ চালু হয়েছে; বর্তমান তালিকায় ২০টি বিভাগের কথা বলা হয়। ভর্তি, বিভাগ ও সার্কুলারের সর্বশেষ তথ্যের জন্য অফিসিয়াল ওয়েবসাইট mbstu.ac.bd দেখতে হবে।",
  "topic": "Tangail local: Mawlana Bhashani Science and Technology University"
 },
 {
  "id": "tangail-major-govt-colleges-eiin",
  "keywords": [
   "সরকারি সা'দত কলেজ",
   "করটিয়া কলেজ",
   "কুমুদিনী সরকারি কলেজ",
   "মাওলানা মোহাম্মদ আলী কলেজ",
   "এম এম আলী কলেজ",
   "Saadat College Tangail EIIN",
   "Kumudini College EIIN",
   "MM Ali College Kagmari",
   "tangail college eiin",
   "বিন্দুবাসিনী বালক স্কুল EIIN",
   "Bindubasini Boys School EIIN 114680",
   "মির্জাপুর ক্যাডেট কলেজ EIIN",
   "Mirzapur Cadet College EIIN 133861",
   "মধুপুর শহীদ স্মৃতি EIIN 114460",
   "tangail school college eiin list"
  ],
  "source": "Saadat College official https://www.saadatcollege.gov.bd/en/about ; Kumudini College Banglapedia https://en.banglapedia.org/index.php?title=Kumudini_College and official https://kgc.ac.bd/about/ ; MM Ali College Banglapedia https://en.banglapedia.org/index.php?title=Maulana_Mohammad_Ali_College EIIN 114680/133861/114460 verified BANBEIS-register lists + board institute lists 2026-12-17, other-AI Tangail entry not as-is.",
  "text": "টাঙ্গাইলের তিনটি ঐতিহ্যবাহী সরকারি কলেজ: (১) সরকারি সা'দত কলেজ, করটিয়া—১৯২৬ সালে জমিদার ওয়াজেদ আলী খান পন্নী তাঁর দাদা সা'দত আলী খান পন্নীর নামে প্রতিষ্ঠা করেন, ১৯৭৯ সালে জাতীয়করণ হয়, EIIN 114747, কলেজ কোড 5301, ঠিকানা করটিয়া, টাঙ্গাইল-১৯০৩ (কলেজের অফিসিয়াল সাইট অনুযায়ী)। (২) কুমুদিনী সরকারি কলেজ, টাঙ্গাইল শহরের বিশ্বাস বেতকায় অবস্থিত মহিলা কলেজ—১৯৪৩ সালে রণদা প্রসাদ সাহা (আর পি সাহা) মায়ের নামে প্রতিষ্ঠা করেন, ১৯৭৯ সালে জাতীয়করণ, EIIN 114743। (৩) সরকারি মাওলানা মোহাম্মদ আলী কলেজ (এম এম আলী কলেজ), কাগমারী—১৯৫৭ সালে মাওলানা আবদুল হামিদ খান ভাসানী খিলাফত নেতা মোহাম্মদ আলী জওহরের নামে প্রতিষ্ঠা করেন, ১৯৭৫ সালে জাতীয়করণ, EIIN 114744। ভর্তির জন্য EIIN ও কলেজ কোড জাতীয় বিশ্ববিদ্যালয়/শিক্ষা বোর্ডের চলতি বিজ্ঞপ্তিতে মিলিয়ে নিতে হবে। - More verified EIIN (BANBEIS register lists): Bindubasini Govt Boys High School, Tangail Sadar EIIN 114680 (girls school is separate, 114681 — do not mix); Mirzapur Cadet College, Rajabari Mirzapur EIIN 133861; Madhupur Shahid Smrity Higher Secondary School EIIN 114460. EIIN lookup: BANBEIS / district education office deo.tangail.gov.bd; admission choice uses EIIN, so copy digits exactly and CHECK current XI admission circular.",
  "topic": "Tangail local: Saadat, Kumudini and MM Ali colleges"
 },
 {
  "id": "tangail-textile-engineering-college-kalihati",
  "keywords": [
   "টাঙ্গাইল টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ",
   "টেক্সটাইল ইনস্টিটিউট টাঙ্গাইল",
   "Tangail Textile Engineering College",
   "TTEC Kalihati",
   "tangail textile college admission",
   "বুটেক্স অধিভুক্ত কলেজ টাঙ্গাইল"
  ],
  "source": "Tangail Textile Engineering College https://en.wikipedia.org/wiki/Tangail_Textile_Engineering_College ; BUTEX affiliated institutes https://newsite.butex.edu.bd/all-affiliate-institutes ; renaming Dhaka Tribune https://www.dhakatribune.com/bangladesh/government-affairs/373295/sheikh-family-names-removed-from-11-more",
  "text": "টাঙ্গাইল টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ (TTEC) কালিহাতী উপজেলার বাঘুটিয়া, ধুনাইল এলাকায় অবস্থিত সরকারি টেক্সটাইল কলেজ। ২০০৭ সালে বাংলাদেশ ইনস্টিটিউট অব টেক্সটাইল টেকনোলজি (BITT) নামে টেক্সটাইল ইনস্টিটিউট, টাঙ্গাইলের অস্থায়ী ক্যাম্পাসে শুরু হয়; পরে বঙ্গবন্ধু টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ নাম ছিল, ২০২৫ সালের ফেব্রুয়ারিতে নাম বদলে টাঙ্গাইল টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ হয়। এটি বস্ত্র ও পাট মন্ত্রণালয়ের অধীন বস্ত্র অধিদপ্তরের নিয়ন্ত্রণে এবং ২০১৬-১৭ শিক্ষাবর্ষ থেকে বাংলাদেশ ইউনিভার্সিটি অব টেক্সটাইলসের (BUTEX) অধিভুক্ত। এখানে ৪ বছর মেয়াদি বি.এসসি. ইন টেক্সটাইল ইঞ্জিনিয়ারিংয়ে ইয়ার্ন, ফ্যাব্রিক, ওয়েট প্রসেস ও অ্যাপারেল—প্রতিটিতে ৩০টি করে মোট ১২০ আসনের তালিকা পাওয়া যায়; ভর্তি সাধারণত ডিপ্লোমা ইন টেক্সটাইল পটভূমির শিক্ষার্থীদের জন্য, চলতি সার্কুলার BUTEX/কলেজ সাইটে যাচাই করতে হবে।",
  "topic": "Tangail local: textile engineering college and institute"
 },
 {
  "id": "tangail-transport-railway-jamuna-bridge",
  "keywords": [
   "টাঙ্গাইল রেলওয়ে স্টেশন",
   "যমুনা সেতু",
   "বঙ্গবন্ধু সেতু",
   "যমুনা রেল সেতু",
   "Tangail railway station",
   "Jamuna Bridge Tangail Bhuapur",
   "tangail train station",
   "ইব্রাহিমাবাদ স্টেশন",
   "ঢাকা টাঙ্গাইল বাস ভাড়া",
   "Dhaka Tangail bus fare",
   "ঢাকা টাঙ্গাইল ট্রেন ভাড়া",
   "tangail bus vara koto"
  ],
  "source": "Banglapedia Jamuna Bridge https://en.banglapedia.org/index.php?title=Bangabandhu_Jamuna_Multipurpose_Bridge ; Tangail railway station https://en.wikipedia.org/wiki/Tangail_railway_station ; Daily Star Jamuna Rail Bridge March 2025 https://www.thedailystar.net/news/bangladesh/news/jamuna-rail-bridge-inaugurated-trains-run-120-kmh-3851231 Fares marked CHECK OFFICIAL 2026-12-17; other-AI fare figures not added as fact.",
  "text": "টাঙ্গাইল রেলওয়ে স্টেশন শহরের প্রধান স্টেশন, জামতৈল–জয়দেবপুর রেললাইনে অবস্থিত, ঢাকা থেকে প্রায় ৯৭ কিমি উত্তর-পশ্চিমে; স্টেশনটি ২০০৩ সালে চালু হয় এবং এতে ২টি প্ল্যাটফর্ম আছে। টাঙ্গাইল জেলার অন্য স্টেশনের মধ্যে মির্জাপুর, করটিয়া, মহেরা, ভূঞাপুর, হেমনগর ও ইব্রাহিমাবাদ উল্লেখযোগ্য। যমুনা বহুমুখী সেতু (আগের নাম বঙ্গবন্ধু সেতু) ভূঞাপুর, টাঙ্গাইল (পূর্ব তীর) ও সিরাজগঞ্জের (পশ্চিম তীর) মধ্যে যমুনা নদীর ওপর ৪.৮ কিমি দীর্ঘ; ২৩ জুন ১৯৯৮-এ যান চলাচলের জন্য খুলে দেওয়া হয় এবং ২৬ ফেব্রুয়ারি ২০২৫-এ নাম যমুনা সেতু করা হয়। এর প্রায় ৩০০ মিটার উজানে নতুন যমুনা রেলওয়ে সেতু (৪.৮ কিমি, ডাবল ট্র্যাক) দিয়ে ১২ ফেব্রুয়ারি ২০২৫ থেকে বাণিজ্যিক ট্রেন চলা শুরু হয় এবং মার্চ ২০২৫-এ আনুষ্ঠানিক উদ্বোধন হয়; টাঙ্গাইল পাশের স্টেশনের নাম ইব্রাহিমাবাদ। ট্রেনের সময়সূচি বদলায়—eticket.railway.gov.bd-তে যাচাই করতে হবে। - Dhaka-Tangail travel: bus from Mohakhali/Kallyanpur and train from Kamalapur/Airport (north Bengal trains stopping at Tangail station) are the usual routes; tickets only via eticket.railway.gov.bd / Rail Sheba app / counter, helpline 131. Bus and train fares and schedules CHANGE — other-AI figures (bus non-AC about Tk150-260, AC about Tk400; train Shovon about Tk95) were NOT official-verified, so never quote them as current: tell user CHECK OFFICIAL railway.gov.bd/eticket for train fare and the bus counter for bus fare before travelling.",
  "topic": "Tangail local: railway station and Jamuna bridges"
 },
 {
  "id": "tangail-heritage-mohera-atia-dhanbari-pakutia",
  "keywords": [
   "মহেরা জমিদার বাড়ি",
   "আতিয়া মসজিদ",
   "ধনবাড়ী মসজিদ",
   "ধনবাড়ী নবাব বাড়ি",
   "পাকুটিয়া জমিদার বাড়ি",
   "Mohera Zamindar Bari",
   "Atia Mosque Tangail",
   "Dhanbari Mosque",
   "Pakutia Zamindar Bari",
   "tangail dorshonio sthan",
   "২০১ গম্বুজ মসজিদ গোপালপুর",
   "201 dome mosque Tangail Gopalpur",
   "পাথরাইল মসজিদ দেলদুয়ার",
   "এলেঙ্গা রিসোর্ট কালিহাতী",
   "tangail ghurte jabo kothay"
  ],
  "source": "Banglapedia Atiya Mosque https://en.banglapedia.org/index.php?title=Atiya_Mosque ; Banglapedia Dhanbari Mosque https://en.banglapedia.org/index.php?title=Dhanbari_Mosque ; Mohera Zamindar Bari https://en.wikipedia.org/wiki/Mohera_Zamindar_Bari ; Pakutia https://en.wikipedia.org/wiki/Palace_of_Pakutia 201 Dome Mosque location/history Daily Star/Dhaka Tribune + trust reports verified 2026-12-17.",
  "text": "টাঙ্গাইলের বিখ্যাত ঐতিহাসিক জায়গা: (১) মহেরা জমিদার বাড়ি, মির্জাপুর—প্রায় ১৮৯০ সালে কলকাতা থেকে আসা দুই ভাই কালীচরণ সাহা ও আনন্দ সাহা গড়েন, টাঙ্গাইল শহর থেকে প্রায় ১৮ কিমি দূরে প্রায় ৮ একর জায়গায় চৌধুরী, আনন্দ, মহারাজ ও কালীচরণ লজ আছে; এখন এটি পুলিশ ট্রেনিং সেন্টার (১৯৯০ সালে স্কুল থেকে সেন্টারে উন্নীত)। (২) আতিয়া মসজিদ, দেলদুয়ার—টাঙ্গাইল শহর থেকে প্রায় ৬ কিমি দক্ষিণে আতিয়া গ্রামে; শিলালিপি অনুযায়ী ১৬১০-১১ সালে সম্রাট জাহাঙ্গীরের আমলে সৈয়দ খান পন্নী শাহ বাবা কাশ্মীরীর সম্মানে নির্মাণ করেন, প্রত্নতত্ত্ব অধিদপ্তরের সংরক্ষিত স্থাপনা, একসময় ১০ টাকার নোটে এর ছবি ছিল বলে '১০ টাকার মসজিদ' নামেও পরিচিত। (৩) ধনবাড়ী মসজিদ ও নবাব মঞ্জিল, ধনবাড়ী—মসজিদে কোনো শিলালিপি নেই, প্রত্নতত্ত্ববিদদের মতে জাহাঙ্গীরের আমলের; নবাব সৈয়দ নওয়াব আলী চৌধুরী (১৮৬৩-১৯২৯) এটি সম্প্রসারণ করেন, পাশে তাঁর সমাধি। জনপ্রিয় '৭০০ বছরের পুরনো' দাবিটি বাংলাপিডিয়ার তথ্যের সঙ্গে মেলে না, তাই নিশ্চিত বলে বলা যাবে না। (৪) পাকুটিয়া জমিদার বাড়ি, নাগরপুর—রামকৃষ্ণ সাহা মণ্ডলের বংশধর তিন ভাইয়ের জন্য ১৯১৫ সালে তিনটি প্রাসাদ (বড়, মেজো ও ছোট তরফ) তৈরি হয়; বড় ভবনে এখন পাকুটিয়া বিসিআরজি ডিগ্রি কলেজ চলে। - 201 Dome Mosque: South Pathalia village, Nagda Simla Union, Gopalpur upazila, east bank of Jhinai River, about 7 km from Gopalpur town and about 50 km from Tangail town; construction began 13 Jan 2013 by Bir Muktijoddha Rafiqul Islam Kalyan Trust, central dome plus 200 smaller domes, capacity reported about 15,000. It is a modern mosque and place of worship, not an ancient archaeological site — visit respectfully, CHECK opening/visitor rules before going. - Pathrail (Delduar) is known for Tangail saree weaving and its mosque; Elenga Resort is in Kalihati. Market/haat days differ by place and change — CHECK locally, do not state a fixed haat day without source.",
  "topic": "Tangail local: famous heritage places"
 },
 {
  "id": "tangail-madhupur-forest-pineapple-gi",
  "keywords": [
   "মধুপুর বন",
   "মধুপুর জাতীয় উদ্যান",
   "মধুপুরের আনারস",
   "Madhupur pineapple GI",
   "Madhupur forest Tangail",
   "madhupur anaros",
   "জলছত্র বাজার"
  ],
  "source": "Dhaka Tribune Madhupur pineapple GI 24 Sep 2024 https://www.dhakatribune.com/bangladesh/nation/359852/recommendation-made-for-gi-recognition-of-madhupur ; Dhaka Tribune GI pineapple/Jalchhatra https://www.dhakatribune.com/bangladesh/nation/414265/madhupur-pineapple-wins-countrywide-recognition-as",
  "text": "মধুপুর টাঙ্গাইলের উত্তরের উপজেলা, লাল মাটির মধুপুর গড় ও শালবনের জন্য পরিচিত; মধুপুর জাতীয় উদ্যান এই শালবনের একটি সংরক্ষিত অংশ। মধুপুরের আনারস ২৪ সেপ্টেম্বর ২০২৪-এ বাংলাদেশের ভৌগোলিক নির্দেশক (GI) পণ্য হিসেবে নিবন্ধিত হয়। প্রধান জাত জলডুগি (হানিকুইন, ছোট ও খুব মিষ্টি, মূলত মে-জুনে ওঠে) ও ক্যালেন্ডার (জায়ান্ট কিউ, বড়, মূলত জুলাই-আগস্টে ওঠে)। জলছত্র মধুপুরের সবচেয়ে বড় আনারসের বাজার/হাট হিসেবে পরিচিত। দাম ও উৎপাদনের হিসাব প্রতি মৌসুমে বদলায়, তাই পুরনো দামকে বর্তমান দাম বলে বলা যাবে না।",
  "topic": "Tangail local: Madhupur forest and pineapple"
 },
 {
  "id": "tangail-saree-porabari-chomchom-karatia-haat",
  "keywords": [
   "টাঙ্গাইল শাড়ি",
   "পাথরাইল শাড়ি",
   "পোড়াবাড়ীর চমচম",
   "করটিয়া হাট",
   "Tangail saree GI UNESCO",
   "Porabari chomchom",
   "Karatia haat",
   "tangail sari pathrail",
   "porabari chomchom gi"
  ],
  "source": "TBS Tangail saree GI/Pathrail https://www.tbsnews.net/features/panorama/tangail-saree-fiasco-why-cry-over-gi-tag-when-we-cant-make-use-it-789718?amp ; New Age Porabari Chamcham GI 25 Apr 2024 https://www.newagebd.net/print/post/278989 ; Daily Star Karatia/Bajitpur haat https://www.thedailystar.net/news/bangladesh/news/made-tangail-3015471",
  "text": "টাঙ্গাইল শাড়ি মূলত দেলদুয়ার ও টাঙ্গাইল সদরের পাথরাইল, নলশোধা, চণ্ডী, বাজিতপুরসহ তাঁতিপাড়ায় বোনা হয়; বসাক সম্প্রদায়সহ তাঁতিরা এই ঐতিহ্যের ধারক। বাংলাদেশে টাঙ্গাইল শাড়ি ২০২৪ সালের ফেব্রুয়ারিতে GI পণ্য হিসেবে স্বীকৃতি পায় (সনদ হস্তান্তর এপ্রিল ২০২৪) এবং ২০২৫ সালের ডিসেম্বরে টাঙ্গাইলের ঐতিহ্যবাহী শাড়ি বুনন শিল্প UNESCO-র বিমূর্ত সাংস্কৃতিক ঐতিহ্যের তালিকায় ওঠে। পোড়াবাড়ীর চমচম টাঙ্গাইল শহরের পশ্চিমে ধলেশ্বরী তীরের পোড়াবাড়ী গ্রামের বিখ্যাত মিষ্টি; টাঙ্গাইল জেলা প্রশাসনের আবেদনে ২৫ এপ্রিল ২০২৪-এ এটি GI পণ্য হিসেবে স্বীকৃতি পায়। শাড়ির পাইকারি বেচাকেনার বড় সাপ্তাহিক হাট করটিয়া হাট (টাঙ্গাইল শহর থেকে প্রায় ৭ কিমি) ও বাজিতপুর হাট; করটিয়া হাট সাধারণত মঙ্গলবার থেকে বৃহস্পতিবার পর্যন্ত চলে বলে প্রতিবেদনে বলা হয়—যাওয়ার আগে দিন যাচাই করা ভালো।",
  "topic": "Tangail local: saree, Porabari chomchom and Karatia haat"
 },
 {
  "id": "tangail-administration-municipality-rivers",
  "keywords": [
   "টাঙ্গাইল জেলা প্রশাসক",
   "ডিসি অফিস টাঙ্গাইল",
   "টাঙ্গাইল পৌরসভা",
   "টাঙ্গাইলের নদী",
   "লৌহজং নদী",
   "Tangail DC office",
   "Tangail municipality",
   "Tangail rivers Louhajang",
   "dc tangail email"
  ],
  "source": "Tangail district portal officers https://tangail.gov.bd/pages/officers ; Tangail city/municipality https://en.wikipedia.org/wiki/Tangail ; Tangail rivers/Louhajang https://en.wikipedia.org/wiki/Tangail_District and https://en.wikipedia.org/wiki/Louhajang_River",
  "text": "টাঙ্গাইল জেলা প্রশাসকের কার্যালয়ের অফিসিয়াল ওয়েবসাইট tangail.gov.bd; সেখানে প্রকাশিত জেলা প্রশাসকের অফিসিয়াল ইমেইল dctangail@mopa.gov.bd ও অফিস ফোন ০২৯৯৭৭১৪৯০২ (কর্মকর্তা বদলালে নাম বদলায়, তাই বর্তমান ডিসি/এসপির নাম এই তথ্যে স্থায়ীভাবে বলা হয়নি—পোর্টালে যাচাই করতে হবে)। টাঙ্গাইল পৌরসভা প্রতিষ্ঠিত হয় ১ জুলাই ১৮৮৭-তে; বর্তমান কাঠামোয় শহর ১৮টি ওয়ার্ডে বিভক্ত (১৯৯৯ সালে পুনর্গঠন) এবং আয়তন প্রায় ৩৫.২২ বর্গকিমি, ওয়েবসাইট tangailpourashava.gov.bd। টাঙ্গাইলের প্রধান নদী যমুনা (জেলার পশ্চিম সীমানা), ধলেশ্বরী, বংশী, লৌহজং, ঝিনাই, এলেংজানি, ফটিকজানি, পুংলি ও তুরাগ। লৌহজং যমুনা থেকে ভূঞাপুরের গাবসাইন এলাকায় শাখা হয়ে টাঙ্গাইল শহর ও করটিয়ার পাশ দিয়ে বয়ে বংশীতে মেশে; নদীটি এখন অনেকটাই মৃতপ্রায় বলে বর্ণনা করা হয়।",
  "topic": "Tangail local: administration, municipality and rivers"
 },
 {
  "id": "life-mfs-bkash-nagad-cashout-charges",
  "topic": "Daily life - mobile banking cash out",
  "keywords": [
   "বিকাশ ক্যাশ আউট চার্জ",
   "নগদ ক্যাশ আউট",
   "bkash cash out charge",
   "nagad cash out",
   "priyo agent",
   "cash out khoroch koto",
   "16247",
   "16167",
   "বিকাশ লিমিট",
   "bkash limit koto",
   "nagad limit",
   "mfs transaction limit"
  ],
  "text": "bKash agent Cash Out (official bKash page, checked 2026-12-17): from up to 2 Priyo Agents, 13.95 taka per 1,000 up to 50,000 taka per calendar month; from other agents 18.50 taka per 1,000, via app or *247#. If a Priyo transaction crosses the 50,000 limit, 18.50/thousand applies to that transaction. For Cash Out of 5,000 taka or more at an agent, bKash says to mention NID number and write account number/amount in agent register; always enter PIN yourself, check agent number, amount and confirmation SMS, never share PIN/OTP. Nagad published rates reported from its official pages in Nov-Dec 2026: Regular app 12.99 taka per 1,000 (VAT included), *167# USSD and Nagad Islamic 15 taka per 1,000; limits/charges change, so the amount shown on the app/USSD confirmation screen before PIN is final. Helplines: bKash 16247, Nagad 16167 / 096 096 16167. If someone calls claiming to be bKash/Nagad and asks PIN/OTP, hang up and call helpline yourself. - Send-money/cash-out limits and charges change by provider/Bangladesh Bank directive — amount/limit shown on app/USSD confirmation screen before PIN is final; CHECK OFFICIAL app/site, do not quote Facebook limit charts.",
  "source": "bKash official https://www.bkash.com/en/products-services/cashout-from-agent ; Nagad official limits/charges via https://nagad.com.bd/en/services/experience_nagad/ (rates cross-checked Nov-Dec 2026 reports of Nagad page) | BB MFS Regulations 2022; provider official pages."
 },
 {
  "id": "life-railway-booking-classes",
  "topic": "Daily life - railway booking",
  "keywords": [
   "ট্রেনের টিকিট",
   "রেল সেবা",
   "train ticket booking",
   "rail sheba",
   "shovan chair snigdha",
   "ticket kobe pawa jay",
   "eticket railway"
  ],
  "text": "Bangladesh Railway online tickets: buy only on eticket.railway.gov.bd or official Rail Sheba app published by Bangladesh Railway (fake apps: railway takes no liability). Official site says tickets can be bought online ten days in advance; pay by bKash, Nagad, Rocket, Upay, Tap or Mastercard/Visa/DBBL Nexus card. If money is deducted but ticket/confirmation not received, refund by bank/MFS within 8 business days; ticket copy can be downloaded from purchase history. Seat guide (official): AC-B = AC cabin berth (night), AC-S = AC cabin seat (day), Snigdha = AC chair, F-Berth/F-Seat/F-Chair = non-AC first class berth/seat/chair, S-Chair (Shovan Chair) = non-AC chair, Shovan = non-AC flat bench, Shulov = non-AC wooden bench. Extra-coach tickets: +20% Shovon, +30% Snigdha/upper class. Eid and special periods have separate notices - check official site that day. Refund rules are separate existing chunk; do not buy from black-market/social media sellers.",
  "source": "Bangladesh Railway E-Ticketing Service official https://eticket.railway.gov.bd/ (checked 2026-12-17)"
 },
 {
  "id": "life-consumer-dncrp-complaint",
  "topic": "Daily life - consumer rights",
  "keywords": [
   "16121",
   "DNCRP",
   "DNCRP complaint",
   "consumer complaint",
   "consumer rights bangladesh",
   "dam beshi",
   "online shop refund complaint",
   "online shopping ovijog",
   "ovijog kivabe korbo",
   "vokta odhikar ovijog",
   "অভিযোগ",
   "ভোক্তা অধিকার",
   "ভোক্তা অধিকার অভিযোগ",
   "মেয়াদোত্তীর্ণ পণ্য",
   "ভোক্তা অধিকার হেল্পলাইন",
   "16121 vokta",
   "consumer helpline"
  ],
  "text": "Consumer complaint in Bangladesh: Directorate of National Consumers' Right Protection (DNCRP, জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর) hotline 16121 (24/7 guidance). Formal complaint should be in writing/online/email within 30 days of the problem under Consumers' Right Protection Act 2009 section 60 - keep receipt, photos, seller name/address, price proof. Online complaint portal dncrp.com (linked from dncrp.gov.bd), email nccc@dncrp.gov.bd, or district/head office (TCB Bhaban, Karwan Bazar, Dhaka). Examples: charging above fixed/MRP price, fake/adulterated/expired goods, short weight, false advertising, not delivering paid online order. If allegation is proved and seller is fined, complainant may receive 25% of the fine. A phone call alone may not complete formal filing, so submit written/online complaint and keep tracking/reference number. This is general information, not legal advice. - DNCRP hotline 16121; formal complaint within 30 days with receipt/photo proof (see above); complainant may get 25% of fine if proved. General information, not legal advice. CHECK OFFICIAL dncrp.gov.bd.",
  "source": "DNCRP official dncrp.gov.bd / dncrp.com, hotline 16121; Consumers' Right Protection Act 2009 s.60 (cross-checked 2026) | dncrp.gov.bd verified 2026-12-17"
 },
 {
  "id": "life-weather-cyclone-signals-bmd",
  "topic": "Daily life - weather cyclone flood safety",
  "keywords": [
   "ঘূর্ণিঝড় সংকেত",
   "cyclone signal koto",
   "BMD signal",
   "danger signal 8 9 10",
   "1090 weather",
   "bonna safety",
   "আবহাওয়া সতর্কতা",
   "আবহাওয়া খবর",
   "abhawa khobor",
   "weather forecast Bangladesh",
   "brishti hobe ki",
   "bmd.gov.bd weather"
  ],
  "text": "Bangladesh cyclone signals (BMD, sea ports Chattogram/Cox's Bazar/Mongla/Payra): 1 Distant Cautionary, 2 Distant Warning (storm far at sea), 3 Local Cautionary (squally 40-50 km/h may affect port), 4 Local Warning (51-61 km/h), 5/6/7 Danger (62-88 km/h, crossing left/right/over-near port), 8/9/10 Great Danger (89+ km/h severe cyclone, left/right/over-near), 11 communication failure and local officials consider weather extremely dangerous. River ports use separate signals 1-4; do not mix them with sea-port numbers. Coastal flags: 1 flag cautionary, 2 danger, 3 great danger - go to cyclone shelter/pucca safe building with family when authorities/CPP volunteers say evacuate, do not wait to see water. Dial 1090 toll-free for disaster/weather warnings, follow BMD bulletin (bmd.gov.bd) and local administration, not Facebook rumours. For flood: move documents/medicine/dry food high, switch off electricity if water enters home, never walk/drive through fast floodwater, avoid fallen electric wires. - Daily weather: Bangladesh Meteorological Department bmd.gov.bd; dial 1090 toll-free IVR (1 sea fishers, 2 river-port signals, 3 daily weather, 4 cyclone signals, 5 flood/river level). Before sowing/harvest/boat travel check BMD + local administration, not Facebook rumour.",
  "source": "Bangladesh Meteorological Department https://cap.bmd.gov.bd/bmd-cap-alerts/ and Standing Orders on Disaster signal definitions; DDM household guidance, 1090 | BMD bmd.gov.bd; DDM 1090 IVR menu checked Dec 2026."
 },
 {
  "id": "life-health-dengue-warning-signs",
  "topic": "Health general - dengue",
  "keywords": [
   "ডেঙ্গু জ্বর",
   "dengue warning signs",
   "dengue hole ki korbo",
   "platelet dengue",
   "ডেঙ্গুতে প্যারাসিটামল",
   "mosha dengue",
   "ডেঙ্গু বিপদ লক্ষণ",
   "dengue bipod lokkhon",
   "dengue danger signs bangla"
  ],
  "text": "General information only, not medical advice - see a doctor/health facility for fever in dengue season, especially children, pregnant people, elderly or chronic disease. Dengue has no specific antiviral medicine; rest, fluids and paracetamol/acetaminophen for fever as directed by a clinician/pharmacist. Do NOT take aspirin or ibuprofen/NSAID painkillers for suspected dengue unless a doctor says so, because bleeding risk can increase. Go to hospital/emergency immediately if warning signs appear, often 24-48 hours after fever falls: severe belly pain/tenderness, vomiting 3+ times in 24 hours or persistent vomiting, bleeding nose/gums, vomit blood or black/bloody stool, feeling very tired/restless/irritable, difficulty breathing, very little urine, cold/pale skin or fainting. Prevent: remove stagnant water in pots/tyres/roof, cover water containers, use mosquito net/repellent, wear long sleeves. Expert note: platelet number alone does not decide treatment; doctor assessment matters. - Dengue fever: fluids + rest, paracetamol only as clinician/pharmacist directs; NO self antibiotic, NO aspirin/ibuprofen/NSAID. Warning signs above = hospital now, do not wait for platelet report at home.",
  "source": "CDC Dengue treatment/warning signs https://www.cdc.gov/dengue/treatment/index.html ; WHO dengue guidance | CDC/WHO dengue guidance (existing source)."
 },
 {
  "id": "life-health-diarrhoea-ors-zinc",
  "topic": "Health general - diarrhoea ORS",
  "keywords": [
   "ডায়রিয়া ওরস্যালাইন",
   "ORS saline",
   "diarrhoea baccha",
   "patla paykhana",
   "zinc diarrhoea",
   "ors kivabe banabo"
  ],
  "text": "General information only - seek care urgently for dehydration, blood in stool, repeated vomiting, high fever, very thirsty/dry mouth, sunken eyes, little/no urine, weakness/unconsciousness, or a small baby. Main danger in diarrhoea is dehydration. Give oral rehydration solution (ORS/ওরস্যালাইন) made exactly as packet says with clean water, in small frequent sips; continue breastfeeding and normal feeding. WHO/UNICEF: for children, ORS plus zinc supplement (commonly 20 mg/day over 6 months, 10 mg/day under 6 months, for 10-14 days) reduces duration/severity - dose/product should be confirmed by health worker/pharmacist, as formulations vary. Do not stop fluids because stool continues; ORS replaces lost water/salt, it does not instantly stop diarrhoea. Avoid self-starting antibiotics or anti-diarrhoea medicine for children without medical advice. Wash hands with soap, use safe water and clean toilet.",
  "source": "WHO zinc/ORS https://www.who.int/tools/elena/bbc/zinc-diarrhoea ; UNICEF ORS and Zinc update"
 },
 {
  "id": "life-health-snake-bite-first-aid",
  "topic": "Health general - snake bite",
  "keywords": [
   "সাপে কামড়ালে",
   "snake bite ki korbo",
   "sap kamor first aid",
   "ojha snake",
   "antivenom hospital",
   "অ্যান্টিভেনম কোথায় পাব",
   "antivenom kothay pabo",
   "sape katle antivenom",
   "snake antivenom hospital Bangladesh"
  ],
  "text": "General information only - snake bite is an emergency: call 999 / go to nearest hospital with antivenom capability immediately, do not wait for symptoms and do not go to ojha/traditional healer first. Keep person calm and still, keep bitten limb immobilised with splint/sling, remove rings/bangles/tight items/tabij before swelling, gently cover bite. Do NOT tie tight tourniquet/ligature, cut, suck venom, apply herbs/stone/chemicals/ice, or give aspirin/NSAID. If a tight band was already tied, do not release it before hospital staff/resuscitation are ready. Note time of bite and, only if safe, photo of snake - do not try to catch/kill it. Antivenom is hospital treatment decided by doctors after signs/tests; not every bite needs it, but only hospital assessment can decide. Expert note: painless night bite (possible krait) still needs urgent hospital care. - Antivenom in Bangladesh: DGHS supplied district hospitals and upazila health complexes ahead of monsoon (BSS 13 Jul 2026; health minister Sep 2026 said stock at every upazila complex), govt treatment free — go to NEAREST upazila health complex/district hospital immediately, call 999/16263 on the way if unsure. Stock can still run short locally (Chattogram shortage reported Jun 2026), so facility may refer onward — referral delay is dangerous, start at nearest facility, never ojha first.",
  "source": "Bangladesh DGHS Learner's Guide for Management of Snakebite (summary https://guidelines.abdullahdmc.com/topics/snake-bite/bd-dghs/ ); WHO snakebite first aid | BSS/DGHS 13 Jul 2026 antivenom all district+UHC; TBS Sep 2026 minister statement; Daily Star Jun 2026 local shortage — stock CHECK by going/calling, not waiting."
 },
 {
  "id": "life-health-heatstroke-heatwave",
  "topic": "Health general - heatstroke",
  "keywords": [
   "হিটস্ট্রোক",
   "heatstroke lokkhon",
   "gorome matha ghora",
   "heatwave safety",
   "rod e osustho"
  ],
  "text": "General information only. Heatwave safety: drink water regularly, stay shade/cool room, light loose clothes, avoid heavy work in hottest hours, never leave child/elderly in closed vehicle. Heatstroke is a medical emergency: faint/dizzy/nauseous, confusion/delirium, convulsions, unconsciousness, hot skin or stopping sweating in extreme heat - call 999/ambulance immediately, move person to shade/cool place, loosen/remove extra clothing, cool aggressively with cold wet cloths/towels, fanning, ice packs if available while waiting. WHO says do not give aspirin or paracetamol for heatstroke; position unconscious person on side and monitor breathing. If dizzy/weak/intense thirst/headache or muscle cramps: rest in cool place, drink water/ORS with electrolytes, seek medical help if cramps >1 hour, vomiting, symptoms persist, or person is elderly, pregnant, child or has heart/kidney disease. Expert note: cooling + emergency care first, do not delay for home remedies.",
  "source": "WHO Heatwaves: How to stay cool https://www.who.int/news-room/questions-and-answers/item/heatwaves-how-to-stay-cool"
 },
 {
  "id": "life-electricity-complaint-hotlines",
  "topic": "Daily life - electricity bill complaint",
  "keywords": [
   "বিদ্যুৎ বিল অভিযোগ",
   "load shedding complaint",
   "DESCO 16120 DPDC 16116 NESCO 16603",
   "16999 electricity",
   "bidyut nai ovijog",
   "prepaid meter problem",
   "প্রিপেইড মিটার টোকেন",
   "prepaid meter token",
   "বিদ্যুৎ সংযোগ",
   "new electricity connection",
   "load shedding",
   "লোডশেডিং",
   "16999"
  ],
  "text": "Electricity complaint Bangladesh: first check your bill/prepaid card for distributor name, customer/account and meter number. Integrated Power Division call centre 16999 can route to all distribution companies. Direct hotlines reported by Power Division/UNB: DPDC 16116 (south Dhaka/Narayanganj side), DESCO 16120 (north Dhaka/Tongi side), NESCO 16603 (Rajshahi/Rangpur urban), WZPDCL 16117, BPDB 16200, BREB/Palli Bidyut 16899. For load shedding/power cut, wrong bill, meter or prepaid token problem, call your distributor, note complaint/reference number, date and officer name; if unresolved, go to local NOCS/zonal office grievance officer, then government Grievance Redress System grs.gov.bd / BERC consumer complaint route. Do not pay anyone cash to 'fix bill' without official receipt. Emergency only: fallen live wire, sparking, fire or electric shock - keep distance and call 999 first, not billing hotline. - Distributor differs by area: DPDC/DESCO (Dhaka), NESCO (north), WZPDCL (southwest), BPDB, BREB/Palli Bidyut (rural) — check bill/meter card, integrated call centre 16999 routes to all. Prepaid token not received: keep transaction ID + meter number, call distributor, do not pay cash to middlemen. Tariff/recharge rules CHECK OFFICIAL powerdivision.gov.bd / distributor. Fallen wire/sparking/shock: keep distance, 999 first, never touch with wet hands.",
  "source": "Power Division hotlines via UNB https://unb.com.bd/category/Bangladesh/power-division-meeting-reviews-high-electricity-bill-complaints/189733 ; distributor hotlines cross-checked 2026 | powerdivision.gov.bd distributor hotlines verified 2026-12-17"
 },
 {
  "id": "life-sim-registration-nid-check",
  "topic": "Daily life - SIM registration safety",
  "keywords": [
   "আমার এনআইডিতে কয়টা সিম",
   "SIM check *16001#",
   "nid diye sim check",
   "biometric sim registration",
   "ojana sim bondho",
   "BTRC 100",
   "সিম নিবন্ধন",
   "sim registration",
   "BTRC অভিযোগ",
   "internet complaint",
   "মোবাইল সেবা অভিযোগ",
   "cyber safety",
   "ফিশিং",
   "phishing link",
   "facebook hack",
   "অ্যাকাউন্ট হ্যাক"
  ],
  "text": "Check SIMs registered under your NID (BTRC NEIR official method): from a mobile number registered with your NID, dial *16001#, enter last 4 digits of NID when asked; SMS lists mobile numbers registered under your NID across all operators. Compare with SIMs you actually own. Current enforced limit reported in 2025-2026 is 10 SIMs per NID across all operators combined (not per operator); proposals to reduce to 5 were reported but not to be treated as in force unless BTRC/operator official notice says so - check latest notice. If unknown/unused SIM appears: go to that operator's customer care centre with original NID, biometric verification, ask de-registration of specific number and keep reference; re-check *16001# after a few days. If operator does not help, BTRC hotline 100. Safety: *16001# needs only last 4 NID digits on your own phone; never give full NID photo, fingerprint, OTP/PIN to caller/shop for 'checking' or extra SIM registration. When buying SIM, confirm exactly one number is being registered with your fingerprint. - BTRC btrc.gov.bd, hotline 100 for telecom complaints after operator fails to solve. - Cyber safety: never click unknown lottery/prize/account-blocked links, never share OTP/PIN/password/full NID photo; turn on 2FA for email/Facebook/bank/MFS, strong unique passwords, update apps from official stores only. Hacked account: use official recovery immediately, change password, enable 2FA, warn contacts; blackmail/fraud: save screenshots/numbers/links, call 999 / GD at police, report in app. CERT cert.gov.bd for cyber incidents. No bank/operator/govt office asks OTP by phone.",
  "source": "BTRC NEIR Citizen official https://neir.btrc.gov.bd/ (*16001# method); BTRC/operator notices on 10-SIM limit cross-checked Dec 2026 | btrc.gov.bd/cert.gov.bd; OTP safety verified 2026-12-17"
 },
 {
  "id": "jobs-bcs-written-viva",
  "topic": "jobs",
  "keywords": [
   "BCS লিখিত",
   "BCS ভাইভা",
   "বিসিএস রিটেন",
   "BCS written",
   "BCS viva",
   "bcs likhito prostuti",
   "cadre choice",
   "বিসিএস বয়স কত",
   "BCS boyos koto",
   "bcs koybar deya jay",
   "BCS attempts",
   "সরকারি চাকরি কোটা",
   "quota 93 percent",
   "govt job quota Bangladesh"
  ],
  "text": "- General BCS (BPSC, bpsc.gov.bd) has 3 stages: preliminary screening, written, viva. Preliminary marks do NOT count in final merit. - Written (general cadre): 900 marks — Bangla 200, English 200, Bangladesh Affairs 200, International Affairs 100, Mathematical Reasoning + Mental Ability 100, General Science & Technology 100. Technical/professional cadres have post-related subject papers and a different Bangla split; both-cadre candidates sit extra papers. - Viva: 100 marks in recent cycles (47th BCS onward; older cycles were 200). Final merit = written + viva (1000 for general cadre). Board asks about yourself, your subject, cadre choices, Bangladesh and current affairs. - Special BCS (e.g. health) can differ: MCQ written + viva, no descriptive written. - Age, qualification, fees, dates, syllabus and cadre list change per circular — CHECK OFFICIAL circular at bpsc.gov.bd / bpsc.teletalk.com.bd before applying or planning. Never pay anyone promising BCS selection. - Age/quota (current): BCS age 21-32 years for all candidates (BCS Rules amendment SRO 412-Law/2024, effective 27 Nov 2024; Maximum Age Limit for Direct Recruitment Act 2026 sets 32 ceiling for direct govt recruitment) — age counted on cut-off date in circular, DOB as on SSC/equivalent certificate. Attempts: the gazette rules contain NO attempt limit (advisory-council talk of 3 attempts and social-media claims of 4 were NOT in the final rules) — CHECK OFFICIAL circular each BCS, circular is final. Quota in 1st/2nd class govt recruitment (gazette 23 Jul 2024, confirmed in Parliament Apr 2026): 93% merit, 5% children of freedom fighters/martyred freedom fighters/Birangonas, 1% ethnic minorities, 1% persons with disabilities + third gender. Other posts/grades may differ — circular decides.",
  "source": "BPSC official site bpsc.gov.bd and bpsc.teletalk.com.bd (circular is final); cross-checked Dec 2026 reporting of 50th/51st BCS structure (written 900 + viva 100, prelim screening only). | MoPA gazette Dec 2024 age 32 no attempt limit (Dhaka Tribune); Act 2 of 2026; quota gazette 23 Jul 2024 via BSS/UNB Apr 2026 Parliament."
 },
 {
  "id": "jobs-govt-circular-teletalk-verify",
  "topic": "jobs",
  "keywords": [
   "সরকারি চাকরি সার্কুলার",
   "টেলিটক আবেদন",
   "govt job circular",
   "teletalk apply",
   "sorkari chakri abedon",
   "alljobs teletalk",
   "চাকরির বিজ্ঞপ্তি যাচাই",
   "ভুয়া চাকরি",
   "vua chakri circular",
   "fake job circular",
   "govt job age limit 32",
   "সরকারি চাকরির বয়সসীমা"
  ],
  "text": "- Verify any government job circular on the recruiting organisation's official .gov.bd website first; Facebook/job sites only copy it and can be wrong or fake. Running Teletalk applications are listed at alljobs.teletalk.com.bd. - Most ministries/directorates take applications at <organisation>.teletalk.com.bd named in the circular (BPSC: bpsc.teletalk.com.bd). Typical flow: fill form exactly as on certificates, upload colour photo (commonly 300x300px, max 100KB) and signature (300x80px, max 60KB), submit, note User ID, then pay fee by 2 SMS from any Teletalk prepaid number to 16222 within the time in the circular (commonly 72 hours): 1st '<CODE> <UserID>', 2nd '<CODE> YES <PIN>' from the reply SMS. Keep applicant copy, User ID/password for admit card download from same site. - Photo/signature size, fee, age limit and deadline differ per circular — CHECK OFFICIAL circular. - Scam warning: government recruitment does not take bKash/Nagad personal-number payments, Facebook-agent fees, or money for 'confirming' a job. If asked, it is fraud. - Age limit general: maximum 32 for direct recruitment (Act 2026), minimum and exceptions (defence/law-enforcement/special posts) by post rules — CHECK OFFICIAL circular. Fake circular signs: money/bribe for job, unreal salary, interview only by phone/Facebook, no official .gov.bd notice, payment to personal bKash/Nagad — all fraud; verify on organisation .gov.bd + alljobs.teletalk.com.bd before paying any fee.",
  "source": "Teletalk application portals (alljobs.teletalk.com.bd, bpsc.teletalk.com.bd) and 2026 official circulars' standard instructions, cross-checked Dec 2026; each circular's terms are final. | Act 2 of 2026 age 32; Teletalk portals; fraud pattern general."
 },
 {
  "id": "jobs-bank-bangladesh-bank",
  "topic": "jobs",
  "keywords": [
   "ব্যাংক চাকরি",
   "বাংলাদেশ ব্যাংক চাকরি",
   "সহকারী পরিচালক",
   "bank job Bangladesh",
   "Bangladesh Bank AD",
   "bank chakri prostuti",
   "erecruitment bb",
   "সম্মিলিত ব্যাংক চাকরি",
   "somonnito bank chakri",
   "bankers selection committee",
   "BSC bank job",
   "BSCS bank",
   "bankers selection committee secretariat"
  ],
  "text": "- Bangladesh Bank (central bank, bb.org.bd) recruits its own officers (e.g. Assistant Director, grade 9) through its official e-recruitment portal erecruitment.bb.org.bd — create/update CV there, apply online, pay fee by the method in the circular (recent circulars: Bangla QR), complete payment verification, save Tracking ID. Selection is typically preliminary MCQ, written, then viva. - State-owned/commercial bank combined recruitment is separate, usually through Bangladesh Bank's Bankers' Selection Committee (BSC) circulars on bb.org.bd; private banks recruit on their own official career pages. - Eligibility (usually honours/masters), age, fee and dates change per circular — CHECK OFFICIAL circular at bb.org.bd / erecruitment.bb.org.bd, never a job-site copy alone. - Preparation (general): Bangla, English, maths, general knowledge/ICT for prelim; analytical/argumentative writing for written; practise timed MCQ and past bank questions. No one can guarantee a bank job for money. - Name guard: state-bank combined recruitment is by Bankers' Selection Committee (BSC) of Bangladesh Bank — not 'BSCS'. Apply only via bb.org.bd circular / erecruitment.bb.org.bd route named in circular. - Naming clarified: the committee is Bankers Selection Committee (BSC); Bangladesh Bank notices also name its secretariat BSCS (Bankers Selection Committee Secretariat), contact info.bscs@bb.org.bd reported in notices. Earlier text saying BSCS is simply wrong is corrected — do not tell user BSCS is a fake name; the only safe portal is erecruitment.bb.org.bd.",
  "source": "Bangladesh Bank official bb.org.bd and erecruitment.bb.org.bd; Dec 2026 Assistant Director circular process cross-checked (portal, Bangla QR fee, payment verification, tracking ID). | Bangladesh Bank bb.org.bd BSC circulars. BSCS secretariat naming verified BB notice summaries Dec 2026."
 },
 {
  "id": "jobs-primary-teacher",
  "topic": "jobs",
  "keywords": [
   "প্রাইমারি শিক্ষক নিয়োগ",
   "সহকারী শিক্ষক",
   "primary teacher job",
   "DPE circular",
   "primary chakri",
   "dpe teletalk"
  ],
  "text": "- Government primary school Assistant Teacher recruitment is run by the Directorate of Primary Education (DPE), Ministry of Primary and Mass Education. Official circular: dpe.gov.bd; application online only at dpe.teletalk.com.bd when a circular is open. - Recent (2025) recruitment rules: bachelor's/honours or equivalent with at least 2nd class / CGPA 2.25 (scale 4), age 21-32 on the date stated in the circular, permanent resident of the upazila/district area named; written MCQ + viva, then medical/police verification. Posts are area-based, so check whether your own upazila is included. - Number of posts, fee, age cut-off and dates change every recruitment — CHECK OFFICIAL DPE circular; news about 'upcoming' recruitment is not a circular. - DPE does not take money through bKash/Nagad personal numbers, Facebook pages or agents. Preparation (general): Bangla, English, maths, general knowledge — timed MCQ practice from past primary questions.",
  "source": "DPE official dpe.gov.bd / dpe.teletalk.com.bd; Prothom Alo 8 Nov 2025 reporting 2025 Assistant Teacher circular (10,219 posts, eligibility, age 21-32, fee via Teletalk)."
 },
 {
  "id": "jobs-diploma-engineer-paths",
  "topic": "jobs",
  "keywords": [
   "ডিপ্লোমা ইঞ্জিনিয়ার চাকরি",
   "সাব অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার",
   "পলিটেকনিক চাকরি",
   "diploma engineer job",
   "sub assistant engineer",
   "polytechnic chakri",
   "computer diploma job"
  ],
  "text": "- Diploma in Engineering (4-year, polytechnic) job paths in Bangladesh: (1) Government: Sub-Assistant Engineer / Sub-Assistant Maintenance Engineer (usually grade 10) in departments like PWD, LGED, DPHE, BREB/palli bidyut, railways, passport/immigration, city corporations — recruited via BPSC non-cadre (bpsc.gov.bd) or the organisation's Teletalk portal; computer/software diploma holders are eligible where the circular lists Computer/Software. (2) Private: IT support, network technician, junior web/software developer, QA, data/entry and office IT roles — skills and portfolio matter more than certificate alone. (3) Further study: BSc in Engineering (public DUET and private universities have diploma-entry routes; check each university's official admission notice). (4) Freelancing/remote work with a proven skill. - Build proof while studying: projects on GitHub, internship/industrial attachment, typing + English, one strong skill (web, networking, or support). - Post, grade, age and eligibility differ per circular — CHECK OFFICIAL circular; a diploma alone does not guarantee a government job.",
  "source": "BPSC non-cadre circulars at bpsc.gov.bd (e.g. 2026 Sub-Assistant Maintenance Engineer grade 10, Computer/Software diploma eligible); general career guidance for private/study paths."
 },
 {
  "id": "jobs-cv-interview",
  "topic": "jobs",
  "keywords": [
   "সিভি লেখা",
   "CV writing",
   "ইন্টারভিউ টিপস",
   "interview tips",
   "cv banano",
   "chakrir interview",
   "resume",
   "cv te ki ki thakbe",
   "CV references",
   "chakrir cv format"
  ],
  "text": "- CV (general guidance): 1 page for freshers (max 2), clear name + phone + email + district at top, then objective 2 lines, education (latest first, institute, year, result), skills with proof (projects, tools), experience/internship, language and computer skills. Use a professional email, recent formal photo only if asked, PDF file named YourName_CV.pdf. Never invent results, experience or certificates — employers verify. Tailor skills to the job circular; keep one master CV and edit copies. - Interview: research the organisation, prepare 'tell me about yourself' in 60 seconds, revise your subject basics and your own CV/projects, carry originals + copies listed in the call letter, dress formally, arrive early, answer honestly — say 'I don't know, but I will learn' instead of guessing wildly. For viva boards, know your district, your subject, and why you chose that post/cadre. - Never pay for a job offer letter; genuine employers do not sell jobs. - CV must-haves: full name, phone, email, short objective, education, skills, experience/projects, references if asked. Longer is NOT better — 1-2 pages relevant beats long padded CV.",
  "source": "General career guidance (no official source); document/verification points follow standard Bangladesh government/private recruitment practice — check each call letter. | General career guidance."
 },
 {
  "id": "jobs-freelancing-fiverr-upwork-payoneer",
  "topic": "jobs",
  "keywords": [
   "ফ্রিল্যান্সিং",
   "Fiverr",
   "Upwork",
   "Payoneer",
   "freelancing Bangladesh",
   "online income",
   "fiverr gig",
   "upwork connects",
   "payoneer taka",
   "সরকারি ফ্রিল্যান্সিং প্রশিক্ষণ",
   "freelancing training govt",
   "dyd freelancing course",
   "youth development freelancing",
   "free freelancing course Bangladesh"
  ],
  "text": "- Freelancing basics (general, no income promise): Fiverr = buyers find your gig (service package); Upwork = you send proposals to client jobs using Connects (paid credits). Both take a service fee from earnings and have rules — one account per person, no fake reviews, no taking payment outside the platform, never open HTML attachments or unknown links from buyers (common scam). - Skill choice: pick ONE marketable skill you can prove (e.g. web development, WordPress, graphic design, video editing, data entry with Excel), build 3-5 portfolio samples first, start with a clear narrow gig/proposal, price honestly, reply fast and politely in simple English. First order can take weeks/months; income is never guaranteed. - Payment: Fiverr earnings clear after a waiting period, then withdraw via Payoneer (to Payoneer balance or local bank through Payoneer); Upwork pays via methods shown in your account (e.g. direct to local bank, Payoneer). Payoneer then transfers to your Bangladeshi bank (and bKash where supported) with conversion/fees. Fees, minimums and availability change — CHECK OFFICIAL help pages (help.fiverr.com, support.upwork.com, payoneer.com) and use accounts only in your own name. - Govt training (check current batch, seats limited): Department of Youth Development (dyd.gov.bd) freelancing training in all 64 districts — reported batches: age 18-35, HSC+, 3 months, computer applications/digital marketing/graphic design/video editing (7th batch Jul-Sep 2026, 9th batch application Dec 2026 for Jan-Mar 2027). New metro-city freelancing project approved ECNEC 8 Dec 2026 (13 city corporations, DYD implementation to 2030). Apply only via dyd.gov.bd/district youth office notice — never pay agent for seat; training does not guarantee income. ICT Division (ictd.gov.bd) courses also run project-wise — CHECK OFFICIAL notice.",
  "source": "Fiverr Help Center help.fiverr.com (withdrawing earnings, Payoneer payout methods); Upwork support/pricing pages (Connects, service fee, payout methods), checked Dec 2026. Practical advice is general guidance. | BSS 1 Jul 2026 DYD 64-district batch; Daily Star/TBS 8 Dec 2026 ECNEC metro project; DYD notice Dec 2026 batch 9."
 },
 {
  "id": "study-english-learning-method",
  "topic": "study",
  "keywords": [
   "ইংরেজি শেখা",
   "English learning",
   "spoken English",
   "english shikha",
   "ইংরেজি বলা",
   "vocabulary"
  ],
  "text": "- English learning method (general guidance): daily 30-60 minutes beats rare long sessions. (1) Listening+reading: short videos/news with subtitles, read aloud 10 minutes. (2) Speaking: describe your day in English for 5 minutes, record on phone, repeat common sentences (self-introduction, asking price, directions, interview answers). (3) Vocabulary: learn 5-10 useful words/day in sentences, revise after 1 day and 1 week — not word lists alone. (4) Grammar: only core tenses, articles, prepositions, sentence structure first; fix one mistake type at a time. (5) Writing: 5-10 lines daily (diary, email, gig/proposal draft). - For jobs/freelancing, practise practical English: CV, email, client messages, interview answers. Mistakes are normal; fluency comes from daily use, not from a paid 'guaranteed fluent in 30 days' course.",
  "source": "General study guidance (no official source)."
 },
 {
  "id": "study-computer-basics-programming-start",
  "topic": "study",
  "keywords": [
   "কম্পিউটার শেখা",
   "টাইপিং",
   "MS Office",
   "Python শেখা",
   "HTML শেখা",
   "programming start",
   "computer basics",
   "internet safety",
   "typing practice"
  ],
  "text": "- Computer basics (general guidance): (1) Typing: practise 15 min/day (English + Bangla Bijoy/Avro), aim accuracy first, then speed — needed for office/govt jobs. (2) MS Office / Google tools: Word (document, CV), Excel/Sheets (table, SUM, sorting, chart), PowerPoint (slides), email with attachment, PDF create/merge, file/folder organisation, printing/scanning. (3) Internet safety: strong unique passwords, 2-step verification, never share OTP/password/bank PIN, check website spelling before login/payment, do not download unknown .exe/.apk or open buyer attachments, keep software updated, back up important files. - Programming start: HTML+CSS first (make web pages), then JavaScript for web, OR Python for general programming/automation. Learn by building small projects (calculator, personal website, to-do app), use free official docs/tutorials (MDN for web, python.org tutorial), practise daily, save code on GitHub as portfolio. One language deeply beats five languages shallowly.",
  "source": "General guidance; official free references: MDN Web Docs (developer.mozilla.org), Python tutorial (docs.python.org)."
 },
 {
  "id": "jobs-linkedin-internship-portfolio",
  "topic": "jobs",
  "keywords": [
   "LinkedIn প্রোফাইল",
   "ইন্টার্নশিপ",
   "internship Bangladesh",
   "portfolio",
   "linkedin profile banano",
   "industrial attachment"
  ],
  "text": "- LinkedIn profile basics (general guidance): real name, clear formal photo, headline = role + skill (e.g. 'Computer Science Diploma Student | Web Development'), About section 3-4 lines (study, skills, goal), Education, Skills, Projects with links (GitHub/portfolio), correct location. Post occasionally about what you built/learned, connect with teachers, seniors and people in your field, comment helpfully — never spam or copy others' work as yours. Recruiters check consistency with your CV. - Internship/industrial attachment: apply through institute, company career pages, LinkedIn and seniors' referrals; prepare CV + project samples, ask about duration, mentor and certificate before joining, never pay large 'internship fees' to unknown agents. Even unpaid/short attachment is valuable if you learn real work and get a certificate/reference. - Portfolio: one page/link with your best 3-5 projects, what each does, tools used, screenshot/live link and code link. Update it after every project; it supports CV, LinkedIn, Fiverr and Upwork.",
  "source": "General career guidance (no official source); LinkedIn profile structure per linkedin.com standard profile sections."
 },
 {
  "id": "bd-history-ancient-mahasthangarh",
  "topic": "Bangladesh ancient history: Mahasthangarh and Pundranagara",
  "keywords": [
   "মহাস্থানগড়",
   "পুণ্ড্রনগর",
   "প্রাচীন বাংলা",
   "Mahasthangarh",
   "Pundranagara",
   "ancient Bangladesh",
   "mahasthangarh",
   "pundranagar",
   "Bogura history",
   "বগুড়া"
  ],
  "text": "Mahasthangarh (মহাস্থানগড়) in Shibganj upazila of Bogura district is the earliest urban archaeological site discovered so far in Bangladesh. It contains the remains of Pundranagara (Paundravardhanapura), an ancient city in the Pundravardhana territory on the Karatoya river. A limestone slab with six lines of Prakrit in Brahmi script, discovered in 1931, dates the site to at least the 3rd century BCE; it was an important city under the Maurya Empire and its fortified area remained in use for many centuries. Mahasthan means a place of great sanctity and garh means fort.",
  "source": "https://en.wikipedia.org/wiki/Pundranagar"
 },
 {
  "id": "bd-history-medieval-pala-sena-sultanate-mughal",
  "topic": "Bangladesh medieval history: Pala, Sena, Sultanate and Mughal Bengal",
  "keywords": [
   "পাল সাম্রাজ্য",
   "সেন বংশ",
   "বাংলার সুলতানি আমল",
   "মুঘল বাংলা",
   "Pala Empire",
   "Sena dynasty",
   "Bengal Sultanate",
   "Mughal Bengal",
   "pala sen sultanate",
   "moddhojug bangla"
  ],
  "text": "Medieval Bengal is conventionally traced from the Buddhist Pala Empire, founded by Gopala around 750 CE, through the Hindu Sena dynasty that followed it in the 11th-12th centuries. In 1204 Ikhtiyaruddin Muhammad Bakhtiyar Khalji's invasion began Muslim rule in much of Bengal; after a period under Delhi Sultanate governors, an independent Bengal Sultanate emerged in the 14th century (Shamsuddin Ilyas Shah united Bengal in 1352) and lasted until the Mughal conquest in 1576. Under the Mughals Bengal became a wealthy province (subah); governor Islam Khan made Dhaka its capital in 1610. Exact regnal years for early dynasties vary between sources, so give them as approximate (c.).",
  "source": "https://en.wikipedia.org/wiki/Medieval_Bengal"
 },
 {
  "id": "bd-history-partition-1905-1947",
  "topic": "Bangladesh history: British period and the partitions of Bengal 1905 and 1947",
  "keywords": [
   "বঙ্গভঙ্গ",
   "১৯০৫",
   "১৯৪৭ দেশভাগ",
   "পূর্ব বাংলা",
   "Partition of Bengal",
   "1905 partition",
   "1947 partition",
   "East Bengal",
   "bongobhango",
   "deshbhag",
   "British Bengal"
  ],
  "text": "Bengal was partitioned twice under British rule. The first partition took effect on 16 October 1905, creating Eastern Bengal and Assam with Dhaka as capital; after widespread protest it was annulled in December 1911 (effective 1912) and Bengal was reunited. In 1947, as British rule ended, Bengal was divided again: Muslim-majority East Bengal became the eastern wing of Pakistan (later renamed East Pakistan in 1955-56) and West Bengal joined India. A July 1947 referendum in Sylhet voted to join East Bengal. East Bengal/East Pakistan is the territory that became independent Bangladesh in 1971.",
  "source": "https://en.banglapedia.org/index.php?title=Partition_of_Bengal,_1947&diff=4750&oldid=prev"
 },
 {
  "id": "bd-people-fazlul-huq-bhashani",
  "topic": "Notable people: Sher-e-Bangla A K Fazlul Huq and Maulana Bhashani",
  "keywords": [
   "শেরে বাংলা",
   "এ কে ফজলুল হক",
   "মাওলানা ভাসানী",
   "মজলুম জননেতা",
   "Sher-e-Bangla",
   "A K Fazlul Huq",
   "Maulana Bhashani",
   "Mazlum Jananeta",
   "shere bangla",
   "maolana bhashani"
  ],
  "text": "Abul Kasem Fazlul Huq (26 October 1873 - 27 April 1962), known as Sher-e-Bangla (Tiger of Bengal), was a lawyer and statesman: mayor of Calcutta (1935), first prime minister/chief minister of undivided Bengal (1937-1943), chief minister of East Bengal (1954) and governor of East Pakistan (1956-58); Sher-e-Bangla Nagar in Dhaka, where the National Parliament sits, is named for him. Maulana Abdul Hamid Khan Bhashani (born in Sirajganj, commonly dated 1880; died 17 November 1976 in Dhaka, buried at Santosh, Tangail) was a peasant leader known as Mazlum Jananeta (leader of the oppressed), a founder-president of the Awami Muslim League in 1949, later founder of the National Awami Party, and leader of the 1976 Farakka Long March for a fair share of Ganges water.",
  "source": "https://en.banglapedia.org/index.php?title=Huq,_AK_Fazlul"
 },
 {
  "id": "bd-people-shahidullah-shamsur-zainul-jahanara",
  "topic": "Notable people: Shahidullah, Shamsur Rahman, Zainul Abedin, Jahanara Imam",
  "keywords": [
   "মুহম্মদ শহীদুল্লাহ",
   "শামসুর রাহমান",
   "জয়নুল আবেদিন",
   "শিল্পাচার্য",
   "জাহানারা ইমাম",
   "শহীদ জননী",
   "Muhammad Shahidullah",
   "Shamsur Rahman",
   "Zainul Abedin",
   "Jahanara Imam",
   "shilpacharya",
   "shohid jononi",
   "Ekattorer Dinguli"
  ],
  "text": "Dr Muhammad Shahidullah (10 July 1885 - 13 July 1969) was a Bengali linguist and philologist who earned a doctorate from the Sorbonne in Paris in 1928 for research on the Charyapada, argued early for Bangla as a state language, and was made professor emeritus by the University of Dhaka in 1967. Shamsur Rahman (23 October 1929 - 17 August 2006), born in old Dhaka, was a leading Bangladeshi poet and journalist; his first poetry book appeared in 1960. Zainul Abedin (29 December 1914 - 28 May 1976), called Shilpacharya (master of art), became famous for his 1943 Bengal famine sketches and founded the Government Art Institute in Dhaka in 1948, later the Faculty of Fine Arts. Jahanara Imam (3 May 1929 - 26 June 1994), known as Shaheed Janani (mother of martyrs), wrote the 1971 war diary Ekattorer Dinguli (published 1986) and convened the 1992 People's Court movement demanding trials of 1971 collaborators.",
  "source": "https://en.wikipedia.org/wiki/Muhammad_Shahidullah"
 },
 {
  "id": "bd-geography-haor-char-seasons",
  "topic": "Bangladesh geography: haor, char and the six seasons",
  "keywords": [
   "হাওর",
   "চর",
   "ষড়ঋতু",
   "ছয় ঋতু",
   "haor",
   "char land",
   "six seasons Bangladesh",
   "shadartu",
   "chhoy ritu",
   "haor char",
   "monsoon climate"
  ],
  "text": "A haor (হাওর) is a bowl- or saucer-shaped shallow wetland depression, mainly in north-eastern Bangladesh (Sunamganj, Habiganj, Moulvibazar, Sylhet, Kishoreganj and Netrokona), which floods deeply in the monsoon and is important for fish, rice and migratory birds. A char (চর) is new land formed by sediment accretion in a river or estuary: island chars stay surrounded by water year-round, attached chars connect to the bank at normal flow; chars are used for settlement and farming but are highly vulnerable to erosion and flood. Bangladesh is traditionally the land of six seasons (shadartu): Grishmo (summer), Borsha (rainy/monsoon), Shorot (autumn), Hemonto (late autumn), Sheet (winter) and Boshonto (spring), two Bangla months each; climatically there are three main seasons - hot pre-monsoon (March-May), rainy monsoon (June-October, most of the year's rain) and cool dry winter (November-February).",
  "source": "https://en.banglapedia.org/index.php/Season"
 },
 {
  "id": "culture-baul-jamdani-nakshi-kantha",
  "topic": "Bangladesh culture: Baul songs, Jamdani GI and Nakshi Kantha",
  "keywords": [
   "বাউল গান",
   "লালন শাহ",
   "জামদানি",
   "জিআই পণ্য",
   "নকশি কাঁথা",
   "Baul songs",
   "Lalon Shah",
   "Jamdani GI",
   "Nakshi Kantha",
   "baul gaan",
   "jamdani sharee",
   "nokshi kantha"
  ],
  "text": "Baul songs are the mystic minstrel tradition of rural Bengal, associated above all with Lalon Shah of Kushtia, sung with instruments such as the ektara and dotara and drawing on Sufi and Vaishnava currents; UNESCO inscribed Baul songs on its Representative List of Intangible Cultural Heritage in 2008. Jamdani, the fine figured muslin woven around Dhaka and Narayanganj (Sonargaon/Rupganj on the Shitalakshya) with a discontinuous-weft technique, was inscribed by UNESCO in 2013 and in November 2016 became Bangladesh's first registered Geographical Indication (GI) product. Nakshi Kantha is the traditional embroidered quilt made by stitching layers of old saris/cloth with running stitch and folk motifs, celebrated in Jasimuddin's 1929 poem Nakshi Kanthar Math; it is a heritage craft, distinct from the UNESCO-listed items above.",
  "source": "https://en.wikipedia.org/wiki/List_of_Intangible_Cultural_Heritage_of_Bangladesh"
 },
 {
  "id": "economy-ports-shipbuilding",
  "topic": "Bangladesh economy: seaports and shipbuilding",
  "keywords": [
   "চট্টগ্রাম বন্দর",
   "মংলা বন্দর",
   "পায়রা বন্দর",
   "জাহাজ নির্মাণ",
   "Chattogram Port",
   "Mongla Port",
   "Payra Port",
   "shipbuilding Bangladesh",
   "bondor",
   "jahaj nirman",
   "seaport"
  ],
  "text": "Bangladesh has three operating seaports, each run by its own port authority: Chattogram Port on the Karnaphuli river, the country's principal maritime gateway handling the great majority of seaborne and container trade; Mongla Port on the Pashur river in Bagerhat in the south-west, the second seaport serving the Khulna region; and Payra Port on the Rabnabad channel in Patuakhali, established under the Payra Port Authority Act 2013 and operating since 2016, the first seaport built in independent Bangladesh. A deep-sea port is under development at Matarbari in Cox's Bazar. Alongside the ports, Bangladesh has a shipbuilding and ship-recycling sector centred on Chattogram/Sitakunda and inland yards (e.g. Narayanganj) building ferries, tankers, trawlers and coastal vessels; exact trade shares and sector figures change by year, so check the port authorities / Ministry of Shipping for current numbers.",
  "source": "https://en.wikipedia.org/wiki/List_of_ports_in_Bangladesh"
 },
 {
  "id": "sports-kabaddi-archery-women",
  "topic": "Bangladesh sports: kabaddi, archery and women's achievements",
  "keywords": [
   "কাবাডি",
   "হা-ডু-ডু",
   "জাতীয় খেলা",
   "আর্চারি",
   "রোমান সানা",
   "নারী ফুটবল",
   "নারী ক্রিকেট",
   "kabaddi national game",
   "ha-du-du",
   "Ruman Shana archery",
   "women football SAFF",
   "women cricket Asia Cup",
   "jatiyo khela",
   "জাতীয় খেলা কী",
   "national game of Bangladesh",
   "cricket national game",
   "ক্রিকেট খেলার নিয়ম",
   "ফুটবল খেলার নিয়ম",
   "cricket rules bangla",
   "football rules 90 minute",
   "BCB BFF official site"
  ],
  "text": "Ha-du-du, known internationally as kabaddi, is recognised as the national sport of Bangladesh and is played across the country, including at the Asian Games. In archery, Ruman Shana became the first Bangladeshi to win a World Archery Championships medal, taking men's individual recurve bronze in the Netherlands on 16 June 2019, and later competed at the Tokyo Olympics. Bangladesh's women have won major titles: the women's cricket team beat India by three wickets in Kuala Lumpur on 10 June 2018 to win the Women's T20 Asia Cup, and the women's football team won the SAFF Women's Championship in Kathmandu in 2022 (beating Nepal 3-1) and again in 2024 (beating Nepal 2-1), then qualified for the AFC Women's Asian Cup finals for the first time in July 2025. - Myth: cricket is NOT the national game — kabaddi (ha-du-du), given national-game status in 1972, is; cricket and football are the most popular. Bangladesh Kabaddi Federation formed 1973. - Cricket basics: 2 teams of 11, formats Test/ODI (50 overs)/T20 (20 overs), more runs wins subject to wickets/overs and match rules. Football basics: 2 teams of 11 including goalkeeper, normally 90 minutes (45+45) plus stoppage time, goal by putting ball in opponent goal without hand use (goalkeeper exception inside own penalty area), offside/foul rules apply. GUARD: national sport is KABADDI (ha-du-du, recognised 1972), cricket is most popular but NOT national sport. Current squad/ranking/schedule change — CHECK OFFICIAL BCB tigercricket.com.bd, BFF bff.com.bd, Ministry of Youth and Sports moysports.gov.bd. Balance entertainment with study, work, sleep and health.",
  "source": "https://en.wikipedia.org/wiki/Sport_in_Bangladesh | Bangladesh Kabaddi Federation about page; verified 2026-12-17 Cricket/football standard rules; kabaddi national sport 1972; BCB/BFF/moysports portals verified 2026-12-17."
 },
 {
  "id": "bd-history-liberation-sectors-commanders",
  "topic": "Liberation War 1971: the eleven sectors and sector commanders",
  "keywords": [
   "মুক্তিযুদ্ধের সেক্টর",
   "১১ সেক্টর",
   "সেক্টর কমান্ডার",
   "এম এ জি ওসমানী",
   "eleven sectors",
   "sector commanders 1971",
   "M A G Osmani",
   "muktijuddher sector",
   "sector commander",
   "নৌ কমান্ডো"
  ],
  "text": "During the 1971 Liberation War the Bangladesh Forces under Commander-in-Chief General M A G Osmani were organised, at the Sector Commanders Conference of 11-17 July 1971, into eleven geographical sectors, each with a sector commander and sub-sectors. Early commanders were: Sector 1 (Chattogram/Hill Tracts) Major Ziaur Rahman, then Captain Rafiqul Islam; Sector 2 (Dhaka-Cumilla-Faridpur) Major Khaled Mosharraf, then Major A T M Haider; Sector 3 Major K M Shafiullah, then Captain A N M Nuruzzaman; Sector 4 Major Chitta Ranjan Dutta; Sector 5 Major Mir Shawkat Ali; Sector 6 Wing Commander M Khademul Bashar; Sector 7 Major Nazmul Huq; Sector 8 Major Abu Osman Chowdhury; Sector 9 Major M A Jalil; Sector 10 was the naval commandos operating in the Bay of Bengal and coastal waterways, with no fixed land area; Sector 11 (Mymensingh-Tangail) Major Ziaur Rahman, then Major Abu Taher and Squadron Leader M Hamidullah Khan. Several sectors changed commander during the war, so always state which period is meant.",
  "source": "https://en.wikipedia.org/wiki/List_of_sectors_in_the_Bangladesh_Liberation_War"
 },
 {
  "id": "gov-social-allowances",
  "topic": "gov",
  "keywords": [
   "বয়স্ক ভাতা",
   "বিধবা ভাতা",
   "প্রতিবন্ধী ভাতা",
   "ভাতা আবেদন",
   "সমাজসেবা",
   "সুবর্ণ নাগরিক কার্ড",
   "boyosko bhata",
   "bidhoba bhata",
   "protibondhi bhata",
   "old age allowance",
   "মাতৃত্বকালীন ভাতা",
   "মা ও শিশু সহায়তা",
   "গর্ভবতী ভাতা",
   "maternity allowance",
   "mother and child benefit",
   "MCBP",
   "matritto bhata",
   "gorvoboti bhata",
   "widow allowance",
   "disability allowance",
   "bhata application",
   "dss.bhata.gov.bd"
  ],
  "text": "- Department of Social Services (DSS, সমাজসেবা অধিদপ্তর) runs old-age, widow/husband-abandoned and disability allowances. Official portal: dss.bhata.gov.bd (info: dss.gov.bd); application tracking on same portal with application/tracking ID. Applications are NOT open all year — DSS announces a window (2026-27 window was 1-31 Aug 2026); CHECK OFFICIAL for next round, never pay anyone to apply. - 2026-27 rates reported from DSS: old-age Tk 700/month, widow Tk 700/month, disability Tk 1,000/month — rates change by budget, CHECK OFFICIAL. - Old-age: men 65+, women 62+, permanent resident, birth registration/NID, average annual income not over Tk 45,000; oldest/landless/destitute get priority. Widow/husband-abandoned: women 18+, NID, income limit same; remarriage or regular other govt allowance/pension can disqualify. Disability: Suborno Nagorik (disability ID) card is compulsory — get recorded in disability identification survey via upazila/city social services office first. - Apply for permanent address area; need active mobile registered with own NID or bank account in own name (mobile still needed). If online is hard, go to upazila/city social services office. - Payment is G2P (Government to Person) directly to beneficiary's own mobile banking/bank account, usually quarterly; application/tracking/payment check and grievance on dss.bhata.gov.bd. No government fee to apply or be listed — never pay a middleman. - Mother and Child Benefit Programme (মা ও শিশু সহায়তা কর্মসূচি, formerly maternity + lactating mother allowances merged) is run by Department of Women Affairs (মহিলা বিষয়ক অধিদপ্তর, MoWCA mowca.gov.bd), NOT DSS: poor pregnant women age 20-35, first or second child only, NID compulsory, ANC card, own bank/mobile account; reported Tk 850/month for 36 months, G2P quarterly — CHECK OFFICIAL rate/window. Apply via union/pourashava digital centre or upazila women affairs office per notice. - Helplines: national 333; women/children violence 109. Fee/rate answers end: official site-এ যাচাই করে নিন: dss.gov.bd / mowca.gov.bd.",
  "source": "dss.gov.bd programme pages + dss.bhata.gov.bd portal as reported Dec 2026 (BSS 3 Jul 2026 application window); rates/ages cross-checked Dec 2026; MCBP Tk850/36mo age20-35 1st/2nd child from MoWCA 2024 directive via socialprotection.gov.bd + budget reports; G2P quarterly dss.bhata.gov.bd."
 },
 {
  "id": "money-universal-pension",
  "topic": "money",
  "keywords": [
   "সর্বজনীন পেনশন",
   "upension",
   "প্রবাস স্কিম",
   "প্রগতি স্কিম",
   "সুরক্ষা স্কিম",
   "সমতা স্কিম",
   "universal pension",
   "16131",
   "পেনশন স্কিম",
   "pension scheme bangladesh",
   "sorbojonin pension",
   "pension koto taka",
   "পেনশন চাঁদা",
   "কিস্তি মিস",
   "missed pension instalment",
   "পেনশন নমিনি",
   "pension nominee",
   "সরকারি পেনশন",
   "government pension",
   "PPO",
   "ePPO",
   "পেনশন EFT",
   "pension eft",
   "জাতীয় পেনশন কর্তৃপক্ষ",
   "national pension authority",
   "probash scheme",
   "progoti scheme",
   "surokkha scheme",
   "somota scheme",
   "সমতা ৫০০"
  ],
  "text": "- Universal Pension Scheme (সর্বজনীন পেনশন) under Universal Pension Management Act 2023, run by National Pension Authority (জাতীয় পেনশন কর্তৃপক্ষ, Finance Division); register/pay only at upension.gov.bd, helpline 16131 / +8809610900800 (9am-5pm reported). NOT for govt/semi-govt/autonomous employees unless gazette brings them in — they have separate govt pension. - Eligibility: Bangladeshi citizen with NID age 18-50; over 50 under special consideration, pension after minimum 10 years uninterrupted contribution. Minimum 10 years contribution for pension; lifelong monthly pension from age 60 (or after 10yr term if joined over 50). Amount depends on contribution years/amount + investment profit, probable chart only, not guaranteed; pension income-tax free, contribution counts as investment for tax rebate. - Four schemes (monthly options reported Dec 2026, rates change — CHECK OFFICIAL upension.gov.bd chart): Probash প্রবাস (Bangladeshis abroad, foreign currency, pension in BDT, can switch/pay BDT after return): Tk 1,000/2,000/5,000/7,500/10,000. Progoti প্রগতি (private employees/owners; if employer joins, 50% employee + 50% employer, solo also possible): Tk 500 (outsourcing only reported)/1,000/2,000/3,000/5,000/10,000/15,000. Surokkha সুরক্ষা (self-employed/informal: farmer, rickshaw puller, worker, fisher, weaver, shopkeeper, homemaker, freelancer): Tk 1,000/2,000/3,000/5,000. Somota সমতা (low income, annual income up to Tk 60,000): Tk 1,000 total = contributor 500 + government 500. - Pay monthly/quarterly/yearly, advance allowed; SMS on deposit. Missed instalment: next month without penalty, then late fee 1% per day (credited to own account); 3 consecutive missed = account suspended until arrears+late fee paid; insolvent/incapacitated subscriber account not suspended up to 12 months. Loan up to 50% of deposit repayable with fee (2026 amendment reported 30% lump-sum withdrawal at pension age — CHECK OFFICIAL current rule). - Nominee compulsory at registration (NID, DOB, mobile, relation, share %); if nominee dies, nominate new. Death before 10 years contribution: nominee gets deposit + profit. Death while on pension before age 75: nominee gets monthly pension until pensioner would have been 75. - Register: upension.gov.bd choose scheme, NID+DOB+mobile+email, nominee info, pay first contribution online banking/card/MFS; check account/history in portal. Never register/pay via Facebook/agent, never share PIN/OTP. - Government employees pension (সরকারি পেনশন) is separate: retirement benefits under service rules via own office/accounts office, ePPO (electronic Pension Payment Order) + NID-based centralized database, monthly pension by EFT (iBAS++) directly to pensioner's chosen bank account with SMS, life verification by app/office; help pension.gov.bd / finance.gov.bd / own accounts office. Fee/rate answers end: official site-এ যাচাই করে নিন: upension.gov.bd.",
  "source": "upension.gov.bd PensionBrief/Benefits + Universal Pension Management Act 2023 s.14 + Scheme Rules 2023 (schemes, age 18-50/>50 10yr, pension 60, nominee till 75, death<10yr refund, late fee 1%/day, 3-miss suspension, loan 50%) checked Dec 2026; Dec 2026 contribution tiers incl Probash 1000/Progoti up to 15000 reported vs NPA chart 10 Dec 2026 — CHECK OFFICIAL; govt pension ePPO/EFT iBAS++ pension.gov.bd/finance.gov.bd."
 },
 {
  "id": "gov-hajj-registration",
  "topic": "gov",
  "keywords": [
   "হজ নিবন্ধন",
   "হজে যাব",
   "প্রাক-নিবন্ধন",
   "hajj registration",
   "hajj pre-registration",
   "how to register for hajj",
   "16136",
   "হজ প্যাকেজ"
  ],
  "text": "- Hajj from Bangladesh is managed by Ministry of Religious Affairs through official portal hajj.gov.bd (e-Hajj system), government and private (licensed agency) channels. Helpline 16136 in office hours (from abroad +8809602666707, except govt holidays). - Steps each year: pre-registration first (reported fee Tk 30,000, gives tracking/serial number; 18+ needs NID/passport), then ministry announces package/dates, primary registration with larger deposit, then final registration paying rest of package by deadline — unpaid primary registration is cancelled. Amounts, dates, age/health rules change every year by Saudi roadmap: CHECK OFFICIAL hajj.gov.bd notice for that year, never rely on last year's package price. - Government channel: register yourself on e-Hajj or via Union Digital Centre, Islamic Foundation offices, DC office, Dhaka Hajj Office (Ashkona). Private channel: only ministry-licensed Hajj agency — verify agency licence and pilgrim status on hajj.gov.bd before paying; pay through bank/official channel with receipt, never cash to an unknown person/Facebook page.",
  "source": "hajj.gov.bd official portal (pre-registration Tk 30,000, NID/passport, centres, helpline 16136) + Prothom Alo ministry notice report, checked Dec 2026; yearly amounts marked CHECK."
 },
 {
  "id": "agriculture-krishi-call-centre",
  "topic": "agriculture",
  "keywords": [
   "কৃষি কল সেন্টার",
   "16123",
   "ফসলের রোগ",
   "কৃষি পরামর্শ",
   "krishi call centre",
   "agriculture call centre",
   "farming advice helpline",
   "সার বীজ পরামর্শ",
   "কৃষক কার্ড",
   "krishok card",
   "farmer card Bangladesh",
   "krishi card kivabe pabo",
   "কৃষক কার্ড ২৫০০",
   "farmerscard.gov.bd"
  ],
  "text": "- Krishi Call Centre 16123: farmers anywhere in Bangladesh can call from any mobile for expert advice on crop production, pest/disease control, fertilizer and seed management, weather and modern farming methods. Run under Ministry of Agriculture (Agriculture Information Service / DAE officers). - Charge reported 25 paisa/minute plus VAT/supplementary duty — not fully free; hours reported vary by period (office hours, except Friday/govt holidays in older guidance; newer summary 8am-8pm except Fri-Sat/holidays) — CHECK current hours if call does not connect, and use upazila agriculture office for field-level/complex problems (bring affected leaf/plant sample/photo). - Online: ais.gov.bd (Agriculture Information Service: production technology, e-books, videos, agro-weather) and dae.gov.bd (Department of Agricultural Extension). Do not buy pesticide/fertilizer only on a seller's word — confirm dose and waiting period with agriculture officer/call centre, follow label safety. - Farmer Card (কৃষক কার্ড, new 2026 programme, farmerscard.gov.bd): NO online application form — union Sub-Assistant Agriculture Officer (SAAO) collects farmer data in field, upazila agriculture office checks, committee approves; card free, never pay broker/Facebook page. Eligible landless/marginal/small farmers get Tk 2,500/year input assistance through bank account (iBAS) for seed/fertilizer/pesticide/feed; other farmers get card/services without that cash. Rollout is phase/upazila-wise (pre-pilot Tangail Sadar 14 Apr 2026, pilot Oct 2026, second phase Dec 2026 Khulna/Dhaka/Rangpur divisions; FY2026-27 target ~43 lakh farmers) — your area may not be covered yet, CHECK SAAO/upazila agriculture office/farmerscard.gov.bd. This replaces older generic 'krishi card' descriptions.",
  "source": "BSS 1 Jul 2026 (16123 call centre, AIS/DAE, crop/pest/fertilizer/weather advice) + AIS website rate 25p/min via Dhaka Tribune; hours conflict flagged. | Ministry of Agriculture farmerscard.gov.bd via Daily Star/BSS 26 Nov 2026 second phase, Tk2,500, SAAO listing, phase rollout."
 },
 {
  "id": "money-sanchayapatra",
  "topic": "money",
  "keywords": [
   "সঞ্চয়পত্র",
   "পরিবার সঞ্চয়পত্র",
   "পেনশনার সঞ্চয়পত্র",
   "sanchayapatra",
   "savings certificate bangladesh",
   "sanchayapatra interest rate",
   "মুনাফার হার",
   "পরিবার সঞ্চয়পত্র কারা কিনতে পারবে",
   "family sanchayapatra kara kinte parbe",
   "sanchayapatra e-TIN",
   "সঞ্চয়পত্র কিনতে কি লাগে",
   "sanchayapatra kinte ki lage"
  ],
  "text": "- Sanchayapatra = government savings certificates under National Savings Directorate (জাতীয় সঞ্চয় অধিদপ্তর), bought/cashed at district savings offices, Bangladesh Bank designated branches, commercial banks and post offices. Four main types: 5-year Bangladesh Sanchayapatra, Family (পরিবার, 5-year, monthly profit), 3-monthly profit-based (3-year), Pensioner (পেনশনার, for retired govt employees). - Investment limits reported: combined single name max Tk 50 lakh for the first three types (joint Tk 1 crore); Family single name max Tk 45 lakh, no joint; Pensioner max Tk 50 lakh from gratuity/provident fund. Eligibility differs by type (e.g. Family mainly women/others by rules) — CHECK OFFICIAL current policy at bank/savings office before buying. - Profit rates are reset every 6 months and differ by type, amount slab and how long held (early encashment = lower rate); source tax deducted (reported 5% up to Tk 5 lakh total investment, 10% above; pensioner rules differ). Jul-Dec 2026 maturity rates reported around 11.8-12.0% — CHECK OFFICIAL current rate, never calculate from an old Facebook post. Keep certificate/NID/bank details safe; profit goes to bank account. - Buying (updated): at scheduled bank branches, National Savings Directorate offices/bureaus and post offices — Bangladesh Bank offices reportedly STOPPED selling Sanchayapatra in Nov 2025, do not go there first. Documents: NID, photo, nominee NID+photo, own-name bank account (profit/principal paid there); e-TIN + proof of tax return submission required only above Tk 10 lakh total investment (not for every purchase) — CHECK OFFICIAL current threshold at selling office. Family Sanchayapatra eligibility exact: Bangladeshi women 18+, persons with physical disability, and citizens 65+ (man under 65 without disability cannot buy); single name only, max Tk 45 lakh. Tax: source tax on profit reported 10% advance tax from FY2026-27 (adjustable in return) — older 5%/10% slab claims conflict, CHECK OFFICIAL NBR/selling office before calculating. Rates reset half-yearly; Jul-Dec 2026 rates were kept around 11.8-12.0% at maturity by type/slab — CHECK OFFICIAL nationalsavings.gov.bd current rate, never old post.",
  "source": "National Savings Directorate data via Ajker Patrika + rates summary Jul-Dec 2026 (types, limits, slabs, tax); rates marked CHECK OFFICIAL. | NSD nationalsavings.gov.bd scheme pages Apr 2026; e-TIN/PSR >Tk10 lakh Income Tax Act s.264 guides Nov 2026; BB stopped selling Nov 2025 reported; tax 10% advance FY26-27 CHECK."
 },
 {
  "id": "jobs-overseas-bmet-boesl",
  "topic": "jobs",
  "keywords": [
   "বিদেশে চাকরি",
   "ম্যানপাওয়ার",
   "BMET",
   "BOESL",
   "প্রবাসী হেল্পলাইন",
   "16135",
   "bideshe chakri",
   "RL নম্বর",
   "সৌদি আরব চাকরি ভিসা",
   "মালয়েশিয়া চাকরি",
   "কাতার দুবাই চাকরি",
   "saudi job visa bangladesh",
   "malaysia job visa",
   "probashi bondhu 16135",
   "BMET smart card free"
  ],
  "text": "- Overseas job safety: genuine route is BMET-licensed recruiting agency (check agency name + RL recruiting licence number against BMET list at bmet.gov.bd) or state-owned BOESL (boesl.gov.bd, government-to-government programmes like EPS Korea). Recruitment is regulated by Overseas Employment and Migrants Act 2013. - Before flying a worker needs BMET registration (OEP platform employee.oep.gov.bd), pre-departure orientation (PDO) and BMET emigration clearance/smart card; written contract in a language understood (job, salary, hours, employer) and visa verifiable on destination country's official channel. - Red flags: no RL number, cash payment without receipt, tourist visa for work, salary/job changed after payment, passport kept by dalal, 'guaranteed visa' Facebook/WhatsApp offer. Keep every receipt/contract/message. - Help: Probash Bandhu call centre 16135 toll-free inside Bangladesh (+8809610102030 from abroad — CHECK probashi.gov.bd), District Employment and Manpower Office, or written complaint to BMET; fraud is also a police matter. Fees/costs change by country — CHECK OFFICIAL BMET/BOESL notice, never pay extra to a sub-agent. - Destinations Saudi Arabia/Malaysia/Qatar/UAE work visas differ by country and job type (work permit, domestic/service, professional); medical, police clearance and eligibility rules differ — CHECK destination official channel + BMET/BOESL notice, never a dalal promise. - BMET smart card (emigration clearance card) itself is reported FREE since Dec 2024 ministry letter; welfare fee + insurance are separate payments with receipt (amounts change, reported welfare Tk5,500 from 1 Oct 2026 + insurance Tk1,000 — CHECK OFFICIAL bmet.gov.bd/wewb.gov.bd before paying anyone). Registration/PDO/clearance run on BMET Overseas Employment Platform employee.oep.gov.bd. - Probash Bandhu call centre 16135 toll-free in Bangladesh, +8809610102030 from abroad (CHECK probashi.gov.bd). Keep passport copy, contract, receipts; embassy/mission help abroad. Remittance only legal bank/MFS channel for incentive and safety; hundi illegal.",
  "source": "Overseas Employment and Migrants Act 2013 + BMET/BOESL routes and 16135 as reported Dec 2026 (bdnews24 BOESL notice, BMET OEP guidance). BMET OEP/smart-card-free/16135 verified ministry/BMET summaries Dec 2026; fees CHECK OFFICIAL."
 },
 {
  "id": "health-hypertension-diabetes-habits",
  "topic": "health",
  "keywords": [
   "উচ্চ রক্তচাপ",
   "ডায়াবেটিস প্রতিরোধ",
   "প্রেসার বেশি",
   "blood pressure",
   "diabetes",
   "লবণ কম খাওয়া"
  ],
  "text": "- High blood pressure and diabetes often have no symptoms early — only measurement finds them. Adults should check blood pressure and blood sugar periodically, more often if family history, overweight, age 40+, or doctor advises; one high reading is not a diagnosis, doctor confirms with repeat tests. - Habits that lower risk (WHO): less salt (under 5g/day, about 1 teaspoon total — watch processed food, pickle, restaurant food), more vegetables/fruit/whole grains, less sugar-sweetened drinks and tobacco (quit smoking/smokeless tobacco), limit alcohol, at least 150 minutes moderate activity/week for adults (e.g. brisk walking 30 min x 5 days), healthy weight, enough sleep. - If prescribed medicine, take regularly — do not stop because pressure/sugar 'feels normal', and do not change dose on pharmacy/Facebook advice. - Emergency warning: chest pain, breathlessness, weakness/numbness on one side, speech difficulty, very high reading with headache/vision change — call 999 / go to hospital immediately. General info only, not a prescription; health advice helpline 16263.",
  "source": "WHO hypertension/diabetes prevention guidance (salt <5g, activity, tobacco) summarised Dec 2026; emergency signs standard."
 },
 {
  "id": "district-dhaka",
  "topic": "district",
  "keywords": [
   "ঢাকা জেলা",
   "Dhaka district",
   "dhaka jela",
   "ঢাকার উপজেলা",
   "ঢাকা জেলার উপজেলা",
   "ঢাকা জেলা উপজেলা কয়টি",
   "dhaka upazila",
   "লালবাগ কেল্লা",
   "আহসান মঞ্জিল",
   "জাতীয় স্মৃতিসৌধ সাভার",
   "সদরঘাট",
   "Bangladesh Medical University",
   "বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয়",
   "BSMMU"
  ],
  "text": "- Dhaka district, Dhaka Division, capital district on Buriganga river. 5 upazilas: Savar, Dhamrai, Keraniganj, Nawabganj, Dohar; plus Dhaka North and Dhaka South City Corporations (city thanas are NOT upazilas; whole district is not city corporation). Portal dhaka.gov.bd. - Famous: Jatiya Sangsad Bhaban, Lalbagh Fort, Ahsan Manzil, Shaheed Minar, Curzon Hall, Suhrawardy Udyan, National Martyrs Memorial at Savar. - Institutions: University of Dhaka, BUET, Dhaka Medical College, Bangladesh Medical University (renamed from BSMMU, ordinance Apr 2025), Jahangirnagar University at Savar. - Rivers Buriganga, Turag, Balu, Dhaleshwari, Kaliganga. Transport: Hazrat Shahjalal Intl Airport, Kamalapur + Airport railway stations, Sadarghat launch terminal (mainly southern routes, not every district), MRT Line-6 Uttara North-Motijheel (does not yet serve airport/Kamalapur). Emergency 999, info 333.",
  "source": "dhaka.gov.bd; Banglapedia Dhaka; BSMMU->Bangladesh Medical University ordinance 12/2025 TBS Apr 2025; verified 2026-12-17, other-AI entry not as-is."
 },
 {
  "id": "district-gazipur",
  "topic": "district",
  "keywords": [
   "গাজীপুর জেলা",
   "Gazipur district",
   "gazipur jela",
   "জয়দেবপুর",
   "Joydebpur",
   "ভাওয়াল জাতীয় উদ্যান",
   "Bhawal National Park",
   "গাজীপুর সাফারি পার্ক",
   "Gazipur Safari Park",
   "DUET গাজীপুর",
   "Gazipur Agricultural University"
  ],
  "text": "- Gazipur district, Dhaka Division, industrial + Bhawal sal forest district. 5 upazilas: Gazipur Sadar, Kaliakair, Kaliganj, Kapasia, Sreepur; Gazipur City Corporation (Tongi-Joydebpur). HQ/sadar town Joydebpur, but upazila name is Gazipur Sadar (not Joydebpur Upazila). Portal gazipur.gov.bd. - Famous: Bhawal National Park, Gazipur Safari Park at Sreepur (formerly Bangabandhu Sheikh Mujib Safari Park), Bhawal Rajbari Joydebpur, Tongi Bishwa Ijtema ground on Turag. - Institutions: DUET, Gazipur Agricultural University at Salna (renamed from BSMRAU 12 Feb 2025), National University + Bangladesh Open University at Board Bazar, IUT, BRRI/BARI. - Rivers Turag, Shitalakshya, Bangshi, Balu, Old Brahmaputra. Transport Dhaka-Mymensingh + Dhaka-Tangail highways, Joydebpur/Tongi rail junctions.",
  "source": "gazipur.gov.bd; Banglapedia Gazipur; GAU gau.edu.bd rename 2025; Safari Park current name 2024-25 reports; verified 2026-12-17."
 },
 {
  "id": "district-narayanganj",
  "topic": "district",
  "keywords": [
   "নারায়ণগঞ্জ জেলা",
   "Narayanganj district",
   "narayanganj jela",
   "সোনারগাঁও",
   "Sonargaon",
   "পানাম নগর",
   "Panam City",
   "শীতলক্ষ্যা",
   "প্রাচ্যের ডান্ডি",
   "জামদানি রূপগঞ্জ"
  ],
  "text": "- Narayanganj district, Dhaka Division, Shitalakshya river port + textile/jute industry, called Dundee of the East. 5 upazilas: Narayanganj Sadar, Bandar, Rupganj, Sonargaon, Araihazar; Narayanganj City Corporation. Portal narayanganj.gov.bd. - Sonargaon is an upazila of Narayanganj (NOT Dhaka, NOT separate district): Panam Nagar, Folk Art and Crafts Museum, Goaldi Mosque; Hajiganj + Sonakanda forts, Rupganj Jamdani villages/Murapara Rajbari. - Institutions: Govt Tolaram College, Adamjee EPZ Siddhirganj, BKMEA HQ, Khan Shaheb Osman Ali Stadium Fatullah. Rivers Shitalakshya, Meghna, Dhaleshwari, Buriganga. Transport Dhaka-Narayanganj road/commuter rail, Dhaka-Chattogram highway, river port.",
  "source": "narayanganj.gov.bd; Banglapedia Narayanganj/Sonargaon; verified 2026-12-17."
 },
 {
  "id": "district-narsingdi",
  "topic": "district",
  "keywords": [
   "নরসিংদী জেলা",
   "Narsingdi district",
   "narsingdi jela",
   "উয়ারী বটেশ্বর",
   "Wari Bateshwar",
   "বাবুরহাট",
   "Baburhat",
   "লটকন নরসিংদী",
   "মাধবদী তাঁত"
  ],
  "text": "- Narsingdi district, Dhaka Division, textile/weaving + banana/lotkon agriculture. 6 upazilas: Narsingdi Sadar, Belabo, Monohardi, Palash, Raipura, Shibpur. NO city corporation (municipalities only). Portal narsingdi.gov.bd. - Famous: Wari-Bateshwar archaeological site (Belabo/Shibpur, NOT Kishoreganj), Baburhat cloth market Shekherchar, Madhabdi textile belt. - Institutions/industry: Narsingdi Govt College, Ghorashal power + Ghorashal-Palash urea factory. Rivers Meghna, Old Brahmaputra, Shitalakshya. Transport Dhaka-Sylhet highway + railway (Narsingdi/Ghorashal stations).",
  "source": "narsingdi.gov.bd; Banglapedia Narsingdi; verified 2026-12-17."
 },
 {
  "id": "district-manikganj",
  "topic": "district",
  "keywords": [
   "মানিকগঞ্জ জেলা",
   "Manikganj district",
   "manikganj jela",
   "বালিয়াটি জমিদার বাড়ি",
   "Baliati",
   "পাটুরিয়া ঘাট",
   "Paturia",
   "তেওতা জমিদার বাড়ি",
   "আরিচা ঘাট"
  ],
  "text": "- Manikganj district, Dhaka Division, Padma-Jamuna-Dhaleshwari rivers, agriculture/jute/date gur. 7 upazilas: Manikganj Sadar, Singair, Shivalaya, Saturia, Harirampur, Ghior, Daulatpur. Portal manikganj.gov.bd. - Famous: Baliati Zamindar Palace in Saturia (NOT sadar), Teota Zamindar Bari Shivalaya, Paturia + Aricha ferry ghats in Shivalaya. - Institutions: Govt Devendra College, Manikganj Medical College (renamed from Colonel Maleque Medical College 30 Oct 2024). Transport Dhaka-Aricha highway, Paturia-Daulatdia ferry; no railway in district.",
  "source": "manikganj.gov.bd; Banglapedia Manikganj/Saturia; medical rename Daily Star Oct 2024; verified 2026-12-17."
 },
 {
  "id": "district-munshiganj",
  "topic": "district",
  "keywords": [
   "মুন্সীগঞ্জ জেলা",
   "Munshiganj district",
   "munshiganj jela",
   "বিক্রমপুর",
   "Bikrampur",
   "ইদ্রাকপুর কেল্লা",
   "বাবা আদম মসজিদ",
   "মাওয়া পদ্মা সেতু",
   "আড়িয়াল বিল"
  ],
  "text": "- Munshiganj district, Dhaka Division, historic Bikrampur region (Bikrampur is historic name, NOT separate district/upazila), Padma-Meghna-Dhaleshwari, potato agriculture. 6 upazilas: Munshiganj Sadar, Sreenagar, Sirajdikhan, Lohajang, Tongibari, Gazaria. Portal munshiganj.gov.bd. - Famous: Idrakpur Fort, Baba Adam Mosque Rampal, Nateshwar Buddhist vihara, Sonarang twin temples, Arial Beel. - Padma Bridge north end Mawa, Lohajang, Munshiganj (south end Janjira, Shariatpur). Institutions Govt Haraganga College. Transport Dhaka-Mawa expressway + Padma rail link, river routes.",
  "source": "munshiganj.gov.bd; Banglapedia Munshiganj/Idrakpur/Padma Bridge; verified 2026-12-17."
 },
 {
  "id": "district-faridpur",
  "topic": "district",
  "keywords": [
   "ফরিদপুর জেলা",
   "Faridpur district",
   "faridpur jela",
   "জসীমউদ্দীন বাড়ি",
   "মথুরাপুর দেউল",
   "ভাঙ্গা ফরিদপুর",
   "ভাঙ্গা কোন জেলায়",
   "ভাঙ্গা উপজেলা",
   "Bhanga junction",
   "রাজেন্দ্র কলেজ",
   "Faridpur Medical College"
  ],
  "text": "- Faridpur district, Dhaka Division, Padma-Kumar rivers. 9 upazilas: Faridpur Sadar, Alfadanga, Bhanga, Boalmari, Charbhadrasan, Madhukhali, Nagarkanda, Sadarpur, Saltha. Bhanga IS in Faridpur, major expressway/rail junction. Portal faridpur.gov.bd. - Famous: Palli Kabi Jasimuddin house Ambikapur, Mathurapur Deul Madhukhali, River Research Institute. - Institutions: Govt Rajendra College, Faridpur Medical College (renamed back from Bangabandhu Sheikh Mujib Medical College 30 Oct 2024). Transport Dhaka-Mawa-Bhanga expressway, Padma Bridge rail link via Bhanga Junction.",
  "source": "faridpur.gov.bd; Banglapedia Faridpur; medical rename Oct 2024; verified 2026-12-17."
 },
 {
  "id": "district-rajbari",
  "topic": "district",
  "keywords": [
   "রাজবাড়ী জেলা",
   "Rajbari district",
   "rajbari jela",
   "দৌলতদিয়া ঘাট",
   "Daulatdia",
   "গোয়ালন্দ ঘাট",
   "Goalanda"
  ],
  "text": "- Rajbari district, Dhaka Division, Padma-Gorai rivers, rail + ferry district. 5 upazilas: Rajbari Sadar, Goalanda, Pangsha, Baliakandi, Kalukhali. Portal rajbari.gov.bd. - Daulatdia Ferry Ghat is in Goalanda, Rajbari (NOT Faridpur); historic Goalanda Ghat. Mir Mosharraf Hossain tomb Padamdi Baliakandi. - Institutions Rajbari Govt College. Transport Daulatdia-Paturia ferry to Manikganj, railway Goalanda-Rajbari-Pangsha + Pachuria-Bhanga Padma rail link to Dhaka.",
  "source": "rajbari.gov.bd; Banglapedia Rajbari/Goalanda; verified 2026-12-17."
 },
 {
  "id": "district-gopalganj",
  "topic": "district",
  "keywords": [
   "গোপালগঞ্জ জেলা",
   "Gopalganj district",
   "gopalganj jela",
   "টুঙ্গিপাড়া",
   "Tungipara",
   "ওড়াকান্দি",
   "Gopalganj Science and Technology University",
   "গোপালগঞ্জ মেডিকেল কলেজ"
  ],
  "text": "- Gopalganj district, Dhaka Division, Madhumati river, beel/wetland agriculture. 5 upazilas: Gopalganj Sadar, Kashiani, Kotalipara, Muksudpur, Tungipara (Tungipara is upazila, NOT district). Portal gopalganj.gov.bd. - Famous: Bangabandhu Mausoleum + birthplace Tungipara, Orakandi Thakurbari Kashiani. - Institutions current names: Gopalganj Science and Technology University (renamed Feb 2025), Gopalganj Medical College (renamed Nov 2024), Gopalganj Government College (formerly Govt Bangabandhu College, 2025 lists). Transport Padma Bridge-Bhanga road, rail via Kashiani/Gopalganj.",
  "source": "gopalganj.gov.bd; Banglapedia Tungipara; university/medical renames 2024-25; verified 2026-12-17."
 },
 {
  "id": "district-madaripur",
  "topic": "district",
  "keywords": [
   "মাদারীপুর জেলা",
   "Madaripur district",
   "madaripur jela",
   "শকুনী লেক",
   "Shakuni Lake",
   "শিবচর মাদারীপুর",
   "মাদারীপুর কোন বিভাগে",
   "মাদারীপুর উপজেলা কয়টি",
   "দাসার উপজেলা"
  ],
  "text": "- Madaripur district, DHAKA Division (NOT Barishal), Arial Khan-Padma rivers. 5 upazilas: Madaripur Sadar, Shibchar, Kalkini, Rajoir, Dasar (Dasar new upazila 26 Jul 2021; old lists showing 4 are outdated). Portal madaripur.gov.bd. - Famous: Shakuni Lake, Charmuguria port, Shah Madar Dargah, Haji Shariatullah tomb Shibchar, date gur. - Institutions Madaripur Government College (formerly Govt Nazimuddin College). Transport Dhaka-Bhanga expressway via Shibchar, Shibchar rail station, river routes.",
  "source": "madaripur.gov.bd; Banglapedia Madaripur; Dasar upazila 2021 UNB; verified 2026-12-17."
 },
 {
  "id": "district-shariatpur",
  "topic": "district",
  "keywords": [
   "শরীয়তপুর জেলা",
   "Shariatpur district",
   "shariatpur jela",
   "জাজিরা পদ্মা সেতু",
   "পদ্মা সেতুর দক্ষিণ প্রান্ত",
   "শরীয়তপুর কোন বিভাগে",
   "Jajira",
   "সুরেশ্বর দরবার",
   "বিবিখানা পিঠা"
  ],
  "text": "- Shariatpur district, DHAKA Division (NOT Barishal), Padma-Meghna rivers. 6 upazilas: Shariatpur Sadar, Jajira, Naria, Bhedarganj, Damudya, Gosairhat. Portal shariatpur.gov.bd. - Padma Bridge south end at Jajira, Shariatpur. Famous Sureshwar Darbar Sharif Naria, Rudrakar Math, Padma hilsa, bibikhana pitha. - Institutions Shariatpur Govt College; Shariatpur Agricultural University renamed Feb 2025 (operational status CHECK official). Transport Padma Bridge road, Sadarghat launches; no district rail station verified.",
  "source": "shariatpur.gov.bd; Banglapedia Shariatpur; university rename Feb 2025; verified 2026-12-17."
 },
 {
  "id": "district-kishoreganj",
  "topic": "district",
  "keywords": [
   "কিশোরগঞ্জ জেলা",
   "Kishoreganj district",
   "kishoreganj jela",
   "শোলাকিয়া ঈদগাহ",
   "Sholakia",
   "পাগলা মসজিদ",
   "নিকলী হাওর",
   "মিঠামইন অষ্টগ্রাম",
   "ভৈরব কিশোরগঞ্জ"
  ],
  "text": "- Kishoreganj district, Dhaka Division, haor + Old Brahmaputra/Narasunda/Meghna rivers. 13 upazilas: Kishoreganj Sadar, Hossainpur, Pakundia, Katiadi, Bajitpur, Kuliarchar, Bhairab, Karimganj, Tarail, Nikli, Itna, Mithamain, Austagram. Portal kishoreganj.gov.bd. - Famous: Sholakia Eidgah in Kishoreganj town (largest Eid congregation, NOT Mymensingh/haor), Pagla Mosque, Nikli Haor, Itna-Mithamain-Austagram haor road, Bhairab port/rail junction. - Institutions: Kishoreganj University (renamed Feb 2025), Gurudayal Govt College, Shahid Syed Nazrul Islam Medical College. Transport rail Dhaka-Kishoreganj/Bhairab, haor road + seasonal boats.",
  "source": "kishoreganj.gov.bd; Banglapedia Kishoreganj; university rename 2025; verified 2026-12-17."
 },
 {
  "id": "district-chattogram",
  "keywords": [
   "চট্টগ্রাম জেলা",
   "চট্টগ্রাম",
   "Chattogram district",
   "Chittagong",
   "chattogram jela",
   "পতেঙ্গা",
   "কর্ণফুলী টানেল",
   "চন্দ্রনাথ",
   "মহামায়া লেক",
   "CUET",
   "চট্টগ্রাম বন্দর"
  ],
  "source": "chittagong.gov.bd district portal + bangladesh.gov.bd; other-AI entry verified 2026-12-17, not as-is.",
  "text": "- Chattogram (চট্টগ্রাম, old spelling Chittagong) district, Chattogram Division; commercial capital, main seaport on Karnaphuli River; HQ Chattogram city, portal chittagong.gov.bd, city corporation ccc.gov.bd. Emergency 999, govt info 333.\n- Places: Patenga sea beach, Foy's Lake, Bayezid Bostami shrine, Chandranath hill + Guliakhali beach (Sitakunda), Muhuri/Mohamaya Lake (Mirsharai), Karnaphuli Tunnel.\n- Institutions: University of Chattogram CU (Hathazari, NOT city centre), CUET (Raozan), Chattogram Medical College Hospital, CVASU veterinary university.\n- Transport: Dhaka-Chattogram highway, Chattogram railway station, Shah Amanat International Airport, seaport.\n- Guards: Cox's Bazar is a separate district, NOT a Chattogram upazila. Hill trails/waterfalls in Sitakunda-Mirsharai: check weather, monsoon flash flood risk, follow local guide/safety. Beach: tide + red-flag warnings. Tunnel/highway toll CHECK OFFICIAL.\n- Myths: কক্সবাজার চট্টগ্রামের উপজেলা = ভুল; CU শহরের মাঝখানে = ভুল, হাটহাজারীতে.",
  "topic": "district"
 },
 {
  "id": "district-coxs-bazar",
  "keywords": [
   "কক্সবাজার জেলা",
   "কক্সবাজার",
   "Cox's Bazar district",
   "coxs bazar",
   "সেন্টমার্টিন",
   "Saint Martin",
   "মহেশখালী",
   "মেরিন ড্রাইভ",
   "হিমছড়ি",
   "ইনানী",
   "ডুলাহাজারা",
   "সেন্টমার্টিন যেতে",
   "সেন্টমার্টিন নিয়ম",
   "Saint Martin rules",
   "saint martin travel pass",
   "কক্সবাজার সেন্টমার্টিন"
  ],
  "source": "coxsbazar.gov.bd; Daily Star Saint Martin rules 10 Dec 2026 (Environment Ministry 27 Oct 2026 circular); verified 2026-12-17.",
  "text": "- Cox's Bazar (কক্সবাজার) separate district, Chattogram Division; world's longest natural unbroken sandy sea beach, main tourism district; portal coxsbazar.gov.bd. Emergency 999, info 333.\n- Places: Laboni/Sugandha/Kolatoli beach, Inani + Patuartek, Himchhari, Marine Drive (Kolatoli to Teknaf), Saint Martin island (Teknaf upazila), Maheshkhali island (Adinath temple, only hilly island), Sonadia, Ramu Buddhist temples, Dulahazara Safari Park (Chakaria).\n- Institutions: Cox's Bazar Govt College, Cox's Bazar Medical College.\n- Transport: Chattogram-Cox's Bazar highway, Dhaka-Cox's Bazar direct train (iconic station, schedule CHECK railway), Cox's Bazar airport, boats to Maheshkhali/Saint Martin.\n- Saint Martin CURRENT rules 2026-27 (Environment Ministry circular 27 Oct 2026, reported Daily Star 10 Dec 2026): tourists 1 Nov 2026-15 Mar 2027 only, overnight stay allowed whole season, daily average cap 3,500, QR travel pass with ship ticket via Tourism Board-approved platform, Tk 100 conservation fee, approved ships only from Nuniyachhara jetty Cox's Bazar (NOT Teknaf), Chhera Dwip entry prohibited, no beach lights/loud music/barbecue at night. Rules change by notice: CHECK OFFICIAL before booking. Outside season ships stop.\n- Guards: Saint Martin is in Cox's Bazar/Teknaf, not Chattogram district. Sea bathing follow lifeguard + tide.",
  "topic": "district"
 },
 {
  "id": "district-rangamati",
  "keywords": [
   "রাঙ্গামাটি জেলা",
   "রাঙ্গামাটি",
   "Rangamati district",
   "rangamati jela",
   "সাজেক",
   "Sajek valley",
   "কাপ্তাই হ্রদ",
   "ঝুলন্ত সেতু",
   "শুভলং",
   "রাজবন বিহার",
   "সাজেক ভ্যালি কোন জেলায়",
   "সাজেক বন্ধ",
   "Sajek valley closed",
   "sajek rangamati",
   "সাজেক রাঙ্গামাটি"
  ],
  "source": "rangamati.gov.bd; Prothom Alo/Daily Star Sajek closure 22-23 Oct 2026 + Nov 2026 status reports; verified 2026-12-17.",
  "text": "- Rangamati (রাঙ্গামাটি) district, Chattogram Division, Chittagong Hill Tracts; largest district by area in Bangladesh; Kaptai Lake, hills, waterfalls, ethnic diversity; portal rangamati.gov.bd. Emergency 999, info 333.\n- Places: Kaptai Lake + Kaptai hydroelectric dam (Karnaphuli River, Kaptai upazila), Sajek Valley, Hanging Bridge, Shuvolong waterfall, Rajban Bihar, Chakma Rajbari, Polwel Park.\n- Institutions: Rangamati Science and Technology University RMSTU, Rangamati Medical College.\n- Transport: Chattogram-Rangamati highway; boat/launch/speedboat on Kaptai Lake (wear life jacket).\n- Sajek guard: Sajek is in Baghaichhari upazila, RANGAMATI district — NOT Khagrachhari; road goes via Khagrachhari-Dighinala-Baghaihat army escort convoy. CURRENT: tourist travel to Sajek suspended by Rangamati district administration from 22 Oct 2026 until further notice (blockade/clashes, tourists evacuated; still closed in late Nov 2026 reports). Do NOT plan/book until administration lifts it; CHECK rangamati.gov.bd / DC office / resort before travel. When open: escort convoy times, NID registration at Baghaihat, foreigners need DC permission.\n- Rangamati = Kaptai Lake centred; Bandarban = high peaks — different districts.",
  "topic": "district"
 },
 {
  "id": "district-bandarban",
  "keywords": [
   "বান্দরবান জেলা",
   "বান্দরবান",
   "Bandarban district",
   "bandarban jela",
   "নীলগিরি",
   "বগা লেক",
   "কেওক্রাডং",
   "নাফাখুম",
   "থানচি",
   "রুমা",
   "স্বর্ণমন্দির",
   "সাঙ্গু"
  ],
  "source": "bandarban.gov.bd; TBS/Prothom Alo/FE district administration notice 10-11 Dec 2026; verified 2026-12-17.",
  "text": "- Bandarban (বান্দরবান) district, Chattogram Division, Hill Tracts; high peaks, cloud hills, forest; portal bandarban.gov.bd. Emergency 999, info 333.\n- Places: Nilgiri, Nilachal, Boga Lake + Keokradong (Ruma), Nafakhum + Amiakhum (Thanchi), Tajingdong, Buddha Dhatu Jadi Golden Temple (Balaghata, near town), Meghla, Shoilopropat, Sangu + Matamuhuri rivers.\n- Institutions: Bandarban Govt College, Bandarban Sadar Hospital.\n- Transport: Chattogram-Keranihat-Bandarban highway; chander gari jeep + boat in remote areas.\n- CURRENT restriction: Bandarban district administration public notice 10 Dec 2026 discourages tourist visits until further notice to Chimbuk + Chimbuk-Thanchi road spots and all tourist spots in Rowangchhari, Ruma and Thanchi upazilas (security, KNF attack 3 Dec). Not described as total ban by officials, but advised NOT to go; CHECK bandarban.gov.bd/DC office before any plan.\n- Normal rules when open: Ruma/Thanchi/Rowangchhari checkpost registration with NID copy + mobile, registered local guide mandatory, stay in permitted areas, foreigners via tour operator + DC permission. Golden Temple is near town, Nilgiri far on hilltop — not same place.",
  "topic": "district"
 },
 {
  "id": "district-khagrachhari",
  "keywords": [
   "খাগড়াছড়ি জেলা",
   "খাগড়াছড়ি",
   "Khagrachhari district",
   "khagrachhari jela",
   "আলুটিলা গুহা",
   "রিসাং ঝরনা",
   "দেবতা পুকুর",
   "মায়াবিনী লেক"
  ],
  "source": "khagrachhari.gov.bd + bangladesh.gov.bd; Sajek closure reports Oct-Nov 2026; verified 2026-12-17.",
  "text": "- Khagrachhari (খাগড়াছড়ি) district, Chattogram Division, Hill Tracts; hills, cave, waterfalls; gateway road to Sajek; portal khagrachhari.gov.bd. Emergency 999, info 333.\n- Places: Alutila mysterious cave + Risang waterfall (Matiranga area), Horticulture Park hanging bridge, Debata Pukur (Nunchhari), Mayabini Lake, Tareng.\n- Institutions: Khagrachhari Govt College, Khagrachhari modern district sadar hospital.\n- Transport: road only (Dhaka/Chattogram bus, hill roads); NO direct railway in Khagrachhari.\n- Guards: Sajek Valley is NOT in Khagrachhari — it is Rangamati/Baghaichhari, reached via Khagrachhari-Dighinala; Sajek tourist travel suspended from 22 Oct 2026 until further notice, CHECK before travel. Alutila cave: carry torch/mashal, slippery rock. Rivers Chengi + Maini.",
  "topic": "district"
 },
 {
  "id": "district-cumilla",
  "keywords": [
   "কুমিল্লা জেলা",
   "কুমিল্লা",
   "Cumilla district",
   "Comilla",
   "cumilla jela",
   "ময়নামতি",
   "শালবন বিহার",
   "রসমালাই",
   "খাদি",
   "BARD",
   "ধর্মসাগর",
   "লালমাই"
  ],
  "source": "comilla.gov.bd district portal + bangladesh.gov.bd; verified 2026-12-17.",
  "text": "- Cumilla (কুমিল্লা, old spelling Comilla) district, Chattogram Division; ancient Samatata/Lalmai heritage, Gomti River; famous khadi cloth + roshmalai; portal comilla.gov.bd, board comillaboard.gov.bd. Emergency 999, info 333.\n- Places: Mainamati + Shalban Bihar, Mainamati War Cemetery (near cantonment), BARD Kotbari, Dharmasagar dighi, Lalmai hills, Rupban Mura, Itakhola Mura.\n- Institutions: Cumilla University CoU, Cumilla Victoria Govt College, Cumilla Medical College, Cumilla Cadet College.\n- Transport: Dhaka-Chattogram highway; rail Cumilla/Laksam/Akhaura routes.\n- Museum/Shalban visit: check weekly holiday (often Sunday) + hours CHECK OFFICIAL. Buy roshmalai from recognised shop.",
  "topic": "district"
 },
 {
  "id": "district-brahmanbaria",
  "keywords": [
   "ব্রাহ্মণবাড়িয়া জেলা",
   "ব্রাহ্মণবাড়িয়া",
   "Brahmanbaria district",
   "brahmanbaria jela",
   "তিতাস",
   "আখাউড়া স্থলবন্দর",
   "ছানামুখী",
   "আলাউদ্দিন খাঁ",
   "আশুগঞ্জ"
  ],
  "source": "brahmanbaria.gov.bd + bangladesh.gov.bd; verified 2026-12-17.",
  "text": "- Brahmanbaria (ব্রাহ্মণবাড়িয়া) district, Chattogram Division; Titas + Meghna rivers, literature/music heritage, birthplace of Ustad Allauddin Khan (Shibpur, Nabinagar); famous chhanamukhi sweet; portal brahmanbaria.gov.bd. Emergency 999, info 333.\n- Places: Titas River (Adwaita Mallabarman novel), Ashuganj power station, Akhaura land port + rail junction, Kal Bhairab temple, Ulchapara mosque, Arifail mosque Sarail, Titas gas field.\n- Institutions: Brahmanbaria Govt College, Brahmanbaria Medical College (private), 250-bed general hospital.\n- Transport: Dhaka-Sylhet / Cumilla-Sylhet highway; rail Akhaura junction + Brahmanbaria station.\n- Guards: Akhaura land port/junction is in Brahmanbaria, NOT Cumilla. India travel via Akhaura needs valid passport/visa + travel tax rules CHECK OFFICIAL.",
  "topic": "district"
 },
 {
  "id": "district-chandpur",
  "keywords": [
   "চাঁদপুর জেলা",
   "চাঁদপুর",
   "Chandpur district",
   "chandpur jela",
   "ইলিশের বাড়ি",
   "বড়স্টেশন মোলহেড",
   "হাজীগঞ্জ বড় মসজিদ",
   "তিন নদীর মোহনা"
  ],
  "source": "chandpur.gov.bd + bangladesh.gov.bd; CSTU rename report Sep 2026 marked CHECK; verified 2026-12-17.",
  "text": "- Chandpur (চাঁদপুর) district, Chattogram Division; confluence of Padma, Meghna + Dakatia rivers; known as Ilish er Bari (home of hilsa); portal chandpur.gov.bd. Emergency 999, info 333.\n- Places: Boro Station Molhead (three-river confluence, sunset), Raktadhara memorial, Mini Cox's Bazar Meghna char, Hajiganj historic big mosque, Rupsa zamindar house.\n- Institutions: Chandpur Science and Technology University CSTU (rename to Chandpur University reported Sep 2026, CHECK current official name), Chandpur Govt College, Chandpur Medical College.\n- Transport: launch Dhaka Sadarghat-Chandpur, road, rail Chandpur-Laksam-Chattogram.\n- Guards: hilsa fishing ban periods for mother hilsa/jatka protection — CHECK current dates official. Not launch-only; road + rail also exist.",
  "topic": "district"
 },
 {
  "id": "district-noakhali",
  "keywords": [
   "নোয়াখালী জেলা",
   "নোয়াখালী",
   "Noakhali district",
   "noakhali jela",
   "মাইজদী",
   "Maijdee",
   "নিঝুম দ্বীপ",
   "বজরা শাহী মসজিদ",
   "গান্ধী আশ্রম",
   "NSTU"
  ],
  "source": "noakhali.gov.bd; medical college rename gazette 31 Oct 2024 (Daily Star/New Age, nmc.gov.bd); verified 2026-12-17.",
  "text": "- Noakhali (নোয়াখালী) district, Chattogram Division; Meghna estuary + Bay of Bengal coast, agriculture/fisheries/remittance; portal noakhali.gov.bd. Emergency 999, info 333.\n- HQ guard: district headquarters is Maijdee (মাইজদী) — old Noakhali town was lost to Meghna river erosion; do not say HQ is 'Noakhali town'.\n- Places: Nijhum Dwip National Park (Hatiya, spotted deer + keora forest), Bajra Shahi Mosque + Gandhi Ashram (Sonaimuri), Musapur closure/sea beach (Companiganj).\n- Institutions: Noakhali Science and Technology University NSTU (Sonapur), Noakhali Govt College, Noakhali Medical College (renamed 31 Oct 2024 from Abdul Malek Ukil Medical College — use current name).\n- Transport: Dhaka-Noakhali highway; rail Maijdee/Chowmuhani/Sonapur; boat to Hatiya/Nijhum Dwip (check launch + tide + cyclone warning).\n- Guards: Nijhum Dwip is Noakhali/Hatiya, not Lakshmipur/Bhola.",
  "topic": "district"
 },
 {
  "id": "district-feni",
  "keywords": [
   "ফেনী জেলা",
   "ফেনী",
   "Feni district",
   "feni jela",
   "মুহুরী প্রজেক্ট",
   "Muhuri project",
   "বিলোনিয়া স্থলবন্দর",
   "বিজয় সিংহ দীঘি",
   "শমসের গাজী"
  ],
  "source": "feni.gov.bd + bangladesh.gov.bd; verified 2026-12-17.",
  "text": "- Feni (ফেনী) district, Chattogram Division; Feni, Muhuri, Kohua + Chhoto Feni rivers; Dhaka-Chattogram link district; portal feni.gov.bd. Emergency 999, info 333.\n- Places: Muhuri Project (Sonagazi), Bijoy Singh Dighi, Rajajhir Dighi, Shamsher Gazi bamboo fort/tunnel (Chhagalnaiya), Belonia land port (Parshuram).\n- Institutions: Feni Govt College, Feni Girls Cadet College, Feni 250-bed general hospital.\n- Transport: Dhaka-Chattogram highway (Mohipal flyover), Feni rail junction.\n- Guards: Muhuri Project is Feni/Sonagazi, NOT Noakhali (near Mirsharai/Noakhali border). Belonia land port travel needs valid passport/visa CHECK OFFICIAL. Monsoon: dam/water safety at Muhuri.",
  "topic": "district"
 },
 {
  "id": "district-lakshmipur",
  "keywords": [
   "লক্ষ্মীপুর জেলা",
   "লক্ষ্মীপুর",
   "Lakshmipur district",
   "lakshmipur jela",
   "মজু চৌধুরীর হাট",
   "দালাল বাজার জমিদার বাড়ি",
   "সয়াবিন",
   "রামগতি"
  ],
  "source": "lakshmipur.gov.bd + bangladesh.gov.bd; verified 2026-12-17.",
  "text": "- Lakshmipur (লক্ষ্মীপুর) district, Chattogram Division; Meghna River coast, coconut/betel nut/soybean/hilsa; separate district since 1984 (not part of Noakhali now); portal lakshmipur.gov.bd. Emergency 999, info 333.\n- Places: Dalal Bazar zamindar house (Sadar), Kamankhola zamindar house, Tita Khan Jame Mosque, Moju Chowdhury Hat + Meghna bank, Ramgati Alexander Meghna beach.\n- Institutions: Lakshmipur Govt College, Lakshmipur Sadar Hospital.\n- Transport: road Dhaka/Noakhali highway; ferry/launch Moju Chowdhury Hat to Bhola Ilisha + Barishal side (check schedule + weather). NO direct railway in Lakshmipur.\n- Rivers Meghna, Dakatia, Rahmatkhali. Soybean: among top producing districts.",
  "topic": "district"
 },
 {
  "id": "district-rajshahi",
  "topic": "district",
  "keywords": [
   "পুঠিয়া কোন জেলায়",
   "puthia rajshahi",
   "রাজশাহী জেলা",
   "Rajshahi district",
   "rajshahi jela",
   "পুঠিয়া রাজবাড়ি",
   "Puthia Rajbari",
   "বরেন্দ্র জাদুঘর",
   "Varendra Museum",
   "বাঘা মসজিদ",
   "সিল্ক সিটি",
   "রাজশাহীর আম"
  ],
  "text": "- Rajshahi district, Rajshahi Division, divisional HQ on Padma river, Barind region; silk city, mango, clean green city. 9 upazilas: Bagha, Bagmara, Charghat, Durgapur, Godagari, Mohanpur, Paba, Puthia, Tanore; plus Rajshahi City Corporation. Portal rajshahi.gov.bd, board rajshahiboard.gov.bd. - Famous: Padma embankment/T-Bandh, Varendra Research Museum (1910, oldest museum in Bangladesh), Puthia Rajbari + temple complex in Puthia upazila of RAJSHAHI district (NOT Natore), Bagha Shahi Mosque (1523-24, Bagha upazila). - Institutions: Rajshahi University (RU), RUET, Rajshahi Medical College, Rajshahi College (HSC + honours/masters). - Transport: Dhaka-Rajshahi highway, Rajshahi railway station, Shah Makhdum Airport (domestic, CHECK schedule). Emergency 999, info 333.",
  "source": "rajshahi.gov.bd; Banglapedia Rajshahi District (9 upazilas, Varendra Museum); Puthia/Bagha verified 2026-12-17, other-AI entry not as-is."
 },
 {
  "id": "district-chapainawabganj",
  "topic": "district",
  "keywords": [
   "ছোট সোনা মসজিদ কোন উপজেলায়",
   "ছোট সোনা মসজিদ কোথায়",
   "choto sona mosque shibganj",
   "চাঁপাইনবাবগঞ্জ জেলা",
   "Chapainawabganj district",
   "chapai nawabganj jela",
   "ছোট সোনা মসজিদ",
   "Choto Sona Mosque",
   "আমের রাজধানী",
   "সোনামসজিদ স্থলবন্দর",
   "গৌড় চাঁপাইনবাবগঞ্জ"
  ],
  "text": "- Chapai Nawabganj district, Rajshahi Division, westernmost border district, Padma + Mahananda rivers, part of historic Gaur. 5 upazilas: Chapai Nawabganj Sadar, Shibganj, Gomastapur, Nachole, Bholahat. Portal chapainawabganj.gov.bd. - Famous: mango capital (Khirsapat GI, Langra, Fazli; Kansat mango market Shibganj), Choto Sona Mosque + Darasbari Mosque/Madrasa + Tahkhana in Shibganj upazila (Bangladesh part of Gaur, NOT Rajshahi city), Sonamasjid land port (India trade; passenger rules CHECK official). - Institutions: Nawabganj Govt College, district sadar hospital. Transport Rajshahi highway + Chapai Nawabganj railway station.",
  "source": "chapainawabganj.gov.bd; Gaur/Choto Sona Shibganj + 5 upazilas verified 2026-12-17."
 },
 {
  "id": "district-naogaon",
  "topic": "district",
  "keywords": [
   "পাহাড়পুর কোন জেলায়",
   "paharpur naogaon",
   "নওগাঁ জেলা",
   "Naogaon district",
   "naogaon jela",
   "পাহাড়পুর বৌদ্ধ বিহার",
   "Paharpur",
   "সোমপুর মহাবিহার",
   "কুসুম্বা মসজিদ",
   "আলতাদীঘি"
  ],
  "text": "- Naogaon district, Rajshahi Division, largest district of the division by area, Barind, Atrai + Little Jamuna/Punarbhaba rivers. 11 upazilas: Naogaon Sadar, Atrai, Badalgachhi, Dhamoirhat, Mahadebpur, Manda, Niamatpur, Patnitala, Porsha, Raninagar, Sapahar. Portal naogaon.gov.bd. - Famous: Somapura Mahavihara at Paharpur, Badalgachhi upazila of NAOGAON (UNESCO World Heritage 1985, Pala period, NOT Bogura; nearest rail Jamalganj in Joypurhat), Kusumba Shahi Mosque (1558-59, Manda), Altadighi National Park (Dhamoirhat), Dubolhati Rajbari, Patisar Rabindra Kacharibari. - Institutions: Naogaon Govt College, Naogaon Medical College. Transport road via Rajshahi/Bogura/Joypurhat; no sadar rail station in town, Santahar/Jamalganj nearby - CHECK railway.",
  "source": "naogaon.gov.bd; UNESCO Paharpur 1985 Badalgachhi; Kusumba Manda 1558-59; 11 upazilas verified 2026-12-17."
 },
 {
  "id": "district-natore",
  "topic": "district",
  "keywords": [
   "নাটোর জেলা",
   "Natore district",
   "natore jela",
   "উত্তরা গণভবন",
   "Uttara Ganabhaban",
   "কাঁচাগোল্লা",
   "kachagolla",
   "চলনবিল নাটোর",
   "নাটোর রাজবাড়ি"
  ],
  "text": "- Natore district, Rajshahi Division. 7 upazilas: Natore Sadar, Bagatipara, Baraigram, Gurudaspur, Lalpur, Naldanga, Singra. Portal natore.gov.bd. - Famous: kachagolla sweet (GI product 2023, NOT rasmalai - that is Cumilla), Natore Rajbari (Rani Bhabani), Uttara Ganabhaban at Dighapatia (official northern residence of head of government; ticket entry, may close on official visits - CHECK), Chalan Beel wetland mainly Singra/Gurudaspur side but shared with Sirajganj + Pabna districts (not Natore only), medicinal herb village Laxmipur-Kholabaria. - Institutions: Nawab Siraj-ud-Dowla Govt College (NS College), sadar hospital. Transport Dhaka-Natore-Rajshahi highway + Natore railway station.",
  "source": "natore.gov.bd; kachagolla GI Aug 2023; Chalan Beel 3 districts; 7 upazilas verified 2026-12-17."
 },
 {
  "id": "district-joypurhat",
  "topic": "district",
  "keywords": [
   "joypurhat upazila koyti",
   "জয়পুরহাট উপজেলা কয়টি",
   "joypurhat kon bibhag",
   "জয়পুরহাট জেলা",
   "Joypurhat district",
   "joypurhat jela",
   "জয়পুরহাট কোন বিভাগ",
   "জয়পুরহাট উপজেলা",
   "চুনাপাথর জয়পুরহাট"
  ],
  "text": "- Joypurhat district, RAJSHAHI Division (NOT Rangpur). 5 upazilas: Joypurhat Sadar, Akkelpur, Kalai, Khetlal, Panchbibi. Portal joypurhat.gov.bd. - Known: small northern district, rice/potato farming, sugar mill, underground limestone deposit (Panchbibi area, deep subsurface - not open mine tourism) + cement factory, Small Jamuna + Tulshiganga rivers. Nearest railway town for Paharpur (which is in Naogaon/Badalgachhi). - Institutions: Joypurhat Govt College, district modern/sadar hospital. Transport: Joypurhat railway station on Dhaka-Dinajpur/Panchagarh line + road via Bogura.",
  "source": "joypurhat.gov.bd; Banglapedia Joypurhat (Rajshahi Division, limestone 1964, cement); 5 upazilas verified 2026-12-17."
 },
 {
  "id": "district-bogura",
  "topic": "district",
  "keywords": [
   "মহাস্থানগড় কোথায়",
   "মহাস্থানগড় কোন জেলায়",
   "bogura kon bibhag",
   "বগুড়া কোন বিভাগে",
   "bogura upazila koyti",
   "বগুড়া জেলা",
   "Bogura district",
   "bogura jela",
   "মহাস্থানগড়",
   "Mahasthangarh",
   "বগুড়ার দই",
   "বেহুলার বাসর ঘর",
   "গোকুল মেধ",
   "বগুড়া কোন বিভাগ"
  ],
  "text": "- Bogura district, RAJSHAHI Division (NOT Rangpur), Karatoya river, north Bengal trade/agriculture hub. 12 upazilas: Bogura Sadar, Adamdighi, Dhunat, Dhupchanchia, Gabtali, Kahaloo, Nandigram, Sariakandi, Shajahanpur, Sherpur, Shibganj, Sonatala. Portal bogra.gov.bd (old spelling in domain). - Famous: Mahasthangarh in Shibganj upazila of BOGURA (ancient Pundranagara/Pundravardhana capital, earliest urban site, UNESCO tentative list - NOT World Heritage yet, NOT Sirajganj), Gokul Medh/Behular Basar Ghar (6th-7th century Buddhist podium, folklore link), Bogura doi (curd). - Institutions: Govt Azizul Haque College, Shaheed Ziaur Rahman Medical College Hospital (current name, DGHS Dec 2026), Bogura Polytechnic. Transport Dhaka-Bogura-Rangpur highway + Bogura/Santahar rail.",
  "source": "bogra.gov.bd; Mahasthangarh Shibganj Bogura Pundravardhana; SZMCH current name DGHS registry updated 14 Dec 2026; verified 2026-12-17."
 },
 {
  "id": "district-pabna",
  "topic": "district",
  "keywords": [
   "পাবনা জেলা",
   "Pabna district",
   "pabna jela",
   "এডওয়ার্ড কলেজ পাবনা",
   "PUST",
   "পাবনা মানসিক হাসপাতাল",
   "পাবনা কোন বিভাগ"
  ],
  "text": "- Pabna district, RAJSHAHI Division (NOT Dhaka), Padma + Ichamati rivers. 9 upazilas: Pabna Sadar, Atgharia, Bera, Bhangura, Chatmohar, Faridpur, Ishwardi, Santhia, Sujanagar (Faridpur here is an upazila of Pabna, not Faridpur district). Portal pabna.gov.bd. - Institutions: Pabna University of Science and Technology (PUST), Govt Edward College (government college), Pabna Medical College, Pabna Mental Hospital at Hemayetpur (est. 1959, country's largest psychiatric hospital; govt project to upgrade into international-standard mental health institute by Dec 2027 - current name still Pabna Mental Hospital, CHECK official). - Transport road via Jamuna Bridge/Bera, rail via Ishwardi junction + Pabna station - CHECK railway schedule.",
  "source": "pabna.gov.bd; Pabna Mental Hospital Hemayetpur 1959 + upgrade project ECNEC Oct 2025 bdnews24; 9 upazilas verified 2026-12-17."
 },
 {
  "id": "district-sirajganj",
  "topic": "district",
  "keywords": [
   "রবীন্দ্র কাছারি বাড়ি",
   "শাহজাদপুর রবীন্দ্র",
   "rabindra kacharibari shahjadpur",
   "সিরাজগঞ্জ জেলা",
   "Sirajganj district",
   "sirajganj jela",
   "রবীন্দ্র কাছারি বাড়ি শাহজাদপুর",
   "যমুনা সেতু সিরাজগঞ্জ",
   "সিরাজগঞ্জ কোন বিভাগ",
   "তাঁত সিরাজগঞ্জ"
  ],
  "text": "- Sirajganj district, RAJSHAHI Division (NOT Rangpur), west bank of Jamuna river, handloom/tant + dairy/agriculture. 9 upazilas: Sirajganj Sadar, Belkuchi, Chauhali, Kamarkhanda, Kazipur, Raiganj, Shahjadpur, Tarash, Ullapara. Portal sirajganj.gov.bd. - Famous: Jamuna Bridge west end (bridge renamed from Bangabandhu Bridge to Jamuna Bridge 26 Feb 2025; separate Jamuna Railway Bridge), Rabindra Kacharibari at Shahjadpur upazila, Chalan Beel part (Tarash side), town protection embankment/crossbar. - Institutions: Rabindra University Bangladesh at Shahjadpur, Sirajganj Govt College, Sirajganj Medical College (renamed from Shahid M Mansur Ali Medical College, reported Dec 2026). Transport Dhaka-Tangail-Jamuna highway gateway to north-west + rail via Soydabad/Ullapara - CHECK railway.",
  "source": "sirajganj.gov.bd; Jamuna Bridge rename 26 Feb 2025 Daily Star; Sirajganj Medical College rename New Age 12 Dec 2026; 9 upazilas verified 2026-12-17."
 },
 {
  "id": "district-khulna",
  "topic": "district",
  "keywords": [
   "খুলনা জেলা",
   "Khulna district",
   "khulna jela",
   "khulna kon bibhag",
   "খুলনা কোন বিভাগ",
   "রূপসা নদী খুলনা",
   "KU KUET খুলনা",
   "খুলনা বিশ্ববিদ্যালয় কোন জেলায়",
   "khulna university kuet",
   "খুলনা বিমানবন্দর আছে কি",
   "khan jahan ali airport khulna",
   "খুলনা উপজেলা কয়টি"
  ],
  "text": "- Khulna district, KHULNA Division headquarters, on Rupsha-Bhairab rivers, shrimp/fish, jute and industry. 9 upazilas: Batiaghata, Dacope, Dighalia, Dumuria, Koyra, Paikgachha, Phultala, Rupsha, Terokhada, plus Khulna City Corporation. Portal khulna.gov.bd, division khulnadiv.gov.bd. Emergency 999, govt info 333. - Famous: Rupsha bridge/ghat, Gallamari memorial, Sundarbans gateway side (Dacope/Koyra; Sundarbans also in Bagerhat and Satkhira districts - entry needs Forest Department pass/guide, CHECK official). GUARD: Mongla sea port is NOT in Khulna district - it is in Mongla upazila, Bagerhat district. - Institutions: Khulna University (KU), KUET, Khulna Agricultural University (KAU, est. 2019), Khulna Medical College, Govt BL College, and Khulna Medical University (renamed from Sheikh Hasina Medical University, Khulna in 2025 - supervises medical/nursing colleges of Khulna Division). - Transport: road via Padma Bridge, rail Khulna station incl. Dhaka-Khulna via Padma Bridge rail link (opened Dec 2024) and Khulna-Mongla rail - CHECK railway schedule. NO operating airport in Khulna: Khan Jahan Ali Airport is a long-stalled planned project at Rampal, Bagerhat (land acquired, no flights; feasibility/foreign interest reported 2026 - CHECK CAAB); nearest operating airport Jashore.",
  "source": "khulna.gov.bd; khulnadiv.gov.bd; Khulna Medical University rename ordinance 13 Apr 2025; Khan Jahan Ali Airport stalled Rampal Bagerhat Daily Star/New Nation 2026; 9 upazilas verified 2026-12-17."
 },
 {
  "id": "district-bagerhat",
  "topic": "district",
  "keywords": [
   "মোংলা বন্দর কোন জেলায়",
   "mongla port kon jelay",
   "Mongla port Bagerhat",
   "ষাট গম্বুজ মসজিদ কোন জেলায়",
   "shat gombuj masjid bagerhat",
   "sixty dome mosque bagerhat",
   "বাগেরহাট জেলা",
   "Bagerhat district",
   "bagerhat jela",
   "bagerhat kon bibhag",
   "খান জাহান আলী মাজার বাগেরহাট",
   "ষাট গম্বুজ কয়টি গম্বুজ"
  ],
  "text": "- Bagerhat district, KHULNA Division, Khan Jahan Ali heritage, Sundarbans coast and Mongla sea port. 9 upazilas: Bagerhat Sadar, Chitalmari, Fakirhat, Kachua, Mollahat, Mongla, Morrelganj, Rampal, Sarankhola. Portal bagerhat.gov.bd. Emergency 999/333. - GUARD: Mongla Port is in Mongla upazila, BAGERHAT district (NOT Khulna district), authority mpa.gov.bd. - Famous: Sixty Dome (Shat Gombuj) Mosque - part of UNESCO World Heritage Mosque City of Bagerhat (inscribed 1985); despite name it has 77 domes over main hall + 4 corner domes = 81 total, supported by 60 pillars. Khan Jahan Ali tomb and Thakur Dighi, Sundarbans Bagerhat side (Sarankhola/Mongla - Forest Department pass/guide needed, CHECK). - Institutions: Govt PC College (Prafulla Chandra College), district hospital. Planned Khan Jahan Ali Airport site is at Rampal, Bagerhat - not operating, no flights. - Transport: Khulna-Bagerhat-Mongla road, Khulna-Mongla rail link - CHECK schedule, river routes.",
  "source": "bagerhat.gov.bd; mpa.gov.bd; UNESCO Mosque City of Bagerhat 1985, Sixty Dome 77+4=81 domes 60 pillars; Mongla Port Bagerhat verified 2026-12-17."
 },
 {
  "id": "district-satkhira",
  "topic": "district",
  "keywords": [
   "ভোমরা স্থলবন্দর কোন জেলায়",
   "bhomra land port satkhira",
   "ভোমরা বন্দর সাতক্ষীরা",
   "সাতক্ষীরা জেলা",
   "Satkhira district",
   "satkhira jela",
   "satkhira kon bibhag",
   "সাতক্ষীরা উপজেলা কয়টি",
   "সাতক্ষীরা ট্রেন আছে কি",
   "satkhira sundarbans shyamnagar"
  ],
  "text": "- Satkhira district, KHULNA Division, south-west border district, shrimp, honey and Sundarbans coast. 7 upazilas: Assasuni, Debhata, Kalaroa, Kaliganj, Satkhira Sadar, Shyamnagar, Tala. Portal satkhira.gov.bd. Emergency 999/333. - GUARD: Bhomra land port is in SATKHIRA Sadar upazila (NOT Jashore), India side Gojadanga; travel/trade needs valid passport/visa/customs rules - CHECK official. - Famous: Sundarbans Satkhira range via Shyamnagar (Burigoalini/Munshiganj side - Forest Department permission/guide, CHECK), coastal areas. - Institutions: Satkhira Govt College, Satkhira Medical College. - Transport: road Khulna-Satkhira and river routes; NO direct railway in Satkhira district.",
  "source": "satkhira.gov.bd; Bhomra Land Port Satkhira Sadar BLPA; 7 upazilas incl. Tala verified 2026-12-17."
 },
 {
  "id": "district-jashore",
  "topic": "district",
  "keywords": [
   "বেনাপোল স্থলবন্দর কোন জেলায়",
   "benapole land port jashore",
   "বেনাপোল যশোর শার্শা",
   "যশোর জেলা",
   "Jashore district",
   "jessore district",
   "jashore jela",
   "jashore kon bibhag",
   "সাগরদাঁড়ি কোন জেলায়",
   "মধুসূদন দত্ত বাড়ি যশোর",
   "গদখালী ফুল যশোর",
   "যশোর বিমানবন্দর"
  ],
  "text": "- Jashore district (official spelling Jashore, old Jessore; portal still jessore.gov.bd), KHULNA Division, Bhairab-Kapotakkho rivers, agriculture, flowers and Benapole land port. 8 upazilas: Abhaynagar, Bagherpara, Chaugachha, Jashore Sadar, Jhikargachha, Keshabpur, Manirampur, Sharsha. Emergency 999/333. - GUARD: Benapole land port is in Sharsha upazila, JASHORE district (NOT Satkhira); India side Petrapole - passport/visa/travel tax/customs CHECK official. - Famous: Michael Madhusudan Dutt house at Sagardari, Keshabpur; Gadkhali flower area, Jhikargachha. - Institutions: Jashore University of Science and Technology (JUST, ex-Jessore spelling changed 2018), Govt MM College, Jashore Medical College. - Transport: road via Padma Bridge, rail Jashore/Benapole incl. Dhaka-Benapole via Padma Bridge rail link Dec 2024, Jashore Airport (domestic) - CHECK schedules.",
  "source": "jessore.gov.bd; Benapole Sharsha Jashore BLPA; JUST rename spelling 2018; 8 upazilas verified 2026-12-17."
 },
 {
  "id": "district-narail",
  "topic": "district",
  "keywords": [
   "নড়াইল জেলা",
   "Narail district",
   "narail jela",
   "narail kon bibhag",
   "এস এম সুলতান নড়াইল",
   "sm sultan narail",
   "নড়াইল কোন বিভাগ",
   "নড়াইল ট্রেন স্টেশন",
   "narail railway station"
  ],
  "text": "- Narail district, KHULNA Division (NOT Barishal), Chitra/Madhumati/Nabaganga rivers, art and sports heritage. 3 upazilas: Kalia, Lohagara, Narail Sadar. Portal narail.gov.bd. Emergency 999/333. - Famous: painter SM Sultan birthplace and SM Sultan collection/museum in Narail town (NOT Jashore), Chitra river bank. - Institutions: Govt Victoria College Narail, district hospital. - Transport: road via Padma/Madhumati bridges AND rail - Narail railway station opened 24 Dec 2024 on Dhaka-Jashore Padma Bridge rail link (Dhaka-Khulna/Benapole trains stop) - CHECK railway schedule; older info saying road-only is outdated.",
  "source": "narail.gov.bd; Narail station opened 24 Dec 2024 Daily Star; 3 upazilas verified 2026-12-17."
 },
 {
  "id": "district-magura",
  "topic": "district",
  "keywords": [
   "মাগুরা জেলা",
   "Magura district",
   "magura jela",
   "magura kon bibhag",
   "মাগুরা কোন বিভাগ",
   "মাগুরা উপজেলা",
   "মাগুরা মেডিকেল কলেজ",
   "রাজা সীতারাম রায় মাগুরা"
  ],
  "text": "- Magura district, KHULNA Division (NOT Dhaka), Gorai/Madhumati/Nabaganga rivers, agriculture and jute. 4 upazilas: Magura Sadar, Mohammadpur, Shalikha, Sreepur. Portal magura.gov.bd. Emergency 999/333. - Famous: Raja Sitaram Ray palace/heritage at Mohammadpur, river banks. - Institutions: Govt Hossain Shaheed Suhrawardy College, Magura Medical College (exists, est. 2018). - Transport: road Dhaka-Khulna/Jashore via Padma and Madhumati bridges; no railway station in Magura district - CHECK road route.",
  "source": "magura.gov.bd; Magura Medical College 2018 DGME list; 4 upazilas verified 2026-12-17."
 },
 {
  "id": "district-jhenaidah",
  "topic": "district",
  "keywords": [
   "ঝিনাইদহ জেলা",
   "Jhenaidah district",
   "jhenaidah jela",
   "jhenaidah kon bibhag",
   "ঝিনাইদহ কোন বিভাগ",
   "ঝিনাইদহ উপজেলা",
   "ইসলামী বিশ্ববিদ্যালয় ঝিনাইদহ",
   "কেসি কলেজ ঝিনাইদহ"
  ],
  "text": "- Jhenaidah district, KHULNA Division (NOT Rajshahi), Kapotakkho/Nabaganga/Chitra rivers, agriculture. 6 upazilas: Harinakundu, Jhenaidah Sadar, Kaliganj, Kotchandpur, Maheshpur, Shailkupa. Portal jhenaidah.gov.bd. Emergency 999/333. - Famous: Naldanga Rajbari area, Kaliganj heritage sites, Kapotakkho bank. - Institutions: Govt KC College (Keshab Chandra College), district hospital. Islamic University campus at Shantidanga-Dulalpur is on Kushtia-Jhenaidah border area, about 22 km north of Jhenaidah town and 24 km south of Kushtia town - commonly called Islamic University, Kushtia (iu.ac.bd); do not place it inside Jhenaidah town. - Transport: road Jashore-Jhenaidah-Kushtia; no railway station in Jhenaidah district.",
  "source": "jhenaidah.gov.bd; iu.ac.bd Shantidanga-Dulalpur 24km S Kushtia 22km N Jhenaidah; 6 upazilas verified 2026-12-17."
 },
 {
  "id": "district-kushtia",
  "topic": "district",
  "keywords": [
   "শিলাইদহ কুঠিবাড়ি কোন জেলায়",
   "shilaidaha kuthibari kushtia",
   "লালন সাঁই আখড়া কোথায়",
   "lalon akhra cheuria kushtia",
   "কুষ্টিয়া জেলা",
   "Kushtia district",
   "kushtia jela",
   "kushtia kon bibhag",
   "ইসলামী বিশ্ববিদ্যালয় কোন জেলায়",
   "islamic university kushtia jhenaidah",
   "iu kushtia location",
   "হার্ডিঞ্জ ব্রিজ কুষ্টিয়া পাবনা"
  ],
  "text": "- Kushtia district, KHULNA Division, Padma/Gorai rivers, Lalon and Rabindranath heritage. 6 upazilas: Bheramara, Daulatpur, Khoksa, Kumarkhali, Kushtia Sadar, Mirpur. Portal kushtia.gov.bd. Emergency 999/333. - GUARDS: Shilaidaha Kuthibari (Rabindranath Tagore) is in Kumarkhali upazila, KUSHTIA (NOT Pabna). Lalon Shah akhra/mausoleum at Cheuria, Kumarkhali upazila, Kushtia, near Kushtia town. Hardinge rail bridge and Lalon Shah road bridge cross Padma between Paksey/Ishwardi (Pabna) and Bheramara (Kushtia) - shared Pabna-Kushtia, not Kushtia alone. - Institutions: Islamic University (IU) campus Shantidanga-Dulalpur on Kushtia-Jhenaidah highway/border area, 175 acres, about 24 km south of Kushtia town and 22 km north of Jhenaidah town, commonly Islamic University Kushtia, iu.ac.bd - answer both districts/border, not one town only. Kushtia Govt College, Kushtia Medical College. - Transport: road and rail Kushtia Court / Poradah junction - CHECK schedule.",
  "source": "kushtia.gov.bd; iu.ac.bd campus location; Lalon Cheuria Kumarkhali + Shilaidaha Kumarkhali verified 2026-12-17."
 },
 {
  "id": "district-chuadanga",
  "topic": "district",
  "keywords": [
   "চুয়াডাঙ্গা জেলা",
   "Chuadanga district",
   "chuadanga jela",
   "chuadanga kon bibhag",
   "চুয়াডাঙ্গা কোন বিভাগ",
   "দর্শনা চুয়াডাঙ্গা",
   "darshana chuadanga",
   "চুয়াডাঙ্গা উপজেলা"
  ],
  "text": "- Chuadanga district, KHULNA Division (NOT Rajshahi), Mathabhanga river, border agriculture. 4 upazilas: Alamdanga, Chuadanga Sadar, Damurhuda, Jibannagar. Portal chuadanga.gov.bd. Emergency 999/333. - Famous: Darshana border/rail area in Damurhuda, Carew and Co sugar industry at Darshana - CHECK current official name/status before stating details. - Institutions: Chuadanga Govt College, district hospital. - Transport: road and important rail Chuadanga and Darshana stations on western line - CHECK railway schedule and border rules.",
  "source": "chuadanga.gov.bd; Darshana Chuadanga land port/rail; 4 upazilas verified 2026-12-17."
 },
 {
  "id": "district-meherpur",
  "topic": "district",
  "keywords": [
   "মুজিবনগর কোন জেলায়",
   "mujibnagar meherpur",
   "মুজিবনগর স্মৃতিসৌধ মেহেরপুর",
   "মেহেরপুর জেলা",
   "Meherpur district",
   "meherpur jela",
   "meherpur kon bibhag",
   "মেহেরপুর উপজেলা",
   "মেহেরপুর বিশ্ববিদ্যালয়",
   "meherpur university mujibnagar"
  ],
  "text": "- Meherpur district, KHULNA Division, one of smallest districts, Bhairab river, Liberation War heritage. 3 upazilas: Gangni, Meherpur Sadar, Mujibnagar. Portal meherpur.gov.bd. Emergency 999/333. - GUARD: Mujibnagar is an upazila of MEHERPUR district (NOT Kushtia now; historically Baidyanathtala in then Kushtia). Provisional Government of Bangladesh formed 10 Apr 1971, oath taken 17 Apr 1971 at Mujibnagar; memorial complex there - note sculptures damaged Aug 2024, CHECK current condition/opening. Amjhupi Neel Kuthi also Meherpur. - Institutions: Meherpur Govt College, general hospital, Meherpur University (renamed from Mujibnagar University Jan 2025, early establishment stage - CHECK admission/activity official). - Transport: road Meherpur-Kushtia/Chuadanga; NO direct railway in Meherpur district.",
  "source": "meherpur.gov.bd; Mujibnagar oath 17 Apr 1971 Meherpur; Meherpur University rename Jan 2025; 3 upazilas verified 2026-12-17."
 },
 {
  "id": "district-barishal",
  "keywords": [
   "বরিশাল জেলা",
   "Barishal district",
   "barishal jela",
   "বরিশাল কোন বিভাগ",
   "barishal kon bibhag",
   "বরিশালে ট্রেন আছে কি",
   "barishal train ache ki",
   "দুর্গাসাগর বরিশাল",
   "গুঠিয়া মসজিদ",
   "বরিশাল বিশ্ববিদ্যালয়",
   "শের-ই-বাংলা মেডিকেল"
  ],
  "source": "barisal.gov.bd + barisaldiv.gov.bd; 10 upazilas LGED/BBS; no-rail Barishal division Daily Star/Bhanga-Kuakata planned line; verified 2026-12-17.",
  "text": "- Barishal (official spelling; also written Barisal) district, BARISHAL Division headquarters, Kirtankhola river, 'dhan nodi khal' region. 10 upazilas: Agailjhara, Babuganj, Bakerganj, Banaripara, Barishal Sadar, Gournadi, Hizla, Mehendiganj, Muladi, Wazirpur. Portal barisal.gov.bd. Emergency 999/333. - Famous: Durga Sagar (Babuganj), Guthia Baitul Aman Jame Mosque (Wazirpur), Oxford Mission Church, Bibir Pukur. Floating guava markets are mainly Bhimruli Jhalokati / Atghar-Kuriana Pirojpur / Banaripara junction canals, not Barishal city alone. - Institutions: University of Barishal, Sher-e-Bangla Medical College and Hospital, Govt BM College. - Transport: road via Padma Bridge, launch Dhaka Sadarghat, Barishal Airport (Babuganj). GUARD: Barishal Division has NO operating railway in any district (Bhanga-Kuakata line only planned/suspended - CHECK official before claiming progress); do not invent a Barishal train station.",
  "topic": "district"
 },
 {
  "id": "district-patuakhali",
  "keywords": [
   "কুয়াকাটা কোন জেলায়",
   "kuakata kon jelay",
   "kuakata patuakhali",
   "পায়রা বন্দর কোন জেলায়",
   "payra port patuakhali",
   "পটুয়াখালী জেলা",
   "Patuakhali district",
   "patuakhali jela",
   "PSTU দুমকি",
   "pstu dumki"
  ],
  "source": "patuakhali.gov.bd; Payra Port Kalapara Patuakhali; PSTU Dumki; 8 upazilas verified 2026-12-17.",
  "text": "- Patuakhali district, BARISHAL Division, Bay of Bengal coast. 8 upazilas: Bauphal, Dashmina, Dumki, Galachipa, Kalapara, Mirzaganj, Patuakhali Sadar, Rangabali. Portal patuakhali.gov.bd. Emergency 999/333. - GUARDS: Kuakata sea beach is in Kalapara upazila, PATUAKHALI (NOT Barishal district), known for sunrise and sunset views from same beach. Payra Sea Port is also Kalapara, Patuakhali. Lebur Char, Fatrar Bon, Sonar Char, Rakhain villages nearby - CHECK weather/BMD warning before coast travel. - Institutions: Patuakhali Science and Technology University (PSTU) at Dumki, Patuakhali Medical College, Patuakhali Govt College. - Transport: road via Padma + Payra bridges, launch Dhaka-Patuakhali; NO railway (planned Bhanga-Kuakata only).",
  "topic": "district"
 },
 {
  "id": "district-bhola",
  "keywords": [
   "ভোলা জেলা",
   "Bhola district",
   "bhola jela",
   "বৃহত্তম দ্বীপ জেলা",
   "largest island district bangladesh",
   "মনপুরা ভোলা",
   "চর কুকরি মুকরি",
   "জ্যাকব টাওয়ার চরফ্যাশন"
  ],
  "source": "bhola.gov.bd; largest island district; 7 upazilas verified 2026-12-17.",
  "text": "- Bhola district, BARISHAL Division, largest island district of Bangladesh, Meghna/Tetulia rivers, gas, buffalo curd, hilsa. 7 upazilas: Bhola Sadar, Borhanuddin, Char Fasson, Daulatkhan, Lalmohan, Manpura, Tazumuddin. Portal bhola.gov.bd. Emergency 999/333. - Famous: Manpura Island, Char Kukri-Mukri wildlife sanctuary, Jacob Tower (Char Fasson), Bir Sreshtho Mostafa Kamal museum, Shahbazpur gas field. - Institutions: Bhola Govt College, 250-bed general hospital. - Transport: mainly water - launch Dhaka Sadarghat, ferry/launch via Barishal and Ilisha (Majhu Chowdhury Hat, Lakshmipur side); no direct road bridge to mainland and NO railway. CHECK BMD cyclone signal before island travel.",
  "topic": "district"
 },
 {
  "id": "district-pirojpur",
  "keywords": [
   "পিরোজপুর জেলা",
   "Pirojpur district",
   "pirojpur jela",
   "আটঘর কুড়িয়ানা ভাসমান পেয়ারা বাজার",
   "আটঘর কুড়িয়ানা পিরোজপুর",
   "আটঘর কুড়িয়ানা কোন জেলায়",
   "pirojpur science technology university",
   "পিরোজপুর বিজ্ঞান প্রযুক্তি বিশ্ববিদ্যালয়"
  ],
  "source": "pirojpur.gov.bd; university rename ordinance Feb 2025; GST list 2025-26; 7 upazilas verified 2026-12-17.",
  "text": "- Pirojpur district, BARISHAL Division, Baleshwar/Kocha rivers, guava/amra/coconut, boat building. 7 upazilas: Bhandaria, Kawkhali, Mathbaria, Nazirpur, Nesarabad (Swarupkathi), Pirojpur Sadar, Zianagar. Portal pirojpur.gov.bd. Emergency 999/333. - Famous: Atghar-Kuriana floating guava market (Nesarabad/Swarupkathi, season roughly Jul-Aug), Rayerkathi Zamindar Bari, Haringpala river view. - Institutions: Pirojpur Science and Technology University (renamed 2025 from Bangabandhu Sheikh Mujibur Rahman Science and Technology University, Pirojpur; operating, GST cluster - CHECK admission official), Govt Sohrawardy College, district hospital. - Transport: road via Padma/Bekutia bridges and water; NO railway in Barishal Division.",
  "topic": "district"
 },
 {
  "id": "district-jhalokati",
  "keywords": [
   "ঝালকাঠি জেলা",
   "Jhalokati district",
   "jhalakathi jela",
   "ভীমরুলী ভাসমান পেয়ারা বাজার",
   "ভীমরুলী ভাসমান পেয়ারা বাজার কোন জেলায়",
   "ভীমরুলী ঝালকাঠি",
   "bhimruli guava market",
   "ঝালকাঠি কোন বিভাগ"
  ],
  "source": "jhalakathi.gov.bd; 4 upazilas; Bhimruli Jhalokati verified 2026-12-17.",
  "text": "- Jhalokati (Jhalakathi) district, BARISHAL Division, Sugandha/Bishkhali rivers, shital pati, guava, amra. 4 upazilas: Jhalokati Sadar, Kathalia, Nalchity, Rajapur. Portal jhalakathi.gov.bd. Emergency 999/333. - Famous: Bhimruli floating guava market (season roughly Jul-Aug, hire boat with life jacket), Kirtipasha Zamindar Bari, Saturia Rajapur linked to Sher-e-Bangla A K Fazlul Huq memory. - Institutions: Jhalokati Govt College, Sadar hospital. - Transport: road Barishal-Jhalokati-Khulna and water; NO railway.",
  "topic": "district"
 },
 {
  "id": "district-barguna",
  "keywords": [
   "বরগুনা জেলা",
   "Barguna district",
   "barguna jela",
   "শুভ সন্ধ্যা সৈকত",
   "টেংরাগিরি বরগুনা",
   "হরিণঘাটা পাথরঘাটা",
   "বিবিচিনি মসজিদ"
  ],
  "source": "barguna.gov.bd; 6 upazilas (Taltali added, older lists 5) verified 2026-12-17.",
  "text": "- Barguna district, BARISHAL Division, coastal Payra/Bishkhali/Baleshwar rivers, forest and fisheries. 6 upazilas: Amtali, Bamna, Barguna Sadar, Betagi, Patharghata, Taltali. Portal barguna.gov.bd. Emergency 999/333. - Famous: Shuvo Shondha beach and Tengragiri ecopark (Taltali), Haringhata forest (Patharghata), Bibichini Shahi Mosque (Betagi). CHECK BMD warning before coast/forest travel. - Institutions: Barguna Govt College, general hospital. - Transport: road via Padma/Payra-Amtali links and water; NO railway.",
  "topic": "district"
 },
 {
  "id": "district-sylhet",
  "keywords": [
   "সিলেট জেলা",
   "Sylhet district",
   "sylhet jela",
   "জাফলং সিলেট",
   "রাতারগুল কোন জেলায়",
   "ratargul sylhet",
   "ভোলাগঞ্জ সাদা পাথর",
   "SUST সিলেট",
   "শাহজালাল মাজার সিলেট"
  ],
  "source": "sylhet.gov.bd; 13 upazilas; Ratargul Gowainghat, Sada Pathor Companiganj verified 2026-12-17.",
  "text": "- Sylhet district, SYLHET Division headquarters, Surma/Kushiyara rivers, tea gardens, hills, expatriate income. 13 upazilas: Balaganj, Beanibazar, Bishwanath, Companiganj, Dakshin Surma, Fenchuganj, Golapganj, Gowainghat, Jaintiapur, Kanaighat, Osmani Nagar, Sylhet Sadar, Zakiganj. Portal sylhet.gov.bd. Emergency 999/333. - Famous: Hazrat Shahjalal and Shah Paran mazars, Jaflong and Bichanakandi and Ratargul swamp forest (Gowainghat), Bholaganj Sada Pathor (Companiganj), Lalakhal (Jaintiapur), Keane Bridge. GUARD: Sreemangal/Lawachara/Madhabkunda are MOULVIBAZAR, not Sylhet district. Monsoon hill-flush danger at Jaflong/Sada Pathor/Bichanakandi - follow administration warning, do not enter deep water; Tamabil border do not cross zero line. - Institutions: Shahjalal University of Science and Technology (SUST), Sylhet Agricultural University, Sylhet MAG Osmani Medical College, MC College. - Transport: road Dhaka-Sylhet, rail Sylhet station, Osmani International Airport.",
  "topic": "district"
 },
 {
  "id": "district-moulvibazar",
  "keywords": [
   "শ্রীমঙ্গল কোন জেলায়",
   "sreemangal kon jelay",
   "লাউয়াছড়া কোন জেলায়",
   "lawachara moulvibazar",
   "মাধবকুণ্ড মৌলভীবাজার",
   "মৌলভীবাজার জেলা",
   "Moulvibazar district",
   "চায়ের রাজধানী শ্রীমঙ্গল",
   "BTRI শ্রীমঙ্গল"
  ],
  "source": "moulvibazar.gov.bd; 7 upazilas; Lawachara Kamalganj, Madhabkunda Barlekha verified 2026-12-17.",
  "text": "- Moulvibazar district, SYLHET Division, tea gardens, evergreen forest, waterfalls; Sreemangal is tea capital. 7 upazilas: Barlekha, Juri, Kamalganj, Kulaura, Moulvibazar Sadar, Rajnagar, Sreemangal. Portal moulvibazar.gov.bd. Emergency 999/333. - GUARDS: Sreemangal, Lawachara National Park (Kamalganj) and Madhabkunda waterfall (Barlekha) are MOULVIBAZAR district, NOT Sylhet district. Also Hakaluki Haor (shared), Baikka Beel, Madhabpur Lake, Hamham waterfall, Bangladesh Tea Research Institute BTRI at Sreemangal. - Institutions: Moulvibazar Govt College, 250-bed general hospital. - Transport: road Dhaka-Sreemangal-Moulvibazar, rail Sreemangal/Kulaura/Shamshernagar stations.",
  "topic": "district"
 },
 {
  "id": "district-sunamganj",
  "keywords": [
   "সুনামগঞ্জ জেলা",
   "Sunamganj district",
   "sunamganj jela",
   "টাঙ্গুয়ার হাওর কোন জেলায়",
   "tanguar haor sunamganj",
   "নীলাদ্রি লেক সুনামগঞ্জ",
   "হাসন রাজা সুনামগঞ্জ"
  ],
  "source": "sunamganj.gov.bd; 12 upazilas incl Madhyanagar 2021; Tanguar Tahirpur verified 2026-12-17.",
  "text": "- Sunamganj district, SYLHET Division, haor/wetland and folk music (Hason Raja, Shah Abdul Karim). 12 upazilas: Bishwamvarpur, Chhatak, Dakshin Sunamganj (Shantiganj), Derai, Dharamapasha, Dowarabazar, Jagannathpur, Jamalganj, Madhyanagar, Sullah, Sunamganj Sadar, Tahirpur. Portal sunamganj.gov.bd. Emergency 999/333. - Famous: Tanguar Haor (Tahirpur/Madhyanagar-Dharamapasha; monsoon Jun-Oct water/houseboat, winter low water migratory birds - not same all year), Shahid Siraj Lake/Niladri Lake, Shimul Bagan, Jadukata river/Barik Tila, Hason Raja Museum. Hakaluki is largest haor shared Moulvibazar-Sylhet, do not call Tanguar largest. - Institutions: Sunamganj Govt College, Sunamganj Science and Technology University (Shantiganj, operating - CHECK admission), Sunamganj Medical College. - Transport: road Sylhet-Sunamganj, monsoon haor boat/houseboat; no rail in Sunamganj town (Chhatak side rail exists - CHECK).",
  "topic": "district"
 },
 {
  "id": "district-habiganj",
  "keywords": [
   "সাতছড়ি কোন জেলায়",
   "satchari habiganj",
   "হবিগঞ্জ জেলা",
   "Habiganj district",
   "habiganj jela",
   "রেমা কালেঙ্গা হবিগঞ্জ",
   "habiganj agricultural university"
  ],
  "source": "habiganj.gov.bd; 9 upazilas incl Sayestaganj; Satchari Chunarughat; HAU cluster 2026-27 verified 2026-12-17.",
  "text": "- Habiganj district, SYLHET Division, Khowai river, tea gardens, reserved forest, gas fields. 9 upazilas: Ajmiriganj, Bahubal, Baniachong, Chunarughat, Habiganj Sadar, Lakhai, Madhabpur, Nabiganj, Sayestaganj. Portal habiganj.gov.bd. Emergency 999/333. - GUARD: Satchari National Park and Rema-Kalenga wildlife sanctuary are Chunarughat, HABIGANJ (NOT Moulvibazar). Also Shankar Pasha Shahi Mosque, Baniachong large village, Bithangal akhra. - Institutions: Brindaban Govt College, Habiganj Agricultural University (operating, agriculture cluster), Habiganj Medical College. - Transport: road Dhaka-Sylhet highway, rail Shayestaganj junction.",
  "topic": "district"
 },
 {
  "id": "district-rangpur",
  "keywords": [
   "রংপুর জেলা",
   "Rangpur district",
   "rangpur jela",
   "রংপুর কোন বিভাগ",
   "তাজহাট জমিদার বাড়ি",
   "পায়রাবন্দ বেগম রোকেয়া",
   "বেগম রোকেয়া বিশ্ববিদ্যালয় রংপুর",
   "দিনাজপুর শিক্ষা বোর্ড রংপুর বিভাগ"
  ],
  "source": "rangpur.gov.bd + rangpurdiv.gov.bd; Dinajpur board covers Rangpur division; 8 upazilas verified 2026-12-17.",
  "text": "- Rangpur district, RANGPUR Division headquarters, Teesta/Ghaghat rivers, Haribhanga mango, shatranji, potato. 8 upazilas: Badarganj, Gangachhara, Kaunia, Mithapukur, Pirgachha, Pirganj, Rangpur Sadar, Taraganj. Portal rangpur.gov.bd. Emergency 999/333. - Famous: Tajhat Zamindar Bari/museum, Pairaband birthplace of Begum Rokeya (Mithapukur), Carmichael College. - Institutions: Begum Rokeya University Rangpur (BRUR), Rangpur Medical College, Carmichael College. - GUARDS: Rangpur Division education board is DINAJPUR Education Board (not Rangpur Board) for all 8 districts. Saidpur Airport is Nilphamari, not Rangpur. Bogura/Joypurhat are Rajshahi Division, not Rangpur. - Transport: road Dhaka-Rangpur, rail Rangpur station.",
  "topic": "district"
 },
 {
  "id": "district-dinajpur",
  "keywords": [
   "দিনাজপুর জেলা",
   "Dinajpur district",
   "dinajpur jela",
   "কান্তজিউ মন্দির দিনাজপুর",
   "রামসাগর দিনাজপুর",
   "হিলি স্থলবন্দর",
   "dinajpur medical college",
   "দিনাজপুর শিক্ষা বোর্ড"
  ],
  "source": "dinajpur.gov.bd; medical rename Oct 2024; 13 upazilas verified 2026-12-17.",
  "text": "- Dinajpur district, RANGPUR Division, Punarbhaba/Atrai rivers, Kataribhog rice, litchi, minerals. 13 upazilas: Birampur, Birganj, Birol, Bochaganj, Chirirbandar, Dinajpur Sadar, Fulbari, Ghoraghat, Hakimpur, Kaharole, Khansama, Nawabganj, Parbatipur. Portal dinajpur.gov.bd. Emergency 999/333. - Famous: Kantajew Temple (Kaharole), Ramsagar largest man-made dighi, Nayabad Mosque, Swapnapuri (Nawabganj), Barapukuria coal mine, Madhyapara hard rock mine, Hili land port (Hakimpur). - Institutions: Hajee Mohammad Danesh Science and Technology University (HSTU), Dinajpur Medical College (renamed 2024 from M Abdur Rahim Medical College), Dinajpur Govt College. Dinajpur Education Board serves whole Rangpur Division. - Transport: road and rail Dinajpur/Parbatipur junction.",
  "topic": "district"
 },
 {
  "id": "district-panchagarh",
  "keywords": [
   "পঞ্চগড় জেলা",
   "Panchagarh district",
   "panchagarh jela",
   "বাংলাবান্ধা স্থলবন্দর",
   "তেঁতুলিয়া কাঞ্চনজঙ্ঘা",
   "সর্বউত্তরের জেলা",
   "tetulia kanchenjunga"
  ],
  "source": "panchagarh.gov.bd; Tetulia/Banglabandha northernmost; 5 upazilas verified 2026-12-17.",
  "text": "- Panchagarh district, RANGPUR Division, northernmost district of Bangladesh, plain-land tea, stone, Kanchenjunga view. 5 upazilas: Atwari, Boda, Debiganj, Panchagarh Sadar, Tetulia. Portal panchagarh.gov.bd. Emergency 999/333. - Famous: Banglabandha land port/zero point and Tetulia Dak Bungalow/Mahananda bank (Tetulia, northernmost upazila; Kanchenjunga usually clear dawn Oct-Nov), Bhitargarh fort city, Rocks Museum. - Institutions: Mokbular Rahman Govt College, modern Sadar hospital. - Transport: road and rail Panchagarh station direct Dhaka trains - CHECK schedule; winter Dec-Jan cold/fog, keep extra time.",
  "topic": "district"
 },
 {
  "id": "district-thakurgaon",
  "keywords": [
   "ঠাকুরগাঁও জেলা",
   "Thakurgaon district",
   "thakurgaon jela",
   "ঠাকুরগাঁও উপজেলা কয়টি",
   "ঠাকুরগাঁও জেলায় উপজেলা কয়টি",
   "রুহিয়া ভুল্লী ঠাকুরগাঁও",
   "thakurgaon medical college",
   "বালিয়া মসজিদ ঠাকুরগাঁও",
   "সূর্যপুরী আমগাছ বালিয়াডাঙ্গী"
  ],
  "source": "thakurgaon.gov.bd; NICAR 7 May 2026 Ruhia/Bhully 5->7; Thakurgaon Medical 50 seats DGME 2026-27 verified 2026-12-17.",
  "text": "- Thakurgaon district, RANGPUR Division, Tangon/Nagar rivers, agriculture maize/potato. 7 upazilas now: Baliadangi, Bhully, Haripur, Pirganj, Ranisankail, Ruhia, Thakurgaon Sadar (Ruhia+Bhully approved 7 May 2026 splitting Sadar; older lists say 5 - use 7). Portal thakurgaon.gov.bd. Emergency 999/333. - Famous: Balia Mosque (called Jiner Mosque), Haripur Rajbari, ancient Suryapuri mango tree Baliadangi, Ranisankail Zamindar Bari. - Institutions: Thakurgaon Govt College, 250-bed general hospital, Thakurgaon Medical College newly approved May 2026 with 50 MBBS seats in 2026-27 admission (no own permanent campus yet - CHECK DGME official). - Transport: road and rail Thakurgaon Road station.",
  "topic": "district"
 },
 {
  "id": "district-nilphamari",
  "keywords": [
   "সৈয়দপুর বিমানবন্দর কোন জেলায়",
   "saidpur airport nilphamari",
   "নীলফামারী জেলা",
   "Nilphamari district",
   "nilphamari jela",
   "তিস্তা ব্যারাজ ডালিয়া",
   "সৈয়দপুর রেলওয়ে কারখানা"
  ],
  "source": "nilphamari.gov.bd; Saidpur airport/workshop Nilphamari; 6 upazilas verified 2026-12-17.",
  "text": "- Nilphamari district, RANGPUR Division, Teesta Barrage, Saidpur railway workshop/airport, Uttara EPZ. 6 upazilas: Dimla, Domar, Jaldhaka, Kishoreganj, Nilphamari Sadar, Saidpur. Portal nilphamari.gov.bd. Emergency 999/333. GUARD: Kishoreganj upazila here is in Nilphamari, different from Kishoreganj district Dhaka Division. - GUARD: Saidpur Airport is Saidpur upazila, NILPHAMARI (NOT Rangpur district). Also Teesta Barrage Dalia (Dimla side), Nilsagar dighi, Chini Mosque Saidpur, Saidpur railway workshop largest railway workshop. - Institutions: Nilphamari Govt College, Nilphamari Medical College. - Transport: road, rail Saidpur/Nilphamari/Chilahati, air Saidpur Airport - CHECK flights.",
  "topic": "district"
 },
 {
  "id": "district-lalmonirhat",
  "keywords": [
   "লালমনিরহাট জেলা",
   "Lalmonirhat district",
   "lalmonirhat jela",
   "তিন বিঘা করিডোর",
   "বুড়িমারী স্থলবন্দর",
   "aviation aerospace university lalmonirhat",
   "এভিয়েশন বিশ্ববিদ্যালয় লালমনিরহাট"
  ],
  "source": "lalmonirhat.gov.bd; AAUB UGC permanent campus Lalmonirhat in process + classes 2022; 5 upazilas verified 2026-12-17.",
  "text": "- Lalmonirhat district, RANGPUR Division, Teesta/Dharla rivers, border and former enclave area. 5 upazilas: Aditmari, Hatibandha, Kaliganj, Lalmonirhat Sadar, Patgram. Portal lalmonirhat.gov.bd. Emergency 999/333. - Famous: Teesta Barrage adjacent area Hatibandha, Tin Bigha Corridor and Burimari land port (Patgram), Tushbhandar Zamindar Bari, old mosque Panchagram. - Institutions: Lalmonirhat Govt College, Aviation and Aerospace University Bangladesh (AAUB, renamed 2025; permanent campus Lalmonirhat beside airport, undergraduate classes there since 2022, Dhaka Tejgaon office also - CHECK admission aaub.edu.bd), Sadar hospital. - Transport: road and rail Lalmonirhat/Burimari stations.",
  "topic": "district"
 },
 {
  "id": "district-kurigram",
  "keywords": [
   "কুড়িগ্রাম জেলা",
   "Kurigram district",
   "kurigram jela",
   "চিলমারী নদীবন্দর",
   "চিলমারী নদীবন্দর কুড়িগ্রাম",
   "চিলমারী কোন জেলায়",
   "সোনাহাট স্থলবন্দর",
   "kurigram agricultural university",
   "কুড়িগ্রাম কৃষি বিশ্ববিদ্যালয়"
  ],
  "source": "kurigram.gov.bd; KuriAU cluster 2026-27 operating; 9 upazilas verified 2026-12-17.",
  "text": "- Kurigram district, RANGPUR Division, Brahmaputra/Dharla/Teesta/Dudhkumar rivers, char areas. 9 upazilas: Bhurungamari, Char Rajibpur, Chilmari, Fulbari, Kurigram Sadar, Nageshwari, Rajarhat, Rowmari, Ulipur. Portal kurigram.gov.bd. Emergency 999/333. - Famous: Chilmari river port, Dharla bridge, Sonahat land port (Bhurungamari), Chandamari Mosque, Naodanga Zamindar Bari. - Institutions: Kurigram Govt College, Kurigram Agricultural University (operating since 2024 classes, agriculture cluster, rented buildings/permanent campus in process - CHECK admission), 250-bed general hospital. - Transport: road and rail Kurigram station.",
  "topic": "district"
 },
 {
  "id": "district-gaibandha",
  "keywords": [
   "গাইবান্ধা জেলা",
   "Gaibandha district",
   "gaibandha jela",
   "গাইবান্ধার রসমঞ্জরি",
   "বালাসীঘাট গাইবান্ধা",
   "বোনারপাড়া জংশন"
  ],
  "source": "gaibandha.gov.bd; 7 upazilas verified 2026-12-17.",
  "text": "- Gaibandha district, RANGPUR Division, Brahmaputra/Teesta/Karatoya rivers, agriculture, rasmanjari sweet. 7 upazilas: Fulchhari, Gaibandha Sadar, Gobindaganj, Palashbari, Sadullapur, Saghata, Sundarganj. Portal gaibandha.gov.bd. Emergency 999/333. - Famous: Balashi Ghat, Bardhankuthi (Gobindaganj), Friendship Centre architecture, Gaibandha rasmanjari. - Institutions: Gaibandha Govt College, general hospital. - Transport: road Rangpur-Bogura highway link, rail Gaibandha/Bonarpura junction.",
  "topic": "district"
 },
 {
  "id": "district-mymensingh",
  "keywords": [
   "ময়মনসিংহ জেলা",
   "Mymensingh district",
   "mymensingh jela",
   "ময়মনসিংহ বিভাগ কয়টি জেলা",
   "টাঙ্গাইল ময়মনসিংহ বিভাগে কি",
   "টাঙ্গাইল কোন বিভাগে ঢাকা ময়মনসিংহ",
   "কিশোরগঞ্জ টাঙ্গাইল ঢাকা বিভাগ",
   "tangail mymensingh bibhag",
   "বাংলাদেশ কৃষি বিশ্ববিদ্যালয় ময়মনসিংহ",
   "মুক্তাগাছার মণ্ডা"
  ],
  "source": "mymensingh.gov.bd + mymensinghdiv.gov.bd; division 2015 4 districts; Tangail/Kishoreganj Dhaka; 13 upazilas verified 2026-12-17.",
  "text": "- Mymensingh district, MYMENSINGH Division headquarters (division formed 2015, 8th division, only 4 districts: Mymensingh, Jamalpur, Sherpur, Netrokona), old Brahmaputra river. 13 upazilas: Bhaluka, Dhobaura, Fulbaria, Gaffargaon, Gauripur, Haluaghat, Ishwarganj, Muktagachha, Mymensingh Sadar, Nandail, Phulpur, Tarakanda, Trishal. Portal mymensingh.gov.bd. Emergency 999/333. - GUARD: Tangail and Kishoreganj are DHAKA Division now (historically greater Mymensingh), NOT Mymensingh Division. - Famous: Shashi Lodge museum, Alexander Castle, Zainul Abedin gallery, BAU botanical garden, Muktagachha Rajbari/monda, Trishal Kazi Nazrul memory. - Institutions: Bangladesh Agricultural University BAU, Jatiya Kabi Kazi Nazrul Islam University Trishal, Mymensingh Medical College, Ananda Mohan College. - Transport: road Dhaka-Mymensingh four-lane, rail Mymensingh junction.",
  "topic": "district"
 },
 {
  "id": "district-jamalpur",
  "keywords": [
   "জামালপুর জেলা",
   "Jamalpur district",
   "jamalpur jela",
   "লাউচাপড়া জামালপুর",
   "jamalpur science technology university",
   "জামালপুর মেডিকেল কলেজ",
   "নকশিকাঁথা জামালপুর"
  ],
  "source": "jamalpur.gov.bd; university rename 2025, medical rename Oct 2024; 7 upazilas verified 2026-12-17.",
  "text": "- Jamalpur district, MYMENSINGH Division, Jamuna/old Brahmaputra rivers, nakshi kantha handicraft. 7 upazilas: Bakshiganj, Dewanganj, Islampur, Jamalpur Sadar, Madarganj, Melandaha, Sarishabari. Portal jamalpur.gov.bd. Emergency 999/333. - Famous: Lauchapara recreation centre (Bakshiganj, Garo hills foot), Gandhi Ashram Melandaha, Dayamoyee Temple, nakshi kantha. - Institutions: Jamalpur Science and Technology University (renamed 2025 from Bangamata Sheikh Fazilatunnesa Mujib Science and Technology University), Jamalpur Medical College (renamed 2024 from Sheikh Hasina Medical College Jamalpur), Govt Ashek Mahmud College. - Transport: road and rail Jamalpur Town/Sarishabari-Tarakandi/Dewanganj.",
  "topic": "district"
 },
 {
  "id": "district-sherpur",
  "keywords": [
   "শেরপুর জেলা",
   "Sherpur district",
   "sherpur jela",
   "শেরপুরে ট্রেন আছে কি",
   "sherpur train ache ki",
   "গজনী অবকাশ শেরপুর",
   "মধুটিলা শেরপুর",
   "নাকুগাঁও স্থলবন্দর"
  ],
  "source": "sherpur.gov.bd; 5 upazilas; no rail Sherpur verified 2026-12-17.",
  "text": "- Sherpur district, MYMENSINGH Division, Garo hills foot border district, tulshimala rice, chhanar payesh. 5 upazilas: Jhenaigati, Nakla, Nalitabari, Sherpur Sadar, Sreebardi. Portal sherpur.gov.bd. Emergency 999/333. GUARD: Sherpur upazila in Bogura district is different place. - Famous: Gajni Vacation Centre (Jhenaigati), Madhutila Ecopark (Nalitabari), Ghaghra Khanbari Mosque, Nakugaon land port. Border/forest: return before sunset, elephant movement caution. - Institutions: Sherpur Govt College, 250-bed district Sadar hospital. - Transport: road Dhaka-Mymensingh-Sherpur / Jamalpur-Sherpur; GUARD NO direct railway in Sherpur district, nearest Jamalpur Town or Mymensingh station.",
  "topic": "district"
 },
 {
  "id": "district-netrokona",
  "keywords": [
   "নেত্রকোণা জেলা",
   "Netrokona district",
   "netrokona jela",
   "বিরিশিরি কোন জেলায়",
   "birishiri netrokona",
   "চীনামাটির পাহাড় বিজয়পুর",
   "নেত্রকোণার বালিশ মিষ্টি",
   "netrokona university"
  ],
  "source": "netrokona.gov.bd; Birishiri Durgapur Netrokona; university rename 2025; 10 upazilas verified 2026-12-17.",
  "text": "- Netrokona district, MYMENSINGH Division, Someshwari/Kangsha rivers, hills, haor, china clay, Mymensingh Geetika folk literature. 10 upazilas: Atpara, Barhatta, Durgapur, Kalmakanda, Kendua, Khaliajuri, Madan, Mohanganj, Netrokona Sadar, Purbadhala. Portal netrokona.gov.bd. Emergency 999/333. - GUARD: Birishiri and Bijoypur china-clay hills/lake are Durgapur upazila, NETROKONA (NOT Mymensingh district); slippery banks, do not enter water. Also Someshwari river, Ranikong Mission, Kamala Rani Dighi, Dingapota Haor Mohanganj, balish mishti. - Institutions: Netrokona University (renamed 2025 from Sheikh Hasina University Netrokona), Netrokona Medical College, Netrokona Govt College. - Transport: road and rail Netrokona/Mohanganj stations.",
  "topic": "district"
 },
 {
  "id": "study-ssc-hsc-creative-question",
  "topic": "study",
  "keywords": [
   "সৃজনশীল প্রশ্ন",
   "সৃজনশীল প্রশ্নের নিয়ম",
   "CQ marks",
   "creative question marks",
   "ssc srijonshil",
   "hsc srijonshil proshno",
   "ক খ গ ঘ নম্বর",
   "mcq strategy ssc",
   "গণিত সূত্র ssc",
   "ssc math formula",
   "পরীক্ষার রুটিন পড়াশোনা"
  ],
  "text": "- Creative Question (CQ/srijonshil) structure: one stimulus (uddipok) with four parts — (ka) knowledge 1 mark: direct definition/fact from textbook; (kha) comprehension 2: explain why/how in own words; (ga) application 3: apply the textbook concept/formula to the stimulus situation; (gha) higher ability 4: analyse, compare and give a reasoned judgement/conclusion. Total 10 per CQ. Maths CQ can differ (often 2+4+4) and English 1st/2nd paper have no CQ — CHECK subject-wise NCTB/board mark distribution for your exam year. - SSC pattern note: NCTB revised distribution (SSC 2026 onwards reported): subjects without practical written 70 (CQ 50 + short-answer 20) + MCQ 30; with practical theory 75 (CQ 40 + short 10 + MCQ 25) + practical 25. HSC per paper commonly CQ 70+MCQ 30 without practical, CQ 50+MCQ 25+practical 25 with practical. Patterns change by year/subject — CHECK OFFICIAL NCTB nctb.gov.bd / own board (Tangail = Dhaka Board, dhakaeducationboard.gov.bd). - MCQ method: answer sure ones first, mark hard ones and return, eliminate wrong options, practise textbook lines/definitions; SSC/HSC MCQ normally has no negative marking but CHECK exam instructions. - Core formulas: (a+b)^2=a^2+2ab+b^2; (a-b)^2=a^2-2ab+b^2; a^2-b^2=(a+b)(a-b); sin^2θ+cos^2θ=1; v=u+at; s=ut+1/2 at^2; F=ma; V=IR. Learn meaning + unit, not only memorise. - Routine: daily 3 slots (hard subject/math-science practice; Bangla/English grammar; past board questions + timed model test), error notebook, revise 1 day/1 week later, finish syllabus 1-2 months before exam for model tests. Myth: longer CQ answer = more marks is false; ka/kha must be exact and short, ga/gha relevant analysis.",
  "source": "CQ 1-2-3-4 structure board/NCTB guidance summaries; SSC 2026 revised distribution NCTB notice Dec 2024 reported RisingBD; HSC split NCTB mark distribution summaries; verified 2026-12-17, other-AI entry not as-is."
 },
 {
  "id": "study-english-grammar-voice-narration",
  "topic": "study",
  "keywords": [
   "ইংরেজি ব্যাকরণ",
   "tense শেখা",
   "voice change",
   "narration change",
   "english grammar bangla",
   "tense kivabe shikhbo",
   "I am agree vul keno",
   "spoken english sentence",
   "english vocabulary shikha"
  ],
  "text": "- Tense: 3 times (present/past/future) x 4 forms (simple/continuous/perfect/perfect continuous) = 12, e.g. I write / I am writing / I have written / I have been writing; I wrote / I was writing / I had written; I will write. Learn by timeline + real sentences, not table memorising alone. - Voice: active subject does the work (He writes a letter) -> passive object first (A letter is written by him); auxiliary be-verb changes with tense/modal, main verb past participle. - Narration: direct speech to indirect; if reporting verb is past, tense usually steps back and pronoun/time-place words change (today->that day, here->there). - Basic sentence: Subject + Verb + Object. Common errors: I am agree is WRONG, say I agree (agree is itself a verb); discuss about is wrong, say discuss; one of the boy is wrong, say one of the boys. Useful: Can I help you? I would like to...; decision=সিদ্ধান্ত, improve=উন্নত করা, opportunity=সুযোগ, reliable=নির্ভরযোগ্য. - Method: 5-10 new words daily inside sentences + revision, listen daily, speak small sentences daily even with mistakes, grammar rules with board-style examples. Free practice: learnenglish.britishcouncil.org, bbc.co.uk/learningenglish. Myth: perfect grammar first, speaking later is false; speaking practice removes hesitation.",
  "source": "Standard English grammar; British Council LearnEnglish + BBC Learning English portals; verified 2026-12-17."
 },
 {
  "id": "study-computer-programming-c-python-web",
  "topic": "study",
  "keywords": [
   "C programming শেখা",
   "Python শেখা কিভাবে",
   "HTML CSS শেখা",
   "প্রোগ্রামিং শুরু",
   "programming kivabe shuru korbo",
   "database primary key ki",
   "HTTP HTTPS parthokko",
   "operating system ki",
   "computer science note bangla"
  ],
  "text": "- Start order: algorithm/flowchart thinking -> one language basics (variable, data type, if-else, loop, array/list, function) -> small projects -> debugging. Do not try all languages at once; problem solving + debugging is the real skill, code memorising is not. - C: int/float/char, if-else, for/while, array, function, pointer; good for logic/memory/system basics. Python: readable syntax, indentation matters; data, automation, web backend, AI/ML. Beginner either is fine: Python easier start, C deeper logic. - Web: HTML is markup language NOT programming language; it builds page structure (h1, p, a, div). CSS controls colour, layout, font, responsive design. Docs: developer.mozilla.org (MDN), docs.python.org/3. - Database/SQL: table, Primary Key = unique column identifying each record, Foreign Key links tables; SELECT/INSERT/UPDATE/DELETE. - Network: IP address, DNS (name to IP), HTTP vs HTTPS (HTTPS encrypted with SSL/TLS, safer), LAN/WAN, router/switch. - Operating system (Windows/Linux/Android): manages CPU process/thread, memory, files, devices between hardware and user. Course/syllabus details CHECK own institution (Tangail Polytechnic/BTEB notice).",
  "source": "MDN Web Docs + Python official docs; standard CS concepts verified 2026-12-17."
 },
 {
  "id": "life-business-online-shop-cod-accounts",
  "topic": "life",
  "keywords": [
   "অনলাইন ব্যবসা শুরু",
   "ফেসবুক পেজে ব্যবসা",
   "online business bangladesh",
   "facebook page sell",
   "COD cash on delivery",
   "ব্যবসার হিসাব লাভ ক্ষতি",
   "bebsha shuru korbo kivabe",
   "e-TIN kivabe pabo",
   "DBID digital business"
  ],
  "text": "- Start small: one clear product/service, real photo/video, clear price + delivery charge + return/refund policy, page/phone contact, courier with home delivery + COD (Cash on Delivery = buyer pays after receiving product, builds trust), payment record for every order. - Papers: e-TIN free online from NBR (nbr.gov.bd / e-return portal, NID+mobile), usually needed for trade licence and bank account; trade licence from city corporation/pourashava/union parishad of business address, normally one financial year (1 Jul-30 Jun) renewable yearly, fee by business type/authority CHECK local official portal (etradelicense.gov.bd where applicable); VAT BIN/enlistment only when turnover/sector requires, CHECK NBR. Digital/online sellers may also need DBID (Digital Business Identity, Ministry of Commerce) — CHECK current rule. TIN is not trade licence, trade licence is not BIN. - Accounts: keep business money separate from personal money; record capital, fixed cost (rent/decoration/equipment), running cost (product purchase, electricity, salary, marketing, courier), daily sales; profit = total income minus product cost and ALL expenses. Do not spend whole capital expecting big profit in first month; keep emergency fund. - Safety: never share OTP/PIN, beware fake courier/payment messages, verify buyer payment in own account/app, keep invoice/receipt. Tax/licence rules change — CHECK OFFICIAL nbr.gov.bd and local authority.",
  "source": "NBR e-TIN, local govt trade licence framework, DBID commerce summaries verified 2026-12-17; fees CHECK OFFICIAL."
 },
 {
  "id": "religion-islam-basics-zakat-hajj-respectful",
  "topic": "culture",
  "keywords": [
   "নামাজের নিয়ম",
   "রোজা নিয়ম",
   "যাকাত হিসাব",
   "যাকাত কত পারসেন্ট",
   "zakat calculation bangla",
   "jakat hisab",
   "হজ উমরাহ নিয়ম",
   "hajj umrah bangladesh",
   "দোয়া শিষ্টাচার",
   "ইসলাম ধর্মীয় তথ্য"
  ],
  "text": "- Respectful general information only, NOT fatwa: for personal religious rulings (madhhab differences, doubtful cases) ask a trusted qualified scholar/local imam; Milr must not declare halal/haram on disputed personal cases. - Salah (namaz): one of five pillars; wudu/purity, qibla direction, fixed prayer times, intention, recitation, ruku-sujud according to Quran, authentic hadith and reliable fiqh guidance. Sawm (roza): Ramadan fasting from dawn (subh-e-sadiq) to sunset, with valid exemptions/rules in shariah. - Zakat: obligatory on qualifying wealth reaching nisab and held one lunar year (hawl); common rate for money/gold/silver/trade goods 2.5% (1/40) of qualifying wealth, not only the part above nisab. Nisab is measured by gold/silver value (about 85g gold or 595g silver in many calculations; some Hanafi calculations use about 87.48g/612.36g) and taka value changes with price — calculate carefully and CHECK with trusted scholar/institution. Recipients: eight categories in Quran 9:60 (poor, needy, zakat administrators, hearts to be reconciled, freeing captives, debtors, in cause of Allah, stranded traveller). Guessing a small amount without calculation does not fulfil zakat. - Hajj: once in lifetime obligatory for able Muslims; ihram from miqat, tawaf, saee, standing at Arafat etc. Umrah at permitted times. Bangladesh process only via hajj.gov.bd / Ministry of Religious Affairs mora.gov.bd, authorised agencies listed on portal, Hajj call centre 16136; pre-registration fee reported Tk30,000 and package/primary registration amounts change yearly — CHECK OFFICIAL hajj.gov.bd before paying any agency. - Dua etiquette: sincerity, humility, patience, authentic duas; do not spread weak/unverified narrations. Respect all religions and festivals.",
  "source": "Quran 9:60 eight zakat categories; nisab/2.5% standard fiqh summaries; hajj.gov.bd + mora.gov.bd + call centre 16136 verified Dec 2026; no-fatwa guard added."
 },
 {
  "id": "life-cooking-home-food-safety-budget",
  "topic": "life",
  "keywords": [
   "রান্না শেখা",
   "বাংলাদেশি রান্না রেসিপি",
   "bazar khoroch komano",
   "বাজারের হিসাব",
   "খাবার সংরক্ষণ ফ্রিজ",
   "food safety bangladesh",
   "ভাত ঝরঝরে করা",
   "মাছ মাংস মসলা কষানো",
   "ghoroya tips"
  ],
  "text": "- Bangladeshi everyday cooking: rice, dal, fish curry/bhuna (rui, katla, ilish), meat, vegetables, khichuri, bhorta, pitha-payesh. Core ingredients onion, garlic, ginger, turmeric, chilli, coriander, cumin, garam masala (cardamom, cinnamon, clove, bay leaf), mustard/soybean oil, salt. Taste comes from right proportion, heat control and fresh ingredients — more oil/spice does not automatically mean tastier or healthier. - Method tips: wash hands and ingredients; koshano (frying spices properly) removes raw smell and blends colour/flavour in fish/meat; fluffy rice needs washed rice, measured water, right heat and resting covered after cooking. - Budget: make weekly/monthly list (rice, dal, oil, flour, spices, fish/meat, vegetables) before market, buy seasonal produce, cook needed quantity, reduce waste. - Food safety: keep raw fish/meat separate from cooked food, dry food in airtight container, fridge does not keep food forever, cool leftovers quickly and store properly, throw spoiled/expired food. Adulteration complaint: Bangladesh Food Safety Authority bfsa.gov.bd / DNCRP dncrp.gov.bd, helpline 333; CHECK current complaint process.",
  "source": "BFSA bfsa.gov.bd + DNCRP dncrp.gov.bd portals; general cooking/food-safety guidance verified 2026-12-17."
 },
{
 "id": "disaster-flood-lightning-earthquake",
 "topic": "disaster",
 "keywords": [
  "বন্যা হলে কী করব",
  "বজ্রপাত থেকে বাঁচার উপায়",
  "ভূমিকম্প হলে কী করব",
  "flood safety bangladesh",
  "lightning safety bangladesh",
  "earthquake drop cover hold",
  "bonna hole ki korbo",
  "bojropat theke bachar upay",
  "vumikompo hole ki korbo"
 ],
 "text": "- Flood: listen to BMD/DDM warnings and local administration; move people, documents, medicines, dry food and safe water to high ground/shelter early; never walk/drive through fast flood water; switch off electricity if water enters home; drink boiled/safe water, watch for snakes, wash hands; emergency 999, disaster warning 1090, govt info 333. - Lightning: thunder heard = go indoors to a substantial building, stay away from open fields, water, tall lone trees, metal fences/poles and wired appliances; do not shelter under a lone tree; wait at least 30 minutes after last thunder before going out (general safety rule). Lightning kills about 200-300 people a year in Bangladesh (Disaster Minister, Dec 2026) — take warnings seriously, especially haor/northern open fields. - Earthquake (Fire Service and Civil Defence guideline, Nov 2025): stay calm; ground floor exit quickly to open space; multi-storey Drop-Cover-Hold under sturdy table/desk, or beside column/under beam, protect head with pillow/cushion; never use lift; stay away from balcony/window/bookshelf/heavy hanging objects; outdoors move away from trees, tall buildings, electric poles; in vehicle stop in open place away from flyover/poles and stay inside till shaking stops; after shaking switch off gas/electricity if safe, expect aftershocks, Fire Service 102, emergency 999. Keep torch, helmet, essential medicine, whistle reachable.",
 "source": "Fire Service and Civil Defence earthquake guideline Nov 2025 via UNB/BSS/New Age; DDM household disaster guide; Daily Star/UNB Dec 2026 lightning deaths 200-300/yr; BMD/DDM warning lines. Verified 2026-12-17."
},
{
 "id": "agriculture-fisheries-pond",
 "topic": "agriculture",
 "keywords": [
  "পুকুরে মাছ চাষ",
  "মৎস্য অধিদপ্তর সেবা",
  "মাছ চাষের পরামর্শ কোথায়",
  "fish farming pond bangladesh",
  "fisheries department service",
  "pukure mach chas",
  "mach chas poramorsho"
 ],
 "text": "- Department of Fisheries (fisheries.gov.bd), Ministry of Fisheries and Livestock: upazila/district fisheries offices give free advice and training on improved fish/shrimp farming and aquatic resource management (citizen charter: advice within 1 working day, in person/phone/email/apps). - Services include pond visit with free soil/water test advice, fish/shrimp disease prevention advice, training materials, safe fish production/marketing awareness, fisher registration/ID, help with bank-loan process for fish farmers, and enforcement of jatka/mother hilsa bans. - Practical start: prepare pond (dry, lime, fertilise as advised), stock healthy fingerlings from trusted hatchery at right density, feed by body weight, monitor water colour/oxygen, do not overfeed, keep records of cost/feed. Exact stocking/feed/lime dose depends on pond size, species and water — ask upazila fisheries officer before spending; never follow a random dose from social media. - Fish feed/hatchery business needs licence/registration under Fish Feed and Animal Feed Act 2010 / Fish Hatchery Act 2010 — CHECK OFFICIAL fisheries.gov.bd / upazila office for current fee and form.",
 "source": "Upazila Fisheries Office citizen charters fisheries.sadar.gazipur.gov.bd and fisheries.shibchar.madaripur.gov.bd (free advice, pond soil/water test, disease, jatka/hilsa, licence laws); verified 2026-12-17."
},
{
 "id": "agriculture-livestock-dls",
 "topic": "agriculture",
 "keywords": [
  "গরু ছাগল টিকা কোথায়",
  "প্রাণিসম্পদ অধিদপ্তর সেবা",
  "পশু অসুস্থ হলে কোথায় যাব",
  "livestock vaccination bangladesh",
  "cattle vaccine dls",
  "goru chagol tika kothay",
  "poshu osustho hole",
   "গরু ছাগলের টিকা",
   "cattle goat vaccine",
   "livestock vaccine centre"
 ],
 "text": "- Department of Livestock Services (dls.gov.bd), Ministry of Fisheries and Livestock: upazila livestock office / district veterinary hospital / Central Veterinary Hospital Dhaka (48 Kazi Alauddin Road) treat sick cattle and poultry free and give prescriptions; sample (dung/blood) tests may take up to 3 days with lab. - Vaccination: bring animals to vaccination centre/upazila livestock office or union animal welfare centre; vaccines at government-fixed price (price list CHECK OFFICIAL, changes); different diseases need different vaccines, at least about 15 days gap between one disease vaccine and another; emergency vaccination during outbreak. Common cattle/goat vaccines include FMD (khura), anthrax (torka), black quarter (badla), HS (golaphula), PPR and goat pox for goats; poultry RDV/BCRDV, fowl pox, duck plague etc. - Artificial insemination at district AI centre/upazila office/union AI point for a small fee — CHECK current fee. - Livestock helpline 16358 for advice by phone/SMS (reported Dec 2026); serious illness still needs a veterinary doctor examining the animal — phone advice is not a diagnosis. Never give human medicine/antibiotic dose by guess.",
 "source": "Ministry of Fisheries and Livestock mofl.gov.bd field services page (treatment free, vaccination, AI, vaccine price list); DLS helpline 16358 JagoNews Dec 2026; verified 2026-12-17, fees CHECK OFFICIAL."
},
{
 "id": "science-solar-system",
 "topic": "science",
 "keywords": [
  "সৌরজগতের গ্রহ কয়টি",
  "আটটি গ্রহের নাম",
  "solar system eight planets",
  "planets in order from sun",
  "souro jogoter groho koyti",
  "pluto dwarf planet",
   "গ্রহ কয়টি",
   "eight planets names",
   "সৌরজগৎ গ্রহ"
 ],
 "text": "- Solar system: the Sun plus eight planets in order from the Sun — Mercury (Budh), Venus (Shukra), Earth (Prithibi), Mars (Mangal), Jupiter (Brihospoti), Saturn (Shoni), Uranus, Neptune. Mercury is closest and smallest; Neptune is farthest; Jupiter is largest. - Earth takes about 365 days (1 year) to orbit the Sun; Mercury about 88 days. Mercury and Venus have no moons; Earth has 1, Mars 2; giant planets have many moons (counts keep rising as new ones are confirmed — do not memorise an old count as final). - Pluto is NOT counted as a planet since 2006; it is a dwarf planet (others: Ceres, Makemake, Haumea, Eris). Inner four planets are rocky; Jupiter/Saturn are gas giants, Uranus/Neptune ice giants.",
 "source": "NASA Science Our Solar System / About the Planets, science.nasa.gov, checked 2026-12-17."
},
{
 "id": "health-mental-health",
 "topic": "health",
 "keywords": [
  "মানসিক স্বাস্থ্য ভালো রাখার উপায়",
  "মন খারাপ হলে কী করব",
  "উদ্বেগ বিষণ্ণতা সাহায্য",
  "mental health self care",
  "anxiety depression help bangladesh",
  "mon kharap hole ki korbo",
  "manosik shastho"
 ],
 "text": "- Mental health is part of health: long sadness, anxiety/worry that is hard to control, loss of interest, sleep/appetite change, or trouble doing daily work for weeks needs care — it is not weakness or shame. Milr cannot diagnose; see a doctor/mental-health professional, start at upazila/district hospital or Shasthyo Batayon 16263 for guidance. - WHO self-care that supports treatment: regular physical activity (even short daily walk), regular meals and sleep/wake routine, slow breathing/relaxation, brief mindfulness, reduce alcohol and avoid drugs (they worsen anxiety over time), stay connected with trusted people. Psychological talk therapy (especially CBT-based) is effective for anxiety/depression; medicine only if a doctor prescribes — never self-start/stop psychiatric medicine. - If someone may harm themselves: do not leave them alone, remove means if safe, call 999 or go to nearest hospital emergency immediately, tell a trusted family member. Listen without judging; do not promise secrecy when life is at risk.",
 "source": "WHO mental health / anxiety fact sheet and psychological self-help guidance who.int, checked 2026-12-17; Bangladesh helplines 16263/999 existing verified chunk."
},
{
 "id": "life-dhaka-wasa-water",
 "topic": "daily-life",
 "keywords": [
  "ঢাকা ওয়াসা পানির বিল অভিযোগ",
  "ওয়াসা হটলাইন ১৬১৬২",
  "dhaka wasa water bill complaint",
  "wasa hotline 16162",
  "dhaka wasa panir bill",
  "wasa ovijog kothay",
   "ওয়াসা পানির বিল",
   "dhaka wasa complaint",
   "পানির বিল অভিযোগ ওয়াসা"
 ],
 "text": "- Dhaka WASA (Dhaka Water Supply and Sewerage Authority, dwasa.org.bd) supplies piped water and sewerage in Dhaka (and Narayanganj area); head office WASA Bhaban, 98 Kazi Nazrul Islam Avenue, Karwan Bazar, Dhaka-1215. - Complaints/information (water supply, sewerage, billing): hotline 16162; also zonal complaint centres / website. Keep consumer/account number, address, bill copy and complaint reference; for contaminated water, engineers may visit and collect sample. - Pay bill only through official bank/MFS bill-pay channels shown on bill/website, keep receipt/transaction ID; never pay cash to a stranger claiming to be WASA. New connection fee/demand note depends on pipe size/distance — CHECK OFFICIAL dwasa.org.bd / zonal office before paying. Outside Dhaka, your city WASA/pourashava/DPHE route differs — do not use Dhaka WASA for Tangail etc.",
 "source": "Dhaka WASA dsip.dwasa.org.bd FAQ (hotline 16162, head office, complaint mechanism); Daily Star WASA helpline/billing reports; verified 2026-12-17, fees CHECK OFFICIAL."
},
{
 "id": "tech-facebook-account-recovery",
 "topic": "technology",
 "keywords": [
  "ফেসবুক আইডি হ্যাক হলে কী করব",
  "ফেসবুক অ্যাকাউন্ট ফিরে পাওয়ার উপায়",
  "facebook hacked recover account",
  "facebook.com/hacked",
  "facebook id hack hole ki korbo",
  "two factor authentication facebook"
 ],
 "text": "- Facebook hacked: go to facebook.com/hacked on a phone/computer you have logged in from before and follow Meta steps, even if not fully sure. If email was changed, check old inbox for Meta message with link to reverse the change. If email/phone both lost, use facebook.com/login/identify on a familiar device, find account, choose no longer have access, complete identity check Meta asks (ID/selfie may be asked). - Secure email first if email also hacked. After recovery: change password, log out unknown devices (Accounts Centre > Password and security > Where you are logged in), turn on two-factor authentication (authenticator app preferred, or SMS), check Page/admin roles. - Safety: Meta has no general support phone number for personal hacked accounts; anyone asking money/password/OTP to recover account is a scammer. Never share password, OTP or 2FA code with anyone, including someone claiming to be Facebook/Meta.",
 "source": "Meta/Facebook Help Centre hacked-account steps (facebook.com/hacked, login/identify, Accounts Centre 2FA) summarised in checked guides Oct-Dec 2026; verified 2026-12-17."
},
{
 "id": "kids-foundational-learning-home",
 "topic": "education",
 "keywords": [
  "বাচ্চার পড়া শেখানোর উপায় বাড়িতে",
  "শিশুর বাংলা পড়া ও গণিত শেখা",
  "children reading numeracy home bangladesh",
  "kids foundational learning parents",
  "bacchar pora shekhanor upay",
  "shishur gonit shekha",
   "foundational reading numeracy",
   "children reading home",
   "বাচ্চার পড়া শেখানো"
 ],
 "text": "- Foundational learning = reading with understanding + basic numeracy. UNICEF Bangladesh data (MICS 2025): only about 50.2% of children 7-14 have foundational reading skills and 39.2% foundational numeracy — early home practice matters. - At home, short daily routine beats long pressure: read aloud together 15-20 minutes, let child read small Bangla/English text and retell in own words, ask questions; count real objects, money, time and measure while cooking/shopping; write letters/numbers and simple sentences; praise effort, correct gently, keep a few children's books/story books at home if possible. - Watch: if child cannot recognise letters/numbers or read simple text well below class level, talk to class teacher early for remedial help; hearing/vision problems should be checked at hospital. Play, sleep and school attendance are part of learning — do not only depend on coaching.",
 "source": "UNICEF Bangladesh data page unicef.org/bangladesh (MICS 2025: reading 50.2%, numeracy 39.2%, age 7-14); UNICEF parental engagement research; verified 2026-12-17."
},
{
 "id": "science-photosynthesis-plants",
 "topic": "science",
 "keywords": [
  "সালোকসংশ্লেষণ কাকে বলে",
  "গাছ কীভাবে খাবার তৈরি করে",
  "photosynthesis definition equation",
  "how plants make food",
  "salok songshleshon kake bole",
  "gach kivabe khabar toiri kore"
 ],
 "text": "- Photosynthesis (salok-songshleshon): green plants (and algae/some bacteria) use sunlight energy captured by chlorophyll in leaves to convert carbon dioxide and water into glucose (food/energy) and oxygen. Equation: 6CO2 + 6H2O + light -> C6H12O6 + 6O2. - Water comes from roots, CO2 enters leaves through tiny pores (stomata), process happens in chloroplasts; oxygen is released to air. This is why plants are producers in food chains and almost all atmospheric oxygen comes from photosynthesis. - Do not confuse: plants also respire (use oxygen) day and night; photosynthesis needs light, so it happens in daytime/light.",
 "source": "Encyclopaedia Britannica Photosynthesis britannica.com/science/Photosynthesis, checked 2026-12-17."
},
{
 "id": "transport-dhaka-metro-rail",
 "topic": "transport",
 "keywords": [
  "ঢাকা মেট্রোরেল ভাড়া কত",
  "মেট্রোরেল স্টেশন উত্তরা মতিঝিল",
  "dhaka metro rail fare stations",
  "mrt line 6 fare 20 100",
  "metro rail vara koto",
  "uttara motijheel metro",
   "মেট্রোরেল ভাড়া",
   "dhaka metro fare",
   "mrt line 6 stations"
 ],
 "text": "- Dhaka Metro Rail MRT Line-6 (DMTCL, dmtcl.gov.bd): only operating metro line, 16 elevated stations Uttara North -> Uttara Center -> Uttara South -> Pallabi -> Mirpur 11 -> Mirpur 10 -> Kazipara -> Shewrapara -> Agargaon -> Bijoy Sarani -> Farmgate -> Karwan Bazar -> Shahbag -> Dhaka University -> Bangladesh Secretariat -> Motijheel. Kamalapur extension is not open yet (target reported July 2027 — CHECK OFFICIAL before travel). - Fare single journey Tk 20-100 by distance (Uttara North-Motijheel Tk 100); MRT Pass/Rapid Pass 10% discount. Fares/timings can change — CHECK OFFICIAL dmtcl.gov.bd / station fare board. Tap card in and out; keep ticket/card till exit; follow station security and do not cross yellow line before train stops.",
 "source": "DMTCL/DTCA fare chart and route via checked guides Oct 2026 (16 stations, Tk20-100, pass 10% off, Kamalapur not open); verified 2026-12-17, fare/time CHECK OFFICIAL."
},
{
 "id": "law-women-children-helpline-109-1098",
 "topic": "law",
 "keywords": [
  "নারী নির্যাতন হেল্পলাইন ১০৯",
  "বাল্যবিবাহ অভিযোগ ১০৯",
   "বাল্যবিবাহ",
   "নারী নির্যাতন",
   "শিশু নির্যাতন অভিযোগ",
  "শিশু হেল্পলাইন ১০৯৮",
  "women violence helpline 109 bangladesh",
  "child marriage report 109",
  "child helpline 1098",
  "nari nirjaton helpline 109",
  "balyo bibaho ovijog kothay",
  "shishu helpline 1098"
 ],
 "text": "- Immediate danger to life/safety: call 999 first. - 109: National Helpline Centre for preventing violence against women and children, Ministry of Women and Children Affairs; toll-free, 24/7 (started 2012 as 10921, changed to 109 in 2017). Victim, family or neighbour can call for domestic violence, dowry, sexual harassment, child marriage, custody etc.; operators advise and connect to local administration/police, hospital One-Stop Crisis Centre (OCC) and legal support; child-marriage intervention goes through UNO/local administration. - 1098: Child Helpline (Department of Social Services) for a lost/alone child, child abuse, hazardous child labour or a child at risk. - Government legal aid is a different service: 16699. Do not confuse 109 (women/children violence), 1098 (child helpline), 999 (emergency), 16699 (legal aid). - Never pay anyone who promises help after calling; these helplines are free.",
 "source": "MoWCA 109 helpline via Daily Star 12 May 2024 + 2025 supplement (toll-free 24/7, OCC, child marriage via UNO), national portal listing 109/1098, OHCHR MoWCA report (109 toll-free 24/7); verified 2026-12-18."
},
{
 "id": "gov-bangladesh-post-ems-tracking",
 "topic": "gov",
 "keywords": [
  "ডাকঘরে পার্সেল পাঠানো",
  "ইএমএস ট্র্যাকিং বাংলাদেশ পোস্ট",
  "bangladesh post ems tracking",
  "bd post parcel tracking number",
  "dakghore parcel pathabo kivabe",
  "ems tracking bd post",
  "রেজিস্টার্ড চিঠি ট্র্যাকিং"
 ],
 "text": "- Bangladesh Post (Directorate of Posts, bdpost.gov.bd) is the national postal operator: domestic letters/parcels, registered mail, Guaranteed Express Post (GEP) domestically, and international letters/parcels + EMS express abroad. - Tracking: keep the posting receipt; international/EMS items use a 13-character UPU S10 number (2 letters + 9 digits + country code; EMS starts with E, registered with R; items posted from Bangladesh end in BD, items sent TO Bangladesh keep the origin country code). Track on the official bdpost.gov.bd tracking pages (domestic item ID vs international search are separate); after an EMS item leaves Bangladesh the destination country's post usually has the latest status. An online-shop order number is NOT a postal tracking number. - Fees, weight limits, EMS destination countries and delivery times change — CHECK OFFICIAL bdpost.gov.bd or the booking post office before posting; no single delivery-time promise applies to all items. - Missing/late item: first ask the booking office with the receipt; international/EMS enquiries go to the International Postal Inquiry Centre, Dhaka (contacts on bdpost.gov.bd). Customs declaration may be needed for goods sent abroad — ask the counter. - Guard: use only bdpost.gov.bd; look-alike tracking sites are not Bangladesh Post.",
 "source": "Bangladesh Post service/tracking pages via bdpost.gov.bd summaries checked 2026-12-18 (EMS/GEP/registered, S10 13-char, domestic vs international tracking, Inquiry Centre); fees/times CHECK OFFICIAL."
},
{
 "id": "jobs-ntrca-teacher-registration",
 "topic": "jobs",
 "keywords": [
  "এনটিআরসিএ শিক্ষক নিবন্ধন",
  "বেসরকারি স্কুলে শিক্ষক হতে চাই",
  "ntrca teacher registration exam",
  "non government teacher job bangladesh",
  "ntrca nibondhon porikkha",
  "besorkari school e shikkhok hobo kivabe",
  "শিক্ষক নিবন্ধন পরীক্ষা পদ্ধতি"
 ],
 "text": "- NTRCA = Non-Government Teachers' Registration and Certification Authority (বেসরকারি শিক্ষক নিবন্ধন ও প্রত্যয়ন কর্তৃপক্ষ), statutory body under Ministry of Education (NTRCA Act 2005), official site ntrca.gov.bd, application portal ntrca.teletalk.com.bd. - Two separate steps: (1) pass the teacher registration exam and get the certificate, (2) then apply in NTRCA recruitment (mass) circulars for actual vacant posts in non-government schools/colleges/madrasas — registration alone is NOT a job/appointment. Levels: school (assistant teacher class 6-10), school-2 (trade instructor/junior teacher), college (lecturer/instructor). - Exam pattern in the 18th exam (2023): preliminary MCQ 100 (Bangla/English/maths/general knowledge 25 each), written 100 in own subject, viva 20. Rules were revised in 2025, so pattern/age/fee/eligibility for the next exam are only final in its official circular — CHECK OFFICIAL ntrca.gov.bd; many job sites publish guessed 19th-exam dates/fees, do not trust or pay based on them. - Apply online only through the Teletalk portal when a circular is open, fee by Teletalk SMS as the circular says; name/date of birth/parents' names must match SSC certificate. Never pay any person/agent for registration or recommendation — that is fraud.",
 "source": "ntrca.gov.bd structure via checked Dec 2026 guides (Act 2005, two-step registration then recruitment, 18th exam pattern, 2025 rules revision, no confirmed 19th date/fee); verified 2026-12-18, circular CHECK OFFICIAL."
},
{
 "id": "transport-hsia-dhaka-airport",
 "topic": "transport",
 "keywords": [
  "ঢাকা বিমানবন্দর হটলাইন",
  "হযরত শাহজালাল বিমানবন্দর তথ্য",
  "dhaka airport hotline 13600",
  "hazrat shahjalal airport code dac",
  "dhaka bimanbondor hotline number",
  "airport flight schedule check dhaka"
 ],
 "text": "- Hazrat Shahjalal International Airport (HSIA), Kurmitola, Dhaka-1229, about 18 km north of Dhaka zero point; IATA code DAC, ICAO VGHS; operated by Civil Aviation Authority of Bangladesh (CAAB). Renamed Hazrat Shahjalal in 2010. - Official passenger portal hsia.gov.bd and 24/7 call centre 13600 / 09614-013600 (Bangla+English) for flight schedule, check-in and service information; email info@hsia.gov.bd. Always confirm flight time/terminal with your airline and hsia.gov.bd before travel — terminal arrangements change (Terminal-3 status CHECK OFFICIAL, do not rely on old news). - Facilities reported by CAAB: free luggage trolleys, wheelchair help, first aid, banking/foreign-exchange booths, duty-free, free Wi-Fi, flight information displays, luggage wrapping, paid parking (fees change — CHECK OFFICIAL). - Safety: arrive early as airline advises, carry passport/ticket (international) or photo ID (domestic), never carry another person's bag, never pay strangers for 'airport help'; use official taxi/ride counters and keep valuables with you.",
 "source": "CAAB new.caab.gov.bd airport page (Kurmitola 18km, DAC/VGHS, facilities) + hsia.gov.bd (portal, 13600/09614-013600, info@hsia.gov.bd); verified 2026-12-18, terminal/fees CHECK OFFICIAL."
},
{
 "id": "edu-bangladesh-open-university-bou",
 "topic": "education",
 "keywords": [
  "বাংলাদেশ উন্মুক্ত বিশ্ববিদ্যালয় ভর্তি",
  "বাউবি এসএসসি এইচএসসি ভর্তি",
   "বাউবি",
   "বাউবি ভর্তি",
   "বাউবি এসএসসি",
   "বাউবি এইচএসসি",
   "উন্মুক্ত বিশ্ববিদ্যালয়",
  "bangladesh open university admission",
  "bou ssc hsc ba bss admission",
  "unmukto bishwabidyaloy vorti",
  "bou osaps apply online"
 ],
 "text": "- Bangladesh Open University (BOU, বাংলাদেশ উন্মুক্ত বিশ্ববিদ্যালয়, bou.ac.bd) is the public distance-learning university for learners who cannot attend regular classes (job holders, homemakers, dropouts restarting study). - Programmes include SSC and HSC programmes, 3-year BA/BSS, BA/BSS Honours, BBA, BEd and postgraduate/professional programmes; each programme has its own circular, eligibility (e.g. SSC programme after JSC/equivalent level, HSC after SSC, BA/BSS after HSC — exact requirement in the circular), fee and deadline. Admission is online through OSAPS (osapsnew.bou.ac.bd): choose school/programme, Apply Now, pay through the official gateway (Sonali Payment Gateway reported), keep User ID/password and payment proof. Study happens through regional/sub-regional/study centres with tutorial classes and printed/online materials. - Deadlines/fees change every session and extensions are common — CHECK OFFICIAL bou.ac.bd admission notices + OSAPS before paying; if a listing date and signed notice differ, confirm with the study centre. Guard: BOU is a real public university, but a BOU degree takes the full programme time — anyone promising a quick certificate for money is fraud.",
 "source": "bou.ac.bd admission notices (SSC/HSC/BA-BSS circulars 2026) + OSAPS portal instructions via checked guides; verified 2026-12-18, dates/fees CHECK OFFICIAL."
},
{
 "id": "health-pregnancy-antenatal-danger-signs",
 "topic": "health",
 "keywords": [
  "গর্ভাবস্থায় চেকআপ কয়বার",
  "গর্ভবতী মায়ের বিপদ চিহ্ন",
  "antenatal care how many visits pregnancy",
  "pregnancy danger signs hospital",
  "gorbhoboti mayer checkup koybar",
  "pregnancy te rokto porle ki korbo"
 ],
 "text": "- WHO antenatal care model: at least 8 contacts with a health worker during pregnancy — first within 12 weeks, then around 20, 26, 30, 34, 36, 38 and 40 weeks (more if risk/complications). In Bangladesh get check-ups at community clinic/union health & family welfare centre, upazila health complex, maternal & child welfare centre or district hospital; keep the ANC card. Visits check blood pressure, weight, baby's growth/heartbeat, blood/urine tests, anaemia; take iron-folic acid and tetanus (Td) vaccine as the health worker advises, eat varied food, plan delivery place/transport/money in advance. - Danger signs — go to hospital the same day, do not wait for next visit: vaginal bleeding (even small), fits/fainting, severe headache/blurred vision, sudden swelling of face/hands, high fever, severe belly pain, difficulty breathing, water leaking before labour, baby moving much less or not at all. Emergency: 999; health advice helpline 16263. - This is general information, not a diagnosis; every pregnancy with high blood pressure, diabetes, previous caesarean or bleeding needs doctor-led care.",
 "source": "WHO antenatal care guideline 2016 (8 contacts schedule) + danger-sign lists via checked Dec 2026 guides, Shastho Batayon 16263; verified 2026-12-18."
},
{
 "id": "health-child-nutrition-first-1000-days",
 "topic": "health",
 "keywords": [
  "শিশুর প্রথম ১০০০ দিন পুষ্টি",
  "ছয় মাস শুধু বুকের দুধ",
  "first 1000 days child nutrition",
  "exclusive breastfeeding six months",
  "shishur prothom khabar choy mash",
  "buke dudh koy mash khawabo"
 ],
 "text": "- First 1000 days = conception to child's 2nd birthday, the critical window for brain/body growth; poor nutrition then causes stunting that is hard to reverse later. - Breastfeeding: start within 1 hour of birth (colostrum/shal dudh is valuable, do not throw away); exclusive breastfeeding for first 6 months means only breast milk — no water, honey, formula or other food unless a doctor says so. Continue breastfeeding to 2 years or beyond. - From 6 months add complementary food along with breast milk: soft mashed family foods, gradually thicker/more; include egg, fish/meat/liver, milk products, lentils, vegetables/fruit and a little oil; feed responsively, wash hands with soap before preparing/feeding, use clean water. Amount/frequency rises with age (about half a 250ml bowl twice + snacks at 6-8 months, more by 12-23 months — follow health worker's chart). - Mother's nutrition in pregnancy and adolescent girls' nutrition are part of the same 1000 days. If child is not gaining weight, very thin, swollen feet, or not eating — go to community clinic/upazila health complex; advice 16263. Guard: expensive formula/tinned food is not better than breast milk + home food.",
 "source": "UNICEF/WHO infant & young child feeding + NIPORT/Alive & Thrive Bangladesh 1000-days booklet (1hr initiation, 6mo exclusive, complementary from 6mo, bowl amounts); verified 2026-12-18."
},
{
 "id": "money-bank-dps-fdr-basics",
 "topic": "money",
 "keywords": [
  "ডিপিএস আর এফডিআর পার্থক্য",
  "ব্যাংকে ডিপিএস খুলব",
  "dps fdr difference bangladesh bank",
  "fixed deposit vs dps",
  "dps khulbo naki fdr korbo",
  "bank dps munafa koto"
 ],
 "text": "- DPS (Deposit Pension Scheme): save a fixed instalment every month for a chosen term (often 3/5/10 years); at maturity you get instalments + interest/profit together. Each instalment earns only from when it is paid, so DPS return is not the same as FDR at the same rate. - FDR (Fixed Deposit Receipt): one lump sum kept for a fixed term (e.g. 3/6/12 months or longer) at the rate agreed on opening day; whole amount earns from day one. Islamic banks offer profit-sharing versions instead of interest. - Rates differ by bank/term and change often — never quote a rate as current; ask 2-3 licensed banks for written rate, early-withdrawal/encashment rules, missed-instalment penalty (DPS), renewal terms and charges before opening. Interest/profit is taxed at source (reported 10% for individuals with proof of tax return, higher without — CHECK current tax rules/bank), excise duty may apply by balance. Large deposits may need e-TIN/proof of return submission (PSR) — ask the bank. Deposit protection covers only a limited amount per depositor per bank (reported Tk 2 lakh under Deposit Protection Act 2026 — CHECK OFFICIAL Bangladesh Bank bb.org.bd). - Guard: open/pay only at bank branch or bank's own app; a DPS/FDR is a bank deposit, not Sanchayapatra (government savings) and not a share/mutual fund; guaranteed-double schemes outside licensed banks are fraud risk. General information, not personal financial advice.",
 "source": "Bangladesh Bank bb.org.bd deposit/agent-banking publications (DPS/FDR account types) + checked Dec 2026 guides on tax/protection (marked CHECK); verified 2026-12-18, rates CHECK bank."
},
{
 "id": "tech-google-account-recovery",
 "topic": "tech",
 "keywords": [
  "জিমেইল পাসওয়ার্ড ভুলে গেছি",
   "জিমেইল পাসওয়ার্ড",
   "গুগল অ্যাকাউন্ট হ্যাক",
  "গুগল অ্যাকাউন্ট ফিরে পাবো",
  "gmail password forgot recovery",
  "google account recover hacked",
  "gmail password vule gechi ki korbo",
  "google account hack hole ki korbo"
 ],
 "text": "- Forgotten password / locked out: use only Google's official recovery page accounts.google.com/signin/recovery (g.co/recover). Enter email/phone, answer questions as accurately as possible (last remembered password, code to recovery phone/email or signed-in device); choose 'Try another way' if one option is unavailable. Best chance: familiar device/browser/location previously used with the account. - Lost 2-Step phone: use backup code (8-digit, single use), another signed-in phone, authenticator/passkey/security key via 'Try another way'; with no backup, recovery can take 3-5 business days for Google to verify. Recently changed recovery phone/email can take up to 7 days to take effect. - Google does NOT offer phone support for free-account sign-in and does not work with any outside recovery service — anyone asking money/password/code to 'recover' your Gmail is a scam. Never enter password/codes anywhere except accounts.google.com. - After getting back in: change password, turn on 2-Step Verification, save backup codes offline, update recovery phone/email, check/remove unknown devices. Prevention now: recovery phone+email updated, 2-Step on, backup codes saved.",
 "source": "Google Account Help recovery/2-Step pages via checked Nov-Dec 2026 guides (official recovery URL, Try another way, 3-5 days, 7-day recovery-info change, no phone support); verified 2026-12-18."
},
{
 "id": "science-water-cycle",
 "topic": "science",
 "keywords": [
  "পানি চক্র কাকে বলে",
  "বৃষ্টি কীভাবে হয় পানি চক্র",
  "water cycle evaporation condensation",
  "how rain forms water cycle",
  "pani chokro kake bole",
  "brishti kivabe hoy biggan"
 ],
 "text": "- Water cycle (পানি চক্র / hydrologic cycle): water continuously moves between Earth surface and atmosphere, powered by the Sun. Steps: (1) Evaporation — sun heats oceans/lakes/rivers/soil, liquid water becomes water vapour; plants also release vapour (transpiration). (2) Condensation — vapour rises, cools, turns back into tiny liquid droplets/ice crystals forming clouds. (3) Precipitation — droplets grow heavy and fall as rain (or snow/sleet/hail in cold places). (4) Collection/runoff/infiltration — rain flows to rivers/lakes/ocean, some soaks into soil/groundwater, then cycle repeats. - Same water is recycled; ocean holds about 97% of Earth's water, most evaporation is from oceans. Guard: clouds are not smoke/steam from factories; rain needs condensation + droplets growing large enough to fall — vapour alone is invisible.",
 "source": "NASA GPM/Climate Kids water cycle pages gpm.nasa.gov + climatekids.nasa.gov (evaporation/transpiration/condensation/precipitation, 97% ocean); verified 2026-12-18."
},
{
 "id": "agriculture-poultry-ranikhet-vaccination",
 "topic": "agriculture",
 "keywords": [
  "দেশি মুরগির রানীক্ষেত টিকা",
  "মুরগির বাচ্চার টিকা সূচি",
  "ranikhet vaccine deshi chicken",
  "newcastle disease poultry vaccine bangladesh",
  "deshi murgi ranikhet tika kokhon",
  "murgi hothat more gele ki korbo"
 ],
 "text": "- Ranikhet (Newcastle disease) is a major killer of backyard deshi chickens; vaccination through Department of Livestock Services (DLS, dls.gov.bd) / upazila livestock office is the main protection. Two DLS vaccines commonly used: BCRDV for baby chicks (eye/nose drop, first days of life with booster a few weeks later) and RDV injection for older/growing/adult birds (trained vaccinator, periodic boosters). Exact age/dose/interval and current stock/price: ask upazila livestock office or registered veterinarian — do not copy a random Facebook schedule, and keep vaccine cold-chain as instructed (warm/broken cold chain = vaccine may not work). - Biosecurity: keep new/sick birds separate, clean water/feed, limit visitors from other poultry, bury/burn dead birds safely away from flock/water, wash hands after handling sick birds. - Sudden many deaths, twisted neck, green diarrhoea, drop in eggs: isolate sick birds and contact upazila livestock office/vet urgently (livestock helpline 16358 reported — CHECK); do not sell/eat sick or dead birds. Fees/stock change — CHECK OFFICIAL/local office.",
 "source": "DLS/LRI Ranikhet BCRDV+RDV schedule via Bangladesh journal + checked Dec 2026 poultry guide (eye drop chicks, RDV injection older birds, upazila office); verified 2026-12-18, dose/fee CHECK local office."
},
{
 "id": "life-titas-gas-leak-complaint",
 "topic": "life",
 "keywords": [
  "তিতাস গ্যাস লিক অভিযোগ",
  "গ্যাসের গন্ধ পেলে কী করব",
  "titas gas helpline 16496",
  "gas leak smell what to do bangladesh",
  "titas gas ovijog number",
  "bashay gas leak hole ki korbo"
 ],
 "text": "- Smell gas / suspected leak: do not light matches, stove, or switch electrical items on/off in that room; if safe, close the riser/meter valve, open doors/windows for ventilation, move people out, then call from outside: Titas Gas call centre 16496 (also 09612316496 reported) or emergency 999. Titas safety notices (Mar 2026) also gave emergency leak numbers 01955-500497 to 01955-500500 — CHECK current numbers on titasgas.gov.bd. Repair only by skilled/authorised technician, never self-repair pipeline/meter. - Titas Gas (state-owned, Petrobangla) serves Dhaka metro and surrounding districts; other areas have different gas distribution companies — check which company supplies your area before calling. Bill/complaint: customer portal via titasgas.gov.bd with customer code, zone office, or 16496; keep complaint reference number. - Fraud guard: Titas warned (Jul 2026) about fake 'officers' threatening disconnection and demanding money to personal bKash — never pay personal numbers; verify dues on official portal/16496 and pay only official channels. Rates/bill rules change — CHECK OFFICIAL.",
 "source": "Titas call centre 16496 launch reports + Daily Sun 24 Mar 2026 Titas safety alert (riser valve, leak numbers) + Dec 2026 bill/fraud guides; verified 2026-12-18, numbers/rates CHECK titasgas.gov.bd."
},
{
 "id": "gov-police-clearance-certificate",
 "topic": "gov",
 "keywords": [
  "পুলিশ ক্লিয়ারেন্স ফি",
  "police clearance fee",
  "pcc fee koto",
  "police clearance certificate fee",
  "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
  "police clearance certificate bangladesh pcc",
  "police clearance kivabe pabo",
  "বিদেশের জন্য পুলিশ ক্লিয়ারেন্স"
 ],
 "text": "- Police Clearance Certificate (PCC) online portal: pcc.police.gov.bd only. Issued through this system only to Bangladeshi nationals going abroad/residing abroad and foreign nationals who returned abroad after staying in Bangladesh. For a job/work inside Bangladesh do NOT use the portal — contact district DSB office, or City Special Branch in a metropolitan area. - Conditions: passport valid minimum 3 months; present address under same Metropolitan/District police jurisdiction as permanent/emergency address in passport; if passport has no address, support present address with NID/Birth ID/ward councillor certificate attested by Class One gazetted officer. Applying from abroad: passport attested by Bangladesh High Commission there. Expatriates upload authorization letter naming collector (name + NID). - Documents: online application, attested passport bio+address pages, fee payment proof. Fee shown on portal Tk 1,500 by Treasury Challan code 1-7301-0001-2681 via Sonali Bank/Bangladesh Bank or online card + charges — CHECK OFFICIAL portal before paying, fees change (older Tk 500 is outdated). - Steps: register -> log in -> Apply -> personal details + present/permanent address -> upload scans -> review (final submission cannot be edited) -> pay fee. Certificate issues from District/Metropolitan Police of present address. Processing time not stated on portal — do not promise days, CHECK OFFICIAL. Guard: never pay a broker for PCC; apply only on pcc.police.gov.bd.",
 "source": "pcc.police.gov.bd official portal terms/how-to-apply (eligibility, documents, Tk 1,500 challan code) opened 2026-12-18; processing time/validity not on portal, omitted."
},
{
 "id": "edu-nursing-admission-bnmc",
 "topic": "education",
 "keywords": [
  "নার্সিং ভর্তি",
  "নার্সিং যোগ্যতা",
  "nursing gpa requirement",
  "bnmc nursing admission",
  "নার্সিং ভর্তি যোগ্যতা",
  "nursing admission bangladesh bnmc",
  "nursing vorti hobo kivabe",
  "বিএসসি নার্সিং ডিপ্লোমা নার্সিং"
 ],
 "text": "- Nursing courses in Bangladesh: 4-year BSc in Nursing, 3-year Diploma in Nursing Science & Midwifery, 3-year Diploma in Midwifery (female only), in government/autonomous/private institutions through one central admission process. Authorities: Bangladesh Nursing & Midwifery Council bnmc.gov.bd, Directorate General of Nursing & Midwifery dgnm.gov.bd; application bnmc.teletalk.com.bd, fee by Teletalk prepaid. - Eligibility pattern (2025-26 circular — CHECK OFFICIAL current circular, years/GPA/fees change): permanent citizen; recent SSC+HSC passing years with gap max 3 years. BSc: Science in both SSC+HSC, combined GPA at least 6.50, neither below 3.00, HSC Biology at least 2.50. Diploma courses: any group, combined GPA at least 6.00, neither below 2.50. - Admission test: separate 100-mark MCQ per course, pass 40; merit total 150 = SSC GPA x5 + HSC GPA x5 + MCQ 100. Allocation by merit + choice order. Fees/dates change every session (2025-26 reported BSc Tk 700, Diploma Tk 500) — CHECK OFFICIAL circular, never reuse old dates. Guard: old college pages show different GPA/pass marks — follow only current BNMC/DGNM circular; private tuition not fixed, ask institution in writing.",
 "source": "BNMC/DGNM 2025-26 circular reproductions cross-checked 2026-12-18 (bnmc.gov.bd, dgnm.gov.bd, bnmc.teletalk.com.bd); conflicting old BANC figures rejected, all session figures CHECK OFFICIAL."
},
{
 "id": "jobs-defence-army-navy-airforce",
 "topic": "jobs",
 "keywords": [
  "সেনাবাহিনী চাকরি",
  "সৈনিক নিয়োগ বয়স",
  "army sainik job",
  "navy sailor job",
  "air force airman job",
  "senabahini sainik",
  "সেনাবাহিনীতে চাকরি সৈনিক",
  "army navy air force job bangladesh sainik",
  "senabahini chakri kivabe pabo",
  "বিমান বাহিনী নৌবাহিনী নিয়োগ"
 ],
 "text": "- Defence entry routes: commissioned officer (cadet -> academy -> commission, ISSB assessment for shortlisted candidates in all three services) and other ranks — Army Sainik (soldier), Navy Sailor/Nabik, Air Force Airman. Official sites: army.mil.bd (join.army.mil.bd officer, sainik.teletalk.com.bd Sainik), joinnavy.navy.mil.bd, joinairforce.baf.mil.bd. Eligibility age/education/height/marital status is set in each circular — CHECK OFFICIAL circular. - Army Sainik pattern (army.mil.bd/Soldier): General Trade age 17-20, Technical 17-21, Driver 18-21; SSC GPA 3.0 (technical: SSC Vocational trade), unmarried, Bangladeshi by birth, must know swimming; register by Teletalk SMS then online for admit card. Selection: screening/documents+preliminary medical -> written (Bangla, English, Maths, GK, IQ) -> final medical -> final selection; 1 year training. - Army officer BMA Long Course pattern: age 16.5-21, unmarried, SSC+HSC GPA 4.5 each (DSSC/special courses 3.5); DSSC exists for degree holders in medical/dental/education/JAG/engineers etc. Navy/Air Force officer typically HSC Science, age about 16.5-21/22 — exact GPA/fee/dates CHECK OFFICIAL batch circular, do not hard-code. - FRAUD GUARD: recruitment is merit-based; apart from official application fee in the circular, no broker/relative can buy a place — never pay anyone money for Army/Navy/Air Force job; payment/fraud recruitment can mean dismissal at any stage. Pay only official portal/Teletalk/bank channel named in circular.",
 "source": "army.mil.bd/Soldier + army.mil.bd/Officer official pages; navy/air force official recruitment domains + circular reproductions cross-checked 2026-12-18; fees/batch figures CHECK OFFICIAL."
},
{
 "id": "bd-national-symbols-days",
 "topic": "history",
 "keywords": [
  "বাংলাদেশের জাতীয় প্রতীক ফুল ফল",
  "national symbols of bangladesh anthem flag",
  "jatiyo protik ki ki",
  "আমার সোনার বাংলা জাতীয় সংগীত পতাকা"
 ],
 "text": "- Constitution Article 4: national anthem = first ten lines of 'Amar Sonar Bangla' by Rabindranath Tagore (words+music); national flag = red circle on green background, proportion length:width 10:6; national emblem = Shapla (water lily) on water with ear of paddy each side, three connected jute leaves above and four stars. Anthem/flag/emblem order 1972. - Commonly listed national symbols: flower Shapla, fruit jackfruit (kathal), tree mango tree, fish hilsa (ilish), animal Bengal tiger, bird doel (oriental magpie-robin), game kabaddi. Guard: several of these have no single legal instrument found — present as commonly listed, do not invent declaration dates; flag designer name and anthem composition year are disputed in sources, do not state as certain. - National days: 21 February Shaheed Dibash + International Mother Language Day (1952 Language Movement, UNESCO recognition 1999); 26 March Independence Day (declared 1971); 16 December Bijoy Dibash/Victory Day (surrender in Dhaka 16 Dec 1971); Pahela Baishakh Bangla New Year (14 April). Yearly holiday list changes — CHECK OFFICIAL notification.",
 "source": "Constitution Art.4 + National Anthem/Flag/Emblem Order 1972 via bdlaws.minlaw.gov.bd; Banglapedia national days; MFA country profile; verified 2026-12-18, disputed designer/year omitted."
},
{
 "id": "tech-whatsapp-hacked-recovery",
 "topic": "tech",
 "keywords": [
  "হোয়াটসঅ্যাপ হ্যাক হয়েছে কোড",
  "whatsapp hacked registration code recovery",
  "whatsapp hack hole ki korbo",
  "হোয়াটসঅ্যাপ টু স্টেপ পিন ভুলে গেছি"
 ],
 "text": "- NEVER share WhatsApp 6-digit registration code with anyone, even friends/family. Common scam: message from a friend's hijacked account says a code was sent to you by mistake, forward it — that code registers YOUR number on attacker's phone. - Recovery = re-register your own number: SIM in your phone, Log back in > Continue, enter full international number, enter 6-digit code from SMS/call. Re-registering automatically logs out all other devices — only way to remove intruder; there is no password change that removes them. - If asked for two-step verification PIN you never set, attacker may have set it: if you had added recovery email, use Forgot PIN > Send Email reset link (CHECK in app, wording varies); without PIN/email, WhatsApp says wait 7 days and try again — intruder is still logged out once you enter SMS code. No outside service can bypass this; anyone asking money/code is scam. - After recovery: turn on Settings > Account > Two-step verification with email you control, check Linked devices and log out unknown ones, warn friends/family about impersonation. Recover before reporting your own account (reporting may get it banned). WhatsApp cannot tell who accessed it; past chats are end-to-end encrypted on your device.",
 "source": "WhatsApp Help Center faq.whatsapp.com/1131652977717250 official compromised-account recovery opened 2026-12-18; email-reset steps secondary, marked CHECK."
},
{
 "id": "health-blood-donation-bd",
 "topic": "health",
 "keywords": [
  "রক্তদান কে করতে পারবে বয়স ওজন",
  "blood donation bangladesh who can donate",
  "rokto dan korte parbo ki",
  "রক্ত দিলে ক্ষতি হয় কি"
 ],
 "text": "- Who can usually donate whole blood: age 18-65 by WHO (Bangladeshi centres commonly 18-60, CHECK centre), weight at least 50 kg (some centres 45 kg for smaller volume, CHECK), good health on the day — cannot donate with cold/flu/sore throat/infection. Centre tests haemoglobin and makes final decision; thresholds vary (WHO >=12.0 g/dL female, >=13.0 male; some BD sources 12.5) so do not self-certify. - How often (BD centre practice): men every 3 months, women every 4 months for whole blood; follow centre advice. Deferrals include recent tattoo/piercing (WHO 6 months), major dental work, pregnancy/breastfeeding period, recent illness/medicines — tell staff honestly about medicines, illness, pregnancy, recent donation/tattoo. - Where: treating hospital blood bank first, Bangladesh Red Crescent blood centres, Sandhani (medical college units), Badhan (university donors), Quantum Foundation blood services; confirm group stock/procedure before travelling, contacts/stock change CHECK. - Safety: licensed centre uses sterile single-use equipment and screens donated blood — you cannot catch infection from donating at a proper centre. Never buy/sell blood through unknown brokers; use hospital/voluntary organisation channels. Guard: donation does not 'purify blood' or cure disease.",
 "source": "WHO who-can-give-blood page opened 2026-12-18 + bdnews24/MediaBangladesh BD centre practice (Red Crescent/Sandhani/Badhan, 3/4-month interval); ranges marked CHECK centre."
},
{
 "id": "health-tb-jokkha-dots",
 "topic": "health",
 "keywords": [
  "jokkha treatment",
  "jokkha kashi",
  "tb kashi dui soptaho",
  "যক্ষ্মা কাশি",
  "যক্ষ্মা লক্ষণ চিকিৎসা ফ্রি",
  "tb tuberculosis treatment bangladesh dots",
  "jokkha hole ki korbo kashi",
  "দুই সপ্তাহের বেশি কাশি"
 ],
 "text": "- TB (jokkha) is infectious, usually lungs, spreads through air when patient coughs/sneezes; preventable and curable, fatal if untreated (WHO). Symptoms: prolonged cough (sometimes blood), chest pain, weakness, fatigue, weight loss, fever, night sweats, loss of appetite. Cough 2 weeks or more = get tested for TB, do not keep taking cough syrup/antibiotics repeatedly. - In Bangladesh TB diagnosis and treatment are FREE under National TB Control Programme (NTP), DGHS: go to government health facility/upazila health complex/district or chest disease hospital/DOTS centre and ask to be linked with NTP (ntp.gov.bd). Tests may include sputum exam, rapid molecular GeneXpert test, chest X-ray — centre decides, CHECK local availability. - Treatment: special antibiotics daily for 4-6 months (WHO); Bangladesh standard new drug-sensitive course is 6-month DOTS with health-worker support. Drug-resistant TB needs longer specialised treatment, also under national programme. - NEVER stop medicine early because you feel better: disease returns, infects others, bacteria become drug-resistant. Complete full course + follow-up tests; report side effects to doctor instead of stopping. Cover cough, mask early in treatment, ventilate rooms. General health helpline 16263 CHECK, emergency 999. This is general information, not diagnosis.",
 "source": "WHO TB fact sheet + NTP Bangladesh ntp.gov.bd/faq official opened 2026-12-18 (outdated 9-month FAQ figure rejected, WHO 4-6mo/BD 6mo DOTS used)."
},
{
 "id": "life-lpg-cylinder-safety",
 "topic": "life",
 "keywords": [
  "এলপিজি সিলিন্ডার নিরাপত্তা লিক",
  "lpg cylinder safety leak soap test",
  "gas cylinder leak hole ki korbo",
  "সিলিন্ডার গ্যাসের গন্ধ"
 ],
 "text": "- Placement: LPG cylinder upright on flat floor, well-ventilated place, away from sunlight/heat/flames; never on side/upside down, never dragged/rolled, not in closed unventilated cabinet. LPG is heavier than air and settles near floor, so low ventilation matters. Safety cap on when not connected; check rubber O-ring in valve. - Regulator/hose: compatible regulator fitted firmly, buy only from authorised distributor; turn off regulator/valve after cooking and overnight/leaving home, not just stove knob. Replace hose/regulator if cracked/hardened/damaged/leaking or past printed expiry (CHECK date on hose/regulator/cylinder collar); refuse dented/rusted/expired/gas-smelling cylinder. - Leak check ONLY with soap water: apply soapy water on valve/regulator joint/hose connections, bubbles = leak. NEVER check with match/lighter/candle. - Smell gas: do not operate electrical switches/appliances, do not light anything, turn off regulator/burner if safe, open doors/windows, move people outside; if smell strong/leak cannot stop, evacuate and call distributor or emergency 999 (Fire Service hotline 16163 reported, CHECK). Do not move a burning/strongly leaking cylinder if unsafe. LPG price changes monthly, CHECK OFFICIAL.",
 "source": "Dept of Explosives precautions via BSS/Financial Express + Daily Star/UNB LPG safety + United Aygaz BD safety page, cross-checked 2026-12-18; hose interval/company hotlines CHECK."
},
{
 "id": "transport-brta-vehicle-papers",
 "topic": "transport",
 "keywords": [
  "মোটরসাইকেল রেজিস্ট্রেশন",
  "বাইক রেজিস্ট্রেশন কাগজ",
  "motorcycle registration brta",
  "bike registration papers",
  "মোটরসাইকেল রেজিস্ট্রেশন বিআরটিএ কাগজ",
  "brta vehicle registration tax token fitness",
  "bike registration korte ki lage",
  "গাড়ির ফিটনেস ট্যাক্স টোকেন"
 ],
 "text": "- Do not mix up papers: Registration certificate (digital/smart card, old blue book) = vehicle + owner record. Tax token = proof motor-vehicle tax paid, renewed after paying prescribed fee. Fitness certificate = vehicle inspected and roadworthy, renewal needs physical inspection at BRTA circle office. Driving licence = authorises the DRIVER, not vehicle; learner licence is practice only, then written/oral/practical test + biometrics for smart-card licence. Driving without/expired tax token or fitness is an offence under Road Transport Act 2018. - Official portal: BRTA Service Portal bsp.brta.gov.bd for applications/fees/fee calculator/fitness appointment; brta.gov.bd for notices. Check domain exactly before login/payment, look-alike sites exist. - New motorcycle registration typical documents: dealer sales receipt/invoice, gate pass/delivery challan, customs or local assembly papers, VAT invoice, attested NID, e-TIN, photos, address proof, signed application, fee receipt, vehicle presented for chassis/engine verification. Fitness renewal: application, fee receipt, original fitness, attested tax token copy, TIN/AIT papers where applicable. - ALL fees/validity periods CHECK OFFICIAL on BSP fee calculator — secondary sites conflict, never quote a registration/fitness fee as current. Processing-time claims unverified, do not promise.",
 "source": "bsp.brta.gov.bd/brta.gov.bd official portal role + Road Transport Act 2018 summaries + dealer/BRTA document checklists cross-checked 2026-12-18; all fees CHECK OFFICIAL, none stored."
},
{
 "id": "money-bank-loan-cib",
 "topic": "money",
 "keywords": [
  "cib report loan",
  "bank loan rejected cib",
  "লোন বাতিল সিআইবি",
  "cib kharap loan",
  "সিআইবি রিপোর্ট ব্যাংক লোন",
  "cib report bangladesh bank loan rejected",
  "bank loan pabo na keno cib",
  "ব্যাংক ঋণ নিতে কী লাগে"
 ],
 "text": "- CIB = Credit Information Bureau of Bangladesh Bank (bb.org.bd), collects credit information including credit cards, positive+negative, from all scheduled banks and NBFIs, and supplies reports to lenders for loan/card decisions. It is not a public credit score anyone can look up; it shows facilities elsewhere, outstanding/overdue, repayment/classification status and guarantor exposure, with 2 years history. - Loan rejection common reasons: classified/overdue loan in CIB (including being guarantor of defaulter), unprovable/unstable income, too many instalments vs income, incomplete/mismatched documents, weak cash flow/bank activity, disputed collateral. Clean CIB does not guarantee loan. - Documents banks commonly ask (varies, CHECK bank): NID, photos, e-TIN, bank statements, address proof; salaried: salary certificate/pay slips, appointment letter/ID; business: updated trade licence, business statements, financial statements, TIN/BIN. Proof of tax return submission may be required above threshold — CHECK bank, figures conflict. - Wrong CIB record: start with reporting bank/NBFI branch with proof (closure letter/receipts/statements), then its complaint cell, then Bangladesh Bank customer protection (16236 reported, CHECK). Interest/processing/early-settlement fees vary — get Schedule of Charges + sanction letter in writing, CHECK OFFICIAL. Fraud guard: advance money to 'arrange' loan or unauthorised loan apps demanding payment/contacts/photos = fraud; never share PIN/OTP; verify lender authorised by Bangladesh Bank. General information, not personal financial advice.",
 "source": "Bangladesh Bank official CIB department page bb.org.bd opened 2026-12-18 + consistent secondary loan-document guides; rates/thresholds CHECK, none stored."
},
{
 "id": "agriculture-homestead-vegetable",
 "topic": "agriculture",
 "keywords": [
  "বাড়িতে সবজি চাষ কোন মৌসুমে",
  "homestead vegetable gardening bangladesh season",
  "bashay shobji chash korbo",
  "শীতকালীন সবজি বীজ"
 ],
 "text": "- Homestead vegetable gardening: grow on unused homestead land for family food/nutrition with family labour and organic waste as manure; use sunny beds, fence/trellis (bitter gourd, yardlong bean, gourds, country bean), roof (bottle/ash gourd), boundary (papaya, drumstick), marshy corner (kachu/aroid), partial shade (ginger, turmeric). Practical: high land not waterlogged, raised beds about 1m wide with drains, bamboo fence against cattle/goats/poultry, quality seed in season, weeding/watering/mulch. - Seasons: Rabi winter (about Nov-Mar/Apr) widest choice — tomato, cauliflower, cabbage, carrot, radish, bean, broccoli, potato, leafy shak. Kharif-1 (late Mar-May): okra, bitter gourd, pointed gourd, yardlong bean, brinjal, chilli, red amaranth, water spinach. Kharif-2 monsoon (May-Oct): ridge/snake/sponge gourd, sweet pumpkin, ash gourd, taro, Malabar spinach. Brinjal/pumpkin/okra/red amaranth most of year. Exact sowing month varies by district/variety — check upazila DAE office/Agriculture Information Service calendar. - Seed: BADC (badc.gov.bd) produces/distributes quality vegetable seed; BARI develops varieties; DAE upazila office gives local advice. Buy labelled seed with variety+season, keep packet. - Pest IPM: cultural/mechanical/biological first, pesticide last resort by label+DAE advice; remove infested shoots/fruits and diseased leaves, rotate crops, pheromone/yellow sticky traps, neem-based options per DAE package. Do not use random spray doses from social media; wash vegetables before eating.",
 "source": "FAO/DAE homestead guideline + DAE IPM plan (gov.bd) + BARI homestead model + BADC role, cross-checked 2026-12-18; doses/prices omitted CHECK local DAE."
},
{
 "id": "study-ssc-percentage-profit-interest",
 "topic": "study",
 "keywords": [
  "shotkora onko",
  "labh khoti formula",
  "percentage profit formula",
  "সরল মুনাফা অঙ্ক",
  "শতকরা লাভ ক্ষতি সরল মুনাফা অঙ্ক",
  "ssc percentage profit loss simple interest formula",
  "shotkora labh khoti onko",
  "সরল মুনাফার সূত্র"
 ],
 "text": "- Percentage means per hundred: part = whole x rate / 100; rate% = (part/whole) x 100. Example: 15% of Tk 800 = 800x15/100 = Tk 120. Percentage increase/decrease = (change/original) x 100 — base is ORIGINAL value, not new value. - Profit = Selling Price - Cost Price (SP>CP); Loss = CP - SP (SP<CP). Profit% = (Profit/CP) x 100; Loss% = (Loss/CP) x 100 — always on COST price (discount is on marked price, different). SP at profit r%: CP x (1+r/100); at loss r%: CP x (1-r/100). Example: CP Tk 500, SP Tk 600, profit 100, profit% = 100/500x100 = 20%. CP 500 SP 450 loss% = 10%. - Simple interest/profit: I = P x R x T / 100 (P principal, R % per year, T years); Amount A = P+I. Convert months to years (months/12) first. Example: P Tk 10,000, R 8%, T 3 years, I = 10000x8x3/100 = Tk 2,400, amount Tk 12,400. - Common mistakes: profit% on selling price, months used directly as T, percentage change on new value. Standard math consistent with NCTB Class 9-10 Mathematics; chapter/marks weight CHECK current NCTB book.",
 "source": "NCTB Classes 9-10 Mathematics content (percentage/profit/simple profit) + standard formula summaries, examples computed/checked 2026-12-18."
},
{
 "id": "life-prepaid-meter-recharge",
 "topic": "life",
 "keywords": [
  "প্রিপেইড মিটার রিচার্জ",
  "prepaid meter recharge token",
  "prepaid meter e taka dhukabo",
  "ডেসকো প্রিপেইড মিটার ব্যালেন্স",
  "desco dpdc prepaid meter balance",
  "prepaid meter token ashe nai"
 ],
 "text": "- Prepaid electricity: pay first, balance drains as you use. Recharge via bKash/Nagad/Rocket/bank app Pay Bill > Electricity > your company prepaid biller (DESCO/DPDC/BPDB/BREB Palli Bidyut/NESCO/WZPDCL), enter meter number (DESCO: account number), contact mobile, amount, PIN. Check number/name before confirming. - Keypad meter: 20-digit token by SMS/app, type on keypad + Enter. Smart/AMI/online meter: recharge updates automatically, nothing to type. Token not arrived: check SMS/app history/transaction ID, wait a bit, then call company — do not pay again blindly. - Balance/emergency codes depend on meter BRAND/model, not only company (e.g. some Hexing 801 balance) — use code sheet with meter or ask company; do not try random codes. Charges/minimum recharge change — CHECK OFFICIAL biller page. - Hotlines: DESCO 16120, DPDC 16116, BREB 16899, NESCO 16603, BPDB 16200, WZPDCL 16117, Power Division 16999. DESCO prepaid portal prepaid.desco.org.bd. Never share PIN/OTP with anyone claiming to recharge for you.",
 "source": "DESCO/DPDC/BPDB prepaid guidance + bdnews24 DESCO notice (16120/16999, bKash/Nagad/Rocket) + bKash biller guides cross-checked 2026-12-19; charges/minimum CHECK OFFICIAL, none stored as fixed."
},
{
 "id": "health-rabies-dog-bite",
 "topic": "health",
 "keywords": [
  "kukur kamrale tika kothay dibo",
  "kukur kamor tika kothay",
  "কুকুর কামড়ালে কী করব",
  "dog bite rabies vaccine",
  "kukur kamrale tika",
  "জলাতঙ্ক টিকা কুকুর কামড়",
  "rabies vaccine after dog bite bangladesh",
  "বিড়াল কামড় জলাতঙ্ক"
 ],
 "text": "- Dog/cat/other mammal bite or scratch breaking skin: wash wound immediately with soap + running water for 15 minutes, then antiseptic (povidone-iodine/alcohol) if available. Do NOT apply chilli, lime, herbs, or tight bandage; do not delay for home remedies. - Go same day to nearest govt hospital/upazila health complex for rabies post-exposure vaccine assessment. WHO categories: I touching/lick on intact skin = no vaccine; II minor scratch/abrasion without bleeding = vaccine; III bite/scratch breaking skin, lick on broken skin/mucosa = vaccine + rabies immunoglobulin if doctor decides. Doctor decides schedule — complete all doses on dates given, keep card. - Even if bite was days/weeks ago, still go — PEP can still help before symptoms. Once rabies symptoms start it is almost always fatal, so never wait to see if animal dies. Observe animal from safe distance if possible, do not kill/handle it yourself; inform local livestock/veterinary office. - Child bitten, face/hand/genital/deep wound, heavy bleeding, or immunocompromised: urgent hospital, call 999 if emergency. Tetanus/antibiotic only if doctor advises. Vaccine availability/price CHECK hospital — govt facilities usually provide PEP, do not buy from unknown seller.",
 "source": "WHO rabies PEP guidance (15-min washing, categories I-III, vaccine+RIG) via WHO/MSF clinical summaries checked 2026-12-19; Bangladesh facility availability CHECK local hospital."
},
{
 "id": "law-dowry-prohibition-2018",
 "topic": "law",
 "keywords": [
  "যৌতুক আইন শাস্তি",
  "dowry prohibition act bangladesh punishment",
  "joutuk chaile mamla",
  "যৌতুক দাবি করলে কী হবে",
  "dowry case bangladesh 2018"
 ],
 "text": "- Dowry Prohibition Act 2018 (Act XXXIX of 2018): dowry = money/goods/property demanded directly/indirectly as condition for marriage or continuing marriage, before/at/during marriage. Demanding dowry (sec 3) and giving/taking/abetting/agreeing (sec 4) are offences: imprisonment 1-5 years, or fine up to Tk 50,000, or both. Agreement to give/take dowry is void (sec 5). Knowingly false case to harm (sec 6): up to 5 years / Tk 50,000 / both. Offences cognizable, non-bailable, compoundable (sec 7). - Dowry-related violence is far more serious under Women and Children Repression Prevention Act 2000 sec 11 (hurt/grievous hurt/attempt/death — up to life/death for death). Mahr/dower owed to wife is NOT dowry — do not mix up. - If dowry demanded/abuse: safety first, call 999 in danger, women/children helpline 109, legal aid 16699; keep messages/recordings/witness names safely, talk to lawyer/district legal aid office. Procedure/mediation rules can change — CHECK current law with lawyer. General information, not legal advice.",
 "source": "Dowry Prohibition Act 2018 gazette text secs 2-7 + BSS 6 Sep 2026 summary incl. 2000 Act sec 11, checked 2026-12-19."
},
{
 "id": "gov-rjsc-company-registration",
 "topic": "gov",
 "keywords": [
  "কোম্পানি রেজিস্ট্রেশন আরজেএসসি",
  "rjsc company registration bangladesh",
  "company khulte ki lage rjsc",
  "নেম ক্লিয়ারেন্স কোম্পানি",
  "private limited company registration bd"
 ],
 "text": "- Private limited company in Bangladesh registers with RJSC (Registrar of Joint Stock Companies and Firms) under Companies Act 1994. Since 12 Nov 2026 applications go through eBRS portal ebrs.rjsc.gov.bd — name clearance is compulsory first step for every company. - Broad steps: create eBRS account (NID/passport, email, mobile, OTP) > name search + name clearance application (Tk 500 + 15% VAT = Tk 575 per name reported, valid 30 days — CHECK OFFICIAL fee calculator) > Memorandum/Articles + forms (I, VI, IX, X, XII for private company) with director/shareholder NID, e-TIN, registered office address > online consent/OTP of shareholders/witnesses > pay fees online (depends on authorised capital, stamp duty is large part; about Tk 16,000 govt cost at Tk 10 lakh authorised capital reported Dec 2026 — CHECK calculator, never quote as fixed) > approval, digitally signed certificate of incorporation. - Trade licence (city corporation/union) is separate from RJSC company registration — a shop may need trade licence without being a company; company also needs trade licence, e-TIN, bank account, annual returns/tax filings. Do not pay broker to personal account; pay only portal challan. Lawyer/company secretary help is common for MoA/AoA. Fees/timelines CHECK OFFICIAL ebrs.rjsc.gov.bd.",
 "source": "RJSC eBRS launch reports + law-firm guides reading eBRS fee schedule/manual (name clearance Tk 575, forms, 12 Nov 2026) cross-checked 2026-12-19; fees CHECK OFFICIAL calculator."
},
{
 "id": "edu-national-university-honours",
 "topic": "education",
 "keywords": [
  "জাতীয় বিশ্ববিদ্যালয় অনার্স ভর্তি",
  "জাতীয় বিশ্ববিদ্যালয় অনার্স ভর্তি আবেদন",
  "জাতীয় বিশ্ববিদ্যালয়ে অনার্স",
  "national university honours admission nu",
  "nu honours vorti abedon",
  "জাতীয় বিশ্ববিদ্যালয় ভর্তি পরীক্ষা",
  "nu admission test 100 marks"
 ],
 "text": "- National University (NU) honours = 4-year degree at affiliated govt/private colleges across Bangladesh; apply only at nu.ac.bd/admissions (Honours tab), read that session's guideline/circular PDF first — eligibility, dates, fee change every session, CHECK OFFICIAL. - 2025-26 pattern (example, not promise for next session): online preliminary application, fee Tk 1,000 paid to chosen college by mobile banking/direct by deadline, college confirms online; admission test returned — 100-mark MCQ in 1 hour by HSC stream (Humanities/Science/Business), merit total 200 (test 100 + SSC GPA 40% + HSC GPA 60% reported). Separate subject/college merit lists, release slips for unfilled seats, dual admission not allowed (cancel old admission by deadline or both may cancel). - Steps: nu.ac.bd/admissions > Honours > Apply, enter SSC/HSC roll/board/year/registration exactly, choose college/subject carefully, upload photo as circular says, print/save form + Application ID/PIN, pay fee to college, check merit list on site/SMS format in notice. Never pay anyone outside college/portal for a seat; fake NU sites exist — check nu.ac.bd domain. Degree Pass/Masters are separate tabs/circulars, do not mix up.",
 "source": "nu.ac.bd official 2025-26 honours notices (fee Tk 1,000, nu.ac.bd/admissions) + Prothom Alo 1 Feb 2026 test pattern (100 MCQ, 200 merit), checked 2026-12-19; next session CHECK OFFICIAL."
},
{
 "id": "agriculture-jute-cultivation",
 "topic": "agriculture",
 "keywords": [
  "পাট চাষ",
  "পাট বপন",
  "পাট কাটা",
  "পাট চাষ কখন বুনতে হয়",
  "পাট চাষ বপন কাটা",
  "পাট বুনতে হয় কখন",
  "jute cultivation bangladesh sowing harvest",
  "pat chash kokhon bunbo",
  "পাট পচানো জাগ দেওয়া",
  "tossa white jute difference"
 ],
 "text": "- Jute (pat), golden fibre: two types — white/deshi jute (Corchorus capsularis) and tossa jute (Corchorus olitorius). Warm humid climate, fertile loam; jute land often goes to Aman rice after harvest. - Sowing: white about Mar-Apr, tossa about Apr-May (varies north-south/variety 15-30 days). Harvest: white Jul-Aug, tossa Aug-Sep, roughly 110-120 days / around flowering for fibre quality — too early less fibre, too late coarse/dark fibre. Seed rate/spacing/fertiliser dose depend on variety/method/soil — take from upazila DAE office / BJRI variety sheet, do not copy random dose. Line sowing makes weeding/thinning easier than broadcasting. - Retting (jag deoa): bundles soaked in clean water, leaves shed first (darkens fibre if left), fibre stripped when bark loosens, washed and sun-dried. Water shortage is main problem in some areas — ribbon retting is promoted alternative, ask DAE. Do not ret in fish pond/drinking water without advice. - BJRI (Bangladesh Jute Research Institute) develops varieties; DAE upazila office + Krishi call centre 16123 for local advice. Price/bale figures change — CHECK market/DAE, never promise profit.",
 "source": "BBS crop calendar + BJRI/DAE jute reports (sowing Mar-May, harvest Jul-Sep, white vs tossa) cross-checked 2026-12-19; seed/fertiliser doses omitted CHECK DAE/BJRI."
},
{
 "id": "transport-launch-ferry-safety-biwta",
 "topic": "transport",
 "keywords": [
  "লঞ্চে ভ্রমণ নিরাপত্তা",
  "launch ferry safety bangladesh biwta",
  "lonch e uthbo safety",
  "সদরঘাট লঞ্চ টিকিট",
  "biwta hotline 16113",
  "biwta hotline 16113 launch",
  "16113 launch hotline"
 ],
 "text": "- Launch/ferry safety (BIWTA/Ministry of Shipping directives): buy ticket before boarding, carry NID copy where asked, board/disembark only through terminal pontoon in order — never from small boat/trawler in mid-river or while vessel moving, never travel on rooftop or as extra passenger beyond capacity (imbalance = accident risk). Check weather before journey, avoid travel in storm/foul weather; weather info 1090. - On board: locate life jacket/lifebuoy, keep children close, keep luggage under own watch, do not eat/drink food offered by strangers (oggyan/dope gang risk), beware pickpockets. Speedboat: life jacket must, no night operation per directives. Ferry with vehicle: passengers except driver get down from bus/vehicle before boarding ferry. - Fare: approved fare chart must be displayed at terminal/vessel — overcharging complaint to BIWTA. Emergency: 999, Fire Service 102, BIWTA passenger service 16113, Coast Guard 16111, govt info 333. Schedules/fares/routes change — CHECK terminal/BIWTA biwta.gov.bd before travel, especially Eid/festival rush.",
 "source": "BIWTA 16-point Eid safety guidelines May 2026 + Ministry of Shipping 16 directives Oct 2026 (New Age/Observer), hotlines 16113/16111/999, checked 2026-12-19."
},
{
 "id": "money-cheque-dishonour-case",
 "topic": "money",
 "keywords": [
  "চেক ডিজঅনার মামলা",
  "cheque dishonour case bangladesh section 138",
  "check bounce hole mamla",
  "চেক ফেরত আসলে আইনি নোটিশ",
  "cheque dishonour notice 30 days"
 ],
 "text": "- Cheque dishonour, Negotiable Instruments Act 1881 sec 138: cheque returned unpaid for insufficient funds/exceeds arrangement. Four deadlines in order: (1) present cheque within 6 months of cheque date or validity, whichever earlier; (2) written demand notice to drawer within 30 days of receiving bank's dishonour information; (3) drawer gets 30 days from receiving notice to pay; (4) if unpaid, complaint within one month after that period (sec 141). Miss a deadline and sec 138 case can fail — see lawyer immediately, do not wait on verbal promise. - Notice served by hand with receipt, registered post with AD to usual/last known address, or publication in widely circulated Bangla national daily (sec 138(1A)). Keep cheque, bank return memo, notice copy, postal receipt/AD. - Punishment: up to 1 year imprisonment, or fine up to 3 times cheque amount, or both; realised fine up to cheque amount paid to holder. Court/mediation rules changed 2026 (amount-based court, some districts mediation first) — CHECK current position with lawyer. Appeal needs deposit at least 50% of cheque amount (sec 138A). General information, not legal advice; never take blank signed cheque as security without understanding risk.",
 "source": "bdlaws.minlaw.gov.bd NI Act 1881 secs 138/138A/141 official text + 2026 amendment summaries, checked 2026-12-19."
},
{
 "id": "jobs-bangladesh-railway",
 "topic": "jobs",
 "keywords": [
  "রেলওয়ে চাকরি বিজ্ঞপ্তি",
  "রেলওয়ে চাকরি বিজ্ঞপ্তি আবেদন",
  "বাংলাদেশ রেলওয়ে চাকরি আবেদন",
  "bangladesh railway job circular apply",
  "railway chakri abedon teletalk",
  "বাংলাদেশ রেলওয়ে নিয়োগ",
  "br teletalk railway job"
 ],
 "text": "- Bangladesh Railway jobs: circulars on official railway.gov.bd; most staff recruitment applications through Teletalk portal named in circular (often br.teletalk.com.bd) — apply only through link/portal in that circular, check domain ends teletalk.com.bd / gov.bd. Some special posts (e.g. panel lawyer) are by post/direct submission only — circular method is final. - Posts vary: station master, booking assistant, pointsman, steno/office assistant, engineers, police (RNB) etc.; qualification SSC/HSC/diploma/degree and age limit depend on post/circular (general govt age rules change) — CHECK circular for age, quota, fee, exam pattern, district eligibility. Written + viva (+ practical/physical for some posts) common. - Fraud guard: Railway never takes money for job; anyone asking taka/mobile banking for appointment, question leak, or 'confirm seat' is fraud. Keep admit card, payment SMS, application copy. Old circular screenshots circulate as new — check memo number/date/deadline on railway.gov.bd before applying/paying fee.",
 "source": "railway.gov.bd official site role + Teletalk application pattern in Railway circulars (br.teletalk.com.bd) + panel-lawyer postal circular example, checked 2026-12-19; post/age/fee CHECK circular."
},
{
 "id": "tech-mobile-number-portability-mnp",
 "topic": "tech",
 "keywords": [
  "নম্বর না বদলে অপারেটর বদল",
  "mobile number portability mnp bangladesh",
  "number rekhe sim operator change",
  "mnp korte koto taka",
  "একই নম্বর অন্য অপারেটর"
 ],
 "text": "- MNP (Mobile Number Portability): keep same 11-digit number, change operator (Grameenphone/Robi/Banglalink/Teletalk). BTRC launched Oct 2018. Number stays same, but balance/data/minutes of old operator do NOT transfer — buy new operator packages. Prefix (017/018 etc.) then shows original operator, not always current network. - How: go to customer care of operator you want to switch to, apply with fingerprint identity verification, carry NID copy; pending postpaid dues/emergency balance can block porting. New SIM activation can take up to about 72 hours. After switching, cannot switch again within 90 days (some operator guidance says 60 for GP — CHECK operator). - Cost changes with SIM tax/VAT (launch Tk 50+VAT, later total reported about Tk 450 with Tk 300 SIM tax in Mar 2026) — CHECK OFFICIAL current cost at customer care/BTRC btrc.gov.bd before deciding. bKash/Nagad/bank OTP usually keeps working on same number, but inform bank/MFS if SMS delayed after port; test OTP after activation.",
 "source": "BTRC MNP launch Oct 2018 (Daily Star/Financial Express) + Prothom Alo Mar 2026 rules/cost, checked 2026-12-19; cost CHECK OFFICIAL."
},
{
 "id": "health-vitamin-a-campaign",
 "topic": "health",
 "keywords": [
  "ভিটামিন এ ক্যাপসুল শিশু",
  "vitamin a campaign bangladesh children",
  "vitamin a plus capsule kobe",
  "শিশুকে ভিটামিন এ কখন",
  "lal nil vitamin capsule boyosh"
 ],
 "text": "- National Vitamin A Plus Campaign: children 6-59 months get vitamin A capsule free, usually twice a year, organised by Institute of Public Health Nutrition (IPHN) under Health Ministry. Age dose colour: 6-11 months blue capsule, 12-59 months red capsule. Helps prevent night blindness/eye damage and supports immunity — it is not a vaccine and does not replace EPI vaccines or food. - 2026 example: second round 30 Dec 2026 nationwide (announced 12 Dec 2026); first round 28 Jun 2026. Dates change every round — CHECK OFFICIAL IPHN/DGHS notice and local community clinic/union health centre for date/centre before going. - Take child to campaign centre on announced day, tell worker child's exact age and if capsule already taken this round (do not double dose), if child is seriously ill ask health worker/doctor first. Never pay anyone for campaign capsule; do not buy high-dose vitamin A from shop and give without doctor advice (excess vitamin A harmful).",
 "source": "IPHN notice via BSS/TBS/bdnews24 Dec 2026 (30 Dec 2026, 6-59 months, blue 6-11/red 12-59), checked 2026-12-19; future dates CHECK OFFICIAL."
},
{
 "id": "science-human-heart-circulation",
 "topic": "science",
 "keywords": [
  "মানব হৃৎপিণ্ড চার প্রকোষ্ঠ",
  "human heart four chambers circulation",
  "hridpindo kivabe kaj kore",
  "রক্ত সংবহন হৃৎপিণ্ড অলিন্দ নিলয়",
  "heart atrium ventricle ssc"
 ],
 "text": "- Human heart: muscular pump, about fist-size, between lungs slightly left of centre behind breastbone. Four chambers: upper two atria (alinda, receive blood), lower two ventricles (niloy, pump blood out; left ventricle wall thickest). Valves keep blood flowing one way. - Double circulation: (1) Pulmonary: right atrium receives deoxygenated blood from body (vena cava) > right ventricle > pulmonary artery > lungs (picks oxygen, drops CO2) > pulmonary veins > left atrium. Note pulmonary artery carries deoxygenated blood — exception. (2) Systemic: left atrium > left ventricle > aorta > whole body > back to right atrium. Arteries carry blood away from heart, veins towards heart, capillaries exchange oxygen/nutrients/waste. - Heartbeat: natural pacemaker SA node in right atrium starts impulse; contraction = systole, relaxation = diastole. Adult resting pulse commonly about 60-100/min (varies fitness/age/fever/anxiety) — chest pain/breathlessness is emergency, call 999, this chunk is study info not diagnosis.",
 "source": "Britannica heart/cardiovascular system (four chambers, pulmonary/systemic circuits, SA node) checked 2026-12-19."
},
{
 "id": "tech-neir-phone-imei-registration",
 "topic": "tech",
 "keywords": [
  "নেইর ফোন নিবন্ধন আইএমইআই",
  "নেইর ফোন নিবন্ধন",
  "ফোন নিবন্ধন আইএমইআই",
  "নেইর ফোন",
  "আইএমইআই নিবন্ধন",
  "neir phone registration imei bangladesh",
  "bidesh theke ana phone neir registration",
  "ফোন বৈধ কিনা যাচাই kyd 16002",
  "neir btrc handset check"
 ],
 "text": "- NEIR (National Equipment Identity Register), BTRC system from 16 Dec 2025: only legally imported/assembled/registered handsets stay on Bangladeshi mobile networks; illegal/cloned-IMEI phones can be disconnected. Phones already in use before 16 Dec 2025 were auto-registered. IMEI is 15-digit, dial *#06# to see it (dual SIM = two IMEIs, check both). - Before buying new/used phone: SMS KYD<space>15-digit IMEI to 16002, wait for valid reply; keep purchase receipt. Check status/deregister: dial *16161# or neir.btrc.gov.bd portal / operator customer care. - Phone bought/gifted from abroad: connects at first, register within 30 days at neir.btrc.gov.bd Special Registration — account, IMEI, passport info page + immigration stamp, purchase receipt (customs duty certificate if more than one handset / as asked). Invalid documents = SMS + disconnection. - Selling/giving away phone: de-register first via portal/operator/*16161# (last 4 digits of NID may be asked). Rules/fees/duty change — CHECK OFFICIAL neir.btrc.gov.bd / btrc.gov.bd. Never pay a stranger to 'register' your phone or share OTP/NID photo.",
 "source": "BTRC NEIR guidance via Prothom Alo/Daily Star/Dhaka Tribune Oct-Nov 2025 (16 Dec 2025, KYD to 16002, *16161#, neir.btrc.gov.bd, 30-day abroad rule), checked 2026-12-19."
},
{
 "id": "law-constitution-fundamental-rights",
 "topic": "law",
 "keywords": [
  "সংবিধান মৌলিক অধিকার অনুচ্ছেদ",
  "bangladesh constitution fundamental rights articles",
  "songbidhan moulik odhikar 27 32",
  "songbidhan moulik odhikar",
  "moulik odhikar 27",
  "constitution fundamental rights 27",
  "মৌলিক অধিকার ২৬ ৪৭ অনুচ্ছেদ",
  "constitution part iii fundamental rights bcs"
 ],
 "text": "- Constitution of Bangladesh adopted 4 Nov 1972. Part II = Fundamental Principles of State Policy (guiding principles, not court-enforceable like rights); Part III = Fundamental Rights, Articles 26-47A (enforceable, mainly against State). Do not mix Part II and Part III in BCS/exam answers. - Key articles: 26 law inconsistent with fundamental rights void; 27 equality before law; 28 no discrimination on religion/race/caste/sex/birthplace, women-men equal rights in state/public life; 29 equal opportunity in public employment; 31 protection of law; 32 life/personal liberty only by law; 33 arrest safeguards (grounds, lawyer, magistrate within 24 hours); 34 forced labour prohibited; 35 trial protection (no double jeopardy, no torture/cruel punishment); 36 movement/residence; 37 assembly; 38 association; 39 thought/conscience/speech/press; 40 profession; 41 religion; 42 property; 43 home/correspondence privacy; 44 enforcement of fundamental rights (High Court Division writ, Art 102). Many freedoms have reasonable restrictions by law. - Full official text: bdlaws.minlaw.gov.bd (Constitution). Amendments change text — CHECK OFFICIAL current version. General study information, not legal advice.",
 "source": "bdlaws.minlaw.gov.bd Constitution Part III official text Arts 26-47A + adoption 4 Nov 1972, checked 2026-12-19."
},
{
 "id": "edu-primary-scholarship-britti-exam",
 "topic": "education",
 "keywords": [
  "প্রাথমিক বৃত্তি পরীক্ষা পঞ্চম শ্রেণি",
  "প্রাথমিক বৃত্তি পরীক্ষা",
  "বৃত্তি পরীক্ষা পঞ্চম শ্রেণি",
  "প্রাথমিক বৃত্তি রুটিন",
  "primary scholarship exam class five dpe",
  "prathomik britti porikkha routine",
  "prathomik britti porikkha",
  "britti porikkha routine",
  "prathomik britti routine",
  "প্রাথমিক বৃত্তি ৪০০ নম্বর",
  "dpe britti result roll"
 ],
 "text": "- Primary Scholarship Examination (prathomik britti): for class 5 students, conducted by Directorate of Primary Education (DPE, dpe.gov.bd); names sent through government/registered non-government primary schools. Not same as Junior Scholarship (class 8) or madrasa scholarship — do not mix routines. - 2026 pattern (example, CHECK each year): revised routine 28-31 Dec 2026, 10:00am-12:30pm daily, total 400 marks — Bangla 100, English 100, Primary Mathematics 100, Bangladesh & Global Studies 50 + Primary Science 50 in one sitting. Earlier 20-23 Dec routine was replaced — always use latest DPE notice, old PDFs circulate. - Admit card from own school head; reach centre at least 30 minutes early; no mobile/electronic device in exam hall; check name/roll/centre on card before exam day. Result date/method, scholarship amount/quota/selection rules change — CHECK OFFICIAL dpe.gov.bd notice and school. Never pay anyone for scholarship seat/result change.",
 "source": "DPE revised routine 29 Nov 2026 via teachers.gov.bd (28-31 Dec 2026, 400 marks, subjects) + dpe.gov.bd notice role, checked 2026-12-19; future dates CHECK OFFICIAL."
},
{
 "id": "jobs-ansar-vdp-recruitment",
 "topic": "jobs",
 "keywords": [
  "আনসার ভিডিপি চাকরি বিজ্ঞপ্তি",
  "আনসার ভিডিপি চাকরি",
  "আনসার চাকরি বিজ্ঞপ্তি",
  "ভিডিপি চাকরি আবেদন",
  "ansar vdp job circular apply",
  "battalion ansar sepoy chakri",
  "আনসার ব্যাটালিয়ন সিপাহী নিয়োগ",
  "ansarvdp gov bd abedon"
 ],
 "text": "- Bangladesh Ansar and Village Defence Party (Ansar-VDP): three parts — Battalion Ansar (full-time armed), General Ansar, VDP. Circulars only on official ansarvdp.gov.bd / avjobs.ansarvdp.gov.bd job portal named in circular; helpline 16500 reported on portal (10am-10pm, CHECK). - Two different recruitment types, do not mix: (1) Battalion Ansar sepoy — physical standards matter (2026 28th batch example: men, age 18-22, SSC, height 5ft 6in, 5ft 4in small ethnic groups — pattern only, CHECK new circular); (2) civilian staff posts grades 13-20 (office assistant, trainer, driver, steno etc., qualification class 8 to degree by post, Oct 2026 example 228 posts). Age/height/education/fee/quota change every circular — CHECK OFFICIAL circular PDF memo/date/deadline before applying/paying. - Apply online as circular says, pay fee only official method, keep admit card/payment proof. Fraud guard: Ansar-VDP never sells job; anyone asking taka/mobile banking for selection, question leak or 'confirm seat' is fraud. Old circular screenshots circulate as new.",
 "source": "ansarvdp.gov.bd/avjobs portal role + 2026 Battalion sepoy and Oct 2026 staff circular summaries (teachers.gov.bd/job notices) cross-checked 2026-12-19; eligibility CHECK circular."
},
{
 "id": "money-insurance-idra-complaint",
 "topic": "money",
 "keywords": [
  "বীমা অভিযোগ আইডিআরএ",
  "বীমা অভিযোগ",
  "আইডিআরএ অভিযোগ",
  "বীমা দাবি অভিযোগ",
  "insurance complaint idra bangladesh",
  "jibon bima claim na dile ovijog",
  "jibon bima claim",
  "bima claim ovijog",
  "bima ovijog idra",
  "বীমা দাবি টাকা না পেলে",
  "idra policyholder grievance"
 ],
 "text": "- IDRA (Insurance Development and Regulatory Authority, idra.org.bd) regulates life and non-life insurers in Bangladesh under Insurance Act 2010 / IDRA Act 2010. Before buying policy: verify insurer is IDRA-licensed, read sum assured, premium term, surrender/maturity/death benefit, exclusions, grace period/lapse and revival rules in writing — agent's verbal promise is not policy. Never pay premium to agent's personal mobile banking without official receipt; keep policy bond, premium receipts, nominee update proof. - Claim/complaint steps: (1) written claim/complaint to insurer head office/claims desk with policy number, keep copy/receipt; (2) if denied/delayed without clear reason, complain to IDRA via idra.org.bd grievance route / policyholder portal e-service.idra.org.bd with policy, denial letter, receipts, NID/nominee papers; (3) court/DNCRP options with lawyer if unresolved. Helpline/address/portal links change — CHECK OFFICIAL idra.org.bd before sending documents; a 16130 insurance helpdesk is reported in insurer guidance, recheck on IDRA site. - Insurance is protection, not guaranteed profit/DPS — surrendering early usually returns far less than premiums paid; calculate before signing. General information, not financial advice.",
 "source": "IDRA role/portal/grievance route via idra.org.bd summaries Aug 2026 + Insurance Act 2010 framework, checked 2026-12-19; contacts CHECK OFFICIAL idra.org.bd."
},
{
 "id": "health-hepatitis-b-vaccination",
 "topic": "health",
 "keywords": [
  "হেপাটাইটিস বি টিকা কয় ডোজ",
  "hepatitis b vaccine doses schedule",
  "hepatitis b tika kokhon dibo",
  "হেপাটাইটিস বি টিকা বড়দের",
  "হেপাটাইটিস বি টিকা কয় ডোজ",
  "টিকা বড়দের কয় ডোজ",
  "hepatitis b boro der dose",
  "hepatitis b tika",
  "hepatitis b vaccine tika",
  "hbsag tika kokhon",
  "জন্ডিস হেপাটাইটিস বি প্রতিরোধ টিকা",
  "hbsag vaccine 0 1 6 months"
 ],
 "text": "- Hepatitis B is a virus infecting liver, spreads through blood/body fluids and mother-to-baby at birth — not by sharing food/hugging. Vaccine prevents it; vaccine cannot give hepatitis B. - Baby: WHO recommends monovalent birth dose ideally within 24 hours of birth, then series with routine infant vaccines (pentavalent includes hepatitis B in Bangladesh EPI at 6/10/14 weeks pattern — follow child's EPI card/health worker, CHECK current EPI schedule). If birth dose missed, give at first health contact, do not restart series. - Older child/adult standard schedule 0-1-6: dose 1 today, dose 2 after 1 month, dose 3 six months after dose 1. Health workers, household/sexual contacts of HBsAg-positive person, dialysis patients etc. should ask doctor about testing (HBsAg/anti-HBs) + vaccination. If mother HBsAg-positive, newborn needs vaccine within 24h and doctor may add HBIG — hospital delivery plan important. - Already infected (HBsAg positive): vaccine does not cure, need liver doctor follow-up, do not take herbal 'jaundice cure' instead. Price/availability CHECK hospital/pharmacy with DGDA-registered vaccine; keep vaccination card. General information, not diagnosis.",
 "source": "WHO hepatitis B vaccine position paper summary 2017 (birth dose 24h, 3/4-dose, no booster evidence) + adult 0-1-6 schedule MSF/MedEx BD, checked 2026-12-19."
},
{
 "id": "agriculture-soil-test-srdi",
 "topic": "agriculture",
 "keywords": [
  "মাটি পরীক্ষা এসআরডিআই",
  "soil test srdi bangladesh fertilizer card",
  "mati porikkha kothay korbo",
  "মাটি পরীক্ষা সার সুপারিশ কার্ড",
  "mobile soil testing laboratory srdi"
 ],
 "text": "- Soil testing tells nutrient/acidity/salinity status so fertiliser dose matches land — guessing dose wastes money and harms soil. SRDI (Soil Resource Development Institute, Ministry of Agriculture, srdi.gov.bd, Mrittika Bhaban Farmgate Dhaka) analyses soil/water/plant/fertiliser and gives balanced fertiliser recommendation; 10 Mobile Soil Testing Laboratories (MSTL) tour upazilas in Rabi/Kharif seasons, test on spot and give recommendation card. - How farmer uses it: ask upazila agriculture office (DAE) / SAAO when mobile lab comes or where nearest SRDI regional lab is; sample usually taken from several spots of same plot at plough depth, mixed, labelled with farmer/plot/crop info as officer instructs — wrong sampling = wrong result. Subsidised mobile-lab fee was Tk 25 in Nov 2024 round (actual cost Tk 440 reported) — fee/schedule change, CHECK OFFICIAL SRDI/DAE notice. - Use card dose for that crop/plot only, do not copy neighbour's dose; keep card for next season comparison. Krishi call centre 16123, upazila agriculture officer for interpretation. No private seller's 'soil test' should force buying his fertiliser brand.",
 "source": "SRDI functions/MSTL programme (10 mobile labs since 1996) + Nov 2024 Tk 25 subsidised round reports, checked 2026-12-19; fee/schedule CHECK OFFICIAL srdi.gov.bd."
},
{
 "id": "science-ohms-law-series-parallel",
 "topic": "science",
 "keywords": [
  "ওহমের সূত্র ভি সমান আইআর",
  "ohms law v ir series parallel ssc",
  "ohmer sutro onko",
  "শ্রেণি সমান্তরাল রোধ সূত্র",
  "resistance series parallel formula physics"
 ],
 "text": "- Ohm's law: at constant temperature, current through conductor is proportional to potential difference across it: V = IR. V volt, I ampere, R ohm. Rearranged I = V/R, R = V/I. Example: 12V across 4 ohm, I = 12/4 = 3A. Power P = VI = I2R = V2/R (write I-squared R). Ammeter in series, voltmeter in parallel — common SSC trap. - Series (shreni): same current everywhere, voltages add, equivalent resistance Req = R1+R2+... (bigger than each). Example 2+4 ohm on 6V: Req 6 ohm, I 1A, drops 2V+4V=6V check. - Parallel (somantorol): same voltage across each branch, branch currents add, 1/Req = 1/R1+1/R2+... (smaller than smallest). Two resistors shortcut Req = R1R2/(R1+R2). Example 3 and 6 ohm parallel on 6V: Req 2 ohm, branch currents 2A+1A=3A total. House wiring is parallel so each appliance gets full voltage and one switch off does not stop others. Always write unit and check: series Req larger, parallel Req smaller.",
 "source": "Standard physics Ohm's law/series-parallel formulae cross-checked physics references 2026-12-19; NCTB SSC-consistent."
},
{
 "id": "study-hsc-ict-number-system",
 "topic": "study",
 "keywords": [
  "এইচএসসি আইসিটি সংখ্যা পদ্ধতি বাইনারি",
  "আইসিটি সংখ্যা পদ্ধতি",
  "সংখ্যা পদ্ধতি বাইনারি",
  "এইচএসসি আইসিটি বাইনারি",
  "hsc ict number system binary octal hex",
  "binary theke decimal conversion ict",
  "অক্টাল হেক্সাডেসিমাল রূপান্তর",
  "number system base 2 8 10 16"
 ],
 "text": "- HSC ICT Chapter 3 number systems: Binary base 2 (digits 0,1), Octal base 8 (0-7, no 8/9), Decimal base 10 (0-9), Hexadecimal base 16 (0-9, A=10 B=11 C=12 D=13 E=14 F=15). Small subscript shows base, e.g. (1011)2. - Any base to decimal: multiply each digit by base power of its place (rightmost place 0) and add. (1011)2 = 8+0+2+1 = 11. (2F)16 = 2x16+15 = 47. - Decimal to any base: divide repeatedly by base, read remainders bottom-to-top. 13 to binary: 13/2=6 r1, 6/2=3 r0, 3/2=1 r1, 1/2=0 r1, read up = 1101. - Binary to octal: group 3 bits from right; binary to hex: group 4 bits from right; reverse: each octal digit = 3 bits, each hex digit = 4 bits. Octal to hex go through binary. Example (10110111)2 = groups 010 110 111 = (267)8; groups 1011 0111 = (B7)16. Check by converting back to decimal.",
 "source": "NCTB HSC ICT Chapter 3 number-system rules + worked conversions cross-checked 2026-12-19."
},
{
 "id": "life-house-rent-tenant-law",
 "topic": "life",
 "keywords": [
  "বাড়িভাড়া আইন ভাড়াটিয়া অধিকার",
  "house rent law tenant rights bangladesh",
  "bari bhara advance koto mas",
  "বাড়িভাড়ায় অগ্রিম",
  "বাড়িভাড়া অগ্রিম",
  "ভাড়া অগ্রিম কত মাস",
  "অগ্রিম কত মাসের",
  "বাড়ি ভাড়া অগ্রিম",
  "ভাড়া রসিদ বাড়িওয়ালা আইন",
  "premises rent control act 1991"
 ],
 "text": "- Premises Rent Control Act 1991 (Bari Bhara Niyantran Ain, Act 3 of 1991) applies in notified areas (main cities; govt/RAJUK/CDA/KDA/RDA houses excluded). General information, not legal advice; practice often differs from law, take lawyer/legal aid 16699 for dispute. - Key rules: advance rent more than one month needs Rent Controller prior approval (sec 10); premium/salami/security deposit on top of rent for letting/renewing is barred (sec 10-11, long development lease exception); landlord must give signed rent receipt immediately and keep counterfoil (sec 13) — always take receipt/bank-mobile proof with month written. - Standard rent: landlord or tenant can apply to Rent Controller to fix it, yearly standard rent = 15% of market value by rules method (sec 15), re-fixable every two years on application (sec 16); rent above standard rent not recoverable (sec 7). No fixed '10% yearly increase' rule in Act text — increase depends agreement/standard rent, do not quote 10% as law. - Eviction: tenant paying lawful rent and keeping terms cannot be evicted except statutory grounds through court (sec 18) — landlord cannot lock out/cut utilities by force; tenant also must pay on time and not sublet/misuse. Written agreement with rent, advance, notice, utility, repair duties protects both sides; keep NID copies and police tenant info form where local thana asks.",
 "source": "Premises Rent Control Act 1991 official text secs 7,10,13,15,16,18 via bdlaws summaries cross-checked 2026-12-19; popular 10% claim not in Act, rejected."
},
{
 "id": "gov-disability-suborno-nagorik-card",
 "topic": "gov",
 "keywords": [
  "সুবর্ণ নাগরিক কার্ড আবেদন",
  "সুবর্ণ নাগরিক কার্ড",
  "সুবর্ণ কার্ড আবেদন",
  "নাগরিক কার্ড আবেদন প্রতিবন্ধী",
  "suborno nagorik card disability apply",
  "protibondhi card kivabe korbo",
  "প্রতিবন্ধী পরিচয়পত্র ডিস",
  "dis gov bd disability card"
 ],
 "text": "- Suborno Nagorik Card = disability identity card from Department of Social Services (DSS). Rights and Protection of Persons with Disabilities Act 2013 sec 31: without this card, disability benefits (allowance, education stipend etc.) cannot be claimed. Card first, then allowance application with card/DIS number — two separate steps. - Apply online at dis.gov.bd (Disability Information System) or upazila/city social services office. Applicant: person with disability, guardian, or organisation on their behalf; Bangladeshi citizen; NID or birth registration (child: birth registration enough); scanned signature, active mobile + email; form in Bangla+English. No govt fee mentioned in instructions — CHECK OFFICIAL dis.gov.bd, never pay broker. - After submit: form goes to upazila/city social services office, attend government doctor medical assessment on given date with printed form, upazila/city committee decides with doctor certificate, collect card from office after SMS. Present vs permanent address office can differ — ask local social services office first if addresses differ. Allowance amount/eligibility change by budget (Tk 1,000/month reported 2026-27) — CHECK OFFICIAL dss.bhata.gov.bd. False claim/card has legal penalty.",
 "source": "dis.gov.bd application instructions + 2013 Act sec 31 + DSS notices via Dec 2026 guides, checked 2026-12-19; allowance CHECK OFFICIAL."
},
{
 "id": "health-oral-dental-care",
 "topic": "health",
 "keywords": [
  "দাঁতের যত্ন ফ্লোরাইড টুথপেস্ট",
  "oral health brush fluoride toothpaste who",
  "dat brush dine koybar",
  "দাঁত ব্যথা মাড়ি ফোলা কী করব",
  "tooth decay prevention fluoride ppm"
 ],
 "text": "- Daily teeth care (WHO/FDI): brush twice a day about 2 minutes with fluoride toothpaste, including last thing before bed; adult toothpaste 1,350-1,500 ppm fluoride (WHO range 1,000-1,500 ppm, check tube label). Soft brush, gentle angle to gum line, spit out, do not rinse with lots of water after brushing so fluoride stays. Replace brush every 3-4 months or when bristles splay. Children: pea-sized amount, supervise, do not swallow paste. - Reduce free sugar frequency (sweet tea, soft drinks, biscuits between meals), avoid tobacco and paan/areca nut (gum disease, oral cancer risk), clean between teeth if dentist advises. Meswak/miswak can help cleaning but does not replace fluoride toothpaste evidence. - See dentist promptly: tooth pain, swelling face/gum, bleeding gum not stopping, broken tooth, mouth sore not healing in 2 weeks, bad breath with pain. Face swelling + fever/difficulty opening mouth/swallowing = urgent hospital, call 999 if emergency. Do not put aspirin/clove oil burn, antibiotic or painkiller course without doctor/dentist advice; painkiller only masks cause. Govt dental hospital/medical college dental unit usually cheaper — CHECK local facility.",
 "source": "WHO oral health guidance + FDI Adult Oral Health fact sheet (2 min twice daily, fluoride 1350-1500 ppm adults) checked 2026-12-19."
},
{
 "id": "money-income-tax-ereturn-nbr",
 "topic": "money",
 "keywords": [
  "আয়কর রিটার্ন",
  "ই-রিটার্ন",
  "ereturn",
  "e-return nbr",
  "tax return file",
  "আয়কর জমা",
  "etaxnbr",
  "nbr call centre",
  "kor return",
  "aykor return",
  "income tax return deadline",
  "ট্যাক্স রিটার্ন শেষ তারিখ"
 ],
 "text": "- Authority: National Board of Revenue (NBR). Official e-Return portal etaxnbr.gov.bd; e-TIN registration secure.incometax.gov.bd; NBR call centre 09643 717171 (office hours, CHECK OFFICIAL). - Tax year 2026-27 covers income 1 Jul 2025-30 Jun 2026. Finance Act 2026 replaced the single 30 November deadline with year-round filing priced by quarter: 1 Jul-30 Sep 2026 rebate 5% of tax payable up to Tk 25,000 (closed); 1 Oct-31 Dec 2026 no rebate, no additional tax; 1 Jan-31 Mar 2027 additional tax 2% or Tk 3,000 whichever higher; 1 Apr-30 Jun 2027 additional 5% or Tk 5,000 whichever higher. So filing by 31 Dec 2026 avoids extra tax for most individuals. First-time filers and people abroad have separate clauses — ask NBR before relying on them. - Tax-free limit 2026-27: general individual Tk 4,00,000; women and age 65+ Tk 4,50,000; higher for disability/third gender and war-wounded freedom fighters — CHECK OFFICIAL each year, limits change. - Online filing mandatory for ordinary individual taxpayers in 2026-27; paper allowed only for exempt groups (65+, disability certificate holders, Bangladeshis abroad, legal representative of deceased, foreign nationals working in BD) or with prior circle permission. - Register once on etaxnbr.gov.bd with 12-digit TIN + mobile biometrically registered against own NID (dial *16001# + last 4 NID digits to check), OTP, set password. Never share OTP/password. Pay tax via portal (bank/card/bKash/Nagad/Rocket as shown), download acknowledgement + tax certificate / proof of submission (PSR). - Mix-up guard: e-TIN (getting a TIN number) is NOT filing a return; having a TIN alone does not mean return filed. Zero tax payable can still require filing if TIN holder / PSR needed for services — CHECK OFFICIAL. End fee/date answers: official site-এ যাচাই করে নিন: etaxnbr.gov.bd.",
 "source": "NBR e-Return FAQ 2026 + 22 Jul 2026 press release via multiple Dec 2026 guides cross-checked (windows, limits, mandatory online, call centre 09643 717171); Finance Act 2026. Checked 2026-12-20; rates/dates CHECK OFFICIAL."
},
{
 "id": "gov-tcb-family-card-vs-family-card",
 "topic": "gov",
 "keywords": [
  "টিসিবি কার্ড",
  "tcb card",
  "tcb family card",
  "ফ্যামিলি কার্ড ২৫০০",
  "family card 2500",
  "স্মার্ট ফ্যামিলি কার্ড",
  "tcb ponno",
  "টিসিবি পণ্য দাম",
  "familycard.gov.bd"
 ],
 "text": "- TWO different cards, do not mix up. (1) TCB smart family card: Trading Corporation of Bangladesh (Commerce Ministry, tcb.gov.bd) sells subsidised goods to low-income families; paper cards not accepted since Jan 2025. Reported package/prices (Sep-Dec 2026, CHECK OFFICIAL each round): soybean oil 2 litre Tk 100/litre, masoor dal 2 kg Tk 60/kg, sugar 1 kg Tk 70/kg, rice 5 kg only when allocated. Buy from designated dealer on announced day, show smart card, pay cash. (2) New government Family Card: Ministry of Social Welfare, launched 10 Mar 2026 pilot, wider distribution from Dec 2026; selected poor families get Tk 2,500/month to mobile wallet/bank of mother/woman head of household; familycard.gov.bd. Families joining new Family Card lose TCB card (reported). - Selection: NO open online self-application for either card — lists prepared locally (union/ward/municipality/city corporation, district/upazila committees, proxy-means scoring for Family Card). Priority: extremely poor, landless, day labourers, widowed/divorced/abandoned/elderly women-headed, households with children/disability. One card per family; need own NID, spouse NID where applicable, mobile registered to own NID. - Safety: any website/Facebook page charging money to 'register' for TCB/Family Card is a scam — never pay, never share OTP/NID photo. Ask union parishad/ward office when lists are revised. Prices, amounts, rounds CHECK OFFICIAL: tcb.gov.bd / familycard.gov.bd / local office.",
 "source": "TCB/Commerce Ministry 2026 guidelines via Prothom Alo 30 Sep 2026 + UNB/Ittefaq; Family Card Ministry of Social Welfare via UNB/Observer Dec 2026, familycard.gov.bd; cross-checked 2026-12-20. Amounts/prices CHECK OFFICIAL."
},
{
 "id": "health-asthma-inhaler-reliever-preventer",
 "topic": "health",
 "keywords": [
  "হাঁপানি",
  "অ্যাজমা",
  "asthma inhaler",
  "ইনহেলার",
  "reliever preventer",
  "salbutamol inhaler",
  "hapani inhaler",
  "শ্বাসকষ্ট ইনহেলার",
  "steroid inhaler"
 ],
 "text": "- Asthma = chronic inflamed, over-sensitive small airways; symptoms cough, wheeze (whistling), chest tightness, shortness of breath, often worse night/early morning or exercise. Triggers: smoke, dust, pollen, cold air, viral infection, strong fumes/fragrance, animal fur. Diagnosis by doctor (symptoms + spirometry/peak flow where available) — not every breathlessness is asthma; heart/other causes must be ruled out. - Two inhaler jobs, do not mix up: RELIEVER (usually blue, salbutamol) opens airways within minutes during symptoms, treats symptom not inflammation. PREVENTER (inhaled steroid, e.g. beclometasone/budesonide/fluticasone, sometimes combined with long-acting bronchodilator) taken regularly as doctor directs even when well; calms inflammation over days-weeks, reduces severe attacks/death. Preventer does NOT rescue an attack fast; reliever alone leaves inflammation untreated. Modern guidance often uses steroid-containing reliever/combination — follow own doctor's plan, do not change/stop preventer suddenly. - Use spacer with aerosol inhaler if advised (easier, more medicine to lungs); rinse mouth/spit after steroid inhaler (thrush/hoarse voice). Needing reliever often, night waking, or reliever not helping = poor control, see doctor soon. - Emergency: too breathless to speak full sentence/eat/sleep, reliever not helping, fast breathing, blue/grey lips, drowsy/confused, child ribs pulling in = hospital immediately, call 999. Do not delay for home remedies; oral steroid/antibiotic only on doctor advice.",
 "source": "WHO asthma fact sheet + WHO '5 ways to keep asthma under control' (reliever salbutamol+spacer, steroid preventer, triggers) checked 2026-12-20."
},
{
 "id": "law-cyber-protection-act-2026",
 "topic": "law",
 "keywords": [
  "সাইবার সুরক্ষা আইন",
  "cyber protection act",
  "ডিজিটাল নিরাপত্তা আইন",
  "digital security act repealed",
  "সাইবার নিরাপত্তা আইন বাতিল",
  "cyber surokkha ain",
  "online mamla ain"
 ],
 "text": "- Law chain, do not cite repealed laws as current: Digital Security Act 2018 -> Cyber Security Act 2023 -> Cyber Surokkha (Protection) Ordinance 2025 (Ordinance 25 of 2025, gazetted 21 May 2025) -> Cyber Protection Act 2026 (Act 81 of 2026, enacted 10 Apr 2026, deemed in force 21 May 2025). The 2025 reform repealed nine speech-based sections inherited from DSA/CSA (defamation, offensive/false information, Liberation War/Bangabandhu/anthem/flag provisions); most pending speech cases were to be cancelled. Internet access recognised as a civic right; online gambling banned; AI-facilitated crime, cyber fraud, sexual harassment/blackmail of women/children remain punishable — many offences bailable. Section 20 was later deleted by Amendment Act 99 of 2026 (reported) — CHECK consolidated text on bdlaws.minlaw.gov.bd before relying on any section/punishment. - Practical meaning: posting criticism/opinion is not the same as fraud, hacking, blackmail, impersonation or harassment, which can still be crimes. Defamation can still be a civil/penal matter outside this Act — lawyer advice for a real case. Never threaten anyone with 'Digital Security Act' — it is repealed. For victim help see online-fraud/CID reporting chunk; emergency 999.",
 "source": "New Age 22 May 2025 gazette report; bdlaws repeal chain via CyberInsight checked 13 Dec 2026 (Act 81 of 2026 in force, Ordinance 25 of 2025 + CSA 2023 repealed); SCL analysis Apr 2026. Checked 2026-12-20; section text CHECK OFFICIAL bdlaws."
},
{
 "id": "life-bsti-product-complaint-16119",
 "topic": "life",
 "keywords": [
  "বিএসটিআই অভিযোগ",
  "bsti complaint",
  "ভেজাল পণ্য অভিযোগ",
  "bsti hotline 16119",
  "মানহীন পণ্য",
  "bsti mark check",
  "vej al ponno ovijog"
 ],
 "text": "- BSTI = Bangladesh Standards and Testing Institution (bsti.gov.bd), national product-standards body: sets Bangladesh Standards (BDS), licenses certification mark, lab-tests products, orders withdrawal of substandard goods. - Before buying packaged food/cosmetics/household goods check: BSTI certification mark + licence (CM) number, manufacturer name/address, manufacturing + expiry date, ingredients/net weight. No mark where mandatory, expired, or label mismatch = do not buy. - Complaint (quality, adulteration, fraud, misuse of BSTI mark): hotline 16119 or email dg@bsti.gov.bd (BSTI press releases Aug 2026). Keep packet/photo, shop name/address, date, cash memo if any; do not throw away the product until advised. - Mix-up guard: BSTI = product standard/quality; DNCRP (16121) = consumer rights/price/weight/service complaint; BFSA = food safety. A product can need more than one route — start with BSTI for standard/mark, DNCRP for seller cheating/refund. Numbers CHECK OFFICIAL bsti.gov.bd.",
 "source": "BSTI press release via Prothom Alo/Samakal/TBS Aug 2026 (hotline 16119, dg@bsti.gov.bd, check mark/licence/dates); checked 2026-12-20."
},
{
 "id": "agriculture-mango-bagging-harvest",
 "topic": "agriculture",
 "keywords": [
  "আম ব্যাগিং",
  "mango bagging",
  "আম চাষ",
  "আম পাড়ার সময়",
  "mango harvest date",
  "aam bagging",
  "আমে পোকা ফ্রুট ফ্লাই",
  "bari aam"
 ],
 "text": "- Mango varieties BD: early Gopalbhog, Khirsapat/Himsagar, Langra (skin stays greenish ripe), Amrapali (BARI Mango-3, dwarf, high-density), Fazli (late, large), Ashwina/Gaurmati (very late). Plant grafted saplings monsoon (Jun-Aug), well-drained upland, graft union above soil; spacing traditional ~10x10 m, dwarf Amrapali ~5x5-6x6 m — doses/pruning CHECK DAE/BARI guide for tree age. - Fruit bagging: thin to 1-2 healthy fruit per panicle; about 35-45 days after fruit set (fruit marble-egg size, roughly mid-Apr-May by variety/area) slip double-layer brown paper bag over fruit, tie collar firmly round stalk without snapping it; bags stay till harvest. Protects from fruit fly sting, fungal spots, sun scorch, reduces late sprays. Bagging too late (after ~50-55 days) may already have fly eggs inside. Any spray: approved product, label dose, pre-harvest interval — ask DAE/Krishi 16123, never guess dose. - Harvest: district administration/DAE announce variety-wise harvest dates each year (Rajshahi example: Guti mid-May, Gopalbhog late May, Khirsapat end May, Langra mid-Jun, Amrapali/Fazli mid-Jun — dates change yearly, CHECK OFFICIAL local notice). Immature mango never sweetens properly. Clip with short stalk, de-sap upside down, shade; calcium carbide ripening illegal/dangerous. Hot-water treatment 55C for 5 min is a BARI post-harvest protocol for trained/commercial handling, not a home guess.",
 "source": "BARI/DAE mango practice via Plant Guard + Rajshahi orchard guides citing BARI bagging/HWT and DAE harvest calendar, cross-checked 2026-12-20; dates/doses CHECK OFFICIAL DAE."
},
{
 "id": "jobs-govt-job-age-limit-32",
 "topic": "jobs",
 "keywords": [
  "সরকারি চাকরি বয়সসীমা",
  "govt job age limit 32",
  "চাকরির বয়স ৩২",
  "bcs age limit",
  "sorkari chakri boyos",
  "বয়সসীমা ৩২ বছর",
  "সরকারি চাকরি বয়সসীমা কত",
  "বয়সসীমা কত",
  "govt job age limit 32 bcs",
  "age limit 32 bcs",
  "chakrir boyos sima koto",
  "সরকারি চাকরির বয়সসীমা কত বছর"
 ],
 "text": "- Maximum entry age for direct recruitment: 32 years for all BCS cadres and non-cadre government jobs, and autonomous/statutory/public non-financial corporation posts whose previous limit was 30-32. First set by Ordinance 11 of 2024 (18 Nov 2024), BCS rules amended SRO 412-Law/2024 (BCS 21-32), made permanent law Apr 2026 (Act 2 of 2026, reported). - Important exception: posts whose own recruitment rules already fixed a HIGHER limit (e.g. 35/40/45 for some specialist/experienced posts) keep that higher limit — the 32 law does not reduce existing higher limits. - Minimum age and the cut-off date (age counted on which date) come from each circular — read the circular, not Facebook posts. No separate higher age for quota groups in the general law; circular is final. Age is counted from SSC certificate date of birth normally — mismatch between NID and certificate must be fixed before applying. CHECK OFFICIAL circular on bpsc.gov.bd / organisation site / Teletalk application page before paying fee.",
 "source": "Prothom Alo + Daily Star + Financial Express 5-6 Apr 2026 parliament reports; Ordinance 11 of 2024 + 2025 amendment preserving >32 limits; checked 2026-12-20. Circular CHECK OFFICIAL."
},
{
 "id": "transport-dhaka-elevated-expressway-toll",
 "topic": "transport",
 "keywords": [
  "এলিভেটেড এক্সপ্রেসওয়ে টোল",
  "elevated expressway toll",
  "ঢাকা উড়ালসড়ক টোল",
  "expressway car toll 80",
  "kawla banani expressway"
 ],
 "text": "- Dhaka Elevated Expressway: Kawla (near Hazrat Shahjalal International Airport) towards Kutubkhali/Jatrabari via Banani-Tejgaon-Moghbazar-Kamalapur corridor, ~19.73 km designed; partially opened Sep 2023, full route still under construction (reported ~81% Sep 2026, completion target end-2028 — CHECK OFFICIAL Bangladesh Bridge Authority bba.gov.bd). Do not promise full airport-to-Jatrabari drive until official opening notice. - Toll per transit (govt Aug 2023 rates, still reported Nov 2026, CHECK OFFICIAL): car/taxi/jeep/SUV/microbus under 16 seats/light truck under 3 tonnes Tk 80; bus/minibus 16+ seats Tk 160; medium truck up to 6 wheels Tk 320; truck over 6 wheels Tk 400. Some websites wrongly show car Tk 160 — that is the bus rate. - Motorcycles, auto-rickshaws, rickshaws, pedestrians NOT allowed. Follow speed limit/signs, no stopping except emergency. Toll can be revised by gazette — confirm bba.gov.bd before travel budgeting.",
 "source": "Dhaka Tribune 3 Nov 2026 BBA toll list (80/160/320/400, banned vehicles, 19.73 km); Prothom Alo construction status Sep 2026; checked 2026-12-20. Toll/status CHECK OFFICIAL bba.gov.bd."
},
{
 "id": "science-newton-laws-motion",
 "topic": "science",
 "keywords": [
  "নিউটনের সূত্র",
  "newton laws motion",
  "জড়তা সূত্র",
  "F=ma",
  "ক্রিয়া প্রতিক্রিয়া",
  "newtoner sutro",
  "inertia law"
 ],
 "text": "- Newton's three laws of motion (Principia, 1687), basis of classical mechanics. 1st law (inertia): body at rest stays at rest, body moving at constant speed in straight line keeps moving, unless net external force acts. Example: passenger lurches forward when bus brakes — body tries to keep moving. 2nd law: net force F = mass m x acceleration a (F=ma); units newton = kg x m/s^2. Same force accelerates light object more; example a=F/m: F=20 N, m=5 kg => a=4 m/s^2. 3rd law (action-reaction): if A exerts force on B, B exerts equal opposite force on A; pair acts on DIFFERENT bodies so they do not cancel. Example: walking pushes ground backward, ground pushes you forward; rocket pushes gas down, gas pushes rocket up. - Exam guard: weight W=mg is a force (newton), mass is kg — do not write mass in newton. Friction/air resistance are real forces; 'no force' in school problems usually means net force zero.",
 "source": "Britannica Newton's laws of motion summary + mechanics (1687, inertia, F=ma, action-reaction) checked 2026-12-20."
},
{
 "id": "edu-buet-admission-2026-27",
 "topic": "education",
 "keywords": [
  "বুয়েট ভর্তি",
  "buet admission",
  "buet vorti",
  "বুয়েট ভর্তি পরীক্ষা",
  "buet eligibility gpa",
  "engineering admission buet"
 ],
 "text": "- BUET undergraduate admission 2026-27 (session-specific, CHECK OFFICIAL buet.ac.bd every year): online application 1 Dec 2026-7 Jan 2027, fee payment to 8 Jan, admission test 1 Feb 2027; 1,309 seats in 14 departments (incl. 4 reserved ethnic-minority). - Eligibility BD boards: SSC/Dakhil/equivalent science (Maths, Physics, Chemistry) GPA at least 4.00/5.00; HSC/Alim/equivalent GPA 5.00 overall AND GP 5.00 separately in Higher Mathematics, Physics, Chemistry. Pass years: SSC 2023/2024 + HSC 2026 (SSC 2023 + HSC 2025 only if revised result after 2 Dec 2025). Already sat/eligible for BUET test before = cannot apply again. English medium: O Level B in 5 subjects incl. Maths/Physics/Chemistry/English; A Level two A + one B in Maths/Physics/Chemistry. - Shortlist: max 10,000 eligible applicants sit test, ranked by HSC Higher Maths+Physics+Chemistry marks. Module A (engineering/URP): Higher Maths, Physics, Chemistry, 600 marks, minimum 200 to qualify; Biomedical also HSC Biology GP 4.00+. Architecture Module B (drawing/spatial) 400 marks, minimum 160. - Mix-up guard: GPA 5.00 in HSC alone is NOT enough — subject GP 5.00 in all three is mandatory, and shortlist is by marks. Dates/fees/seats change yearly: official site-এ যাচাই করে নিন: buet.ac.bd.",
 "source": "BUET admission guidelines 2026-27 via Prothom Alo 23 Nov 2026 + Daily Campus/Financial Express/Jago News cross-checked 2026-12-20; session figures CHECK OFFICIAL buet.ac.bd."
},
{
 "id": "tech-online-fraud-report-cid",
 "topic": "tech",
 "keywords": [
  "অনলাইন প্রতারণা অভিযোগ",
  "online fraud report",
  "সাইবার পুলিশ অভিযোগ",
  "cid cyber police",
  "bkash fraud report",
  "প্রতারণা টাকা ফেরত",
  "cyber@police.gov.bd"
 ],
 "text": "- Money just sent to fraudster: act in minutes. Call provider first and ask freeze/flag with TrxID: bKash 16247, Nagad 16167, Rocket 16216, or bank hotline; keep complaint/ticket number. Emergency/threat/blackmail happening now: 999. - Report: nearest police station GD/case, and CID Cyber Police Centre (Malibagh, Dhaka) hotline 01320-010148, email cyber@police.gov.bd; women facing harassment/blackmail/image abuse: Police Cyber Support for Women 01320-000888, cybersupport.women@police.gov.bd. Online GD: gd.police.gov.bd where applicable. Bank/MFS refuses: Bangladesh Bank complaint cell 16236 after provider's written final response. - Evidence: screenshots with full URL/profile link, phone/wallet numbers, TrxID, date-time, chat/call log, receipts — do not delete chat, do not edit screenshots. - Scam guard: cybercrime.gov.bd is NOT a verified government portal (reported empty/private certificate) — do not send NID/OTP/money there or to anyone promising 'money recovery for fee'. Police/provider never ask OTP/PIN. Recovery is not guaranteed; speed + evidence improve chance. Numbers CHECK OFFICIAL police.gov.bd.",
 "source": "CID Cyber Police Centre / PCSW / Bangladesh Bank contacts cross-checked across Dec 2026 reporting guides; cybercrime.gov.bd warning; checked 2026-12-20. Numbers CHECK OFFICIAL."
},
{
 "id": "study-plant-animal-cell",
 "topic": "study",
 "keywords": [
  "উদ্ভিদ কোষ প্রাণী কোষ",
  "plant cell animal cell",
  "কোষের পার্থক্য",
  "mitochondria chloroplast",
  "kosh parthokko",
  "cell wall vacuole"
 ],
 "text": "- Both plant and animal cells are eukaryotic: nucleus (DNA, controls cell), cell membrane, cytoplasm, mitochondria (aerobic respiration, releases energy — 'powerhouse'), ribosomes (protein making). - Plant cell extra: cellulose cell wall outside membrane (strength, fixed shape), chloroplasts with chlorophyll in green parts (photosynthesis; root cells have none), one large central vacuole with cell sap (turgor, keeps plant firm). Stores food as starch. - Animal cell: no cell wall (flexible/round shape), no chloroplasts (must eat food), small vacuoles or none, lysosomes (break down waste), stores glycogen. - Exam guards: mitochondria present in BOTH (plant cells also respire, day and night — photosynthesis is extra, not instead of respiration); cell wall is NOT the same as cell membrane (plant cell has both); bacteria are prokaryotic (no true nucleus), different from both. Diagram labels: nucleus, cytoplasm, membrane, mitochondria in both; add wall, chloroplast, large vacuole only for plant.",
 "source": "Britannica plant vs animal cells (eukaryotic, mitochondria both, wall/chloroplast/large vacuole plant, lysosomes animal) checked 2026-12-20."
},
{
 "id": "edu-dhaka-university-admission",
 "topic": "education",
 "keywords": [
  "ঢাবি ভর্তি ইউনিট",
  "ঢাকা বিশ্ববিদ্যালয় ভর্তি ইউনিট",
  "dhaka university admission unit",
  "du admission science unit gpa",
  "ঢাবি কলা আইন সামাজিক বিজ্ঞান",
  "admission.eis.du.ac.bd",
  "dhaka university vorti unit",
  "du admission gst alada"
 ],
 "text": "- University of Dhaka (ঢাকা বিশ্ববিদ্যালয়, ঢাবি) runs its OWN undergraduate admission, separate from the GST (General, Science and Technology) cluster — a GST application/test does NOT cover DU, apply separately only at admission.eis.du.ac.bd. - Recent pattern (2026-27): five units — Arts, Law and Social Sciences; Science; Business Studies; Fine Arts; and IBA (plus separate Player Unit for national-level athletes). - GPA pattern, SSC+HSC combined including 4th subject: Science-stream to Science Unit 8.0 combined, minimum 3.5 each; Arts/Law/Social Sciences and Business Studies generally 7.5 combined, minimum 3.0 each, but Science-stream cross-applicants to those units need 8.0/3.5; Humanities/Business cross-applicants to Science 7.5/3.0; Fine Arts 6.5 combined, minimum 3.0 each. Department/subject conditions also apply. - SSC/HSC pass years, application/test dates and fees change every session — CHECK OFFICIAL notice on admission.eis.du.ac.bd before applying/paying; never rely on old circulars or coaching-page dates.",
 "source": "admission.eis.du.ac.bd official DU portal (2026-27 units incl. IBA/Player, application window) + BSS/Dhaka Tribune/Prothom Alo/TBS DU admission committee reports (GPA pattern); DU independent of GST Daily Star. Checked 2026-12-20; dates/fees CHECK OFFICIAL."
},
{
 "id": "jobs-bangladesh-police-recruitment",
 "topic": "jobs",
 "keywords": [
  "পুলিশ কনস্টেবল নিয়োগ",
  "বাংলাদেশ পুলিশ সাব ইন্সপেক্টর নিয়োগ",
  "police constable recruitment trc",
  "cadet sub inspector police",
  "police.teletalk.com.bd",
  "pulish constable chakri",
  "পুলিশ নিয়োগ শারীরিক পরীক্ষা"
 ],
 "text": "- Bangladesh Police (বাংলাদেশ পুলিশ) recruits via circulars on police.gov.bd, online application police.teletalk.com.bd — never through broker/dalal. Recent pattern, CHECK OFFICIAL circular each time: Trainee Recruit Constable (TRC, কনস্টেবল): SSC/equivalent incl. vocational minimum GPA 2.5, age 18-20 on circular date, unmarried; height general male 5'6\", female 5'4\" (lower for freedom-fighter/small-ethnic quotas), male chest 31\"-33\", vision 6/6. Cadet Sub-Inspector (SI, সাব-ইন্সপেক্টর, unarmed): bachelor's/equivalent + computer training certificate (recently minimum 3 weeks), age 19-27, unmarried, male 5'6\"/chest 32\"-34\", female 5'4\", vision 6/6. - Selection staged: online screening, physical measurement + Physical Endurance Test (running, push-ups, jumps, rope climbing, dragging), written exam (TRC recently 45 marks Bangla/English/maths/general science), psychological/viva, medical, police verification, basic training (TRC ~6 months, SI ~1 year). - Pay only official Teletalk fee in circular; anyone promising job for money is fraud — do not pay, report. Fee amounts conflict in secondary summaries, so CHECK OFFICIAL circular.",
 "source": "police.gov.bd / police.teletalk.com.bd in Oct 2026 TRC + 3 Dec 2026 SI circulars cross-checked across reports (age/education/height consistent); Daily Star PHQ reform + Police Regulations gazette (PET/written structure). Checked 2026-12-20; circular CHECK OFFICIAL."
},
{
 "id": "law-child-marriage-restraint-act",
 "topic": "law",
 "keywords": [
  "বাল্যবিবাহ নিরোধ আইন","বাল্যবিবাহ নিরোধ আইন শাস্তি","বাল্যবিবাহ শাস্তি কত","বাল্যবিবাহ আইনে শাস্তি",
  "child marriage restraint act 2017",
  "balyo bibaho shasti",
  "বাল্যবিবাহ বন্ধ হেল্পলাইন ১০৯",
  "মেয়ে বিয়ের বয়স ১৮ ছেলে ২১",
  "child marriage age 18 21 bangladesh"
 ],
 "text": "- Child Marriage Restraint Act 2017 (বাল্যবিবাহ নিরোধ আইন ২০১৭, Act VI of 2017): marriage age 21 completed years male, 18 completed years female; below that either party = child marriage (বাল্যবিবাহ). - Penalties: adult marrying a minor — up to 2 years imprisonment or fine up to Tk 1 lakh or both (s.7). Parents/guardians who promote/permit/negligently fail to prevent, person who solemnizes/conducts, and marriage registrar/kazi who registers — 6 months to 2 years or fine up to Tk 50,000 or both (ss.8, 9, 11); kazi licence also cancelled. - Section 19 controversial: marriage in prescribed 'special circumstances', in minor's best interests, at court direction with parent/guardian consent is not an offence — NOT general permission, does not lower legal ages. A reported draft amendment closing s.19 was not verified as law — do not state it as current. - Stop planned child marriage: 109 women/children helpline, 1098 child helpline, 999 emergency, inform UNO/police; free legal aid 16699.",
 "source": "Child Marriage Restraint Act 2017 authentic Gazette text 14 Dec 2017 S.R.O. 344-Law/2017 (ss.2,4,5,7-9,11,12,19); bdlaws repeal of 1929 Act; Daily Star/UNICEF 109/1098; BSS legal aid 16699. Checked 2026-12-20."
},
{
 "id": "money-bank-transfer-beftn-npsb-rtgs",
 "topic": "money",
 "keywords": [
  "BEFTN NPSB RTGS পার্থক্য",
  "rtgs minimum 1 lakh",
  "npsb instant transfer limit",
  "beftn taka kokhon pouchabe",
  "ব্যাংক ভুল অ্যাকাউন্টে টাকা পাঠালে",
  "bank to bank transfer beftn"
 ],
 "text": "- BEFTN, NPSB, RTGS are Bangladesh Bank interbank systems between BANK accounts — different from MFS wallets bKash/Nagad (মোবাইল ব্যাংকিং), which have own limits/fees. - BEFTN (Bangladesh Electronic Funds Transfer Network): batch, three sessions working days, salary/bulk/bill payments; usually same working day if before bank cut-off, otherwise next working day — NOT instant, Friday/holiday requests wait. - NPSB (National Payment Switch Bangladesh): ATM/POS + Internet Banking Fund Transfer (IBFT), near-instant account/card transfers; Bangladesh Bank individual ceiling Tk 3 lakh per transfer, Tk 10 lakh per day (own bank/app may set lower). - BD-RTGS: real-time large/time-critical taka payments, minimum Tk 1,00,000 customer transfers (no minimum govt/foreign-currency), maximum charge Tk 100, working-day hours only. Fees/hours/limits change — CHECK OFFICIAL bb.org.bd + own bank. - Wrong transfer: contact sending bank immediately with proof/reference, then its complaint cell; unresolved Bangladesh Bank CIPC 16236. Recovery not guaranteed — verify account number, name, routing number before sending.",
 "source": "bb.org.bd Payment Systems page (BEFTN, NPSB IBFT limits 3/10 lakh, RTGS min 1 lakh max charge 100, MFS separate) + BB CIPC procedure 16236; BEFTN session/RTGS hours pattern secondary citing BB circulars, marked CHECK OFFICIAL. Checked 2026-12-20."
},
{
 "id": "health-thalassemia-bd",
 "topic": "health",
 "keywords": [
  "থ্যালাসেমিয়া বাহক পরীক্ষা",
  "thalassemia carrier test",
  "thalassemia trait major",
  "hb electrophoresis test",
  "দুজন বাহক সন্তানের ঝুঁকি",
  "thalassemia biye age porikkha"
 ],
 "text": "- Thalassemia is inherited blood disorder: body makes too little normal haemoglobin (oxygen-carrying protein in red cells); passed from parents, NOT caught from another person. - Carrier (trait/minor): one faulty gene, usually healthy, no/mild symptoms — carrier is NOT a patient and does not later develop major thalassemia. Major/transfusion-dependent: faulty genes from both parents, severe anaemia needing regular blood transfusions usually about monthly + iron-chelation medicine for iron built up from transfusions. - Bangladesh National Thalassemia Survey 2024 (BBS, ages 14-35) found 11.4% carriers (older estimates differ by method — use attributed figure only), so screening matters. Before marriage/pregnancy both partners test: CBC first, then Hb electrophoresis/HPLC confirm carrier. Both carriers: each pregnancy 25% major, 50% carrier, 25% unaffected. - Test/treat: government medical college hospital haematology/pathology or thalassemia centres (e.g. Bangladesh Thalassemia Foundation, Shantinagar, Dhaka); fees/availability CHECK OFFICIAL. No routine cure; stem-cell/bone-marrow transplant only possible cure, risky/uncommon — never promise.",
 "source": "Better Health Channel Victoria + NHS 111 Wales thalassaemia; National Thalassemia Survey 2024 BBS 11.4% (Orphanet J Rare Dis 2025); DGHS National Guidelines thalassaemia premarital screening/Hb electrophoresis. Checked 2026-12-20."
},
{
 "id": "agriculture-potato-cultivation-bd",
 "topic": "agriculture",
 "keywords": [
  "আলু চাষের সময়",
  "potato cultivation bangladesh november",
  "alu late blight rog",
  "আলুর লেট ব্লাইট",
  "badc বীজ আলু",
  "potato cold storage curing",
  "alu chash poramorsho 16123"
 ],
 "text": "- Potato is Rabi (winter/dry-season) crop in Bangladesh, roughly Oct-Mar. Planting generally late Oct-early Dec (commonly Nov-early Dec by area/variety/weather); harvest typically Jan-Mar. - Use healthy disease-free seed tubers from BADC/BARI or trusted certified source — farm-saved seed risks late blight, bacterial wilt, virus. Common spacing about 60 cm rows x 20-25 cm plants, earthing-up/ridge about 25-35 days after planting with weeding; exact spacing varies variety/seed size. Fertiliser/pesticide dose: CHECK DAE/BARI current recommendation + soil test, never guess dose. - Late blight (Phytophthora infestans) biggest threat: cool humid foggy weather, wet leaves spread fast, water-soaked/dark leaf lesions first. Inspect often, drainage, resistant varieties, only registered fungicides per DAE advice + label. - After harvest cure tubers in shade, discard cut/rotten, store cool/cold storage. Advice upazila DAE office / Krishi Call Centre 16123 (hours/charges CHECK OFFICIAL).",
 "source": "BARI-linked potato practice (planting window, spacing, earthing-up, late blight IPM) + Asian Age/BARI seed systems + BAU storage curing study + DAE/AIS 16123. Checked 2026-12-20; doses CHECK DAE, none guessed."
},
{
 "id": "science-acids-bases-ph",
 "topic": "science",
 "keywords": [
  "অ্যাসিড ক্ষার ph স্কেল",
  "acids bases ph scale",
  "litmus methyl orange phenolphthalein",
  "neutralisation acid base salt water",
  "ph 7 neutral mane",
  "indicator acid khar chena"
 ],
 "text": "- Acid produces hydrogen ions (H+) in water; base reacts with acid forming salt + water; base dissolving in water = alkali, producing hydroxide ions (OH-). - pH scale 0-14: below 7 acidic (lower = more acidic), exactly 7 neutral (pure water 25C), above 7 alkaline; each pH step = tenfold H+ change. - Indicators: litmus red in acid, blue in alkali; methyl orange red in acid, yellow in alkali; phenolphthalein colourless in acid, pink in alkali. - Neutralisation: acid + base/alkali -> salt + water, e.g. HCl + NaOH -> NaCl + H2O (H+ + OH- -> H2O). Examples: stomach acid hydrochloric acid (HCl), vinegar acetic/ethanoic acid, sodium hydroxide (NaOH) strong alkali, antacids magnesium hydroxide/calcium carbonate neutralise excess stomach acid. - Safety: never taste/touch unknown chemicals to test — use indicator; never mix household cleaners, especially bleach with acid/ammonia cleaners, toxic gases can form.",
 "source": "Britannica acid-base/pH; WJEC acids/bases/salts (indicators, neutralisation); Pearson Edexcel indicator colours; London Fire Brigade cleaner-mixing safety. Checked 2026-12-20."
},
{
 "id": "tech-password-2fa-safety",
 "topic": "tech",
 "keywords": [
  "শক্তিশালী পাসওয়ার্ড বানাবো","শক্তিশালী পাসওয়ার্ড বানাবো কিভাবে","পাসওয়ার্ড বানাবো কিভাবে","শক্তিশালী পাসওয়ার্ড কিভাবে",
  "strong unique password passphrase",
  "two factor authentication authenticator sms",
  "otp code share korbo na",
  "backup codes google 2 step",
  "phishing link chena",
  "password leak hole ki korbo"
 ],
 "text": "- Different password every account: CISA advises long (at least 16 characters), random — mixed characters or passphrase 5-7 unrelated words — unique to one account. Password manager generates/stores/fills; remember one strong master passphrase. - Turn on two-factor/multi-factor authentication (2FA/MFA) wherever offered, email/banking/social first: authenticator app (new code ~30 seconds) or security key/passkey stronger than SMS (phishable/SIM-swap), but SMS 2FA still beats password alone. Save backup/recovery codes on paper safe at home, not only on phone. - Never share OTP/authenticator/backup codes with anyone; Google asks backup code only at sign-in, never calls to verify. - Phishing: distrust urgent code/payment messages, do not use links/numbers in message — open official app/site yourself. - Password leaked/reused: change immediately that account + everywhere reused (email first), sign out other devices, turn on 2FA.",
 "source": "CISA Four Cybersecurity Essentials cisa.gov (16+ chars, 5-7 word passphrase, password manager, MFA, phishing); Google Account Help 2-Step + NCSC breach guidance via summaries. Checked 2026-12-20."
},
{
 "id": "edu-primary-school-admission-bd",
 "topic": "education",
 "keywords": [
  "সরকারি প্রাথমিক বিদ্যালয়ে ভর্তি বয়স",
  "প্রাক-প্রাথমিক ভর্তি বয়স পাঁচ",
  "government primary school class 1 admission age",
  "sorkari primary school vorti boyos",
  "class one vorti jonmo nibondhon",
  "প্রাথমিক ভর্তি ক্যাচমেন্ট লটারি"
 ],
 "text": "- National Education Policy 2010: Class 1 entry age 6+, pre-primary normally age 5+ before Class 1. For 2027 academic year government-secondary/non-government school policies required Class 1 child at least 6 but under 7 on 1 Jan 2027 (born 2020), attested online birth registration certificate as age proof, up to 5 years extra concession special-needs children — exact age window/dates CHECK OFFICIAL notice each year. - Do not mix systems: government primary schools under DPE/MoPME usually admit locally from catchment area at school level; central online application + digital lottery gsa.teletalk.com.bd is government secondary schools (with primary sections) and non-government schools. No current DPE central online primary admission verified — do not claim one. - Primary education to Grade 5 free (tuition/textbooks) in government primary schools; private kindergarten fees separate, do not apply there. Anyone demanding unofficial admission payment: ask official notice/receipt, verify school/upazila education office or dpe.gov.bd.",
 "source": "Prothom Alo govt age table (pre-primary 5+, Class 1 6+); UNB/TBS/Prothom Alo 2027 policy (6 to under 7, birth registration, concession, lottery); UNESCO free to Grade 5. Checked 2026-12-20; yearly notice CHECK OFFICIAL."
},
{
 "id": "gov-smart-nid-card",
 "topic": "gov",
 "keywords": [
  "স্মার্ট এনআইডি কার্ড কবে পাবো","স্মার্ট এনআইডি কার্ড","স্মার্ট কার্ড কবে পাবো","স্মার্ট এনআইডি",
  "পুরাতন লেমিনেটেড কার্ড চলবে",
  "smart nid card status sms 105",
  "sc nid sms 105",
  "smart card harale reissue",
  "nid smart card collect election office"
 ],
 "text": "- Smart NID: plastic microchip card replacing old paper laminated card (distribution began Oct 2016), stronger anti-forgery, chip/biometric record incl. fingerprints. Distribution phased by area, not finished everywhere — not receiving one yet does NOT cancel NID: old laminated card + official online copy remain valid, NID number unchanged. - First smart-card collection FREE — never pay broker/dalal. Check status: SMS 'SC NID <17-digit NID number>' to 105 (13-digit number prefix 4-digit birth year), or ask upazila/thana election office; collect in person designated election office/distribution centre with old card or voter-registration slip, fingerprints verified. - Lost card: reissue application services.nidw.gov.bd, government fee by regular/urgent + reissue count — exact fee CHECK OFFICIAL portal (secondary fee tables conflict). Helpline 105. Never share OTP/NID photo with anyone promising faster smart card for money.",
 "source": "Daily Star Oct 2016 smart NID distribution (chip, free first card, biometrics); EC/NIDW status guides (SC NID SMS 105, collection documents, old card valid, phased); services.nidw.gov.bd reissue, helpline 105. Checked 2026-12-20; fee CHECK OFFICIAL."
},
{
 "id": "study-ssc-trigonometry-ratios",
 "topic": "study",
 "keywords": [
  "ত্রিকোণমিতি sin cos tan সূত্র",
  "sin 30 cos 45 tan 60 মান",
  "trigonometry standard angles table",
  "sin cos tan opposite adjacent hypotenuse",
  "purak kon sin 90 theta",
  "uchchota durotto tan 45 onko",
  "tan 90 undefined keno"
 ],
 "text": "- Right-angled triangle, acute angle theta: sin(theta)=opposite/hypotenuse, cos(theta)=adjacent/hypotenuse, tan(theta)=opposite/adjacent (=sin/cos). Opposite/adjacent depend on chosen angle; hypotenuse always opposite right angle. - Standard values theta=0,30,45,60,90 degrees: sin = 0, 1/2, 1/sqrt2, sqrt3/2, 1; cos = 1, sqrt3/2, 1/sqrt2, 1/2, 0; tan = 0, 1/sqrt3, 1, sqrt3, undefined. - Complementary angles (sum 90) swap: sin(90-theta)=cos(theta), cos(90-theta)=sin(theta), tan(90-theta)=cot(theta); e.g. sin35=cos55. - Height-distance: 20 m from building, elevation to top 45 degrees, height above eye level = 20 x tan45 = 20 m (add eye height if total asked). - Mistakes: sin^-1 x means angle whose sine is x, NOT 1/sin x (that is cosec x); tan90 undefined, not usable number; calculator degree mode; sin/cos acute angle between 0 and 1.",
 "source": "NCTB-consistent trigonometry definitions/standard table cross-checked ShikkhaWeb + LibreTexts trigonometry review + Vedantu values. Checked 2026-12-20."
},
{
 "id": "life-fire-extinguisher-types-use",
 "topic": "life",
 "keywords": [
  "অগ্নিনির্বাপক যন্ত্রের ধরন",
  "তেলের আগুনে পানি দেওয়া যাবে না",
  "fire extinguisher types abc co2 foam",
  "pass method pull aim squeeze sweep",
  "agun nibhapok jontro babohar",
  "fire extinguisher gauge green check"
 ],
 "text": "- Match extinguisher to fire, read label first. Water: only ordinary solids wood/paper/cloth (Class A); NEVER burning oil/petrol or live electrical — water spreads oil, conducts electricity. Foam: Class A + flammable liquids (Class B); not live electrical unless label says tested. CO2: electrical + flammable liquids, no residue; poor cooling, re-ignition possible. ABC dry powder: solids, flammable liquids/gases, electrical — common general-purpose; not ideal cooking-oil fires (wet-chemical kitchen type), powder reduces visibility/breathing indoors. - PASS: Pull pin, Aim base of flames (not top), Squeeze handle, Sweep side to side, exit behind you. - Check monthly: gauge needle green, pin/seal intact, service/expiry valid, access unblocked. - Fight only very small contained fire; grows/smoke thickens/unsure: evacuate, close doors if safe, call 999 or Fire Service 102 Bangladesh.",
 "source": "NFPA 10 type/class + PASS guidance; monthly gauge-green inspection guidance; Bangladesh Fire Service 102 / 999 reporting UNB. Checked 2026-12-20."
},
{
 "id": "edu-engineering-cuet-kuet-ruet-admission",
 "topic": "education",
 "keywords": [
  "চুয়েট কুয়েট রুয়েট ভর্তি",
  "cuet kuet ruet admission gpa",
  "ckruet combined test alada",
  "প্রকৌশল বিশ্ববিদ্যালয় ভর্তি যোগ্যতা",
  "engineering university admission bangladesh physics chemistry math",
  "চুয়েট কুয়েট রুয়েট ভর্তি জিপিএ",
  "cuet kuet ruet vorti circular"
 ],
 "text": "- CUET (Chattogram), KUET (Khulna), RUET (Rajshahi) are public engineering universities. Guard: they once ran a combined CKRUET test, but in 2025-26 each ran its OWN admission test/application — do not assume one application covers all three; CHECK OFFICIAL circular of each university (cuet.ac.bd, kuet.ac.bd, ruet.ac.bd and their admission portals). - Recent pattern 2025-26 (RUET/CUET prospectus): Bangladeshi citizen, SSC/equivalent GPA at least 4.00 in the named years, HSC science with combined grade point at least 14.00 in higher mathematics + physics + chemistry (CUET also at least grade B in English; Biomedical needs biology GPA 4.00). Group A/Ka = engineering + Urban and Regional Planning; Group B/Kha adds Architecture with separate freehand drawing test. Application fees around Tk 1,200-1,500 by group/university that session. - Pass years, dates, fees, seats change every session — CHECK OFFICIAL prospectus before applying/paying; coaching-page combined-test claims may be outdated.",
 "source": "RUET 2025-26 prospectus admission.ruet.ac.bd + CUET 2025-26 notice app.cuet.ac.bd summaries (separate tests, SSC 4.00, HSC maths/physics/chemistry 14.00, architecture drawing, fees); historical CKRUET combined guard. Checked 2026-12-21; dates/fees CHECK OFFICIAL."
},
{
 "id": "edu-agriculture-cluster-admission-acas",
 "topic": "education",
 "keywords": [
  "কৃষি গুচ্ছ ভর্তি",
  "agriculture cluster admission acas",
  "krishi guccho vorti gpa",
  "acas.edu.bd আবেদন",
  "বাংলাদেশ কৃষি বিশ্ববিদ্যালয় ভর্তি",
  "কৃষি গুচ্ছ ভর্তি জিপিএ কত",
  "কৃষি গুচ্ছ ভর্তি জিপিএ",
  "krishi guccho vorti",
  "agricultural university admission 9 university"
 ],
 "text": "- Agricultural cluster (কৃষি গুচ্ছ): one combined application + one admission test for nine public agricultural/veterinary universities (incl. Bangladesh Agricultural University Mymensingh, Sher-e-Bangla Agricultural University Dhaka, Gazipur, Sylhet, Chattogram Veterinary, Khulna, Patuakhali, Habiganj, Kurigram). Apply only at acas.edu.bd — separate from GST general cluster and from DU. - 2025-26 pattern: 3,701 seats total; science group SSC+HSC with biology, chemistry, physics, mathematics; GPA at least 4.00 each in SSC and HSC excluding 4th subject, combined at least 8.50; 100-mark MCQ test, merit out of 150 (100 test + up to 25 SSC + 25 HSC without 4th subject); application fee Tk 1,200 non-refundable that session. - Pass years, dates, fee, seats change each session — CHECK OFFICIAL circular at acas.edu.bd before applying/paying.",
 "source": "ACAS 2025-26 cluster circular 23 Nov 2025 via sau.edu.bd PDF + acas.edu.bd (9 universities, 3,701 seats, GPA 4.00/4.00 combined 8.50, fee Tk 1,200, merit 150). Checked 2026-12-21; dates/fees CHECK OFFICIAL."
},
{
 "id": "health-burn-first-aid-cool-water",
 "topic": "health",
 "keywords": [
  "পুড়ে গেলে প্রথমে কী করবো",
  "burn first aid cool water 20 minutes",
  "পোড়ায় টুথপেস্ট ডিম তেল দেওয়া যাবে না",
  "agune pure gele ki korbo",
  "hot oil burn scald first aid",
  "পোড়া ফোসকা ফাটানো যাবে না"
 ],
 "text": "- Burn/scald first aid: move away from heat/flame, then cool the burn under cool (not ice-cold) running tap water for 20 minutes as soon as possible — cooling within 3 hours still helps. Remove rings/watch/tight clothing near burn before swelling, unless stuck to skin. After cooling cover loosely with cling film or clean non-fluffy cloth; do not burst blisters. - NEVER apply ice, toothpaste, butter/ghee, oil, egg, turmeric/halud paste or creams — WHO says these deepen/contaminate injury and must be cleaned off in hospital. Keep rest of body warm (cool the burn, not the person), especially children/older people. - Go hospital urgently / call 999: large or deep burn, face/eyes/hands/genitals/joint burn, chemical or electrical burn, breathing difficulty/smoke inhalation, burn in baby/older person, white/charred/painless area. Chemical: brush off dry chemical, rinse long with running water. Electrical: switch off power first, do not touch person while connected.",
 "source": "WHO Burns fact sheet (Oct 2026 update summaries: cool water, no ice/oil/butter/toothpaste/pastes) + NHS burns first aid (20 minutes within 3 hours, cover, urgent signs). Checked 2026-12-21."
},
{
 "id": "money-remittance-incentive-2p5",
 "topic": "money",
 "keywords": [
  "রেমিট্যান্সে ২.৫ শতাংশ প্রণোদনা",
  "remittance incentive 2.5 percent bangladesh",
  "probashi taka pathale bonus",
  "হুন্ডিতে প্রণোদনা পাওয়া যায় না",
  "legal channel remittance incentive",
  "রেমিট্যান্সে ২.৫ শতাংশ প্রণোদনা কিভাবে",
  "probashi taka pathale bonus",
  "remittance 1 lakh 2500 taka bonus"
 ],
 "text": "- Government cash incentive on wage-earners' remittance sent through LEGAL channels (bank / licensed exchange house / money-transfer operator working with Bangladeshi bank, received in bank account, MFS wallet or cash): 2.5% extra taka added automatically, no separate application. Example: Tk 1,00,000 converted remittance -> extra Tk 2,500, total Tk 1,02,500. Rate rose 2% to 2.5% from 1 Jan 2022 (Bangladesh Bank FE Circular Letter 01); FY2026-27 budget kept 2.5%. Since 23 May 2022 no sender documents needed for incentive at any amount. - Hundi (cash handed abroad, agent pays family in Bangladesh) is illegal channel: NO incentive, no legal proof, fraud risk — never use. Incentive not received: contact receiving bank/MFS with transfer reference; rate/rules can change with budget/Bangladesh Bank — CHECK OFFICIAL bb.org.bd + own bank before large transfer. Probash Bondhu call centre 16135 for expatriate help.",
 "source": "Bangladesh Bank FE Circular 31 (2019) + FE Circular Letter 01 (2.5% from 1 Jan 2022) + 23 May 2022 no-documents notice summaries; Prothom Alo FY2026-27 budget continues 2.5%. Checked 2026-12-21; rate CHECK OFFICIAL."
},
{
 "id": "jobs-bgb-sipahi-recruitment",
 "topic": "jobs",
 "keywords": [
  "বিজিবি সিপাহী নিয়োগ",
  "bgb sipahi gd recruitment",
  "joinborderguard.bgb.gov.bd আবেদন",
  "বর্ডার গার্ড নিয়োগ উচ্চতা যোগ্যতা",
  "bgb chakri height ssc hsc gpa",
  "বিজিবি নিয়োগ বয়স ১৮ ২৩"
 ],
 "text": "- Border Guard Bangladesh (BGB, বর্ডার গার্ড বাংলাদেশ) Sipahi (GD) recruitment: apply online only at joinborderguard.bgb.gov.bd when circular published (bgb.gov.bd official site) — never broker/dalal, job-for-money is fraud. - Recent circular pattern (106th batch 2026, CHECK OFFICIAL each batch): male+female, unmarried, age 18-23 on date in circular, SSC/equivalent minimum GPA 3.00 and HSC/equivalent minimum GPA 2.50. Height male 5'6\" (small ethnic community 5'4\"), female 5'2\" (small ethnic 5'0\"); weight male about 49.9 kg, female about 47.2 kg; chest male 32\"-34\", female 28\"-30\"; vision 6/6. Pay scale grade 17 Tk 9,000-21,800 (National Pay Scale 2015) plus allowances per rules. - Selection: online application/verification with SSC-HSC roll/registration, physical measurement + fitness, written, viva, medical, police verification, training. Dates/age-counting date/vacancies change each batch — CHECK OFFICIAL circular; old job-site dates are not proof.",
 "source": "BGB 106th batch Sipahi GD circular Sep 2026 reproductions (joinborderguard.bgb.gov.bd, SSC 3.00/HSC 2.50, age 18-23, height/weight/chest, grade 17) cross-checked multiple reports. Checked 2026-12-21; circular CHECK OFFICIAL."
},
{
 "id": "transport-dhaka-rapid-pass-mrt-pass",
 "topic": "transport",
 "keywords": [
  "র‍্যাপিড পাস কার্ড দাম",
  "rapid pass card price recharge",
  "mrt pass vs rapid pass parthokko",
  "মেট্রোরেল কার্ড অনলাইন রিচার্জ",
  "rapidpass.com.bd registration",
  "metro rail card bkash recharge avm"
 ],
 "text": "- Dhaka metro cards: Rapid Pass (DTCA) Tk 400 = Tk 200 refundable deposit + Tk 200 travel balance; MRT Pass (DMTCL, metro only) Tk 500 = Tk 200 deposit + Tk 300 balance. Both give 10% metro fare discount. Rapid Pass also works on selected BRTC buses and Hatirjheel circular bus. Buy Rapid Pass at metro station ticket counters / Dutch-Bangla Bank booths in stations; MRT Pass at station Excess Fare Office with form. Prices/availability CHECK OFFICIAL (supply can run short). - Register Rapid Pass at rapidpass.com.bd or Rapid Pass app with mobile/NID — only registered card can be refunded/replaced if lost; registration can take up to 3 working days. - Online recharge (from 25 Nov 2025): rapidpass.com.bd/app, pay bKash/Nagad/Rocket/bank card (reported Tk 100-5,000 per top-up, service charge may apply CHECK), then MUST tap card on Add Value Machine (AVM) at a station — until tapped, money is pending, not on card. Single-journey ticket still from station machine/counter, not online.",
 "source": "DTCA/DMTCL via Daily Star + Prothom Alo 25 Nov 2025 online recharge (rapidpass.com.bd, AVM tap, pending) + Rapid Pass price/registration summaries checked against DTCA Oct-Nov 2026. Checked 2026-12-21; price/limits CHECK OFFICIAL."
},
{
 "id": "law-muslim-inheritance-farayez-bd",
 "topic": "law",
 "keywords": [
  "ফারায়েজ সম্পত্তি ভাগ",
  "muslim inheritance farayez share",
  "ছেলে মেয়ে সম্পত্তির ভাগ ২ ১",
  "স্ত্রীর ভাগ এক অষ্টমাংশ স্বামীর ভাগ",
  "faraiz hisab bangladesh",
  "মৃত সন্তানের সন্তানদের ভাগ ধারা ৪"
 ],
 "text": "- Muslim inheritance (ফারায়েজ/মিরাস) in Bangladesh: Muslim personal law (Shariat Act 1937), usually Hanafi school; shares fixed in Quran Surah An-Nisa 4:11, 4:12, 4:176. Division AFTER funeral costs, debts, and valid bequest/wasiyat up to one-third. - Common fixed shares: wife 1/4 if husband left no child, 1/8 if children (shared equally if several wives); husband 1/2 if wife left no child, 1/4 if children. One daughter alone (no son) 1/2; two or more daughters (no son) 2/3 shared; with son(s), children take residue, son gets twice a daughter's share. Father 1/6 with children (plus residue if only daughters/no child cases differ); mother 1/6 with children or 2+ siblings, otherwise generally 1/3. - Bangladesh special rule: Muslim Family Laws Ordinance 1961 section 4 — children of a son/daughter who died before the parent receive the share that parent would have received. Real division depends on full family tree — confirm with qualified scholar/lawyer/court, calculator alone is not fatwa/legal advice. Free legal aid 16699.",
 "source": "Quran 4:11-12, 4:176 shares + Shariat Act 1937 / Muslim Family Laws Ordinance 1961 s.4 Bangladesh rule cross-checked Hanafi faraiz guides. Checked 2026-12-21; individual case scholar/lawyer."
},
{
 "id": "gov-vat-bin-registration-mushak",
 "topic": "gov",
 "keywords": [
  "ভ্যাট রেজিস্ট্রেশন BIN নম্বর",
  "vat registration bin mushak 2.1",
  "vat.gov.bd bin আবেদন",
  "টার্নওভার ৫০ লাখ ভ্যাট",
  "turnover tax enlistment 30 lakh",
  "bin certificate mushak 2.3"
 ],
 "text": "- VAT registration gives Business Identification Number (BIN) from NBR through e-VAT at vat.gov.bd; certificate form Mushak 2.3. BIN is different from e-TIN (income tax) and trade licence. - Thresholds (VAT and SD Act 2012 as amended, CHECK OFFICIAL NBR each budget): taxable turnover above Tk 50 lakh in any 12 months -> VAT registration (standard 15% or applicable reduced rate, input credit); Tk 30-50 lakh -> turnover-tax enlistment (4% of turnover, no input credit, sector fixed amounts may be notified); some businesses must register regardless of turnover (e.g. importer/exporter/tenderer and NBR-listed goods/services/areas). Old Tk 3 crore threshold was cut to Tk 50 lakh in Jan 2025 — old guides are wrong. - Apply online form Mushak 2.1 (non-resident Mushak 2.2) within 15 days of becoming liable (enlistment 30 days), free; valid application BIN/certificate issued by system/email. From 1 Jul 2026 BIN/enlistment proof needed for business bank account/loan, trade licence renewal, merchant MFS and similar services — CHECK OFFICIAL vat.gov.bd / nbr.gov.bd before deciding.",
 "source": "VAT and SD Act 2012 ss.2(57),4,10 as amended Jan 2025 + Finance Act 2026 s.4(3) summaries cross-checked practitioner guides Nov 2026; NBR e-VAT vat.gov.bd Mushak 2.1/2.3. Checked 2026-12-21; thresholds CHECK OFFICIAL."
},
{
 "id": "agriculture-maize-cultivation-bd",
 "topic": "agriculture",
 "keywords": [
  "ভুট্টা চাষের সময়",
  "maize cultivation bangladesh rabi",
  "bhutta chash bij bonon somoy",
  "বাড়ি হাইব্রিড ভুট্টা জাত",
  "maize spacing 60 cm seed rate",
  "ভুট্টা জলাবদ্ধতা সহ্য করে না"
 ],
 "text": "- Maize (ভুট্টা) in Bangladesh: mainly Rabi (winter) crop, second cereal after rice, much goes to poultry/livestock feed. Sowing Rabi mid-Ashwin to mid-Agrahayan (about Oct-Nov, coastal/late areas into Dec); Kharif Falgun to mid-Chaitra (mid-Feb-Mar). Rabi duration roughly 140-155 days by hybrid, Kharif about 95-120 days. - Sandy loam/loam, pH about 5.8-7.0, warm sunny 20-30C; field must drain — maize cannot tolerate standing water/waterlogging. Seed about 20-25 kg/ha, rows 60 cm apart, plants 20-25 cm apart in row. Use quality hybrid seed (BARI/BWMRI hybrids e.g. BARI Hybrid Maize series, salt/drought/heat-tolerant types exist by area) from trusted source; saved hybrid seed loses yield. - Fertiliser/pesticide (incl. fall armyworm) dose: CHECK DAE/BARI current recommendation + label, never guess. Harvest when cobs mature/dry, sun-dry grain well before storage/sale — wet grain loses value. Advice upazila DAE / Krishi Call Centre 16123 (hours/charges CHECK OFFICIAL).",
 "source": "AIS/BARI maize cultivation summaries (sowing Oct-Nov Rabi, Feb-Mar Kharif, spacing 60x20-25 cm, seed 20-25 kg/ha, soil pH, BARI hybrids) + BBS/DAE production reports. Checked 2026-12-21; doses CHECK DAE, none guessed."
},
{
 "id": "health-cataract-eye-surgery",
 "topic": "health",
 "keywords": [
  "চোখে ছানি পড়লে কী করবো",
  "cataract symptoms surgery only treatment",
  "ছানি অপারেশন ফ্যাকো লেন্স",
  "chokhe chani drop e valo hobe",
  "cataract blurred vision glare halos",
  "ছানির ওষুধ ড্রপ আছে কি"
 ],
 "text": "- Cataract (ছানি): natural lens inside eye gradually turns cloudy, mostly with ageing; usually both eyes over years. Signs: blurred/misty/dim vision glasses no longer fix, glare/halos around lights, trouble night driving/reading/faces, colours faded/yellowish, frequent glasses-power change. WHO: cataract and refractive error (needing glasses) are leading causes of poor vision/blindness; in Bangladesh national eye survey cataract was biggest cause of low vision/blindness age 40+. - No eye drop/tablet/home remedy is proven to clear cataract. Early stage brighter light/correct glasses may help; when daily life affected, surgery is only effective treatment — cloudy lens removed, clear artificial lens (IOL) implanted, commonly phaco (small incision, usually day procedure). Timing/cost/lens choice after eye-specialist examination — CHECK hospital; never buy advertised cataract-cure drops. - Urgent eye care: sudden vision loss, eye pain/redness, flashes/floaters shower, curtain over vision. Govt health helpline Shasthya Batayan 16263 (24h DGHS).",
 "source": "WHO blindness/vision impairment + Feb 2026 cataract surgery access; Bangladesh national eye survey summary; Bangladesh Eye Hospital cataract page (no proven drops, surgery replaces lens). Checked 2026-12-21."
},
{
 "id": "science-light-reflection-refraction",
 "topic": "science",
 "keywords": [
  "আলোর প্রতিফলন প্রতিসরণ সূত্র",
  "reflection refraction snell law",
  "আপতন কোণ প্রতিফলন কোণ সমান",
  "angle incidence reflection normal",
  "প্রতিসরাঙ্ক n c v",
  "total internal reflection critical angle"
 ],
 "text": "- Angles in optics measured from normal (line perpendicular to surface), not from surface. Reflection (প্রতিফলন): angle of incidence = angle of reflection; incident ray, reflected ray, normal in same plane. Smooth mirror gives regular reflection/image; rough surface diffuse reflection scatters light. - Refraction (প্রতিসরণ): light bends crossing between transparent media because speed changes. Snell's law n1 sin(theta1) = n2 sin(theta2), theta from normal. Refractive index n = c/v (speed in vacuum / speed in medium); vacuum n=1, air about 1.0003, water 1.33, glass about 1.5. Entering denser medium bends toward normal; leaving to rarer bends away; perpendicular ray does not bend. - Total internal reflection: denser to rarer beyond critical angle, all light reflects (sin critical = n2/n1) — basis of optical fibre. Everyday: stick looks bent in water, pool looks shallower, lenses focus by refraction.",
 "source": "Britannica Light reflection/refraction + angle of incidence (reflection law, Snell n1 sin = n2 sin, n=c/v, water 1.33 glass 1.5, critical angle). Checked 2026-12-21."
},
{
 "id": "tech-internet-speed-mbps-mbps",
 "topic": "tech",
 "keywords": [
  "Mbps MBps পার্থক্য",
  "internet speed mbps divide 8 download",
  "100 mbps download speed 12.5 mbps",
  "download time calculation file size speed",
  "mbps mane ki download slow keno",
  "1 gbps koto mbps download"
 ],
 "text": "- Mbps vs MBps: lowercase b = bits, uppercase B = bytes; 1 byte = 8 bits. Internet plans/speed tests quote Mbps (megabits/second); browser/download windows show MB/s (megabytes/second). Convert: MB/s = Mbps / 8; Mbps = MB/s x 8. So 100 Mbps line downloads at most 12.5 MB/s, 1 Gbps (1000 Mbps) at most 125 MB/s — download showing 12 MB/s on 100 Mbps plan is normal, not cheating. Real speed slightly below maximum due to overhead, Wi-Fi signal, server limit, other users. - Download time seconds = (file size MB x 8) / speed Mbps. Example 5,000 MB file at 100 Mbps: 5000x8/100 = 400 seconds = 6 min 40 sec ideal. - Guard: MB (1,000,000 bytes) vs MiB (1,048,576 bytes) small difference; big confusion is bits vs bytes factor 8. Check speed near router with cable/5GHz Wi-Fi before complaining to ISP.",
 "source": "Bits/bytes conversion standard (1 byte=8 bits, Mbps/8=MB/s, download-time formula) cross-checked networking explainers. Checked 2026-12-21."
},
{
 "id": "jobs-coast-guard-recruitment-bd",
 "topic": "jobs",
 "keywords": [
  "কোস্ট গার্ড নিয়োগ বিজ্ঞপ্তি",
  "coast guard job circular bangladesh",
  "jobs.coastguard.gov.bd আবেদন",
  "bcg teletalk coast guard chakri",
  "বাংলাদেশ কোস্ট গার্ড বেসামরিক পদ",
  "coast guard driver office assistant niyog"
 ],
 "text": "- Bangladesh Coast Guard (বাংলাদেশ কোস্ট গার্ড) recruitment: official site coastguard.gov.bd; application portal is named in each circular (recent civilian circular used jobs.coastguard.gov.bd, earlier ones bcg.teletalk.com.bd) — never assume one permanent portal, never pay broker/dalal. Guard: civilian revenue-budget posts (stenographer, computer operator, driver, office assistant/support staff etc.) are NOT uniformed sailor enlistment; separate process. - Recent pattern (Oct 2026 civilian circular, CHECK OFFICIAL each time): age 18-32 on date in circular, education post-wise JSC/SSC/HSC/graduate + computer skill for operator posts, govt employees apply through proper channel/NOC, fee reported Tk 112 (grade 13-16) / Tk 56 (grade 17-20) paid by method named in circular within deadline. - Verify circular on coastguard.gov.bd notice board, match memo number/date; vacancies/dates/fees/payment method change every circular — CHECK OFFICIAL before applying/paying; job-site copies alone are not proof.",
 "source": "Coast Guard Oct 2026 civilian circular secondary reports (coastguard.gov.bd, jobs.coastguard.gov.bd, age 18-32, fees 112/56) + 2025 bcg.teletalk pattern; vacancy count/payment method conflicted, omitted. Checked 2026-12-21; circular CHECK OFFICIAL."
},
{
 "id": "jobs-fire-service-fscd-recruitment",
 "topic": "jobs",
 "keywords": [
  "ফায়ার সার্ভিস নিয়োগ ফায়ারফাইটার",
  "fire service fscd recruitment firefighter",
  "fscd.teletalk.com.bd আবেদন",
  "fireservice.gov.bd নিয়োগ বয়স",
  "station officer bpsc fire service",
  "firefighter boyos 18 20 chakri"
 ],
 "text": "- Fire Service and Civil Defence (ফায়ার সার্ভিস ও সিভিল ডিফেন্স): circulars at fireservice.gov.bd, application usually fscd.teletalk.com.bd, fee by Teletalk prepaid SMS to 16222 (FSCD space User ID, then FSCD space YES space PIN) within 72 hours — CHECK OFFICIAL circular for exact method. - Recent pattern (Apr 2026): largest post Firefighter, plus driver, office assistant, office support staff etc.; general posts age 18-32 but Firefighter/Nursing Attendant age 18-20, education post-wise Class 8/SSC/HSC/degree, unmarried + physical/medical/field tests for Firefighter/Driver, fee reported Tk 112/56 post-wise. Exact education/height/chest standards conflicted between job sites — read current official circular PDF, do not rely on copied summaries. - Guard: Station Officer (grade-12 non-cadre) is recruited through BPSC (bpsc.gov.bd), separate from FSCD Teletalk posts. Never pay anyone for job; dates/vacancies/fees CHECK OFFICIAL.",
 "source": "FSCD Apr 2026 circular secondary reports (fireservice.gov.bd, fscd.teletalk.com.bd, SMS 16222, firefighter age 18-20) + Daily Star Station Officer via BPSC; physical standards conflicted, omitted. Checked 2026-12-21; circular CHECK OFFICIAL."
},
{
 "id": "money-bo-account-share-market-bsec-cdbl",
 "topic": "money",
 "keywords": [
  "BO অ্যাকাউন্ট কী শেয়ার বাজার",
  "bo account beneficiary owner cdbl",
  "শেয়ার কিনতে BO হিসাব লাগে",
  "bsec cdbl dp broker account",
  "bo account annual fee 150 taka",
  "ipo abedon bo account"
 ],
 "text": "- BO account = Beneficiary Owner account: electronic account at Central Depository Bangladesh PLC (CDBL, cdbl.com.bd) holding listed shares/securities in your name; needed to trade shares and apply for IPO. Open through a Depository Participant (DP) — BSEC/CDBL-registered broker/merchant bank — with NID, bank account, photo, signature, mobile/email; online opening selecting DP also available. Regulator is BSEC (sec.gov.bd); exchanges DSE dse.com.bd, CSE cse.com.bd. - Fees CHECK OFFICIAL: annual BO maintenance reported cut Tk 450 to Tk 150/year from FY2025-26 (BSEC decision Sep 2025); opening fee varies by DP/broker — confirm DP/CDBL schedule before opening, arrears may apply. - Risk warning (not investment advice): share price can fall, capital can be lost, no return is guaranteed. Beware Facebook/YouTube rumours, guaranteed-profit and fake adviser scams; verify company news on BSEC/DSE/CSE official announcements, use only authorised intermediaries, never share BO/bank password or OTP.",
 "source": "CDBL participants page cdbl.com.bd + BSEC investor education sec.gov.bd; BO fee Tk 150 FY2025-26 Financial Express/UNB Sep-Oct 2025. Checked 2026-12-21; fees CHECK OFFICIAL."
},
{
 "id": "money-credit-card-dual-currency-travel-quota",
 "topic": "money",
 "keywords": [
  "ডুয়াল কারেন্সি কার্ড পাসপোর্ট এন্ডোর্সমেন্ট ট্রাভেল কোটা",
   "ডুয়াল কারেন্সি কার্ড",
   "ট্রাভেল কোটা কার্ড",
   "পাসপোর্ট এন্ডোর্সমেন্ট কার্ড",
   "ক্রেডিট কার্ড ডুয়াল কারেন্সি পাসপোর্ট এন্ডোর্সমেন্ট",
  "dual currency card passport endorsement bangladesh",
  "travel quota 18000 dollar card",
  "credit card interest 25 percent bangladesh bank",
  "dollar part card passport chara chole na",
  "erq account exporter retention quota"
 ],
 "text": "- Dual-currency/international card in Bangladesh: taka part works at home; dollar part for travel/foreign online payment normally needs passport + Authorized Dealer bank endorsement of travel-quota amount on passport + bank activation of foreign-currency/e-commerce feature. Card spending uses same annual travel entitlement, not extra. Bangladesh Bank FEPD circular 6 Sep 2026: adult resident travel quota up to USD 18,000/year (minor under 12: 50%), cash USD notes max USD 5,000 within it; online international card payment generally capped USD 300/transaction as reported — CHECK OFFICIAL bb.org.bd + own bank, limits change. Without passport endorsement dollar part generally does not work; prepaid/other-person card is not a safe substitute for official payments. - ERQ account is only for qualifying export earnings retained in foreign currency at AD bank (reported up to 50% software/ICT, 30% other services) — not a general way to buy dollars. - Credit card caution: Bangladesh Bank guideline reported interest cap 25%/year on outstanding balance only, interest-free period for purchases till due date, none for cash withdrawal; paying only minimum due avoids late fee but interest keeps growing — pay full statement balance by due date if possible. Never share PIN/OTP.",
 "source": "Bangladesh Bank FEPD-1 Circular 33, 6 Sep 2026 travel quota USD 18,000 official PDF; endorsement/ERQ/credit-card guideline via TBS/New Age/Daily Star reports of BB circulars 2026. Checked 2026-12-21; limits CHECK OFFICIAL."
},
{
 "id": "health-cpr-choking-first-aid",
 "topic": "health",
 "keywords": [
  "সিপিআর কিভাবে দিতে হয় বুক চাপ দিতে হয়",
   "সিপিআর কিভাবে দিতে হয় বুক চাপ",
  "cpr chest compression 100 120 per minute",
  "গলায় খাবার আটকে গেলে কী করবো",
  "choking back blows abdominal thrusts",
  "শিশুর গলায় আটকালে পেটে চাপ নয়",
  "aed machine use heart attack first aid"
 ],
 "text": "- CPR (হৃদপিণ্ড বন্ধ/অজ্ঞান, স্বাভাবিক শ্বাস নেই): call 999 immediately (speaker), start chest compressions centre of chest, 100-120 per minute, adult depth 5-6 cm, allow chest recoil. Trained/willing: 30 compressions : 2 rescue breaths; untrained/unwilling: continuous hands-only compressions. Send someone for AED if available, switch on, follow voice prompts, resume compressions after shock/no-shock. Child depth about 5 cm, infant about 4 cm (one-third chest); trained paediatric rescuers give breaths more (5 initial, then 15:2) — follow current training/999 operator. - Choking adult/child over 1 year: if can cough/speak encourage coughing; if cannot cough/speak/breathe, lean forward up to 5 sharp back blows between shoulder blades, then up to 5 abdominal thrusts (fist above navel, pull in/up), alternate, call 999; CPR if becomes unresponsive. - Infant under 1 year: NEVER abdominal thrusts — face-down head lower than chest up to 5 back blows, then face-up up to 5 chest thrusts. General information only, not substitute for hands-on training.",
 "source": "NHS/Resuscitation Council UK CPR + choking guidance (100-120/min, 5-6 cm, 30:2, back blows/abdominal thrusts, infant chest thrusts) + 999 Bangladesh emergency. Checked 2026-12-21."
},
{
 "id": "health-anaemia-iron-deficiency",
 "topic": "health",
 "keywords": [
  "রক্তশূন্যতা হিমোগ্লোবিন কত কম হলে",
  "anaemia haemoglobin cutoff women 12 men 13",
  "আয়রন ঘাটতি রক্তস্বল্পতা খাবার",
  "iron deficiency anaemia symptoms food",
  "গর্ভবতী আয়রন ফলিক অ্যাসিড ট্যাবলেট",
  "rokto shunnota iron tablet pregnancy"
 ],
 "text": "- Anaemia (রক্তশূন্যতা): haemoglobin/red blood cells lower than normal, body gets less oxygen; tiredness, breathlessness, palpitations, pale skin, headache can occur but symptoms alone do not diagnose — blood test + cause-finding needed. Causes include iron/nutrient deficiency (most common nutritional cause), heavy menstruation, pregnancy/blood loss, infection, chronic disease, inherited disorders like thalassaemia. - WHO haemoglobin cut-offs (anaemia below, g/dL): non-pregnant women <12.0, men <13.0, pregnancy 1st/3rd trimester <11.0, 2nd <10.5; children cut-offs lower by age. Doctor interprets with age/pregnancy/illness. - Iron-rich foods: meat, lentils/beans/peas, dark-green leafy vegetables, fortified cereals, dried fruit. Pregnancy: WHO recommends daily 30-60 mg elemental iron + 400 microgram folic acid; Bangladesh programme reported 60 mg iron + 0.4 mg folic acid with 180+ tablets emphasis — current schedule CHECK OFFICIAL DGHS/IPHN/ANC provider, take only as advised. See doctor promptly: suspected anaemia, pregnancy symptoms, heavy bleeding, black/bloody stool, severe breathlessness.",
 "source": "WHO Anaemia fact sheet + WHO 2024 haemoglobin cut-offs + WHO eLENA pregnancy IFA; NHS iron-deficiency foods; Bangladesh IFA programme peer-reviewed reports, schedule CHECK OFFICIAL. Checked 2026-12-21."
},
{
 "id": "agriculture-mustard-sarisha-cultivation",
 "topic": "agriculture",
 "keywords": [
  "সরিষা চাষের সময় কার্তিক মাস",
  "mustard cultivation bangladesh rabi sarisha",
  "bari sarisha 14 17 18 jat",
  "সরিষা বীজের হার হেক্টর সারি দূরত্ব",
  "sarisha chash aman dhaner por boro age",
  "mustard harvest 75 90 days tori"
 ],
 "text": "- Mustard (সরিষা): Rabi winter oilseed, fits after Aman rice and before Boro with short-duration varieties. Sowing roughly mid-October to mid-November (Kartik), by region/soil moisture; short-duration type by early November helps escape disease peak. Sandy loam/loam, fine tilth, drainage, enough moisture for germination; does not tolerate waterlogging. - Varieties named in BARI/DAE sources: BARI Sarisha-14, -15, -17, -18, Binasarisha-9, Tori-7 — current recommended variety by district CHECK OFFICIAL DAE/BARI. Seed rate about 6-7 kg/hectare (rai types 7-8 kg/ha), row sowing 30 cm between rows eases weeding/fertilising. Duration: tori types about 70-90 days, rai types 90-120 days; BARI Sarisha-14 reported 75-90 days. Weed about 10-12 days and again 20-25 days after sowing before flowering. - Fertiliser/pesticide dose: CHECK DAE/BARI current recommendation + label, never guess. Mustard flowers also support bees/honey in winter.",
 "source": "BARI handbook/trial summaries + DAE-linked reports (Kartik sowing, BARI Sarisha varieties, 6-7 kg/ha, 30 cm rows, tori 70-90 days). Checked 2026-12-21; variety/dose CHECK DAE."
},
{
 "id": "agriculture-beekeeping-honey-bd",
 "topic": "agriculture",
 "keywords": [
  "মৌমাছি পালন মধু চাষ বাংলাদেশ",
  "beekeeping honey bangladesh apis cerana",
  "মৌ বাক্স প্রশিক্ষণ বিসিক ডিএই",
  "honey season december june mustard",
  "খাঁটি মধু চেনার উপায় ভেজাল",
  "apis dorsata sundarban honey wild"
 ],
 "text": "- Beekeeping in Bangladesh: Banglapedia records 4 honeybee species — Apis cerana indica (commercially raised in wooden box hives with removable frames), Apis mellifera (also boxed), Apis dorsata (wild, trees/cornices, Sundarbans honey collectors, not domesticated in boxes), Apis florea. Modern box: capped combs uncapped, honey extracted by centrifugal extractor without destroying comb; bees also pollinate 60+ crops. - Season: most honey December-June, peak February-April; boxes moved to mustard fields in winter, then litchi/coriander/other flowers by district. Training: DAE upazila training, BSCIC and Bangladesh Institute of Apiculture (est. 1981) — current dates/box supply/loan CHECK OFFICIAL. Learn with protective clothing/training before starting; sting allergy can be life-threatening — swelling of lips/throat or breathing difficulty call 999. - Honey purity: home tests cannot reliably prove purity, crystallisation alone is not proof of adulteration; BSTI standard BDS 1039:2022 limits include moisture max 23%, sucrose max 5% — buy BSTI-marked/trusted source, CHECK OFFICIAL BSTI.",
 "source": "Banglapedia Bee/Honey/Apiculture/BIA (4 species, box hive, Dec-Jun peak Feb-Apr, DAE/BSCIC training) + BSTI BDS 1039:2022 limits + NHS anaphylaxis. Checked 2026-12-21; training CHECK OFFICIAL."
},
{
 "id": "law-copyright-act-2023-bangladesh",
 "topic": "law",
 "keywords": [
  "কপিরাইট আইন ২০২৩ রেজিস্ট্রেশন বাধ্যতামূলক",
   "কপিরাইট আইন ২০২৩ বাংলাদেশ",
  "copyright act 2023 bangladesh registration",
  "লেখা ছবি ভিডিও কপি করলে কপিরাইট",
  "copyright life plus 60 years bangladesh",
  "copyright office registrar complaint",
  "fair use education copying book bangladesh"
 ],
 "text": "- Copyright Act 2023 replaced Copyright Act 2000 (effective September 2023). Protected: original literary, dramatic, musical, artistic works, films, sound recordings, photographs, software/digital works, broadcasts/performances and folklore works. Copyright arises automatically on creation — registration with Copyright Office is NOT mandatory for protection, but certificate helps as evidence of ownership in dispute. - Duration: book/song/artwork published in author's lifetime generally author's life + 60 years (from next calendar year after death; joint work last surviving author); film/sound recording/photograph/software/anonymous/government works generally 60 years from publication — related rights can differ, check Act section. - Fair use/education: research, study, criticism, review, news, teaching/examination can be permitted within limits, but NOT blanket permission to copy whole book/course and sell/share; no verified Bangladesh 10% rule. Infringement: preserve evidence, complain Registrar of Copyrights/Copyright Office, Copyright Board/civil court injunction-damages, online platform takedown objection. Fees/procedure CHECK OFFICIAL Copyright Office.",
 "source": "Copyright Act 2023 legal guides + Daily Star fair-use analysis 28 Mar 2024 + Wikimedia Commons BD duration summary; fee/procedure not official-verified. Checked 2026-12-21; CHECK OFFICIAL."
},
{
 "id": "law-hindu-marriage-registration-2012",
 "topic": "law",
 "keywords": [
  "হিন্দু বিবাহ নিবন্ধন আইন ২০১২",
  "hindu marriage registration bangladesh optional",
  "হিন্দু বিয়ে রেজিস্ট্রেশন বাধ্যতামূলক কি",
  "hindu marriage registrar upazila certificate",
  "hindu biye nibondhon boyos 21 18"
 ],
 "text": "- Registration of Hindu Marriage Act 2012 (Act 40 of 2012, in force 27 Jan 2013): registration of a Hindu marriage solemnized by Hindu Sastra/customs is OPTIONAL, not mandatory — section 3 says marriage may be registered, and validity is not affected by non-registration. Registration does not create the marriage or change divorce/succession law; certificate/copy is documentary proof (useful passport/visa, bank nominee, maintenance/inheritance disputes). - Registrar: government-appointed Hindu Marriage Registrar for each city-corporation area/upazila, under District Registrar/Inspector General of Registration supervision. Either party may apply after solemnization; marriages before Act can also be registered. Age bar: male below 21 or female below 18 marriage is not registrable under this Act. - Fee/documents/witnesses/local registrar list: prescribed by rules — CHECK OFFICIAL district registrar office; secondary Tk 1,000 claims not official-verified here.",
 "source": "Legislative Division official PDF Registration of Hindu Marriage Act 2012 ss.3-13 (optional, validity unaffected, registrar, age 21/18). Checked 2026-12-21; fee CHECK OFFICIAL."
},
{
 "id": "science-electric-power-kwh-unit",
 "topic": "science",
 "keywords": [
  "তড়িৎ ক্ষমতা P VI কিলোওয়াট ঘণ্টা",
  "electric power p vi kwh unit calculation",
  "বিদ্যুৎ বিল ইউনিট কিভাবে হিসাব",
  "100 watt bulb 10 hour 1 unit",
  "bangladesh home voltage 220v 50hz",
  "fan 75 watt monthly unit hisab"
 ],
 "text": "- Electric power P = V x I (watt = volt x ampere); for resistor P = I^2 R = V^2/R. Energy E = P x t. Electricity bill unit = 1 kWh (kilowatt-hour): 1 kW appliance running 1 hour = 1 unit = 3.6 x 10^6 joule. Formula: units = (watt/1000) x hours. - Examples: 100 W bulb 10 hours = 0.1 x 10 = 1 unit; 1000 W iron 2 hours = 2 units; 75 W fan 8 hours/day x 30 days = 0.075 x 8 x 30 = 18 units. At 220 V drawing 0.5 A, P = 110 W (school model; AC motor real power includes power factor P = VI cos phi, nameplate watt is easier for bill estimate). - Bangladesh home supply nominal 220 V, 50 Hz (actual voltage varies; wiring/safety advice CHECK OFFICIAL DPDC/DESCO/utility + licensed electrician). kW is power rate, kWh is energy used — do not mix.",
 "source": "Standard physics P=VI, E=Pt, 1 kWh=3.6 MJ examples + IEC-derived Bangladesh 220V/50Hz listing. Checked 2026-12-21; voltage nominal."
},
{
 "id": "study-periodic-table-first-20",
 "topic": "study",
 "keywords": [
  "পর্যায় সারণি গ্রুপ পর্যায় প্রথম ২০ মৌল",
  "periodic table groups periods first 20 elements",
  "পারমাণবিক সংখ্যা ভর সংখ্যা পার্থক্য",
  "atomic number mass number neutron calculation",
  "যোজ্যতা গ্রুপ ১ ২ ১৩ ১৭",
  "sodium electron configuration 2 8 1 valency"
 ],
 "text": "- Periodic table: 118 elements arranged by increasing atomic number, 7 periods (horizontal rows) and 18 groups (vertical columns). Same main group = same outer-shell/valence electrons, similar properties. Group 1 alkali metals, 2 alkaline-earth, 3-12 transition metals, 17 halogens, 18 noble gases. Valence electrons main groups: 1->1, 2->2, 13->3, 14->4, 15->5, 16->6, 17->7, 18->8 (helium 2). Common valency: group 1->1, 2->2, 13->3, 14->4, 15->3, 16->2, 17->1, 18->0. - First 20: H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca (atomic numbers 1-20). School shell model 2,8,8: Na 2,8,1; Mg 2,8,2; Cl 2,8,7; Ar 2,8,8; K 2,8,8,1; Ca 2,8,8,2 (simplified, not universal third-shell rule). - Atomic number Z = protons (identifies element; neutral atom electrons = protons). Mass number A = protons + neutrons, neutrons = A-Z. Atomic mass on table is average isotope mass, not always whole number. Argon (Z18) before potassium (Z19) although argon atomic mass higher.",
 "source": "Chemistry LibreTexts groups/periods/valence + standard periodic table first-20/atomic number-mass definitions. Checked 2026-12-21; board wording CHECK NCTB."
},
{
 "id": "health-heart-attack-warning-999",
 "topic": "health",
 "keywords": [
  "হার্ট অ্যাটাকের লক্ষণ বুকে চাপ",
  "heart attack symptoms chest pressure 999",
  "বুকে ব্যথা হাতে চোয়ালে ছড়ায় ঘাম",
  "heart attack aspirin 300mg chew",
  "hart attack buk betha ki korbo",
  "myocardial infarction emergency bangladesh",
  "হার্ট অ্যাটাক",
  "heart attack",
  "বুকে চাপ ঘাম"
 ],
 "text": "- Heart attack (হার্ট অ্যাটাক): blood flow to part of heart muscle suddenly cut off, usually clot on ruptured fatty deposit in coronary artery; heart muscle starts dying within minutes — emergency, do not wait to see if it passes. - Warning signs: centre-chest pain/discomfort as pressure, tightness, squeezing or heaviness (not always sharp), may spread to one/both arms, shoulders, jaw, neck, back or upper belly; shortness of breath, nausea/vomiting, cold sweat, pale skin, light-headedness. Women, older people and people with diabetes may have breathlessness, unusual fatigue, indigestion-like discomfort or back/jaw pain without strong chest pain. - Act now: call 999 in Bangladesh / go to nearest hospital emergency immediately, sit/rest, do not drive yourself. Chew aspirin 300 mg only if available, not allergic, and emergency advice/clinician does not say otherwise; do not delay calling to find aspirin. Nitroglycerin only if previously prescribed for that person. If person becomes unconscious and not breathing normally, call 999 and start CPR if trained. - Guard: gas/indigestion can feel similar but chest pressure must be treated as heart attack until hospital ECG/tests prove otherwise; antacid relief does not rule it out.",
 "source": "WHO Heart attack fact sheet (symptoms, atypical women/older/diabetes, emergency care) + BHF/HSE aspirin 300mg chew if not allergic, sit/rest, call emergency. Checked 2026-12-22; Bangladesh emergency 999."
},
{
 "id": "health-stroke-fast-signs-999",
 "topic": "health",
 "keywords": [
  "স্ট্রোক চেনা মুখ বাঁকা হাত দুর্বল",
  "stroke fast face arm speech time",
  "কথা জড়ানো একপাশ দুর্বল স্ট্রোক",
  "stroke symptoms sudden weakness 999",
  "stroke hole ki korbo mukh beka",
  "mini stroke tia symptoms go away",
  "স্ট্রোক",
  "stroke",
  "মুখ বাঁকা কথা জড়ানো"
 ],
 "text": "- Stroke (স্ট্রোক): brain blood supply blocked by clot or bleeding in brain; every minute matters, clot-busting treatment for clot type must be given within hours of first symptoms in hospital. - FAST test: F Face — ask to smile, one side droops/uneven; A Arms — raise both arms, one weak/numb/drifts down; S Speech — slurred, confused, cannot find words or understand; T Time — call 999 / go hospital emergency immediately and note time symptoms started or last seen well. Other sudden signs: one-side numbness/weakness leg, vision loss/blur/double, balance loss/dizziness/fall, sudden severe headache, confusion. - Do: call 999 now even if signs go away after minutes (possible TIA/mini-stroke, still urgent same-day emergency assessment), keep person safe, nothing to eat/drink if swallowing/speech affected, do not give aspirin/blood thinner at home because bleeding stroke must be excluded by scan first. - Prevention long term: control blood pressure/diabetes/cholesterol, no smoking, activity, less salt — doctor plan.",
 "source": "WHO Stroke fact sheet (emergency, clot treatment within hours) + NHS FAST face/arm/speech/time + CDC BE-FAST balance/eyes. Checked 2026-12-22; Bangladesh emergency 999, no home aspirin guard."
},
{
 "id": "health-broken-bone-fracture-first-aid",
 "topic": "health",
 "keywords": [
  "হাড় ভাঙলে প্রথম সাহায্য সাপোর্ট",
  "broken bone fracture first aid splint",
  "হাড় বেরিয়ে এলে ঢোকাবো না",
  "fracture do not straighten bone xray",
  "har bhenge gele ki korbo",
  "sprain vs fracture difference xray",
  "হাড় ভাঙ",
  "broken bone",
  "fracture"
 ],
 "text": "- Suspected broken bone/fracture (হাড় ভাঙা): pain, swelling, bruising, deformity, difficulty/unable to move or bear weight; sprain/strain can look similar — only X-ray confirms. - First aid: keep person still, support injured part in position found with hand/cushion/clothing padding above and below injury, prevent unnecessary movement; arm may be supported with sling against body if comfortable. Remove rings/watch/tight items near injury early before swelling. Open fracture/bone visible: cover with sterile dressing/clean non-fluffy cloth, pressure around wound not over protruding bone to control bleeding, never push bone back. - Never straighten/realign limb or put dislocation back — can damage nerves/blood vessels. Call 999 / hospital emergency for open fracture, large bone thigh/hip/pelvis/back/neck suspected, heavy bleeding, pale/cold/clammy shock signs, numb/blue fingers-toes, severe pain or cannot move. Neck/back injury: do not move unless immediate danger, support head in line with body. Avoid food/drink if surgery/anaesthetic may be needed, unless clinician advises.",
 "source": "British Red Cross broken bone first aid + St John Ambulance fractures (support above/below, open fracture dressing, never realign, emergency transfer). Checked 2026-12-22; Bangladesh emergency 999."
},
{
 "id": "health-food-poisoning-ors-warning",
 "topic": "health",
 "keywords": [
  "খাবারে বিষক্রিয়া বমি ডায়রিয়া ওরস",
  "food poisoning vomiting diarrhoea ors",
  "পচা খাবার খেয়ে পেট ব্যথা জ্বর",
  "food poisoning dehydration blood stool doctor",
  "khabare bishokriya hole ki korbo",
  "who five keys safer food clean separate cook",
  "খাবারে বিষক্রিয়া",
  "food poisoning"
 ],
 "text": "- Food poisoning (খাবারে বিষক্রিয়া): illness from contaminated food/drink germs or chemicals; nausea/vomiting, diarrhoea sometimes bloody, stomach cramps/pain, fever, headache, weakness. Main danger is dehydration. - Home care if alert and can drink: small frequent sips ORS/oral saline and safe fluids, rest, light food when able; do not self-start antibiotic or anti-diarrhoea medicine, especially children/bloody stool — clinician decides. Continue breastfeeding for babies, seek advice early for infants. - See doctor/hospital urgently: cannot keep fluids down, very little/no urine, dry mouth, sunken eyes, dizziness/faint, unusual sleepiness/confusion, blood/black stool or vomit, high fever, severe/worsening belly pain, vomiting >2 days or diarrhoea >3 days adult (sooner child/older/pregnant/diabetes/kidney/weak immunity), blurred vision/swallowing difficulty/muscle weakness. Very watery rice-water stool with fast dehydration can be cholera — ORS + hospital immediately. - WHO five keys safer food: keep clean, separate raw/cooked, cook thoroughly, safe temperatures, safe water/raw materials.",
 "source": "NIDDK food poisoning symptoms/dehydration/seek care + WHO Five Keys to Safer Food + NHS-style duration warnings via reviewed summaries. Checked 2026-12-22; no self antibiotic guard."
},
{
 "id": "health-antibiotic-resistance-red-label-bd",
 "topic": "health",
 "keywords": [
  "অ্যান্টিবায়োটিক নিজে নিজে খাওয়া ক্ষতি",
  "antibiotic resistance self medication bangladesh",
  "লাল লেবেল অ্যান্টিবায়োটিক প্রেসক্রিপশন",
  "antibiotic red label dgda registered physician",
  "antibiotic course majhe bondho korle",
  "cold flu antibiotic kaj kore na virus",
  "অ্যান্টিবায়োটিক",
  "antibiotic"
 ],
 "text": "- Antibiotic resistance (অ্যান্টিবায়োটিক রেজিস্ট্যান্স): bacteria learn to survive antibiotic, so infection becomes harder/costlier to treat; overuse/misuse in people and agriculture drives it. Antibiotics treat bacterial infections, not common cold/flu/most viral sore throat/cough. - Bangladesh rule on pack: red identification mark/label on antibiotics for human and veterinary use from Dec 2022, text says do not take/use without prescription of registered physician (DGDA/WHO Bangladesh). Pharmacy suggestion alone is not prescription. - Safe use: take only prescribed antibiotic, exact dose/time/duration doctor gave; do not share, do not use leftover/old prescription for new illness, do not demand antibiotic for viral illness, tell doctor allergy/pregnancy/kidney-liver disease/other medicines. If severe rash, swelling lips/tongue, breathing difficulty after antibiotic call 999. Fever/pain medicine and fluids may help viral illness, but worsening/breathing difficulty/dehydration needs doctor. - Guard: stopping/starting by feeling better alone can mislead; if side effect or no improvement, contact prescriber instead of switching yourself.",
 "source": "WHO Bangladesh red label antibiotics DGDA Dec 2022 + WHO AMR Bangladesh packaging/stewardship 2024 (self-medication, Watch overuse). Checked 2026-12-22."
},
{
 "id": "health-kidney-protection-ckd-tests",
 "topic": "health",
 "keywords": [
  "কিডনি ভালো রাখা উপায় পরীক্ষা",
  "kidney disease prevention creatinine urine acr",
  "ডায়াবেটিস উচ্চ রক্তচাপ কিডনি ক্ষতি",
  "chronic kidney disease symptoms swelling foamy urine",
  "kidni bhalo rakhbo kivabe pani",
  "painkiller ibuprofen kidney damage",
  "কিডনি",
  "kidney"
 ],
 "text": "- Kidney protection (কিডনি): chronic kidney disease often has no early symptoms; diabetes and high blood pressure are leading causes, also heart disease, obesity, smoking, repeated kidney infection/stones, long misuse of some painkillers. WHO notes kidney disease in about 1 in 5 people with hypertension and 4 in 10 with diabetes. - Protect: control blood pressure and blood sugar with doctor plan, less salt, balanced food, regular activity/healthy weight, no smoking, drink water normally unless doctor restricts fluid; avoid self-medicating anti-inflammatory painkillers such as ibuprofen/diclofenac especially if kidney disease/dehydration/older/pregnant — ask clinician/pharmacist. - Tests doctor may use: blood creatinine/eGFR and urine albumin-creatinine ratio (ACR)/urine test, blood pressure; diabetes/hypertension/heart disease/family kidney disease need regular testing as advised. Warning signs later: foamy/bloody urine, much less urine, swelling feet/face, breathlessness, nausea, itching, unusual tiredness — see doctor promptly, emergency if breathless/chest pain/confusion/no urine. Dialysis/transplant decisions are specialist only; herbal cure claims are unsafe.",
 "source": "WHO kidney disease resolution/fact sheet summaries (hypertension/diabetes link, control BP/diabetes) + NHS-style kidney protection/NSAID caution. Checked 2026-12-22; tests clinician-decided."
},
{
 "id": "health-family-planning-services-bd",
 "topic": "health",
 "keywords": [
  "পরিবার পরিকল্পনা সেবা কোথায় পাবো",
  "family planning methods bangladesh dgfp",
  "জন্মনিয়ন্ত্রণ পিল ইনজেকশন ইমপ্লান্ট কপারটি",
  "contraceptive pill injectable implant iucd condom",
  "poribar porikolpona community clinic uhfuc",
  "long acting reversible contraception larc bangladesh",
  "পরিবার পরিকল্পনা",
  "family planning"
 ],
 "text": "- Family planning (পরিবার পরিকল্পনা) Bangladesh: Directorate General of Family Planning (DGFP) is main government body; services through community clinics, satellite clinics, Union Health and Family Welfare Centres (UHFWC), Upazila Health Complex, Maternal and Child Welfare Centres, district hospitals and Family Welfare Assistant/Family Welfare Visitor field network; availability varies by facility/day — CHECK local facility/DGFP. - Methods commonly offered/counselled: male condom, oral pill, injectable, implant, IUCD/Copper-T, permanent methods for eligible couples after counselling/consent; emergency contraception and method switching need provider/pharmacist advice promptly, especially missed pill/unprotected sex. Long-acting implant/IUCD and permanent methods usually need trained provider facility, not home. - Choice depends health, breastfeeding, blood pressure/migraine/smoking, future pregnancy plan and side effects — provider screening matters; condom also protects against sexually transmitted infections/HIV, other methods do not. Seek care urgently: severe belly pain, heavy bleeding, faint, severe headache/vision change on pill, implant/IUCD thread missing with pregnancy symptoms. Fees/stock/camp dates change — CHECK OFFICIAL local facility, never broker.",
 "source": "DGFP role + Bangladesh facility surveys 2014/2017 (UHFWC FWV, pill/injectable/condom availability, LARC lower) + community/satellite clinic network studies. Checked 2026-12-22; local availability CHECK OFFICIAL."
},
{
 "id": "health-adolescent-health-menstrual-nutrition",
 "topic": "health",
 "keywords": [
  "কিশোর কিশোরীর স্বাস্থ্য মাসিক পুষ্টি",
  "adolescent health menstrual hygiene anaemia",
  "মাসিকের সময় পরিচ্ছন্নতা প্যাড বদলানো",
  "teenage girl iron food heavy period doctor",
  "kishori shastho mashik betha",
  "adolescent mental health sleep exercise screen",
  "কিশোর কিশোরী",
  "adolescent health",
  "মাসিক পরিচ্ছন্নতা"
 ],
 "text": "- Adolescent health (কিশোর-কিশোরী, age 10-19): growth, puberty, nutrition, sleep, activity, mental health and safety all matter. Girls risk anaemia from growth + menstrual blood loss + low iron food; Bangladesh adolescent anaemia has been reported high in studies, exact current rate depends survey — do not quote one rate as final. Iron foods: meat/egg/fish, lentils/beans, dark-green leafy vegetables, fortified food; vitamin-C food with plant iron helps absorption. Iron/folic tablet only programme/provider advice. - Menstrual hygiene: use clean pad/cloth/menstrual product, change regularly and when wet, wash hands before/after, wash reusable cloth with soap, dry fully in sun/air, store clean; bathe normally. Period pain mild can be eased heat/rest; see doctor if very heavy bleeding soaking quickly, bleeding >7 days, severe pain missing school repeatedly, faint/pale/breathless, fever/foul discharge, no period by age 15 or periods stop after starting. - Daily: balanced meals, outdoor activity, enough sleep, limit sugary drinks/screen late night, no smoking/vaping/alcohol, talk trusted adult/doctor for mood/self-harm thoughts — emergency 999 if immediate danger.",
 "source": "WHO adolescent/anaemia guidance + UNICEF Bangladesh MICS 2025 menstrual materials/privacy data + Bangladesh adolescent anaemia studies. Checked 2026-12-22; rates survey-dependent."
},
{
 "id": "health-older-people-care-falls",
 "topic": "health",
 "keywords": [
  "বয়স্ক মানুষের যত্ন পড়ে যাওয়া প্রতিরোধ",
  "older people care falls prevention home safety",
  "বুড়ো বাবা মা ওষুধ চোখ কান পরীক্ষা",
  "elderly balance exercise medicine review vision",
  "boyosko manush jotno pore jawa",
  "dementia confusion older person doctor",
  "বয়স্ক মানুষের যত্ন",
  "older people care",
  "elderly falls"
 ],
 "text": "- Older people care (বয়স্ক যত্ন): severe weakness, frequent falls, confusion, incontinence, depression, persistent pain and loneliness are not simply normal ageing — assess treatable causes. WHO ICOPE focuses mobility, cognition, hearing, vision, nutrition, mood and continence together. - Falls prevention: balance/strength exercise as able, review medicines causing dizziness/low BP with doctor (never stop yourself), eye/hearing check, safe footwear, home hazards remove loose mats/cords/clutter, good light, bathroom grab support/non-slip, walking aid if advised. After fall with head injury, blood-thinner use, vomiting, confusion, severe pain/deformity, cannot bear weight call 999/hospital. - Daily care: regular meals/protein as doctor allows, fluids unless restricted, activity/social contact, sleep routine, vaccination/health checks as advised, blood pressure/diabetes medicine list kept updated. Sudden confusion can be infection/dehydration/medicine problem — urgent doctor, not wait. Respect independence/privacy, involve older person in decisions; carer also needs rest/support.",
 "source": "WHO Falls fact sheet + WHO ICOPE ageing (mobility/cognition/hearing/vision/nutrition/mood/continence, medicine/vision/home hazard review). Checked 2026-12-22."
},
{
 "id": "health-cancer-warning-signs-early-check",
 "topic": "health",
 "keywords": [
  "ক্যান্সারের সতর্ক লক্ষণ গোটা রক্তপাত",
  "cancer warning signs lump bleeding weight loss",
  "ওজন কমে যাওয়া ক্ষত শুকায় না কাশি",
  "early cancer diagnosis biopsy screening",
  "cancer lokkhon hole doctor test",
  "breast lump painless nipple discharge check",
  "ক্যান্সার",
  "cancer warning",
  "ক্যান্সার হলে",
  "ক্যান্সারের লক্ষণ"
 ],
 "text": "- Cancer warning signs (ক্যান্সার সতর্ক লক্ষণ): most such signs have other causes and do not prove cancer, but new/persistent/unexplained change should be checked early because early-found cancer may be easier to treat. - Get doctor check: new lump/swelling anywhere incl breast/neck/armpit/groin even painless, unusual bleeding/bruising, blood urine/stool/vomit/cough, bleeding between periods/after sex/after menopause, weight loss without trying, appetite loss, unusual tiredness, night sweats/fever returning, persistent pain, sore/ulcer mouth/skin not healing, white/red mouth patch, hoarseness/cough persisting, swallowing difficulty, bowel/bladder habit change, mole/wart change size/colour/bleeding. - Doctor may examine and arrange blood tests, imaging, endoscopy or biopsy; biopsy tissue examination confirms many cancers, symptom list alone cannot diagnose. Screening is testing people without symptoms for some cancers where programme offers it — local availability/age CHECK OFFICIAL DGHS/hospital. Urgent 999/hospital: vomiting blood, black tarry stool/heavy bleeding, faint, breathlessness, severe pain. Avoid herbal cure/delay and tobacco/areca nut/alcohol risk.",
 "source": "WHO Cancer fact sheet + WHO Guide to Cancer Early Diagnosis common symptoms table (breast/cervix/colorectal/oral) + NHS-style red flags. Checked 2026-12-22; screening CHECK OFFICIAL."
},
{
 "id": "health-eye-care-screen-20-20-20",
 "topic": "health",
 "keywords": [
  "চোখের যত্ন মোবাইল কম্পিউটার ২০ ২০ ২০",
  "eye care screen 20 20 20 rule",
  "চোখ জ্বালা শুকনো মাথা ব্যথা স্ক্রিন",
  "digital eye strain dry eyes blink distance",
  "mobile beshi dekhle chokh kharap",
  "blue light glasses evidence eye strain",
  "চোখের যত্ন",
  "eye care screen",
  "20-20-20"
 ],
 "text": "- Eye care with screens (চোখের যত্ন): long near focus + blinking less can cause digital eye strain — dry/burning eyes, blur, headache, tired eyes; this discomfort usually temporary, screen blue light at ordinary use has not been shown to permanently damage retina, and blue-light glasses are not essential for most people. - 20-20-20 rule: every 20 minutes look at something about 20 feet/6 metres away for 20 seconds, blink fully; longer break after continuous work. Screen about arm length, top at/slightly below eye level, brightness match room, reduce glare, good posture, children outdoor daylight time and breaks. Do not rub eyes with dirty hands; artificial tears/eye drops only pharmacist/doctor advice, never steroid/antibiotic drops self-started. - Eye test/doctor if persistent blur, one-eye vision change, double vision, eye pain/redness with vision change, light flashes/floaters shower/curtain shadow, injury/chemical splash — chemical rinse clean water and emergency care immediately. Diabetes/hypertension need regular eye checks as advised.",
 "source": "WHO 20-20-20 screen break message + American Optometric Association/American Academy Ophthalmology digital eye strain guidance summaries. Checked 2026-12-22."
},
{
 "id": "health-scabies-ringworm-skin-itch",
 "topic": "health",
 "keywords": [
  "দাদ খোসপাঁচড়া চুলকানি চিকিৎসা",
  "scabies ringworm itching treatment household",
  "রাতে চুলকানি আঙুলের ফাঁকে ফুসকুড়ি",
  "scabies permethrin whole family wash bedding",
  "dad khos pachra hole ki korbo",
  "fungal ringworm antifungal cream steroid na",
  "খোসপাঁচড়া",
  "scabies",
  "দাদ খোসপাঁচড়া",
  "ringworm",
  "পরিবারের সবাইকে চিকিৎসা"
 ],
 "text": "- Scabies (খোসপাঁচড়া): tiny mite burrows skin, intense itching especially night, rash/burrows finger webs, wrists, elbows, armpits, waist, groin/genitals; spreads close skin contact and sometimes bedding/clothing, not simply poor hygiene. Ringworm/dad is fungal ring-shaped dry itchy patch with raised edge, not a worm; scabies and ringworm treatment differ, so pharmacist/doctor diagnosis matters if unsure. - Scabies: treat patient and all household/close contacts same time even no symptoms, using clinician/pharmacist-recommended cream/lotion exactly as directed (commonly permethrin 5% whole body, repeat after 7 days when advised); wash bedding/clothing/towels hot soapy water and sun-dry, seal unwashable items at least 3 days. Itching can continue 1-4 weeks after successful treatment; return if new burrows/rash after 2-4 weeks, pus/yellow crust/fever/spreading pain. - Ringworm: antifungal cream as directed, keep area clean/dry, do not share towels, avoid steroid/combination fairness creams self-use because fungus can worsen/hide; scalp/nail/widespread, diabetes/weak immunity or no improvement needs doctor. Emergency: face/lip swelling, breathing difficulty, blistering skin, eye involvement.",
 "source": "WHO EMRO scabies guidance + MSF scabies guidelines (permethrin repeat 7 days, contacts simultaneous, bedding decontamination, itch persists) + WHO/NHS ringworm antifungal summaries. Checked 2026-12-22."
},
{
 "id": "money-student-banking-account-bd",
 "topic": "money",
 "keywords": [
  "ছাত্রদের ব্যাংক অ্যাকাউন্ট স্টুডেন্ট ব্যাংকিং বয়স",
  "student banking account bangladesh bank age 25",
  "স্কুল ব্যাংকিং অভিভাবক ১৮ বছরের নিচে",
  "school banking guardian under 18 student account",
  "chhatro bank account khulbo kivabe boyos",
  "student account monthly deposit 25000 balance 3 lakh"
 ],
 "text": "- Student Banking (ছাত্রদের ব্যাংক অ্যাকাউন্ট), Bangladesh Bank: School Banking renamed Student Banking in Feb 2026 policy reports. Two groups: under 18 school/college students open and operate with father/mother/legal guardian, both student and guardian KYC/forms signed by guardian, no cheque book, debit/TakaPay card may be given, no service charge except govt fees reported; age 18-25 university students can open and operate alone, may get cheque book, debit/credit/international card subject bank approval, reported 50% discount on many bank charges except govt fees. - Limits reported for under-18: monthly deposit max Tk 25,000, balance max Tk 3 lakh, monthly withdrawal Tk 15,000, up to Tk 25,000 on guardian application. At 18 account converts to regular savings or 18-25 student banking with consent and full KYC; at 25 converts to regular savings with consent. - Documents usually: student birth registration/NID, student ID or latest tuition receipt, guardian NID and photo, nominee info; bank list varies CHECK bank. Minimum initial deposit old school banking guideline Tk 100, confirm current bank. - Guard: credit card/loan is not automatic, bank checks eligibility and guardian guarantee where required; never share OTP/PIN, scholarship/tuition money only through own account.",
 "source": "Bangladesh Bank school banking guideline 2013 (age 6-below18, guardian, Tk100) + BB Feb 2026 Student Banking policy via TBS and Shahjalal Islami Bank summary (18-25, limits, cards). Checked 2026-12-22; bank charges CHECK OFFICIAL."
},
{
 "id": "money-sme-cmsme-loan-bd",
 "topic": "money",
 "keywords": [
  "ছোট ব্যবসার ঋণ এসএমই লোন জামানত ছাড়া",
  "sme cmsme loan bangladesh bank refinancing women 5 percent",
  "নতুন উদ্যোক্তা ঋণ ৭ শতাংশ পুনঃঅর্থায়ন",
  "new entrepreneur cmsme loan collateral personal guarantee",
  "chhoto bebshar loan kothay pabo ki lage",
  "cmsme working capital refinancing 9 percent 2026"
 ],
 "text": "- SME/CMSME loan (ছোট ব্যবসার ঋণ): CMSME = cottage, micro, small and medium enterprise. Loan is taken from bank/financial institution branch, not directly from Bangladesh Bank; BB refinancing schemes lower rate for some groups. BB FAQ: women entrepreneurs and disabled persons in small enterprise max 5% under refinancing, new entrepreneurs cottage/micro/small max 7%, rural agro-processing industry max 7%; women can get up to Tk 25 lakh on personal guarantee under refinancing reports, new entrepreneur scheme may allow above Tk 10 lakh without collateral based banker-customer relation, venture and market. - June 2026 CMSME working-capital refinancing fund Tk 5,000 crore reported: active CMSME facing working capital shortage, bank max 9% to borrower, 3-6 months grace, CIB defaulter not eligible, bank bears recovery risk and may take collateral. Rates/schemes change CHECK OFFICIAL bank/BB. - Papers usually: trade licence, NID, TIN, bank statement, business proof/photos, project/business plan, guarantor, stock/mortgage papers if asked, IRC/ERC for import-export. CIB report is checked, existing default hurts. - Guard: no broker fee for guaranteed loan, read total interest/fees/EMI and collateral deed before signing, keep trade licence and tax papers updated.",
 "source": "Bangladesh Bank SME and Special Programmes FAQ bb.org.bd (CMSME, 5%/7% refinancing, collateral types) + Jun 2026 CMSME Tk5,000cr working capital refinancing reports Dhaka Tribune/Ittefaq. Checked 2026-12-22; CHECK OFFICIAL."
},
{
 "id": "jobs-youth-development-training-loan-dyd",
 "topic": "jobs",
 "keywords": [
  "যুব উন্নয়ন প্রশিক্ষণ ঋণ ১৮ থেকে ৩৫",
  "department youth development training loan dyd bangladesh",
  "যুব উন্নয়ন অধিদপ্তর ফ্রিল্যান্সিং কম্পিউটার প্রশিক্ষণ",
  "youth development freelancing training 18 35 hsc certificate",
  "jubo unnoyon proshikkhon loan kivabe pabo",
  "dyd upazila youth office training certificate self employment"
 ],
 "text": "- Department of Youth Development (যুব উন্নয়ন অধিদপ্তর, DYD) under Ministry of Youth and Sports: skill training for unemployed youth age 18-35 for self-employment. District/upazila youth offices and youth training centres run institutional and non-institutional trades by local demand: computer/ICT, freelancing, garment, block-batik, electrical/house wiring, electronics, refrigeration-AC, mobile servicing, livestock/poultry/fish, agriculture and others. Duration varies: short upazila courses days-weeks, many institutional courses 1-6 months, freelancing project reported 3 months/600 hours HSC age 18-35 in all 64 districts. - Apply through notice: official DYD/district/upazila office and dyd.gov.bd notices, some projects online form; eligibility education differs by trade, certificate after completion. Allowance/food/accommodation only if project notice says, do not assume every course pays. - After training, DYD microcredit/self-employment loan assistance and bank linkage may be available for trained youth/group, amount/service charge/terms change by programme and bank MoU, CHECK OFFICIAL upazila youth office. Training certificate alone does not guarantee loan or job. - Guard: verify notice on govt site/office, never pay broker for seat/loan, keep certificate and project plan for bank.",
 "source": "DYD Activities 2024 official brochure (trades, upazila 7-21 days, certificate, loan assistance) + UNB/BSS 2026 DYD training and freelancing project reports age 18-35. Checked 2026-12-22; course/loan terms CHECK OFFICIAL."
},
{
 "id": "gov-probashi-card-wewb-benefits",
 "topic": "gov",
 "keywords": [
  "প্রবাসী কার্ড সুবিধা জনতা ব্যাংক পাইলট",
   "প্রবাসী কার্ড",
   "probashi card",
   "প্রবাসী কার্ড সুবিধা",
  "probashi card benefits dual currency debit janata bank",
  "প্রবাসী কল্যাণ বোর্ড সদস্য মৃত্যু অনুদান ৩ লাখ",
  "wewb membership death grant 300000 burial 35000",
  "probashi kallyan card subidha ki ki",
  "wage earners welfare board fee 5500 insurance 1000"
 ],
 "text": "- Two different things: (1) Probashi Card pilot announced 2026: dual-currency debit card first issued by Janata Bank, later Probashi Kallyan Bank, target reports 50,000 by Dec 2026 and 200,000 by Jun next year; announced benefits include airport lounge/meet-greet/priority immigration booth, ticket/hotel discount, hospital booth/discount, free body transport, returnee rehabilitation/insurance, priority land registration/mutation/utility/licence, remittance reward points/credit scoring/loan, priority NID/passport/consular. Eligibility/application/fee and which benefits are actually active CHECK OFFICIAL bank/ministry, pilot announcement is not guarantee every benefit everywhere. - (2) Wage Earners Welfare Board (WEWB, wewb.gov.bd) membership through BMET clearance or mission/portal.wewb.gov.bd: welfare fee reported Tk 5,500 from 1 Oct 2026 plus Tk 1,000 insurance. If covered worker dies abroad family grant Tk 3 lakh by bank transfer after documents, Tk 35,000 cheque at airport for transport/burial, body repatriation help, medical help sick/injured returnee and children scholarship as rules. - Guard: keep BMET clearance/membership proof, family bank account and heirship papers ready; claim through mission labour wing/WEWB/DEMO, no broker.",
 "source": "UNB/bdnews24 Probashi Card pilot reports 2026 (Janata Bank, benefits, targets) + WEWB benefit/fee reports Sep-Oct 2026 (Tk5,500+1,000, Tk3 lakh, Tk35,000). Checked 2026-12-22; active benefits CHECK OFFICIAL."
},
{
 "id": "gov-baggage-rules-2025-bd",
 "topic": "gov",
 "keywords": [
  "বিদেশ থেকে আসার ব্যাগেজ নিয়ম সোনা মোবাইল",
   "বিদেশ থেকে আসলে কয়টা নতুন ফোন",
   "সোনার গয়না শুল্ক ছাড়া কত গ্রাম",
   "ব্যাগেজে সোনা মোবাইল শুল্কমুক্ত",
   "gold jewellery duty free baggage phone",
  "bangladesh baggage rules 2025 gold 100 gram mobile",
  "ব্যাগেজ ঘোষণা কাস্টমস লাল চ্যানেল ডলার",
  "baggage declaration customs red channel cash 10000",
  "bidesh theke ashle koyta phone sona ana jabe",
  "non tourist passenger baggage rules sro 261 312"
 ],
 "text": "- Bangladesh baggage rules for non-tourist passengers 2025 (NBR SRO 261 Jun 2025, amended SRO 312 Jul 2025): age 12 or above up to 65 kg baggage duty-free personal items, under 12 up to 40 kg, subject item list. Mobile: 2 used phones plus 1 new phone once per calendar year duty-free; BMET card expatriate staying abroad at least 6 months may bring total 2 new phones duty-free per year reports (total 2, not 1 plus extra 2). No customs helpline number is given in this chunk, do not invent one. - Gold/silver jewellery: up to 100 g gold or 200 g silver once per year duty-free if declared, wearable ornaments. Gold bar up to 117 g/10 tola once per year with duty Tk 5,000 per tola/11.664 g, silver bar up to 234 g with scheduled duty; above limit or hidden can be confiscated. One laptop and listed personal items duty-free within rules. - Every arriving passenger submits baggage declaration online/paper as customs requires; declare dutiable goods, gold above limit, and cash above threshold in current rule, reports say cash declaration above USD 10,000 after 2025 change, CHECK OFFICIAL NBR/customs before travel because thresholds/list change. Use red channel if unsure, keep purchase receipts, commercial quantity is not personal baggage.",
 "source": "NBR Non-Tourist Passenger Baggage Rules 2025 SRO 261 + SRO 312 amendment via Financial Express/Daily Star/Daily Sun (65kg, phones, gold, declaration). Checked 2026-12-22; CHECK OFFICIAL before travel."
},
{
 "id": "law-court-case-status-online-bd",
 "topic": "law",
 "keywords": [
  "কোর্ট মামলার খবর অনলাইনে কজ লিস্ট",
  "court case status online bangladesh cause list judiciary",
  "জেলা আদালত মামলা তারিখ অনলাইন আমার আদালত",
  "district court case search causelist judiciary gov bd",
  "mamlar tarikh online dekhbo kivabe case number",
  "supreme court high court cause list case search"
 ],
 "text": "- Court case online Bangladesh: lower courts (district civil/criminal, magistrate, sessions, tribunals) use e-cause list causelist.judiciary.gov.bd, choose division/district/court type/court, open date cause list or search case number + year; shows parties, hearing date, short order/status/history where entered. Amar Adalat/My Court app and govt helpline 333 are also advertised for cause list info. - High Court Division and Appellate Division use Supreme Court supremecourt.gov.bd cause list/case search by division, bench/court, case type, number and year. Lawyer e-filing/MyCase is separate login system. - Limits: no single public NID/name database for all cases, name-only search may fail; wrong court/case type/year gives no result, online short order is not certified copy. For order sheet/judgment proof apply certified copy from concerned court record room/nakal khana through lawyer. - Guard: check next date with lawyer/court office before travel, do not pay unknown website/app for case status, never share OTP.",
 "source": "Judiciary e-cause list causelist.judiciary.gov.bd and Supreme Court supremecourt.gov.bd cause list/case search, guides checked 2026-12-22 (lower vs Supreme Court routes, 333/Amar Adalat)."
},
{
 "id": "law-flat-buying-deed-verify-bd",
 "topic": "law",
 "keywords": [
  "ফ্ল্যাট কেনার আগে দলিল যাচাই রাজউক অনুমোদন",
  "flat buying deed verification rajuk approved plan bangladesh",
  "ফ্ল্যাট জমির খতিয়ান নামজারি ডিসিআর তল্লাশি",
  "apartment cs sa rs bs khatian mutation dcr nec",
  "flat kinte ki ki kagoj jachai korbo",
  "developer power of attorney joint venture flat deed"
 ],
 "text": "- Flat buying verification Bangladesh: flat includes undivided share of land, so check whole land title plus building approval before advance. Lawyer should verify: seller/developer identity, title deed and chain/baya deeds about 25 years, CS/SA/RS/BS or city survey khatian chain matching mouza/dag/area/name, mutation khatian + DCR in owner name, updated land tax dakhila, non-encumbrance/talashi search at sub-registry for mortgage/earlier sale/agreement, court case/vested/khas risk where relevant. - Developer flat: registered joint venture agreement and registered power of attorney from landowner covering your flat, developer registration under Real Estate Development and Management Act 2010, RAJUK/other authority approved plan and land-use clearance matching floors/use/setback, completion/occupancy and utility papers for ready flat. Extra floor beyond approved plan is serious risk. - Payment by bank/pay order with registered agreement/receipt, clear handover date, flat size measurement method, parking, utility, registration/mutation cost and penalty. After registration apply mutation. - Guard: photocopy/brochure is not proof, certified copies from sub-registry/land office and independent lawyer opinion before big payment.",
 "source": "Bangladesh flat/land title checklists cross-checked Dec 2026 (deed chain 25y, CS-SA-RS-BS, mutation/DCR, NEC, RAJUK plan, PoA/JDA, REHAB/Real Estate Act 2010). Checked 2026-12-22; lawyer verification needed."
},
{
 "id": "gov-building-approval-rajuk-ecps",
 "topic": "gov",
 "keywords": [
  "বাড়ি বানানোর অনুমোদন রাজউক প্ল্যান পাস",
  "rajuk building plan approval ecps land use clearance",
  "ঢাকায় বাড়ির নকশা অনুমোদন ফরম ১০১ ৩০১",
  "dhaka construction permit planning permit occupancy certificate",
  "bari bananor onumodon pourashava rajuk ki lage",
  "rajuk approval architectural structural plumbing electrical drawing"
 ],
 "text": "- Building approval Dhaka RAJUK area: two main permissions, land use clearance/planning permit first, then construction permit/building plan approval, occupancy certificate after construction matching permit. RAJUK Electronic Construction Permitting System ECPS online since 2024 reports; land use Form 101, construction Form 301 in older/manual naming, confirm current ECPS form. - Papers/drawings usually: title deed and khatian chain, mutation/DCR, mouza/digital survey map, owner NID/photo, soil test where required, FAR/setback calculation, architectural, structural, plumbing and electrical drawings signed by RAJUK-enlisted architect/engineers, fire design/clearance for large/high building, utility clearances where required. DAP 2022-2035 land use/FAR rules apply in RAJUK area. - Outside RAJUK: city corporation/pourashava/upazila authority building approval by local rules, do not use RAJUK process there. Fees/time change and reports conflict, CHECK OFFICIAL RAJUK ECPS/rajuk.gov.bd or local authority before payment. - Guard: building extra floor/area beyond approved plan can face stop/demolition/fine and flat sale/loan problem; architect/engineer licence and approved sheet number verify.",
 "source": "RAJUK ECPS/planning permit and construction permit guides cross-checked Dec 2026 (LUC then permit then occupancy, Form101/301, four drawings, DAP). Checked 2026-12-22; fees/time CHECK OFFICIAL."
},
{
 "id": "transport-used-car-buying-brta-check",
 "topic": "transport",
 "keywords": [
  "পুরনো গাড়ি কেনার আগে যাচাই বিআরটিএ নাম ট্রান্সফার",
  "used car buying bangladesh brta ownership transfer check",
  "গাড়ির ফিটনেস ট্যাক্স টোকেন চ্যাসিস ইঞ্জিন নম্বর যাচাই",
  "car fitness tax token chassis engine number registration check",
  "purano gari kinle name transfer kivabe",
  "bsp brta vehicle fitness qr tax token verify"
 ],
 "text": "- Used car buying Bangladesh: before full payment check original digital registration certificate/smart card owner name matches seller, chassis and engine numbers physically match papers, fitness certificate valid, tax token/AIT paid with receipts, insurance, pending traffic e-case/fine and bank loan/hire-purchase clearance/NOC if loan was taken. BRTA Service Portal bsp.brta.gov.bd services include vehicle/fitness check and QR verification for e-fitness/e-tax token where available. - Ownership transfer is mandatory under Road Transport Act 2018 section 21 reports; notarised stamp deed alone does not change BRTA owner. Apply bsp.brta.gov.bd, pay fee by cc shown, TO/TTO forms, buyer TIN for private car, NID/photos/affidavit, original papers, vehicle inspection and buyer/seller biometric at BRTA circle as required, new smart card in buyer name. - Mechanic inspection separate: accident repair, odometer tamper, flood damage, engine/gearbox, tyres, papers expiry cost agree in writing who pays. - Guard: seller absent/refuses biometric, owner name mismatch, chassis tamper, loan hold or expired papers are stop signs; fees/AIT CHECK OFFICIAL BRTA portal.",
 "source": "BRTA bsp.brta.gov.bd ownership transfer/fitness services + Road Transport Act 2018 s21 and Dec 2026 transfer guides (TO/TTO, TIN, biometric, loan NOC). Checked 2026-12-22; fees CHECK OFFICIAL."
},
{
 "id": "money-etin-correction-bd",
 "topic": "money",
 "keywords": [
  "টিআইএন সংশোধন নাম ঠিকানা মোবাইল ইমেইল",
   "টিআইএন সংশোধন",
   "tin correction",
   "e-tin correction",
   "টিন সংশোধন",
  "e tin correction name address mobile email bangladesh",
  "টিন সার্টিফিকেট ভুল সংশোধন এনআইডি রিভ্যালিডেট",
  "tin certificate correction nid revalidate secure incometax",
  "tin songshodhon kivabe korbo nam bhul",
  "nbr call centre 09643717171 etin help"
 ],
 "text": "- e-TIN correction Bangladesh: official portal secure.incometax.gov.bd, correction free. Address, mobile, email and similar contact/personal fields usually Edit/Correct/Update or Change Contact after login, write update reason and save/submit; approval/status in account where shown. - Name and date of birth come from NID, cannot freely overwrite in e-TIN: correct NID first through Election Commission, then Revalidate in TIN system, then e-Return Profile Sync with TIN if return profile old. Gender correction reports via Edit/Correct/Update then sync. Parents name or circle transfer may need tax circle/DCT application with NID/supporting papers, guides conflict so ask circle/NBR. TIN number itself does not change. - Keep NID, utility bill for address, trade licence for business info if asked. Address change can affect tax circle, update before next return. NBR call centre reported 09643-717171 working hours. - Guard: type official address yourself, never pay agent/OTP for free correction, download updated certificate after approval.",
 "source": "NBR e-TIN portal guidance cross-checked Dec 2026 (secure.incometax.gov.bd, contact edit, NID-first name/DOB revalidate, sync e-Return, call centre). Checked 2026-12-22."
},
{
 "id": "money-vat-return-mushak-91",
 "topic": "money",
 "keywords": [
  "ভ্যাট রিটার্ন মূসক ৯.১ মাসিক শেষ তারিখ",
  "vat return mushak 9.1 monthly deadline 15 days bangladesh",
  "মূসক রিটার্ন নিল রিটার্ন ২০ দিন ই ভ্যাট",
  "nil vat return 20 days government bank insurer mushak",
  "vat return kivabe dibo mushak 9.1 online",
  "turnover tax mushak 9.2 vat return difference"
 ],
 "text": "- VAT return Mushak 9.1 Bangladesh: BIN-registered person files return online e-VAT vat.gov.bd for each tax period and pays net VAT. After 2026 changes, reports checked Dec 2026 say monthly return restored from 1 Oct 2026: generally within 15 days after month end, next working day if holiday; government/semi/autonomous bodies, banks, insurers and nil-return filers within 20 days. Nil return mandatory even no sale/purchase in month. - Mushak 9.1 reports taxable/exempt/zero-rated sales, output VAT, input VAT credit, VDS adjustment and net payable/refund/adjustment; Mushak 9.2 is turnover-tax enlisted return, other forms may apply no-input-credit cases, confirm current form in e-VAT. Pay by e-payment/A-Challan/Sonali gateway as portal shows, keep acknowledgement and registers/invoices. - Input credit needs valid Mushak invoice and conditions, wrong credit can be rejected with interest/penalty. Deadline extensions by NBR order happen, CHECK OFFICIAL nbr.gov.bd/vat.gov.bd for current month. - Guard: BIN password/OTP never share with unknown agent, file early before portal rush.",
 "source": "VAT and SD Act 2012 s64 as amended Oct/Nov 2026 + NBR e-VAT guides Dec 2026 (monthly restored, 15/20 days, nil return, Mushak 9.1/9.2). Checked 2026-12-22; CHECK OFFICIAL current notice."
},
{
 "id": "tech-imported-phone-duty-neir-bd",
 "topic": "tech",
 "keywords": [
  "বিদেশ থেকে ফোন আনলে শুল্ক এনইআইআর রেজিস্ট্রেশন",
   "বিদেশ থেকে ফোন আনলে",
   "ফোন আনলে শুল্ক",
   "phone duty neir",
  "imported mobile phone duty neir registration bangladesh 43.43",
  "নতুন ফোন কাস্টমস ডিউটি ১০ শতাংশ আমদানি",
  "mobile import customs duty 10 percent total tax 43.43",
  "bidesh theke phone anle tax registration lagbe",
  "unofficial phone neir block three months expatriate"
 ],
 "text": "- Imported phone duty/NEIR Bangladesh: commercial import customs duty cut 25% to 10% on 1 Jan 2026 reports, total tax incidence imported handset reported 43.43% including VAT/advance taxes, locally manufactured duty 10% to 5%; rates can change CHECK OFFICIAL NBR/BTRC. Personal baggage is different: 1 new phone per year duty-free, 2 used, BMET expatriate 6+ months abroad 2 new duty-free under baggage rules, declare as required. - NEIR National Equipment Identity Register launched 1 Jan 2026 to detect unregistered/illegal handsets; reports: handsets already active before launch not disconnected at start, new unregistered handset gets notice/grace period reported up to 3 months to register, expatriate personal handset up to 3 months without registration, longer stay registration required. Registration route/documents/fee for duty-unpaid phone CHECK OFFICIAL neir.btrc.gov.bd/BTRC, do not pay random shop promise. - Buying phone: check IMEI KYD 16002 / *16161# / NEIR portal as BTRC directs, invoice/warranty and duty-paid status; unofficial cheap phone may block. Never share NID/OTP with seller for registration.",
 "source": "TBS/Daily Star/UNB 1 Jan 2026 handset duty cut and NEIR launch + BTRC NEIR guidance from earlier chunk (KYD 16002, *16161#). Checked 2026-12-22; duty/registration CHECK OFFICIAL."
}
];
function norm(s){return String(s||'').toLowerCase().replace(/[\u200c\u200d]/g,'')
 .replace(/\btangai\b/g,'tangail').replace(/\btecnical\b/g,'technical').replace(/\btechnikal\b/g,'technical')
 .replace(/\bscholl\b/g,'school').replace(/\bscool\b/g,'school').replace(/\bcollage\b/g,'college')
 .replace(/\bpoliteknik\b/g,'polytechnic').replace(/\bpolitecnic\b/g,'polytechnic');}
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
  const asksTechSchool=/(টেকনিক্যাল স্কুল|technical school|tsc\.tangail|tangailtsc|133685|tangail tsc)/.test(q);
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
  return hits.slice(0,maxChunks||3).map(x=>Object.assign({},x.c,{_score:x.score}));
}
// Phase 1 trust metadata: every chunk carries its source text; extract a
// verified/checked date from it when present so answers can show
// "Source: ... | Verified: ..." under factual replies. Never invent a date.
function verifiedDateOf(chunk){
  const src=String((chunk&&chunk.source)||'');
  let m=src.match(/(?:verified|checked|verified against|checked against)[^0-9]{0,30}(20\d\d-\d\d-\d\d)/i)
    || src.match(/(20\d\d-\d\d-\d\d)\s*$/)
    || src.match(/(?:verified|checked)\s+(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+20\d\d)/i)
    || src.match(/(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+20\d\d)/i);
  return m?m[1]:'';
}
function sourceLabelOf(chunk){
  const src=String((chunk&&chunk.source)||'').trim();
  if(!src) return '';
  // First source named (before ';' or ' verified/checked ...'), trimmed.
  let label=src.split(';')[0].replace(/\s+(verified|checked)\b.*$/i,'').trim();
  if(label.length>110) label=label.slice(0,107).trim()+'…';
  return label;
}
function knowledgeMeta(query){
  // Only strong keyword matches may carry the Verified label: weak partial
  // word overlap (score < 4) pulled unrelated chunks (capital -> rice).
  return retrieveKnowledge(query,3).filter(c=>(c._score||0)>=4).map(c=>({
    id:c.id, topic:c.topic||'', source:sourceLabelOf(c), verified:verifiedDateOf(c)
  })).filter(x=>x.source);
}
function knowledgeContext(query){
  const hits=retrieveKnowledge(query,3);
  if(!hits.length) return '';
  return '\nVERIFIED KNOWLEDGE (use these facts first; if marked CHECK, tell user to confirm on official site; cite official site/helpline where given; do not invent beyond this). The UI shows source + verified date under the answer, so do not repeat a source line unless it helps:\n'+
    hits.map(c=>{
      const meta=sourceLabelOf(c)+(verifiedDateOf(c)?' | Verified: '+verifiedDateOf(c):'');
      return '- ['+c.id+'] '+c.text+(meta?'\n  Source: '+meta:'');
    }).join('\n');
}
module.exports={CHUNKS,retrieveKnowledge,knowledgeContext,knowledgeMeta,verifiedDateOf,sourceLabelOf};
