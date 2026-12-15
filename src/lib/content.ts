// All site text lives here. Edit freely — EN and RU are kept side by side.

export type Lang = "en" | "ru";
type T = Record<Lang, string>;

export const site = {
  handle: "ulacoder",
  name: { en: "ULAGAT NURTAS", ru: "УЛАГАТ НУРТАС" },
  email: "nurtasulagat@gmail.com",
  telegram: "https://t.me/ulacoder",
  github: "https://github.com/ulacoder",
  linkedin: "https://www.linkedin.com/in/ulagat-nurtas-395017393/",
  resume: "/resume.pdf",
  // Main photo (set to null to show the animated particle card instead).
  photo: "/me.jpg" as string | null,
  // Gallery photos from /public/gallery.
  gallery: [
    "/gallery/01-hackathon.jpg",
    "/gallery/04-football.jpg",
    "/gallery/02-code.jpg",
    "/gallery/03-suit.jpg",
    "/gallery/07-jas-aqmola.jpg",
    "/gallery/08-aqmola-power.jpg",
  ] as string[],
};

export const ui = {
  hi: { en: "Hi, I am", ru: "Привет, я" },
  role: { en: "Embedded AI & Robotics", ru: "Embedded AI и робототехника" },
  quote: {
    en: "Work it. Larp it. Repeat it.",
    ru: "Work it. Larp it. Repeat it.",
  },
  bio: {
    en: "I'm **Ulagat**, 16, from **Kokshetau, Kazakhstan**. Came to code through **robotics**, now I build **AI** products and **startups**. Main thing right now is **Veya**.",
    ru: "Я **Улагат**, мне 16, я из **Кокшетау**. В код пришёл через **робототехнику**, сейчас делаю **AI**-продукты и **стартапы**. Главное сейчас — **Veya**.",
  },
  resume: { en: "Resume", ru: "Резюме" },
  now: { en: "Now building", ru: "Сейчас делаю" },
  nowText: {
    en: "Veya: AI eye screening from a smartphone",
    ru: "Veya: AI-скрининг глаз со смартфона",
  },
  progress: { en: "Progress", ru: "Прогресс" },
  open: { en: "Open", ru: "Открыть" },
  recognized: { en: "Recognized by", ru: "Награды" },
  story: { en: "Story", ru: "История" },
  projects: { en: "Projects", ru: "Проекты" },
  stack: { en: "Stack", ru: "Стек" },
  work: { en: "Work", ru: "Опыт" },
  field: { en: "Life", ru: "Жизнь" },
  live: { en: "live", ru: "live" },
  write: { en: "Write me", ru: "Написать" },
  tagline: { en: "WORK IT. LARP IT. REPEAT IT.", ru: "WORK IT. LARP IT. REPEAT IT." },
  labelA: { en: "builder", ru: "builder" },
  labelB: { en: "footballer", ru: "footballer" },
  labelC: { en: "coder", ru: "coder" },
} satisfies Record<string, T>;

export const numbers: { value: string | T; label: T }[] = [
  { value: "16", label: { en: "Years old, Kokshetau", ru: "Лет, Кокшетау" } },
  { value: { en: "since 4", ru: "с 4 лет" }, label: { en: "Playing football", ru: "Играю в футбол" } },
  {
    value: { en: "1,750K ₸", ru: "1 750 тыс ₸" },
    label: { en: "Prize money won with Veya in 3 months", ru: "Призовых выиграли с Veya за 3 месяца" },
  },
  { value: "$600", label: { en: "Earned freelancing", ru: "Заработал на фрилансе" } },
];

export const awards: T[] = [
  { en: "IT Fest 2026 Startup Battle, 1st of 370, 300,000 ₸ + KBTU full grant", ru: "IT Fest 2026 Startup Battle, 1 место из 370, 300 000 ₸ + полный грант КБТУ" },
  { en: "NIS Startup Incubator Demo Day 2026, 1st, 700,000 ₸", ru: "NIS Startup Incubator Demo Day 2026, 1 место, 700 000 ₸" },
  { en: "NextGen Business Challenge 2026 (international), 1st", ru: "NextGen Business Challenge 2026 (международный), 1 место" },
  { en: "The Gale Review, essay selected for publication", ru: "The Gale Review, эссе отобрано для публикации" },
  { en: "Aqmola Power 2026, 1st, 250,000 ₸", ru: "Aqmola Power 2026, 1 место, 250 000 ₸" },
  { en: "Future Minds Hackathon 2026, 1st", ru: "Future Minds Hackathon 2026, 1 место" },
  { en: "Jas Aqmola, «Zamannan ozgan» winner, 500,000 ₸", ru: "Jas Aqmola, победа в номинации «Заманнан озған», 500 000 ₸" },
  { en: "National Founder Cup Astana, 4th", ru: "National Founder Cup Astana, 4 место" },
  { en: "StartUp Orda (Aqmola Hub), graduated", ru: "StartUp Orda (Aqmola Hub), выпускник" },
  { en: "WRO Regional: 3rd 2025, 2nd 2026", ru: "WRO, регион: 3 место 2025, 2 место 2026" },
];

