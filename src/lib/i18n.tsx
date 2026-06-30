import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "en" | "he";

export const LANGS: { code: Lang; label: string; dir: "rtl" | "ltr" }[] = [
  { code: "he", label: "עברית", dir: "rtl" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "en", label: "English", dir: "ltr" },
];

const KEY = "museum-lang";

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
};

const LangContext = createContext<Ctx>({ lang: "he", dir: "rtl", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("he");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY) as Lang | null;
      if (stored && LANGS.some((l) => l.code === stored)) {
        setLangState(stored);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const entry = LANGS.find((l) => l.code === lang)!;
    document.documentElement.lang = lang;
    document.documentElement.dir = entry.dir;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  };

  const dir = LANGS.find((l) => l.code === lang)!.dir;
  return <LangContext.Provider value={{ lang, dir, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export const ui = {
  he: {
    siteTitle: "הצופן הפלסטיני",
    siteSubtitle: "מוזיאון דיגיטלי אינטראקטיבי לקריאת הזהות הפלסטינית דרך פרטי החיים היומיומיים",
    logoTagline: "حكاية هوية... مفتاح مستقبل",
    nav: { home: "דף הבית", rooms: "החדרים", dishes: "המנות", museum: "המוזיאון", map: "המפה", favorites: "המועדפים שלי", collection: "האוסף", reflection: "סיכום", about: "על המחקר" },
    progress: (a: number, b: number) => `${a} / ${b} חדרים`,
    welcome: {
      guide: "ברוכים הבאים. בחרו כיצד להתחיל את המסע: דרך החדרים הנושאיים או דרך המפה האינטראקטיבית של הערים.",
      roomsTitle: "החדרים",
      roomsDesc: "שישה חדרים נושאיים — אדמה, זיכרון, משפחה, כבוד, חינוך והגירה — עם סיפורים, חפצים ושאלות.",
      mapTitle: "המפה",
      mapDesc: "מפה אינטראקטיבית של ערים. לחצו על עיר כדי לגלות את סיפורה, מוצריה והחדרים הקשורים אליה.",
      dishesTitle: "המטבח הפלסטיני",
      dishesDesc: "עשרה מנות מסורתיות עם סיפורים וטעמים מכל רחבי הארץ.",
      enter: "כניסה",
      skip: "דלגו לדף הבית"
    },
    home: {
      kicker: "מוזיאון דיגיטלי · סמינר אקדמי",
      intro:
        "האפליקציה מזמינה את המשתמש לגלות את הזהות הפלסטינית דרך חדרים נושאיים, סיפורים, חפצים, זיכרונות ומפה אינטראקטיבית של ערים ומקומות.",
      desc: "שישה חדרים, חמש־עשרה ערים, וזיכרון אחד חי.",
      ctaStart: "התחילו את המסע",
      ctaMap: "פתחו את המפה",
      ctaRooms: "גלו את החדרים",
      ctaDishes: "גלו את המנות",
      helper: "בחרו נקודת התחלה: מהמפה או מאחד החדרים.",
      labels: { click: "לחצו כאן", begin: "בואו נתחיל", continue: "המשיכו במסע" },
      badgesTitle: "התגים שלי",
    },
    rooms: {
      kicker: "החדרים",
      title: "שישה חדרים, צופן אחד",
      sub: "בחרו חדר כדי לקרוא את הסיפור, להשיב על שאלה ולגלות פעילויות.",
      enter: "גלו את החדר",
    },
    dishes: {
      kicker: "המטבח הפלסטיני",
      title: "מנות וטעמים",
      sub: "טעמים עתיקים שמספרים את סיפור הארץ.",
      enter: "גלו את המנה",
      from: "מ־",
    },
    map: {
      kicker: "מפת ערים",
      title: "מפה אינטראקטיבית",
      sub: "לחצו על עיר כדי לקרוא את הסיפור, לראות חדרים מקושרים ולשמור למועדפים.",
      search: "חפשו עיר או סיפור",
      filterAll: "הכול",
      filters: {
        products: "מוצרים מקומיים",
        sites: "אתרים ומקומות",
        stories: "סיפורים וזיכרונות",
        culture: "תרבות וזהות",
      },
      relatedRooms: "חדרים מקושרים",
      cityCta: "גלו את הסיפור",
      addFav: "הוסיפו למועדפים",
      removeFav: "הסירו מהמועדפים",
      empty: "לא נמצאו ערים. נסו חיפוש אחר.",
      enter: "כניסה לחדר",
      collected: "נאסף",
      localProduct: "מוצר מקומי",
      landmark: "ציון דרך",
      story: "זיכרון וסיפור",
      tatreezTitle: "טטריז",
      tatreezMeaning: "רקמה פלסטינית מסורתית — לכל אזור דגם משלו.",
    },
    room: {
      back: "חזרה לחדרים",
      of: (i: number, n: number) => `חדר ${i} מתוך ${n}`,
      object: "חפץ סמלי",
      explanation: "הסבר על החדר",
      timeline: "ציר זמן",
      timelineHint: "הקש/י על אירוע כדי לקרוא את ההסבר",
      question: "שאלה אינטראקטיבית",
      feedback: "השתקפות",
      collect: (o: string) => `אסוף/י את ${o}`,
      collected: "✓ באוסף שלך",
      next: "המשיכו במסע",
      quran: "פסוקי קוראן על כבוד ובר־הורים",
      close: "סגירה",
      activitiesTitle: "מה תגלו בחדר הזה?",
      addFav: "הוסיפו למועדפים",
      removeFav: "במועדפים ✓",
      startExploring: "התחילו לחקור",
      removeCollect: "הסר/י מהאוסף",
      prev: "החדר הקודם",
    },
    collection: {
      kicker: "האוסף האישי",
      title: "אוסף הצופן שלי",
      count: (a: number, b: number) => `אספת ${a} מתוך ${b} חפצים סמליים.`,
      toReflection: "לסיכום המסע",
    },
    reflection: {
      kicker: "סיכום המסע",
      title: "המסע שלך בצופן הפלסטיני",
      body:
        "ביקרת בשישה חדרים של הצופן הפלסטיני: אדמה, זיכרון, משפחה, כבוד, חינוך ופזורה. כל חדר הציג דרך אחרת שבה זהות נוצרת ביומיום — דרך סיפור, חפץ, משפחה, מקום וזיכרון.",
      q: "אחרי הביקור במוזיאון, מהו הצופן המרכזי ביותר בעיניך?",
      thanks: (p: string) =>
        `תודה שהשתתפת במסע. הבחירה שלך — ${p} — מדגישה כיצד זהות תרבותית נוצרת מתוך חוויה, זיכרון ומשמעות.`,
      toCollection: "לאוסף שלי",
      toAbout: "על המחקר",
      toMap: "חזרה למפת המוזיאון",
    },
    about: {
      kicker: "על הפרויקט",
      title: "על הפרויקט המחקרי",
      p1: "פרויקט זה נבנה במסגרת סמינר אוניברסיטאי העוסק בתרבות, זהות וטכנולוגיה. האפליקציה מבוססת על הרעיון הסוציולוגי של ״צופן תרבותי״ — מערכת ערכים, זיכרונות ופרקטיקות שמעצבת את חיי היומיום של קבוצה חברתית.",
      p2: "בהשראת עבודתו של פרופ׳ גד יאיר על צופן הישראליות, מציע הפרויקט קריאה של הצופן הפלסטיני דרך שישה חדרים אינטראקטיביים: אדמה, זיכרון, משפחה, כבוד, חינוך ופזורה.",
      p3: "המטרה אינה לטעון שכל הפלסטינים זהים, אלא להציג מרכיבים משותפים לצד שונות פנימית של דור, מקום, מגדר, מעמד וחוויית חיים.",
      h1: "גישה",
      h1d: "סוציולוגיה של היומיום, לימודי זיכרון, אנתרופולוגיה תרבותית.",
      h2: "פורמט",
      h2d: "מוזיאון דיגיטלי תלת־לשוני (ערבית, אנגלית, עברית), חפצים סמליים, צירי זמן ושאלות רפלקטיביות.",
    },
    favorites: {
      kicker: "האוסף האישי",
      title: "המועדפים שלי",
      empty: "עדיין לא הוספתם פריטים. התחילו לגלות את החדרים והמפה.",
      rooms: "חדרים",
      cities: "ערים",
      remove: "הסר",
    },
    badges: {
      title: "תגי הישגים",
      start: { name: "התחלת המסע", desc: "ביקור ראשון באפליקציה." },
      rooms: { name: "מגלה החדרים", desc: "פתחת 3 חדרים." },
      cities: { name: "מסע הערים", desc: "פתחת 5 ערים." },
      keeper: { name: "שומר הזיכרון", desc: "שמרת 3 פריטים למועדפים." },
      locked: "נעול",
    },
    footer: "פרויקט סמינריוני · תרבות, זהות וטכנולוגיה",
  },
  ar: {
    siteTitle: "الشيفرة الفلسطينية",
    siteSubtitle: "متحف رقمي تفاعلي لقراءة الهوية الفلسطينية عبر تفاصيل الحياة اليومية",
    logoTagline: "حكاية هوية... مفتاح مستقبل",
    nav: { home: "الرئيسية", rooms: "الغرف", dishes: "المأكولات", museum: "المتحف", map: "الخريطة", favorites: "مفضلتي", collection: "مجموعتي", reflection: "خلاصة", about: "عن المشروع" },
    progress: (a: number, b: number) => `${a} / ${b} غرف`,
    welcome: {
      guide: "أهلًا بك. اختر كيف تبدأ رحلتك: عبر الغرف الموضوعية أو عبر الخريطة التفاعلية للمدن.",
      roomsTitle: "الغرف",
      roomsDesc: "ست غرف موضوعية — الأرض، الذاكرة، العائلة، الاحترام، التعليم، والهجرة — مع حكايات وأشياء وأسئلة.",
      mapTitle: "الخريطة",
      mapDesc: "خريطة تفاعلية للمدن. اضغط على مدينة لاكتشاف حكايتها ومنتجاتها والغرف المرتبطة بها.",
      dishesTitle: "المطبخ الفلسطيني",
      dishesDesc: "عشرة أطباق تقليدية تحمل حكايات ونكهات من مختلف أنحاء البلاد.",
      enter: "ادخل",
      skip: "تخطَّ إلى الصفحة الرئيسية"
    },
    home: {
      kicker: "متحف رقمي · مشروع أكاديمي",
      intro:
        "يدعوك التطبيق لاكتشاف الهوية الفلسطينية عبر غرف موضوعية، حكايات، أشياء، ذكريات، وخريطة تفاعلية للمدن والأماكن.",
      desc: "ست غرف، خمس عشرة مدينة، وذاكرة حيّة واحدة.",
      ctaStart: "ابدأ الرحلة",
      ctaMap: "افتح الخريطة",
      ctaRooms: "اكتشف الغرف",
      ctaDishes: "اكتشف المأكولات",
      helper: "اختر نقطة البداية: من الخريطة أو من إحدى الغرف.",
      labels: { click: "اضغط هنا", begin: "هيا نبدأ", continue: "تابع الرحلة" },
      badgesTitle: "شاراتي",
    },
    rooms: {
      kicker: "الغرف",
      title: "ست غرف، شيفرة واحدة",
      sub: "اختر غرفة لقراءة الحكاية، الإجابة عن سؤال، واكتشاف الأنشطة.",
      enter: "اكتشف الغرفة",
    },
    dishes: {
      kicker: "المطبخ الفلسطيني",
      title: "مأكولات ونكهات",
      sub: "نكهات عريقة تروي حكاية الأرض.",
      enter: "اكتشف الطبق",
      from: "من",
    },
    map: {
      kicker: "خريطة المدن",
      title: "خريطة تفاعلية",
      sub: "اضغط على مدينة لقراءة الحكاية، رؤية الغرف المرتبطة، وحفظها في المفضلة.",
      search: "ابحث عن مدينة أو حكاية",
      filterAll: "الكل",
      filters: {
        products: "منتجات محلية",
        sites: "مواقع وأماكن",
        stories: "حكايات وذكريات",
        culture: "ثقافة وهوية",
      },
      relatedRooms: "غرف مرتبطة",
      cityCta: "اكتشف الحكاية",
      addFav: "أضف إلى المفضلة",
      removeFav: "إزالة من المفضلة",
      empty: "لا توجد مدن مطابقة. جرّب بحثًا آخر.",
      enter: "ادخل الغرفة",
      collected: "تم الجمع",
      localProduct: "منتج محلي",
      landmark: "معلم",
      story: "ذاكرة وحكاية",
      tatreezTitle: "تطريز",
      tatreezMeaning: "تطريز فلسطيني تقليدي — لكل منطقة نقشتها الخاصة.",
    },
    room: {
      back: "عودة إلى الغرف",
      of: (i: number, n: number) => `الغرفة ${i} من ${n}`,
      object: "الرمز",
      explanation: "شرح الغرفة",
      timeline: "الخط الزمني",
      timelineHint: "اضغط على أي حدث لقراءة الشرح",
      question: "سؤال تفاعلي",
      feedback: "التعليق",
      collect: (o: string) => `أضف ${o} إلى مجموعتي`,
      collected: "✓ موجود في مجموعتك",
      next: "تابع الرحلة",
      quran: "آيات في الاحترام والبر",
      close: "إغلاق",
      activitiesTitle: "ماذا ستكتشف في هذه الغرفة؟",
      addFav: "أضف إلى المفضلة",
      removeFav: "في المفضلة ✓",
      startExploring: "ابدأ الاستكشاف",
      removeCollect: "إزالة من مجموعتي",
      prev: "الغرفة السابقة",
    },
    collection: {
      kicker: "مجموعتي",
      title: "مجموعة الشيفرة",
      count: (a: number, b: number) => `جمعت ${a} من ${b} رموز.`,
      toReflection: "إلى خلاصة الرحلة",
    },
    reflection: {
      kicker: "خلاصة الرحلة",
      title: "رحلتك في الشيفرة الفلسطينية",
      body:
        "زرت ست غرف للشيفرة الفلسطينية: الأرض، الذاكرة، العائلة، الاحترام، التعليم، والهجرة. كل غرفة عرضت طريقة تتشكل بها الهوية في الحياة اليومية.",
      q: "بعد زيارة المتحف، ما هي الشيفرة الأكثر مركزية في نظرك؟",
      thanks: (p: string) =>
        `شكراً لمشاركتك في الرحلة. اختيارك — ${p} — يبرز الكيفية التي تتكون بها الهوية الثقافية من تجربة وذاكرة ومعنى.`,
      toCollection: "إلى مجموعتي",
      toAbout: "عن المشروع",
      toMap: "عودة إلى الخريطة",
    },
    about: {
      kicker: "عن المشروع",
      title: "عن المشروع الأكاديمي",
      p1: "بُني هذا المشروع في إطار سيمنار جامعي حول الثقافة، الهوية والتكنولوجيا.",
      p2: "بإلهام من أعمال البروفسور غاد يائير، يطرح المشروع قراءة للشيفرة الفلسطينية عبر ست غرف تفاعلية.",
      p3: "الهدف تقديم مكونات مشتركة إلى جانب التنوع الداخلي.",
      h1: "المقاربة",
      h1d: "سوسيولوجيا الحياة اليومية، دراسات الذاكرة، أنثروبولوجيا ثقافية.",
      h2: "الشكل",
      h2d: "متحف رقمي ثلاثي اللغات، رموز ثقافية، خطوط زمنية وأسئلة تأملية.",
    },
    favorites: {
      kicker: "مفضلتي",
      title: "المفضلة",
      empty: "لم تضف أي عناصر بعد. ابدأ باكتشاف الغرف والخريطة.",
      rooms: "غرف",
      cities: "مدن",
      remove: "إزالة",
    },
    badges: {
      title: "شارات الإنجاز",
      start: { name: "بداية الرحلة", desc: "زيارة أولى للتطبيق." },
      rooms: { name: "مستكشف الغرف", desc: "فتحت 3 غرف." },
      cities: { name: "رحلة المدن", desc: "فتحت 5 مدن." },
      keeper: { name: "حافظ الذاكرة", desc: "حفظت 3 عناصر في المفضلة." },
      locked: "مقفل",
    },
    footer: "مشروع سيمنار · ثقافة، هوية وتكنولوجيا",
  },
  en: {
    siteTitle: "The Palestinian Code",
    siteSubtitle: "An interactive digital museum reading Palestinian identity through everyday life",
    logoTagline: "حكاية هوية... مفتاح مستقبل",
    nav: { home: "Home", rooms: "Rooms", dishes: "Dishes", museum: "Museum", map: "Map", favorites: "Favorites", collection: "Collection", reflection: "Summary", about: "About" },
    progress: (a: number, b: number) => `${a} / ${b} rooms`,
    welcome: {
      guide: "Welcome. Choose how to begin your journey: through the themed rooms or the interactive map of cities.",
      roomsTitle: "The Rooms",
      roomsDesc: "Six themed rooms — Land, Memory, Family, Respect, Education, and Migration — with stories, objects, and questions.",
      mapTitle: "The Map",
      mapDesc: "An interactive map of cities. Tap a city to discover its story, products, and related rooms.",
      dishesTitle: "The Dishes",
      dishesDesc: "Ten traditional dishes with stories and flavors from across the land.",
      enter: "Enter",
      skip: "Skip to home"
    },
    home: {
      kicker: "Digital Museum · Academic Project",
      intro:
        "Discover Palestinian identity through themed rooms, stories, objects, memories, and an interactive map of cities and places.",
      desc: "Six rooms, fifteen cities, and one living memory.",
      ctaStart: "Begin the journey",
      ctaMap: "Open the map",
      ctaRooms: "Explore the rooms",
      ctaDishes: "Explore the dishes",
      helper: "Choose a starting point: from the map or one of the rooms.",
      labels: { click: "Tap here", begin: "Let's begin", continue: "Continue the journey" },
      badgesTitle: "My badges",
    },
    rooms: {
      kicker: "Rooms",
      title: "Six rooms, one code",
      sub: "Pick a room to read the story, answer a question, and explore activities.",
      enter: "Explore the room",
    },
    dishes: {
      kicker: "Palestinian Cuisine",
      title: "Dishes & Flavors",
      sub: "Ancient flavors that tell the story of the land.",
      enter: "Explore the dish",
      from: "From",
    },
    map: {
      kicker: "Cities Map",
      title: "Interactive Map",
      sub: "Tap a city to read its story, see related rooms, and save it to favorites.",
      search: "Search a city or story",
      filterAll: "All",
      filters: {
        products: "Local products",
        sites: "Sites & places",
        stories: "Stories & memory",
        culture: "Culture & identity",
      },
      relatedRooms: "Related rooms",
      cityCta: "Discover the story",
      addFav: "Add to favorites",
      removeFav: "Remove from favorites",
      empty: "No cities match. Try another search.",
      enter: "Enter room",
      collected: "Collected",
      localProduct: "Local product",
      landmark: "Landmark",
      story: "Memory & story",
      tatreezTitle: "Tatreez",
      tatreezMeaning: "Traditional Palestinian embroidery — each region has its own motif.",
    },
    room: {
      back: "Back to rooms",
      of: (i: number, n: number) => `Room ${i} of ${n}`,
      object: "Symbolic object",
      explanation: "About this room",
      timeline: "Timeline",
      timelineHint: "Tap an event to read the explanation",
      question: "Interactive question",
      feedback: "Reflection",
      collect: (o: string) => `Add ${o} to my collection`,
      collected: "✓ In your collection",
      next: "Continue the journey",
      quran: "Quranic verses on respect & honoring parents",
      close: "Close",
      activitiesTitle: "What will you discover in this room?",
      addFav: "Add to favorites",
      removeFav: "In favorites ✓",
      startExploring: "Start exploring",
      removeCollect: "Remove from collection",
      prev: "Previous room",
    },
    collection: {
      kicker: "My collection",
      title: "My code collection",
      count: (a: number, b: number) => `You have collected ${a} of ${b} symbols.`,
      toReflection: "To journey summary",
    },
    reflection: {
      kicker: "Journey summary",
      title: "Your journey through the Palestinian code",
      body:
        "You visited six rooms: Land, Memory, Family, Respect, Education, and Diaspora. Each offered another way identity is formed in everyday life.",
      q: "After visiting the museum, which code feels most central to you?",
      thanks: (p: string) =>
        `Thank you. Your choice — ${p} — highlights how cultural identity is built out of experience, memory, and meaning.`,
      toCollection: "To my collection",
      toAbout: "About",
      toMap: "Back to map",
    },
    about: {
      kicker: "About",
      title: "About the academic project",
      p1: "Built within a university seminar on culture, identity and technology.",
      p2: "Inspired by Prof. Gad Yair's work on the Israeli code, it reads the Palestinian code through six interactive rooms.",
      p3: "The aim is to present shared components alongside internal diversity.",
      h1: "Approach",
      h1d: "Sociology of everyday life, memory studies, cultural anthropology.",
      h2: "Format",
      h2d: "Trilingual digital museum (Arabic, English, Hebrew).",
    },
    favorites: {
      kicker: "Favorites",
      title: "My favorites",
      empty: "You haven't added any items yet. Start exploring the rooms and the map.",
      rooms: "Rooms",
      cities: "Cities",
      remove: "Remove",
    },
    badges: {
      title: "Achievement badges",
      start: { name: "Journey Begun", desc: "First visit to the app." },
      rooms: { name: "Room Explorer", desc: "Opened 3 rooms." },
      cities: { name: "City Traveler", desc: "Opened 5 cities." },
      keeper: { name: "Memory Keeper", desc: "Saved 3 items to favorites." },
      locked: "Locked",
    },
    footer: "Seminar Project · Culture, Identity & Technology",
  },
} as const;
