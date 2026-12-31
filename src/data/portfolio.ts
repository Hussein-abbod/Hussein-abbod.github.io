// All the site's content lives here. Swap in the real CV, links and videos and the page updates itself.
// Texts are written as t("English", "عربي"). A plain "text" shows the same in both languages.
// Media files go in /public/media (photo) and /public/media/video (clip + poster per project).

import { t } from "./text";

export type Category = "Web" | "Desktop" | "AI" | "Mobile";

export interface Project {
  id: string;
  cat: Category;
  film?: boolean; // has a film, shown as a card in the scroll deck
  portrait?: boolean; // film is 9:16
  title: string;
  kind: string;
  year: string;
  summary: string; // one or two lines on the card (phones)
  points: string[]; // short list on the card (phones)
  about: string; // the idea of the project, in the details window
  tech: { languages: string[]; frameworks: string[]; database: string[] };
  more?: { title: string; text: string }[]; // extra blocks in the details window, e.g. { title: "The challenge", text: "..." }
  note?: string; // current state, shown in brackets in the details window
  live?: string;
  source?: string;
}

export interface Job {
  when: string;
  title: string;
  place: string;
  text: string;
}

const media = (p: string) => `${import.meta.env.BASE_URL}media/${p}`;
export const videoOf = (id: string) => media(`video/${id}.mp4`);
export const posterOf = (p: Project) => media(`video/${p.id}.webp`);

const profile = {
  name: t("Hussein Abbod", "حسين عبود"),
  first: "Hussein",
  last: "Abbod",
  role: t("AI & full-stack developer", "مطور تطبيقات وذكاء اصطناعي"),
  bio: t("AI student at MMU. I build web, mobile and desktop apps.", "طالب ذكاء اصطناعي في جامعة MMU، أبني تطبيقات ويب وجوال وكمبيوتر."),
  intro: t(
    "I'm Hussein, a final-year Computer Science student at Multimedia University (MMU) in Malaysia, majoring in artificial intelligence. I build web, mobile and desktop apps, and I add AI where it makes the work easier for the person using it.",
    "أنا حسين، طالب علوم حاسوب في السنة الأخيرة بجامعة الوسائط المتعددة (MMU) في ماليزيا، تخصص ذكاء اصطناعي. أبني تطبيقات للويب والجوال والكمبيوتر، وأضيف الذكاء الاصطناعي حين يسهّل العمل على المستخدم.",
  ),
  // Titled paragraphs under the intro.
  story: [
    {
      title: t("What I've worked on", "ما عملت عليه"),
      text: t(
        "Most of my projects start from a need I can see around me. Souq Al-Arta gives people in Hadramout one place to buy and sell. Sanad helps shop owners keep their accounts in Arabic, even without internet. SpeakUp brings the students, courses and payments of an English institute together. For my final-year project I built NutriFlow, an app that works out the calories in a meal from a photo or a short description.",
        "أغلب مشاريعي تبدأ من حاجة أراها حولي. سوق العرطة يجمع البيع والشراء لأهل حضرموت في مكان واحد. وسند يساعد أصحاب المحلات على ضبط حساباتهم بالعربية حتى بدون إنترنت. وSpeakUp يجمع طلاب معهد اللغة الإنجليزية ودوراته ومدفوعاته في نظام واحد. أما مشروع تخرجي فهو NutriFlow، تطبيق يحسب سعرات الوجبة من صورة أو وصف قصير.",
      ),
    },
    {
      title: t("How I work", "طريقة عملي"),
      text: t(
        "I like to be part of the whole project: understanding what is needed, designing the screens, building the app and its database, then testing it before anyone relies on it. I keep the screens simple, and I care that using them in Arabic feels as natural as in English.",
        "أحب أن أعمل على المشروع كاملاً: أفهم المطلوب، ثم أصمم الشاشات، ثم أبني التطبيق وقاعدة بياناته، وأختبره قبل أن يعتمد عليه أحد. أحرص على أن تكون الشاشات بسيطة وواضحة، وأهتم بأن يكون الاستخدام بالعربية مريحاً مثل الإنجليزية.",
      ),
    },
    {
      title: t("Besides coding", "إلى جانب البرمجة"),
      text: t(
        "I work on motion graphics, which also helps me present an idea clearly. At university I'm the treasurer of the Arabic Culture Society, where I look after the budget and help organise events.",
        "أعمل في الموشن جرافيك، وهذا يساعدني أيضاً على عرض الفكرة بوضوح. وفي الجامعة أنا أمين صندوق نادي الثقافة العربية، أدير الميزانية وأشارك في تنظيم الفعاليات.",
      ),
    },
  ],
  photo: media("hero.webp"),
  email: "husseinobood@gmail.com",
  phone: "+60 11-1172 3874",
  whatsapp: "https://wa.me/601111723874",
  cv: media("Hussein-Abbod-CV.pdf"),
  github: "https://github.com/Hussein-abbod",
  linkedin: "https://www.linkedin.com/in/binthabit",
  available: true,
  languages: t("Arabic & English", "العربية والإنجليزية"),
};

