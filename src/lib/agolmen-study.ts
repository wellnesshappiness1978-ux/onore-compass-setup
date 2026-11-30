import type { Language } from "./translations";

type Text = Record<Language, string>;
export type StudyItem = { id: string; name: string; /** Paste the official guide URL here to activate the link. */ url: string };
export type StudyShelf = { id: string; title: Text; column: Text; items: StudyItem[] };

/** Web-only library. Fill `url` to turn a "coming soon" button into a real link. */
export const studyShelves: StudyShelf[] = [
  {
    id: "wellness",
    title: { ja: "身体と細胞の調律（ウェルネス・セルフケア）", en: "Tuning body and cells (wellness & self-care)", "zh-CN": "身体与细胞的调律（健康·自我护理）", "zh-TW": "身體與細胞的調律（健康・自我照護）", ko: "몸과 세포의 조율 (웰니스·셀프케어)", es: "Afinar cuerpo y células (bienestar y autocuidado)", fr: "Accorder le corps et les cellules (bien-être et soin de soi)" },
    column: { ja: "日々のバイオリズムを整え、細胞レベルから本来の活力を取り戻すための自然派セルフケアと調律習慣。", en: "Natural self-care and tuning habits to settle your daily rhythm and regain your natural vitality.", "zh-CN": "调整日常节律、找回本来活力的自然派自我护理与调律习惯。", "zh-TW": "調整日常節律、找回本來活力的自然派自我照護與調律習慣。", ko: "일상의 바이오리듬을 가다듬고 본래의 활력을 되찾기 위한 자연주의 셀프케어와 조율 습관.", es: "Autocuidado natural y hábitos para ordenar tu ritmo diario y recuperar tu vitalidad.", fr: "Soins naturels et habitudes pour harmoniser votre rythme quotidien et retrouver votre vitalité." },
    items: [{ id: "conohana", name: "conohana", url: "" }, { id: "melaleuca", name: "メラルーカ", url: "" }, { id: "wellness-world", name: "Wellness World", url: "" }],
  },
  {
    id: "security",
    title: { ja: "未来への安心（暮らしの守り）", en: "Peace of mind for the future (protecting daily life)", "zh-CN": "面向未来的安心（生活的守护）", "zh-TW": "面向未來的安心（生活的守護）", ko: "미래를 향한 안심 (생활의 보호)", es: "Tranquilidad para el futuro (proteger tu día a día)", fr: "Sérénité pour l'avenir (protéger le quotidien)" },
    column: { ja: "目に見えない不安を手放し、今この瞬間に集中して生きるための、静かな備えと安心の基盤づくり。", en: "Quiet preparation that lets you release unseen worries and live fully in the present.", "zh-CN": "放下看不见的不安，专注当下生活的静谧准备与安心基础。", "zh-TW": "放下看不見的不安，專注當下生活的靜謐準備與安心基礎。", ko: "보이지 않는 불안을 내려놓고 지금 이 순간에 집중하기 위한 조용한 대비와 안심의 기반.", es: "Una preparación serena para soltar preocupaciones invisibles y vivir el presente.", fr: "Une préparation sereine pour lâcher les inquiétudes invisibles et vivre l'instant présent." },
    items: [{ id: "sakura-kyosai", name: "さくら共済（がん保険）", url: "" }],
  },
  {
    id: "journey",
    title: { ja: "魂を解放する旅の羅針盤（移動と開運）", en: "A compass for soul-freeing journeys (travel & fortune)", "zh-CN": "解放心灵的旅行罗盘（出行与开运）", "zh-TW": "解放心靈的旅行羅盤（出行與開運）", ko: "영혼을 해방하는 여행의 나침반 (이동과 개운)", es: "Brújula de viajes que liberan el alma (viaje y fortuna)", fr: "Boussole des voyages qui libèrent l'âme (voyage et chance)" },
    column: { ja: "吉方位への移動や新たな世界への旅を通じて、自身の視野と魂を解き放つライフスタイル・トリップ。", en: "Lifestyle trips that open your view and spirit through travel toward favorable directions and new worlds.", "zh-CN": "通过前往吉方位与新世界的旅行，打开视野与心灵的生活方式之旅。", "zh-TW": "透過前往吉方位與新世界的旅行，打開視野與心靈的生活方式之旅。", ko: "길한 방위로의 이동과 새로운 세계로의 여행으로 시야와 영혼을 열어 주는 라이프스타일 트립.", es: "Viajes de estilo de vida que abren tu mirada y tu espíritu hacia direcciones favorables y nuevos mundos.", fr: "Des voyages art de vivre qui ouvrent votre regard et votre esprit vers de nouveaux horizons." },
    items: [{ id: "mwr", name: "MWR", url: "" }, { id: "incruise", name: "インクルーズ", url: "" }],
  },
];

export const studyCopy: Record<Language, { title: string; subtitle: string; open: string; intro: string; details: string; pending: string; social: string }> = {
  ja: { title: "アゴルメンの書斎", subtitle: "心と身体を整える厳選ライブラリ", open: "書斎をひらく", intro: "心が静まったときに、気になる棚だけをゆっくりご覧ください。", details: "詳細を見る（公式案内）", pending: "ご案内ページは現在準備中です", social: "公式SNS" },
  en: { title: "Agolmen's Study", subtitle: "A curated library for mind and body", open: "Open the study", intro: "When your mind feels calm, browse only the shelves that call to you.", details: "View details (official guide)", pending: "This guide page is being prepared", social: "Official social media" },
  "zh-CN": { title: "阿戈尔门的书斋", subtitle: "调养身心的精选书库", open: "打开书斋", intro: "在心静下来时，慢慢浏览您感兴趣的书架。", details: "查看详情（官方介绍）", pending: "介绍页面正在准备中", social: "官方社交媒体" },
  "zh-TW": { title: "阿戈爾門的書齋", subtitle: "調養身心的精選書庫", open: "打開書齋", intro: "在心靜下來時，慢慢瀏覽您感興趣的書架。", details: "查看詳情（官方介紹）", pending: "介紹頁面正在準備中", social: "官方社群媒體" },
  ko: { title: "아골멘의 서재", subtitle: "몸과 마음을 가다듬는 엄선 라이브러리", open: "서재 열기", intro: "마음이 고요해졌을 때 관심 있는 책장만 천천히 둘러보세요.", details: "자세히 보기 (공식 안내)", pending: "안내 페이지는 현재 준비 중입니다", social: "공식 SNS" },
  es: { title: "El estudio de Agolmen", subtitle: "Biblioteca selecta para mente y cuerpo", open: "Abrir el estudio", intro: "Cuando tu mente esté en calma, recorre solo los estantes que te atraigan.", details: "Ver detalles (guía oficial)", pending: "La página de información está en preparación", social: "Redes sociales oficiales" },
  fr: { title: "Le cabinet d'Agolmen", subtitle: "Bibliothèque choisie pour le corps et l'esprit", open: "Ouvrir le cabinet", intro: "Lorsque votre esprit est apaisé, parcourez seulement les étagères qui vous attirent.", details: "Voir les détails (guide officiel)", pending: "La page d'information est en préparation", social: "Réseaux sociaux officiels" },
};