// Paragraphs. **bold** is highlighted.
export const story: Record<Lang, string[]> = {
  en: [
    "Lived in the village of **Ainakol** until I was six, then moved to **Astana**. Now I study at **NIS Kokshetau** and live in the dorm.",
    "Started with **robotics**: Arduino, sensors, motors. Then I got pulled into **software and AI**. Placed at **WRO** two years in a row, then came hackathons and startup competitions.",
    "These days most of my time goes into **Veya**. In December we won the **IT Fest 2026 Startup Battle** (370 startups) and **NIS Startup Incubator Demo Day**, and in November I talked about Veya live on **Jibek Joly** TV.",
  ],
  ru: [
    "До шести лет жил в селе **Айнаколь**, потом переехали в **Астану**. Сейчас учусь в **НИШ Кокшетау** и живу в общаге.",
    "Начинал с **робототехники**: Arduino, датчики, моторы. Потом затянуло в **софт и AI**. Два года подряд брал призовые на **WRO**, потом пошли хакатоны и стартап-конкурсы.",
    "Сейчас почти всё время уходит на **Veya**. В декабре мы выиграли **IT Fest 2026 Startup Battle** (370 стартапов) и **NIS Startup Incubator Demo Day**, а в ноябре я рассказывал о Veya в прямом эфире **Jibek Joly**.",
  ],
};

export type Project = { name: string; desc: T; href?: string; live?: boolean; tag?: T };

export const projects: Project[] = [
  {
    name: "Nazar",
    tag: { en: "1st place", ru: "1 место" },
    desc: {
      en: "Smart system for monitoring the learning process. Won the international NextGen Business Challenge 2026.",
      ru: "Умная система мониторинга учебного процесса. Победа на международном NextGen Business Challenge 2026.",
    },
  },
  {
    name: "KozbenSal",
    href: "https://github.com/ulacoder/KozbenSal",
    tag: { en: "WRO 2nd", ru: "WRO 2 место" },
    desc: {
      en: "Assistive eye-tracking glasses: draw, type and control a PC with your eyes and blinks. ~$50 build.",
      ru: "Очки с трекингом глаз: рисуй, печатай и управляй ПК взглядом и морганием. Сборка ~$50.",
    },
  },
  {
    name: "FMEdu",
    href: "https://github.com/ulacoder/FM-Edu",
    tag: { en: "1st place", ru: "1 место" },
    desc: {
      en: "AI platform for personalized learning, grades 7–12. Won the republican Future Minds hackathon.",
      ru: "AI-платформа персонального обучения для 7–12 классов. Победа на республиканском Future Minds.",
    },
  },
  {
    name: "Путь печатей",
    live: true,
    href: "https://shinobi-motion.vercel.app",
    desc: {
      en: "Browser game where hand signs in front of a webcam are the controller. Built for Admit Hackathon 2026.",
      ru: "Браузерная игра, где геймпад — печати руками перед веб-камерой. Сделана на Admit Hackathon 2026.",
    },
  },
  {
    name: "SaqDrone",
    desc: {
      en: "Autonomous rescue drone: detects a drowning person, navigates to them and deploys help.",
      ru: "Автономный дрон-спасатель: находит тонущего, летит к нему и сбрасывает помощь.",
    },
  },
  {
    name: "Mentoria Hub",
    live: true,
    href: "https://mentoria-hub-hazel.vercel.app",
    desc: {
      en: "Scholarships, olympiads and summer programs in one place, plus self-paced courses and a Telegram bot.",
      ru: "Стипендии, олимпиады и летние программы в одном месте, плюс курсы и Telegram-бот.",
    },
  },
];

