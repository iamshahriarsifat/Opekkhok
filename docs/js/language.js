const bangla = new URLSearchParams(location.search).get("lang") === "bn";
const local = (english, bengali) => bangla ? bengali : english;
const displayNumber = value => bangla ? String(value).replace(/\d/g, n => "০১২৩৪৫৬৭৮৯"[n]) : String(value);
const latinDigits = text => text.replace(/[০-৯]/g, digit => digit.charCodeAt(0) - 0x9e6);
const toggle = document.querySelector(".language");
function updateLanguageLink(url = new URL(location.href)) {
  const alternate = new URL(url);
  alternate.searchParams.set("lang", local("bn", "en"));
  toggle.href = alternate.href;
}
updateLanguageLink();
window.addEventListener("hashchange", () => updateLanguageLink());
toggle.hreflang = local("bn", "en");
toggle.setAttribute("aria-label", local("বাংলায় দেখুন", "View in English"));
if (bangla) {
  const translations = {
  "Opekkhok · Math & Science with Shahriar Sifat": "অপেক্ষক · শাহরিয়ার সিফাতের সঙ্গে গণিত ও বিজ্ঞান",
  "OPEKKHOK · GRADES 9–12 & ADMISSION": "অপেক্ষক · নবম–দ্বাদশ ও ভর্তি প্রস্তুতি",
  "Opekkhok home": "অপেক্ষকের মূল পাতা",
  "Stories & Updates · Shahriar Sifat": "গল্প ও খবর · শাহরিয়ার সিফাত",
  "Stories & Updates": "গল্প ও খবর",
  "OPEKKHOK · CLASS JOURNAL": "অপেক্ষক · ক্লাসের খাতা",
  "Shahriar Sifat": "শাহরিয়ার সিফাত",
  "Batch 2025": "ব্যাচ ২০২৫",
  "Success Stories": "সাফল্যের গল্প",
  "Share your story on WhatsApp": "WhatsApp-এ আপনার গল্প পাঠান",
  "Did a difficult topic finally click? Tell me what you tried and what changed. You decide whether to share it here.": "কঠিন কোনো বিষয় এখন সহজ লাগছে? কীভাবে শিখলেন আর কী বদলেছে, আমাকে জানান। আপনার অনুমতি পেলেই এখানে গল্পটি প্রকাশ করব।",
  "Student Reviews": "শিক্ষার্থীদের মতামত",
  "Blog & Updates": "ব্লগ ও খবর",
  "Browse Class Slides": "ক্লাসের স্লাইড দেখুন",
  "Physics demo": "পদার্থবিজ্ঞানের ডেমো",
  "After a collision, which way do the carts roll?": "সংঘর্ষের পর ট্রলি দুটি কোন দিকে যাবে?",
  "A 2 kg cart rolls right at 2 m/s. A 1 kg cart rolls left at 1 m/s. They stick together on a frictionless track. Try predicting the direction before you calculate the speed.": "২ কেজি ভরের একটি ট্রলি ডানে যাচ্ছে সেকেন্ডে ২ মিটার বেগে। ১ কেজির আরেকটি ট্রলি বাঁয়ে যাচ্ছে সেকেন্ডে ১ মিটার বেগে। ঘর্ষণহীন পথে সংঘর্ষের পর ট্রলি দুটি জোড়া লেগে গেল। হিসাব করার আগে ভেবে দেখো, ওরা কোন দিকে যাবে?",
  "See the solution": "সমাধান দেখুন",
  "Take right as positive. The second cart moves left, so its momentum is negative. Add both momenta and divide by the combined mass.": "ডান দিক ধনাত্মক ধরলে বাঁয়ে চলা ট্রলির ভরবেগ ঋণাত্মক হবে। দুটি ট্রলির ভরবেগ যোগ করে মোট ভর দিয়ে ভাগ করলেই একসঙ্গে চলার বেগ পাওয়া যাবে।",
  "v = (2 × 2 − 1 × 1) / (2 + 1) = +1 m/s": "v = (২ × ২ − ১ × ১) / (২ + ১) = +১ মি/সে",
  "The two carts roll to the right at 1 m/s.": "ট্রলি দুটি একসঙ্গে ডান দিকে সেকেন্ডে ১ মিটার বেগে যাবে।",
  "Read the momentum notes": "ভরবেগের নোট পড়ুন",
  "Conservation of momentum": "ভরবেগের সংরক্ষণশীলতা",
  "2 kg": "২ কেজি",
  "1 kg": "১ কেজি",
  "2 m/s": "২ মি/সে",
  "1 m/s": "১ মি/সে",
  "Play": "চালান",
  "Main navigation": "প্রধান মেনু",
  "Open navigation": "মেনু খুলুন",
  "Online & in person": "অনলাইনে ও সরাসরি",
  "Bangla & English versions": "বাংলা ও ইংরেজি ভার্সন",
  "Subjects taught": "যে বিষয়গুলো পড়াই",
  "Winning years": "যে বছরগুলোতে বিজয়ী হয়েছি",
  "White light splitting into a spectrum through a glass prism": "কাচের প্রিজমে সাদা আলো ভেঙে রঙের বর্ণালি তৈরি হচ্ছে",
  "Filter slides by batch": "ব্যাচ অনুযায়ী স্লাইড বাছুন",
  "Search by topic, lecture, batch or date": "বিষয়, লেকচার, ব্যাচ বা তারিখ দিয়ে খুঁজুন",
  "Library pages": "লাইব্রেরির পৃষ্ঠা",
  "Previous library page": "লাইব্রেরির আগের পৃষ্ঠা",
  "Next library page": "লাইব্রেরির পরের পৃষ্ঠা",
  "Close reader": "স্লাইড বন্ধ করুন",
  "Previous page": "আগের পৃষ্ঠা",
  "Next page": "পরের পৃষ্ঠা",
  "PDF": "পিডিএফ",
  "I teach online and in person in both Bangla and English.": "বাংলা ও ইংরেজি দুই ভার্সনেই অনলাইনে ও সরাসরি পড়াই।",
  "PERSONAL GUIDANCE": "ব্যক্তিগত দিকনির্দেশনা",
  "PERSONALISED PLAN": "আপনার জন্য পরিকল্পনা",
  "Book an individual session to work through a study problem, or plan ongoing support around your goals with Signature Mentorship.": "পড়াশোনার কোনো সমস্যা নিয়ে আলাদা সেশন নিতে পারেন। নিয়মিত দিকনির্দেশনার জন্য আপনার লক্ষ্য অনুযায়ী সিগনেচার মেন্টরশিপের পরিকল্পনাও করতে পারেন।",
  "FROM THE CLASSROOM": "ক্লাসের অভিজ্ঞতা",
  "Which lesson helped you most? Tell me on WhatsApp. You choose whether your review appears here and whether it includes your name.": "কোন ক্লাসটি সবচেয়ে বেশি কাজে লেগেছে? WhatsApp-এ আমাকে জানান। আপনার মতামত এখানে প্রকাশ করব কি না, আর সঙ্গে আপনার নাম থাকবে কি না, তা আপনিই ঠিক করবেন।",
  "Send a review on WhatsApp": "WhatsApp-এ মতামত দিন",
  "Signature Mentorship": "সিগনেচার মেন্টরশিপ",
  "Fee by discussion": "ফি আলোচনা সাপেক্ষে",
  "Discuss on WhatsApp": "WhatsApp-এ আলোচনা করুন",
  "Tell me your goal, the topics you find difficult and how much time you have. We’ll decide what to cover, how often to meet and when to review your progress.": "আপনার লক্ষ্য, কোন বিষয়গুলোতে সমস্যা হচ্ছে আর কতটা সময় দিতে পারবেন তা জানান। কী পড়বেন, কতদিন পরপর দেখা হবে আর কখন অগ্রগতি যাচাই করব, তা একসঙ্গে ঠিক করব।",
  "How is the Signature Mentorship fee set?": "সিগনেচার মেন্টরশিপের ফি কত?",
  "There’s no fixed fee. We’ll agree on the topics, duration, support and price on WhatsApp before you enrol.": "ফি নির্দিষ্ট নয়। ভর্তির আগে আপনার প্রয়োজন অনুযায়ী বিষয়, মেয়াদ, কী ধরনের সহায়তা লাগবে ও ফি WhatsApp-এ আলোচনা করে ঠিক করব।",
  "Shahriar Sifat · Math & Science Tutor": "শাহরিয়ার সিফাত · গণিত ও বিজ্ঞান শিক্ষক",
  "Skip to content": "মূল অংশে যান",
  "Overview": "পরিচিতি",
  "Contact": "যোগাযোগ",
  "Admission Ranks": "ভর্তি পরীক্ষার ফল",
  "Board Results": "বোর্ডের ফল",
  "Olympiads": "অলিম্পিয়াড",
  "Teaching": "পাঠদান",
  "Class Slides": "ক্লাস স্লাইড",
  "Mentorship": "মেন্টরশিপ",
  "MATH & SCIENCE TUTOR": "গণিত ও বিজ্ঞান শিক্ষক",
  "Shahriar": "শাহরিয়ার",
  "Sifat": "সিফাত",
  "Computer Science & Engineering": "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
  "BUET ’25": "বুয়েট ’২৫",
  "Bangladesh University of Engineering & Technology": "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়",
  "I teach students in grades 9–12 and help them prepare for university admission tests. I offer online and in‑person classes in both Bangla and English.": "নবম থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের পড়াই এবং বিশ্ববিদ্যালয়ে ভর্তি পরীক্ষার প্রস্তুতিতে সাহায্য করি। বাংলা ও ইংরেজি ভার্সনে অনলাইন ও সরাসরি ক্লাস নেওয়া হয়।",
  "View Ranks": "ফলাফল দেখুন",
  "FIG. 01": "চিত্র ০১",
  "OPTICS": "আলোকবিজ্ঞান",
  "Dispersion of Light": "আলোর বিচ্ছুরণ",
  "Mathematics": "গণিত",
  "Physics": "পদার্থবিজ্ঞান",
  "Chemistry": "রসায়ন",
  "ICT": "আইসিটি",
  "UNIVERSITY ENTRANCE EXAMS": "বিশ্ববিদ্যালয় ভর্তি পরীক্ষা",
  "Architecture": "স্থাপত্য",
  "A Unit": "এ ইউনিট",
  "C Unit": "সি ইউনিট",
  "ACADEMIC RECORD": "শিক্ষাগত যোগ্যতা",
  "Board Exam Results": "বোর্ড পরীক্ষার ফলাফল",
  "HSC 2025": "এইচএসসি ২০২৫",
  "Rajshahi Board": "রাজশাহী বোর্ড",
  "Govt. Azizul Haque College": "সরকারি আজিজুল হক কলেজ",
  "Bogura": "বগুড়া",
  "Golden A+": "গোল্ডেন A+",
  "Overall Grade": "সামগ্রিক ফল",
  "Physics, Chemistry & Math": "পদার্থবিজ্ঞান, রসায়ন ও গণিত",
  "Education Board Scholarship": "শিক্ষা বোর্ড বৃত্তি",
  "SSC 2023": "এসএসসি ২০২৩",
  "Jessore Board": "যশোর বোর্ড",
  "Bangladesh Navy School & College": "বাংলাদেশ নেভি স্কুল অ্যান্ড কলেজ",
  "Khulna": "খুলনা",
  "BEYOND THE CLASSROOM": "ক্লাসের বাইরে",
  "Olympiads & Extracurricular Achievements": "অলিম্পিয়াড ও সহশিক্ষা কার্যক্রমে অর্জন",
  "Bangladesh Physics Olympiad": "বাংলাদেশ ফিজিক্স অলিম্পিয়াড",
  "3× Regional Winner": "৩ বার আঞ্চলিক বিজয়ী",
  "National Round": "জাতীয় পর্ব",
  "Participant": "অংশগ্রহণকারী",
  "ChemCarnival 2022": "কেমকার্নিভাল ২০২২",
  "ACS International Student Chapter, University of Dhaka": "এসিএস ইন্টারন্যাশনাল স্টুডেন্ট চ্যাপ্টার, ঢাকা বিশ্ববিদ্যালয়",
  "ACS Student Chapter, University of Dhaka": "এসিএস স্টুডেন্ট চ্যাপ্টার, ঢাকা বিশ্ববিদ্যালয়",
  "1st Runner-Up": "প্রথম রানার-আপ",
  "Chemistry Olympiad": "রসায়ন অলিম্পিয়াড",
  "600+": "৬০০+",
  "Participating students": "অংশগ্রহণকারী শিক্ষার্থী",
  "Bangladesh Biology Olympiad": "বাংলাদেশ জীববিজ্ঞান অলিম্পিয়াড",
  "English Olympiad": "ইংরেজি অলিম্পিয়াড",
  "Regional Winner": "আঞ্চলিক বিজয়ী",
  "Khulna Round": "খুলনা পর্ব",
  "Regional Round": "আঞ্চলিক পর্ব",
  "Competition year": "প্রতিযোগিতার বছর",
  "Differential Calculus": "অন্তরকলন",
  "Differentiation Bee": "ডিফারেনশিয়েশন বি",
  "Application of Differentiation": "অন্তরীকরণের প্রয়োগ",
  "Organised by": "আয়োজক",
  "Event partner": "সহযোগী",
  "Gonitzoggo": "গণিতযজ্ঞ",
  "2022": "২০২২",
  "2023": "২০২৩",
  "2024": "২০২৪",
  "2025": "২০২৫",
  "TEACHING EXPERIENCE": "পড়ানোর অভিজ্ঞতা",
  "How I Teach": "যেভাবে পড়াই",
  "I use diagrams and worked examples to show how a formula applies to a problem. Students can revisit each step in the class notes and try similar questions on their own.": "চিত্র ও উদাহরণ দিয়ে দেখাই কোন সমস্যায় কীভাবে সূত্র প্রয়োগ করতে হয়। ক্লাসের নোটে সমাধানের প্রতিটি ধাপ দেখে শিক্ষার্থীরা একই ধরনের অঙ্ক নিজে অনুশীলন করতে পারে।",
  "I teach both the Bangla and English versions of the curriculum.": "বাংলা ও ইংরেজি দুই ভার্সনেই পড়াই।",
  "1 year": "১ বছর",
  "Teaching experience": "পড়ানোর অভিজ্ঞতা",
  "5 students": "৫ জন শিক্ষার্থী",
  "All five earned": "পাঁচজনই পেয়েছে",
  "Ask About Tuition": "টিউশন নিয়ে কথা বলুন",
  "FROM MY ONLINE CLASSES": "আমার অনলাইন ক্লাস থেকে",
  "Class Slides & Practice Sheets": "ক্লাস স্লাইড ও অনুশীলনী",
  "Browse All Slides": "সব স্লাইড দেখুন",
  "Read the original notes from past classes or open a complete PDF.": "আগের ক্লাসের নোট পড়ুন বা সম্পূর্ণ পিডিএফ খুলুন।",
  "Read Slides": "স্লাইড পড়ুন",
  "Open PDF": "পিডিএফ খুলুন",
  "Explore the Library": "সব নোট দেখুন",
  "Latest Notes": "সাম্প্রতিক নোট",
  "ONE-ON-ONE GUIDANCE": "ব্যক্তিগত দিকনির্দেশনা",
  "Academic Mentorship": "একাডেমিক মেন্টরশিপ",
  "Explore Mentorship": "মেন্টরশিপ দেখুন",
  "FOR STUDENTS & GUARDIANS": "শিক্ষার্থী ও অভিভাবকদের জন্য",
  "Frequently Asked Questions": "সাধারণ প্রশ্ন",
  "Which classes and subjects do you teach?": "কোন শ্রেণির কী কী বিষয় পড়ান?",
  "I teach Mathematics, Physics, Chemistry and ICT for grades 9–12 and help students prepare for university admission tests.": "নবম থেকে দ্বাদশ শ্রেণির গণিত, পদার্থবিজ্ঞান, রসায়ন ও আইসিটি পড়াই। ভর্তি প্রস্তুতিতেও সাহায্য করি।",
  "Can I study online or in person?": "অনলাইন ও সরাসরি ক্লাস করা যায় কি?",
  "Both options are available in Bangla and English. For in-person classes, include your area when you contact me so I can confirm availability.": "দুই মাধ্যমেই বাংলা ও ইংরেজি ভার্সনে পড়াই। সরাসরি পড়তে চাইলে যোগাযোগের সময় আপনার এলাকা জানাবেন।",
  "How long is a session and what does it cost?": "সেশনের সময় ও ফি কত?",
  "Share your level, subject and preferred schedule through the": "আপনার শ্রেণি, বিষয় ও পছন্দের সময় জানাতে",
  "inquiry form": "ফর্ম পূরণ করুন",
  "or call me. We can confirm the duration and fee before you book.": "অথবা ফোন করুন। বুকিংয়ের আগে সময় ও ফি ঠিক করে নেব।",
  "Can I request mentorship separately?": "আলাদাভাবে মেন্টরশিপ নিতে পারি কি?",
  "Yes. Choose a focus on the": "হ্যাঁ। নিয়মিত ক্লাসে ভর্তি না হয়েও",
  "mentorship page": "মেন্টরশিপ পেজে",
  "to discuss a session without joining regular classes.": "বিষয় বেছে নিয়ে যোগাযোগ করতে পারেন।",
  "Where can I see a previous lesson?": "আগের ক্লাস কোথায় দেখতে পাব?",
  "Visit the": "সরাসরি",
  "class library": "ক্লাস লাইব্রেরিতে",
  ", search by topic and select Read Slides. You can zoom in, jump to a page or open the full PDF.": " গিয়ে বিষয় খুঁজে স্লাইড পড়ুন। জুম করতে, পৃষ্ঠা বদলাতে বা মূল পিডিএফ খুলতে পারবেন।",
  "TUITION INQUIRIES": "টিউশন সংক্রান্ত তথ্য",
  "Connect With Me": "যোগাযোগ করুন",
  "Ask about class times, fees or availability. Students and guardians can message me directly or use the form to start a conversation.": "সময়, ফি ও ক্লাস নিয়ে শিক্ষার্থী বা অভিভাবক সরাসরি মেসেজ করতে পারেন অথবা ফর্ম ব্যবহার করতে পারেন।",
  "Chat on WhatsApp": "WhatsApp-এ কথা বলুন",
  "Study Level": "শিক্ষার স্তর",
  "Curriculum": "ভার্সন",
  "Bangla version": "বাংলা ভার্সন",
  "English version": "ইংরেজি ভার্সন",
  "No preference": "যেকোনো ভার্সন",
  "Select your level": "স্তর বাছুন",
  "Grade 9": "নবম শ্রেণি",
  "Grade 10": "দশম শ্রেণি",
  "Grade 11": "একাদশ শ্রেণি",
  "Grade 12": "দ্বাদশ শ্রেণি",
  "University Admission": "বিশ্ববিদ্যালয় ভর্তি",
  "Engineering Admission": "ইঞ্জিনিয়ারিং ভর্তি",
  "Subject": "বিষয়",
  "Choose a subject": "বিষয় বাছুন",
  "Multiple subjects": "একাধিক বিষয়",
  "Choose two or more subjects": "দুই বা তার বেশি বিষয় বাছুন",
  "Class Format": "ক্লাসের ধরন",
  "Online": "অনলাইন",
  "In person": "সরাসরি",
  "Either": "যেকোনোটি",
  "Message": "বার্তা",
  "(optional)": "(ঐচ্ছিক)",
  "Continue to WhatsApp": "WhatsApp-এ যান",
  "Review your message in WhatsApp before sending.": "পাঠানোর আগে WhatsApp-এ বার্তাটি দেখে নিন।",
  "Shahriar Sifat · BUET CSE ’25": "শাহরিয়ার সিফাত · বুয়েট সিএসই ’২৫",
  "FAQ": "প্রশ্নোত্তর",
  "Back to Top ↑": "উপরে যান ↑",
  "Academic Mentorship · Shahriar Sifat": "একাডেমিক মেন্টরশিপ · শাহরিয়ার সিফাত",
  "Individual Sessions": "ব্যক্তিগত সেশন",
  "Bring a goal, a recent test or a study routine that isn’t working. We’ll use the session to decide what to change and what to practise next.": "আপনার লক্ষ্য, সাম্প্রতিক পরীক্ষার খাতা বা পড়ার রুটিন নিয়ে আসুন। একসঙ্গে ঠিক করব কোথায় পরিবর্তন দরকার এবং কী অনুশীলন করবেন।",
  "You can request an individual session even if you don’t take my regular classes.": "নিয়মিত ক্লাসে ভর্তি না হয়েও আলাদা সেশন নিতে পারেন।",
  "Discuss a Session": "সেশন নিয়ে কথা বলুন",
  "SAMPLE SESSION": "সেশনের উদাহরণ",
  "“I keep losing marks in physics.”": "“পদার্থবিজ্ঞানে বারবার নম্বর হারাচ্ছি।”",
  "Review a recent test together.": "সাম্প্রতিক পরীক্ষার খাতা একসঙ্গে দেখব।",
  "Find where the solution went wrong.": "সমাধানে কোথায় ভুল হচ্ছে খুঁজব।",
  "Choose problems for the next week.": "পরের সপ্তাহের জন্য অঙ্ক বাছব।",
  "MENTORSHIP SESSIONS": "মেন্টরশিপ সেশন",
  "Choose Your Focus": "আপনার প্রয়োজন বাছুন",
  "Study Planning": "পড়ার পরিকল্পনা",
  "Organise chapters around your school timetable. Set a realistic weekly target and make room for revision.": "ক্লাসের রুটিনের সঙ্গে মিলিয়ে অধ্যায় বাছুন। সাপ্তাহিক লক্ষ্য ও রিভিশনের সময় ঠিক করুন।",
  "Plan My Week": "রুটিন তৈরি করুন",
  "Exam Preparation": "পরীক্ষার প্রস্তুতি",
  "Choose topics to prioritise for SSC, HSC or admission tests. Decide when to practise past papers and take mock exams.": "এসএসসি, এইচএসসি বা ভর্তি পরীক্ষার গুরুত্বপূর্ণ বিষয় বাছুন। বিগত বছরের প্রশ্ন ও মডেল টেস্টের সময় ঠিক করুন।",
  "Plan for an Exam": "প্রস্তুতি নিন",
  "Progress Review": "অগ্রগতি পর্যালোচনা",
  "Go through recent mistakes, look for patterns and adjust your practice plan for the next assessment.": "বারবার কোথায় ভুল হচ্ছে খুঁজে পরবর্তী পরীক্ষার অনুশীলন সাজিয়ে নিন।",
  "Review My Progress": "অগ্রগতি দেখুন",
  "MENTORSHIP FAQ": "মেন্টরশিপ নিয়ে প্রশ্ন",
  "Session Fees": "সেশন ফি",
  "How much does a separate one-on-one session cost?": "আলাদা ব্যক্তিগত সেশনের ফি কত?",
  "The fee depends on the focus and length of each session. We’ll discuss your goals first and agree on the fee before you book.": "সেশনের বিষয় ও সময়ের ভিত্তিতে ফি নির্ধারিত হবে। আপনার লক্ষ্য নিয়ে আলোচনার পর বুকিংয়ের আগেই ফি ঠিক করে নেব।",
  "SESSION INQUIRIES": "সেশন সংক্রান্ত তথ্য",
  "Plan Your Session": "সেশনের পরিকল্পনা করুন",
  "Tell me what you’re working toward and where you feel stuck. We can discuss a time, a fee and a focus for your first session.": "আপনার লক্ষ্য ও কোথায় আটকে আছেন জানান। প্রথম সেশনের সময়, বিষয় এবং ফি নিয়ে আলোচনা করব।",
  "Other": "অন্যান্য",
  "Session Focus": "সেশনের বিষয়",
  "Choose a focus": "বিষয় বাছুন",
  "Study planning": "পড়ার পরিকল্পনা",
  "Exam preparation": "পরীক্ষার প্রস্তুতি",
  "Progress review": "অগ্রগতি পর্যালোচনা",
  "General guidance": "সাধারণ দিকনির্দেশনা",
  "Your Goal": "আপনার লক্ষ্য",
  "Class Slides & Practice Sheets · Shahriar Sifat": "ক্লাস স্লাইড ও অনুশীলনী · শাহরিয়ার সিফাত",
  "ONLINE CLASS LIBRARY": "অনলাইন ক্লাস লাইব্রেরি",
  "Read the notes and worked examples from my online classes.": "ক্লাসের নোট ও সমাধান পড়ুন।",
  "Clear filters": "ফিল্টার মুছুন"
};
  document.documentElement.lang = "bn";
  toggle.textContent = "English";
  toggle.lang = "en";
  // Hosts may replace relative .html links with shorter URLs, including / for home.
  for (const link of document.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href");
    if (link === toggle || href.startsWith("#") || link.origin !== location.origin) continue;
    if (!/\/(?:index|slides|stories|mentorship)(?:\.html)?\/?$|\/$/.test(link.pathname)) continue;
    const target = new URL(link.href);
    target.searchParams.set("lang", "bn");
    link.href = target.href;
  }
  for (const option of document.querySelectorAll("option")) option.value = option.value;
  for (const root of [document.documentElement, document.querySelector("template")?.content].filter(Boolean)) {
    for (const element of root.querySelectorAll("[aria-label], img[alt]")) {
      for (const attr of ["aria-label", "alt"]) {
        const key = element.getAttribute(attr);
        if (Object.hasOwn(translations, key)) element.setAttribute(attr, translations[key]);
      }
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const key = node.data.trim();
      if (Object.hasOwn(translations, key)) node.data = node.data.replace(key, translations[key]);
    }
  }
  const searchBox = document.querySelector('[type="search"]');
  if (searchBox) searchBox.placeholder = "বাংলা বা ইংরেজিতে খুঁজুন";
  const message = document.querySelector("textarea");
  if (message) message.placeholder = document.querySelector("#courses")
    ? "সেশনে কী নিয়ে আলোচনা করতে চান?"
    : "পছন্দের সময়, বিষয় বা প্রশ্ন লিখুন…";
  const description = document.querySelector('meta[name="description"]');
  if (document.querySelector(".journal")) {
    description.content = "WhatsApp-এ শাহরিয়ার সিফাতকে ক্লাসের অভিজ্ঞতা জানান ও সাম্প্রতিক নোট দেখুন।";
  } else if (document.querySelector(".library")) {
    description.content = "আগের অনলাইন ব্যাচের ক্লাস স্লাইড ও অনুশীলনী খুঁজুন। প্রতিটি পৃষ্ঠা পড়ুন বা সম্পূর্ণ পিডিএফ খুলুন।";
  } else {
    description.content = document.querySelector("#courses")
      ? "শাহরিয়ার সিফাতের সঙ্গে পড়ার পরিকল্পনা, পরীক্ষা প্রস্তুতি, সিগনেচার মেন্টরশিপ ও ব্যক্তিগত সেশন।"
      : "বুয়েট সিএসই ’২৫-এর শাহরিয়ার সিফাতের কাছে নবম থেকে দ্বাদশ শ্রেণির গণিত, বিজ্ঞান, আইসিটি ও ভর্তি প্রস্তুতি। দেখুন ফলাফল ও ক্লাসের নোট।";
  }
}
