import type { Lang } from "./i18n";
import musakhan from "@/assets/dishes/musakhan.jpeg";
import maqluba from "@/assets/dishes/maqluba.jpeg";
import knafeh from "@/assets/dishes/knafeh.jpeg";
import maftoul from "@/assets/dishes/maftoul.jpeg";
import musaqaa from "@/assets/dishes/musaqaa.jpeg";
import stuffedChicken from "@/assets/dishes/stuffed-chicken.jpeg";
import waraqEnab from "@/assets/dishes/waraq-enab.jpeg";
import kibbeh from "@/assets/dishes/kibbeh.jpeg";
import lentilSoup from "@/assets/dishes/lentil-soup.jpeg";
import zaitZaatar from "@/assets/dishes/zait-zaatar.jpeg";

export type Dish = {
  id: string;
  image: string;
  citySlug: string; // must match a slug in cities-data.ts
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
};

export const dishes: Dish[] = [
  {
    id: "musakhan",
    image: musakhan,
    citySlug: "jenin",
    name: { ar: "المسخّن", he: "מוסח'ן", en: "Musakhan" },
    desc: {
      ar: "الطبق الأكثر رمزية في المطبخ الفلسطيني: دجاج محمّر بالسماق والبصل المكرمل والصنوبر فوق خبز الطابون المغموس بزيت الزيتون. يرتبط بموسم قطف الزيتون ونشأ في منطقة جنين وطولكرم.",
      he: "המנה הסמלית ביותר במטבח הפלסטיני: עוף צלוי בסומק עם בצל מקורמל וצנוברים על לחם טאבון טבול בשמן זית. קשור לעונת מסיק הזיתים, ומקורו באזור ג'נין וטולכרם.",
      en: "The most emblematic Palestinian dish: chicken roasted with sumac, caramelized onions and pine nuts over taboon bread soaked in olive oil. Tied to the olive harvest, it originated in the Jenin–Tulkarm area.",
    },
  },
  {
    id: "maqluba",
    image: maqluba,
    citySlug: "jerusalem",
    name: { ar: "المقلوبة", he: "מקלובה", en: "Maqluba" },
    desc: {
      ar: "تعني «المقلوبة» لأنها تُقلب رأسًا على عقب عند التقديم: طبقات من الأرز واللحم والخضار المقلية. طبق احتفالي عريق يعود ذكره إلى القرن الثالث عشر، ويرتبط بشكل خاص بالقدس.",
      he: "שמה «הפוכה» כי הסיר נהפך בעת ההגשה: שכבות אורז, בשר וירקות מטוגנים. מנה חגיגית עתיקה שנזכרת כבר במאה ה־13, וקשורה במיוחד לירושלים.",
      en: "Named “upside-down” because the pot is flipped when served: layers of rice, meat and fried vegetables. A festive dish recorded since the 13th century, especially associated with Jerusalem.",
    },
  },
  {
    id: "knafeh",
    image: knafeh,
    citySlug: "nablus",
    name: { ar: "الكنافة", he: "כנאפה", en: "Knafeh" },
    desc: {
      ar: "حلوى نابلس الشهيرة عالميًا: عجينة شعيرات مع الجبنة النابلسية المالحة، مغموسة بالقطر حتى تتألق. الكنافة النابلسية تُعد المرجع الأول لهذه الحلوى.",
      he: "הקינוח המפורסם של שכם: בצק פתיתים עם גבינה נابلסית מלוחה, ספוג בסירופ עד שהוא נוצץ. הכנאפה הנابלסית נחשבת לאמת המידה למנה זו.",
      en: "Nablus's world-famous dessert: shredded pastry with salty Nabulsi cheese, soaked in syrup until it glows. Nabulsi knafeh is the reference standard for this sweet.",
    },
  },
  {
    id: "maftoul",
    image: maftoul,
    citySlug: "khanyounis",
    name: { ar: "المفتول", he: "מפתול", en: "Maftoul" },
    desc: {
      ar: "كسكس فلسطيني يُفتل حبّاته باليد من البرغل والطحين، يُقدّم مع الدجاج والحمص والخضار في مرق. عمل نسائي جماعي يحمل ذاكرة القرى، ويشتهر في جنوب القطاع كخان يونس.",
      he: "קוסקוס פלסטיני שגרגריו נגלגלים ביד מבורגול וקמח, מוגש עם עוף, חומוס וירקות במרק. עבודה נשית קהילתית הנושאת את זיכרון הכפרים, ומפורסם בדרום הרצועה כמו בחאן יונס.",
      en: "Palestinian couscous whose pearls are hand-rolled from bulgur and flour, served with chicken, chickpeas and vegetables in broth. Communal women's work carrying village memory; famous in the southern Strip like Khan Younis.",
    },
  },
  {
    id: "musaqaa",
    image: musaqaa,
    citySlug: "gaza",
    name: { ar: "المسقّعة", he: "מוסקעה", en: "Musaqqa'a" },
    desc: {
      ar: "طبق فلسطيني من الباذنجان والطماطم والحمص بزيت الزيتون، يُؤكل ساخنًا أو باردًا. من أطباق الخضار الغنية في المطبخ الغزّي والساحلي.",
      he: "מנה פלסטינית מחצילים, עגבניות וחומוס בשמן זית, נאכלת חמה או קרה. ממנות הירקות העשירות של המטבח העזתי והחופי.",
      en: "A Palestinian dish of eggplant, tomato and chickpeas in olive oil, eaten hot or cold. One of the rich vegetable dishes of Gazan and coastal cooking.",
    },
  },
  {
    id: "stuffed-chicken",
    image: stuffedChicken,
    citySlug: "hebron",
    name: { ar: "الدجاج المحشي", he: "עוף ממולא", en: "Stuffed Chicken" },
    desc: {
      ar: "دجاج يُحشى بالأرز واللحم المفروم والمكسرات والبهارات، من أطباق المناسبات والولائم. حاضر على موائد الأعراس والأعياد في مدن مثل الخليل.",
      he: "עוף ממולא באורז, בשר טחון, אגוזים ותבלינים, ממנות האירועים והסעודות. נוכח בשולחנות חתונות וחגים בערים כמו חברון.",
      en: "Chicken stuffed with rice, minced meat, nuts and spices — a dish for celebrations and feasts. Present at wedding and holiday tables in cities like Hebron.",
    },
  },
  {
    id: "waraq-enab",
    image: waraqEnab,
    citySlug: "ramallah",
    name: { ar: "ورق العنب", he: "עלי גפן", en: "Stuffed Grape Leaves" },
    desc: {
      ar: "ورق عنب يُلفّ بعناية حول حشوة الأرز واللحم، ويُطبخ ببطء حتى ينضج. عمل صبور يجمع العائلة، ويرتبط بمناطق كروم العنب في الجبال الوسطى كرام الله.",
      he: "עלי גפן הנכרכים בקפידה סביב מלית אורז ובשר, ומתבשלים לאט. עבודה סבלנית שמאחדת את המשפחה, וקשורה לאזורי כרמי הגפן בהרי המרכז כמו ראם אללה.",
      en: "Grape leaves carefully rolled around a rice-and-meat filling, slow-cooked until tender. Patient work that gathers the family, tied to the vine-growing central highlands like Ramallah.",
    },
  },
  {
    id: "kibbeh",
    image: kibbeh,
    citySlug: "safed",
    name: { ar: "الكبّة", he: "קובה", en: "Kibbeh" },
    desc: {
      ar: "كرات أو أقراص من البرغل واللحم المفروم والبهارات، تُقلى أو تُخبز. في الجليل يُجمع البرغل واللحم في تنويعات عديدة، ومنها الكبة.",
      he: "כדורים או דיסקיות מבורגול, בשר טחון ותבלינים, מטוגנים או אפויים. בגליל משלבים בורגול ובשר בגרסאות רבות, וביניהן הקובה.",
      en: "Balls or discs of bulgur, minced meat and spices, fried or baked. In the Galilee, bulgur and meat are combined into many variations, kibbeh among them.",
    },
  },
  {
    id: "lentil-soup",
    image: lentilSoup,
    citySlug: "haifa",
    name: { ar: "شوربة العدس", he: "מרק עדשים", en: "Lentil Soup" },
    desc: {
      ar: "شوربة عدس دافئة بالكمون والليمون، طبق يومي وبسيط يُفتتح به الإفطار في رمضان. حاضرة في كل البيوت الفلسطينية وفي مدن الساحل كحيفا.",
      he: "מרק עדשים חמים עם כמון ולימון, מנה יומיומית ופשוטה שבה פותחים את הצום ברמדאן. נוכחת בכל בית פלסטיני ובערי החוף כמו חיפה.",
      en: "A warming lentil soup with cumin and lemon, a simple everyday dish that opens the iftar in Ramadan. Present in every Palestinian home and in coastal cities like Haifa.",
    },
  },
  {
    id: "zait-zaatar",
    image: zaitZaatar,
    citySlug: "jaffa",
    name: { ar: "زيت وزعتر", he: "שמן זית וזעתר", en: "Olive Oil & Za'atar" },
    desc: {
      ar: "أبسط وأعمق طعام فلسطيني: خبز يُغمس بزيت الزيتون ويُغطّى بالزعتر. رمز للأرض وشجرة الزيتون وطاولة الصباح في كل بيت.",
      he: "המאכל הפלסטיני הפשוט והעמוק ביותר: לחם טבול בשמן זית ומכוסה זעתר. סמל לאדמה, לעץ הזית ולשולחן הבוקר בכל בית.",
      en: "The simplest and deepest Palestinian food: bread dipped in olive oil and dusted with za'atar. A symbol of the land, the olive tree, and the morning table in every home.",
    },
  },
];