// The film cards stack in this order.
const projects: Project[] = [
  {
    id: "nutriflow", cat: "AI", film: true, portrait: true,
    title: "NutriFlow",
    kind: t("AI nutrition app", "تطبيق تغذية بالذكاء الاصطناعي"),
    year: "2026",
    summary: t("Track what you eat from a photo, a sentence or a barcode.", "تابع أكلك بصورة أو جملة أو باركود."),
    points: [
      t("Log a meal from a photo or a sentence", "تسجيل الوجبة بصورة أو جملة"),
      t("Barcode scanning", "مسح الباركود"),
      t("A coach you can chat with", "مدرب تتحدث معه"),
    ],
    about: t(
      "NutriFlow helps you keep track of what you eat without searching through long food lists. You take a photo of your meal, describe it in your own words or scan the barcode, and the app works out the calories and nutrients. It sets a daily target based on your body and your goal, whether you want to lose, gain or keep your weight. There is also a coach you can chat with, and it knows your allergies and what you ate today. This is my final-year project at MMU.",
      "يساعدك NutriFlow على متابعة أكلك بدون البحث في قوائم طويلة. تصور وجبتك أو تكتبها بكلامك أو تمسح الباركود، والتطبيق يحسب السعرات والعناصر الغذائية. يحدد لك هدفاً يومياً حسب جسمك وما تريده: تنزيل الوزن أو زيادته أو الحفاظ عليه. وفيه مدرب تتحدث معه، يعرف حساسيتك وماذا أكلت اليوم. هذا مشروع تخرجي في جامعة MMU.",
    ),
    tech: { languages: ["Python", "TypeScript"], frameworks: ["FastAPI", "React", "LangChain"], database: ["MySQL"] },
    source: "https://github.com/Hussein-abbod/NutriFlow",
  },
  {
    id: "sanad", cat: "Desktop", film: true,
    title: t("Sanad", "سند"),
    kind: t("Accounting software for shops", "برنامج محاسبة للمحلات"),
    year: "2026",
    summary: t(
      "A Windows program that handles a shop's sales, purchases, stock and accounts. It works without internet.",
      "برنامج ويندوز يدير مبيعات المحل ومشترياته ومخزونه وحساباته، ويعمل بدون إنترنت.",
    ),
    points: [
      t("Sales and purchase invoices", "فواتير البيع والشراء"),
      t("Stock, customers and suppliers", "المخزون والعملاء والموردون"),
      t("Reports you can print", "تقارير جاهزة للطباعة"),
    ],
    about: t(
      "Sanad is an accounting program for shops, made in Arabic from the start. The owner records sales, purchases and expenses, and the stock and account balances update on their own. It prints invoices, keeps track of what customers and suppliers owe, and works with more than one currency. At the end of the month the profit and sales reports are ready to print. All the data stays on the shop's computer, so the work doesn't stop when the internet does.",
      "سند برنامج محاسبة للمحلات، مصمم بالعربية من البداية. يسجل صاحب المحل المبيعات والمشتريات والمصاريف، فيتحدث المخزون والأرصدة تلقائياً. يطبع الفواتير، ويتابع ديون العملاء والموردين، ويتعامل مع أكثر من عملة. وفي نهاية الشهر تكون تقارير الأرباح والمبيعات جاهزة للطباعة. كل البيانات محفوظة على جهاز المحل، فلا يتوقف العمل إذا انقطع الإنترنت.",
    ),
    tech: { languages: ["TypeScript"], frameworks: ["Electron", "React", "Tailwind CSS"], database: ["SQLite"] },
  },
  {
    id: "souq", cat: "Web", film: true,
    title: t("Souq Al-Arta", "سوق العرطة"),
    kind: t("Buy and sell marketplace", "سوق إلكتروني للبيع والشراء"),
    year: "2026",
    summary: t(
      "A marketplace for Hadramout, Yemen, where people sell and buy cars, property, phones and more.",
      "سوق إلكتروني لأهل حضرموت لبيع وشراء السيارات والعقارات والجوالات وغيرها.",
    ),
    points: [
      t("20 categories", "20 قسماً"),
      t("Chat between buyer and seller", "محادثة بين البائع والمشتري"),
      t("Notifications for new ads", "إشعارات بالإعلانات الجديدة"),
    ],
    about: t(
      "Souq Al-Arta is an online marketplace for people in Hadramout, Yemen. Anyone can post an ad with photos, a price and a location, and buyers can search by city and category, from cars and property to phones and livestock. The buyer can message the seller inside the app, open WhatsApp or call directly. People can also save ads, follow sellers and get a notification when something new is posted.",
      "سوق العرطة سوق إلكتروني لأهل حضرموت في اليمن. يمكن لأي شخص أن ينشر إعلانه بالصور والسعر والموقع، والمشتري يبحث حسب المدينة والقسم، من السيارات والعقارات إلى الجوالات والمواشي. ويتواصل مع البائع بمحادثة داخل التطبيق أو واتساب أو اتصال مباشر. كما يمكن حفظ الإعلانات ومتابعة البائعين واستقبال إشعار عند نشر إعلان جديد.",
    ),
    tech: { languages: ["TypeScript"], frameworks: ["React", "Node.js", "Tailwind CSS"], database: ["PostgreSQL"] },
    note: t("The app is currently offline for maintenance", "التطبيق متوقف حالياً للصيانة"),
  },
  {
    id: "speakup", cat: "Web", film: true,
    title: "SpeakUp",
    kind: t("Language institute system", "نظام لإدارة معاهد اللغات"),
    year: "2026",
    summary: t(
      "One system for an English institute: courses, payments, attendance and quizzes.",
      "نظام واحد لمعهد اللغة الإنجليزية: الدورات والمدفوعات والحضور والاختبارات.",
    ),
    points: [
      t("Admin, teacher and student accounts", "حسابات للإدارة والمعلم والطالب"),
      t("Quizzes with instant results", "اختبارات بنتيجة فورية"),
      t("An AI tutor for speaking practice", "مدرس ذكي للتدرب على المحادثة"),
    ],
    about: t(
      "SpeakUp runs the daily work of an English institute in one place. The admin manages students, teachers, courses and payments. Teachers take attendance and create quizzes that are graded automatically, and students see their courses, results and what they still have to pay. Students can also practise speaking with an AI tutor that talks at their level, corrects their grammar and translates when they get stuck.",
      "يجمع SpeakUp عمل معهد اللغة الإنجليزية اليومي في مكان واحد. الإدارة تتابع الطلاب والمعلمين والدورات والمدفوعات. المعلم يسجل الحضور وينشئ اختبارات تُصحح تلقائياً، والطالب يرى دوراته ونتائجه وما بقي عليه من رسوم. ويمكن للطالب أن يتدرب على المحادثة مع مدرس ذكي يكلمه حسب مستواه ويصحح أخطاءه ويترجم له عند الحاجة.",
    ),
    tech: { languages: ["Python", "JavaScript"], frameworks: ["FastAPI", "React", "Tailwind CSS"], database: ["MySQL"] },
    live: "https://academic-system-gold.vercel.app/login",
    source: "https://github.com/Hussein-abbod/academic-system",
  },
];

