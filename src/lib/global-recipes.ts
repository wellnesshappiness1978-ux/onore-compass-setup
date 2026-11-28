import type { Language } from './translations';
import type { Element } from './team-analysis';
type N=Record<Language,string>;
const n=(ja:string,en:string,cn:string,tw:string,ko:string,es:string,fr:string):N=>({ja,en,'zh-CN':cn,'zh-TW':tw,ko,es,fr});
export const globalIngredients:Record<string,N>={
 lentils:n('乾燥赤レンズ豆','Dry red lentils','干红扁豆','乾紅扁豆','말린 붉은 렌틸콩','Lentejas rojas secas','Lentilles corail sèches'),
 whitebeans:n('ゆで白いんげん豆','Cooked white beans','熟白芸豆','熟白芸豆','삶은 흰콩','Alubias blancas cocidas','Haricots blancs cuits'),
 cumin:n('クミン粉','Ground cumin','孜然粉','孜然粉','큐민 가루','Comino molido','Cumin moulu'),
 turmeric:n('ターメリック','Turmeric','姜黄粉','薑黃粉','강황','Cúrcuma','Curcuma'),
 kimchi:n('白菜キムチ','Cabbage kimchi','白菜泡菜','白菜泡菜','배추김치','Kimchi de col','Kimchi de chou'),
 cocoa:n('無糖ココア','Unsweetened cocoa','无糖可可粉','無糖可可粉','무가당 코코아','Cacao sin azúcar','Cacao non sucré'),
};
type R={id:string;element:Element;course:'main'|'soup'|'side'|'dessert';cuisine:'italian'|'japanese'|'ethnic'|'asian'|'fermented'|'sweet';names:N;ingredients:{id:string;amount:string}[];method:string};
const r=(id:string,element:Element,course:R['course'],cuisine:R['cuisine'],names:N,ing:[string,string][],method:string):R=>({id,element,course,cuisine,names,ingredients:ing.map(([id,amount])=>({id,amount})),method});
export const globalRecipes:R[]=[
 r('italian-tomato-chicken','fire','main','italian',n('鶏肉のイタリアントマト煮','Italian tomato chicken','意式番茄鸡肉','義式番茄雞肉','이탈리안 토마토 닭고기','Pollo italiano con tomate','Poulet italien à la tomate'),[['chicken','250 g'],['tomato','300 g'],['onion','100 g'],['oil','15 ml'],['salt','1 g'],['water','100 ml']],'global-chicken'),
 r('chicken-cabbage-miso','wood','main','japanese',n('鶏肉とキャベツの味噌炒め','Chicken cabbage miso stir-fry','鸡肉卷心菜味噌炒','雞肉高麗菜味噌炒','닭고기 양배추 된장볶음','Pollo y col salteados con miso','Poulet et chou sautés au miso'),[['chicken','250 g'],['cabbage','250 g'],['miso','20 g'],['water','30 ml'],['oil','10 ml']],'global-chicken'),
 r('lentil-tomato-curry','earth','main','ethnic',n('赤レンズ豆のトマトカレー','Red lentil tomato curry','红扁豆番茄咖喱','紅扁豆番茄咖哩','붉은 렌틸콩 토마토 카레','Curry de lentejas rojas y tomate','Curry de lentilles corail à la tomate'),[['lentils','100 g'],['tomato','250 g'],['onion','100 g'],['cumin','2 g'],['turmeric','1 g'],['oil','10 ml'],['salt','1 g'],['water','400 ml']],'global-lentils'),
 r('ginger-pork-broccoli','wood','main','asian',n('豚肉とブロッコリーの生姜炒め','Ginger pork broccoli stir-fry','姜汁猪肉西兰花','薑汁豬肉花椰菜','돼지고기 브로콜리 생강볶음','Cerdo y brócoli al jengibre','Porc et brocoli sautés au gingembre'),[['pork','200 g'],['broccoli','200 g'],['ginger','10 g'],['soy','15 ml'],['water','30 ml'],['oil','10 ml']],'global-pork'),
 r('whitebean-minestrone','fire','soup','italian',n('白いんげん豆のミネストローネ','White bean minestrone','白芸豆意式蔬菜汤','白芸豆義式蔬菜湯','흰콩 미네스트로네','Minestrone de alubias blancas','Minestrone aux haricots blancs'),[['whitebeans','150 g'],['tomato','200 g'],['carrot','100 g'],['onion','100 g'],['water','500 ml'],['oil','10 ml'],['salt','1 g']],'global-soup'),
 r('tofu-ginger-soup','water','soup','asian',n('豆腐ときのこの生姜スープ','Tofu mushroom ginger soup','豆腐蘑菇姜汤','豆腐菇類薑湯','두부 버섯 생강국','Sopa de tofu, setas y jengibre','Soupe tofu, champignons et gingembre'),[['tofu','200 g'],['mushroom','150 g'],['ginger','10 g'],['water','500 ml'],['soy','15 ml']],'global-soup'),
 r('kimchi-tofu-salad','fire','side','fermented',n('キムチ豆腐のごまサラダ','Kimchi tofu sesame salad','泡菜豆腐芝麻沙拉','泡菜豆腐芝麻沙拉','김치 두부 참깨 샐러드','Ensalada de tofu y kimchi','Salade de tofu et kimchi'),[['tofu','200 g'],['kimchi','100 g'],['sesame','10 g']],'global-cold'),
 r('cocoa-banana-yogurt','earth','dessert','sweet',n('バナナココアヨーグルト','Banana cocoa yogurt','香蕉可可酸奶','香蕉可可優格','바나나 코코아 요거트','Yogur de plátano y cacao','Yaourt banane et cacao'),[['banana','150 g'],['yogurt','200 g'],['cocoa','10 g']],'yogurt'),
];
// Exact three-stage methods. Meat safety is retained, not replaced by symbolic advice.
export const globalMethods:Record<string,Record<Language,string[]>>={
 'global-chicken':{
 ja:['鶏肉を2cm角、野菜をひと口大に切る。調味料を分量の水と混ぜる。','油を中火で温めて鶏肉を炒め、野菜と合わせ調味料を加え、ふたをして8〜12分加熱する。中心75℃を1分以上保ち、足りなければ追加加熱する。','ふたを外して汁気を好みまで煮詰め、2皿に等分して盛る。'],
 en:['Cut chicken into 2 cm pieces and vegetables into bite sizes. Mix seasonings with measured water.','Heat oil over medium heat, sauté chicken, add vegetables and seasoning, cover and cook 8–12 minutes. Verify 75°C at the center for at least one minute; extend as needed.','Uncover, reduce liquid to taste and divide between two plates.'],
 'zh-CN':['鸡肉切2厘米块，蔬菜切适口大小，调味料与定量水混合。','中火热油炒鸡肉，加菜和调味汁，加盖煮8至12分钟。中心75℃至少1分钟，不足则继续加热。','开盖收汁，均分两盘。'],
 'zh-TW':['雞肉切2公分塊，蔬菜切適口大小，調味料與定量水混合。','中火熱油炒雞肉，加菜和調味汁，加蓋煮8至12分鐘。中心75℃至少1分鐘，不足則繼續加熱。','開蓋收汁，均分兩盤。'],
 ko:['닭을 2cm로 썰고 채소를 자릅니다. 양념과 정량 물을 섞습니다.','중불 기름에 닭을 볶고 채소·양념을 넣어 덮어 8~12분 익힙니다. 중심75℃ 1분 이상을 확인하고 부족하면 더 익힙니다.','뚜껑을 열어 국물을 졸이고 두 접시에 나눕니다.'],
 es:['Corta pollo de 2 cm y verduras pequeñas. Mezcla condimentos con el agua medida.','Calienta aceite a fuego medio, saltea pollo y añade verduras y salsa; tapa 8–12 minutos. Comprueba 75°C en el centro un minuto; prolonga si hace falta.','Destapa, reduce el líquido y sirve en dos platos.'],
 fr:['Coupez le poulet sur 2 cm et les légumes en bouchées. Mélangez les assaisonnements à l’eau mesurée.','Chauffez l’huile à feu moyen, sautez le poulet puis ajoutez légumes et sauce ; couvrez 8 à 12 minutes. Vérifiez 75°C à cœur une minute ; prolongez si besoin.','Découvrez, réduisez le jus et répartissez sur deux assiettes.']},
 'global-lentils':{
 ja:['レンズ豆を洗い、玉ねぎをみじん切り、トマトを角切りにする。','油で玉ねぎを中火で3分炒め、香辛料・トマト・豆・水を加える。弱火で15〜20分、豆が完全に柔らかくなるまで煮る。','塩で味を調え、底が焦げないよう混ぜて濃度を調整し、2つの器に分ける。'],
 en:['Rinse lentils, chop onion and dice tomato.','Sauté onion in oil over medium heat three minutes; add spices, tomato, lentils and water. Simmer 15–20 minutes until lentils are fully soft.','Season with salt, stir to prevent sticking, adjust thickness and divide into two bowls.'],
 'zh-CN':['扁豆洗净，洋葱切碎，番茄切丁。','中火用油炒洋葱3分钟，加香料、番茄、豆、水，小火煮15至20分钟至豆全软。','加盐调味，搅拌防糊，调整浓度，分两碗。'],
 'zh-TW':['扁豆洗淨，洋蔥切碎，番茄切丁。','中火用油炒洋蔥3分鐘，加香料、番茄、豆、水，小火煮15至20分鐘至豆全軟。','加鹽調味，攪拌防糊，調整濃度，分兩碗。'],
 ko:['렌틸콩을 씻고 양파와 토마토를 자릅니다.','중불에 양파를 기름으로3분 볶고 향신료·토마토·콩·물을 넣어 약불15~20분 콩이 부드러워질 때까지 끓입니다.','소금으로 간하고 눌어붙지 않게 저어 농도를 맞춰 두 그릇에 담습니다.'],
 es:['Lava lentejas, pica cebolla y corta tomate.','Saltea cebolla en aceite tres minutos a fuego medio; añade especias, tomate, lentejas y agua. Cuece suave 15–20 minutos hasta ablandar.','Sala, remueve para evitar que se pegue y reparte en dos cuencos.'],
 fr:['Rincez les lentilles, hachez l’oignon et coupez la tomate.','Sautez l’oignon dans l’huile trois minutes à feu moyen ; ajoutez épices, tomate, lentilles et eau. Mijotez 15 à 20 minutes jusqu’à tendreté.','Salez, remuez pour éviter que le fond attache et répartissez en deux bols.']},
 'global-pork':{
 ja:['豚肉をひと口大、生姜を細切りにする。ブロッコリーを小房にし、熱湯で2分ゆでる。','油を中火で温めて豚肉を炒め、生姜・ブロッコリー・しょうゆ・水を加え3〜5分炒め煮する。肉の中心75℃を1分以上確認する。','汁を絡め、ブロッコリーをつぶさず2皿に等分する。'],
 en:['Cut pork and ginger. Divide broccoli into florets and boil two minutes.','Sauté pork in oil over medium heat. Add ginger, broccoli, soy and water; cook 3–5 minutes. Verify meat reaches 75°C for at least one minute.','Coat with the sauce and divide between two plates without crushing florets.'],
 'zh-CN':['猪肉切块，姜切丝，西兰花分小朵，沸水煮2分钟。','中火热油炒肉，加姜、菜、酱油、水，炒煮3至5分钟，肉中心75℃至少1分钟。','拌匀汤汁，保持花朵形状，均分两盘。'],
 'zh-TW':['豬肉切塊，薑切絲，花椰菜分小朵，沸水煮2分鐘。','中火熱油炒肉，加薑、菜、醬油、水，炒煮3至5分鐘，肉中心75℃至少1分鐘。','拌勻湯汁，保持花朵形狀，均分兩盤。'],
 ko:['돼지고기와 생강을 자르고 브로콜리를 나눠 끓는 물에2분 데칩니다.','중불 기름에 고기를 볶고 생강·브로콜리·간장·물을 넣어3~5분 익힙니다. 고기 중심75℃ 1분 이상을 확인합니다.','소스를 입혀 브로콜리를 으깨지 않고 두 접시에 나눕니다.'],
 es:['Corta cerdo y jengibre; separa brócoli y hiérvelo dos minutos.','Saltea cerdo en aceite a fuego medio; añade jengibre, brócoli, soja y agua y cocina 3–5 minutos. Verifica75°C un minuto en la carne.','Mezcla con la salsa y divide en dos platos sin aplastar el brócoli.'],
 fr:['Coupez porc et gingembre ; divisez le brocoli et cuisez-le à l’eau deux minutes.','Sautez le porc dans l’huile à feu moyen ; ajoutez gingembre, brocoli, soja et eau, cuisez3 à5 minutes. Vérifiez75°C à cœur une minute.','Enrobez de sauce et répartissez sur deux assiettes sans écraser le brocoli.']},
 'global-soup':{
 ja:['野菜やきのこを洗って小さく切る。豆腐やゆで豆は水気を切る。','分量の水と野菜・きのこを鍋に入れ、中火で煮立て、弱火で10〜15分柔らかくなるまで煮る。油があれば加える。','豆腐またはゆで豆と調味料を加え、3分十分に温めて2つの器に等分する。'],
 en:['Wash and cut vegetables or mushrooms small. Drain tofu or cooked beans.','Put measured water and vegetables or mushrooms in a pan, bring to a simmer over medium heat and cook gently 10–15 minutes until tender. Add oil if listed.','Add tofu or cooked beans and seasonings, heat thoroughly three minutes and divide into two bowls.'],
 'zh-CN':['蔬菜或蘑菇洗净切小块，豆腐或熟豆沥水。','定量水与菜、菇入锅，中火煮开，小火煮10至15分钟至软，配方有油则加入。','加豆腐或熟豆和调味料，再充分温热3分钟，分两碗。'],
 'zh-TW':['蔬菜或菇洗淨切小塊，豆腐或熟豆瀝水。','定量水與菜、菇入鍋，中火煮開，小火煮10至15分鐘至軟，配方有油則加入。','加豆腐或熟豆和調味料，再充分溫熱3分鐘，分兩碗。'],
 ko:['채소나 버섯을 씻어 작게 자르고 두부나 삶은 콩은 물기를 뺍니다.','정량 물과 채소·버섯을 중불에 끓여 약불10~15분 부드럽게 익힙니다. 기름이 있으면 넣습니다.','두부나 삶은 콩과 양념을 넣어3분 충분히 데워 두 그릇에 담습니다.'],
 es:['Lava y corta verduras o setas; escurre tofu o judías cocidas.','Pon agua medida y verduras en una olla; hierve a fuego medio y cuece suave10–15 minutos hasta ablandar. Añade el aceite si figura.','Añade tofu o judías y condimentos, calienta bien tres minutos y reparte en dos cuencos.'],
 fr:['Lavez et coupez légumes ou champignons ; égouttez tofu ou haricots cuits.','Portez eau mesurée et légumes à frémissement puis mijotez10 à15 minutes jusqu’à tendreté. Ajoutez l’huile si indiquée.','Ajoutez tofu ou haricots et assaisonnements, chauffez bien trois minutes et répartissez en deux bols.']},
 'global-cold':{
 ja:['手と器具を洗い、豆腐を清潔な器で水切りして2cm角に切る。','キムチを食べやすく切り、豆腐とやさしく和える。','ごまを振って2皿に分け、冷たいまま当日中に食べる。'],
 en:['Wash hands and utensils; drain tofu in a clean bowl and cut into2 cm cubes.','Chop kimchi and fold gently with tofu.','Sprinkle sesame, divide onto two plates and eat chilled the same day.'],
 'zh-CN':['洗手洗器具，豆腐在干净容器沥水后切2厘米块。','泡菜切小块，与豆腐轻拌。','撒芝麻分两盘，冷食并当天吃完。'],
 'zh-TW':['洗手洗器具，豆腐在乾淨容器瀝水後切2公分塊。','泡菜切小塊，與豆腐輕拌。','撒芝麻分兩盤，冷食並當天吃完。'],
 ko:['손과 도구를 씻고 두부를 청결히 물기 빼2cm로 자릅니다.','김치를 잘라 두부와 부드럽게 섞습니다.','깨를 뿌려 두 접시에 나눠 차게 당일 먹습니다.'],
 es:['Lava manos y utensilios, escurre tofu en un recipiente limpio y corta cubos de2 cm.','Pica kimchi y mezcla suavemente con tofu.','Espolvorea sésamo, reparte en dos platos y come frío hoy.'],
 fr:['Lavez mains et ustensiles, égouttez le tofu proprement et coupez en dés de2 cm.','Coupez le kimchi et mélangez délicatement au tofu.','Saupoudrez de sésame, répartissez et dégustez froid le jour même.']},
};
globalMethods['cocoa-yogurt']={
 ja:['バナナの皮をむいて薄切りにする。','ヨーグルトにココアを少しずつ混ぜ、粉の塊がなくなるまでなめらかにする。','2つの器に分けてバナナをのせ、冷たいまま当日中に食べる。'],
 en:['Peel and slice banana.','Mix cocoa gradually into yogurt until smooth without dry lumps.','Divide into two bowls, top with banana and eat chilled today.'],
 'zh-CN':['香蕉去皮切片。','可可粉逐渐拌入酸奶至无结块。','分两碗放香蕉，冷食并当天吃完。'],
 'zh-TW':['香蕉去皮切片。','可可粉逐漸拌入優格至無結塊。','分兩碗放香蕉，冷食並當天吃完。'],
 ko:['바나나 껍질을 벗겨 자릅니다.','코코아를 요거트에 조금씩 섞어 덩어리를 없앱니다.','두 그릇에 담아 바나나를 올려 차게 당일 먹습니다.'],
 es:['Pela y corta el plátano.','Mezcla cacao poco a poco con yogur hasta eliminar grumos.','Reparte en dos cuencos, añade plátano y come frío hoy.'],
 fr:['Pelez et tranchez la banane.','Incorporez progressivement le cacao au yaourt sans grumeaux.','Répartissez en deux bols, garnissez de banane et dégustez froid aujourd’hui.'],
};