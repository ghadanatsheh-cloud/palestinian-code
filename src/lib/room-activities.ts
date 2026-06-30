import type { Lang } from "./i18n";

export type Activity = { he: string; ar: string; en: string };

export const roomActivities: Record<string, Activity[]> = {
  land: [
    { he: "גלו את סיפור עץ הזית", ar: "اكتشف حكاية شجرة الزيتون", en: "Discover the olive tree story" },
    { he: "התאימו בין מוצר מקומי לעיר", ar: "طابق منتجًا محليًا مع مدينة", en: "Match a local product to a city" },
    { he: "פתחו שכבת אדמה במפה", ar: "افتح طبقة الأرض في الخريطة", en: "Open a land layer on the map" },
  ],
  memory: [
    { he: "פתחו מגירת זיכרונות", ar: "افتح درج الذكريات", en: "Open the memory drawer" },
    { he: "הגדילו תמונה ישנה", ar: "كبّر صورة قديمة", en: "Zoom into an old photo" },
    { he: "שמרו חפץ למועדפים", ar: "احفظ شيئًا في المفضلة", en: "Save an object to favorites" },
  ],
  family: [
    { he: "גלו סיפור סביב השולחן", ar: "اكتشف حكاية حول المائدة", en: "A story around the table" },
    { he: "התאימו מאכל לזיכרון", ar: "طابق طبقًا مع ذكرى", en: "Match a dish to a memory" },
    { he: "האזינו לסיפור משפחתי קצר", ar: "استمع لحكاية عائلية قصيرة", en: "Listen to a short family story" },
  ],
  respect: [
    { he: "בחרו תגובה מתאימה בסיטואציה חברתית", ar: "اختر ردًا مناسبًا في موقف اجتماعي", en: "Choose a fitting response in a social moment" },
    { he: "גלו מחוות של כבוד", ar: "اكتشف لفتات الاحترام", en: "Discover gestures of respect" },
    { he: "האזינו לברכה קצרה", ar: "استمع إلى تحية قصيرة", en: "Listen to a short greeting" },
  ],
  education: [
    { he: "פתחו מחברת ישנה", ar: "افتح دفترًا قديمًا", en: "Open an old notebook" },
    { he: "גלו סיפור של מורה ראשון", ar: "اكتشف حكاية معلم أول", en: "A first teacher's story" },
    { he: "ענו על שאלה קצרה", ar: "أجب عن سؤال قصير", en: "Answer a short question" },
  ],
  diaspora: [
    { he: "עקבו אחרי מסלול", ar: "تتبّع مسارًا", en: "Follow a route" },
    { he: "פתחו מזוודת זיכרון", ar: "افتح حقيبة ذكرى", en: "Open a memory suitcase" },
    { he: "האזינו לתחנה בסיפור המסע", ar: "استمع لمحطة من رحلة", en: "Listen to a stop on the journey" },
  ],
};

export function getActivities(roomId: string, lang: Lang): string[] {
  return (roomActivities[roomId] ?? []).map((a) => a[lang]);
}
