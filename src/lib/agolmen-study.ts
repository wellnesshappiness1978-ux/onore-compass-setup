import type { Language } from "./translations";

type Text = Record<Language, string>;
const L = (ja: string, en: string, zhCN: string, zhTW: string, ko: string, es: string, fr: string): Text => ({ ja, en, "zh-CN": zhCN, "zh-TW": zhTW, ko, es, fr });

export type StudyItem = {
  id: string;
  name: Text;
  title: Text;
  reason: Text;
  philosophy: Text;
  officialUrl: string;
  purchaseUrl?: string;
  videoUrl?: string;
};
export type StudyShelf = { id: string; title: Text; column: Text; items: StudyItem[] };

export const studyShelves: StudyShelf[] = [
  {
    id: "wellness",
    title: L("身体と細胞の調律（ウェルネス・セルフケア）", "Tuning body and cells (wellness & self-care)", "身体与细胞的调律（健康·自我护理）", "身體與細胞的調律（健康・自我照護）", "몸과 세포의 조율 (웰니스·셀프케어)", "Afinar cuerpo y células (bienestar y autocuidado)", "Accorder le corps et les cellules (bien-être et soin de soi)"),
    column: L("日々のバイオリズムを整え、細胞レベルから本来の活力を取り戻すための自然派セルフケアと調律習慣。", "Natural self-care and tuning habits to settle your daily rhythm and regain your natural vitality.", "调整日常节律、找回本来活力的自然派自我护理与调律习惯。", "調整日常節律、找回本來活力的自然派自我照護與調律習慣。", "일상의 바이오리듬을 가다듬고 본래의 활력을 되찾기 위한 자연주의 셀프케어와 조율 습관.", "Autocuidado natural y hábitos para ordenar tu ritmo diario y recuperar tu vitalidad.", "Soins naturels et habitudes pour harmoniser votre rythme quotidien et retrouver votre vitalité."),
    items: [
      {
        id: "conohana",
        name: L("株式会社conohana", "conohana Co., Ltd.", "株式会社conohana", "株式會社conohana", "주식회사 conohana", "conohana Co., Ltd.", "conohana Co., Ltd."),
        title: L("水と素肌から、生命の源を整える知恵", "Wisdom for restoring life's source through water and skin", "从水与肌肤开始，调理生命本源的智慧", "從水與肌膚開始，調理生命本源的智慧", "물과 피부에서 생명의 근원을 가다듬는 지혜", "Sabiduría para armonizar el origen de la vida mediante el agua y la piel", "La sagesse d'harmoniser la source de la vie par l'eau et la peau"),
        officialUrl: "https://conohana.net/",
        purchaseUrl: "https://cloudnetservice.com/CJ7RX/conohana/WEB/RegistNewCust/Index/?openExternalBrowser=1&parakey=jb3lKoaMivOuF4O2KAWX",
        videoUrl: "https://youtube.com/@conohana.attender2027",
        philosophy: L(
          "世界屈指のクリーンな海域・パラオ産のサンゴカルシウム（生命の源「古代エリートソマチット」含有）を配合した整水材「WATATSUMI」や、特許製法（非加熱・防腐剤不使用・高浸透性）の美容液「Hana plus」を展開。厳格な検査をクリアした原料のみを使用し、日本医科大学などの研究分野とも連携しながら、生命の源から健やかさを支える製品づくりを行っています。",
          "Its WATATSUMI water-conditioning material contains coral calcium from the exceptionally clean waters of Palau, including the life-source component called ancient elite somatids. Hana plus beauty serum uses a patented, unheated, preservative-free, highly penetrative process. Only ingredients that pass strict inspections are used, with research connections including Nippon Medical School, to support wellbeing from life's source.",
          "其整水材“WATATSUMI”配合来自世界屈指可数的洁净海域帕劳的珊瑚钙，含有被称为生命之源的“古代精英索马蒂特”。美容液“Hana plus”采用非加热、不使用防腐剂、高渗透性的专利制法。只使用通过严格检测的原料，并与日本医科大学等研究领域合作，从生命本源支持健康。",
          "其整水材「WATATSUMI」配合來自世界屈指可數的潔淨海域帛琉的珊瑚鈣，含有被稱為生命之源的「古代精英索馬蒂特」。美容液「Hana plus」採用非加熱、不使用防腐劑、高滲透性的專利製法。只使用通過嚴格檢測的原料，並與日本醫科大學等研究領域合作，從生命本源支持健康。",
          "세계적으로 깨끗한 해역인 팔라우산 산호 칼슘과 생명의 근원으로 소개되는 ‘고대 엘리트 소마티드’를 함유한 정수재 ‘WATATSUMI’, 비가열·무防腐제·고침투 특허 제법의 미용액 ‘Hana plus’를 제공합니다. 엄격한 검사를 통과한 원료만 사용하고 일본의과대학 등 연구 분야와도 연계하며 생명의 근원에서 건강을 지원하는 제품을 만듭니다.",
          "WATATSUMI, su acondicionador de agua, incorpora calcio de coral de las aguas excepcionalmente limpias de Palaos y el componente denominado somátidos de élite antiguos, presentado como origen de la vida. El sérum Hana plus emplea un proceso patentado sin calor ni conservantes y de alta penetración. Solo utiliza ingredientes que superan controles estrictos y mantiene vínculos de investigación, incluida la Nippon Medical School.",
          "Son matériau de conditionnement de l'eau WATATSUMI contient du calcium de corail des eaux particulièrement pures des Palaos, avec le composant appelé somatides d'élite anciens, présenté comme source de vie. Le sérum Hana plus repose sur un procédé breveté, sans chauffage ni conservateur, à haute pénétration. Seuls des ingrédients ayant passé des contrôles stricts sont utilisés, avec des liens de recherche notamment avec la Nippon Medical School."
        ),
        reason: L(
          "毎日飲む水や肌に触れるものを変えてから、季節の変わり目も心地よく過ごせるようになり、日々の巡りやコンディションの良さを実感しています。身体が本来の健やかな姿へ整っていく感覚があり、手放せない存在です。",
          "Since changing the water I drink and what touches my skin, seasonal transitions feel more comfortable and I notice a better daily rhythm and condition. It feels as though my body returns to its natural wellbeing, making these products indispensable.",
          "自从更换每天饮用的水和接触肌肤的产品后，季节交替时也过得更加舒适，切实感受到日常循环与状态变好。身体仿佛逐渐回到原本的健康状态，已经成为不可或缺的存在。",
          "自從更換每天飲用的水和接觸肌膚的產品後，季節交替時也過得更加舒適，確實感受到日常循環與狀態變好。身體彷彿逐漸回到原本的健康狀態，已經成為不可或缺的存在。",
          "매일 마시는 물과 피부에 닿는 것을 바꾼 뒤 계절이 바뀌는 시기도 편안하게 지낼 수 있게 되었고, 일상의 순환과 컨디션이 좋아졌음을 실감합니다. 몸이 본래의 건강한 상태로 정돈되는 느낌이 있어 놓을 수 없는 존재입니다.",
          "Desde que cambié el agua que bebo y lo que toca mi piel, los cambios de estación resultan más agradables y noto mejor ritmo y condición cada día. Siento que mi cuerpo recupera su bienestar natural; por eso se han vuelto imprescindibles.",
          "Depuis que j'ai changé l'eau que je bois et ce qui touche ma peau, les transitions saisonnières sont plus agréables et je constate un meilleur rythme quotidien. J'ai la sensation que mon corps retrouve son bien-être naturel ; ces produits me sont devenus indispensables."
        ),
      },
      {
        id: "melaleuca",
        name: L("メラルーカ（Melaleuca）", "Melaleuca", "美乐家（Melaleuca）", "美樂家（Melaleuca）", "멜라루카(Melaleuca)", "Melaleuca", "Melaleuca"),
        title: L("家族が深呼吸できる、天然由来の暮らし", "A naturally derived home where your family can breathe deeply", "让家人安心深呼吸的天然来源生活", "讓家人安心深呼吸的天然來源生活", "가족이 깊게 숨 쉴 수 있는 자연 유래 생활", "Un hogar de origen natural donde la familia respira con tranquilidad", "Un quotidien d'origine naturelle où la famille respire librement"),
        officialUrl: "https://jp.melaleuca.com/",
        philosophy: L(
          "1985年9月創業、世界中で毎月約200万人が利用する国際的ウェルネス企業。「コストより安全と天然由来の効果」を最優先し、塩素系漂白剤・アンモニア・パラベン・ホルムアルデヒド等を一切使わない厳格な基準を徹底。植物由来の生分解性成分と超濃縮処方で、環境配慮と適正価格を両立し、日用品からサプリまで300種以上の製品を展開しています。",
          "Founded in September 1985, this international wellness company serves about two million people each month worldwide. It prioritizes safety and naturally derived effectiveness over cost, with strict standards excluding chlorine bleach, ammonia, parabens, formaldehyde and similar substances. Biodegradable plant-derived ingredients and highly concentrated formulas combine environmental care with fair pricing across more than 300 household and supplement products.",
          "该企业创立于1985年9月，是全球每月约有200万人使用的国际健康企业。始终将“安全与天然来源的效果置于成本之上”，严格执行不使用氯系漂白剂、氨、对羟基苯甲酸酯、甲醛等的标准。通过植物来源的可生物降解成分与超浓缩配方，兼顾环保与合理价格，提供300多种日用品及营养补充品。",
          "該企業創立於1985年9月，是全球每月約有200萬人使用的國際健康企業。始終將「安全與天然來源的效果置於成本之上」，嚴格執行不使用氯系漂白劑、氨、對羥基苯甲酸酯、甲醛等的標準。透過植物來源的可生物分解成分與超濃縮配方，兼顧環保與合理價格，提供300多種日用品及營養補充品。",
          "1985년 9월에 창업했으며 전 세계에서 매월 약 200만 명이 이용하는 국제 웰니스 기업입니다. ‘비용보다 안전과 자연 유래 효과’를 최우선으로 하고 염소계 표백제·암모니아·파라벤·포름알데히드 등을 사용하지 않는 엄격한 기준을 지킵니다. 식물 유래 생분해성 성분과 초고농축 처방으로 환경 배려와 적정 가격을 함께 추구하며 생활용품부터 보충제까지 300종 이상을 제공합니다.",
          "Fundada en septiembre de 1985, esta empresa internacional de bienestar atiende a unos dos millones de personas al mes. Prioriza la seguridad y la eficacia de origen natural sobre el coste y excluye lejía clorada, amoníaco, parabenos, formaldehído y otras sustancias. Sus ingredientes biodegradables de origen vegetal y fórmulas ultraconcentradas combinan respeto ambiental y precios adecuados en más de 300 productos.",
          "Fondée en septembre 1985, cette entreprise internationale de bien-être compte environ deux millions d'utilisateurs chaque mois. Elle privilégie la sécurité et l'efficacité d'origine naturelle plutôt que le coût, en excluant notamment javel chlorée, ammoniaque, parabènes et formaldéhyde. Ses ingrédients végétaux biodégradables et formules ultraconcentrées allient respect de l'environnement et prix adaptés dans plus de 300 produits."
        ),
        reason: L(
          "毎日の掃除や洗濯で強い化学成分を吸い込む心配がなくなり、家族が安心して深呼吸できる空間を保てています。天然由来の爽やかな香りに包まれながら暮らしを整えられる心地よさがあり、手放せない存在です。",
          "I no longer worry about inhaling harsh chemicals during daily cleaning and laundry, and my family can relax and breathe deeply at home. The fresh, naturally derived scents make caring for our home a pleasure, so these products have become essential.",
          "日常打扫和洗衣时，不再担心吸入强烈的化学成分，家人可以安心深呼吸。天然来源的清新香气让生活整理也变得舒适，已成为不可或缺的存在。",
          "日常打掃和洗衣時，不再擔心吸入強烈的化學成分，家人可以安心深呼吸。天然來源的清新香氣讓生活整理也變得舒適，已成為不可或缺的存在。",
          "매일 청소와 세탁에서 강한 화학 성분을 들이마실 걱정이 줄어 가족이 안심하고 깊게 숨 쉴 수 있는 공간을 유지합니다. 자연 유래의 산뜻한 향에 둘러싸여 생활을 가다듬는 편안함이 있어 놓을 수 없는 존재입니다.",
          "Ya no me preocupa inhalar químicos agresivos al limpiar o lavar, y mi familia puede respirar hondo con tranquilidad. Los aromas frescos de origen natural hacen agradable cuidar el hogar; se han vuelto imprescindibles.",
          "Je ne crains plus d'inhaler des substances chimiques agressives pendant le ménage ou la lessive, et ma famille peut respirer profondément en toute tranquillité. Les parfums frais d'origine naturelle rendent le soin du foyer agréable ; ces produits sont devenus essentiels."
        ),
      },
      {
        id: "wellness-world",
        name: L("Wellness World（ウェルネスワールド）", "Wellness World", "Wellness World（健康世界）", "Wellness World（健康世界）", "Wellness World(웰니스 월드)", "Wellness World", "Wellness World"),
        title: L("日々の巡りと休息を習慣にするセルフケア", "Self-care that makes daily circulation and rest a habit", "让日常循环与休息成为习惯的自我护理", "讓日常循環與休息成為習慣的自我照護", "일상의 순환과 휴식을 습관으로 만드는 셀프케어", "Autocuidado para convertir el equilibrio diario y el descanso en hábitos", "Le soin de soi qui installe l'équilibre quotidien et le repos dans les habitudes"),
        officialUrl: "https://wellnessworld.co.jp/",
        philosophy: L(
          "「すべての人々に生涯現役の人生を」を理念に掲げ、日々の習慣で体を整えることを支える企業。会社の利益より会員還元を優先し、継続しやすい価格で高品質な製品を届けています。水素シリカ水スティック「リジェンドプラス」、植物発酵食品「リジェンドデイズ」、32〜38THzのテラヘルツ波を応用した「リジェナウェーブ」シリーズ（ケアパッチ、アイケアマスク、天然AAAヘナ等）を展開しています。",
          "Guided by the ideal of helping everyone remain active throughout life, the company supports daily habits that care for the body. It prioritizes member returns over corporate profit and offers quality products at sustainable prices. Its range includes Legend Plus hydrogen-silica water sticks, Legend Days fermented plant foods, and the Regena Wave series using 32–38 THz terahertz waves, including care patches, eye-care masks and natural AAA henna.",
          "企业以“让所有人拥有终身活跃的人生”为理念，支持通过日常习惯调理身体。相比公司利益，更优先回馈会员，以易于持续的价格提供高品质产品。产品包括氢硅水棒“Legend Plus”、植物发酵食品“Legend Days”，以及应用32～38THz太赫兹波的“Regena Wave”系列（护理贴、眼部护理面膜、天然AAA海娜等）。",
          "企業以「讓所有人擁有終身活躍的人生」為理念，支持透過日常習慣調理身體。相比公司利益，更優先回饋會員，以易於持續的價格提供高品質產品。產品包括氫矽水棒「Legend Plus」、植物發酵食品「Legend Days」，以及應用32～38THz太赫茲波的「Regena Wave」系列（護理貼、眼部護理面膜、天然AAA海娜等）。",
          "‘모든 사람이 평생 현역으로 사는 인생’을 이념으로 일상 습관을 통해 몸을 가다듬도록 돕는 기업입니다. 회사 이익보다 회원 환원을 우선하고 지속하기 쉬운 가격으로 고품질 제품을 제공합니다. 수소 실리카 워터 스틱 ‘리젠드 플러스’, 식물 발효 식품 ‘리젠드 데이즈’, 32~38THz 테라헤르츠파를 응용한 ‘리제나 웨이브’ 시리즈(케어 패치, 아이 케어 마스크, 천연 AAA 헤나 등)를 제공합니다.",
          "Con el ideal de que todas las personas mantengan una vida activa, la empresa apoya hábitos diarios de cuidado corporal. Prioriza las devoluciones a los miembros sobre el beneficio empresarial y ofrece productos de calidad a precios sostenibles. Incluye bastoncitos de agua con hidrógeno y sílice Legend Plus, alimentos vegetales fermentados Legend Days y la serie Regena Wave de 32–38 THz, con parches, máscaras oculares y henna natural AAA.",
          "Guidée par l'idéal d'une vie active pour tous, l'entreprise soutient des habitudes quotidiennes de soin du corps. Elle privilégie les retours aux membres plutôt que ses propres bénéfices et propose des produits de qualité à des prix facilitant la continuité. Sa gamme comprend les sticks d'eau hydrogène-silice Legend Plus, les aliments végétaux fermentés Legend Days et la série Regena Wave utilisant des ondes térahertz de 32 à 38 THz."
        ),
        reason: L(
          "毎日の水や腸内環境、休息時のケアを無理なく習慣にでき、忙しい日々の中でも心身のコンディションを心地よく保てるため愛用しています。",
          "I can comfortably make daily water, gut care and rest-time care part of my routine. They help me maintain a pleasant physical and mental condition even on busy days, which is why I continue to use them.",
          "每天饮水、肠道环境和休息时的护理都能轻松成为习惯，即使忙碌也能舒适地保持身心状态，因此一直爱用。",
          "每天飲水、腸道環境和休息時的護理都能輕鬆成為習慣，即使忙碌也能舒適地保持身心狀態，因此一直愛用。",
          "매일 물을 마시는 일과 장내 환경, 휴식 시간의 케어를 무리 없이 습관으로 삼을 수 있어 바쁜 날에도 몸과 마음의 컨디션을 편안하게 유지하므로 애용하고 있습니다.",
          "Puedo integrar sin esfuerzo el agua diaria, el cuidado intestinal y el descanso en mis hábitos. Me ayudan a mantener una condición física y mental agradable incluso en días ajetreados, por eso los uso habitualmente.",
          "J'intègre facilement l'eau quotidienne, le soin intestinal et les moments de repos à mes habitudes. Ils m'aident à préserver un état physique et mental agréable même les jours chargés ; c'est pourquoi je les utilise régulièrement."
        ),
      },
    ],
  },
  {
    id: "security",
    title: L("未来への安心（暮らしの守り）", "Peace of mind for the future (protecting daily life)", "面向未来的安心（生活的守护）", "面向未來的安心（生活的守護）", "미래를 향한 안심 (생활의 보호)", "Tranquilidad para el futuro (proteger tu día a día)", "Sérénité pour l'avenir (protéger le quotidien)"),
    column: L("目に見えない不安を手放し、今この瞬間に集中して生きるための、静かな備えと安心の基盤づくり。", "Quiet preparation that lets you release unseen worries and live fully in the present.", "放下看不见的不安，专注当下生活的静谧准备与安心基础。", "放下看不見的不安，專注當下生活的靜謐準備與安心基礎。", "보이지 않는 불안을 날려놓고 지금 이 순간에 집중하기 위한 조용한 대비와 안심의 기반.", "Una preparación serena para soltar preocupaciones invisibles y vivir el presente.", "Une préparation sereine pour lâcher les inquiétudes invisibles et vivre l'instant présent."),
    items: [
      {
        id: "sakura-kyosai",
        name: L("さくら労働組合（がん共済アイリス）", "Sakura Labor Union (Cancer Mutual Aid Iris)", "樱花劳动工会（癌症共济Iris）", "櫻花勞動工會（癌症共濟Iris）", "사쿠라 노동조합(암 공제 아이리스)", "Sindicato Sakura (Ayuda Mutua contra el Cáncer Iris)", "Syndicat Sakura (Mutuelle Cancer Iris)"),
        title: L("“先制医療”という、家族を守る静かなお守り", "A quiet safeguard for your family through proactive medicine", "以“先制医疗”静静守护家人", "以「先制醫療」靜靜守護家人", "가족을 지키는 조용한 부적, ‘선제 의료’", "Una protección serena para la familia mediante la medicina proactiva", "Un discret protecteur de la famille par la médecine proactive"),
        officialUrl: "https://sakura-union.org/",
        philosophy: L(
          "「病気になる前に備える“先制医療”」を広める共済制度。主力の「がん共済アイリス」は、標準治療から先進医療・自由診療まで治療費を実額保障でカバー。体への負担が少ないがんリスク検査などの「予防費用保障」や、掛金100%分のさくらポイント還元（専用ショップで利用可）、歩数アプリ「P-WALK」など手厚い備えが魅力です。（※法人向け「Premium MAMORU」も展開）",
          "This mutual-aid system promotes proactive medicine: preparing before illness. Its main Cancer Mutual Aid Iris covers actual treatment costs from standard care to advanced and non-covered treatments. Benefits include preventive-cost coverage for lower-burden cancer-risk tests, Sakura Points equal to 100% of contributions for use in its dedicated shop, and the P-WALK step app. Premium MAMORU is also available for organizations.",
          "这是一项推广“在生病前做好准备的先制医疗”的共济制度。主力“癌症共济Iris”以实际费用保障覆盖从标准治疗到先进医疗及自费诊疗的治疗费。还包括低身体负担癌症风险检查等“预防费用保障”、相当于缴费100%的樱花积分返还（可在专用商店使用）及计步应用“P-WALK”。另提供法人用“Premium MAMORU”。",
          "這是一項推廣「在生病前做好準備的先制醫療」的共濟制度。主力「癌症共濟Iris」以實際費用保障覆蓋從標準治療到先進醫療及自費診療的治療費。還包括低身體負擔癌症風險檢查等「預防費用保障」、相當於繳費100%的櫻花積分返還（可在專用商店使用）及計步應用「P-WALK」。另提供法人用「Premium MAMORU」。",
          "‘병에 걸리기 전에 준비하는 선제 의료’를 알리는 공제 제도입니다. 주력 ‘암 공제 아이리스’는 표준 치료부터 선진 의료·자유 진료까지 치료비를 실액 보장합니다. 몸에 부담이 적은 암 위험 검사 등 ‘예방 비용 보장’, 납입금 100% 상당의 사쿠라 포인트 환원(전용 숍 이용 가능), 걸음 수 앱 ‘P-WALK’ 등을 제공하며 법인용 ‘Premium MAMORU’도 있습니다.",
          "Este sistema de ayuda mutua promueve la medicina proactiva: prepararse antes de enfermar. Su principal Ayuda Mutua contra el Cáncer Iris cubre los costes reales desde el tratamiento estándar hasta la medicina avanzada y privada. Incluye cobertura preventiva para pruebas de riesgo de cáncer de menor carga corporal, puntos Sakura equivalentes al 100% de las cuotas y la aplicación de pasos P-WALK. También ofrece Premium MAMORU para organizaciones.",
          "Ce dispositif de mutuelle promeut une médecine proactive : se préparer avant la maladie. Sa Mutuelle Cancer Iris couvre les frais réels, des traitements standards aux soins avancés et libres. Elle prévoit aussi la prévention avec des tests de risque moins contraignants, des points Sakura équivalant à 100 % des cotisations et l'application P-WALK. Premium MAMORU est également proposé aux organisations."
        ),
        reason: L(
          "もしもの治療費の不安を軽くする安心感と、日々の予防や普段の買い物にもつながる仕組みに感動し愛用しています。自分や家族の未来を守る、心強いお守りのような存在です。",
          "I value the reassurance of easing worries about unexpected treatment costs, together with a system connected to everyday prevention and shopping. It feels like a reassuring safeguard for my future and my family's.",
          "它既能减轻对突发治疗费用的不安，也与日常预防和购物相连，令我深受感动并持续使用。它是守护自己和家人未来的安心护身符。",
          "它既能減輕對突發治療費用的不安，也與日常預防和購物相連，令我深受感動並持續使用。它是守護自己和家人未來的安心護身符。",
          "만일의 치료비 걱정을 덜어 주는 안심감과 일상의 예방 및 평소 쇼핑으로도 이어지는 구조에 감동해 이용하고 있습니다. 자신과 가족의 미래를 지키는 든든한 부적 같은 존재입니다.",
          "Me convence la tranquilidad de aliviar la preocupación por posibles costes de tratamiento y su vínculo con la prevención y las compras diarias. Es como un amuleto reconfortante que protege mi futuro y el de mi familia.",
          "J'apprécie la sérénité apportée face aux éventuels frais de traitement et le lien avec la prévention et les achats quotidiens. C'est comme un talisman rassurant pour protéger mon avenir et celui de ma famille."
        ),
      },
    ],
  },
  {
    id: "journey",
    title: L("魂を解放する旅の羅針盤（移動と開運）", "A compass for soul-freeing journeys (travel & fortune)", "解放心灵的旅行罗盘（出行与开运）", "解放心靈的旅行羅盤（出行與開運）", "영혼을 해방하는 여행의 나침반 (이동과 개운)", "Brújula de viajes que liberan el alma (viaje y fortuna)", "Boussole des voyages qui libèrent l'âme (voyage et chance)"),
    column: L("吉方位への移動や新たな世界への旅を通じて、自身の視野と魂を解き放つライフスタイル・トリップ。", "Lifestyle trips that open your view and spirit through travel toward favorable directions and new worlds.", "通过前往吉方位与新世界的旅行，打开视野与心灵的生活方式之旅。", "透過前往吉方位與新世界的旅行，打開視野與心靈的生活方式之旅。", "길한 방위로의 이동과 새로운 세계로의 여행으로 시야와 영혼을 열어 주는 라이프스타일 트립.", "Viajes de estilo de vida que abren tu mirada y tu espíritu hacia direcciones favorables y nuevos mundos.", "Des voyages art de vivre qui ouvrent votre regard et votre esprit vers de nouveaux horizons."),
    items: [
      {
        id: "mwr",
        name: L("MWR Life（エムダブリューアール ライフ）", "MWR Life", "MWR Life", "MWR Life", "MWR Life", "MWR Life", "MWR Life"),
        title: L("非日常の旅を、日常の選択肢へひらく知恵", "Wisdom that makes extraordinary journeys an everyday option", "让非日常旅行成为日常选择的智慧", "讓非日常旅行成為日常選擇的智慧", "비일상의 여행을 일상의 선택지로 여는 지혜", "Sabiduría para convertir los viajes extraordinarios en una opción cotidiana", "La sagesse de faire des voyages extraordinaires une option du quotidien"),
        officialUrl: "https://www.mwrlife.com/",
        philosophy: L(
          "「Making Wishes Real（あなたの願いを叶える）」を理念に掲げ、夢のライフスタイルを創造し世界を旅するためのグローバルプラットフォームを提供する企業。実店舗や在庫を持たないオンライン完結型の会員制トラベルクラブ「Travel Advantage」を展開し、広告宣伝費をかけず会員の口コミだけで13年間・70万人以上へと成長を続けています。",
          "Guided by “Making Wishes Real,” this company provides a global platform for creating a dream lifestyle and traveling the world. Its online-only membership travel club, Travel Advantage, has no physical stores or inventory. Without advertising expenditure, it has grown through member word of mouth for 13 years to more than 700,000 people.",
          "企业以“Making Wishes Real（实现你的愿望）”为理念，提供创造梦想生活方式、环游世界的全球平台。经营无实体店、无库存、全程在线完成的会员制旅行俱乐部“Travel Advantage”，不投入广告宣传费，仅依靠会员口碑，13年来持续发展至70万人以上。",
          "企業以「Making Wishes Real（實現你的願望）」為理念，提供創造夢想生活方式、環遊世界的全球平台。經營無實體店、無庫存、全程線上完成的會員制旅行俱樂部「Travel Advantage」，不投入廣告宣傳費，僅依靠會員口碑，13年來持續發展至70萬人以上。",
          "‘Making Wishes Real(당신의 소원을 현실로)’을 이념으로 꿈의 라이프스타일을 만들고 세계를 여행하기 위한 글로벌 플랫폼을 제공합니다. 실제 매장과 재고가 없는 온라인 완결형 회원제 여행 클럽 ‘Travel Advantage’를 운영하며 광고비 없이 회원의 입소문만으로 13년간 70만 명 이상으로 성장했습니다.",
          "Con el lema “Making Wishes Real”, ofrece una plataforma global para crear un estilo de vida soñado y recorrer el mundo. Su club de viajes por suscripción Travel Advantage funciona completamente en línea, sin tiendas ni inventario. Sin gastos publicitarios, ha crecido solo por recomendaciones durante 13 años hasta superar las 700.000 personas.",
          "Avec la devise « Making Wishes Real », l'entreprise propose une plateforme mondiale pour créer un art de vivre de rêve et voyager. Son club de voyage réservé aux membres, Travel Advantage, fonctionne entièrement en ligne, sans magasin ni stock. Sans publicité, il a grandi uniquement par le bouche-à-oreille pendant 13 ans pour dépasser 700 000 membres."
        ),
        reason: L(
          "日常の延長線上で「旅」や「非日常の体験」をぐっと身近にしてくれる仕組みに惹かれ、愛用しています。心身をリフレッシュする時間を大切にしながら、人生の選択肢や視野を広げられる心地よさがあります。",
          "I was drawn to how it brings travel and extraordinary experiences much closer within everyday life. It lets me value time to refresh body and mind while pleasantly expanding my outlook and choices in life.",
          "它让“旅行”和“非日常体验”在日常的延长线上变得触手可及，因此深受吸引并持续使用。珍惜身心焕新的时间，也能舒适地拓宽人生选择与视野。",
          "它讓「旅行」和「非日常體驗」在日常的延長線上變得觸手可及，因此深受吸引並持續使用。珍惜身心煥新的時間，也能舒適地拓寬人生選擇與視野。",
          "일상의 연장선에서 ‘여행’과 ‘비일상적 경험’을 훨씬 가깝게 만들어 주는 구조에 끌려 애용하고 있습니다. 몸과 마음을 재충전하는 시간을 소중히 하면서 인생의 선택지와 시야를 넓히는 즐거움이 있습니다.",
          "Me atrajo cómo acerca los viajes y las experiencias extraordinarias a la vida cotidiana. Me permite valorar el tiempo para renovar cuerpo y mente mientras amplío con agrado mis opciones y mi visión de la vida.",
          "J'ai été séduit par cette manière de rapprocher le voyage et les expériences extraordinaires de la vie quotidienne. Je peux préserver des moments de régénération tout en élargissant agréablement mes choix et ma vision de la vie."
        ),
      },
      {
        id: "incruise",
        name: L("inCruises（インクルーズ）", "inCruises", "inCruises（邮轮俱乐部）", "inCruises（郵輪俱樂部）", "inCruises(인크루즈)", "inCruises", "inCruises"),
        title: L("世界の海と港を巡り、視界を解き放つ船旅", "A voyage across seas and ports that opens your view of the world", "巡游世界海洋与港口、开阔视野的船旅", "巡遊世界海洋與港口、開闊視野的船旅", "세계의 바다와 항구를 돌며 시야를 여는 배 여행", "Un viaje por mares y puertos del mundo que libera la mirada", "Un voyage sur les mers et les ports du monde qui ouvre l'horizon"),
        officialUrl: "https://www.incruises.com/",
        philosophy: L(
          "「世界中の人々が、より身近に・より豊かに海を旅できるライフスタイル」を掲げる、招待制の会員クルーズクラブ。運営元は、米国カリフォルニア州・フロリダ州・ワシントン州の各旅行業販売規制に基づき正式に登録された旅行業販売者です。毎月の積み立てがクルーズ旅行に使えるリワードポイントとして貯まる独自の仕組みにより、世界中の豪華客船の旅を計画的に楽しむ会員が世界中に広がっています。",
          "This invitation-only cruise club promotes a lifestyle in which people worldwide can travel by sea more accessibly and richly. Its operator is officially registered as a seller of travel under regulations in California, Florida and Washington. Monthly contributions accumulate as reward points usable for cruises, helping members around the world plan luxury ship voyages.",
          "这是倡导“让世界各地的人们更亲近、更丰富地享受海上旅行生活方式”的邀请制会员邮轮俱乐部。运营方是依据美国加利福尼亚州、佛罗里达州和华盛顿州各旅行销售法规正式注册的旅行销售商。每月储蓄可积累为用于邮轮旅行的奖励积分，使全球会员能够有计划地享受豪华邮轮之旅。",
          "這是倡導「讓世界各地的人們更親近、更豐富地享受海上旅行生活方式」的邀請制會員郵輪俱樂部。營運方是依據美國加利福尼亞州、佛羅里達州和華盛頓州各旅行銷售法規正式註冊的旅行銷售商。每月儲蓄可累積為用於郵輪旅行的獎勵積分，使全球會員能夠有計畫地享受豪華郵輪之旅。",
          "‘전 세계 사람들이 더 가깝고 풍성하게 바다를 여행하는 라이프스타일’을 표방하는 초대제 회원 크루즈 클럽입니다. 운영사는 미국 캘리포니아주·플로리다주·워싱턴주의 여행 판매 규정에 따라 정식 등록된 여행 판매사입니다. 매월 적립금이 크루즈 여행에 쓸 수 있는 리워드 포인트로 쌓여 전 세계 회원이 럭셔리 크루즈를 계획적으로 즐깁니다.",
          "Este club de cruceros por invitación promueve un estilo de vida que acerca y enriquece los viajes por mar. Su operador está registrado oficialmente como vendedor de viajes conforme a las normas de California, Florida y Washington. Las aportaciones mensuales se acumulan como puntos de recompensa para cruceros, permitiendo planificar viajes en grandes barcos.",
          "Ce club de croisières sur invitation prône un art de vivre rendant les voyages en mer plus accessibles et plus riches. Son exploitant est officiellement enregistré comme vendeur de voyages selon les réglementations de Californie, de Floride et de Washington. Les versements mensuels s'accumulent en points utilisables pour des croisières et facilitent la planification de voyages sur des paquebots."
        ),
        reason: L(
          "日常から離れ、広大な海と世界の港を巡るクルーズ旅は、心と視界を大きく解放してくれる特別な時間です。高嶺の花と思われがちな船旅を、無理なく現実の予定へと変えてくれる仕組みに魅力を感じています。",
          "Leaving daily life behind to cross vast seas and visit world ports is a special time that opens both heart and perspective. I value a system that turns cruises, often seen as out of reach, into realistic plans without overextending oneself.",
          "远离日常、巡游辽阔海洋与世界港口的邮轮之旅，是大幅解放心灵与视野的特别时光。它的机制让常被视为高不可攀的船旅，毫不勉强地变成现实计划，这正是其魅力。",
          "遠離日常、巡遊遼闊海洋與世界港口的郵輪之旅，是大幅解放心靈與視野的特別時光。它的機制讓常被視為高不可攀的船旅，毫不勉強地變成現實計畫，這正是其魅力。",
          "일상을 떠나 광활한 바다와 세계의 항구를 도는 크루즈 여행은 마음과 시야를 크게 열어 주는 특별한 시간입니다. 높기만 하게 느껴지던 배 여행을 무리 없이 현실적인 일정으로 바꾸어 주는 구조에 매력을 느낍니다.",
          "Dejar atrás la rutina para recorrer mares inmensos y puertos del mundo es un tiempo especial que abre el corazón y la mirada. Valoro un sistema que convierte los cruceros, a menudo considerados inalcanzables, en planes realistas sin esforzarse en exceso.",
          "Quitter le quotidien pour parcourir de vastes mers et des ports du monde ouvre singulièrement le cœur et l'horizon. J'apprécie ce dispositif qui transforme la croisière, souvent perçue comme inaccessible, en un projet réaliste sans se surmener."
        ),
      },
    ],
  },
];