const skills: { group: string; icon: string; items: string[] }[] = [
  { group: t("Programming", "البرمجة"), icon: "code", items: ["Python", "JavaScript", "TypeScript", "C++", "SQL", "HTML & CSS"] },
  { group: t("Web & apps", "الويب والتطبيقات"), icon: "Web", items: ["React", "Node.js", "FastAPI", "Flask", "Electron", "Tailwind CSS"] },
  { group: t("AI & machine learning", "الذكاء الاصطناعي"), icon: "AI", items: [t("AI chatbots", "روبوتات المحادثة"), "RAG", "LangChain", "CrewAI", "Ollama", "Scikit-learn"] },
  { group: t("Data & tools", "البيانات والأدوات"), icon: "server", items: ["MySQL", "PostgreSQL", "Power BI", "Git & GitHub", "n8n", t("Telegram bots", "بوتات تيليجرام")] },
  { group: t("Video design", "تصميم الفيديو"), icon: "video", items: [t("Motion graphics", "موشن جرافيك")] },
];

const services = [
  { icon: "Web", title: t("Websites and web systems", "مواقع وأنظمة ويب"), text: t("Online stores, dashboards and management systems", "متاجر إلكترونية ولوحات تحكم وأنظمة إدارة") },
  { icon: "Mobile", title: t("Mobile and desktop apps", "تطبيقات جوال وكمبيوتر"), text: t("Apps for phones, and Windows software for shops and offices", "تطبيقات للجوال، وبرامج ويندوز للمحلات والمكاتب") },
  { icon: "AI", title: t("AI and automation", "ذكاء اصطناعي وأتمتة"), text: t("Chatbots, Telegram bots and tools that save manual work", "روبوتات محادثة وبوتات تيليجرام وأدوات توفر العمل اليدوي") },
  { icon: "video", title: t("Motion graphics", "موشن جرافيك"), text: t("Animated videos and visuals", "فيديوهات وتصاميم متحركة") },
];

// Newest first.
const experience: Job[] = [
  {
    when: t("Graduating February 2027", "التخرج: فبراير 2027"),
    title: t("Bachelor of Computer Science in AI", "بكالوريوس علوم الحاسوب، ذكاء اصطناعي"),
    place: t("Multimedia University (MMU)", "جامعة الوسائط المتعددة (MMU)"),
    text: t("CGPA 3.67 out of 4.00. On the Dean's List four times.", "المعدل التراكمي 3.67 من 4.00، وضمن قائمة العميد أربع مرات."),
  },
  {
    when: t("2024 – now", "2024 – الآن"),
    title: t("Treasurer", "أمين الصندوق"),
    place: t("Arabic Culture Society, MMU", "نادي الثقافة العربية، MMU"),
    text: t("I look after the society's budget and have helped organise more than 15 cultural events.", "أدير ميزانية النادي، وشاركت في تنظيم أكثر من 15 فعالية ثقافية."),
  },
];

export const content = { profile, projects, skills, services, experience };
export type Content = typeof content;
