import type { Language } from './translations';
import type { EvidenceTrait, EvidenceMethod, EvidenceGap } from './reading-evidence';
export type EvidenceCopy = {
  personalTitle: string; pairTitle: string; overlap: string; gap: string; pairOverlap: string; pairGap: string;
  practice: string; more: string; close: string; noOverlap: string; noGap: string; you: string; other: string; scope: string; sameArt: string;
  traits: Record<EvidenceTrait, { name: string; description: string; practice: string }>;
  methods: Record<EvidenceMethod, string>; gaps: Record<EvidenceGap, { name: string; description: string }>; pairDifference: string;
};
export const readingEvidenceCopy: Record<Language, EvidenceCopy> = {
  "ja": {
    "personalTitle": "算出結果の重なりと違い",
    "pairTitle": "2人の重なりと違い",
    "overlap": "重なる強み",
    "gap": "表と内面の違い",
    "pairOverlap": "噛み合うポイント",
    "pairGap": "すれ違いやすいポイント",
    "practice": "活かし方",
    "more": "根拠をもう少し見る",
    "close": "閉じる",
    "noOverlap": "この比較では重なりを絞れませんでした。",
    "noGap": "この比較では目立つ違いはありません。",
    "you": "本人",
    "other": "相手",
    "scope": "重なりは現行5占術・違いは既存の比較から",
    "sameArt": "同じ占術の複数項目が重なっています。",
    "traits": {
      "growth": {
        "name": "成長へ向かう力",
        "description": "新しい工夫を育てる方向が重なっています。",
        "practice": "試す工夫を1つ決め、相手と確認する日を決めてください。"
      },
      "expression": {
        "name": "考えを外に出す力",
        "description": "思いを言葉や行動にする方向が重なっています。",
        "practice": "伝えたい考えを1つに絞り、相手の言葉も聞いてください。"
      },
      "steadiness": {
        "name": "着実に進める力",
        "description": "手順を確かめて進む方向が重なっています。",
        "practice": "小さな手順と確認の時点を、先に共有してください。"
      },
      "decision": {
        "name": "方向を決める力",
        "description": "優先順位を決める方向が重なっています。",
        "practice": "優先したいことを伝え、相手の希望も確かめてください。"
      },
      "inquiry": {
        "name": "深く考える力",
        "description": "理由を掘り下げる方向が重なっています。",
        "practice": "考える時間を取り、結論を伝える時点を共有してください。"
      },
      "harmony": {
        "name": "歩調を合わせる力",
        "description": "周囲と調整する方向が重なっています。",
        "practice": "双方の希望を聞き、共通の予定を1つ決めてください。"
      },
      "empathy": {
        "name": "気持ちを受け取る力",
        "description": "気持ちの変化に目を向ける方向が重なっています。",
        "practice": "気になったことを言葉にし、推測せず相手に確かめてください。"
      },
      "intuition": {
        "name": "ひらめきをつかむ力",
        "description": "全体から着想を得る方向が重なっています。",
        "practice": "ひらめきを言葉にして、次の小さな行動を一緒に選んでください。"
      }
    },
    "methods": {
      "sun": "西洋占星術：太陽",
      "moon": "西洋占星術：月",
      "pillars": "四柱推命：日干",
      "zodiac": "干支",
      "numerology": "数秘術",
      "animal": "動物占い",
      "name": "姓名判断：人格",
      "soul": "数秘術：ソウル"
    },
    "gaps": {
      "direction": {
        "name": "外に出る力と慎重さ",
        "description": "前に出る姿勢と、内側で考える姿勢に違いが出ています。"
      },
      "desire": {
        "name": "人に見せる姿と心の望み",
        "description": "人に見せる振る舞いと、自分が望むことに違いが出ています。"
      },
      "emotion": {
        "name": "自然な行動と気持ちの動き",
        "description": "自然に選ぶ動き方と、気持ちの反応に違いが出ています。"
      }
    },
    "pairDifference": "優先する入口が違います。どちらが正しいかではなく、進める順序の違いとして確かめてください。"
  },
  "en": {
    "personalTitle": "Where your calculations align or differ",
    "pairTitle": "Where the two of you align or differ",
    "overlap": "Shared strengths",
    "gap": "Outer and inner differences",
    "pairOverlap": "Where you connect",
    "pairGap": "Where you may miss each other",
    "practice": "Putting it into practice",
    "more": "See more evidence",
    "close": "Close",
    "noOverlap": "No shared tendency stands out in this comparison.",
    "noGap": "No clear difference stands out in this comparison.",
    "you": "You",
    "other": "Other person",
    "scope": "Overlap: five existing arts. Differences: existing comparisons.",
    "sameArt": "Several items within the same art align.",
    "traits": {
      "growth": {
        "name": "Growing possibilities",
        "description": "The signals align around developing new possibilities.",
        "practice": "Choose one new idea to try and agree when to check in."
      },
      "expression": {
        "name": "Expressing ideas",
        "description": "The signals align around putting thoughts into words or action.",
        "practice": "Share one idea clearly, then listen to the other person."
      },
      "steadiness": {
        "name": "Steady progress",
        "description": "The signals align around checking steps before moving on.",
        "practice": "Agree on small steps and when to review them."
      },
      "decision": {
        "name": "Choosing a direction",
        "description": "The signals align around setting priorities.",
        "practice": "Name your priority and ask what the other person hopes for."
      },
      "inquiry": {
        "name": "Exploring deeply",
        "description": "The signals align around exploring the reasons behind things.",
        "practice": "Take time to think and agree when to share your conclusion."
      },
      "harmony": {
        "name": "Finding a shared pace",
        "description": "The signals align around coordinating with others.",
        "practice": "Listen to both preferences and agree on one shared plan."
      },
      "empathy": {
        "name": "Noticing feelings",
        "description": "The signals align around noticing changes in feelings.",
        "practice": "Put a concern into words and ask instead of guessing."
      },
      "intuition": {
        "name": "Catching an insight",
        "description": "The signals align around drawing insights from the whole picture.",
        "practice": "Explain your insight and choose a small next step together."
      }
    },
    "methods": {
      "sun": "Western astrology: Sun",
      "moon": "Western astrology: Moon",
      "pillars": "Four Pillars: day stem",
      "zodiac": "Birth-year zodiac",
      "numerology": "Numerology",
      "animal": "Animal archetype",
      "name": "Name reading: outer self",
      "soul": "Numerology: soul"
    },
    "gaps": {
      "direction": {
        "name": "Taking initiative and holding back",
        "description": "The signals differ between stepping forward and reflecting inwardly."
      },
      "desire": {
        "name": "Public manner and personal wishes",
        "description": "The signals differ between the manner you show and what you want for yourself."
      },
      "emotion": {
        "name": "Natural actions and emotional responses",
        "description": "The signals differ between your natural way of acting and your emotional response."
      }
    },
    "pairDifference": "Your starting priorities differ. Check the order you want to follow rather than deciding who is right."
  },
  "zh-CN": {
    "personalTitle": "计算结果中的共通与差异",
    "pairTitle": "两人的共通与差异",
    "overlap": "相互呼应的优势",
    "gap": "外在与内在的差异",
    "pairOverlap": "容易合拍之处",
    "pairGap": "容易错位之处",
    "practice": "如何运用",
    "more": "展开更多依据",
    "close": "收起",
    "noOverlap": "本次比较没有突出共通倾向。",
    "noGap": "本次比较没有明显差异。",
    "you": "本人",
    "other": "对方",
    "scope": "共通点来自现有五种占术，差异来自既有比较",
    "sameArt": "同一占术的多个项目相互呼应。",
    "traits": {
      "growth": {
        "name": "开拓成长",
        "description": "发展新思路的方向相互呼应。",
        "practice": "选择一个新点子尝试，并约定回顾时间。"
      },
      "expression": {
        "name": "表达想法",
        "description": "把想法化为语言或行动的方向相互呼应。",
        "practice": "先说清一个想法，再倾听对方。"
      },
      "steadiness": {
        "name": "稳步推进",
        "description": "确认步骤再推进的方向相互呼应。",
        "practice": "先共享小步骤和确认时间。"
      },
      "decision": {
        "name": "决定方向",
        "description": "确定优先顺序的方向相互呼应。",
        "practice": "表达优先事项，也询问对方的期待。"
      },
      "inquiry": {
        "name": "深入思考",
        "description": "深入探究原因的方向相互呼应。",
        "practice": "留出思考时间，并约定分享结论的时间。"
      },
      "harmony": {
        "name": "协调步调",
        "description": "与他人协调的方向相互呼应。",
        "practice": "听取双方意愿，确定一项共同安排。"
      },
      "empathy": {
        "name": "体会感受",
        "description": "关注感受变化的方向相互呼应。",
        "practice": "把在意的事说出来，直接确认而不猜测。"
      },
      "intuition": {
        "name": "捕捉灵感",
        "description": "从整体获得灵感的方向相互呼应。",
        "practice": "说清灵感，一起选择下一小步。"
      }
    },
    "methods": {
      "sun": "西洋占星术：太阳",
      "moon": "西洋占星术：月亮",
      "pillars": "四柱推命：日干",
      "zodiac": "生肖",
      "numerology": "数字命理",
      "animal": "动物占卜",
      "name": "姓名分析：人格",
      "soul": "数字命理：灵魂数"
    },
    "gaps": {
      "direction": {
        "name": "主动与慎重",
        "description": "主动迈步与向内思考的方向存在差异。"
      },
      "desire": {
        "name": "对外表现与内心愿望",
        "description": "展现给他人的表现与自己的愿望存在差异。"
      },
      "emotion": {
        "name": "自然行动与情绪反应",
        "description": "自然选择的行动方式与情绪反应存在差异。"
      }
    },
    "pairDifference": "你们重视的起点不同。请确认推进顺序，而不是判断谁对谁错。"
  },
  "zh-TW": {
    "personalTitle": "算出結果的共通與差異",
    "pairTitle": "兩人的共通與差異",
    "overlap": "相互呼應的優勢",
    "gap": "外在與內在的差異",
    "pairOverlap": "容易合拍之處",
    "pairGap": "容易錯位之處",
    "practice": "如何運用",
    "more": "展開更多依據",
    "close": "收起",
    "noOverlap": "本次比較沒有突出的共通傾向。",
    "noGap": "本次比較沒有明顯差異。",
    "you": "本人",
    "other": "對方",
    "scope": "共通點來自現有五種占術，差異來自既有比較",
    "sameArt": "同一占術的多個項目相互呼應。",
    "traits": {
      "growth": {
        "name": "開拓成長",
        "description": "發展新思路的方向相互呼應。",
        "practice": "選擇一個新點子嘗試，並約定回顧時間。"
      },
      "expression": {
        "name": "表達想法",
        "description": "把想法化為語言或行動的方向相互呼應。",
        "practice": "先說清一個想法，再傾聽對方。"
      },
      "steadiness": {
        "name": "穩步推進",
        "description": "確認步驟再推進的方向相互呼應。",
        "practice": "先分享小步驟和確認時間。"
      },
      "decision": {
        "name": "決定方向",
        "description": "確定優先順序的方向相互呼應。",
        "practice": "表達優先事項，也詢問對方的期待。"
      },
      "inquiry": {
        "name": "深入思考",
        "description": "深入探究原因的方向相互呼應。",
        "practice": "留出思考時間，並約定分享結論的時間。"
      },
      "harmony": {
        "name": "協調步調",
        "description": "與他人協調的方向相互呼應。",
        "practice": "聽取雙方意願，確定一項共同安排。"
      },
      "empathy": {
        "name": "體會感受",
        "description": "關注感受變化的方向相互呼應。",
        "practice": "把在意的事說出來，直接確認而不猜測。"
      },
      "intuition": {
        "name": "捕捉靈感",
        "description": "從整體獲得靈感的方向相互呼應。",
        "practice": "說清靈感，一起選擇下一小步。"
      }
    },
    "methods": {
      "sun": "西洋占星術：太陽",
      "moon": "西洋占星術：月亮",
      "pillars": "四柱推命：日干",
      "zodiac": "生肖",
      "numerology": "數字命理",
      "animal": "動物占卜",
      "name": "姓名分析：人格",
      "soul": "數字命理：靈魂數"
    },
    "gaps": {
      "direction": {
        "name": "主動與慎重",
        "description": "主動邁步與向內思考的方向存在差異。"
      },
      "desire": {
        "name": "對外表現與內心願望",
        "description": "展現給他人的表現與自己的願望存在差異。"
      },
      "emotion": {
        "name": "自然行動與情緒反應",
        "description": "自然選擇的行動方式與情緒反應存在差異。"
      }
    },
    "pairDifference": "你們重視的起點不同。請確認推進順序，而不是判斷誰對誰錯。"
  },
  "ko": {
    "personalTitle": "계산 결과의 공통점과 차이",
    "pairTitle": "두 사람의 공통점과 차이",
    "overlap": "겹치는 강점",
    "gap": "겉과 내면의 차이",
    "pairOverlap": "잘 맞는 부분",
    "pairGap": "엇갈리기 쉬운 부분",
    "practice": "활용 방법",
    "more": "근거 더 보기",
    "close": "닫기",
    "noOverlap": "이번 비교에서는 뚜렷한 공통 경향이 없습니다.",
    "noGap": "이번 비교에서는 뚜렷한 차이가 없습니다.",
    "you": "본인",
    "other": "상대",
    "scope": "공통점은 기존 다섯 점술, 차이는 기존 비교에서 도출",
    "sameArt": "같은 점술 안의 여러 항목이 겹칩니다.",
    "traits": {
      "growth": {
        "name": "성장하는 힘",
        "description": "새로운 방법을 키우는 방향이 겹칩니다.",
        "practice": "새로운 방법 하나를 시도하고 점검할 날을 정하세요."
      },
      "expression": {
        "name": "생각을 표현하는 힘",
        "description": "생각을 말이나 행동으로 옮기는 방향이 겹칩니다.",
        "practice": "생각 하나를 분명히 전하고 상대의 말을 들어 주세요."
      },
      "steadiness": {
        "name": "차근차근 나아가는 힘",
        "description": "단계를 확인하며 나아가는 방향이 겹칩니다.",
        "practice": "작은 단계와 확인 시점을 먼저 공유하세요."
      },
      "decision": {
        "name": "방향을 정하는 힘",
        "description": "우선순위를 정하는 방향이 겹칩니다.",
        "practice": "우선순위를 전하고 상대의 바람도 확인하세요."
      },
      "inquiry": {
        "name": "깊이 탐구하는 힘",
        "description": "이유를 깊이 살피는 방향이 겹칩니다.",
        "practice": "생각할 시간을 갖고 결론을 전할 시점을 공유하세요."
      },
      "harmony": {
        "name": "보조를 맞추는 힘",
        "description": "주변과 조율하는 방향이 겹칩니다.",
        "practice": "서로의 바람을 듣고 함께할 계획 하나를 정하세요."
      },
      "empathy": {
        "name": "마음을 살피는 힘",
        "description": "감정의 변화에 주목하는 방향이 겹칩니다.",
        "practice": "마음에 걸리는 일을 말로 전하고 추측 대신 확인하세요."
      },
      "intuition": {
        "name": "영감을 잡는 힘",
        "description": "전체에서 영감을 얻는 방향이 겹칩니다.",
        "practice": "영감을 설명하고 작은 다음 행동을 함께 고르세요."
      }
    },
    "methods": {
      "sun": "서양 점성술: 태양",
      "moon": "서양 점성술: 달",
      "pillars": "사주: 일간",
      "zodiac": "띠",
      "numerology": "수비학",
      "animal": "동물 점술",
      "name": "성명 풀이: 인격",
      "soul": "수비학: 영혼수"
    },
    "gaps": {
      "direction": {
        "name": "앞으로 나아감과 신중함",
        "description": "앞으로 나서는 태도와 안에서 생각하는 태도에 차이가 있습니다."
      },
      "desire": {
        "name": "보여주는 모습과 마음의 바람",
        "description": "보여주는 행동과 자신이 바라는 것에 차이가 있습니다."
      },
      "emotion": {
        "name": "자연스러운 행동과 감정 반응",
        "description": "자연스럽게 선택하는 행동과 감정 반응에 차이가 있습니다."
      }
    },
    "pairDifference": "중요하게 여기는 출발점이 다릅니다. 옳고 그름보다 진행 순서를 확인해 주세요."
  },
  "es": {
    "personalTitle": "Coincidencias y diferencias del cálculo",
    "pairTitle": "Coincidencias y diferencias entre ambos",
    "overlap": "Fortalezas que coinciden",
    "gap": "Contrastes entre fuera y dentro",
    "pairOverlap": "Dónde conectáis",
    "pairGap": "Dónde podéis descoordinaros",
    "practice": "Cómo aprovecharlo",
    "more": "Ver más fundamentos",
    "close": "Cerrar",
    "noOverlap": "No destaca una tendencia compartida en esta comparación.",
    "noGap": "No destaca una diferencia clara en esta comparación.",
    "you": "Tú",
    "other": "La otra persona",
    "scope": "Coincidencias: cinco artes actuales. Diferencias: comparaciones existentes.",
    "sameArt": "Coinciden varios aspectos de una misma disciplina.",
    "traits": {
      "growth": {
        "name": "Cultivar posibilidades",
        "description": "Las señales coinciden en desarrollar nuevas posibilidades.",
        "practice": "Elegid una idea nueva y acordad cuándo revisarla."
      },
      "expression": {
        "name": "Expresar ideas",
        "description": "Las señales coinciden en convertir ideas en palabras o acciones.",
        "practice": "Expresa una idea con claridad y escucha a la otra persona."
      },
      "steadiness": {
        "name": "Avanzar con constancia",
        "description": "Las señales coinciden en revisar los pasos antes de avanzar.",
        "practice": "Compartid pasos pequeños y el momento de revisarlos."
      },
      "decision": {
        "name": "Elegir un rumbo",
        "description": "Las señales coinciden en establecer prioridades.",
        "practice": "Expresa tu prioridad y pregunta por los deseos del otro."
      },
      "inquiry": {
        "name": "Explorar a fondo",
        "description": "Las señales coinciden en explorar las razones.",
        "practice": "Tómate tiempo para pensar y acuerda cuándo compartir la conclusión."
      },
      "harmony": {
        "name": "Coordinar el ritmo",
        "description": "Las señales coinciden en coordinarse con otros.",
        "practice": "Escuchad ambas preferencias y acordad un plan común."
      },
      "empathy": {
        "name": "Percibir emociones",
        "description": "Las señales coinciden en atender a cambios emocionales.",
        "practice": "Expresa lo que te preocupa y pregunta sin adivinar."
      },
      "intuition": {
        "name": "Captar una intuición",
        "description": "Las señales coinciden en obtener ideas del conjunto.",
        "practice": "Explica tu intuición y elegid juntos un pequeño paso."
      }
    },
    "methods": {
      "sun": "Astrología occidental: Sol",
      "moon": "Astrología occidental: Luna",
      "pillars": "Cuatro Pilares: tronco del día",
      "zodiac": "Zodiaco del año natal",
      "numerology": "Numerología",
      "animal": "Arquetipo animal",
      "name": "Lectura del nombre: personalidad",
      "soul": "Numerología: alma"
    },
    "gaps": {
      "direction": {
        "name": "Iniciativa y prudencia",
        "description": "Las señales difieren entre dar un paso y reflexionar por dentro."
      },
      "desire": {
        "name": "Imagen pública y deseos propios",
        "description": "Las señales difieren entre lo que muestras y lo que deseas para ti."
      },
      "emotion": {
        "name": "Acción espontánea y respuesta emocional",
        "description": "Las señales difieren entre tu forma espontánea de actuar y tu respuesta emocional."
      }
    },
    "pairDifference": "Vuestras prioridades iniciales difieren. Aclarad el orden para avanzar en vez de decidir quién tiene razón."
  },
  "fr": {
    "personalTitle": "Convergences et écarts des calculs",
    "pairTitle": "Convergences et écarts entre vous",
    "overlap": "Forces qui se rejoignent",
    "gap": "Écarts entre extérieur et intérieur",
    "pairOverlap": "Ce qui vous rapproche",
    "pairGap": "Ce qui peut vous décaler",
    "practice": "Comment en tirer parti",
    "more": "Voir les autres repères",
    "close": "Fermer",
    "noOverlap": "Aucune tendance commune ne ressort de cette comparaison.",
    "noGap": "Aucun écart net ne ressort de cette comparaison.",
    "you": "Vous",
    "other": "L’autre personne",
    "scope": "Convergences : cinq arts actuels. Écarts : comparaisons existantes.",
    "sameArt": "Plusieurs aspects du même art se rejoignent.",
    "traits": {
      "growth": {
        "name": "Faire grandir les possibilités",
        "description": "Les repères convergent vers le développement de nouvelles possibilités.",
        "practice": "Choisissez une idée à essayer et fixez un moment pour faire le point."
      },
      "expression": {
        "name": "Exprimer ses idées",
        "description": "Les repères convergent vers la mise en mots ou en actes des idées.",
        "practice": "Exprimez une idée clairement, puis écoutez l’autre personne."
      },
      "steadiness": {
        "name": "Avancer régulièrement",
        "description": "Les repères convergent vers la vérification des étapes.",
        "practice": "Partagez de petites étapes et le moment de les revoir."
      },
      "decision": {
        "name": "Choisir une direction",
        "description": "Les repères convergent vers le choix des priorités.",
        "practice": "Dites votre priorité et demandez ce que l’autre souhaite."
      },
      "inquiry": {
        "name": "Explorer en profondeur",
        "description": "Les repères convergent vers la recherche des raisons.",
        "practice": "Prenez le temps de réfléchir et convenez du moment de partager votre conclusion."
      },
      "harmony": {
        "name": "Accorder les rythmes",
        "description": "Les repères convergent vers la coordination avec les autres.",
        "practice": "Écoutez les deux souhaits et choisissez un projet commun."
      },
      "empathy": {
        "name": "Percevoir les émotions",
        "description": "Les repères convergent vers l’attention aux changements émotionnels.",
        "practice": "Exprimez ce qui vous préoccupe et demandez sans deviner."
      },
      "intuition": {
        "name": "Saisir une intuition",
        "description": "Les repères convergent vers les idées issues d’une vue d’ensemble.",
        "practice": "Expliquez votre intuition et choisissez ensemble un petit pas."
      }
    },
    "methods": {
      "sun": "Astrologie occidentale : Soleil",
      "moon": "Astrologie occidentale : Lune",
      "pillars": "Quatre Piliers : tronc du jour",
      "zodiac": "Zodiaque de l’année de naissance",
      "numerology": "Numérologie",
      "animal": "Archétype animal",
      "name": "Lecture du nom : personnalité",
      "soul": "Numérologie : âme"
    },
    "gaps": {
      "direction": {
        "name": "Initiative et prudence",
        "description": "Les repères diffèrent entre prendre les devants et réfléchir intérieurement."
      },
      "desire": {
        "name": "Attitude publique et souhaits personnels",
        "description": "Les repères diffèrent entre votre attitude visible et vos souhaits personnels."
      },
      "emotion": {
        "name": "Action spontanée et réponse émotionnelle",
        "description": "Les repères diffèrent entre votre action spontanée et votre réponse émotionnelle."
      }
    },
    "pairDifference": "Vos priorités de départ diffèrent. Clarifiez l’ordre à suivre plutôt que de chercher qui a raison."
  }
};