type StudyCopy = {
  title: string; subtitle: string; open: string; intro: string; details: string; social: string;
  volumes: [string, string, string, string, string, string]; back: string; reason: string; philosophy: string;
  door: string; organization: string; purchase: string; consultation: string; officialSite: string; officialSiteGeneric: string;
  video: string; videoNote: string; purchaseNote: string; memberNote: (name: string) => string;
};

export const studyCopy: Record<Language, StudyCopy> = {
  ja: {
    title: "アゴルメンの書斎", subtitle: "心と身体を整える厳選ライブラリ", open: "書斎をひらく",
    intro: "日々の暮らしの中で私たちが実際に確かめ、『心・身体・暮らしの波動を本当に整えてくれる』と心から納得できた知恵だけを、そっと収めた書斎です。心が静まったときに、今のあなたに響く一冊だけを手にとってみてください。",
    details: "頁をひらく →", social: "公式SNS", volumes: ["第一の書", "第二の書", "第三の書", "第四の書", "第五の書", "第六の書"],
    back: "蔵書一覧へ戻る", reason: "運営人が愛用する理由（想い）", philosophy: "選んでいる理念・信頼性・特性", door: "ご縁の扉をひらく（公式案内を見る）", organization: "ご縁のある企業・団体名",
    purchase: "通常購入サイトへ進む →", consultation: "体験談を聞く・個別のご案内（公式LINE） →", officialSite: "企業公式サイトを見る ↗", officialSiteGeneric: "公式サイトを見る ↗",
    video: "ソマチット解説動画を見る（YouTube） ↗", videoNote: "※本映像は研究史・背景を紹介する資料であり、特定製品の医療的効能・効果を示すものではありません。",
    purchaseNote: "※まずは試してみたい方は通常購入サイトよりお求めいただけます。お得な会員価格での定期購入やビジネスの仕組みをご希望の方は、公式LINEよりお気軽にメッセージをお送りください。",
    memberNote: name => `※こちらのサービスは会員制（さくら労働組合は組合員向け共済）のため、ご縁のある方へ個別にて丁寧にご案内しております。体験談や仕組みを知りたい方は、公式LINEより『${name}について知りたい』とお気軽にお声がけください。`,
  },
  en: {
    title: "Agolmen's Study", subtitle: "A curated library for mind and body", open: "Open the study",
    intro: "This quiet study holds only wisdom we have personally tested in daily life and sincerely accepted as genuinely settling the waves of mind, body and living. When your mind is calm, pick up just the one volume that speaks to you now.",
    details: "Open the pages →", social: "Official social media", volumes: ["Volume I", "Volume II", "Volume III", "Volume IV", "Volume V", "Volume VI"],
    back: "Back to the collection", reason: "Why the operator uses it (personal reflection)", philosophy: "Principles, reliability and characteristics", door: "Open the door of connection (official guidance)", organization: "Connected company or organization",
    purchase: "Continue to standard purchase →", consultation: "Hear experiences & personal guidance (official LINE) →", officialSite: "View company website ↗", officialSiteGeneric: "View official website ↗",
    video: "Watch the somatid explainer video (YouTube) ↗", videoNote: "※This video is a reference on research history and background; it does not demonstrate medical efficacy or effects of any specific product.",
    purchaseNote: "If you would like to try it first, please use the standard purchase site. For discounted subscription membership or details about the business model, send a casual message through official LINE.",
    memberNote: name => `This service is membership-based (Sakura Labor Union offers mutual aid to union members), so we provide careful individual guidance to those connected with it. To hear experiences or understand the system, send “I'd like to know about ${name}” through official LINE.`,
  },
  "zh-CN": {
    title: "阿戈尔门的书斋", subtitle: "调养身心的精选书库", open: "打开书斋",
    intro: "这间书斋静静收录的，只有我们在日常生活中亲自验证，并由衷认同能真正调理心、身体与生活波动的智慧。心绪宁静时，请只拿起此刻与您共鸣的一册。",
    details: "翻开书页 →", social: "官方社交媒体", volumes: ["第一之书", "第二之书", "第三之书", "第四之书", "第五之书", "第六之书"],
    back: "返回藏书列表", reason: "运营者爱用的理由（心意）", philosophy: "选择的理念、可靠性与特性", door: "开启缘分之门（查看官方介绍）", organization: "有缘的企业・团体名称",
    purchase: "前往普通购买网站 →", consultation: "听取体验・个别介绍（官方LINE） →", officialSite: "查看企业官方网站 ↗", officialSiteGeneric: "查看官方网站 ↗",
    video: "观看索马蒂特解说视频（YouTube） ↗", videoNote: "※本视频是介绍研究历史与背景的资料，并不表示特定产品具有医疗功效或效果。",
    purchaseNote: "※想先尝试的读者可从普通购买网站选购。希望以优惠会员价格定期购买或了解商业模式者，请通过官方LINE随时留言。",
    memberNote: name => `※此服务为会员制（樱花劳动工会为工会成员提供共济），因此我们会为有缘者提供细致的个别介绍。想了解体验或制度，请通过官方LINE发送“我想了解${name}”。`,
  },
  "zh-TW": {
    title: "阿戈爾門的書齋", subtitle: "調養身心的精選書庫", open: "打開書齋",
    intro: "這間書齋靜靜收錄的，只有我們在日常生活中親自驗證，並由衷認同能真正調理心、身體與生活波動的智慧。心緒寧靜時，請只拿起此刻與您共鳴的一冊。",
    details: "翻開書頁 →", social: "官方社群媒體", volumes: ["第一之書", "第二之書", "第三之書", "第四之書", "第五之書", "第六之書"],
    back: "返回藏書列表", reason: "營運者愛用的理由（心意）", philosophy: "選擇的理念、可靠性與特性", door: "開啟緣分之門（查看官方介紹）", organization: "有緣的企業・團體名稱",
    purchase: "前往一般購買網站 →", consultation: "聽取體驗・個別介紹（官方LINE） →", officialSite: "查看企業官方網站 ↗", officialSiteGeneric: "查看官方網站 ↗",
    video: "觀看索馬蒂特解說影片（YouTube） ↗", videoNote: "※本影片為介紹研究歷史與背景的資料，並不表示特定產品具有醫療功效或效果。",
    purchaseNote: "※想先嘗試的讀者可從一般購買網站選購。希望以優惠會員價格定期購買或了解商業模式者，請透過官方LINE隨時留言。",
    memberNote: name => `※此服務為會員制（櫻花勞動工會為工會成員提供共濟），因此我們會為有緣者提供細緻的個別介紹。想了解體驗或制度，請透過官方LINE傳送「我想了解${name}」。`,
  },
  ko: {
    title: "아골멘의 서재", subtitle: "몸과 마음을 가다듬는 엄선 라이브러리", open: "서재 열기",
    intro: "일상에서 직접 확인하고 마음·몸·생활의 파동을 진정으로 가다듬어 준다고 진심으로 납득한 지혜만을 조용히 담은 서재입니다. 마음이 고요해졌을 때 지금의 당신에게 울리는 한 권만 골라 보세요.",
    details: "페이지 열기 →", social: "공식 SNS", volumes: ["첫 번째 책", "두 번째 책", "세 번째 책", "네 번째 책", "다섯 번째 책", "여섯 번째 책"],
    back: "장서 목록으로 돌아가기", reason: "운영자가 애용하는 이유(마음)", philosophy: "선택한 이념·신뢰성·특성", door: "인연의 문 열기(공식 안내 보기)", organization: "인연이 있는 기업·단체명",
    purchase: "일반 구매 사이트로 이동 →", consultation: "체험담 듣기·개별 안내(공식 LINE) →", officialSite: "기업 공식 사이트 보기 ↗", officialSiteGeneric: "공식 사이트 보기 ↗",
    video: "소마티드 해설 영상 보기(YouTube) ↗", videoNote: "※본 영상은 연구 역사와 배경을 소개하는 자료이며, 특정 제품의 의료적 효능·효과를 나타내는 것이 아닙니다.",
    purchaseNote: "※먼저 사용해 보실 분은 일반 구매 사이트에서 구입하실 수 있습니다. 할인 회원가의 정기 구매나 비즈니스 구조를 원하시면 공식 LINE으로 편하게 메시지를 보내 주세요.",
    memberNote: name => `※이 서비스는 회원제(사쿠라 노동조합은 조합원 대상 공제)이므로 인연이 있는 분께 개별적으로 자세히 안내합니다. 체험담이나 구조가 궁금하다면 공식 LINE으로 ‘${name}에 대해 알고 싶어요’라고 편하게 말씀해 주세요.`,
  },
  es: {
    title: "El estudio de Agolmen", subtitle: "Biblioteca selecta para mente y cuerpo", open: "Abrir el estudio",
    intro: "Este estudio recoge con calma solo la sabiduría que hemos comprobado en la vida diaria y aceptado de corazón por armonizar de verdad las ondas de la mente, el cuerpo y la vida. Cuando tu mente esté en calma, toma solo el volumen que resuene contigo ahora.",
    details: "Abrir las páginas →", social: "Redes sociales oficiales", volumes: ["Primer libro", "Segundo libro", "Tercer libro", "Cuarto libro", "Quinto libro", "Sexto libro"],
    back: "Volver a la colección", reason: "Por qué lo usa el operador (reflexión personal)", philosophy: "Principios, fiabilidad y características", door: "Abrir la puerta de la conexión (guía oficial)", organization: "Empresa u organización relacionada",
    purchase: "Ir a la compra estándar →", consultation: "Experiencias y orientación personal (LINE oficial) →", officialSite: "Ver sitio web de la empresa ↗", officialSiteGeneric: "Ver sitio web oficial ↗",
    video: "Ver el video explicativo sobre los somátidos (YouTube) ↗", videoNote: "※Este video es un material sobre la historia y el contexto de la investigación; no demuestra la eficacia ni los efectos médicos de ningún producto específico.",
    purchaseNote: "Si quieres probarlo primero, puedes comprarlo en el sitio estándar. Para suscripciones con precio de miembro o información sobre el modelo de negocio, escribe con confianza por el LINE oficial.",
    memberNote: name => `Este servicio requiere membresía (el Sindicato Sakura ofrece ayuda mutua a sus afiliados), por lo que orientamos personalmente a cada persona interesada. Para conocer experiencias o el sistema, escribe «Quiero saber sobre ${name}» por el LINE oficial.`,
  },
  fr: {
    title: "Le cabinet d'Agolmen", subtitle: "Bibliothèque choisie pour le corps et l'esprit", open: "Ouvrir le cabinet",
    intro: "Ce cabinet recueille avec pudeur uniquement les savoirs que nous avons éprouvés au quotidien et reconnus sincèrement comme harmonisant réellement les ondes du cœur, du corps et de la vie. Quand votre esprit est apaisé, prenez seulement le volume qui résonne en vous maintenant.",
    details: "Ouvrir les pages →", social: "Réseaux sociaux officiels", volumes: ["Premier livre", "Deuxième livre", "Troisième livre", "Quatrième livre", "Cinquième livre", "Sixième livre"],
    back: "Retour à la collection", reason: "Pourquoi l'opérateur l'utilise (réflexion)", philosophy: "Principes, fiabilité et caractéristiques", door: "Ouvrir la porte du lien (présentation officielle)", organization: "Entreprise ou organisation liée",
    purchase: "Accéder à l'achat standard →", consultation: "Témoignages et conseils personnels (LINE officiel) →", officialSite: "Voir le site de l'entreprise ↗", officialSiteGeneric: "Voir le site officiel ↗",
    video: "Voir la vidéo explicative sur les somatides (YouTube) ↗", videoNote: "※Cette vidéo présente l'historique et le contexte de la recherche ; elle ne démontre ni l'efficacité ni les effets médicaux d'un produit particulier.",
    purchaseNote: "Pour un premier essai, utilisez le site d'achat standard. Pour un abonnement au tarif membre avantageux ou des informations sur le modèle économique, envoyez simplement un message via le LINE officiel.",
    memberNote: name => `Ce service est réservé aux membres (le Syndicat Sakura propose une mutuelle à ses adhérents) ; nous offrons donc des conseils personnalisés et attentifs. Pour découvrir des témoignages ou comprendre le fonctionnement, écrivez « Je souhaite en savoir plus sur ${name} » via le LINE officiel.`,
  },
};