export const stack: { group: T; items: string[] }[] = [
  { group: { en: "AI / Vision", ru: "AI / Зрение" }, items: ["Python", "PyTorch", "TensorFlow", "OpenCV", "MediaPipe"] },
  { group: { en: "Web", ru: "Веб" }, items: ["TypeScript", "React.js", "Next.js", "FastAPI", "PostgreSQL"] },
  { group: { en: "Hardware", ru: "Железо" }, items: ["Raspberry Pi", "Arduino"] },
];

export const work: { title: T; meta: T; points: T[] }[] = [
  {
    title: { en: "Freelance web developer", ru: "Веб-разработчик, фриланс" },
    meta: { en: "Restaurants & local businesses · $600", ru: "Рестораны и местный бизнес · $600" },
    points: [
      { en: "Built and deployed sites from first call to launch", ru: "Делал и запускал сайты — от первого созвона до деплоя" },
      { en: "Responsive layouts that owners can actually use", ru: "Адаптивные сайты, которыми владельцам удобно пользоваться" },
    ],
  },
  {
    title: { en: "AI agents", ru: "AI-агенты" },
    meta: { en: "Independent projects", ru: "Свои проекты" },
    points: [
      { en: "Agents for automation and task handling", ru: "Агенты для автоматизации и рутинных задач" },
      { en: "ML models wired into practical tools", ru: "ML-модели внутри практичных инструментов" },
    ],
  },
];

// Veya block.
export const veya = {
  href: "https://veyaai.vercel.app",
  pitch: {
    en: "An $80 attachment turns a smartphone into a retinal camera. Our model flags **retinopathy, glaucoma and cataract** in ~15 seconds, so clinics without an ophthalmologist or a $15K+ fundus camera can still screen patients. The doctor makes the final call.",
    ru: "Насадка за $80 превращает смартфон в камеру для сетчатки. Наша модель за ~15 секунд находит риск **ретинопатии, глаукомы и катаракты**, и клиники без офтальмолога и фундус-камеры за $15K+ тоже могут проводить скрининг. Финальное решение за врачом.",
  } as T,
  stats: [
    { value: "236K", label: { en: "Fundus images in the dataset", ru: "Снимков глазного дна в датасете" } },
    { value: "3", label: { en: "Diseases in one scan", ru: "Болезни за один снимок" } },
    { value: "$80", label: { en: "Build cost", ru: "Себестоимость" } },
    { value: { en: "~15 s", ru: "~15 сек" }, label: { en: "Per screening", ru: "На один скрининг" } },
  ] as { value: string | T; label: T }[],
  progress: [
    { status: "done", when: "Q3 2026", text: { en: "MVP, v0.4 attachment, doctor interviews", ru: "MVP, насадка v0.4, интервью с врачами" } },
    { status: "done", when: "09.2026", text: { en: "Prototype validation and testing", ru: "Валидация и тестирование прототипа" } },
    { status: "done", when: "12.2026", text: { en: "AI retrained on 236K images and checked on data from other clinics", ru: "ИИ переобучен на 236 тыс. снимков и проверен на данных чужих клиник" } },
    { status: "done", when: "12.2026", text: { en: "1st at IT Fest Startup Battle and NIS Demo Day", ru: "1 место на IT Fest Startup Battle и NIS Demo Day" } },
    { status: "done", when: "12.2026", text: { en: "Software copyright registered with Kazpatent", ru: "Авторское право на ПО зарегистрировано в Казпатенте" } },
    { status: "now", when: "Q4 2026", text: { en: "Clinic pilots in Akmola, talks with the Ministry of Health", ru: "Пилоты в клиниках Акмолы, переговоры с Минздравом" } },
    { status: "next", when: "Q1 2027", text: { en: "First paid contracts, start of medical certification", ru: "Первые платные контракты, старт медсертификации" } },
    { status: "next", when: "Q4 2027", text: { en: "20 private clinics across Kazakhstan", ru: "20 частных клиник по Казахстану" } },
  ] as { status: "done" | "now" | "next"; when: string; text: T }[],
  meta: {
    en: "Graduated StartUp Orda (Aqmola Hub) and NIS Startup Incubator · Team: Ulagat Nurtas (software, AI), Abilmansur Tolendi (adapter)",
    ru: "Прошли StartUp Orda (Aqmola Hub) и NIS Startup Incubator · Команда: Улагат Нуртас (софт, AI), Абильмансур Толенди (адаптер)",
  } as T,
};
