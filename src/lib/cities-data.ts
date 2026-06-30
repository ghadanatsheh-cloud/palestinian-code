import type { Lang } from "./i18n";

export type CityCategory = "products" | "sites" | "stories" | "culture";

export type City = {
  id: string;
  /** percentage coords on the SVG map (0-100) */
  x: number;
  y: number;
  arName: string;
  i18n: Record<Lang, { name: string; desc: string }>;
  categories: CityCategory[];
  relatedRooms: string[];
  localProduct?: Record<Lang, string>;
  landmark?: Record<Lang, string>;
  story?: Record<Lang, string>;
};

export const cities: City[] = [
  {
    id: "safed",
    x: 65, y: 13,
    arName: "صفد",
    i18n: {
      he: { name: "צפת", desc: "עיר הררית בצפון, קשורה לזיכרון המקום, לנוף ולשכבות היסטוריות." },
      ar: { name: "صفد", desc: "مدينة جبلية في الشمال، مرتبطة بذاكرة المكان، بالمنظر، وبالطبقات التاريخية." },
      en: { name: "Safed", desc: "A northern hill city tied to memory of place, landscape, and historic layers." },
    },
    categories: ["sites", "stories"],
    relatedRooms: ["memory", "land"],
    localProduct: { he: "זיתים ותוצרת הרים", ar: "زيتون ومحاصيل جبلية", en: "Olives and mountain produce" },
    landmark: { he: "נוף הררי וחלקי עיר עתיקה", ar: "مشهد جبلي وأجزاء من المدينة القديمة", en: "Mountain views and parts of the old city" },
    story: { he: "העיר נשמרת בזיכרון דרך נוף, בתים ישנים וסיפורי משפחות.", ar: "تُحفظ المدينة في الذاكرة عبر المشهد والبيوت القديمة وحكايات العائلات.", en: "The city is kept in memory through landscape, old houses, and family stories." },
  },
  {
    id: "tiberias",
    x: 67, y: 16,
    arName: "طبريا",
    i18n: {
      he: { name: "טבריה", desc: "עיר על שפת הכנרת, מחברת בין מים, מסע וסיפורי מקום." },
      ar: { name: "طبريا", desc: "مدينة على شاطئ بحيرة طبريا، تجمع بين الماء، الترحال، وحكايات المكان." },
      en: { name: "Tiberias", desc: "A lakeside city joining water, travel, and stories of place." },
    },
    categories: ["sites", "stories"],
    relatedRooms: ["memory"],
    localProduct: { he: "דגים ומים", ar: "أسماك وماء", en: "Fish and water" },
    landmark: { he: "הכנרת", ar: "بحيرة طبريا", en: "The Sea of Galilee" },
    story: { he: "המים מעניקים לעיר משמעות של דרך, תנועה וחיים.", ar: "يمنح الماء المدينةَ معنى الطريق والحركة والحياة.", en: "The water gives the city a meaning of road, movement, and life." },
  },
  {
    id: "akka",
    x: 53, y: 13,
    arName: "عكا",
    i18n: {
      he: { name: "עכו", desc: "עיר חוף עתיקה, קשורה למסחר, ים, שווקים וזיכרון עירוני." },
      ar: { name: "عكا", desc: "مدينة ساحلية قديمة، مرتبطة بالتجارة، البحر، الأسواق، والذاكرة العمرانية." },
      en: { name: "Akka (Acre)", desc: "An ancient coastal city of trade, sea, markets, and urban memory." },
    },
    categories: ["sites", "culture"],
    relatedRooms: ["memory", "family"],
    localProduct: { he: "דגים ומלאכות שוק", ar: "أسماك وحِرف السوق", en: "Fish and market crafts" },
    landmark: { he: "העיר העתיקה והים", ar: "المدينة القديمة والبحر", en: "The old city and the sea" },
    story: { he: "עכו מחברת בין חוף, שוק, עיר וזיכרון.", ar: "تجمع عكّا بين الشاطئ والسوق والمدينة والذاكرة.", en: "Acre joins shore, market, city, and memory." },
  },
  {
    id: "haifa",
    x: 50, y: 16,
    arName: "حيفا",
    i18n: {
      he: { name: "חיפה", desc: "עיר חוף והר, מקום של מפגש בין נמל, שכונות, עבודה וזיכרונות." },
      ar: { name: "حيفا", desc: "مدينة الساحل والجبل، مكان لقاء بين الميناء، الأحياء، العمل، والذكريات." },
      en: { name: "Haifa", desc: "A port-and-mountain city of neighborhoods, work, and memory." },
    },
    categories: ["sites", "culture", "stories"],
    relatedRooms: ["memory", "diaspora"],
    localProduct: { he: "מסחר ימי", ar: "تجارة بحرية", en: "Maritime trade" },
    landmark: { he: "הר הכרמל והנמל", ar: "جبل الكرمل والميناء", en: "Mount Carmel and the port" },
    story: { he: "חיפה מייצגת מפגש בין ים, עבודה וחיים עירוניים.", ar: "تمثّل حيفا لقاء البحر والعمل والحياة الحضرية.", en: "Haifa is a meeting of sea, work, and city life." },
  },
  {
    id: "jenin",
    x: 59.8, y: 23.5,
    arName: "جنين",
    i18n: {
      he: { name: "ג'נין", desc: "עיר בצפון השומרון, קשורה לאדמה, לחקלאות, לזיכרון ולחיים קהילתיים." },
      ar: { name: "جنين", desc: "مدينة في شمال الضفة، مرتبطة بالأرض، الزراعة، الذاكرة، والحياة الأهلية." },
      en: { name: "Jenin", desc: "A northern West Bank city tied to land, farming, memory, and community life." },
    },
    categories: ["products", "stories"],
    relatedRooms: ["land", "family"],
    localProduct: { he: "זיתים ותוצרת חקלאית", ar: "زيتون ومحاصيل زراعية", en: "Olives and farm produce" },
    landmark: { he: "שדות וסביבה כפרית", ar: "حقول ومحيط ريفي", en: "Fields and rural surroundings" },
    story: { he: "ג'נין קשורה לעבודת האדמה ולחיי קהילה.", ar: "ترتبط جنين بفلاحة الأرض وحياة الجماعة.", en: "Jenin is tied to working the land and to community life." },
  },
  {
    id: "nablus",
    x: 58, y: 30.9,
    arName: "نابلس",
    i18n: {
      he: { name: "שכם", desc: "עיר מרכזית בהרים, מוכרת בשווקים, מלאכות, מזון וסיפורים עירוניים." },
      ar: { name: "نابلس", desc: "مدينة جبلية مركزية، تشتهر بأسواقها، الحرف، الطعام، والحكايات العمرانية." },
      en: { name: "Nablus", desc: "A central mountain city known for markets, crafts, food, and urban tales." },
    },
    categories: ["products", "culture"],
    relatedRooms: ["family", "education"],
    localProduct: { he: "סבון וקנאפה", ar: "صابون وكنافة", en: "Soap and knafeh" },
    landmark: { he: "העיר העתיקה והשוק", ar: "المدينة القديمة والسوق", en: "Old city and market" },
    story: { he: "שכם מחברת בין מסחר, מלאכה וטעם מקומי.", ar: "تجمع نابلس بين التجارة والحرفة والطعم المحلي.", en: "Nablus binds trade, craft, and local taste." },
  },
  {
    id: "ramallah",
    x: 57.3, y: 36.9,
    arName: "رام الله",
    i18n: {
      he: { name: "רמאללה", desc: "עיר של חיי תרבות, חינוך, חברה ומרחב עירוני מתפתח." },
      ar: { name: "رام الله", desc: "مدينة للحياة الثقافية، التعليم، المجتمع، وفضاء عمراني متطور." },
      en: { name: "Ramallah", desc: "A city of cultural life, education, society, and an evolving urban scene." },
    },
    categories: ["culture", "sites"],
    relatedRooms: ["education", "family"],
    localProduct: { he: "תרבות עירונית וספרים", ar: "ثقافة حضرية وكتب", en: "Urban culture and books" },
    landmark: { he: "מרכזים תרבותיים", ar: "مراكز ثقافية", en: "Cultural centers" },
    story: { he: "רמאללה מייצגת חיים עירוניים, חינוך ופעילות תרבותית.", ar: "تمثّل رام الله الحياة المدينية والتعليم والنشاط الثقافي.", en: "Ramallah stands for city life, education, and cultural activity." },
  },
  {
    id: "jerusalem",
    x: 56.6, y: 40.0,
    arName: "القدس",
    i18n: {
      he: { name: "ירושלים", desc: "עיר של שכבות זיכרון, קדושה, משפחות, רחובות וסיפורים רבים." },
      ar: { name: "القدس", desc: "مدينة طبقات من الذاكرة، قداسة، عائلات، شوارع، وحكايات كثيرة." },
      en: { name: "Jerusalem", desc: "A city of memory layers, sanctity, families, streets, and many stories." },
    },
    categories: ["sites", "stories", "culture"],
    relatedRooms: ["memory", "respect"],
    localProduct: { he: "מלאכות ושווקים", ar: "حِرف وأسواق", en: "Crafts and markets" },
    landmark: { he: "העיר העתיקה ומקומות קדושים", ar: "المدينة القديمة والأماكن المقدّسة", en: "Old city and holy places" },
    story: { he: "ירושלים נושאת שכבות של דת, זיכרון וזהות.", ar: "تحمل القدس طبقات من الدين والذاكرة والهوية.", en: "Jerusalem carries layers of faith, memory, and identity." },
  },
  {
    id: "bethlehem",
    x: 55.9, y: 42.7,
    arName: "بيت لحم",
    i18n: {
      he: { name: "בית לחם", desc: "עיר הקשורה למורשת, משפחה, מלאכות יד וזיכרון מקומי." },
      ar: { name: "بيت لحم", desc: "مدينة مرتبطة بالموروث، العائلة، الحرف اليدوية، والذاكرة المحلية." },
      en: { name: "Bethlehem", desc: "A city of heritage, family, handcrafts, and local memory." },
    },
    categories: ["culture", "products"],
    relatedRooms: ["family", "memory"],
    localProduct: { he: "עבודות עץ זית ורקמה", ar: "أعمال خشب الزيتون والتطريز", en: "Olive-wood work and embroidery" },
    landmark: { he: "כנסיית המולד", ar: "كنيسة المهد", en: "Church of the Nativity" },
    story: { he: "בית לחם מחברת בין מורשת דתית, משפחה ומלאכה.", ar: "تجمع بيت لحم بين الإرث الديني والعائلة والحرفة.", en: "Bethlehem joins religious heritage, family, and craft." },
  },
  {
    id: "hebron",
    x: 50.2, y: 47.2,
    arName: "الخليل",
    i18n: {
      he: { name: "חברון", desc: "עיר עתיקה הקשורה למסחר, משפחה, כבוד, מסורת ומלאכות." },
      ar: { name: "الخليل", desc: "مدينة قديمة مرتبطة بالتجارة، العائلة، الاحترام، التقاليد، والحرف." },
      en: { name: "Hebron", desc: "An ancient city tied to trade, family, respect, tradition, and crafts." },
    },
    categories: ["products", "culture"],
    relatedRooms: ["respect", "family"],
    localProduct: { he: "ענבים, זכוכית ומלאכות", ar: "عنب وزجاج وحِرف", en: "Grapes, glass, and crafts" },
    landmark: { he: "העיר העתיקה והחרם הإبراهیمي", ar: "المدينة القديمة والحرم الإبراهيمي", en: "The old city and the Ibrahimi Mosque" },
    story: { he: "חברון מחברת בין מסורת, משפחה, מלאכה וכבוד.", ar: "تجمع الخليل بين التقليد والعائلة والحرفة والاحترام.", en: "Hebron joins tradition, family, craft, and respect." },
  },
  {
    id: "jaffa",
    x: 44.3, y: 33.5,
    arName: "يافا",
    i18n: {
      he: { name: "יפו", desc: "עיר חוף היסטורית, קשורה לים, פרדסים, נמל וזיכרון עירוני." },
      ar: { name: "يافا", desc: "مدينة ساحلية تاريخية، مرتبطة بالبحر، البيارات، الميناء، والذاكرة العمرانية." },
      en: { name: "Jaffa", desc: "A historic coastal city of sea, orchards, port, and urban memory." },
    },
    categories: ["sites", "stories"],
    relatedRooms: ["memory", "diaspora"],
    localProduct: { he: "תפוזים", ar: "برتقال", en: "Oranges" },
    landmark: { he: "נמל יפו", ar: "ميناء يافا", en: "Jaffa port" },
    story: { he: "יפו נשמרת בזיכרון דרך הים, הפרדסים והנמל.", ar: "تُحفظ يافا في الذاكرة عبر البحر والبساتين والميناء.", en: "Jaffa is kept in memory through sea, orchards, and the port." },
  },
  {
    id: "gaza",
    x: 35.8, y: 47.4,
    arName: "غزة",
    i18n: {
      he: { name: "עזה", desc: "עיר חוף מרכזית, קשורה לים, מסחר, משפחה וזיכרון מתמשך." },
      ar: { name: "غزة", desc: "مدينة ساحلية مركزية، مرتبطة بالبحر، التجارة، العائلة، والذاكرة المستمرة." },
      en: { name: "Gaza", desc: "A central coastal city of sea, trade, family, and ongoing memory." },
    },
    categories: ["sites", "stories", "culture"],
    relatedRooms: ["memory", "family", "education"],
    localProduct: { he: "דגים ומלאכות חוף", ar: "أسماك وحِرف الساحل", en: "Fish and coastal crafts" },
    landmark: { he: "הים והעיר העתיקה", ar: "البحر والمدينة القديمة", en: "The sea and the old city" },
    story: { he: "עזה מחברת בין ים, משפחה, זיכרון והתמודדות.", ar: "تجمع غزّة بين البحر والعائلة والذاكرة والصمود.", en: "Gaza joins sea, family, memory, and endurance." },
  },
  {
    id: "khanyounis",
    x: 32.4, y: 50.4,
    arName: "خان يونس",
    i18n: {
      he: { name: "חאן יונס", desc: "עיר בדרום רצועת עזה, קשורה למסע, שוק, קהילה וזיכרונות מקומיים." },
      ar: { name: "خان يونس", desc: "مدينة في جنوب قطاع غزة، مرتبطة بالترحال، السوق، المجتمع، والذاكرة المحلية." },
      en: { name: "Khan Younis", desc: "A southern Gaza city of travel, market, community, and local memory." },
    },
    categories: ["stories", "products"],
    relatedRooms: ["diaspora", "family"],
    localProduct: { he: "שוק מקומי", ar: "سوق محلي", en: "Local market" },
    landmark: { he: "אזורי שוק וקהילה", ar: "أحياء السوق والمجتمع", en: "Market and community areas" },
    story: { he: "חאן יונס מסמלת קהילה, דרך וזיכרונות מקומיים.", ar: "ترمز خانيونس إلى المجتمع والطريق والذكريات المحلية.", en: "Khan Younis stands for community, the road, and local memory." },
  },
  {
    id: "rafah",
    x: 30.3, y: 52.6,
    arName: "رفح",
    i18n: {
      he: { name: "רפיח", desc: "עיר גבול בדרום, קשורה למעבר, מסע, משפחה וחוויות של תנועה." },
      ar: { name: "رفح", desc: "مدينة حدودية في الجنوب، مرتبطة بالعبور، الترحال، العائلة، وتجارب الحركة." },
      en: { name: "Rafah", desc: "A southern border city of crossings, travel, family, and movement." },
    },
    categories: ["stories", "sites"],
    relatedRooms: ["diaspora"],
    localProduct: { he: "מסחר גבול", ar: "تجارة الحدود", en: "Border trade" },
    landmark: { he: "מעבר וגבול", ar: "معبر وحدود", en: "Crossing and border" },
    story: { he: "רפיח קשורה לחוויות מעבר, תנועה והמתנה.", ar: "ترتبط رفح بتجارب العبور والحركة والانتظار.", en: "Rafah is tied to experiences of crossing, movement, and waiting." },
  },
  {
    id: "beersheba",
    x: 48.2, y: 54.7,
    arName: "بئر السبع",
    i18n: {
      he: { name: "באר שבע", desc: "עיר בנגב, קשורה למדבר, דרכים, שוק, מים וזיכרון המקום." },
      ar: { name: "بئر السبع", desc: "مدينة في النقب، مرتبطة بالصحراء، الطرق، السوق، الماء، وذاكرة المكان." },
      en: { name: "Beersheba", desc: "A Negev city of desert, routes, market, water, and memory of place." },
    },
    categories: ["sites", "culture"],
    relatedRooms: ["land", "memory"],
    localProduct: { he: "שוק ומסורת מדברית", ar: "سوق وتقاليد صحراوية", en: "Market and desert traditions" },
    landmark: { he: "בארות ונוף הנגב", ar: "آبار ومشهد النقب", en: "Wells and the Naqab landscape" },
    story: { he: "באר שבע מחברת בין מדבר, מים, דרך וזיכרון.", ar: "تجمع بئر السبع بين الصحراء والماء والطريق والذاكرة.", en: "Beersheba joins desert, water, road, and memory." },
  },
];

export const getCity = (id: string) => cities.find((c) => c.id === id);
