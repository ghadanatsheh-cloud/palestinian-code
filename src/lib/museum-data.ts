import type { Lang } from "./i18n";
import landImg from "@/assets/room-land.jpg";
import memoryImg from "@/assets/room-memory.jpg";
import familyImg from "@/assets/room-family.jpg";
import respectImg from "@/assets/room-respect.jpg";
import educationImg from "@/assets/room-education.jpg";
import diasporaImg from "@/assets/room-diaspora.jpg";

export type TimelineEvent = { year: string; title: string; explanation: string };
export type Option = { label: string; feedback: string };

export type RoomI18n = {
  title: string;
  shortDesc: string;
  object: string;
  explanation: string;
  timelineTitle: string;
  timeline: TimelineEvent[];
  question: string;
  options: Option[];
};

export type QuranVerse = { intro: string; verse: string; ref: string };

export type Room = {
  id: string;
  icon: string;
  image: string;
  i18n: Record<Lang, RoomI18n>;
  /** Always Arabic, shown in all language modes */
  quran?: QuranVerse[];
};

export const rooms: Room[] = [
  // ============================ 1. LAND ============================
  {
    id: "land",
    icon: "🫒",
    image: landImg,
    i18n: {
      ar: {
        title: "غرفة الأرض",
        shortDesc: "الأرض كانتماء وذاكرة وصمود.",
        object: "شجرة الزيتون",
        explanation:
          "غرفة الأرض هي المدخل لفهم العلاقة العميقة بين الفلسطيني والمكان. الأرض في الثقافة الفلسطينية ليست فقط مساحة جغرافية، بل هي بيت، ذاكرة، رزق، ميراث، وكرامة. من خلال شجرة الزيتون، الحجر، القرية، البيت القديم، الحقل، والصبار، يتعرّف الزائر على معنى الارتباط بالأرض كجزء من الهوية اليومية.\n\nفي هذه الغرفة يظهر مفهوم الصمود بشكل طبيعي وكجزء من الأرض نفسها: أن يبقى الإنسان في مكانه، أن يزرع شجرة، أن يحافظ على البيت، أن يتذكر اسم القرية، وأن ينقل الحكاية للأبناء. قطف الزيتون، زيارة الأرض، حفظ أسماء القرى، والتمسك بالمكان كلها عادات تعبّر عن أن الأرض ليست ماضيًا فقط، بل استمرار للحياة.\n\nفي البعد الديني والاجتماعي، ترتبط الأرض بالرزق والبركة والصبر. الأرض تُعامل كأمانة عائلية، وكشيء لا يخص الفرد وحده، بل يخص العائلة والذاكرة والجماعة.",
        timelineTitle: "الأرض والصمود: من المكان إلى الذاكرة",
        timeline: [
          { year: "1917", title: "وعد بلفور", explanation: "بداية مرحلة سياسية غيّرت علاقة الفلسطيني بالأرض والمستقبل." },
          { year: "1948", title: "النكبة وفقدان القرى", explanation: "تحولت الأرض من مكان معيش إلى ذاكرة تحمل أسماء القرى والبيوت والمفاتيح." },
          { year: "1967", title: "الاحتلال وتغيّر الجغرافيا اليومية", explanation: "أصبحت الحركة، الحدود، والحواجز جزءًا من تجربة الفلسطيني مع المكان." },
          { year: "1976", title: "يوم الأرض", explanation: "صار يوم الأرض رمزًا للتمسك بالمكان والصمود الشعبي." },
        ],
        question: "عندما تسمع كلمة «أرض»، ما الذي يخطر ببالك أولًا؟",
        options: [
          { label: "شجرة الزيتون", feedback: "اختيارك يربط الأرض بالاستمرارية. شجرة الزيتون في الثقافة الفلسطينية ترمز للجذور، الصبر، والعمل العائلي." },
          { label: "البيت والقرية", feedback: "هذا الجواب يربط الأرض بالذاكرة. البيت والقرية ليسا مكانًا فقط، بل حكاية تنتقل بين الأجيال." },
          { label: "الصمود والبقاء", feedback: "هذا الجواب يوضح جوهر الغرفة. الصمود هنا يعني البقاء، الزراعة، الحفظ، وعدم قطع العلاقة مع المكان." },
          { label: "الخريطة والحدود", feedback: "هذا الجواب يفتح زاوية سياسية واجتماعية. الحدود تغيّر الحركة، لكنها لا تلغي الذاكرة والانتماء." },
        ],
      },
      en: {
        title: "Room of Land",
        shortDesc: "Land as belonging, memory, and sumud.",
        object: "Olive tree",
        explanation:
          "The Room of Land is the gateway to understanding the deep relationship between a Palestinian and place. In Palestinian culture, land is not only a geographical area: it is home, memory, livelihood, inheritance, and dignity. Through the olive tree, stone, village, old house, field and cactus, the visitor meets the meaning of attachment to land as part of everyday identity.\n\nHere, the idea of sumud appears naturally as part of the land itself: staying in place, planting a tree, preserving the house, remembering the village's name, and passing the story on to the children. Picking olives, visiting the land, keeping village names alive and holding on to place are habits that show land is not only past, but a continuation of life.\n\nReligiously and socially, land is linked to sustenance, blessing and patience. It is treated as a family trust, something that belongs not only to the individual but to the family, the memory, and the collective.",
        timelineTitle: "Land and Sumud: from place to memory",
        timeline: [
          { year: "1917", title: "Balfour Declaration", explanation: "The start of a political stage that reshaped the Palestinian relationship to land and future." },
          { year: "1948", title: "Nakba and the loss of villages", explanation: "Land shifted from a lived place into a memory that carries village names, houses, and keys." },
          { year: "1967", title: "Occupation and a changed daily geography", explanation: "Movement, borders and checkpoints became part of the Palestinian experience of place." },
          { year: "1976", title: "Land Day", explanation: "Land Day became a symbol of attachment to place and popular sumud." },
        ],
        question: "When you hear the word \"land\", what comes to mind first?",
        options: [
          { label: "The olive tree", feedback: "Your choice ties land to continuity. The olive tree symbolizes roots, patience, and family labor in Palestinian culture." },
          { label: "Home and village", feedback: "This answer ties land to memory. Home and village are not only places, but stories passed across generations." },
          { label: "Staying and sumud", feedback: "This answer captures the heart of the room. Sumud here means staying, cultivating, preserving, and never cutting ties with the place." },
          { label: "Map and borders", feedback: "This opens a political and social angle. Borders restrict movement, but they do not erase memory and belonging." },
        ],
      },
      he: {
        title: "חדר האדמה",
        shortDesc: "האדמה כשייכות, זיכרון וסומוד.",
        object: "עץ זית",
        explanation:
          "חדר האדמה הוא השער להבנת הקשר העמוק בין הפלסטיני לבין המקום. האדמה בתרבות הפלסטינית אינה רק מרחב גיאוגרפי, אלא בית, זיכרון, פרנסה, ירושה וכבוד. דרך עץ הזית, האבן, הכפר, הבית הישן, השדה והצבר, פוגש המבקר את משמעות הזיקה לאדמה כחלק מזהות יומיומית.\n\nכאן רעיון הסומוד מופיע באופן טבעי כחלק מהאדמה עצמה: להישאר במקום, לנטוע עץ, לשמור על הבית, לזכור את שם הכפר ולהעביר את הסיפור לילדים. מסיק הזיתים, ביקור באדמה, שמירת שמות הכפרים והאחיזה במקום הם הרגלים שמראים שהאדמה אינה רק עבר אלא המשכיות של חיים.\n\nבממד הדתי והחברתי, האדמה קשורה לפרנסה, ברכה וסבלנות. היא נתפסת כפקדון משפחתי השייך לא רק לפרט אלא למשפחה, לזיכרון ולקהילה.",
        timelineTitle: "האדמה והסומוד: מהמקום אל הזיכרון",
        timeline: [
          { year: "1917", title: "הצהרת בלפור", explanation: "תחילתו של שלב פוליטי ששינה את היחס הפלסטיני לאדמה ולעתיד." },
          { year: "1948", title: "הנכבה ואובדן הכפרים", explanation: "האדמה הפכה ממקום של חיים לזיכרון נושא שמות של כפרים, בתים ומפתחות." },
          { year: "1967", title: "הכיבוש ושינוי הגיאוגרפיה היומית", explanation: "תנועה, גבולות ומחסומים הפכו לחלק מהחוויה הפלסטינית של המקום." },
          { year: "1976", title: "יום האדמה", explanation: "יום האדמה הפך לסמל של היאחזות במקום וסומוד עממי." },
        ],
        question: "כשאת/ה שומע/ת את המילה «אדמה», מה עולה לך קודם?",
        options: [
          { label: "עץ הזית", feedback: "הבחירה שלך מקשרת את האדמה להמשכיות. עץ הזית מסמל שורשים, סבלנות ועבודה משפחתית." },
          { label: "הבית והכפר", feedback: "הבחירה הזו מקשרת את האדמה לזיכרון. הבית והכפר אינם רק מקום, אלא סיפור שעובר בין דורות." },
          { label: "סומוד והישארות", feedback: "הבחירה הזו מבטאת את לב החדר. סומוד כאן הוא להישאר, לעבד, לשמור, ולא לנתק את הקשר עם המקום." },
          { label: "מפה וגבולות", feedback: "כאן נפתחת זווית פוליטית וחברתית. גבולות מגבילים תנועה אבל אינם מבטלים זיכרון ושייכות." },
        ],
      },
    },
  },

  // ============================ 2. MEMORY ============================
  {
    id: "memory",
    icon: "🔑",
    image: memoryImg,
    i18n: {
      ar: {
        title: "غرفة الذاكرة",
        shortDesc: "الحكاية، الصورة، المفتاح، واسم القرية.",
        object: "المفتاح",
        explanation:
          "غرفة الذاكرة تعرض كيف يحافظ الفلسطيني على تاريخه من خلال الحكاية والصورة والمفتاح واسم القرية. الذاكرة هنا ليست مجرد تذكر للماضي، بل طريقة لحماية الهوية من النسيان. داخل العائلة الفلسطينية، كثيرًا ما تتحول الجلسات العائلية إلى مساحة لنقل القصص: أين كان البيت؟ من أي قرية جاءت العائلة؟ ماذا حدث للأجداد؟ وما الشيء الذي بقي معنا؟\n\nفي الثقافة الفلسطينية، الذاكرة تعيش في الأشياء الصغيرة: صورة قديمة، مفتاح، ثوب مطرز، وثيقة، أغنية، أو وصفة طعام. هذه الأشياء لا تُعرض كزينة فقط، بل كأدلة على استمرار الحكاية. الذاكرة أيضًا مرتبطة بالدين والعادات الاجتماعية؛ مثل الدعاء للأموات، زيارة القبور، قراءة الفاتحة، وتذكر أسماء من رحلوا في المناسبات العائلية.\n\nهذه الغرفة تجعل الزائر يفهم أن الذاكرة الفلسطينية ليست أرشيفًا جامدًا، بل ذاكرة حية تتحرك داخل البيت واللغة والعادات.",
        timelineTitle: "الذاكرة التي لا تنقطع",
        timeline: [
          { year: "1948", title: "النكبة كذاكرة مؤسسة", explanation: "أصبحت النكبة نقطة مركزية في الذاكرة الفلسطينية والعائلية، لأنها ارتبطت بفقدان البيوت والقرى وتحول المكان إلى حكاية تُروى داخل العائلة." },
          { year: "1948", title: "مجزرة دير ياسين", explanation: "تُعد مجزرة دير ياسين من الأحداث المؤلمة في الذاكرة الفلسطينية عام 1948، وأصبحت رمزًا للخوف، الفقدان، والتهجير في الوعي الجمعي الفلسطيني." },
          { year: "1967", title: "ذاكرة الحدود والحواجز", explanation: "أضافت هذه المرحلة طبقة جديدة من الذاكرة المرتبطة بالفصل، الحركة المقيدة، وتغير الحياة اليومية." },
          { year: "1987", title: "الانتفاضة الأولى وذاكرة الشارع", explanation: "دخلت صور الشارع، الحجر، الأغاني، والملصقات إلى الذاكرة الشعبية الفلسطينية." },
          { year: "2000", title: "الانتفاضة الثانية وذاكرة الألم", explanation: "ارتبطت هذه المرحلة بالفقدان والخوف، لكنها بقيت أيضًا جزءًا من ذاكرة الصمود والاستمرار." },
        ],
        question: "أي شيء تظنه قادرًا على حفظ ذاكرة عائلية؟",
        options: [
          { label: "مفتاح", feedback: "المفتاح هنا ليس أداة فقط، بل رمز للبيت والعودة والذاكرة العائلية." },
          { label: "صورة قديمة", feedback: "الصورة تحفظ وجوهًا وأماكن قد لا تعود كما كانت، لكنها تبقي الحكاية حاضرة." },
          { label: "حكاية", feedback: "الحكاية هي الطريقة الأقوى لنقل الذاكرة؛ لأنها تنتقل بالصوت والعاطفة بين الأجيال." },
          { label: "اسم قرية", feedback: "اسم القرية يحفظ المكان حتى لو تغيّر الواقع. الاسم يصبح خريطة داخل الذاكرة." },
          { label: "ثوب مطرز", feedback: "التطريز يحفظ الجغرافيا والهوية في القماش؛ كل قرية لها نقشتها، فيتحول الثوب إلى أرشيف يُلبس." },
          { label: "أغنية", feedback: "الأغنية تنقل الذاكرة بالعاطفة. اللحن والكلمات يربطان الإنسان بمكانه حتى من بعيد." },
        ],
      },
      en: {
        title: "Room of Memory",
        shortDesc: "The story, the photo, the key, and the village name.",
        object: "The key",
        explanation:
          "The Room of Memory shows how Palestinians preserve their history through stories, photographs, the key, and the village name. Memory here is not only remembering the past, but a way of protecting identity from forgetting. Inside Palestinian families, gatherings often turn into a space for transmitting stories: Where was the house? Which village did the family come from? What happened to the grandparents? What stayed with us?\n\nMemory lives in small things: an old photo, a key, an embroidered dress, a document, a song, a recipe. These objects are not decorations — they are evidence that the story continues. Memory is also tied to faith and social customs: prayers for the dead, visiting graves, reciting Al-Fatiha, and remembering the names of those who passed during family occasions.\n\nThis room helps the visitor see that Palestinian memory is not a frozen archive but a living memory that moves inside the home, the language, and daily customs.",
        timelineTitle: "Memory that does not break",
        timeline: [
          { year: "1948", title: "Nakba as founding memory", explanation: "The Nakba became a central point of Palestinian and family memory, tied to the loss of houses and villages and to place becoming a story told inside the family." },
          { year: "1948", title: "Deir Yassin massacre", explanation: "The Deir Yassin massacre is among the most painful events in Palestinian memory of 1948, and became a symbol of fear, loss and displacement in collective consciousness." },
          { year: "1967", title: "Memory of borders and checkpoints", explanation: "This period added a new layer of memory tied to separation, restricted movement, and changes in everyday life." },
          { year: "1987", title: "The First Intifada and street memory", explanation: "Images of the street, the stone, songs and posters entered Palestinian popular memory." },
          { year: "2000", title: "Second Intifada and memory of pain", explanation: "This period was linked to loss and fear, yet remained part of a memory of sumud and continuity." },
        ],
        question: "Which object do you think can hold a family's memory?",
        options: [
          { label: "A key", feedback: "Here the key is not only a tool, but a symbol of home, return and family memory." },
          { label: "An old photograph", feedback: "A photo preserves faces and places that may not return as they were, yet it keeps the story present." },
          { label: "A story", feedback: "Stories are the strongest carrier of memory, because they pass between generations through voice and feeling." },
          { label: "A village name", feedback: "A village name preserves the place even when reality changes. The name becomes a map inside memory." },
          { label: "An embroidered dress", feedback: "Embroidery stores geography and identity in cloth — every village has its motif, turning the dress into a wearable archive." },
          { label: "A song", feedback: "A song carries memory through emotion. Melody and lyrics keep a person attached to their place, even from far away." },
        ],
      },
      he: {
        title: "חדר הזיכרון",
        shortDesc: "הסיפור, התמונה, המפתח, ושם הכפר.",
        object: "מפתח",
        explanation:
          "חדר הזיכרון מראה כיצד הפלסטיני שומר על ההיסטוריה שלו דרך סיפור, תמונה, מפתח ושם של כפר. הזיכרון כאן אינו רק היזכרות בעבר, אלא דרך להגן על הזהות מפני שכחה. במשפחות פלסטיניות, הישיבות המשפחתיות הופכות פעמים רבות למרחב של העברת סיפורים: איפה היה הבית? מאיזה כפר באה המשפחה? מה קרה לסבים? ומה נותר איתנו?\n\nהזיכרון חי בדברים הקטנים: תמונה ישנה, מפתח, שמלה רקומה, מסמך, שיר, מתכון. אלה אינם קישוטים אלא עדויות להמשך הסיפור. הזיכרון קשור גם לדת ולמנהגים חברתיים: תפילה לנפטרים, ביקור בקברים, קריאת אל־פאתחה והזכרת שמות ביקיריהם במאורעות משפחתיים.\n\nהחדר מבהיר שהזיכרון הפלסטיני אינו ארכיון קפוא, אלא זיכרון חי שזז בתוך הבית, השפה והמנהגים.",
        timelineTitle: "הזיכרון שאינו נקטע",
        timeline: [
          { year: "1948", title: "הנכבה כזיכרון מכונן", explanation: "הנכבה הפכה לנקודה מרכזית בזיכרון הפלסטיני והמשפחתי, משום שנקשרה לאובדן בתים וכפרים ולהפיכת המקום לסיפור שמסופר במשפחה." },
          { year: "1948", title: "טבח דיר יאסין", explanation: "טבח דיר יאסין נחשב לאחד האירועים הכואבים בזיכרון הפלסטיני של 1948, והפך לסמל של פחד, אובדן ועקירה בתודעה הקולקטיבית." },
          { year: "1967", title: "זיכרון של גבולות ומחסומים", explanation: "תקופה זו הוסיפה רובד חדש של זיכרון הקשור להפרדה, תנועה מוגבלת ושינוי החיים היומיומיים." },
          { year: "1987", title: "האינתיפאדה הראשונה וזיכרון הרחוב", explanation: "תמונות הרחוב, האבן, השירים והכרזות נכנסו לזיכרון העממי הפלסטיני." },
          { year: "2000", title: "האינתיפאדה השנייה וזיכרון הכאב", explanation: "תקופה שנקשרה לאובדן ולפחד, אך נותרה גם חלק מזיכרון של סומוד והמשכיות." },
        ],
        question: "איזה חפץ לדעתך מסוגל לשמור זיכרון משפחתי?",
        options: [
          { label: "מפתח", feedback: "המפתח אינו רק חפץ, אלא סמל לבית, לשיבה ולזיכרון המשפחתי." },
          { label: "תמונה ישנה", feedback: "תמונה שומרת פנים ומקומות שאולי לא ישובו כמו שהיו, אך משאירה את הסיפור נוכח." },
          { label: "סיפור", feedback: "סיפור הוא הדרך החזקה ביותר להעברת זיכרון; הוא עובר בקול וברגש בין דורות." },
          { label: "שם כפר", feedback: "שם של כפר שומר את המקום גם כשהמציאות השתנתה. השם הופך למפה בתוך הזיכרון." },
          { label: "שמלה רקומה", feedback: "הרקמה שומרת גיאוגרפיה וזהות בבד; לכל כפר יש דוגמה משלו, וכך השמלה הופכת לארכיון לבוש." },
          { label: "שיר", feedback: "שיר נושא זיכרון דרך רגש. המנגינה והמילים שומרות על הקשר למקום גם מרחוק." },
        ],
      },
    },
  },

  // ============================ 3. FAMILY ============================
  {
    id: "family",
    icon: "👨‍👩‍👧‍👦",
    image: familyImg,
    i18n: {
      ar: {
        title: "غرفة العائلة",
        shortDesc: "العائلة كحافظة للهوية والقيم.",
        object: "فنجان القهوة العائلي",
        explanation:
          "غرفة العائلة تشرح مكانة العائلة في الثقافة الفلسطينية بوصفها مركز الحياة الاجتماعية. العائلة ليست فقط أبًا وأمًا وأبناء، بل شبكة واسعة من الجد والجدة، الأعمام، الأخوال، الجيران، والأقارب. داخل هذه الشبكة تُحفظ اللغة، العادات، الدين، الطعام، الذاكرة، وطريقة التعامل مع الناس.\n\nالعادات العائلية مثل الزيارات، الضيافة، القهوة، اجتماع الجمعة، الأعراس، الخطبة، زيارة المريض، ومساندة الأقارب في الأزمات كلها تعبّر عن أن العائلة هي مؤسسة اجتماعية وثقافية. في البيت يتعلم الطفل كيف يسلّم على الكبير، كيف يحترم الضيف، كيف يشارك الطعام، وكيف يسمع حكايات الماضي.\n\nفي الجانب الديني والاجتماعي، تظهر قيم صلة الرحم، بر الوالدين، احترام الجد والجدة، زيارة الأقارب في رمضان والأعياد، ومشاركة الفرح والحزن. كما يمكن الإشارة إلى التنوع الديني الفلسطيني، حيث تشترك العائلات المسلمة والمسيحية في قيمة العائلة والضيافة والانتماء، حتى مع اختلاف الطقوس الدينية.",
        timelineTitle: "العائلة كحافظة للهوية",
        timeline: [
          { year: "1948", title: "العائلة بعد التهجير", explanation: "أصبحت العائلة المكان الأول لحفظ قصص القرى والبيوت بعد التهجير، وصارت الحكاية العائلية وسيلة لحفظ الهوية." },
          { year: "1967", title: "العائلة بين الحدود", explanation: "أثرت الحدود والحواجز على الزيارات، الزواج، والحياة اليومية، وأصبح التواصل العائلي أحيانًا مرتبطًا بالقدرة على الحركة." },
          { year: "1987", title: "البيت في زمن الانتفاضة", explanation: "أصبح البيت مساحة حماية وتربية ووعي، وفيه تعلّم الأبناء معنى الخوف، المسؤولية، والانتماء." },
          { year: "1993", title: "أوسلو وتغير الحياة اليومية", explanation: "تغيّرت توقعات العائلات حول التعليم والعمل والحركة والمستقبل، لكن العائلة بقيت مركز الدعم اليومي." },
        ],
        question: "ما أكثر شيء يحافظ على قوة العائلة الفلسطينية؟",
        options: [
          { label: "اجتماع العائلة والزيارات", feedback: "هذا الجواب يعبّر عن قيمة مهمة في الثقافة الفلسطينية. الزيارات العائلية واجتماع الأقارب يحافظان على القرب، صلة الرحم، ونقل الأخبار والحكايات بين الأجيال." },
          { label: "الضيافة والطعام", feedback: "الضيافة في العائلة الفلسطينية ليست مجرد تقديم طعام، بل هي لغة احترام ومحبة وكرم. الطعام يجمع الناس حول نفس الطاولة ويحوّل البيت إلى مساحة انتماء." },
          { label: "احترام الجد والجدة", feedback: "هذا الاختيار يربط العائلة بالذاكرة. الجد والجدة يحملان الحكايات القديمة، الخبرة، الأمثال، وأسماء الأماكن، ولذلك لهما مكانة خاصة داخل العائلة." },
          { label: "مساعدة الأقارب وقت الحاجة", feedback: "هذا الجواب يوضح أن العائلة ليست فقط علاقة نسب، بل شبكة دعم اجتماعي. في الأزمات، تظهر قوة العائلة من خلال المساندة، السؤال، والوقوف إلى جانب بعضهم البعض." },
        ],
      },
      en: {
        title: "Room of Family",
        shortDesc: "Family as the keeper of identity and values.",
        object: "The family coffee cup",
        explanation:
          "The Room of Family explains the place of family in Palestinian culture as the center of social life. Family is not only parents and children, but a wide network of grandparents, uncles, aunts, neighbors and relatives. Within this network, language, customs, faith, food, memory and ways of relating to others are preserved.\n\nFamily customs — visits, hospitality, coffee, the Friday gathering, weddings, engagements, visiting the sick, supporting relatives in crisis — express that the family is a cultural institution. In the home, a child learns how to greet an elder, honor a guest, share food, and listen to stories of the past.\n\nReligiously and socially, values of silat al-rahim, honoring parents, respecting grandparents, visiting relatives during Ramadan and holidays, and sharing joy and grief, all appear. Palestinian religious diversity also matters: Muslim and Christian families share the value of family, hospitality, and belonging, even when the rituals differ.",
        timelineTitle: "Family as keeper of identity",
        timeline: [
          { year: "1948", title: "Family after displacement", explanation: "After displacement, the family became the first place where stories of villages and houses were preserved; the family story became a way to keep identity alive." },
          { year: "1967", title: "Family between borders", explanation: "Borders and checkpoints affected visits, marriages and daily life; family contact sometimes depended on the ability to move." },
          { year: "1987", title: "Home in the time of intifada", explanation: "The home became a space of protection, upbringing and awareness, where children learned fear, responsibility and belonging." },
          { year: "1993", title: "Oslo and shifting daily life", explanation: "Family expectations around education, work, movement and the future shifted, while the family remained the daily support center." },
        ],
        question: "What most keeps a Palestinian family strong?",
        options: [
          { label: "Family gatherings and visits", feedback: "This answer expresses a deep cultural value. Family visits and gatherings preserve closeness, silat al-rahim, and the transmission of news and stories across generations." },
          { label: "Hospitality and food", feedback: "Hospitality in a Palestinian family is not simply serving food — it is a language of respect, love and generosity. Food gathers people around the same table and turns the home into a space of belonging." },
          { label: "Respect for grandparents", feedback: "This ties family to memory. Grandparents carry old stories, experience, proverbs and place-names, which is why they hold a special place in the family." },
          { label: "Helping relatives in need", feedback: "Family is not only kinship but a social support network. In crises, the strength of the family shows in standing by one another." },
        ],
      },
      he: {
        title: "חדר המשפחה",
        shortDesc: "המשפחה כשומרת זהות וערכים.",
        object: "ספל הקפה המשפחתי",
        explanation:
          "חדר המשפחה מסביר את מקומה של המשפחה בתרבות הפלסטינית כמרכז החיים החברתיים. משפחה אינה רק הורים וילדים, אלא רשת רחבה של סבים וסבתות, דודים, שכנים וקרובים. בתוך הרשת הזו נשמרות השפה, המנהגים, הדת, האוכל, הזיכרון ודרך ההתנהלות עם הזולת.\n\nמנהגים משפחתיים — ביקורים, הכנסת אורחים, קפה, מפגש יום שישי, חתונות, אירוסין, ביקור חולים ותמיכה בקרובים במשבר — מבטאים שהמשפחה היא מוסד תרבותי. בבית הילד לומד כיצד לברך זקן, לכבד אורח, לחלוק אוכל ולהקשיב לסיפורי העבר.\n\nבממד הדתי והחברתי בולטים ערכים של 'צילת אל־רחם', בר־הורים, כיבוד סבים, ביקור קרובים ברמדאן ובחגים, ושותפות בשמחה ובאבל. אפשר גם להזכיר את הגיוון הדתי הפלסטיני: משפחות מוסלמיות ונוצריות חולקות ערכי משפחה, אירוח ושייכות, גם אם הטקסים שונים.",
        timelineTitle: "המשפחה כשומרת הזהות",
        timeline: [
          { year: "1948", title: "המשפחה לאחר העקירה", explanation: "אחרי העקירה הפכה המשפחה למקום הראשון שבו נשמרים סיפורי הכפרים והבתים, וסיפור המשפחה הפך לדרך לשמור על הזהות." },
          { year: "1967", title: "המשפחה בין הגבולות", explanation: "גבולות ומחסומים השפיעו על ביקורים, נישואין וחיי יומיום; הקשר המשפחתי נעשה תלוי לעיתים ביכולת תנועה." },
          { year: "1987", title: "הבית בזמן האינתיפאדה", explanation: "הבית הפך למרחב הגנה, חינוך ומודעות, שבו לומדים הילדים פחד, אחריות ושייכות." },
          { year: "1993", title: "אוסלו ושינוי חיי היומיום", explanation: "ציפיות המשפחות בנוגע לחינוך, עבודה, תנועה ועתיד השתנו, אך המשפחה נותרה מרכז התמיכה היומית." },
        ],
        question: "מה הכי שומר על חוזק המשפחה הפלסטינית?",
        options: [
          { label: "מפגש משפחתי וביקורים", feedback: "תשובה זו מבטאת ערך עמוק בתרבות הפלסטינית. ביקורים ומפגשים שומרים על קרבה, על 'צילת אל־רחם', ועל העברת חדשות וסיפורים בין דורות." },
          { label: "הכנסת אורחים ואוכל", feedback: "הכנסת אורחים אינה רק הגשת אוכל, אלא שפת כבוד, אהבה ונדיבות. האוכל מאסף אנשים סביב אותו שולחן והופך את הבית למרחב של שייכות." },
          { label: "כבוד לסבא ולסבתא", feedback: "הבחירה הזו מקשרת בין משפחה לזיכרון. הסבים נושאים סיפורים ישנים, ניסיון, פתגמים ושמות מקומות, ולכן מקומם מיוחד." },
          { label: "עזרה לקרובים בעת צרה", feedback: "המשפחה אינה רק קשרי דם, אלא רשת תמיכה חברתית. במשברים, החוזק שלה מתגלה בעמידה הדדית." },
        ],
      },
    },
  },

  // ============================ 4. RESPECT ============================
  {
    id: "respect",
    icon: "🙏",
    image: respectImg,
    i18n: {
      ar: {
        title: "غرفة الاحترام",
        shortDesc: "احترام الكبير، الوالدين، الضيف، والجار.",
        object: "التواضع",
        explanation:
          "غرفة الاحترام تعرض واحدة من أهم القيم الاجتماعية في الثقافة الفلسطينية: احترام الكبير، الوالدين، الضيف، الجار، والمعلم. الاحترام هنا ليس سلوكًا فرديًا فقط، بل قاعدة تنظم العلاقات داخل البيت والمجتمع. طريقة السلام، نبرة الكلام، اختيار الكلمات، الجلوس أمام الكبير، وتقديم الضيف كلها تفاصيل تعبّر عن هذه القيمة.\n\nفي العادات اليومية، يظهر الاحترام في كلمات مثل: «تفضل»، «يعطيك العافية»، «الله يرضى عليك»، «أهلا وسهلا»، وفي تقديم القهوة، القيام للضيف، خفض الصوت أمام الكبير، والاستماع قبل الرد. الاحترام أيضًا مرتبط بحفظ الكرامة؛ أي ألا يجرح الإنسان غيره بالكلام أو يحرجه أمام الناس.\n\nفي الجانب الديني والاجتماعي، ترتبط هذه الغرفة بقيم بر الوالدين، إكرام الضيف، احترام الجار، الإصلاح بين الناس، وحفظ اللسان. رمز اليدين المتقابلتين يمثل السلام، الرجاء، التواضع، والاحترام.",
        timelineTitle: "الاحترام كقاعدة للعلاقات",
        timeline: [
          { year: "—", title: "بر الوالدين والكبير", explanation: "قيمة متجذرة في التربية: من خفض الصوت أمام الكبير، إلى تقبيل يد الأب أو الجدة." },
          { year: "—", title: "إكرام الضيف", explanation: "القهوة، الكلام الطيب، والاهتمام بالضيف كلها تعبير عن الاحترام والكرم في البيت الفلسطيني." },
          { year: "—", title: "حفظ اللسان", explanation: "اختيار الكلمات وعدم إحراج الآخر علنًا جزء من حفظ الكرامة الجماعية." },
          { year: "—", title: "الإصلاح بين الناس", explanation: "العائلة والوجهاء يتدخلون لإصلاح ذات البين، فيتحول الاحترام إلى ممارسة جماعية." },
        ],
        question: "كيف يمكن الحفاظ على الكرامة والاحترام في موقف صعب؟",
        options: [
          { label: "الحديث بأدب وهدوء", feedback: "الكلام المهذب هو جزء أساسي من الاحترام. طريقة الحديث، نبرة الصوت، واختيار الكلمات يمكن أن تحفظ كرامة الشخص أو تجرحه." },
          { label: "احترام الكبير والاستماع له", feedback: "هذا الجواب يعكس قيمة مركزية في الثقافة الفلسطينية. احترام الكبير لا يعني العمر فقط، بل يعني تقدير الخبرة، المكانة، والتجربة التي يحملها الشخص." },
          { label: "إكرام الضيف وحسن استقباله", feedback: "إكرام الضيف من أهم علامات الاحترام في المجتمع الفلسطيني. استقبال الضيف بالقهوة، الكلام الطيب، والاهتمام به يعبر عن الكرم وحسن المعاملة." },
          { label: "بر الوالدين", feedback: "هذا الجواب يربط الاحترام بالقيم الدينية والعائلية. بر الوالدين وحسن معاملتهما من القيم الأساسية التي يتعلمها الإنسان داخل البيت." },
          { label: "الاستماع للآخر ومساعدته", feedback: "الاحترام يظهر عندما نعطي الآخر مساحة للكلام ونأخذ حاجته بجدية. الاستماع والمساعدة يجعلان العلاقة أكثر إنسانية ودفئًا." },
        ],
      },
      en: {
        title: "Room of Respect",
        shortDesc: "Honoring elders, parents, guests, and neighbors.",
        object: "Humility",
        explanation:
          "The Room of Respect presents one of the most important social values in Palestinian culture: respect for elders, parents, guests, neighbors, and teachers. Respect here is not only individual behavior but a rule that organizes relationships at home and in society. The way of greeting, the tone of voice, the choice of words, sitting before an elder, and welcoming a guest all express this value.\n\nIn daily customs, respect appears in words like 'tafaddal', 'ya'tik al-afia', 'Allah yardha alayk', 'ahlan wa sahlan', and in serving coffee, standing for a guest, lowering the voice before an elder, and listening before answering. Respect is also tied to dignity — not wounding others with words or shaming them in public.\n\nReligiously and socially, the room is tied to honoring parents, hosting the guest, respecting the neighbor, mediating between people, and guarding the tongue. The two facing hands symbolize peace, request, humility, and respect.",
        timelineTitle: "Respect as the rule of relationships",
        timeline: [
          { year: "—", title: "Honoring parents and elders", explanation: "A value rooted in upbringing: from lowering the voice before an elder to kissing the hand of a father or grandmother." },
          { year: "—", title: "Honoring the guest", explanation: "Coffee, gentle speech and care for a guest all express respect and generosity in the Palestinian home." },
          { year: "—", title: "Guarding the tongue", explanation: "Choosing words carefully and not shaming the other in public is part of keeping collective dignity." },
          { year: "—", title: "Mediating between people", explanation: "Families and elders intervene to reconcile, turning respect into a shared practice." },
        ],
        question: "How can dignity and respect be preserved in a difficult situation?",
        options: [
          { label: "Speak politely and calmly", feedback: "Polite speech is a core part of respect. The way you speak, the tone, and the words can either preserve a person's dignity or wound it." },
          { label: "Respect and listen to elders", feedback: "This answer reflects a central Palestinian value. Respect for elders is not about age alone — it values experience, status, and the wisdom they carry." },
          { label: "Honor and welcome the guest", feedback: "Honoring guests is one of the clearest signs of respect in Palestinian society. Welcoming with coffee, gentle words and attention expresses generosity." },
          { label: "Honor your parents", feedback: "This ties respect to family and religious values. Honoring parents and treating them well is among the first things a person learns at home." },
          { label: "Listen to others and help them", feedback: "Respect shows when we give the other space to speak and take their needs seriously. Listening and helping make the relationship warmer and more human." },
        ],
      },
      he: {
        title: "חדר הכבוד",
        shortDesc: "כבוד למבוגרים, להורים, לאורח ולשכן.",
        object: "ענווה",
        explanation:
          "חדר הכבוד מציג אחד הערכים החברתיים המרכזיים בתרבות הפלסטינית: כבוד למבוגר, להורים, לאורח, לשכן ולמורה. הכבוד אינו רק התנהגות פרטית, אלא כלל שמסדיר יחסים בבית ובחברה. אופן הברכה, נימת הדיבור, בחירת המילים, הישיבה מול מבוגר וקבלת אורח — כולם מבטאים ערך זה.\n\nבמנהגים יומיומיים, הכבוד מופיע במילים כמו 'תפדל', 'יעטיכ אל־עאפיה', 'אללה ירדא עלייכ', 'אהלן ו־סהלן', ובהגשת קפה, בקימה לאורח, בהנמכת הקול מול מבוגר ובהקשבה לפני תגובה. הכבוד קשור גם לשמירת הכרבד — לא לפגוע בדברים, לא לבייש אחר בפומבי.\n\nבממד הדתי והחברתי, הוא קשור לבר־הורים, להכנסת אורחים, ליחס לשכן, ליישוב סכסוכים ולשמירת הלשון. שתי הידיים המקבילות מסמלות שלום, בקשה, ענווה וכבוד.",
        timelineTitle: "הכבוד ככלל של היחסים",
        timeline: [
          { year: "—", title: "כבוד להורים ולמבוגרים", explanation: "ערך מושרש בחינוך: מהנמכת הקול מול מבוגר ועד נשיקת היד לאב או לסבתא." },
          { year: "—", title: "הכנסת אורחים", explanation: "קפה, דיבור עדין ותשומת לב לאורח מבטאים כבוד ונדיבות בבית הפלסטיני." },
          { year: "—", title: "שמירת הלשון", explanation: "בחירת מילים והימנעות מבושה פומבית הן חלק משמירת הכבוד הקולקטיבי." },
          { year: "—", title: "פישור בין אנשים", explanation: "משפחות ונכבדים מתערבים לפיוס, וכך הכבוד הופך לפרקטיקה קהילתית." },
        ],
        question: "כיצד אפשר לשמור על כבוד וכרבד במצב קשה?",
        options: [
          { label: "לדבר באדיבות ובשקט", feedback: "דיבור מנומס הוא חלק מהותי מהכבוד. אופן הדיבור, נימת הקול ובחירת המילים יכולים לשמור על כבודו של אדם או לפגוע בו." },
          { label: "כבוד והקשבה למבוגרים", feedback: "תשובה זו משקפת ערך פלסטיני מרכזי. כבוד למבוגר אינו רק עניין של גיל, אלא הערכה של ניסיון, מעמד וחוכמה." },
          { label: "כיבוד האורח וקבלתו", feedback: "כיבוד אורחים הוא מסימני הכבוד המובהקים בחברה הפלסטינית. קבלה בקפה, בדיבור עדין ובתשומת לב מבטאת נדיבות." },
          { label: "כבד את הוריך", feedback: "תשובה זו מקשרת בין כבוד לערכים דתיים ומשפחתיים. בר־הורים הוא מהדברים הראשונים שאדם לומד בבית." },
          { label: "הקשבה ועזרה לזולת", feedback: "הכבוד מתגלה כשנותנים לזולת מקום לדבר ולוקחים את צרכיו ברצינות. הקשבה ועזרה הופכות את היחסים לאנושיים יותר." },
        ],
      },
    },
    quran: [
      {
        intro: "طاعة الوالدين وحسن معاملتهما",
        verse:
          "﴿وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَى وَهْنٍ وَفِصَالُهُ فِي عَامَيْنِ أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ﴾",
        ref: "لقمان: 14",
      },
      {
        intro: "التواضع ونبذ التكبر",
        verse:
          "﴿وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ﴾",
        ref: "لقمان: 18",
      },
      {
        intro: "الأدب في المشي والحديث",
        verse:
          "﴿وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِنْ صَوْتِكَ إِنَّ أَنْكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ﴾",
        ref: "لقمان: 19",
      },
      {
        intro: "الأمر بالمعروف والصبر",
        verse:
          "﴿يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنْكَرِ وَاصْبِرْ عَلَى مَا أَصَابَكَ إِنَّ ذَلِكَ مِنْ عَزْمِ الْأُمُورِ﴾",
        ref: "لقمان: 17",
      },
    ],
  },

  // ============================ 5. EDUCATION ============================
  {
    id: "education",
    icon: "📖",
    image: educationImg,
    i18n: {
      ar: {
        title: "غرفة التعليم",
        shortDesc: "العلم بين الأمل والانقطاع.",
        object: "الكتاب",
        explanation:
          "غرفة التعليم تعرض التعليم كطريق للوعي ومستقبل أفضل. في الثقافة الفلسطينية، التعليم ليس فقط نجاحًا فرديًا، بل فخر عائلي وجماعي. العائلة كثيرًا ما ترى في تعليم الأبناء وسيلة لحماية المستقبل، تحسين المكانة الاجتماعية، وبناء قدرة على مواجهة الصعوبات.\n\nلكن هذه الغرفة لا تعرض التعليم كقصة نجاح فقط، بل تشرح أيضًا كيف تأثر التعليم بالحروب، الانتفاضات، الإغلاقات، والنزوح. بعض الطلاب اضطروا إلى الانقطاع عن التعليم لفترات طويلة، وبعضهم فقدوا مسارهم التعليمي بشكل نهائي بسبب ظروف الحرب، الفقر، أو فقدان المدرسة والبيت.\n\nفي الجانب الديني والاجتماعي، للعلم قيمة عالية. احترام المعلم وطلب العلم يُفهمان كجزء من الأخلاق والتربية. لذلك تعرض الغرفة التعليم كقيمة ثقافية مرتبطة بالكرامة، الأمل، والمسؤولية تجاه العائلة والمجتمع، وأيضًا كحق يمكن أن يتعرض للتهديد في أوقات الحرب.",
        timelineTitle: "التعليم بين الأمل والانقطاع",
        timeline: [
          { year: "1967", title: "التعليم تحت القيود", explanation: "تحولت المدارس والجامعات إلى مساحات للمعرفة والوعي والاستمرارية، رغم القيود السياسية والاجتماعية التي أثرت على الحياة اليومية." },
          { year: "1987", title: "الانتفاضة الأولى وانقطاع بعض الطلاب", explanation: "خلال الانتفاضة الأولى، تأثر التعليم بالإغلاقات، المواجهات، والظروف الأمنية. بعض الطلاب انقطعوا عن الدراسة لفترات طويلة، وبعضهم لم يتمكنوا من العودة إلى المسار التعليمي بشكل كامل، مما جعل التعليم تجربة مرتبطة بالأمل والخسارة في الوقت نفسه." },
          { year: "1993", title: "التعليم وبناء المؤسسات", explanation: "ظهرت توقعات جديدة حول المناهج، المؤسسات، وبناء مستقبل تعليمي أكثر تنظيمًا، لكن التحديات اليومية بقيت حاضرة." },
          { year: "2023", title: "حرب غزة وتأثيرها على التعليم", explanation: "أثرت حرب غزة 2023 بشكل كبير على التعليم؛ تعطلت دراسة كثير من الطلاب وفق تقارير الأونروا والأمم المتحدة، تضررت مدارس كثيرة، وتحولت بعض المدارس إلى أماكن إيواء، مما جعل التعليم مرتبطًا بالخوف، الفقدان، ومحاولة الاستمرار رغم الدمار." },
        ],
        question: "لماذا تستثمر العائلات الفلسطينية في تعليم أبنائها؟",
        options: [
          { label: "حفظ المعرفة والكتاب", feedback: "الكتاب يرمز للمعرفة، لكنه في هذه الغرفة يرمز أيضًا إلى حق قد يصبح مهددًا في زمن الحرب والانقطاع." },
          { label: "احترام المعلم", feedback: "المعلم في الثقافة الفلسطينية ليس ناقل معلومات فقط، بل شخصية تربوية تحاول الحفاظ على الأمل والاستمرارية حتى في الظروف الصعبة." },
          { label: "فخر العائلة وحمايتها", feedback: "العائلة غالبًا تكون الداعم الأول للتعليم. حتى عندما تتعطل المدارس، تحاول العائلة حماية حلم الأبناء في التعلم." },
          { label: "بناء المستقبل", feedback: "التعليم يرتبط بالمستقبل، لكن هذه الغرفة تذكّرنا أن المستقبل يحتاج إلى مدرسة آمنة، بيت مستقر، وحق دائم في التعلم." },
          { label: "المدرسة كمساحة آمنة", feedback: "المدرسة ليست مبنى فقط؛ هي مكان للأمان، الصداقة، النظام، وبناء الذات. عندما تُفقد المدرسة، يتأثر الطفل تعليميًا ونفسيًا واجتماعيًا." },
        ],
      },
      en: {
        title: "Room of Education",
        shortDesc: "Learning between hope and interruption.",
        object: "The book",
        explanation:
          "The Room of Education presents education as a path of awareness and a better future. In Palestinian culture, education is not only individual success — it is a family and collective pride. Families often see the schooling of their children as a way of protecting the future, improving social standing, and building the capacity to face hardship.\n\nThis room does not present education only as a success story: it also shows how education has been affected by wars, intifadas, closures, and displacement. Some students were forced to interrupt their schooling for long periods; some lost their educational path permanently due to war, poverty, or the loss of school and home.\n\nReligiously and socially, knowledge holds high value. Respect for the teacher and seeking knowledge are part of ethics and upbringing. The room therefore presents education as a cultural value tied to dignity, hope, and responsibility — and as a right that can be threatened in times of war.",
        timelineTitle: "Education between hope and interruption",
        timeline: [
          { year: "1967", title: "Education under restrictions", explanation: "Schools and universities became spaces of knowledge, awareness and continuity, despite political and social restrictions on daily life." },
          { year: "1987", title: "First Intifada and student interruption", explanation: "Education was affected by closures, confrontations and security conditions; some students were cut off from studying for long periods, and some could not fully return — making education an experience of hope and loss at once." },
          { year: "1993", title: "Education and building institutions", explanation: "New expectations emerged around curricula, institutions and a more organized educational future, while daily challenges remained." },
          { year: "2023", title: "Gaza war and its impact on education", explanation: "The 2023 Gaza war deeply affected education; according to UNRWA and UN reports, learning was disrupted for hundreds of thousands of children, many schools were damaged and some turned into shelters — making education an experience tied to fear, loss and an effort to continue." },
        ],
        question: "Why do Palestinian families invest in their children's education?",
        options: [
          { label: "Preserving knowledge and books", feedback: "The book symbolizes knowledge, but in this room it also stands for a right that can be threatened in times of war and interruption." },
          { label: "Respect for the teacher", feedback: "In Palestinian culture, the teacher is not only a transmitter of information but an educational figure trying to preserve hope and continuity even in hard times." },
          { label: "Family pride and protection", feedback: "Family is often the first supporter of education. Even when schools shut down, families try to protect their children's dream of learning." },
          { label: "Building the future", feedback: "Education is linked to the future, but this room reminds us that the future needs a safe school, a stable home, and a lasting right to learn." },
          { label: "School as a safe space", feedback: "School is not just a building; it is safety, friendship, structure, and self-building. When school is lost, the child is affected educationally, emotionally, and socially." },
        ],
      },
      he: {
        title: "חדר החינוך",
        shortDesc: "לימוד בין תקווה לבין הפסקה.",
        object: "ספר",
        explanation:
          "חדר החינוך מציג את הלימוד כנתיב לתודעה ולעתיד טוב יותר. בתרבות הפלסטינית, חינוך אינו רק הצלחה אישית אלא גאווה משפחתית וקולקטיבית. משפחות רבות רואות בלימודי הילדים דרך להגן על העתיד, לשפר את המעמד החברתי ולבנות יכולת להתמודד עם קושי.\n\nהחדר אינו מציג את החינוך רק כסיפור הצלחה: הוא גם מראה כיצד הוא הושפע ממלחמות, אינתיפאדות, סגרים ועקירה. תלמידים מסוימים נאלצו להפסיק לימודיהם לפרקי זמן ארוכים, ולחלקם אבד המסלול לחלוטין בשל המלחמה, העוני או אובדן בית הספר והבית.\n\nבממד הדתי והחברתי, לידע יש ערך גבוה. כבוד למורה ובקשת ידע הם חלק מהמוסר והחינוך. החדר מציג את החינוך כערך תרבותי הקשור לכבוד, תקווה ואחריות — וגם כזכות שעלולה להיות מאוימת בעיתות מלחמה.",
        timelineTitle: "החינוך בין תקווה להפסקה",
        timeline: [
          { year: "1967", title: "חינוך תחת מגבלות", explanation: "בתי ספר ואוניברסיטאות הפכו למרחבי ידע, מודעות והמשכיות חרף ההגבלות הפוליטיות והחברתיות על חיי היומיום." },
          { year: "1987", title: "האינתיפאדה הראשונה והפסקת לימודים", explanation: "החינוך הושפע מסגרים, מעימותים ותנאי ביטחון; חלק מהתלמידים נותקו ללימודים לתקופות ארוכות, ויש שלא חזרו במלואם — והפכו את החינוך לחוויה של תקווה ואובדן בעת ובעונה אחת." },
          { year: "1993", title: "חינוך ובניית מוסדות", explanation: "צמחו ציפיות חדשות לגבי תכניות לימוד, מוסדות ועתיד חינוכי מסודר יותר, אם כי האתגרים היומיומיים נותרו." },
          { year: "2023", title: "מלחמת עזה והשפעתה על החינוך", explanation: "מלחמת עזה 2023 השפיעה עמוקות על החינוך; על פי דיווחי אונר\"א והאו\"ם, הלימוד נפגע אצל מאות אלפי ילדים, בתי ספר רבים נפגעו וחלקם הפכו למקלטים — והפכו את החינוך לחוויה של פחד, אובדן וניסיון להמשיך." },
        ],
        question: "מדוע משפחות פלסטיניות משקיעות בחינוך הילדים?",
        options: [
          { label: "שמירת ידע וספרים", feedback: "הספר מסמל ידע, אך בחדר הזה הוא גם מסמל זכות שעלולה להיות מאוימת בזמן מלחמה והפסקה." },
          { label: "כבוד למורה", feedback: "בתרבות הפלסטינית, המורה אינו רק מעביר ידע אלא דמות חינוכית שמנסה לשמר תקווה והמשכיות גם בעיתות קשות." },
          { label: "גאוות המשפחה והגנתה", feedback: "המשפחה היא לעיתים התומכת הראשונה בחינוך. גם כשבתי הספר נסגרים, המשפחה מנסה להגן על חלום הילדים ללמוד." },
          { label: "בניית העתיד", feedback: "החינוך קשור לעתיד, אך החדר הזה מזכיר לנו שהעתיד זקוק לבית ספר בטוח, לבית יציב ולזכות מתמשכת ללמוד." },
          { label: "בית הספר כמרחב מוגן", feedback: "בית הספר אינו רק מבנה; הוא ביטחון, חברות, סדר ובניית עצמי. כשאובד בית הספר, נפגע הילד מבחינה לימודית, רגשית וחברתית." },
        ],
      },
    },
  },

  // ============================ 6. DIASPORA ============================
  {
    id: "diaspora",
    icon: "🧳",
    image: diasporaImg,
    i18n: {
      ar: {
        title: "غرفة الهجرة",
        shortDesc: "اللجوء، الغربة، والهوية العابرة للحدود.",
        object: "الحقيبة",
        explanation:
          "غرفة الهجرة تعرض تجربة الفلسطيني خارج المكان الأصلي: اللجوء، الغربة، المخيم، السفر، الحنين، والبحث عن الاستقرار. هذه الغرفة لا تتعامل مع الهجرة كحركة من مكان إلى آخر فقط، بل كتجربة ثقافية كاملة يحمل فيها الإنسان وطنه معه من خلال اللغة، الطعام، الصور، الأغاني، اللهجة، واسم القرية.\n\nفي الثقافة والعادات، يظهر ذلك من خلال الحقيبة، المفتاح، الرسائل، الصور القديمة، الأكلات الفلسطينية في الغربة، الأعراس في الشتات، وتعليم الأبناء اللغة واللهجة. حتى عندما يعيش الفلسطيني بعيدًا، تبقى العادات وسيلة للحفاظ على الانتماء.\n\nفي الجانب الديني والاجتماعي، تحافظ الجاليات الفلسطينية في الهجرة على المناسبات مثل رمضان، الأعياد، الأعراس، العزاء، زيارة الأقارب، واللقاءات الاجتماعية. الدين والعادات هنا يعملان كجسر يحفظ الجماعة رغم البعد الجغرافي.",
        timelineTitle: "من اللجوء إلى الذاكرة العابرة للحدود",
        timeline: [
          { year: "1948", title: "بداية اللجوء الفلسطيني", explanation: "خلقت النكبة واقعًا واسعًا من اللجوء والابتعاد عن القرى والمدن، وأصبحت تجربة الهجرة جزءًا من الذاكرة العائلية والجماعية." },
          { year: "1967", title: "موجة نزوح جديدة", explanation: "أضافت الحرب مرحلة أخرى من البعد والانفصال عن الأرض والعائلة، ووسّعت تجربة الفلسطينيين مع الغربة والحدود." },
          { year: "1982", title: "مجزرة صبرا وشاتيلا", explanation: "تُعد مجزرة صبرا وشاتيلا من الأحداث المؤلمة في تاريخ الشتات الفلسطيني، وارتبطت بذاكرة المخيم واللجوء والفقدان خارج الوطن." },
          { year: "1993", title: "أوسلو وسؤال العودة", explanation: "عاد سؤال العودة والاعتراف والمستقبل ليأخذ شكلًا جديدًا في حياة الفلسطينيين في الشتات." },
        ],
        question: "كيف يمكن الحفاظ على الهوية الفلسطينية بعيدًا عن المكان؟",
        options: [
          { label: "المفتاح والبيت الغائب", feedback: "المفتاح في تجربة الهجرة والشتات يرمز إلى البيت الغائب، وإلى ذاكرة المكان الذي بقي حاضرًا حتى بعد الابتعاد عنه." },
          { label: "الحقيبة وما تحمله", feedback: "الحقيبة ترمز إلى الرحيل والانتقال، لكنها أيضًا تحمل الأشياء الصغيرة التي تربط الإنسان بمكانه الأول: صورة، ثوب، كتاب، أو ذكرى." },
          { label: "اللغة واللهجة", feedback: "اللغة واللهجة تحفظان الانتماء. حتى في الغربة، طريقة الكلام تجعل العائلة قريبة من جذورها وتربط الأبناء بالحكاية الأصلية." },
          { label: "الطعام الفلسطيني", feedback: "الطعام يحوّل الوطن إلى تجربة يومية. الأكلات الفلسطينية في الغربة تحفظ الرائحة، الطعم، والعادات داخل البيت." },
          { label: "العائلة والجالية", feedback: "العائلة والجالية في الشتات تساعدان على حفظ الهوية. اللقاءات، الأعراس، العزاء، ورمضان تجعل الناس يشعرون أنهم ليسوا وحدهم." },
          { label: "سؤال العودة", feedback: "العودة هنا ليست فكرة سياسية فقط، بل شعور ثقافي وعاطفي. إنها علاقة مستمرة بين الإنسان والمكان حتى لو كان بعيدًا عنه." },
        ],
      },
      en: {
        title: "Room of Diaspora",
        shortDesc: "Refuge, exile, and identity across borders.",
        object: "The suitcase",
        explanation:
          "The Room of Diaspora presents the Palestinian experience outside the original place: refuge, exile, the camp, travel, longing, and the search for stability. It does not treat migration only as movement between places, but as a full cultural experience where one carries the homeland through language, food, photos, songs, dialect, and the village name.\n\nIn culture and customs, this appears through the suitcase, the key, letters, old photos, Palestinian dishes abroad, weddings in the diaspora, and teaching children the language and dialect. Even when a Palestinian lives far away, customs remain a way of preserving belonging.\n\nReligiously and socially, Palestinian diaspora communities maintain Ramadan, holidays, weddings, mourning, family visits and gatherings. Faith and customs work as a bridge that keeps the community together despite distance.",
        timelineTitle: "From refuge to memory across borders",
        timeline: [
          { year: "1948", title: "The beginning of Palestinian refuge", explanation: "The Nakba produced a wide reality of refuge and distance from villages and cities, and the experience of migration became part of family and collective memory." },
          { year: "1967", title: "A new wave of displacement", explanation: "The war added another stage of distance and separation from land and family, and broadened the Palestinian experience of exile and borders." },
          { year: "1982", title: "Sabra and Shatila massacre", explanation: "The Sabra and Shatila massacre is among the most painful events in Palestinian diaspora history, tied to the memory of the camp, refuge, and loss outside the homeland." },
          { year: "1993", title: "Oslo and the question of return", explanation: "The question of return, recognition and the future took on a new shape in the lives of Palestinians in the diaspora." },
        ],
        question: "How can a Palestinian identity be preserved away from the place?",
        options: [
          { label: "The key and the absent home", feedback: "In the diaspora, the key symbolizes the absent home and the memory of a place that stays present even after distance." },
          { label: "The suitcase and what it carries", feedback: "The suitcase symbolizes departure and transition, yet it also carries the small things that tie a person to their first place: a photo, a dress, a book, a memory." },
          { label: "Language and dialect", feedback: "Language and dialect preserve belonging. Even abroad, the way of speaking keeps the family close to its roots and links the children to the original story." },
          { label: "Palestinian food", feedback: "Food turns homeland into a daily experience. Palestinian dishes abroad preserve the smell, the taste, and the customs inside the home." },
          { label: "Family and community", feedback: "Family and diaspora community help preserve identity. Gatherings, weddings, mourning and Ramadan let people feel they are not alone." },
          { label: "The question of return", feedback: "Return here is not only a political idea but a cultural and emotional feeling — an ongoing relationship between a person and a place, even when far away." },
        ],
      },
      he: {
        title: "חדר ההגירה",
        shortDesc: "פליטות, גלות וזהות חוצת גבולות.",
        object: "מזוודה",
        explanation:
          "חדר ההגירה מציג את החוויה הפלסטינית מחוץ למקום המקורי: פליטות, גלות, מחנה, נסיעה, ערגה וחיפוש יציבות. החדר אינו מתייחס להגירה רק כתנועה ממקום למקום, אלא כחוויה תרבותית שלמה שבה אדם נושא את המולדת באמצעות שפה, אוכל, תמונות, שירים, דיאלקט ושם הכפר.\n\nבתרבות ובמנהגים זה מתבטא דרך המזוודה, המפתח, המכתבים, התמונות הישנות, המאכלים הפלסטיניים בגלות, החתונות בתפוצות והוראת השפה והדיאלקט לילדים. גם כשפלסטיני חי הרחק, המנהגים נותרים דרך לשמירת שייכות.\n\nבממד הדתי והחברתי, קהילות פלסטיניות בתפוצות שומרות על רמדאן, חגים, חתונות, אבל, ביקורי קרובים ומפגשים חברתיים. הדת והמנהגים פועלים כגשר ששומר על הקהילה למרות המרחק.",
        timelineTitle: "מן הפליטות אל זיכרון חוצה גבולות",
        timeline: [
          { year: "1948", title: "ראשית הפליטות הפלסטינית", explanation: "הנכבה יצרה מציאות רחבה של פליטות והתרחקות מכפרים וערים, וחוויית ההגירה הפכה לחלק מהזיכרון המשפחתי והקולקטיבי." },
          { year: "1967", title: "גל עקירה חדש", explanation: "המלחמה הוסיפה שלב נוסף של ניתוק מהאדמה ומהמשפחה והרחיבה את חוויית הגלות והגבולות." },
          { year: "1982", title: "טבח סברה ושתילא", explanation: "טבח סברה ושתילא הוא מהאירועים הכואבים בתולדות התפוצות הפלסטיניות, וקשור לזיכרון המחנה, הפליטות והאובדן מחוץ למולדת." },
          { year: "1993", title: "אוסלו ושאלת השיבה", explanation: "שאלת השיבה, ההכרה והעתיד קיבלה צורה חדשה בחיי הפלסטינים בתפוצות." },
        ],
        question: "כיצד אפשר לשמור על זהות פלסטינית הרחק מהמקום?",
        options: [
          { label: "המפתח והבית הנעדר", feedback: "בתפוצות, המפתח מסמל את הבית הנעדר ואת זיכרון המקום שנותר נוכח גם אחרי המרחק." },
          { label: "המזוודה ומה שבתוכה", feedback: "המזוודה מסמלת עזיבה ומעבר, אך נושאת גם את הדברים הקטנים שמחברים אדם למקומו הראשון: תמונה, שמלה, ספר, זיכרון." },
          { label: "שפה ודיאלקט", feedback: "השפה והדיאלקט שומרים על שייכות. גם בגלות, אופן הדיבור משאיר את המשפחה קרובה לשורשיה ומחבר את הילדים לסיפור המקורי." },
          { label: "אוכל פלסטיני", feedback: "האוכל הופך את המולדת לחוויה יומית. מאכלים פלסטיניים בגלות שומרים על הריח, הטעם והמנהגים בתוך הבית." },
          { label: "משפחה וקהילה", feedback: "משפחה וקהילה בתפוצות מסייעות לשמר זהות. מפגשים, חתונות, אבל ורמדאן גורמים לאנשים להרגיש שהם אינם לבד." },
          { label: "שאלת השיבה", feedback: "השיבה כאן אינה רק רעיון פוליטי אלא תחושה תרבותית ורגשית — קשר מתמשך בין אדם למקום, גם כשהוא רחוק." },
        ],
      },
    },
  },
];

export const getRoom = (id: string) => rooms.find((r) => r.id === id);
